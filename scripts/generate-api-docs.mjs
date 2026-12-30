#!/usr/bin/env bun
'use strict';
// Generate English (docs/api/) and Chinese (docs/zh/api/) Markdown API references
// from the source JSDoc model cache produced by scripts/generate-types.mjs.
// The English edition is the baseline; the Chinese edition mirrors its structure
// and translates template labels and member descriptions using the checked-in
// English-to-Chinese description glossary (scripts/zh-descriptions.json).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const MODEL_CACHE = path.join(ROOT, 'scripts', '.model-stats.json');

if (!fs.existsSync(MODEL_CACHE)) {
    console.error('Missing model cache. Run `bun run types:gen` first.');
    process.exit(1);
}
const MODEL = JSON.parse(fs.readFileSync(MODEL_CACHE, 'utf8'));
const ZH_GLOSSARY = path.join(ROOT, 'scripts', 'zh-descriptions.json');
const ZH_DESC = fs.existsSync(ZH_GLOSSARY)
    ? JSON.parse(fs.readFileSync(ZH_GLOSSARY, 'utf8'))
    : {};
const V313_COUNT = 407;
let zhDescMisses = 0;

function localizeDesc(text, loc) {
    if (loc !== 'zh' || !text) return text;
    if (Object.prototype.hasOwnProperty.call(ZH_DESC, text)) return ZH_DESC[text];
    zhDescMisses++;
    return text;
}

const LABELS = {
    en: {
        boot: 'Boot & Loader',
        cocos2d: {
            actions: 'Actions', actions3d: 'Actions 3D', audio: 'Audio',
            'clipping-nodes': 'Clipping Nodes', compression: 'Compression',
            core: 'Core', effects: 'Effects', kazmath: 'Kazmath',
            labels: 'Labels', menus: 'Menus', 'motion-streak': 'Motion Streak',
            'node-grid': 'Node Grid', parallax: 'Parallax', particle: 'Particle',
            physics: 'Physics', 'progress-timer': 'Progress Timer',
            'render-texture': 'Render Texture', shaders: 'Shaders',
            'shape-nodes': 'Shape Nodes', 'text-input': 'Text Input',
            'tilemap': 'Tilemap', transitions: 'Transitions'
        },
        extensions: {
            'ccb-reader': 'CocosBuilder Reader', ccpool: 'Object Pool',
            ccui: 'CCUI Widgets', cocostudio: 'CocosStudio', editbox: 'EditBox',
            gui: 'Extended GUI', runtime: 'Runtime Loader', spine: 'Spine'
        },
        external: {
            box2d: 'Box2D', chipmunk: 'Chipmunk', gaf: 'GAF',
            pluginx: 'PluginX', socketio: 'Socket.IO'
        }
    },
    zh: {
        boot: '引导与加载',
        cocos2d: {
            actions: '动作 Actions', actions3d: '3D 动作 Actions3D', audio: '音频 Audio',
            'clipping-nodes': '裁剪节点 Clipping Nodes', compression: '压缩 Compression',
            core: '核心 Core', effects: '特效 Effects', kazmath: '数学 Kazmath',
            labels: '文本标签 Labels', menus: '菜单 Menus', 'motion-streak': '运动拖尾 Motion Streak',
            'node-grid': '节点网格 Node Grid', parallax: '视差 Parallax', particle: '粒子 Particle',
            physics: '物理 Physics', 'progress-timer': '进度计时器 Progress Timer',
            'render-texture': '渲染纹理 Render Texture', shaders: '着色器 Shaders',
            'shape-nodes': '图形节点 Shape Nodes', 'text-input': '文本输入 Text Input',
            'tilemap': '瓦片地图 Tilemap', transitions: '场景转场 Transitions'
        },
        extensions: {
            'ccb-reader': 'CocosBuilder 读取器', ccpool: '对象池 CCPool',
            ccui: 'UI 组件 CCUI', cocostudio: 'CocosStudio', editbox: '输入框 EditBox',
            gui: '扩展 GUI', runtime: '运行时加载 Runtime', spine: 'Spine 骨骼动画'
        },
        external: {
            box2d: 'Box2D', chipmunk: 'Chipmunk', gaf: 'GAF',
            pluginx: 'PluginX', socketio: 'Socket.IO'
        }
    }
};

