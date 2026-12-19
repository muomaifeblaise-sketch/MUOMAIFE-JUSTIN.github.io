
(()=>{'use strict';
if(window.__v56)return;window.__v56=1;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const V=()=>DSX.V,D=()=>DSX.D;
const ico=(n,s=16)=>DSX.ico(n,s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MAC=/Mac|iPhone|iPad/.test(navigator.platform||'');

/* =====================================================================
   A. Layers panel: right-click (or long-press) a row for options,
      including Remove from group / Ungroup. Elements never need a group.
   ===================================================================== */
const LAY=id=>DSX.LAY(id);
const frameOf=id=>DSX.frameOf(id);
const sel=()=>V().sel.map(LAY).filter(Boolean);

/* a group that is left with fewer than two members stops being a group */
function tidyGroups(){D().frames.forEach(f=>{const n={};f.layers.forEach(l=>{if(l.gid)n[l.gid]=(n[l.gid]||0)+1});f.layers.forEach(l=>{if(l.gid&&n[l.gid]<2)l.gid=''})})}
function done(msg,ids){tidyGroups();if(ids)DSX.select(ids);DSX.overlay();DSX.ctxbar&&DSX.ctxbar();DSX.commit();DSX.refresh();if(msg)DSX.toast(msg)}

function menuHTML(o){
 const it=(attr,icon,label,cls)=>`<button type="button" role="menuitem" class="cm-it${cls?' '+cls:''}" ${attr}><i>${ico(icon,16)}</i><span>${label}</span></button>`;
 const g=(attr,icon,label)=>`<button type="button" role="menuitem" ${attr} title="${esc(label)}">${ico(icon,15)}<span>${label}</span></button>`;
 const L=o.L,allLocked=L.every(x=>x.lk),allHid=L.every(x=>x.hd),anyG=L.some(x=>x.gid);
 const sameGroup=L.length>1&&L.every(x=>x.gid&&x.gid==L[0].gid);
 let pri='';
 if(o.grpRow){
  pri=it('data-lp="ungroupall"','ungrp','Ungroup')+it(`data-lp="renameg" data-gid="${o.gid}"`,'pen','Rename group')+it('data-ds="dup"','dup','Duplicate group')
   +it('data-lp="vis"',allHid?'eye':'eyeoff',allHid?'Show group':'Hide group')+it('data-ds="lockt"',allLocked?'unlock':'lock',allLocked?'Unlock group':'Lock group')
   +it('data-ds="del"','trash','Delete group','cm-dg')}
 else{
  pri=(anyG?it('data-lp="out"','ungrp',L.length>1?'Remove from group':'Remove from group'):'')
   +(anyG?it('data-lp="ungroupall"','ungrp','Ungroup the whole group'):'')
   +(L.length>1&&!sameGroup?it('data-ds="group"','grp','Group')+'':'')
   +(L.length==1?it('data-lp="rename"','pen','Rename'):'')
   +it('data-ds="dup"','dup','Duplicate')
   +it('data-lp="vis"',allHid?'eye':'eyeoff',allHid?'Show':'Hide')
   +it('data-ds="lockt"',allLocked?'unlock':'lock',allLocked?'Unlock':'Lock')
   +it('data-ds="del"','trash','Delete','cm-dg')}
 const more=`<div class="cm-sc">Arrange</div><div class="cm-g2">${g('data-ds="front"','up','Bring to front')}${g('data-ds="back"','down','Send to back')}${g('data-ds="z:up"','up','Forward')}${g('data-ds="z:down"','down','Backward')}</div>`
  +`<div class="cm-sep"></div><div class="cm-lst">${it('data-ds="copy"','copy','Copy')}${it('data-ds="selall"','multi','Select all')}</div>`;
 return `<div class="cm-hd"><b>${esc(o.title)}</b><small>${esc(o.sub)}</small></div><div class="cm-pri" role="group">${pri}</div><div class="cm-sep"></div>`
  +`<button type="button" role="menuitem" class="cm-it cm-mr" data-cm="more" aria-expanded="false" aria-controls="dscm-more"><i>${ico('more',16)}</i><span>More options</span><i>${ico('chev',14).replace('class="i"','class="i cm-chv"')}</i></button>`
  +`<div class="cm-more" id="dscm-more" inert><div>${more}</div></div>`}

document.addEventListener('contextmenu',e=>{
 const row=e.target.closest&&e.target.closest('#dsbd .dslr');
 if(!row||!DSX.openMenu)return;
 e.preventDefault();e.stopPropagation();
 const grpRow=row.classList.contains('dsgrow');let L,title,sub;
 if(grpRow){
  const f=D().frames.find(x=>x.id==(row.dataset.f||row.dataset.fid));if(!f)return;
  const gid=row.dataset.id,ids=f.layers.filter(l=>l.gid==gid).map(l=>l.id);
  DSX.select(ids);L=ids.map(LAY).filter(Boolean);
  const nm=$('.nm',row);title=nm?nm.textContent:'Group';sub=L.length+' layers'}
 else{
  const id=row.dataset.a,l=LAY(id);if(!l)return;
  const cur=sel(),keep=cur.length>1&&cur.some(x=>x.id==id)&&!cur.every(x=>x.gid&&x.gid==cur[0].gid);   /* a hand-picked multi-selection stays; a whole group does not */
  if(!keep)DSX.select([id]);   /* just this one, even inside a group */
  L=sel();
  if(L.length==1){title=DSX.layerName?DSX.layerName(id):(l.nm||'Layer');
   if(l.gid){const gr=$(`#dsbd .dsgrow[data-id="${l.gid}"] .nm`);sub='In '+(gr?gr.textContent:'a group')}else sub='Layer on its own'}
  else{title=L.length+' layers';sub='Selection'}}
 if(!L.length)return;
 DSX.openMenu('layer',{x:e.clientX,y:e.clientY});
 const pn=$('#dscm .cm-pn');if(!pn)return;
 pn.innerHTML=menuHTML({L,grpRow,title,sub,gid:grpRow?row.dataset.id:''});
 pn.setAttribute('aria-label',title+' options');
},true);

function renameInline(kind,id){
 const sp=$(`#dsbd [data-rn="${kind}"][data-id="${id}"]`);if(!sp||sp.querySelector('input'))return;
 const old=sp.textContent,inp=document.createElement('input');
 inp.className='dsrn';inp.value=old;inp.setAttribute('aria-label','Rename');sp.textContent='';sp.appendChild(inp);inp.focus();inp.select();
 let fin=0;const end=ok=>{if(fin)return;fin=1;const v=inp.value.trim();
  if(ok&&v&&v!==old){
   if(kind=='g'){const f=D().frames.find(x=>x.id==sp.dataset.f);if(f){f.gn=f.gn||{};f.gn[id]=v}}
   else{const l=LAY(id);if(l)l.nm=v}
   DSX.commit()}
  window.__rnForce=1;try{DSX.refresh()}finally{window.__rnForce=0}};
 inp.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key=='Enter')end(1);else if(ev.key=='Escape')end(0)});
 inp.addEventListener('blur',()=>end(1));
 ['click','dblclick','pointerdown'].forEach(t=>inp.addEventListener(t,ev=>ev.stopPropagation()))}

