import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {initMemorial} from '../dist/memorial.mjs';
import {MEMORIAL_COPY as T,SAMPLE_PET} from '../dist/memorial-content.mjs';
import {KEY,readNotes} from '../dist/memory.mjs';
import {Element,memoryStorage} from './helpers/dom.mjs';

class Node extends Element{insertAdjacentHTML(_p,html){this.markup=html;}}
const document={createElement:tag=>new Node(tag)};
const walk=node=>[node,...node.children.flatMap(walk)];
const old=[{id:'old',text:'지난 안부',date:'2026-12-30T00:00:00Z'},{id:'older',text:'더 지난 안부',date:'2026-12-01T00:00:00Z'}];

function setup({storage=memoryStorage(),pet}={}){
 const root=new Node('section');let closed=0,n=0;
 const memorial=initMemorial({root,storage,document,pet,onClose:()=>closed++,createId:()=>`n${++n}`,now:()=>'2027-01-01T00:00:00.000Z'});
 const all=()=>walk(root),byClass=c=>all().find(e=>(e.attrs.class??'').split(' ').includes(c)),byText=t=>all().find(e=>e.textContent===t);
 const input=()=>all().find(e=>e.tagName==='textarea'),status=()=>all().find(e=>e.attrs.role==='status').textContent;
 const submit=text=>{input().value=text;all().find(e=>e.tagName==='form').listeners.submit({preventDefault(){}});};
 const letters=()=>byClass('memorial-letters').children;
 return {root,storage,memorial,all,byClass,byText,input,status,submit,letters,closed:()=>closed};
}

test('opens in the small garden; objects lead into the story and back',()=>{
 const s=setup(),yard=()=>s.byClass('memorial-yard'),story=()=>s.byClass('memorial-story');
 assert.equal(s.root.hidden,true);s.memorial.close();assert.equal(s.closed(),0);
 s.memorial.open();s.memorial.open();assert.equal(s.root.hidden,false);assert.equal(yard().hidden,false);assert.equal(story().hidden,true);
 let scrolled=0;Node.prototype.scrollIntoView=()=>{scrolled++;};
 for(const [spot,jumps] of [['story',0],['photo',1],['letter',1]]){
  scrolled=0;const button=s.byClass(`memorial-spot-${spot}`);button.listeners.click();assert.equal(yard().hidden,true);assert.equal(story().hidden,false);assert.equal(scrolled,jumps);
  button.focused=false;s.byClass('memorial-back').listeners.click();assert.equal(yard().hidden,false);assert.equal(button.focused,true);
 }
 assert.equal(s.closed(),0);
});

test('Escape steps back from story to garden, then leaves once',()=>{
 const s=setup(),escape=()=>s.root.listeners.keydown({key:'Escape',preventDefault(){}});
 s.memorial.open();s.byClass('memorial-spot-story').listeners.click();escape();assert.equal(s.memorial.isOpen(),true);assert.equal(s.closed(),0);
 escape();assert.equal(s.memorial.isOpen(),false);assert.equal(s.closed(),1);
 s.memorial.open();s.byClass('memorial-exit').listeners.click();assert.equal(s.closed(),2);assert.equal(s.root.hidden,true);
});

test('without a shared garden there is no exit, and Escape stays',()=>{
 const root=new Node('section'),memorial=initMemorial({root,storage:memoryStorage(),document});memorial.open();
 assert.equal(walk(root).some(e=>e.textContent===T.yardExit),false);root.listeners.keydown({key:'Escape',preventDefault(){}});assert.equal(memorial.isOpen(),true);
});

test('the letterbox shows an envelope only when letters exist',()=>{
 const s=setup();s.memorial.open();const box=s.byClass('memorial-spot-letter');assert.equal(box.classList.contains('memorial-has-letter'),false);
 s.submit('편지');assert.equal(box.classList.contains('memorial-has-letter'),true);
});

