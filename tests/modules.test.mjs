import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {COPY,applyCopy,formatCopy} from '../dist/content.mjs';import {ANIMAL_DEFS,ANIMAL_MOTION_CSS,mountAnimals} from '../dist/animals.mjs';
import {Element} from './helpers/dom.mjs';
test('copy binder supports text and accessibility attributes with safe text output',()=>{
 const text=new Element();text.dataset.copy='welcome-title.text';const attr=new Element();attr.attrs['data-copy-attr-aria-label']='help.aria-label';
 applyCopy({querySelectorAll:selector=>selector==='[data-copy]'?[text]:[text,attr]});assert.equal(text.textContent,COPY.static['welcome-title.text']);assert.equal(attr.getAttribute('aria-label'),COPY.static['help.aria-label']);assert.equal(formatCopy(COPY.dynamic.deleteNoteAria,{preview:'hello'}),'hello 안부 지우기');assert.equal(formatCopy('{unknown}',{}),'{unknown}');
});
test('all HTML and dynamic bindings resolve to plain copy',()=>{
 const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
 for(const match of html.matchAll(/data-copy(?:-attr-[\w-]+)?="([^"]+)"/g))assert.equal(typeof COPY.static[match[1]],'string');
 for(const file of ['app.js','memory.mjs','application.mjs']){const js=readFileSync(new URL(`../dist/${file}`,import.meta.url),'utf8');for(const m of js.matchAll(/COPY\.dynamic\.(\w+)/g))assert.equal(typeof COPY.dynamic[m[1]],'string');}
});
test('animal module installs reusable definitions and styles only once',()=>{
 let markup='',insertions=0;const head=new Element('head');const defs={querySelector:()=>markup.includes('id="cat-art"'),insertAdjacentHTML:(_position,text)=>{markup+=text;insertions++;}};
 const document={head,createElement:tag=>new Element(tag),getElementById:id=>head.children.find(e=>e.id===id)};
 mountAnimals({defs,document});mountAnimals({defs,document});assert.equal(insertions,1);assert.equal(head.children.length,1);assert.equal(head.children[0].textContent,ANIMAL_MOTION_CSS);
 for(const id of ['cat-art','dog-art','fur','animal-cream'])assert.ok(ANIMAL_DEFS.includes(`id="${id}"`));
 assert.ok(ANIMAL_MOTION_CSS.includes('4s'));assert.ok(ANIMAL_MOTION_CSS.includes('5s'));assert.ok(!ANIMAL_DEFS.includes('<script'));
});
