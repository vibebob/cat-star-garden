// Minimal DOM contract doubles, not a browser/layout emulator.
export class Element {
 constructor(tag='div'){this.tagName=tag;this.children=[];this.attrs={};this.style={};this.dataset={};this.value='';this.hidden=false;this.textContent='';this.listeners={};this.classes=new Set();this.classList={add:(v)=>this.classes.add(v),remove:(v)=>this.classes.delete(v),toggle:(v,on)=>{const next=on??!this.classes.has(v);if(next)this.classes.add(v);else this.classes.delete(v);return next;},contains:(v)=>this.classes.has(v)};}
 append(...nodes){this.children.push(...nodes);}
 appendChild(node){this.children.push(node);return node;}
 replaceChildren(...nodes){this.children=nodes;}
 setAttribute(key,value){this.attrs[key]=String(value);}
 getAttribute(key){return this.attrs[key];}
 get attributes(){return Object.entries(this.attrs).map(([name,value])=>({name,value}));}
 set innerHTML(value){throw Error('Unsafe user HTML');}
 focus(){this.focused=true;}
 showModal(){this.open=true;}
 close(){this.open=false;}
 addEventListener(name,fn){this.listeners[name]=fn;}
 getBoundingClientRect(){return {left:0,right:100,top:0,bottom:100};}
}
export function memoryElements(){return Object.fromEntries(['dialog','list','empty','status','form','input'].map(k=>[k,new Element(k)]));}
export function memoryStorage(){const data=new Map();return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};}
export const documentStub={createElement:tag=>new Element(tag)};
