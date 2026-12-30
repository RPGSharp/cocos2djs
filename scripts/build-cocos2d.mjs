#!/usr/bin/env node
'use strict';
// Bundle the Web-only Cocos2d-JS engine into a single classic script (cocos2d.js).
// Source files rely on global namespaces and strict load order, so they are
// concatenated in the exact order defined by src/moduleConfig.json rather than
// resolved as ES modules.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'moduleConfig.json'), 'utf8'));

const args = process.argv.slice(2);
const modules = [];
let outfile = 'cocos2d.js';
let minify = true;
for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--out') outfile = args[++i];
    else if (a === '--no-minify') minify = false;
    else if (a === '--minify') minify = true;
    else if (a.startsWith('--')) throw new Error('Unknown option: ' + a);
    else modules.push(a);
}
if (!outfile) throw new Error('Missing output file for --out');

const seenModules = new Set();
const seenFiles = new Set();
const files = [];

function addFile(rel) {
    if (seenFiles.has(rel)) return;
    seenFiles.add(rel);
    files.push(rel);
}

function expand(name) {
    if (seenModules.has(name)) return;
    seenModules.add(name);
    const list = config.module[name];
    if (!list) throw new Error('Unknown module: ' + name);
    for (const item of list) {
        if (path.extname(item) === '.js') addFile(item);
        else expand(item);
    }
}

addFile(config.bootFile);
for (const m of ['core', ...(modules.length ? modules : ['cocos2d'])]) expand(m);

const sources = files
    .map(rel => `/* === src/${rel} === */\n` + fs.readFileSync(path.join(ROOT, 'src', rel), 'utf8'))
    .join('\n;\n');

await build({
    stdin: { contents: sources, resolveDir: ROOT, sourcefile: 'cocos2d.bundle.js' },
    bundle: false,
    minify,
    legalComments: 'eof',
    target: ['es2015'],
    outfile: path.resolve(ROOT, outfile)
});

console.log(`Built ${outfile} from ${files.length} source files`);
