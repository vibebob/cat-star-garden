import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {Element,memoryStorage} from './helpers/dom.mjs';import {COPY} from '../dist/content.mjs';
test('public garden opens without signup and supports sit, draft and return visit',async()=>{
 const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');const nodes=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element()]));
 const defs={querySelector:()=>true,insertAdjacentHTML(){}};const bound=[...html.matchAll(/\bdata-copy="([^"]+)"/g)].map(m=>{const n=new Element();n.dataset.copy=m[1];return n;});
 const document={getElementById:id=>nodes.get(id),querySelector:()=>defs,querySelectorAll:s=>s==='[data-copy]'?bound:[],createElement:t=>new Element(t),createElementNS:(_ns,t)=>new Element(t),head:new Element('head')};
 let queued;const media={matches:false,addEventListener(_name,fn){this.changed=fn;}};
 const originals=Object.fromEntries(['document','window','matchMedia','requestAnimationFrame'].map(k=>[k,globalThis[k]]));
 try{
  Object.assign(globalThis,{document,window:{localStorage:memoryStorage(),addEventListener(){}},matchMedia:()=>media,requestAnimationFrame:fn=>{queued=fn;}});
  await import('../dist/app.js');
  const get=id=>nodes.get(id);assert.ok(/id="app" class="visiting"/.test(html));assert.ok(/id="welcome"[^>]*hidden/.test(html));get('apply').onclick();assert.equal(get('application-dialog').open,true);get('application-dialog').close();get('enter').onclick();assert.equal(get('welcome').hidden,true);assert.equal(get('visit-ui').hidden,false);assert.equal(get('announcement').textContent,COPY.dynamic.enteredAnnouncement);
  let frameTime=0;
  function tick(count=1){for(let i=0;i<count;i++){frameTime+=16;const frame=queued;frame(frameTime);}}
  get('sit').onclick();assert.equal(get('app').classList.contains('sitting'),false);
  tick(4);
  for(const [button,dialog] of [['memory','memory-dialog'],['apply','application-dialog'],['help','help-dialog']]){
   const before=get('visitor').getAttribute('transform');
   get(button).onclick();
   if(button==='apply')get('application-name').value='typed draft';
   tick(300);
   assert.equal(get('visitor').getAttribute('transform'),before,`${dialog} must pause walking`);
   assert.equal(get('app').classList.contains('sitting'),false,`${dialog} must defer sitting/camera transition`);
   get(dialog).close();tick();
   assert.notEqual(get('visitor').getAttribute('transform'),before,`walking must resume after ${dialog} closes`);
   if(button==='apply')assert.equal(get('application-name').value,'typed draft');
  }
  tick(200);
  assert.equal(get('app').classList.contains('sitting'),true);assert.equal(get('visitor-art').getAttribute('href'),'#visitor-sitting');assert.equal(get('sit').textContent,COPY.dynamic.stand);
  get('memory').onclick();assert.equal(get('memory-dialog').open,true);const seated=get('visitor').getAttribute('transform');tick(200);assert.equal(get('visitor').getAttribute('transform'),seated);assert.equal(get('app').classList.contains('sitting'),true);get('memory-dialog').close();
  get('sit').onclick();assert.equal(get('app').classList.contains('sitting'),false);
  media.changed({matches:true});get('sit').onclick();assert.equal(get('app').classList.contains('sitting'),true);
  get('leave').onclick();assert.equal(get('welcome').hidden,false);assert.equal(get('visit-ui').hidden,true);assert.equal(get('visitor-art').getAttribute('href'),'#visitor-standing');
 }finally{for(const [k,v]of Object.entries(originals)){if(v===undefined)delete globalThis[k];else globalThis[k]=v;}}
});
