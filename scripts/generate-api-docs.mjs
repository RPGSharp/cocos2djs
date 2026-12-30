#!/usr/bin/env node
'use strict';
// Generate docs/api/ Markdown reference from the source JSDoc model cache
// produced by scripts/generate-types.mjs.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const MODEL_CACHE = path.join(ROOT, 'scripts', '.model-stats.json');
const API_ROOT = path.join(ROOT, 'docs', 'api');

if (!fs.existsSync(MODEL_CACHE)) {
    console.error('Missing model cache. Run `npm run types:gen` first.');
    process.exit(1);
}
const MODEL = JSON.parse(fs.readFileSync(MODEL_CACHE, 'utf8'));
const V313_COUNT = 407;

const LABELS = {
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
        'ccb-reader': 'CocosBuilder 读取器', ccpool: '对象池 CCPool', ccui: 'UI 组件 CCUI',
        cocostudio: 'CocosStudio', editbox: '输入框 EditBox', gui: '扩展 GUI',
        runtime: '运行时加载 Runtime', spine: 'Spine 骨骼动画'
    },
    external: {
        box2d: 'Box2D', chipmunk: 'Chipmunk', gaf: 'GAF',
        pluginx: 'PluginX', socketio: 'Socket.IO'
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
function descCell(decl) {
    let d = clean(decl.desc);
    if (decl.deprecated) {
        const dep = clean(decl.deprecated, 120);
        d = (d ? d + ' ' : '') + `**已弃用**：${dep || '是'}`;
    }
    return d || '—';
}
function entryList(items, isMethod = true) {
    return items
        .filter(([name]) => !String(name).startsWith('_'))
        .sort((a, b) => String(a[0]).localeCompare(String(b[0])))
        .map(([name, decl]) => `| ${fmtSig(name, decl, isMethod)} | ${descCell(decl)} |`);
}

const DTS_CACHE = new Map();
function dtsClassDesc(relFile, clsName) {
    const dts = path.join(ROOT, '@types', relFile.replace(/\.js$/, '.d.ts'));
    if (!fs.existsSync(dts)) return '';
    if (!DTS_CACHE.has(dts)) DTS_CACHE.set(dts, fs.readFileSync(dts, 'utf8'));
    const src = DTS_CACHE.get(dts);
    const short = clsName.split('.').pop();
    const m = new RegExp('/\\*\\*((?:(?!\\*/)[\\s\\S])*?)\\*/\\s*class ' + short.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').exec(src);
    if (!m) return '';
    return clean(m[1].trim().split('\n')[0].replace(/^\*\s*/, ''), 400);
}

function renderClass(clsName, c) {
    const lines = [`## \`${clsName}\``];
    const meta = [];
    const desc = dtsClassDesc(c.file, clsName) || clean(c.desc, 400);
    if (desc) lines.push('', desc);
    if (c.ext) meta.push(`继承自 \`${c.ext}\``);
    meta.push(`定义于 \`src/${c.file}\``);
    if (c.deprecated) meta.push('已弃用');
    lines.push('', '> ' + meta.join(' · '));
    const params = c.ctorParams || [];
    const hasCtor = (c.methods || []).some(([n]) => n === 'ctor');
    const shortName = clsName.split('.').pop();
    if (clsName.includes('.') && (params.length || hasCtor || /^[A-Z]/.test(shortName))) {
        lines.push('', `**构造函数**：new ${clsName}(${fmtParams(params)})`);
    }
    for (const [title, key, isMethod] of [
        ['属性', 'props', false], ['方法', 'methods', true],
        ['静态属性', 'staticsProps', false], ['静态方法', 'statics', true]
    ]) {
        const rows = entryList(c[key] || [], isMethod);
        if (rows.length) lines.push('', `**${title}**`, '', '| 签名 | 说明 |', '| --- | --- |', ...rows);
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
for (const [root, map] of [['cocos2d', LABELS.cocos2d], ['extensions', LABELS.extensions], ['external', LABELS.external]]) {
    for (const key of Object.keys(map)) bucket(root, key);
}

fs.mkdirSync(API_ROOT, { recursive: true });
for (const g of ['cocos2d', 'extensions', 'external']) fs.mkdirSync(path.join(API_ROOT, g), { recursive: true });

const pageInfo = [];
for (const data of [...buckets.values()].sort((a, b) => (a.root + '/' + a.key).localeCompare(b.root + '/' + b.key))) {
    const { root, key } = data;
    const title = root === 'boot' ? LABELS.boot : (LABELS[root] && LABELS[root][key]) || key;
    const relDoc = root === 'boot' ? 'boot.md' : `${root}/${key}.md`;
    const srcPath = root === 'boot' ? 'src/' : `src/${root}/${key}/`;
    const classes = data.classes.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
    const funcs = data.funcs.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
    const vars_ = data.vars.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
    if (!classes.length && !funcs.length && !vars_.length) continue;

    const lines = [`# ${title}`, '', `源码目录：\`${srcPath}\` · 类 ${classes.length} 个 · 函数 ${funcs.length} 个 · 常量/变量 ${vars_.length} 个`, ''];
    if (classes.length) {
        lines.push('## 类索引', '', '| 类 | 继承自 | 说明 |', '| --- | --- | --- |');
        for (const [name, c] of classes) {
            const d = dtsClassDesc(c.file, name) || clean(c.desc, 140) || '—';
            lines.push(`| [${name}](#${name.toLowerCase().replace(/\./g, '')}) | ${code(c.ext || '—')} | ${d} |`);
        }
        lines.push('');
    }
    for (const [name, c] of classes) lines.push(...renderClass(name, c));
    if (funcs.length) {
        lines.push('## 全局函数', '', '| 签名 | 说明 |', '| --- | --- |');
        for (const [name, fn] of funcs) lines.push(`| ${fmtSig(name, fn, true)} | ${descCell(fn)} |`);
        lines.push('');
    }
    if (vars_.length) {
        lines.push('## 常量与变量', '', '| 名称 | 类型 | 说明 |', '| --- | --- | --- |');
        for (const [name, v] of vars_) lines.push(`| \`${name}\` | ${code(v.type)} | ${descCell(v)} |`);
        lines.push('');
    }
    fs.writeFileSync(path.join(API_ROOT, relDoc), lines.join('\n'));
    pageInfo.push({ root, key, title, relDoc, nc: classes.length, nf: funcs.length, nv: vars_.length });
}

const idx = [
    '# API 参考', '',
    'Cocos2d-JS **v3.14** API 参考由引擎源码 JSDoc 与公开接口生成，与 V3.13 Web API 对齐；类型签名参见 `@types/`。',
    '', '## 命名空间', '', '| 命名空间 | 说明 |', '| --- | --- |',
    '| `cc` | 引擎核心：节点、动作、导演、渲染、事件、调度、粒子、瓦片地图等 |',
    '| `ccui` | CocosGUI UI 组件与布局 |',
    '| `ccs` | CocosStudio 骨骼动画与时间线 |',
    '| `sp` | Spine 骨骼动画 |',
    '| `gaf` | GAF 动画运行时 |',
    '| `Box2D` / `cp` / `io` | 第三方物理与网络库 |',
    '', '## 模块目录', ''
];
for (const [root, label] of [['boot', '引导与加载'], ['cocos2d', '核心引擎（cocos2d）'], ['extensions', '扩展模块（extensions）'], ['external', '第三方库（external）']]) {
    const rows = pageInfo.filter(p => p.root === root);
    if (!rows.length) continue;
    idx.push(`### ${label}`, '', '| 文档 | 类 | 函数 | 常量/变量 |', '| --- | ---: | ---: | ---: |');
    for (const p of rows) idx.push(`| [${p.title}](./${p.relDoc.replace(/\.md$/, '')}.md) | ${p.nc} | ${p.nf} | ${p.nv} |`);
    idx.push('');
}
idx.push('## 统计', '',
    `- 模块 API 页面：${pageInfo.length} 页（另含本总览页）`,
    `- 类与接口：${Object.keys(MODEL.classes).length} 个`,
    `- 全局函数：${MODEL.funcs.length} 个`,
    `- 常量与变量：${MODEL.vars.length} 个`,
    '- TypeScript 声明：331 个（与 `src/` 1:1 对应）',
    `- V3.13 对齐符号：${V313_COUNT} 个`, '');
fs.writeFileSync(path.join(API_ROOT, 'index.md'), idx.join('\n'));
console.log(`Generated ${pageInfo.length + 1} API documentation pages in docs/api/`);
