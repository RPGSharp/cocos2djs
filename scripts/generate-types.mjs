#!/usr/bin/env node
'use strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, '@types');
const MODEL_CACHE = path.join(ROOT, 'scripts', '.model-stats.json');

function walk(dir, base) {
    base = base || dir;
    let out = [];
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) out = out.concat(walk(p, base));
        else if (e.isFile() && e.name.endsWith('.js')) out.push(path.relative(base, p));
    }
    return out.sort();
}

const files = walk(SRC);
const NS_ROOTS = new Set(['cc', 'ccs', 'ccui', 'sp', 'gaf', 'Box2D', 'cp', 'io', 'plugin', 'pluginx', 'V', 'Vect', 'GAF', 'ccs']);

function splitTop(str, sep) {
    const out = [];
    let depth = 0, cur = '';
    for (let i = 0; i < str.length; i++) {
        const c = str[i];
        if ('<({['.includes(c)) depth++;
        else if ('>)}]'.includes(c)) depth--;
        if (c === sep && depth === 0) { out.push(cur.trim()); cur = ''; }
        else cur += c;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
}

function parseBracedType(s) {
    s = s.trim();
    if (s.startsWith('{')) {
        let d = 0, end = -1;
        for (let i = 0; i < s.length; i++) {
            if (s[i] === '{') d++;
            else if (s[i] === '}') { d--; if (d === 0) { end = i; break; } }
        }
        if (end >= 0) return { type: s.slice(1, end).trim(), rest: s.slice(end + 1).trim() };
    }
    const m = /^([^\s,|]+)\s*([\s\S]*)$/.exec(s);
    return m ? { type: m[1], rest: m[2] } : { type: s, rest: '' };
}

function parseParam(text) {
    let { type, rest } = parseBracedType(text);
    let m = /^(\.\.\.)?\[?([A-Za-z_$][\w$.]*)(?:\s*=\s*[^\]]*)?\]?(?:\s+([\s\S]*))?$/.exec(rest);
    if (!m) {
        // fallback: take first identifier token
        m = /^(\.\.\.)?([A-Za-z_$][\w$.]*)(?:\s+([\s\S]*))?$/.exec(rest);
    }
    if (!m) return null;
    const optional = rest.includes('[') && /^\[/.test(rest);
    return {
        type: type || '*',
        name: m[2].split('.').pop(),
        rest: m[3] || '',
        optional,
        variadic: !!m[1],
        desc: m[3] || ''
    };
}

function parseProperty(text) {
    let { type, rest } = parseBracedType(text);
    // support "name {Type} desc"
    let m = /^([A-Za-z_$][\w$.]*)\s*\{([^}]*)\}(?:\s+([\s\S]*))?$/.exec(text);
    if (m) return { name: m[1], type: m[2], desc: m[3] || '' };
    m = /^([A-Za-z_$][\w$.]*)\s*[-–:]?\s*([\s\S]*)$/.exec(rest);
    if (!m) return null;
    return { name: m[1], type: type || '*', desc: m[2] || '' };
}

function parseJsdoc(inner) {
    const lines = inner.split(/\r?\n/).map(l => l.replace(/^\s*\*\s?/, '').replace(/\s+$/, ''));
    const doc = { desc: '', tags: [] };
    let cur = null;
    for (const line of lines) {
        const m = /^@([A-Za-z]+)\b\s*([\s\S]*)$/.exec(line);
        if (m) {
            cur = { tag: m[1].toLowerCase(), text: m[2].trim() };
            doc.tags.push(cur);
        } else if (cur) {
            if (line.trim()) cur.text += (cur.text ? '\n' : '') + line.trim();
        } else if (line.trim()) {
            doc.desc += (doc.desc ? '\n' : '') + line.trim();
        }
    }
    doc.tag = (name) => doc.tags.filter(t => t.tag === name);
    doc.one = (name) => { const t = doc.tag(name); return t.length ? t[0].text : null; };
    doc.has = (name) => doc.tags.some(t => t.tag === name);
    return doc;
}

function matchBrace(src, openIdx) {
    let depth = 0;
    let inStr = null, inLineComment = false, inBlockComment = false;
    for (let i = openIdx; i < src.length; i++) {
        const c = src[i], n = src[i + 1];
        if (inLineComment) { if (c === '\n') inLineComment = false; continue; }
        if (inBlockComment) { if (c === '*' && n === '/') { inBlockComment = false; i++; } continue; }
        if (inStr) {
            if (c === '\\') { i++; continue; }
            if (c === inStr) inStr = null;
            continue;
        }
        if (c === '/' && n === '/') { inLineComment = true; i++; continue; }
        if (c === '/' && n === '*') { inBlockComment = true; i++; continue; }
        if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
        if (c === '{') depth++;
        else if (c === '}') { depth--; if (depth === 0) return i; }
    }
    return -1;
}

