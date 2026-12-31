import test from 'node:test';import assert from 'node:assert/strict';
import {initMemory,KEY,readNotes} from '../dist/memory.mjs';
import {COPY} from '../dist/content.mjs';
import {memoryElements,memoryStorage,documentStub} from './helpers/dom.mjs';
const submit=e=>e.form.onsubmit({preventDefault(){}});
const setup=(storage=memoryStorage())=>{const elements=memoryElements();const panel=initMemory({elements,storage,document:documentStub,createId:()=> 'test-id',now:()=> '2026-12-31T00:00:00Z'});return {elements,storage,panel};};
test('panel restores old records, opens, saves plain text, and deletes with the same key',()=>{
 const storage=memoryStorage();storage.setItem(KEY,JSON.stringify([{id:'old',text:'지난 안부',date:'2026-12-30T00:00:00Z'}]));
 const {elements:e,panel}=setup(storage);assert.equal(e.list.children.length,1);assert.equal(e.empty.hidden,true);panel.open();assert.equal(e.dialog.open,true);
 e.input.value='  <img src=x onerror=alert(1)>  ';submit(e);
 assert.equal(readNotes(storage).notes[0].text,'<img src=x onerror=alert(1)>');assert.equal(e.list.children[0].children[2].textContent,'<img src=x onerror=alert(1)>');assert.equal(e.input.value,'');assert.equal(e.status.textContent,COPY.dynamic.saved);
 e.list.children[0].children[1].onclick();assert.equal(readNotes(storage).notes.length,1);assert.equal(readNotes(storage).notes[0].id,'old');assert.equal(e.input.focused,true);
});
test('failed save retains draft and failed delete retains existing note',()=>{
 const storage=memoryStorage();storage.setItem(KEY,JSON.stringify([{id:'old',text:'기억',date:'2026-12-30T00:00:00Z'}]));storage.setItem=()=>{throw Error('quota')};
 const {elements:e}=setup(storage);e.input.value='남기려던 말';submit(e);assert.equal(e.input.value,'남기려던 말');assert.equal(e.list.children.length,1);assert.equal(e.status.textContent,COPY.dynamic.saveFailed);
 e.list.children[0].children[1].onclick();assert.equal(e.list.children.length,1);assert.equal(e.status.textContent,COPY.dynamic.deleteFailed);
});
test('empty input, note limit, and unreadable storage keep prior behavior',()=>{
 const {elements:e,storage}=setup();submit(e);assert.equal(e.status.textContent,COPY.dynamic.emptyInput);assert.equal(storage.getItem(KEY),null);
 storage.setItem(KEY,JSON.stringify(Array.from({length:100},(_,i)=>({id:String(i),text:'기억',date:'2026-12-30T00:00:00Z'}))));
 const full=setup(storage).elements;full.input.value='새 안부';submit(full);assert.equal(full.input.value,'새 안부');assert.equal(full.status.textContent,COPY.dynamic.limitReached);
 const blocked=setup({getItem(){throw Error()},setItem(){throw Error()}});blocked.panel.open();assert.equal(blocked.elements.status.textContent,COPY.dynamic.readFailed);
});