document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('#dscm [data-lp]');if(!b)return;
 const a=b.dataset.lp,L=sel();if(!L.length)return;
 if(a=='out'){const ids=L.map(l=>l.id);L.forEach(l=>{l.gid=''});done('Taken out of the group',ids)}
 else if(a=='ungroupall'){const gids=new Set(L.map(l=>l.gid).filter(Boolean));
  D().frames.forEach(f=>f.layers.forEach(l=>{if(gids.has(l.gid))l.gid=''}));done('Ungrouped',L.map(l=>l.id))}
 else if(a=='vis'){const v=L.every(l=>l.hd)?0:1;L.forEach(l=>{l.hd=v;DSX.RL(l)});done(v?'Hidden':'Shown')}
 else if(a=='rename'){const l=L[0];setTimeout(()=>renameInline('l',l.id),80)}
 else if(a=='renameg'){const gid=b.dataset.gid;setTimeout(()=>renameInline('g',gid),80)}
},false);

/* hint under the layer list */
const SH=DSX.SHEETS;if(SH&&SH.layers){const oL=SH.layers;
 SH.layers=function(){const h=oL.apply(this,arguments);return h.replace('Double-click a name to rename it.','Double-click a name to rename it. Right-click a row for more, like taking it out of a group.')}}

/* =====================================================================
   B. AI skeletons: whenever the AI adds something to the workspace, a
      minimal looping skeleton appears first, shaped like what is coming.
   ===================================================================== */