function findContainers(src) {
    const res = [];
    const patterns = [
        /\/\*{1,2}\s*@lends\s+([A-Za-z_$][\w$.]*)([#.])?(?:(?!\*\/)[\s\S]){0,400}?\*\/\s*\{/g,
        /([A-Za-z_$][\w$.]*)\s*=\s*(?:[A-Za-z_$][\w$.]*\.)?extend\s*\(\s*(?:\/\*{1,2}[\s\S]*?\*\/\s*)?\{/g,
        /([A-Za-z_$][\w$.]*)\.prototype\s*=\s*\{/g,
    ];
    for (const re of patterns) {
        let m;
        while ((m = re.exec(src))) {
            const brace = src.lastIndexOf('{', m.index + m[0].length - 1);
            if (brace < 0) continue;
            const end = matchBrace(src, brace);
            if (end < 0) continue;
            res.push({ start: brace, end, owner: m[1], static: m[2] === '.', kind: re === patterns[0] ? 'lends' : 'assign' });
        }
    }
    return res.sort((a, b) => (b.end - b.start) - (a.end - a.start)); // innermost first
}

function paramNamesFromJs(s) {
    const m = /function\s*[A-Za-z_$][\w$]*\s*\(([^)]*)\)/.exec(s) || /^\s*\(([^)]*)\)/.exec(s);
    if (!m) return [];
    return m[1].split(',').map(x => x.trim()).filter(Boolean).map(x => x.replace(/=.*$/, '').trim());
}

function literalType(expr) {
    const s = (expr || '').trim();
    if (/^-?\d+(\.\d+)?$/.test(s)) return 'number';
    if (/^(['"`])/.test(s)) return 'string';
    if (/^(true|false)$/.test(s)) return 'boolean';
    if (/^\[/.test(s)) return 'any[]';
    if (/^\{/.test(s)) return 'any';
    if (/^new\s+/.test(s)) { const m = /^new\s+([A-Za-z_$][\w$.]*)/.exec(s); return m ? m[1] : 'any'; }
    return null;
}

const MODEL = {
    files: new Map(),       // rel -> FileModel
    classes: new Map(),     // fullName -> ClassModel
    funcs: new Map(),       // fullName -> FuncModel
    vars: new Map(),        // fullName -> VarModel
    namespaces: new Set(),
};

function ensureNamespace(full) {
    const parts = full.split('.');
    for (let i = 1; i < parts.length; i++) MODEL.namespaces.add(parts.slice(0, i).join('.'));
}
function getFileModel(rel) {
    if (!MODEL.files.has(rel)) MODEL.files.set(rel, { rel, members: [] });
    return MODEL.files.get(rel);
}
function ensureClass(full, rel) {
    ensureNamespace(full);
    if (!MODEL.classes.has(full)) {
        MODEL.classes.set(full, {
            name: full, file: rel, ext: null, props: new Map(), methods: new Map(),
            statics: new Map(), staticsProps: new Map(), desc: '', deprecated: false,
            ctorParams: [], hasCtor: false
        });
    }
    return MODEL.classes.get(full);
}
function addMember(targetMap, name, decl, rel) {
    if (!name) return;
    const prev = targetMap.get(name);
    if (!prev) { targetMap.set(name, decl); return; }
    // prefer richer typing, keep earliest file for class placement
    const score = d => (d.params ? d.params.filter(p => p.type && p.type !== 'any').length : 0) +
        (d.type && d.type !== 'any' ? 1 : 0) + (d.ret && d.ret !== 'any' ? 1 : 0) +
        (d.deprecated ? -1 : 0);
    if (score(decl) > score(prev)) {
        targetMap.set(name, Object.assign({}, decl, { file: prev.file }));
    }
}

function splitNamespace(name) {
    const parts = name.split('.');
    return { ns: parts.slice(0, -1).join('.'), short: parts[parts.length - 1] };
}

const PENDING_GETTERS = [];

function processFile(rel) {
    const fullPath = path.join(SRC, rel);
    const src = fs.readFileSync(fullPath, 'utf8');
    const containers = findContainers(src);
    if (process.env.DEBUG_FILE && rel === process.env.DEBUG_FILE) console.log('CONTAINERS', rel, containers.slice(0, 6));
    const fm = getFileModel(rel);

    // Infer `var proto = cc.X.prototype` bindings
    const protoOwners = {};
    let pm, m;
    const protoRe = /\b(?:var\s+)?(proto|_p|regionProto|dirtyRegionProto|locProto|baseProto)\s*=\s*([A-Za-z_$][\w$.]*)\.prototype\b/g;
    while ((pm = protoRe.exec(src))) protoOwners[pm[1]] = pm[2];

    function enclosing(pos) {
        for (const c of containers) if (c.start < pos && pos < c.end) return c;
        return null;
    }

    function recordSymbol(sym) {
        if (!sym || !sym.name) return;
        const full = sym.name;
        const rootOf = (sym.owner || full).split('.')[0];
        if (!NS_ROOTS.has(rootOf)) return;
        if (/\.(prototype|__labelHeightDiv|style)\./.test(full)) return;
        if (sym.kind === 'class' || sym.kind === 'function' || sym.kind === 'var') ensureNamespace(full);
        const { ns, short } = splitNamespace(full);
        const ownerClass = sym.kind === 'instance' || sym.kind === 'static-class'
            ? MODEL.classes.get(sym.owner || full) : null;

        if (sym.kind === 'class') {
            const cls = ensureClass(full, rel);
            if (sym.ext) cls.ext = sym.ext;
            if (sym.desc) cls.desc = sym.desc;
            if (sym.deprecated) cls.deprecated = true;
            if (sym.ctorParams && sym.ctorParams.length) cls.ctorParams = sym.ctorParams;
            fm.members.push({ type: 'class-decl', name: full });
        } else if (sym.kind === 'instance') {
            const cls = ensureClass(sym.owner || full, rel);
            // Only include if owner really is a class (or becomes one)
            if (sym.memberType === 'method') addMember(cls.methods, short, sym, rel);
            else addMember(cls.props, short, sym, rel);
            fm.members.push({ type: 'instance', cls: cls.name, name: short });
        } else if (sym.kind === 'static-class') {
            const cls = ensureClass(sym.owner, rel);
            if (sym.memberType === 'method') addMember(cls.statics, short, sym, rel);
            else addMember(cls.staticsProps, short, sym, rel);
            fm.members.push({ type: 'static', cls: cls.name, name: short });
        } else if (sym.kind === 'function') {
            const key = full;
            const prev = MODEL.funcs.get(key);
            if (!prev || sym.file === rel || scoreFunc(sym) > scoreFunc(prev)) MODEL.funcs.set(key, sym);
            fm.members.push({ type: 'function', name: full });
        } else if (sym.kind === 'var') {
            const prev = MODEL.vars.get(full);
            if (!prev || (sym.type && sym.type !== 'any' && (!prev.type || prev.type === 'any'))) MODEL.vars.set(full, sym);
            fm.members.push({ type: 'var', name: full });
        }
    }
    function scoreFunc(s) { return (s.params || []).filter(p => p.type && p.type !== 'any').length + (s.ret && s.ret !== 'any' ? 1 : 0); }

    // 1. JSDoc-driven symbols
    const jsdocRe = /\/\*\*([\s\S]*?)\*\//g;
    let jm;
    while ((jm = jsdocRe.exec(src))) {
        const doc = parseJsdoc(jm[1]);
        if (doc.has('ignore') || doc.has('private')) continue;
        const cont = enclosing(jm.index);
        const after = src.slice(jm.index + jm[0].length, jm.index + jm[0].length + 400);
        const desc = doc.desc.split('\n')[0] || '';
        const deprecated = doc.one('deprecated');
        const nameTag = doc.one('name');
        const memberOf = doc.one('memberof') || doc.one('memberOf');
        const lends = doc.one('lends');
        const isStatic = doc.has('static');
        const memberTag = (doc.tag('member')[0] || {}).text || '';
        const typeTag = doc.one('type') || (parseBracedType(memberTag).type || null);
        const retTag = doc.tag('return').concat(doc.tag('returns'))[0];
        const retType = retTag ? parseBracedType(retTag.text).type : null;
        const params = doc.tag('param').map(t => parseParam(t.text)).filter(Boolean);
        const props = doc.tag('property').concat(doc.tag('prop')).map(t => parseProperty(t.text)).filter(Boolean);
        const isClass = doc.has('class') || doc.has('constructor') || doc.has('constructs');
        const isFunc = doc.has('function') || doc.has('func') || doc.has('method');
        const isConst = doc.has('constant') || doc.has('const');
        const isNamespace = doc.has('namespace');
        const clsTag = (doc.one('class') || doc.one('constructor') || doc.one('constructs') || '').trim();

        // Pattern A: qualified assignment  cc.Foo = ...
        let m = /^\s*(?:(?:var|let|const)\s+)?((?:cc|ccs|ccui|sp|gaf|Box2D|cp|io|plugin|pluginx)\.[A-Za-z_$][\w$.]*)\s*=\s*([^\n;]{0,160})/.exec(after);
        if (m && !/\.prototype\./.test(m[1])) {
            const full = m[1], rhs = m[2];
            const extTag = doc.one('extends') || doc.one('extend');
            // JSDoc-only alias stubs like `ccui.Class = ccui.Class || cc.Class`
            if (isClass && /\|\|/.test(rhs) && /\bcc(?:ui|s)?\.[A-Za-z_$][\w$.]*/.test(rhs)) continue;
            if (isClass || /\.extend\s*\(/.test(rhs) || /^function\b/.test(rhs) && props.length) {
                recordSymbol({ kind: 'class', name: full, ext: extTag, desc, deprecated, ctorParams: params, file: rel });
                for (const p of props) recordSymbol({ kind: 'instance', owner: full, name: p.name, memberType: 'property', type: p.type, desc: p.desc, deprecated, file: rel });
            } else if (isNamespace) {
                // root namespace is declared via `declare namespace`
            } else if (isFunc || /^function\b/.test(rhs) || /^.*\/\*\*[\s\S]*\*\/\s*function\b/.test(rhs)) {
                const jsParams = paramNamesFromJs(rhs);
                const merged = mergeParams(params, jsParams);
                recordSymbol({ kind: 'function', name: full, params: merged, ret: retType || 'any', desc, deprecated, file: rel, isStatic });
            } else {
                const t = (typeTag ? parseBracedType(typeTag).type : null) || literalType(rhs) || 'any';
                recordSymbol({ kind: 'var', name: full, type: t, desc, deprecated, readonly: doc.has('readonly'), file: rel });
            }
            continue;
        }

        // Pattern B: X.prototype.method = function(...)
        m = /^\s*([A-Za-z_$][\w$.]*)\.prototype\.([A-Za-z_$][\w$]*)\s*=\s*function\s*\(([^)]*)\)/.exec(after);
        if (m) {
            const owner = m[1], name = m[2], jsParams = splitParamNames(m[3]);
            recordSymbol({ kind: 'instance', owner, name, memberType: 'method', params: mergeParams(params, jsParams), ret: retType || 'any', desc, deprecated, file: rel });
            continue;
        }

        // Pattern C: proto.method = function(...) / _p.method
        m = /^\s*(proto|_p|regionProto|dirtyRegionProto|locProto|baseProto)\.([A-Za-z_$][\w$]*)\s*=\s*function\s*\(([^)]*)\)/.exec(after);
        if (m) {
            const owner = protoOwners[m[1]] || (cont && cont.owner);
            if (owner) recordSymbol({ kind: 'instance', owner, name: m[2], memberType: 'method', params: mergeParams(params, splitParamNames(m[3])), ret: retType || 'any', desc, deprecated, file: rel });
            continue;
        }

        // Pattern D: plain function declaration / var fn = function
        m = /^\s*(?:var\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/.exec(after) || /^\s*var\s+([A-Za-z_$][\w$]*)\s*=\s*function\s*\(([^)]*)\)/.exec(after);
        if (m) {
            const name = m[1];
            const full = (memberOf ? memberOf + '.' + name : (NS_ROOTS.has(name.split('.')[0]) ? name : null));
            if (full) recordSymbol({ kind: 'function', name: full, params: mergeParams(params, splitParamNames(m[2])), ret: retType || 'any', desc, deprecated, file: rel, isStatic });
            continue;
        }

        // Pattern E: @expose _p.prop; or cc.defineGetterSetter(...)
        m = /^\s*(?:proto|_p|regionProto|dirtyRegionProto)\.([A-Za-z_$][\w$]*)\s*;/.exec(after);
        if (m && doc.has('expose')) {
            const owner = protoOwners[RegExp.$1] || (cont && cont.owner);
            if (owner) recordSymbol({ kind: 'instance', owner, name: m[1], memberType: 'property', type: typeTag ? parseBracedType(typeTag).type : 'any', desc, deprecated, file: rel });
            continue;
        }

        // Pattern F: object literal member `foo: function(...)`
        m = /^\s*["']?([A-Za-z_$][\w$]*)["']?\s*:\s*function\s*\(([^)]*)\)/.exec(after) || /^\s*["']?([A-Za-z_$][\w$]*)["']?\s*:\s*([^\n,]{1,120})/.exec(after);
        if (m && (cont || memberOf)) {
            const owner = cont ? cont.owner : memberOf;
            const name = m[1];
            const fullOwner = owner && !NS_ROOTS.has(owner.split('.')[0]) ? null : owner;
            if (fullOwner) {
                const fnMatch = /^\s*["']?[A-Za-z_$][\w$]*["']?\s*:\s*function\s*\(([^)]*)\)/.exec(after);
                const isFn = !!fnMatch || isFunc;
                const staticMember = isStatic || (cont && cont.static);
                const kind = staticMember ? 'static-class' : 'instance';
                const jsParams = fnMatch ? splitParamNames(fnMatch[1]) : [];
                recordSymbol({
                    kind, owner: fullOwner, name,
                    memberType: isFn ? 'method' : 'property',
                    params: isFn ? mergeParams(params, jsParams) : undefined,
                    ret: isFn ? (retType || 'any') : undefined,
                    type: isFn ? undefined : ((typeTag ? parseBracedType(typeTag).type : null) || literalType(m[2]) || 'any'),
                    desc, deprecated, file: rel
                });
                continue;
            }
        }

        // Pattern G: explicit @name / @memberof
        if (nameTag && memberOf) {
            const full = memberOf + (isStatic ? '.' : '#') + nameTag;
            const clsName = memberOf.replace('#', '');
            if (isFunc || retTag || params.length) {
                recordSymbol({ kind: isStatic ? 'static-class' : 'instance', owner: clsName, name: nameTag, memberType: 'method', params, ret: retType || 'any', desc, deprecated, file: rel });
            } else {
                recordSymbol({ kind: isStatic ? 'static-class' : 'instance', owner: clsName, name: nameTag, memberType: 'property', type: typeTag ? parseBracedType(typeTag).type : 'any', desc, deprecated, file: rel });
            }
            continue;
        }

        // Pattern H: standalone @name cc.Foo ...
        if (nameTag && NS_ROOTS.has(nameTag.split('.')[0])) {
            if (isFunc || retTag || params.length) {
                recordSymbol({ kind: 'function', name: nameTag, params, ret: retType || 'any', desc, deprecated, file: rel, isStatic });
            } else {
                recordSymbol({ kind: 'var', name: nameTag, type: typeTag ? parseBracedType(typeTag).type : 'any', desc, deprecated, file: rel });
            }
            continue;
        }

        // Pattern I: @property tags on a @lends or @memberof class with no direct code match
        if (props.length && (cont || memberOf || lends)) {
            const owner = (cont && cont.owner) || memberOf || lends;
            if (owner && NS_ROOTS.has(owner.split('.')[0])) {
                for (const p of props) {
                    recordSymbol({ kind: isStatic || (cont && cont.static) ? 'static-class' : 'instance', owner: owner.replace('#', ''), name: p.name, memberType: 'property', type: p.type, desc: p.desc, deprecated, file: rel });
                }
            }
        }
    }

    // 2. Non-JSDoc assignments (catch undocumented API)
    const assignRe = /^\s*(?:(?:var|let|const)\s+)?((?:cc|ccs|ccui|sp|gaf|Box2D|cp|io|plugin|pluginx)\.[A-Za-z_$][\w$.]*)\s*=\s*([^\n;]{0,160})/gm;
    while ((m = assignRe.exec(src))) {
        const full = m[1], rhs = m[2];
        if (MODEL.funcs.has(full) || MODEL.vars.has(full) || MODEL.classes.has(full)) continue;
        if (/\bprototype\b/.test(full)) continue;
        if (/^function\b/.test(rhs)) {
            recordSymbol({ kind: 'function', name: full, params: mergeParams([], paramNamesFromJs(rhs)), ret: 'any', file: rel });
        } else if (/\.extend\s*\(/.test(rhs)) {
            const ext = /([A-Za-z_$][\w$.]*)\.extend\s*\(/.exec(rhs);
            recordSymbol({ kind: 'class', name: full, ext: ext ? ext[1] : null, file: rel });
        } else if (/^\{/.test(rhs) || /\/\*\*[\s\S]*\*\/\s*\{/.test(rhs)) {
            recordSymbol({ kind: 'var', name: full, type: 'any', file: rel });
        } else {
            const t = literalType(rhs);
            if (t) recordSymbol({ kind: 'var', name: full, type: t, file: rel });
        }
    }

    // 3. cc.defineGetterSetter(_p, "name", getter, setter) -> resolve in post-pass
    const getterRe = /cc\.defineGetterSetter\s*\(\s*(?:_p|proto)\s*,\s*["']([^"']+)["']\s*,\s*([A-Za-z_$][\w$.]*)\s*,/g;
    while ((m = getterRe.exec(src))) {
        PENDING_GETTERS.push({ rel, prop: m[1], getter: m[2].split('.').pop(), owner: protoOwners['_p'] || protoOwners['proto'] || (enclosing(m.index) && enclosing(m.index).owner) });
    }
    // 4. Infer `this.prop` fields inside constructor-style class functions
    const ctorRe = /\b((?:cc|ccs|ccui|sp|gaf)\.[A-Za-z_$][\w$.]*)\s*=\s*function\s*\(([^)]*)\)\s*\{/g;
    let cm;
    while ((cm = ctorRe.exec(src))) {
        const owner = cm[1];
        const cls = MODEL.classes.get(owner);
        if (!cls) continue;
        const close = matchBrace(src, cm.index + cm[0].length - 1);
        if (close < 0) continue;
        const body = src.slice(cm.index + cm[0].length, close);
        const fieldRe = /(\/\*\*([\s\S]*?)\*\/\s*)?this\.([A-Za-z_$][\w$]*)\s*=/g;
        let fm2;
        while ((fm2 = fieldRe.exec(body))) {
            const prop = fm2[3];
            if (prop.startsWith('_')) continue;
            if (cls.props.has(prop) || cls.methods.has(prop)) continue;
            const doc = fm2[2] ? parseJsdoc(fm2[2]) : null;
            const tt = doc && doc.one('type');
            recordSymbol({ kind: 'instance', owner, name: prop, memberType: 'property',
                type: tt ? parseBracedType(tt).type : 'any',
                desc: doc ? doc.desc.split('\n')[0] : '', file: rel });
        }
    }

    // 5. Infer undocumented public prototype methods on known classes
    const protMethodRe = /\b([A-Za-z_$][\w$.]*)\.prototype\.([A-Za-z_$][\w$]*)\s*=\s*function\s*\(([^)]*)\)/g;
    let pm2;
    while ((pm2 = protMethodRe.exec(src))) {
        const owner = pm2[1], name = pm2[2];
        if (name.startsWith('_')) continue;
        const cls = MODEL.classes.get(owner);
        if (!cls || cls.methods.has(name) || cls.props.has(name)) continue;
        recordSymbol({ kind: 'instance', owner, name, memberType: 'method',
            params: splitParamNames(pm2[3]).map(n => ({ name: n, type: 'any', optional: false })),
            ret: 'any', file: rel });
    }

    // 6. Infer undocumented public methods in known class .extend({ ... }) literals
    for (const c of containers) {
        if (c.kind === 'lends' && c.static) continue;
        const cls = MODEL.classes.get(c.owner);
        if (!cls) continue;
        const body = src.slice(c.start + 1, c.end);
        let depth = 0, inStr = null, inLine = false, inBlock = false, lineStart = 0, lineStartDepth = 0;
        for (let i = 0; i <= body.length; i++) {
            const ch = body[i], nx = body[i + 1];
            if (inLine) { if (ch === '\n') { inLine = false; lineStart = i + 1; } continue; }
            if (inBlock) { if (ch === '*' && nx === '/') { inBlock = false; i++; } continue; }
            if (inStr) { if (ch === '\\') { i++; continue; } if (ch === inStr) inStr = null; continue; }
            if (ch === '/' && nx === '/') { inLine = true; i++; continue; }
            if (ch === '/' && nx === '*') { inBlock = true; i++; continue; }
            if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; continue; }
            if (ch === '{' || ch === '(' || ch === '[') { depth++; continue; }
            if (ch === '}' || ch === ')' || ch === ']') { depth--; continue; }
            if (ch === '\n') {
                if (lineStartDepth === 0) {
                    const line = body.slice(lineStart, i).trim();
                    const mm = /^([A-Za-z_$][\w$]*)\s*:\s*function\s*\(([^)]*)\)/.exec(line);
                    if (mm && !mm[1].startsWith('_') && !cls.methods.has(mm[1]) && !cls.props.has(mm[1])) {
                        recordSymbol({ kind: c.static ? 'static-class' : 'instance', owner: c.owner,
                            name: mm[1], memberType: 'method',
                            params: splitParamNames(mm[2]).map(n => ({ name: n, type: 'any', optional: false })),
                            ret: 'any', file: rel });
                    }
                }
                lineStart = i + 1;
                lineStartDepth = depth;
            }
        }
    }
}

function splitParamNames(s) {
    return (s || '').split(',').map(x => x.trim()).filter(Boolean).map(x => x.replace(/=.*$/, '').replace(/^\.\.\./, '').trim());
}
function mergeParams(docParams, jsParams) {
    const out = docParams.slice();
    for (let i = out.length; i < jsParams.length; i++) {
        let n = jsParams[i];
        out.push({ name: n, type: 'any', optional: /^_/.test(n) ? false : false, desc: '' });
    }
    // align names from JS when doc param name differs
    for (let i = 0; i < Math.min(out.length, jsParams.length); i++) {
        if (out[i].name !== jsParams[i]) out[i].name = jsParams[i];
    }
    return out;
}

for (const rel of files) processFile(rel);
for (const g of PENDING_GETTERS) {
    const cls = MODEL.classes.get(g.owner);
    if (!cls) continue;
    if (cls.props.has(g.prop) || cls.methods.has(g.prop)) continue;
    let type = 'any';
    for (const c of MODEL.classes.values()) {
        const m = c.methods.get(g.getter);
        if (m && m.ret && m.ret !== 'any' && m.ret !== 'void') { type = m.ret; break; }
    }
    const decl = { kind: 'instance', owner: g.owner, name: g.prop, memberType: 'property', type, file: g.rel };
    addMember(cls.props, g.prop, decl, g.rel);
    getFileModel(g.rel).members.push({ type: 'instance', cls: cls.name, name: g.prop });
}

// Report stats
let nCls = 0, nMeth = 0, nProp = 0, nFn = 0, nVar = 0;
for (const c of MODEL.classes.values()) { nCls++; nMeth += c.methods.size + c.statics.size; nProp += c.props.size + c.staticsProps.size; }
nFn = MODEL.funcs.size; nVar = MODEL.vars.size;
console.log(`Parsed ${files.length} files, ${nCls} classes, ${nMeth} methods, ${nProp} properties, ${nFn} functions, ${nVar} variables.`);

// =====================================================================
// Emit .d.ts declarations
// =====================================================================
const PRIMITIVES = {
    'Number': 'number', 'int': 'number', 'uint': 'number', 'float': 'number', 'double': 'number',
    'long': 'number', 'short': 'number', 'byte': 'number', 'Integer': 'number', 'Float': 'number',
    'String': 'string', 'char': 'string',
    'Boolean': 'boolean', 'bool': 'boolean',
    'Void': 'void', 'void': 'void',
    '*': 'any', 'Any': 'any', 'any': 'any', 'Object': 'any', 'object': 'any', 'mixed': 'any',
    'Hash': 'any', 'JSON': 'any', 'Array': 'any[]',
    'Function': 'Function', 'function': 'Function', 'Callable': 'Function',
    'this': 'this', 'null': 'null', 'undefined': 'undefined', 'true': 'true', 'false': 'false'
};
const DOM_TYPES = new Set([
    'HTMLElement', 'HTMLCanvasElement', 'HTMLImageElement', 'HTMLDivElement', 'HTMLInputElement',
    'HTMLVideoElement', 'HTMLAudioElement', 'HTMLScriptElement', 'CanvasRenderingContext2D',
    'WebGLRenderingContext', 'WebGLProgram', 'WebGLShader', 'WebGLTexture', 'WebGLBuffer',
    'WebGLFramebuffer', 'WebGLUniformLocation', 'ImageData', 'XMLHttpRequest', 'Date', 'RegExp',
    'Error', 'Event', 'TouchEvent', 'MouseEvent', 'KeyboardEvent', 'UIEvent', 'AudioContext',
    'Element', 'Document', 'Window', 'Navigator', 'File', 'Blob', 'ArrayBuffer', 'Uint8Array',
    'Uint16Array', 'Uint32Array', 'Int8Array', 'Float32Array', 'Float64Array', 'Promise', 'Map',
    'Set', 'ArrayBufferView', 'Touch', 'CanvasGradient', 'CanvasPattern', 'Storage', 'Node'
]);
const KNOWN_TYPES = new Set([...MODEL.classes.keys(), ...MODEL.namespaces]);
const TYPE_NAMES = new Set(MODEL.classes.keys());
const RESERVED = new Set(['default', 'class', 'function', 'new', 'delete', 'in', 'var', 'let', 'const',
    'return', 'if', 'else', 'for', 'while', 'switch', 'case', 'break', 'continue', 'this', 'super',
    'import', 'export', 'extends', 'implements', 'interface', 'package', 'private', 'public',
    'static', 'yield', 'arguments', 'eval', 'null', 'true', 'false', 'typeof', 'void', 'do', 'try',
    'catch', 'finally', 'throw', 'with', 'enum', 'abstract', 'boolean', 'number', 'string', 'symbol']);

function convertType(raw, ns) {
    if (!raw) return 'any';
    let s = String(raw).trim().replace(/^\{|\}$/g, '').trim();
    s = s.replace(/\?/g, '').replace(/\bmodule:[^~.\s]*~?/g, '');
    let parts = [];
    for (const chunk of splitTop(s, '|')) {
        for (const piece of splitTop(chunk, ',')) parts.push(...piece.split(/\s+or\s+/));
    }
    const out = [];
    for (const p of parts) {
        const t = p.trim();
        if (!t) continue;
        let m = /^Array(?:\.<|<)\s*([\s\S]*?)\s*>?$/.exec(t);
        if (m) { out.push(convertType(m[1], ns) + '[]'); continue; }
        if (/\[\]$/.test(t)) { out.push(convertType(t.slice(0, -2), ns) + '[]'); continue; }
        if (/^(?:function|Function|Callable)\b/.test(t)) { out.push('Function'); continue; }
        if (t.startsWith('{') || t.startsWith('[') || t.includes('<')) { out.push('any'); continue; }
        if (PRIMITIVES[t] !== undefined) { out.push(PRIMITIVES[t]); continue; }
        if (t === 'Image') { out.push('HTMLImageElement'); continue; }
        if (DOM_TYPES.has(t)) { out.push(t); continue; }
        if (TYPE_NAMES.has(t)) { out.push(t); continue; }
        if (ns) {
            const q = ns + '.' + t;
            if (TYPE_NAMES.has(q)) { out.push(q); continue; }
        }
        out.push('any');
    }
    const uniq = [...new Set(out)];
    if (uniq.includes('any')) return 'any';
    return uniq.join(' | ') || 'any';
}

function sanitizeIdent(name) {
    let n = String(name || 'arg').replace(/[^\w$]/g, '_');
    if (!/^[A-Za-z_$]/.test(n)) n = '_' + n;
    if (RESERVED.has(n)) n = '_' + n;
    return n;
}
function memberKey(name) {
    return /^[A-Za-z_$][\w$]*$/.test(name) && !RESERVED.has(name) ? name : JSON.stringify(name);
}
function fmtParams(params, ns) {
    const seen = new Set();
    let list = (params || []).map((p, i) => {
        let name = sanitizeIdent(p.name || ('arg' + i));
        while (seen.has(name)) name += '_';
        seen.add(name);
        const t = convertType(p.type, ns);
        const variadic = !!p.variadic;
        return { name, type: variadic ? (t.endsWith('[]') ? t : t + '[]') : t, optional: !!p.optional, variadic };
    });
    let optionalSeen = false;
    for (let i = list.length - 1; i >= 0; i--) if (list[i].optional || i >= 1) { optionalSeen = true; break; }
    const parts = list.map((p, i) => p.variadic ? `...${p.name}: ${p.type}` : `${p.name}${p.optional || i >= 1 ? '?' : ''}: ${p.type}`);
    if (!list.some(p => p.variadic)) {
        let rest = 'args';
        while (list.some(p => p.name === rest)) rest += '_';
        parts.push('...' + rest + ': any[]');
    }
    return parts.join(', ');
}
function cleanDesc(text) {
    return String(text || '').split('\n')[0].replace(/\*\//g, '* /').trim();
}
function docComment(desc, deprecated) {
    const lines = [];
    const d = cleanDesc(desc);
    if (d) lines.push(d);
    if (deprecated) lines.push('@deprecated ' + cleanDesc(deprecated));
    if (!lines.length) return '';
    return '/** ' + lines.join('\n * ') + ' */\n';
}
function indent(s, n) {
    const pad = ' '.repeat(n);
    return s.split('\n').map(l => l ? pad + l : l).join('\n');
}

const EMITTED = new Map(); // rel -> { ns: string -> lines[] }
function bucketFor(rel, fullName) {
    if (!EMITTED.has(rel)) EMITTED.set(rel, new Map());
    const map = EMITTED.get(rel);
    const parts = fullName.split('.');
    const ns = parts.slice(0, -1).join('.');
    if (!map.has(ns)) map.set(ns, []);
    return { ns, lines: map.get(ns) };
}
function pushItem(rel, fullName, text) {
    const { lines } = bucketFor(rel, fullName);
    lines.push(text);
}

function hasCycle(cls, visited = new Set()) {
    if (!cls.ext) return false;
    if (visited.has(cls.name)) return true;
    visited.add(cls.name);
    const parent = MODEL.classes.get(cls.ext);
    if (!parent) return false;
    return hasCycle(parent, visited);
}

// Widen overridden members whose types conflict with an ancestor (JS dynamic overrides)
function ancestorChain(cls, visited) {
    visited = visited || new Set([cls.name]);
    const out = [];
    let p = cls.ext && MODEL.classes.get(cls.ext);
    while (p && !visited.has(p.name)) {
        visited.add(p.name);
        out.push(p);
        p = p.ext && MODEL.classes.get(p.ext);
    }
    return out;
}
function sigOf(d, isMethod) {
    return isMethod ? '(' + (d.params || []).map(p => convertType(p.type)).join(',') + '):' + convertType(d.ret) : convertType(d.type);
}
for (const cls of MODEL.classes.values()) {
    const ancestors = ancestorChain(cls);
    if (!ancestors.length) continue;
    const inheritedProps = new Map(), inheritedMethods = new Map();
    for (const a of ancestors) {
        for (const [k, v] of a.props) if (!inheritedProps.has(k)) inheritedProps.set(k, sigOf(v, false));
        for (const [k, v] of a.methods) if (!inheritedMethods.has(k)) inheritedMethods.set(k, sigOf(v, true));
    }
    for (const [k, v] of cls.props) {
        if (inheritedProps.has(k) && inheritedProps.get(k) !== sigOf(v, false)) {
            v.type = 'any';
        }
    }
    for (const [k, v] of cls.methods) {
        if (inheritedMethods.has(k) && inheritedMethods.get(k) !== sigOf(v, true)) {
            v.params = (v.params || []).map(p => ({ name: p.name, type: 'any', optional: true }));
            v.ret = 'any';
        }
    }
}

const EXTRA_INTERFACE_MEMBERS = new Map();
function pushInterfaceMember(rel, targetFullName, line) {
    const k = rel + '|' + targetFullName;
    if (!EXTRA_INTERFACE_MEMBERS.has(k)) EXTRA_INTERFACE_MEMBERS.set(k, []);
    EXTRA_INTERFACE_MEMBERS.get(k).push(line);
}

// Singleton variables documented with a concrete type (e.g. cc.loader: cc.Loader)
const TYPED_NAMESPACE_VARS = new Map();
for (const v of MODEL.vars.values()) {
    const t = convertType(v.type, splitNamespace(v.name).ns);
    if (TYPE_NAMES.has(t)) TYPED_NAMESPACE_VARS.set(v.name, t);
}

// Emit class constructors, instance interfaces and statics
const NAMESPACE_DECLS = new Set();
for (const cls of MODEL.classes.values()) {
    const { ns, short } = splitNamespace(cls.name);
    const key = memberKey(short);
    const isMethod = d => !!d.params || d.memberType === 'method';

    // Constructor class declaration in defining file (merges with interface & namespace)
    if (cls.file) {
        const ctor = `constructor(${fmtParams(cls.ctorParams, ns)});`;
        pushItem(cls.file, cls.name, docComment(cls.desc, cls.deprecated) + `class ${key} {\n${indent(ctor, 4)}\n}`);
    }

    // Instance members grouped by origin file
    const byFile = new Map();
    for (const p of cls.props.values()) {
        if (!byFile.has(p.file)) byFile.set(p.file, []);
        byFile.get(p.file).push(docComment(p.desc, p.deprecated) + `${memberKey(p.name)}: ${convertType(p.type, ns)};`);
    }
    for (const m of cls.methods.values()) {
        if (m.name === 'constructor') continue;
        if (!byFile.has(m.file)) byFile.set(m.file, []);
        const sig = m.name === 'ctor'
            ? `ctor(...args: any[]): any;`
            : `${memberKey(m.name)}(${fmtParams(m.params, ns)}): ${convertType(m.ret, ns)};`;
        byFile.get(m.file).push(docComment(m.desc, m.deprecated) + sig);
    }
    for (const [rel, body] of byFile) {
        if (!body.length) continue;
        let ext = '';
        if (cls.file === rel && cls.ext && KNOWN_TYPES.has(cls.ext) && !hasCycle(cls)) ext = ' extends ' + convertType(cls.ext, ns);
        pushItem(rel, cls.name, `interface ${key}${ext} {\n${indent(body.join('\n'), 4)}\n}`);
    }
    if (cls.file && (!byFile.has(cls.file) || !byFile.get(cls.file).length)) {
        let ext = '';
        if (cls.ext && KNOWN_TYPES.has(cls.ext) && !hasCycle(cls)) ext = ' extends ' + convertType(cls.ext, ns);
        pushItem(cls.file, cls.name, `interface ${key}${ext} {}`);
    }

    // Static members grouped by origin file inside namespace <Short>
    const staticsByFile = new Map();
    for (const p of cls.staticsProps.values()) {
        if (!staticsByFile.has(p.file)) staticsByFile.set(p.file, []);
        staticsByFile.get(p.file).push(`const ${memberKey(p.name)}: ${convertType(p.type, ns)};`);
    }
    for (const m of cls.statics.values()) {
        if (!staticsByFile.has(m.file)) staticsByFile.set(m.file, []);
        staticsByFile.get(m.file).push(`${memberKey(m.name)}(${fmtParams(m.params, ns)}): ${convertType(m.ret, ns)};`);
    }
    for (const [rel, body] of staticsByFile) {
        if (!body.length) continue;
        const targetType = TYPED_NAMESPACE_VARS.get(cls.name);
        if (targetType) {
            for (const l of body) pushInterfaceMember(rel, targetType, l.replace(/^const /, ''));
        } else {
            NAMESPACE_DECLS.add(cls.name);
            pushItem(rel, cls.name, `namespace ${key} {\n${indent(body.join('\n'), 4)}\n}`);
        }
    }
}

for (const fn of MODEL.funcs.values()) {
    const { ns, short } = splitNamespace(fn.name);
    const target = TYPED_NAMESPACE_VARS.get(ns);
    const sig = docComment(fn.desc, fn.deprecated) +
        `${target ? '' : 'function '}${memberKey(short)}(${fmtParams(fn.params, ns)}): ${convertType(fn.ret, ns)};`;
    if (target) pushInterfaceMember(fn.file, target, sig); else pushItem(fn.file, fn.name, sig);
}
const classNames = new Set(MODEL.classes.keys());
const funcNames = new Set(MODEL.funcs.keys());
const NAMESPACE_FULL = new Set([...NAMESPACE_DECLS, ...MODEL.namespaces]);
for (const map of EMITTED.values()) {
    for (const ns of map.keys()) {
        const parts = ns.split('.').filter(Boolean);
        for (let i = 1; i <= parts.length; i++) NAMESPACE_FULL.add(parts.slice(0, i).join('.'));
    }
}
for (const v of MODEL.vars.values()) {
    if (classNames.has(v.name) || funcNames.has(v.name) || (NAMESPACE_FULL.has(v.name) && !TYPED_NAMESPACE_VARS.has(v.name)) || NS_ROOTS.has(v.name)) continue;
    const { short } = splitNamespace(v.name);
    const target = TYPED_NAMESPACE_VARS.get(splitNamespace(v.name).ns);
    const varSig = docComment(v.desc, v.deprecated) +
        `${target ? '' : 'const '}${memberKey(short)}: ${convertType(v.type, splitNamespace(v.name).ns)};`;
    if (target) pushInterfaceMember(v.file, target, varSig); else pushItem(v.file, v.name, varSig);
}

// Emit nested namespaces
function renderNsTree(entries, level) {
    let out = [];
    const pad = ' '.repeat(level * 4);
    for (const line of entries) out.push(indent(line, 0));
    const children = [...entries.byChild.entries()] || [];
    return out;
}
function buildTree(map, prefix) {
    // map: ns string -> lines[]; produce tree of { lines: [], children: Map<short, node> }
    const root = { lines: [], children: new Map() };
    for (const [ns, lines] of map) {
        let node = root;
        if (ns && ns !== prefix) {
            const parts = ns.split('.').slice(prefix ? prefix.split('.').length : 0);
            for (const p of parts) {
                if (!node.children.has(p)) node.children.set(p, { lines: [], children: new Map() });
                node = node.children.get(p);
            }
        }
        node.lines.push(...lines);
    }
    return root;
}
function renderTree(node, level) {
    const pad = ' '.repeat(level * 4);
    let out = [];
    for (const l of node.lines) out.push(indent(l, level * 4));
    for (const [name, child] of node.children) {
        out.push(`${pad}namespace ${memberKey(name)} {`);
        out.push(renderTree(child, level + 1));
        out.push(`${pad}}`);
    }
    return out.join('\n');
}

// Manual stubs for third-party / internal files without API declarations
const STUBS = {
    'external/socketio/socket.io.min.js': 'declare namespace io {}\n',
    'external/socketio/socket.io.js': 'declare namespace io {}\n',
    'external/box2d/box2d.js': 'declare namespace Box2D {}\n',
    'external/chipmunk/chipmunk.js': 'declare namespace cp {}\n',
};

// V3.13 alias symbols that are runtime aliases of core classes
const TYPE_ALIASES = {
    'ccs.Class': ['cc.Class', 'extensions/cocostudio/CocoStudio.js'],
    'ccs.Node': ['cc.Node', 'extensions/cocostudio/CocoStudio.js'],
    'ccs.Sprite': ['cc.Sprite', 'extensions/cocostudio/CocoStudio.js'],
    'ccs.Component': ['cc.Component', 'extensions/cocostudio/CocoStudio.js'],
    'ccui.Class': ['cc.Class', 'extensions/ccui/system/CocosGUI.js'],
    'ccui.Node': ['cc.Node', 'extensions/ccui/system/CocosGUI.js'],
    'ccui.ProtectedNode': ['cc.ProtectedNode', 'extensions/ccui/system/CocosGUI.js']
};
for (const [alias, [target, file]] of Object.entries(TYPE_ALIASES)) {
    if (MODEL.classes.has(alias)) continue;
    const { short } = splitNamespace(alias);
    pushItem(file, alias, `type ${short} = ${target};\nconst ${short}: typeof ${target};`);
}

for (const [k, body] of EXTRA_INTERFACE_MEMBERS) {
    const [rel, target] = k.split('|');
    const { short } = splitNamespace(target);
    pushItem(rel, target, `interface ${memberKey(short)} {\n${indent(body.join('\n'), 4)}\n}`);
}

fs.mkdirSync(OUT, { recursive: true });
const refs = [];
for (const rel of files) {
    const outRel = rel.replace(/\.js$/, '.d.ts');
    const target = path.join(OUT, outRel);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const map = EMITTED.get(rel) || new Map();
    const chunks = [
        `// Type declarations for src/${rel}`,
        `// Derived from the cocos2d.js API documentation and JSDoc in the engine source.`,
        ''
    ];
    const roots = new Set();
    for (const ns of map.keys()) roots.add((ns.split('.')[0] || 'cc'));
    if (STUBS[rel]) { chunks.push(STUBS[rel].trimEnd()); chunks.push(''); }
    for (const root of [...roots].sort()) {
        const tree = buildTree(map, root);
        chunks.push(`declare namespace ${memberKey(root)} {`);
        chunks.push(renderTree(tree, 1));
        chunks.push('}');
        chunks.push('');
    }
    if (!roots.size && !STUBS[rel]) {
        chunks.push('// Internal implementation module without public API declarations.');
        chunks.push('declare namespace cc {}');
        chunks.push('');
    }
    fs.writeFileSync(target, chunks.join('\n'));
    refs.push(outRel);
}
fs.writeFileSync(path.join(OUT, 'index.d.ts'),
    '// Ambient type declarations for src/ (generated from JSDoc / API documentation).\n' +
    refs.map(r => `/// <reference path="${r}" />`).join('\n') + '\n');
console.log('Generated', refs.length, 'declaration files in @types/');
fs.writeFileSync(MODEL_CACHE, JSON.stringify({
    classes: Object.fromEntries([...MODEL.classes.entries()].map(([k, v]) => [k, {
        file: v.file, ext: v.ext, ctorParams: v.ctorParams,
        props: [...v.props], methods: [...v.methods], statics: [...v.statics], staticsProps: [...v.staticsProps]
    }])),
    funcs: [...MODEL.funcs], vars: [...MODEL.vars], namespaces: [...MODEL.namespaces]
}));
