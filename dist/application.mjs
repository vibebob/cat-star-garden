/** Codex owns the application flow; Claude owns its copy in content.mjs. */
import {COPY} from './content.mjs';
export const APPLICATION_KEY='cat-star.application-draft.v1';
/** A draft is local-only. No request or network transmission happens here. */
export function normalizeDraft(value){
 if(!value||typeof value!=='object')return null;
 if(typeof value.name!=='string'||!['cat','dog'].includes(value.species))return null;
 if(typeof value.place!=='string'||typeof value.story!=='string')return null;
 const name=value.name.trim();
 if(!name||name.length>20||value.place.length>100||value.story.length>300)return null;
 return {name,species:value.species,place:value.place.trim(),story:value.story.trim()};
}
export function readApplicationDraft(storage){
 try{const raw=storage.getItem(APPLICATION_KEY);if(raw===null||raw===undefined)return {draft:null,ok:true};const draft=normalizeDraft(JSON.parse(raw));return {draft,ok:draft!==null};}catch{return {draft:null,ok:false};}
}
export function saveApplicationDraft(storage,value){
 const draft=normalizeDraft(value);if(!draft)return {ok:false,reason:'invalid'};
 try{storage.setItem(APPLICATION_KEY,JSON.stringify(draft));return {ok:true,draft};}catch{return {ok:false,reason:'storage'};}
}
export function clearApplicationDraft(storage){try{storage.removeItem(APPLICATION_KEY);return true;}catch{return false;}}
/** Init once. Element and storage contracts are documented in AGENTS.md. */
export function initApplication({elements:e,storage}){
 const loaded=readApplicationDraft(storage);
 if(loaded.draft){for(const field of ['name','species','place','story'])e[field].value=loaded.draft[field];}
 let state=loaded.ok?(loaded.draft?'restored':'empty'):'unreadable';
 const initialMessage=()=>state==='restored'?COPY.dynamic.applicationRestored:state==='unreadable'?COPY.dynamic.applicationReadFailed:'';
 function open(){if(!e.status.textContent)e.status.textContent=initialMessage();e.dialog.showModal();}
 e.form.onsubmit=event=>{
  event.preventDefault();
  const value=Object.fromEntries(['name','species','place','story'].map(k=>[k,e[k].value]));
  const result=saveApplicationDraft(storage,value);
  if(result.ok){state='restored';e.status.textContent=COPY.dynamic.applicationSaved;}
  else e.status.textContent=result.reason==='invalid'?COPY.dynamic.applicationInvalid:COPY.dynamic.applicationSaveFailed;
 };
 e.clear.onclick=()=>{
  if(clearApplicationDraft(storage)){
   state='empty';e.name.value='';e.species.value='cat';e.place.value='';e.story.value='';
   e.status.textContent=COPY.dynamic.applicationCleared;e.name.focus();
  }else e.status.textContent=COPY.dynamic.applicationClearFailed;
 };
 return {open};
}