const TEXT = {
    en: {
        indexTitle: 'API Reference',
        intro: 'cocos2d.js **v3.13** API reference generated from engine source JSDoc and public interfaces, aligned with the V3.13 Web API. Type signatures live in `@types/`.',
        namespace: 'Namespaces', namespaceTable: ['Namespace', 'Description'],
        namespaces: [
            ['`cc`', 'Engine core: nodes, actions, director, rendering, events, scheduler, particles, tilemaps, etc.'],
            ['`ccui`', 'CocosGUI widgets and layouts'],
            ['`ccs`', 'CocosStudio armature and timelines'],
            ['`sp`', 'Spine skeletal animation'],
            ['`gaf`', 'GAF animation runtime'],
            ['`Box2D` / `cp` / `io`', 'Third-party physics and networking libraries']
        ],
        moduleIndex: 'Module Directory',
        groups: [['boot', 'Boot & Loader'], ['cocos2d', 'Core Engine (cocos2d)'], ['extensions', 'Extensions (extensions)'], ['external', 'Third-party (external)']],
        tableHead: ['Document', 'Classes', 'Functions', 'Constants / Vars'],
        stats: 'Statistics',
        statPages: 'Module API pages (plus this overview)', statClasses: 'Classes & interfaces',
        statFuncs: 'Global functions', statVars: 'Constants & variables',
        statDts: 'TypeScript declarations (1:1 with `src/`)', statV313: 'V3.13 aligned symbols',
        note: 'Member descriptions are quoted from the English JSDoc in the engine source. The [Chinese edition](/zh/api/) mirrors this structure with translated descriptions.',
        sourceDir: 'Source', classes: 'classes', functions: 'functions', constants: 'constants / vars',
        classIndex: 'Class Index', classTable: ['Class', 'Extends', 'Description'],
        constructor: 'Constructor', properties: 'Properties', methods: 'Methods',
        staticProperties: 'Static Properties', staticMethods: 'Static Methods',
        signature: 'Signature', description: 'Description', name: 'Name', type: 'Type',
        inherits: 'Inherits from', definedIn: 'Defined in', deprecated: 'Deprecated',
        globalFunctions: 'Global Functions', constantsVars: 'Constants & Variables',
        deprecatedNote: '**Deprecated**', dash: '—', colon: ':'
    },
    zh: {
        indexTitle: 'API 参考',
        intro: 'cocos2d.js **v3.13** API 参考由引擎源码 JSDoc 与公开接口生成，与 V3.13 Web API 对齐；类型签名参见 `@types/`。',
        namespace: '命名空间', namespaceTable: ['命名空间', '说明'],
        namespaces: [
            ['`cc`', '引擎核心：节点、动作、导演、渲染、事件、调度、粒子、瓦片地图等'],
            ['`ccui`', 'CocosGUI UI 组件与布局'],
            ['`ccs`', 'CocosStudio 骨骼动画与时间线'],
            ['`sp`', 'Spine 骨骼动画'],
            ['`gaf`', 'GAF 动画运行时'],
            ['`Box2D` / `cp` / `io`', '第三方物理与网络库']
        ],
        moduleIndex: '模块目录',
        groups: [['boot', '引导与加载'], ['cocos2d', '核心引擎（cocos2d）'], ['extensions', '扩展模块（extensions）'], ['external', '第三方库（external）']],
        tableHead: ['文档', '类', '函数', '常量/变量'],
        stats: '统计',
        statPages: '模块 API 页面（另含本总览页）', statClasses: '类与接口',
        statFuncs: '全局函数', statVars: '常量与变量',
        statDts: 'TypeScript 声明（与 `src/` 1:1 对应）', statV313: 'V3.13 对齐符号',
        note: '中文版结构和成员说明均以 [English](/api/) 英文文档为基准翻译；源码 API 签名保持一致。',
        sourceDir: '源码目录', classes: '类', functions: '函数', constants: '常量/变量',
        classIndex: '类索引', classTable: ['类', '继承自', '说明'],
        constructor: '构造函数', properties: '属性', methods: '方法',
        staticProperties: '静态属性', staticMethods: '静态方法',
        signature: '签名', description: '说明', name: '名称', type: '类型',
        inherits: '继承自', definedIn: '定义于', deprecated: '已弃用',
        globalFunctions: '全局函数', constantsVars: '常量与变量',
        deprecatedNote: '**已弃用**', dash: '—', colon: '：'
    }
};

const TYPE_MAP = {
    Number: 'number', String: 'string', Boolean: 'boolean', Array: 'any[]',
    Void: 'void', Object: 'any', int: 'number', float: 'number', uint: 'number', bool: 'boolean'
};

function clean(text, limit = 260) {
    let s = String(text || '')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    s = s.replace(/\{@link\s+([^}]+)\}/g, '$1');
    s = s.replace(/<[^>]+>/g, ' ');
    s = s.replace(/\s+/g, ' ').trim();
    s = s.replace(/\*\s*\/$/, '').trim();
    s = s.replace(/\|/g, '\\|').replace(/\*/g, '\\*');
    if (s.length > limit) s = s.slice(0, limit).replace(/\s+\S*$/, '') + '…';
    return s;
}