let aiUntil=0;
const PXb=()=>!!(DSX.X4&&DSX.X4.PX&&DSX.X4.PX.busy);
const aiOn=()=>Date.now()<aiUntil||PXb();
DSX.aiWork=ms=>{aiUntil=Math.max(aiUntil,Date.now()+(ms||9000))};   /* plugins (e.g. Claude) can call this before they add things */
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-x="plxq"],[data-x="plxa"],[data-x="plxtpl"],[data-ds="aiuse"],[data-x="aigen"]'))DSX.aiWork(9000)},true);
document.addEventListener('submit',e=>{if(e.target&&e.target.id=='plxform')DSX.aiWork(9000)},true);

const seenL=new Set(),seenF=new Set(),pendL=new Map(),pendF=new Map();
let world=null,mo=null;
const DUR_L=1300,DUR_F=2200;

function worldBox(el){
 /* read positions from the element styles (world units), so it works at any zoom and while the canvas animates */
 const px=v=>parseFloat(v)||0;
 if(el.classList.contains('dsf'))return{x:px(el.style.left),y:px(el.style.top),w:px(el.style.width),h:px(el.style.height)};
 const fe=el.closest('.dsf');if(!fe)return null;
 return{x:px(fe.style.left)+px(el.style.left),y:px(fe.style.top)+px(el.style.top),w:px(el.style.width),h:px(el.style.height)}}
function host(){let c=$('#aisk');if(!c){c=document.createElement('div');c.id='aisk';const w=$('#dsworld');if(w)w.appendChild(c)}return c}
const P=(l,t,w,h,cls)=>`<i class="${cls||''}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"></i>`;
const IMGSVG='<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 17l5-6 4 4 3-3 6 6v1H3z" fill-rule="evenodd"/></svg>';

function body(kind,b){
 if(kind=='text'){
  const n=b.h>b.w*.38?3:b.h>b.w*.19?2:1,t=Math.max(4,Math.min(b.h/(n*1.5+.2),b.w*.12)),gap=t*.5,W=[100,84,58];
  return Array.from({length:n},(_,i)=>`<i class="d${i+1}" style="left:0;top:${i*(t+gap)}px;width:${W[i]}%;height:${t}px"></i>`).join('')}
 if(kind=='image')return IMGSVG;
 if(kind=='shape'||kind=='ellipse')return '<i class="mid"></i>';
 /* whole template or design */
 const r=b.h/b.w,chip='<div class="chip"><u><b></b><b></b><b></b></u>AI is designing</div>';
 if(r>1.45)return P(8,5,40,2.6)+P(8,9,84,34,'blk d2')+P(8,48,76,4.5,'d2')+P(8,55,52,4.5,'d3')+P(8,64,84,2)+P(8,68,70,2,'d2')+P(8,72,46,2,'d3')+P(8,80,38,4.2,'d3')+chip
 if(r<.8)return P(6,12,38,8)+P(6,26,44,6,'d2')+P(6,36,30,6,'d3')+P(6,52,40,3.4)+P(6,59,34,3.4,'d2')+P(6,72,22,10,'d3')+P(54,10,40,80,'blk d2')+chip
 return P(8,7,30,4)+P(8,15,84,38,'blk d2')+P(8,59,68,7,'d2')+P(8,69,46,7,'d3')+P(8,80,84,2.6)+P(8,85,62,2.6,'d2')+chip}

function makeSk(kind,b){
 const d=document.createElement('div');d.className='aisk k-'+kind;
 d.style.cssText=`left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`;
 d.innerHTML=body(kind,b);host().appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));return d}
