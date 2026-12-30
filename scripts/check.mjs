#!/usr/bin/env node
'use strict';
// Structural integrity checks for the Web-only engine, declarations and docs.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const errors = [];

function walk(dir, ext) {
    const out = [];
    if (!fs.existsSync(dir)) return out;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) out.push(...walk(p, ext));
        else if (e.isFile() && e.name.endsWith(ext)) out.push(path.relative(ROOT, p));
    }
    return out.sort();
}

// 1. 1:1 correspondence between src/ and @types/
const jsFiles = walk(path.join(ROOT, 'src'), '.js');
const dtsFiles = walk(path.join(ROOT, '@types'), '.d.ts').filter(f => f !== '@types/index.d.ts');
const expectedDts = new Set(jsFiles.map(f => f.replace(/^src\//, '@types/').replace(/\.js$/, '.d.ts')));
const actualDts = new Set(dtsFiles);
for (const f of expectedDts) if (!actualDts.has(f)) errors.push(`Missing declaration: ${f}`);
for (const f of actualDts) if (!expectedDts.has(f)) errors.push(`Extra declaration: ${f}`);

// 2. @types/index.d.ts references every declaration
const entry = path.join(ROOT, '@types', 'index.d.ts');
if (!fs.existsSync(entry)) {
    errors.push('Missing @types/index.d.ts');
} else {
    const refs = new Set([...fs.readFileSync(entry, 'utf8').matchAll(/\/\/\/ <reference path="([^"]+)" \/>/g)]
        .map(m => '@types/' + m[1]));
    for (const f of dtsFiles) if (!refs.has(f)) errors.push(`Not referenced in @types/index.d.ts: ${f}`);
}

// 3. moduleConfig.json file references
const moduleConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'moduleConfig.json'), 'utf8'));
const bootFile = path.join(ROOT, 'src', moduleConfig.bootFile);
if (!fs.existsSync(bootFile)) errors.push(`Missing boot file: src/${moduleConfig.bootFile}`);
for (const [name, list] of Object.entries(moduleConfig.module)) {
    for (const item of list) {
        if (path.extname(item) === '.js' && !fs.existsSync(path.join(ROOT, 'src', item))) {
            errors.push(`Module ${name} references missing file: src/${item}`);
        }
        if (!path.extname(item) && !moduleConfig.module[item]) {
            errors.push(`Module ${name} references unknown module: ${item}`);
        }
    }
}

// 4. project.json and index.html references
const project = JSON.parse(fs.readFileSync(path.join(ROOT, 'project.json'), 'utf8'));
const engineDir = project.engineDir || 'src';
if (!fs.existsSync(path.join(ROOT, engineDir, 'moduleConfig.json'))) {
    errors.push(`Invalid engineDir in project.json: ${engineDir}`);
}
for (const f of project.jsList || []) {
    if (!fs.existsSync(path.join(ROOT, f))) errors.push(`Missing jsList entry: ${f}`);
}
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) {
    if (!fs.existsSync(path.join(ROOT, m[1]))) errors.push(`Missing script in index.html: ${m[1]}`);
}

// 5. JavaScript syntax via Bun's parser
const transpiler = new Bun.Transpiler({ loader: 'js' });
for (const rel of jsFiles) {
    try {
        transpiler.transformSync(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
    } catch (err) {
        errors.push(`Syntax error in ${rel}: ${String(err.message || err).split('\n')[0]}`);
    }
}

if (errors.length) {
    console.error(`Check failed with ${errors.length} error(s):`);
    for (const e of errors.slice(0, 30)) console.error('  - ' + e);
    process.exit(1);
}
console.log(`Checks passed: ${jsFiles.length} JS files, ${dtsFiles.length} declarations, ${Object.keys(moduleConfig.module).length} modules.`);
