/** Storage and memory-panel module. Codex owns persistence and DOM wiring. */
import {COPY, formatCopy} from './content.mjs';
export const KEY='cat-star.notes.v1';
export function readNotes(storage){
 try{const raw=storage.getItem(KEY);if(!raw)return {notes:[],ok:true};const data=JSON.parse(raw);if(!Array.isArray(data))throw Error('invalid');const notes=data.filter(n=>n&&typeof n.id==='string'&&typeof n.text==='string'&&n.text.length<=300&&typeof n.date==='string'&&Number.isFinite(Date.parse(n.date))).slice(0,100);return {notes,ok:true};}catch{return {notes:[],ok:false};}
}
export function writeNotes(storage,notes){try{storage.setItem(KEY,JSON.stringify(notes));return true;}catch{return false;}}

/** See AGENTS.md for element types and injectable storage/clock contracts. */
export function initMemory({elements, storage, document, createId=()=>crypto.randomUUID(), now=()=>new Date().toISOString()}) {
 const loaded=readNotes(storage);let notes=loaded.notes;
function renderNotes(){const list=elements.list;list.replaceChildren();elements.empty.hidden=notes.length>0;for(const note of notes){const li=document.createElement('li'),date=document.createElement('time'),text=document.createElement('p'),del=document.createElement('button');date.dateTime=note.date;date.textContent=new Date(note.date).toLocaleDateString('ko-KR',{month:'long',day:'numeric'});text.textContent=note.text;del.textContent=COPY.dynamic.deleteNote;del.type='button';del.setAttribute('aria-label',formatCopy(COPY.dynamic.deleteNoteAria,{preview:note.text.slice(0,12)}));del.onclick=()=>{const next=notes.filter(n=>n.id!==note.id);if(writeNotes(storage,next)){notes=next;renderNotes();elements.status.textContent=COPY.dynamic.deleted;elements.input.focus();}else elements.status.textContent=COPY.dynamic.deleteFailed;};li.append(date,del,text);list.append(li);}}
renderNotes();
function open(){elements.dialog.showModal();if(!loaded.ok)elements.status.textContent=COPY.dynamic.readFailed;}
elements.form.onsubmit=e=>{e.preventDefault();const value=elements.input.value.trim();if(!value){elements.status.textContent=COPY.dynamic.emptyInput;return;}if(notes.length>=100){elements.status.textContent=COPY.dynamic.limitReached;return;}const next=[{id:createId(),text:value.slice(0,300),date:now()},...notes];if(writeNotes(storage,next)){notes=next;elements.input.value='';renderNotes();elements.status.textContent=COPY.dynamic.saved;}else elements.status.textContent=COPY.dynamic.saveFailed;};
 return {open};
}