function tsType(s) {
    const parts = String(s || 'any').split('|').map(x => TYPE_MAP[x.trim()] || x.trim());
    return [...new Set(parts)].join(' | ');
}
function code(s) {
    return '`' + tsType(s).replace(/\|/g, '\\|') + '`';
}
function fmtParams(params) {
    return (params || []).map(p => {
        const t = code(p.type);
        const n = p.name || 'arg';
        if (p.variadic) return `...${n}: ${t}`;
        return `${n}${p.optional ? '?' : ''}: ${t}`;
    }).join(', ');
}
function fmtSig(name, decl, isMethod = true) {
    return isMethod
        ? `${name}(${fmtParams(decl.params)}) → ${code(decl.ret)}`
        : `${name}: ${code(decl.type)}`;
}
function descCell(decl, T, loc) {
    let d = localizeDesc(clean(decl.desc), loc);
    if (decl.deprecated) {
        const dep = localizeDesc(clean(decl.deprecated, 120), loc);
        d = (d ? d + ' ' : '') + `${T.deprecatedNote}${T.colon}${dep || T.dash}`;
    }
    return d || T.dash;
}
function entryList(items, isMethod, T, loc) {
    return items
        .filter(([name]) => !String(name).startsWith('_'))
        .sort((a, b) => String(a[0]).localeCompare(String(b[0])))
        .map(([name, decl]) => `| ${fmtSig(name, decl, isMethod)} | ${descCell(decl, T, loc)} |`);
}

