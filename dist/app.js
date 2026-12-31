import {PET,SEAT,clampToGarden,stepToward} from './state.mjs';
import {COPY, applyCopy} from './content.mjs';
import {mountAnimals} from './animals.mjs';
import {initMemory} from './memory.mjs';
import {initApplication} from './application.mjs';
applyCopy(document);
mountAnimals({defs:document.querySelector('#scene > defs'),document});
const $=id=>document.getElementById(id), app=$('app'), scene=$('scene'), world=$('world');
const dialogs=[$('memory-dialog'),$('help-dialog'),$('application-dialog')];
const media=matchMedia('(prefers-reduced-motion: reduce)');
let reduced=media.matches,paused=false,mode='explore',position={x:438,y:635},target={...position},moving=false,sitOnArrival=false,last=0,time=0;
let storage;try{storage=window.localStorage;}catch{storage={getItem(){throw Error()},setItem(){throw Error()}};}
const memory=initMemory({elements:{dialog:$('memory-dialog'),list:$('notes'),empty:$('empty-note'),status:$('save-status'),form:$('note-form'),input:$('note')},storage,document});
$('memory').onclick=()=>memory.open();
const application=initApplication({storage,elements:{dialog:$('application-dialog'),form:$('application-form'),name:$('application-name'),species:$('application-species'),place:$('application-place'),story:$('application-story'),clear:$('application-clear'),status:$('application-status')}});
$('apply').onclick=()=>application.open();
function announce(text){$('announcement').textContent=text;}
function svgEl(tag,attrs,parent){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.appendChild(e);return e;}
let seed=428;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
for(let i=0;i<78;i++){const star=document.createElement('i');star.style.cssText=`left:${rand()*100}%;top:${rand()*73}%;animation-delay:-${rand()*7}s;`;if(i%9===0)star.className='large';$('stars').appendChild(star);}
for(let i=0;i<460;i++){const x=110+rand()*780,y=290+rand()*380;if(Math.hypot((x-500)/375,(y-477)/188)>1)continue;svgEl('path',{d:`M${x} ${y}q-2-5-4-7m4 7q3-7 5-7`,stroke:i%3?'#a6b58a':'#d0c18d','stroke-width':.9,opacity:.12+rand()*.17,fill:'none'},$('grass'));}
for(let i=0;i<40;i++){const a=rand()*Math.PI*2,x=500+Math.cos(a)*(280+rand()*80),y=482+Math.sin(a)*(120+rand()*50);if(y<360)continue;svgEl('use',{href:'#flower',transform:`translate(${x} ${y}) scale(${.4+rand()*.4})`},$('flowers'));}
const stonePoints=[[426,648,17,7],[434,620,18,8],[445,592,18,8],[460,565,20,9],[482,542,20,8],[495,517,20,8],[489,492,19,7],[470,470,18,7],[446,450,19,7],[422,429,18,7],[399,412,17,6],[373,398,17,6]];
for(const [x,y,rx,ry]of stonePoints)svgEl('ellipse',{cx:x,cy:y,rx,ry,fill:rand()>.5?'#c3b38d':'#b8ac87',transform:`rotate(${rand()*20-10} ${x} ${y})`},$('stones'));
for(let i=0;i<12;i++){svgEl('circle',{cx:240+rand()*520,cy:320+rand()*290,r:1+rand(),fill:'#f1dba0',opacity:.5,class:'firefly',style:`animation-delay:-${rand()*7}s`},$('fireflies'));}
function applyMotion(){app.classList.toggle('reduced',reduced);app.classList.toggle('paused',paused);$('motion').textContent=paused?'▷':'Ⅱ';$('motion').setAttribute('aria-pressed',String(paused));$('motion').setAttribute('aria-label',paused?COPY.dynamic.resumeMotion:COPY.dynamic.pauseMotion);}
media.addEventListener('change',e=>{reduced=e.matches;applyMotion();});applyMotion();
$('motion').onclick=()=>{paused=!paused;applyMotion();};
function paintVisitor(){const bob=moving&&!reduced&&!paused?Math.sin(time*12)*1.4:0;$('visitor').setAttribute('transform',`translate(${position.x} ${position.y+bob})`);}
function setMode(next){mode=next;app.classList.toggle('sitting',next==='sitting');$('visitor-art').setAttribute('href',next==='sitting'?'#visitor-sitting':'#visitor-standing');$('sit').textContent=next==='sitting'?COPY.dynamic.stand:COPY.dynamic.sit;$('find').hidden=next==='sitting';$('scene-heading').textContent=next==='sitting'?COPY.dynamic.sittingTitle:COPY.dynamic.gardenTitle;$('scene-caption').textContent=next==='sitting'?COPY.dynamic.sittingCaption:COPY.dynamic.gardenCaption;}
function walkTo(point,sit=false){if(mode==='intro')return;setMode('explore');target=clampToGarden(point.x,point.y);sitOnArrival=sit;moving=true;$('target').setAttribute('transform',`translate(${target.x} ${target.y})`);$('target').setAttribute('opacity','.65');if(reduced){position={...target};finishWalk();paintVisitor();}}
function finishWalk(){moving=false;$('target').setAttribute('opacity','0');if(sitOnArrival){sitOnArrival=false;position={...SEAT};setMode('sitting');announce(COPY.dynamic.satAnnouncement);}}
$('enter').onclick=()=>{app.classList.remove('intro');app.classList.add('visiting');$('welcome').hidden=true;$('intro-footer').hidden=true;$('visit-ui').hidden=false;setMode('explore');$('sit').focus({preventScroll:true});announce(COPY.dynamic.enteredAnnouncement);};
$('sit').onclick=()=>{if(mode==='sitting'){setMode('explore');announce(COPY.dynamic.stoodAnnouncement);}else walkTo(SEAT,true);};
$('find').onclick=()=>{walkTo(SEAT);announce(COPY.dynamic.findAnnouncement);};
$('pet-hit').addEventListener('click',e=>{e.stopPropagation();walkTo(SEAT,true);});
scene.addEventListener('click',e=>{if(mode==='intro'||e.target===$('pet-hit'))return;const matrix=world.getScreenCTM();if(!matrix)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());if(Math.hypot((p.x-500)/395,(p.y-477)/206)<=1)walkTo(p);});
$('leave').onclick=()=>{moving=false;sitOnArrival=false;position={x:438,y:635};target={...position};$('target').setAttribute('opacity','0');setMode('intro');app.classList.remove('visiting');app.classList.add('intro');$('welcome').hidden=false;$('intro-footer').hidden=false;$('visit-ui').hidden=true;$('enter').focus({preventScroll:true});paintVisitor();};
function frame(t){
 const dt=last?Math.min((t-last)/1000,.05):0;
 // Advance the clock even behind a dialog so closing it never adds a time jump.
 last=t;
 const dialogOpen=dialogs.some(dialog=>dialog.open);
 if(!paused&&!dialogOpen)time+=dt;
 // Preserve the destination and pending sit request while the visitor reads.
 if(moving&&!dialogOpen){
  const p=stepToward(position,target,dt,130);
  position={x:p.x,y:p.y};
  if(p.arrived)finishWalk();
  paintVisitor();
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
$('help').onclick=()=>$('help-dialog').showModal();$('help-close').onclick=()=>$('help-dialog').close();
for(const dialog of dialogs)dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
window.addEventListener('pagehide',()=>{last=0;});

// The public garden is open immediately; farewell still allows a return visit.
setMode('explore');
