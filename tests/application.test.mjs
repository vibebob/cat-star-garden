import test from 'node:test';import assert from 'node:assert/strict';
import {APPLICATION_KEY,normalizeDraft,readApplicationDraft,saveApplicationDraft,clearApplicationDraft,initApplication} from '../dist/application.mjs';
import {COPY} from '../dist/content.mjs';import {Element,memoryStorage} from './helpers/dom.mjs';
const value={name:'몽이',species:'cat',place:'햇볕 드는 창가',story:'보고 싶어'};
const elements=()=>Object.fromEntries(['dialog','form','name','species','place','story','clear','status'].map(k=>[k,new Element()]));
test('draft input is bounded, typed and separate from private notes',()=>{
 assert.equal(normalizeDraft({}),null);assert.equal(normalizeDraft({...value,name:' '.repeat(2)}),null);assert.equal(normalizeDraft({...value,name:'가'.repeat(21)}),null);assert.equal(normalizeDraft({...value,species:'other'}),null);assert.equal(normalizeDraft({...value,story:'가'.repeat(301)}),null);
 const storage=memoryStorage();storage.setItem('cat-star.notes.v1','old');assert.equal(saveApplicationDraft(storage,value).ok,true);assert.deepEqual(readApplicationDraft(storage).draft,value);assert.equal(storage.getItem('cat-star.notes.v1'),'old');assert.ok(clearApplicationDraft(storage));assert.equal(storage.getItem(APPLICATION_KEY),null);
});
test('corrupt or blocked storage reports failure without overwriting existing data',()=>{
 const storage=memoryStorage();storage.setItem(APPLICATION_KEY,'bad');assert.equal(readApplicationDraft(storage).ok,false);assert.equal(storage.getItem(APPLICATION_KEY),'bad');
 const blocked={getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}};assert.equal(saveApplicationDraft(blocked,value).reason,'storage');assert.equal(readApplicationDraft(blocked).ok,false);assert.equal(clearApplicationDraft(blocked),false);
});
test('application opens, saves/restores and clears a local draft without claiming submission',()=>{
 const storage=memoryStorage(),e=elements();for(const k of ['name','species','place','story'])e[k].value=value[k];const panel=initApplication({elements:e,storage});panel.open();assert.equal(e.dialog.open,true);e.form.onsubmit({preventDefault(){}});assert.equal(e.status.textContent,COPY.dynamic.applicationSaved);assert.ok(e.status.textContent.includes('아직 신청이 접수된 것은 아니에요'));
 const again=elements();initApplication({elements:again,storage}).open();assert.equal(again.name.value,value.name);assert.equal(again.status.textContent,COPY.dynamic.applicationRestored);again.clear.onclick();assert.equal(again.name.value,'');assert.equal(storage.getItem(APPLICATION_KEY),null);assert.equal(again.species.value,'cat');
});
test('failed draft save and delete preserve typed input',()=>{
 const storage={getItem:()=>null,setItem(){throw Error()},removeItem(){throw Error()}},e=elements();for(const k of ['name','species','place','story'])e[k].value=value[k];initApplication({elements:e,storage});e.form.onsubmit({preventDefault(){}});assert.equal(e.name.value,value.name);assert.equal(e.status.textContent,COPY.dynamic.applicationSaveFailed);e.clear.onclick();assert.equal(e.story.value,value.story);assert.equal(e.status.textContent,COPY.dynamic.applicationClearFailed);
});