const DTS_CACHE = new Map();
function dtsClassDesc(relFile, clsName, loc) {
    const dts = path.join(ROOT, '@types', relFile.replace(/\.js$/, '.d.ts'));
    if (!fs.existsSync(dts)) return '';
    if (!DTS_CACHE.has(dts)) DTS_CACHE.set(dts, fs.readFileSync(dts, 'utf8'));
    const src = DTS_CACHE.get(dts);
    const short = clsName.split('.').pop();
    const m = new RegExp('/\\*\\*((?:(?!\\*/)[\\s\\S])*?)\\*/\\s*class ' + short.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').exec(src);
    if (!m) return '';
    return localizeDesc(clean(m[1].trim().split('\n')[0].replace(/^\*\s*/, ''), 400), loc);
}

function renderClass(clsName, c, T, loc) {
    const lines = [`## \`${clsName}\``];
    const meta = [];
    const desc = dtsClassDesc(c.file, clsName, loc) || localizeDesc(clean(c.desc, 400), loc);
    if (desc) lines.push('', desc);
    if (c.ext) meta.push(`${T.inherits} \`${c.ext}\``);
    meta.push(`${T.definedIn} \`src/${c.file}\``);
    if (c.deprecated) meta.push(T.deprecated);
    lines.push('', '> ' + meta.join(' · '));
    const params = c.ctorParams || [];
    const hasCtor = (c.methods || []).some(([n]) => n === 'ctor');
    const shortName = clsName.split('.').pop();
    if (clsName.includes('.') && (params.length || hasCtor || /^[A-Z]/.test(shortName))) {
        lines.push('', `**${T.constructor}**${T.colon}new ${clsName}(${fmtParams(params)})`);
    }
    for (const [title, key, isMethod] of [
        [T.properties, 'props', false], [T.methods, 'methods', true],
        [T.staticProperties, 'staticsProps', false], [T.staticMethods, 'statics', true]
    ]) {
        const rows = entryList(c[key] || [], isMethod, T, loc);
        if (rows.length) lines.push('', `**${title}**`, '', `| ${T.signature} | ${T.description} |`, '| --- | --- |', ...rows);
    }
    lines.push('');
    return lines;
}

function groupOf(rel) {
    const p = String(rel || 'CCBoot.js').split('/');
    return p.length === 1 ? ['boot', 'boot'] : [p[0], p[1]];
}

const buckets = new Map();
function bucket(root, key) {
    const id = root + '/' + key;
    if (!buckets.has(id)) buckets.set(id, { root, key, classes: [], funcs: [], vars: [] });
    return buckets.get(id);
}
for (const [name, c] of Object.entries(MODEL.classes)) {
    const [root, key] = groupOf(c.file);
    bucket(root, key).classes.push([name, c]);
}
for (const [name, fn] of MODEL.funcs) {
    const [root, key] = groupOf(fn.file);
    bucket(root, key).funcs.push([name, fn]);
}
for (const [name, v] of MODEL.vars) {
    const [root, key] = groupOf(v.file);
    bucket(root, key).vars.push([name, v]);
}
for (const loc of ['en', 'zh']) {
    for (const [root, map] of [['cocos2d', LABELS[loc].cocos2d], ['extensions', LABELS[loc].extensions], ['external', LABELS[loc].external]]) {
        for (const key of Object.keys(map)) bucket(root, key);
    }
}

let totalPages = 0;
for (const loc of ['en', 'zh']) {
    const T = TEXT[loc];
    const L = LABELS[loc];
    const apiRoot = loc === 'en' ? path.join(ROOT, 'docs', 'api') : path.join(ROOT, 'docs', 'zh', 'api');
    fs.mkdirSync(apiRoot, { recursive: true });
    for (const g of ['cocos2d', 'extensions', 'external']) fs.mkdirSync(path.join(apiRoot, g), { recursive: true });

    const pageInfo = [];
    for (const data of [...buckets.values()].sort((a, b) => (a.root + '/' + a.key).localeCompare(b.root + '/' + b.key))) {
        const { root, key } = data;
        const title = root === 'boot' ? L.boot : (L[root] && L[root][key]) || key;
        const relDoc = root === 'boot' ? 'boot.md' : `${root}/${key}.md`;
        const srcPath = root === 'boot' ? 'src/' : `src/${root}/${key}/`;
        const classes = data.classes.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
        const funcs = data.funcs.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
        const vars_ = data.vars.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
        if (!classes.length && !funcs.length && !vars_.length) continue;

        const lines = [`# ${title}`, ''];
        lines.push(`${T.sourceDir}${T.colon}${loc === 'en' ? ' ' : ''}\`${srcPath}\` · ${T.classes} ${classes.length} · ${T.functions} ${funcs.length} · ${T.constants} ${vars_.length}`, '');
        if (classes.length) {
            lines.push(`## ${T.classIndex}`, '', `| ${T.classTable[0]} | ${T.classTable[1]} | ${T.classTable[2]} |`, '| --- | --- | --- |');
            for (const [name, c] of classes) {
                const d = dtsClassDesc(c.file, name, loc) || localizeDesc(clean(c.desc, 140), loc) || T.dash;
                lines.push(`| [${name}](#${name.toLowerCase().replace(/\./g, '')}) | ${code(c.ext || T.dash)} | ${d} |`);
            }
            lines.push('');
        }
        for (const [name, c] of classes) lines.push(...renderClass(name, c, T, loc));
        if (funcs.length) {
            lines.push(`## ${T.globalFunctions}`, '', `| ${T.signature} | ${T.description} |`, '| --- | --- |');
            for (const [name, fn] of funcs) lines.push(`| ${fmtSig(name, fn, true)} | ${descCell(fn, T, loc)} |`);
            lines.push('');
        }
        if (vars_.length) {
            lines.push(`## ${T.constantsVars}`, '', `| ${T.name} | ${T.type} | ${T.description} |`, '| --- | --- | --- |');
            for (const [name, v] of vars_) lines.push(`| \`${name}\` | ${code(v.type)} | ${descCell(v, T, loc)} |`);
            lines.push('');
        }
        fs.writeFileSync(path.join(apiRoot, relDoc), lines.join('\n'));
        pageInfo.push({ root, title, relDoc, nc: classes.length, nf: funcs.length, nv: vars_.length });
    }

    const idx = [
        `# ${T.indexTitle}`, '', T.intro, '', '::: tip', T.note, ':::', '',
        `## ${T.namespace}`, '', `| ${T.namespaceTable[0]} | ${T.namespaceTable[1]} |`, '| --- | --- |',
        ...T.namespaces.map(([a, b]) => `| ${a} | ${b} |`),
        '', `## ${T.moduleIndex}`, ''
    ];
    for (const [root, label] of T.groups) {
        const rows = pageInfo.filter(p => p.root === root);
        if (!rows.length) continue;
        idx.push(`### ${label}`, '', `| ${T.tableHead.join(' | ')} |`, '| --- | ---: | ---: | ---: |');
        for (const p of rows) idx.push(`| [${p.title}](./${p.relDoc}) | ${p.nc} | ${p.nf} | ${p.nv} |`);
        idx.push('');
    }
    idx.push(`## ${T.stats}`, '',
        `- ${T.statPages}${T.colon} ${pageInfo.length}`,
        `- ${T.statClasses}${T.colon} ${Object.keys(MODEL.classes).length}`,
        `- ${T.statFuncs}${T.colon} ${MODEL.funcs.length}`,
        `- ${T.statVars}${T.colon} ${MODEL.vars.length}`,
        `- ${T.statDts}${T.colon} 331`,
        `- ${T.statV313}${T.colon} ${V313_COUNT}`, '');
    fs.writeFileSync(path.join(apiRoot, 'index.md'), idx.join('\n'));
    totalPages += pageInfo.length + 1;
}
console.log(`Generated ${totalPages} API documentation pages (English + Chinese) in docs/api/ and docs/zh/api/`);
console.log(`Chinese descriptions translated: ${Object.keys(ZH_DESC).length}, untranslated lookups: ${zhDescMisses}`);