test('keeps existing notes readable and prepends a new letter in the same format',()=>{
 const storage=memoryStorage();storage.setItem(KEY,JSON.stringify(old));const s=setup({storage});s.memorial.open();
 assert.equal(s.letters().length,2);s.submit('  <b>안녕</b>  ');
 assert.deepEqual(readNotes(storage).notes,[{id:'n1',text:'<b>안녕</b>',date:'2027-01-01T00:00:00.000Z'},...old]);
 assert.equal(s.letters()[0].children[1].textContent,'<b>안녕</b>');assert.equal(s.input().value,'');assert.equal(s.status(),T.saved);
});

test('letters written elsewhere while open are not overwritten',()=>{
 const s=setup();s.memorial.open();s.storage.setItem(KEY,JSON.stringify(old));s.submit('새 편지');
 assert.deepEqual(readNotes(s.storage).notes.map(n=>n.id),['n1','old','older']);
});

test('deleting can be undone in the original position',()=>{
 const s=setup();s.storage.setItem(KEY,JSON.stringify(old));s.memorial.open();
 s.letters()[1].children[2].listeners.click();assert.deepEqual(readNotes(s.storage).notes.map(n=>n.id),['old']);assert.equal(s.status(),T.removed);
 const undo=s.byText(T.undo);assert.equal(undo.hidden,false);undo.listeners.click();
 assert.deepEqual(readNotes(s.storage).notes,old);assert.equal(s.status(),T.restored);assert.equal(undo.hidden,true);
});

test('failed save keeps the draft; failed delete keeps the letter',()=>{
 const storage={getItem:()=>JSON.stringify(old),setItem(){throw Error();}};const s=setup({storage});s.memorial.open();
 s.submit('남기려던 말');assert.equal(s.input().value,'남기려던 말');assert.equal(s.status(),T.saveFailed);
 s.letters()[0].children[2].listeners.click();assert.equal(s.letters().length,2);assert.equal(s.status(),T.removeFailed);
});

test('unreadable storage is reported and never overwritten',()=>{
 let writes=0;const s=setup({storage:{getItem:()=>'{broken',setItem(){writes++;}}});s.memorial.open();
 assert.equal(s.status(),T.readFailed);s.submit('글');assert.equal(writes,0);assert.equal(s.input().value,'글');assert.equal(s.status(),T.saveFailed);
});

test('empty input, the 100-letter limit and draft on close',()=>{
 const s=setup();s.memorial.open();s.submit('   ');assert.equal(s.status(),T.emptyInput);assert.equal(s.storage.getItem(KEY),null);
 s.storage.setItem(KEY,JSON.stringify(Array.from({length:100},(_,i)=>({id:`i${i}`,text:'글',date:'2026-12-30T00:00:00Z'}))));
 s.submit('넘친 글');assert.equal(s.status(),T.limitReached);assert.equal(readNotes(s.storage).notes.length,100);
 s.memorial.close();s.memorial.open();assert.equal(s.input().value,'넘친 글');
});

test('a pet without photos or details leaves those parts out',()=>{
 const s=setup({pet:{id:'x',name:'콩이',species:'dog'}});s.memorial.open();
 assert.ok(s.byText('콩이의 이야기'));assert.ok(s.byText(T.noPhotos));assert.equal(s.byClass('memorial-about'),undefined);assert.equal(s.all().some(e=>e.textContent.includes('보리')),false);
});

test('sample photos exist and styles stay inside the memorial root',()=>{
 for(const file of [SAMPLE_PET.figure.src,'memorial/garden.webp'])assert.ok(existsSync(new URL(`../dist/${file}`,import.meta.url)));
 for(const photo of SAMPLE_PET.photos){assert.ok(existsSync(new URL(`../dist/${photo.src}`,import.meta.url)));assert.ok(photo.alt&&photo.caption);}
 const css=readFileSync(new URL('../dist/memorial.css',import.meta.url),'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
 for(const [,rule] of css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*\}/g,'').matchAll(/(?:^|[{}])\s*([^{}@]+)\{/g))for(const part of rule.split(/,(?![^(]*\))/))assert.match(part.trim(),/^\.memorial-/,`Unscoped selector: ${part}`);
});
