
(()=>{'use strict';
if(window.__v44)return;window.__v44=1;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const MAC=/Mac|iPhone|iPad/.test(navigator.platform||'');
const kb=(k,o={})=>MAC?((o.shift?'⇧':'')+'⌘'+k):('Ctrl+'+(o.shift?'Shift+':'')+k);
const V=()=>DSX.V,D=()=>DSX.D,ico=(n,s=16)=>DSX.ico(n,s);
const LAY=id=>{for(const f of D().frames){const l=f.layers.find(l=>l.id==id);if(l)return l}return null};
const sel=()=>V().sel.map(LAY).filter(Boolean);
const isDesk=()=>document.body.classList.contains('dx-ds');
const typing=t=>!!t&&(/INPUT|TEXTAREA|SELECT|BUTTON/.test(t.tagName)||t.isContentEditable);
let mq=null,space=false,tips=0;

/* ---------- fit: keep the frame clear of the dock, rail, top bar and open panel ---------- */
const fit0=DSX.fit;
DSX.fit=function(all){
 if(!isDesk())return fit0.apply(this,arguments);
 const v=$('#dsview');if(!v)return fit0.apply(this,arguments);
 const S=V(),d=D(),r=v.getBoundingClientRect(),cur=d.frames.find(f=>f.id==S.cf)||d.frames[0];
 const fs=all?d.frames:[cur].filter(Boolean);if(!fs.length||!r.width)return fit0.apply(this,arguments);
 let L=84,T=76,R=24,B=24;
 const dk=$('#ds .dsdock');if(dk){const q=dk.getBoundingClientRect();if(q.height)B=Math.max(B,r.bottom-q.top+18)}
 const sh=$('#ds .dssheet.on');if(sh){const q=sh.getBoundingClientRect();if(q.width&&q.left>r.left+r.width*.4)R=Math.max(R,r.right-q.left+18)}
 const x0=Math.min(...fs.map(f=>f.x)),y0=Math.min(...fs.map(f=>f.y)),x1=Math.max(...fs.map(f=>f.x+f.w)),y1=Math.max(...fs.map(f=>f.y+f.h));
 const aw=Math.max(120,r.width-L-R),ah=Math.max(120,r.height-T-B),z=Math.max(.02,Math.min(8,Math.min(aw/(x1-x0),ah/(y1-y0))));
 S.z=z;S.px=L+(aw-(x1-x0)*z)/2-x0*z;S.py=T+(ah-(y1-y0)*z)/2-y0*z;DSX.applyView()};

/* ---------- drag on empty canvas = box select (Space or Hand tool pans) ---------- */
const clearGuides=()=>{const g=$('#dsguides');if(g)g.innerHTML=''};
function hit(){
 const x0=Math.min(mq.sx,mq.x),x1=Math.max(mq.sx,mq.x),y0=Math.min(mq.sy,mq.y),y1=Math.max(mq.sy,mq.y),out=new Set(mq.base);
 D().frames.forEach(f=>f.layers.forEach(l=>{if(l.hd||l.lk)return;const lx=f.x+l.x,ly=f.y+l.y;
  if(lx<x1&&lx+l.w>x0&&ly<y1&&ly+l.h>y0){if(l.gid)f.layers.forEach(m=>{if(m.gid===l.gid&&!m.hd&&!m.lk)out.add(m.id)});else out.add(l.id)}}));
 return[...out]}
document.addEventListener('pointerdown',e=>{
 const v=e.target.closest&&e.target.closest('#dsview');if(!v||e.button!==0)return;
 const S=V();if(S.editing||S.protoPlay||S.proto)return;
 if(e.target.closest('.dsctrl,.dsempty,.dspin,[data-h]'))return;
 const r=v.getBoundingClientRect();
 if(space){mq={k:'pan',id:e.pointerId,sx:e.clientX,sy:e.clientY,px:S.px,py:S.py};v.setPointerCapture&&v.setPointerCapture(e.pointerId);e.stopPropagation();return}
 if(S.tool!=='select'||e.pointerType==='touch'||e.target.closest('[data-ft]'))return;
 const le=e.target.closest('.dsl');if(le){const l=LAY(le.dataset.l);if(l&&!l.lk)return}
 const add=e.shiftKey||e.metaKey||e.ctrlKey,w=(cx,cy)=>[(cx-r.left-S.px)/S.z,(cy-r.top-S.py)/S.z],[wx,wy]=w(e.clientX,e.clientY);
 mq={k:'mq',id:e.pointerId,sx:wx,sy:wy,x:wx,y:wy,cx:e.clientX,cy:e.clientY,base:add?S.sel.slice():[],mv:0,key:'',w};
 const fe=e.target.closest('.dsf');if(fe){S.cf=fe.dataset.f;$$('.dsf').forEach(x=>x.classList.toggle('cur',x.dataset.f==S.cf))}
 v.setPointerCapture&&v.setPointerCapture(e.pointerId);e.stopPropagation()},true);
document.addEventListener('pointermove',e=>{
 if(!mq||e.pointerId!==mq.id)return;e.stopPropagation();const S=V();
 if(mq.k==='pan'){S.px=mq.px+e.clientX-mq.sx;S.py=mq.py+e.clientY-mq.sy;DSX.applyView();return}
 const[wx,wy]=mq.w(e.clientX,e.clientY);mq.x=wx;mq.y=wy;
 if(!mq.mv){if(Math.hypot(e.clientX-mq.cx,e.clientY-mq.cy)<4)return;mq.mv=1}
 const ids=hit(),key=ids.join(',');if(key!==mq.key){mq.key=key;DSX.select(ids,true)}
 const g=$('#dsguides');if(g)g.innerHTML=`<i class="dsrubber" style="left:${Math.min(mq.sx,wx)}px;top:${Math.min(mq.sy,wy)}px;width:${Math.abs(wx-mq.sx)}px;height:${Math.abs(wy-mq.sy)}px"></i>`},true);
function end(e){
 if(!mq||e.pointerId!==mq.id)return;e.stopPropagation();const m=mq;mq=null;if(m.k==='pan')return;clearGuides();
 if(!m.mv){if(!m.base.length)DSX.select([]);return}
 if(!m.base.length&&m.key==='')DSX.select([]);
 const L=sel();if(L.length>1&&tips<2&&!L.every(l=>l.gid&&l.gid===L[0].gid)){tips++;DSX.toast(L.length+' selected · press '+kb('G')+' to group')}}
document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);

/* Space = temporary hand, H = hand tool */
document.addEventListener('keydown',e=>{
 if(!$('#dsview')||typing(e.target)||V().editing||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.code==='Space'){if(!space){space=true;$('#dsview').classList.add('sp')}e.preventDefault();return}
 if(e.key==='h'||e.key==='H'){if(!e.shiftKey){DSX.setTool('hand');e.preventDefault()}}},true);
document.addEventListener('keyup',e=>{if(e.code==='Space'){space=false;const v=$('#dsview');v&&v.classList.remove('sp')}},true);
window.addEventListener('blur',()=>{space=false;const v=$('#dsview');v&&v.classList.remove('sp')});

/* ---------- group signifier: appears only when it applies ---------- */
function ensure(){const ds=$('#ds');if(!ds)return null;let g=$('#dsgb',ds);
 if(!g){g=document.createElement('div');g.id='dsgb';g.innerHTML='<i class="gbox"></i><div class="gpill" role="group" aria-label="Group selection"></div>';ds.appendChild(g)}return g}
let lastKey='';
function sync(){
 const g=ensure();if(!g)return;const box=$('.gbox',g),pill=$('.gpill',g),v=$('#dsview'),ds=$('#ds');
 const S=V(),L=sel().filter(l=>!l.hd);
 const on=v&&L.length>1&&!S.editing&&!S.proto&&!S.protoPlay&&S.tool==='select'&&!(mq&&mq.mv);
 if(!on){if(lastKey!=='off'){box.style.display=pill.style.display='none';lastKey='off'}return}
 const isG=L.every(l=>l.gid&&l.gid===L[0].gid),fr=D().frames;
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 L.forEach(l=>{const f=fr.find(f=>f.layers.includes(l));if(!f)return;x0=Math.min(x0,f.x+l.x);y0=Math.min(y0,f.y+l.y);x1=Math.max(x1,f.x+l.x+l.w);y1=Math.max(y1,f.y+l.y+l.h)});
 if(x0>x1)return;
 const key=[L.map(l=>l.id).join(),isG,S.px,S.py,S.z,x0,y0,x1,y1].join('|');if(key===lastKey)return;
 const first=lastKey==='off'||lastKey==='';const modeKey=L.map(l=>l.id).join()+isG;
 lastKey=key;
 const vr=v.getBoundingClientRect(),dr=ds.getBoundingClientRect(),ox=vr.left-dr.left,oy=vr.top-dr.top;
 const sx=ox+S.px+x0*S.z,sy=oy+S.py+y0*S.z,sw=(x1-x0)*S.z,sh=(y1-y0)*S.z;
 box.style.cssText=isG?`display:block;left:${sx-4}px;top:${sy-4}px;width:${sw+8}px;height:${sh+8}px`:'display:none';
 if(pill.dataset.m!==modeKey){pill.dataset.m=modeKey;
  pill.innerHTML=isG?`<span class="lab">Group · ${L.length} layers</span><button type="button" data-ds="ungroup" title="Ungroup (${kb('G',{shift:1})})">${ico('ungrp',16)}<span>Ungroup</span><kbd>${kb('G',{shift:1})}</kbd></button>`
   :`<button type="button" class="pri" data-ds="group" title="Group (${kb('G')})">${ico('grp',16)}<span>Group</span><kbd>${kb('G')}</kbd></button>`;
  pill.style.animation='none';pill.offsetWidth;pill.style.animation=''}
 pill.style.display='flex';
 const pw=pill.offsetWidth,cx=Math.max(ox+pw/2+8,Math.min(ox+vr.width-pw/2-8,sx+sw/2));
 let top=sy-(isG?4:0)-48;if(top<oy+8)top=sy+sh+(isG?4:0)+30;
 pill.style.left=cx+'px';pill.style.top=Math.max(oy+8,top)+'px'}
const oo=DSX.overlay;DSX.overlay=function(){const r=oo.apply(this,arguments);lastKey='';sync();return r};
const oc=DSX.ctxbar;DSX.ctxbar=function(){const r=oc.apply(this,arguments);const el=$('#dsctx');
 if(el){const a=$('[data-ds=group]',el);if(a){a.classList.add('cta');a.title='Group ('+kb('G')+')'}const u=$('[data-ds=ungroup]',el);if(u)u.title='Ungroup ('+kb('G',{shift:1})+')'}
 lastKey='';sync();return r};
(function loop(){try{if($('#dsview'))sync()}catch(x){}requestAnimationFrame(loop)})();
})();
