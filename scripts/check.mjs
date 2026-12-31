import {readdirSync,readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {COPY} from '../dist/content.mjs';
import {ANIMAL_DEFS} from '../dist/animals.mjs';
for(const file of readdirSync('dist').filter(f=>/\.(mjs|js)$/.test(f))){
 const result=spawnSync(process.execPath,['--check',`dist/${file}`],{stdio:'inherit'});
 if(result.status!==0) process.exit(result.status??1);
}
const html=readFileSync('dist/index.html','utf8');
const ids=[...`${html}\n${ANIMAL_DEFS}`.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size,'DOM and animal SVG IDs must be unique');
const keys=[...html.matchAll(/\bdata-copy(?:-attr-[\w-]+)?="([^"]+)"/g)].map(m=>m[1]);
for(const key of keys)assert.equal(typeof COPY.static[key],'string',`Missing copy: ${key}`);
for(const key of Object.keys(COPY.static))assert.ok(keys.includes(key),`Unused static copy: ${key}`);
for(const match of `${html}\n${ANIMAL_DEFS}`.matchAll(/(?:href="#|url\(#)([^"\)]+)/g))assert.ok(ids.includes(match[1]),`Missing SVG target: ${match[1]}`);
for(const file of ['app.js','memory.mjs','application.mjs']){
 const js=readFileSync(`dist/${file}`,'utf8');
 for(const match of js.matchAll(/COPY\.dynamic\.(\w+)/g))assert.equal(typeof COPY.dynamic[match[1]],'string',`Missing dynamic copy: ${match[1]}`);
}
assert.ok(!/[가-힣]/.test(html),'Korean UI strings belong in content.mjs');
console.log('JavaScript syntax, copy keys, SVG IDs and references verified.');