function dropSk(sk){if(!sk)return;sk.classList.remove('on');sk.classList.add('out');setTimeout(()=>sk.remove(),260)}
function kindOf(el){const c=el.className||'';return /dsl-text/.test(c)?'text':/dsl-image/.test(c)?'image':/dsl-ellipse/.test(c)?'ellipse':'shape'}

function startLayers(els){
 els.forEach(le=>{const id=le.dataset.l,b=worldBox(le);if(!b||b.w<2||b.h<2)return;
  le.classList.add('aiph');const sk=makeSk(kindOf(le),b);pendL.set(id,sk);
  setTimeout(()=>{dropSk(sk);pendL.delete(id);const e=$(`#dsworld .dsl[data-l="${id}"]`);if(e){e.classList.remove('aiph');e.classList.add('aiin');setTimeout(()=>e.classList.remove('aiin'),520)}},DUR_L)})}
function startFrame(fe,layerEls){
 const id=fe.dataset.f,body_=$('.dsfb',fe)||fe,b=worldBox(fe);if(!b)return;
 fe.classList.add('aiph');const sk=makeSk('frame',b);pendF.set(id,sk);
 setTimeout(()=>{dropSk(sk);pendF.delete(id);const e=$(`#dsworld .dsf[data-f="${id}"]`);if(e){e.classList.remove('aiph');e.classList.add('aiin');setTimeout(()=>e.classList.remove('aiin'),560)}},DUR_F)}
/* many layers landing at once in an existing frame (a template applied) = one template skeleton over the frame */
function startBatch(fe,els){
 const fid=fe.dataset.f,b=worldBox(fe);if(!b)return;
 els.forEach(le=>le.classList.add('aiph'));const sk=makeSk('frame',b);const ids=els.map(l=>l.dataset.l);
 ids.forEach(i=>pendL.set(i,sk));
 setTimeout(()=>{dropSk(sk);ids.forEach(i=>{pendL.delete(i);const e=$(`#dsworld .dsl[data-l="${i}"]`);if(e){e.classList.remove('aiph');e.classList.add('aiin');setTimeout(()=>e.classList.remove('aiin'),520)}})},DUR_F)}

function onMut(recs){
 const added=[];recs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType==1&&n.isConnected&&n.id!='aisk'&&!n.closest('#aisk'))added.push(n)   /* skip nodes already replaced by a later re-render */}));
 if(!added.length)return;
 const on=aiOn(),frames=new Set(),layers=new Set();
 added.forEach(n=>{if(n.matches('.dsf'))frames.add(n);$$('.dsf',n).forEach(x=>frames.add(x));if(n.matches('.dsl'))layers.add(n);$$('.dsl',n).forEach(x=>layers.add(x))});
 const fresh=[];
 frames.forEach(fe=>{const id=fe.dataset.f;
  if(pendF.has(id)){fe.classList.add('aiph');return}
  if(!seenF.has(id)){seenF.add(id);$$('.dsl',fe).forEach(l=>seenL.add(l.dataset.l));if(on)fresh.push(fe)}});
 const byF=new Map();
 layers.forEach(le=>{const id=le.dataset.l,fe=le.closest('.dsf');
  if(fe&&pendF.has(fe.dataset.f))return;
  if(pendL.has(id)){le.classList.add('aiph');return}
  if(!seenL.has(id)){seenL.add(id);if(on&&fe){if(!byF.has(fe))byF.set(fe,[]);byF.get(fe).push(le)}}});
 fresh.forEach(fe=>startFrame(fe));
 byF.forEach((els,fe)=>{if(els.length>=4)startBatch(fe,els);else startLayers(els)})}

function attach(){
 const w=$('#dsworld');if(w===world)return;
 if(mo)mo.disconnect();world=w;mo=null;if(!w)return;
 seenL.clear();seenF.clear();pendL.clear();pendF.clear();
 $$('.dsf',w).forEach(f=>seenF.add(f.dataset.f));$$('.dsl',w).forEach(l=>seenL.add(l.dataset.l));
 mo=new MutationObserver(onMut);mo.observe(w,{childList:true,subtree:true})}
setInterval(attach,500);
/* the Plixie illustration wakes up while the AI is working */
setInterval(()=>document.body.classList.toggle('ai-working',aiOn()||pendL.size>0||pendF.size>0),400);
})();
