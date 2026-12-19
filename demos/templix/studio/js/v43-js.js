
/* ===== v43: shortcuts, right-click menu, mobile sheet, dynamic-island top bar ===== */
(()=>{'use strict';
if(window.__v43)return;window.__v43=1;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const MAC=/Mac|iPhone|iPad/.test(navigator.platform||'');
const kb=(k,o={})=>MAC?((o.shift?'⇧':'')+'⌘'+k):('Ctrl+'+(o.shift?'Shift+':'')+k);
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const isDesk=()=>document.body.classList.contains('dx-ds');
const root=()=>$('#ds');
const V=()=>DSX.V,D=()=>DSX.D;
const ico=(n,s=16)=>DSX.ico(n,s);
const LAY=id=>{for(const f of D().frames){const l=f.layers.find(l=>l.id==id);if(l)return l}return null};
const frameOf=id=>D().frames.find(f=>f.layers.some(l=>l.id==id));
const sel=()=>V().sel.map(LAY).filter(Boolean);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PLACE='M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z';

/* ---------- scale selection ---------- */
function scaleSel(k){
 const L=sel().filter(l=>!l.lk);if(!L.length)return;const f=frameOf(L[0].id);if(!f)return;
 const x0=Math.min(...L.map(l=>l.x)),y0=Math.min(...L.map(l=>l.y)),x1=Math.max(...L.map(l=>l.x+l.w)),y1=Math.max(...L.map(l=>l.y+l.h));
 const bw=Math.max(1,x1-x0),bh=Math.max(1,y1-y0);let cx=(x0+x1)/2,cy=(y0+y1)/2,ncx=cx,ncy=cy,label;
 if(k=='fit'){k=Math.min(f.w/bw,f.h/bh);ncx=f.w/2;ncy=f.h/2;label='Scaled to fit the frame'}else label='Scaled to '+Math.round(k*100)+'%';
 if(!(k>0)||!isFinite(k)||Math.abs(k-1)<.002)return;
 L.forEach(l=>{
  const lcx=l.x+l.w/2,lcy=l.y+l.h/2,nx=ncx+(lcx-cx)*k,ny=ncy+(lcy-cy)*k;
  l.w=Math.max(4,Math.round(l.w*k));
  if(l.t=='text')l.fs=Math.max(6,Math.round((l.fs||16)*k));else l.h=Math.max(4,Math.round(l.h*k));
  if(Array.isArray(l.r))l.r=l.r.map(r=>Math.round(r*k));
  DSX.RL(l);l.x=Math.round(nx-l.w/2);l.y=Math.round(ny-l.h/2);DSX.RL(l)});
 DSX.overlay();DSX.commit();DSX.toast(label)}
DSX.scaleSel=scaleSel;

/* ---------- menu content (shared by right-click popover and mobile sheet) ---------- */
function build(kind){
 const L=sel(),one=L.length==1,l=L[0];
 const it=(attr,icon,label,hint,cls)=>`<button type="button" role="menuitem" class="cm-it${cls?' '+cls:''}" ${attr}><i>${ico(icon,16)}</i><span>${label}</span>${hint?`<kbd>${hint}</kbd>`:''}</button>`;
 const g=(attr,icon,label,tip)=>`<button type="button" role="menuitem" ${attr} title="${esc(tip||label)}">${ico(icon,15)}<span>${label}</span></button>`;
 const ib=(attr,icon,label)=>`<button type="button" role="menuitem" ${attr} aria-label="${label}" title="${label}">${ico(icon,17)}</button>`;
 let pri='',more='',title='',sub='';
 if(kind=='layer'&&L.length){
  const allLocked=L.every(x=>x.lk),sameGroup=L.length>1&&L.every(x=>x.gid&&x.gid==L[0].gid),anyG=L.some(x=>x.gid);
  title=one?(l.nm||(l.t=='text'?'Text':l.t=='image'?'Image':'Layer')):L.length+' layers';
  sub=one?(l.t=='text'?'Text layer':l.t=='image'?'Image':'Shape'):'Selection';
  pri=(one&&l.t=='text'&&!l.lk?it('data-ds="edit"','pen','Edit text','↵'):'')
   +it('data-ds="copy"','copy','Copy',kb('C'))+it('data-ds="paste"','paste','Paste',kb('V'))+it('data-ds="dup"','dup','Duplicate',kb('D'))
   +(L.length>1&&!sameGroup?it('data-ds="group"','grp','Group',kb('G')):'')
   +(anyG?it('data-ds="ungroup"','ungrp','Ungroup',kb('G',{shift:1})):'')
   +it('data-ds="lockt"',allLocked?'unlock':'lock',allLocked?'Unlock':'Lock',kb('L',{shift:1}))
   +it('data-ds="del"','trash','Delete',MAC?'⌫':'Del','cm-dg');
  more=`<div class="cm-sc">Arrange</div><div class="cm-g2">${g('data-ds="front"','up','Bring to front',kb(']',{shift:1}))}${g('data-ds="back"','down','Send to back',kb('[',{shift:1}))}${g('data-ds="z:up"','up','Forward',kb(']'))}${g('data-ds="z:down"','down','Backward',kb('['))}</div>`
   +`<div class="cm-sc">Flip</div><div class="cm-g2">${g('data-ds="flipH"','flipH','Horizontal',(MAC?'⇧':'Shift+')+'H')}${g('data-ds="flipV"','flipV','Vertical',(MAC?'⇧':'Shift+')+'V')}</div>`
   +`<div class="cm-sc">Align${L.length>1?' selection':' to frame'}</div><div class="cm-ic">${[['l','aL','Align left'],['ch','aCH','Align centre'],['r','aR','Align right'],['t','aT','Align top'],['cv','aCV','Align middle'],['b','aB','Align bottom']].map(a=>ib(`data-ds="align" data-a="${a[0]}"`,a[1],a[2])).join('')}</div>`
   +(L.length>2?`<div class="cm-sc">Distribute</div><div class="cm-ic">${ib('data-ds="dist:h"','dH','Distribute horizontally')}${ib('data-ds="dist:v"','dV','Distribute vertically')}</div>`:'')
   +`<div class="cm-sc">Scale</div><div class="cm-chp">${[[.5,'50%'],[.75,'75%'],[1.25,'125%'],[1.5,'150%'],[2,'200%']].map(s=>`<button type="button" data-cm="scale" data-k="${s[0]}">${s[1]}</button>`).join('')}<button type="button" data-cm="scale" data-k="fit">Fit frame</button></div>`
   +`<div class="cm-sep"></div><div class="cm-lst">${one&&l.t=='image'?it('data-ds="replace"','img','Replace image'):''}${it('data-x="sheet" data-a="place"',PLACE,'Place…')}${it('data-x="sheet" data-a="export"','dl','Export selection')}${it('data-ds="selall"','multi','Select all',kb('A'))}</div>`;
 }else{
  title='Canvas';const f=D().frames.find(x=>x.id==V().cf);sub=f?f.nm||'Frame':'No frame';
  pri=it('data-ds="paste"','paste','Paste',kb('V'))+it('data-ds="selall"','multi','Select all',kb('A'));
  more=`<div class="cm-lst">${it('data-ds="fitall"','fit','Fit all frames')}${it('data-ds="fitcur"','fit','Fit current frame')}${it('data-ds="sheet" data-a="more"','more','Canvas &amp; more…')}</div>`}
 return{title,sub,html:`<div class="cm-hd"><b>${esc(title)}</b><small>${esc(sub)}</small></div><div class="cm-pri" role="group">${pri}</div><div class="cm-sep"></div>`
  +`<button type="button" role="menuitem" class="cm-it cm-mr" data-cm="more" aria-expanded="false" aria-controls="dscm-more"><i>${ico('more',16)}</i><span>More options</span><i>${ico('chev',14).replace('class="i"','class="i cm-chv"')}</i></button>`
  +`<div class="cm-more" id="dscm-more" inert><div>${more}</div></div>`}}

/* ---------- open / close ---------- */
let M=null;
function close(now){
 if(!M)return;const m=M;M=null;m.ro&&m.ro.disconnect();m.btn&&m.btn.classList.remove('on');
 if(now||reduce()){m.el.remove();return}
 m.el.classList.remove('on');m.el.classList.add('out');setTimeout(()=>m.el.remove(),240)}
function toggleMore(force){
 if(!M)return;const mr=$('.cm-mr',M.el),mo=$('.cm-more',M.el),open=force==null?mr.getAttribute('aria-expanded')!='true':force;
 mr.setAttribute('aria-expanded',open?'true':'false');mo.classList.toggle('on',open);if(open)mo.removeAttribute('inert');else mo.setAttribute('inert','');
 if(open&&M.sheet)setTimeout(()=>{if(M)mo.scrollIntoView({block:'nearest',behavior:reduce()?'auto':'smooth'})},120)}
function place(){
 if(!M||M.sheet)return;const r=root();if(!r)return;const pn=M.pn,W=r.clientWidth,H=r.clientHeight,w=pn.offsetWidth,h=pn.offsetHeight;
 if(M.anchor){const left=Math.max(10,Math.min(W-w-10,M.cx-w/2));pn.style.left=left+'px';pn.style.top='auto';pn.style.bottom=M.bottom+'px';pn.style.maxHeight=Math.max(160,H-M.bottom-14)+'px';
  pn.style.setProperty('--ox',(M.cx-left)+'px');pn.style.setProperty('--oy','100%')}
 else{let x=M.x,y=M.y,ox='0',oy='0';if(x+w>W-10){x=Math.max(10,M.x-w);ox='100%'}if(y+h>H-10){y=Math.max(10,H-h-10);oy=(M.y-y)+'px'}
  pn.style.left=x+'px';pn.style.top=y+'px';pn.style.bottom='auto';pn.style.maxHeight=(H-20)+'px';pn.style.setProperty('--ox',ox);pn.style.setProperty('--oy',oy)}}
function open(kind,o){
 close(true);const r=root();if(!r)return;if(kind=='layer'&&!sel().length)kind='canvas';
 const sheet=!isDesk(),b=build(kind),el=document.createElement('div');
 el.id='dscm';el.className='dsctrl '+(sheet?'sheet':'pop');el.innerHTML=`<div class="cm-bk" data-cm="close"></div><div class="cm-pn" role="menu" aria-label="${esc(b.title)} options" tabindex="-1">${b.html}</div>`;
 r.appendChild(el);const pn=$('.cm-pn',el);
 M={el,pn,kind,sheet,anchor:!!(o&&o.btn),btn:o&&o.btn,x:0,y:0,cx:0,bottom:0};
 if(!sheet){const rr=r.getBoundingClientRect(),sc=rr.width/(r.offsetWidth||rr.width)||1;
  if(o&&o.btn){const br=o.btn.getBoundingClientRect();M.cx=(br.left+br.width/2-rr.left)/sc;M.bottom=(rr.bottom-br.top)/sc+10;o.btn.classList.add('on')}
  else{M.x=(o.x-rr.left)/sc;M.y=(o.y-rr.top)/sc}
  place();if(window.ResizeObserver){M.ro=new ResizeObserver(place);M.ro.observe(pn)}}
 else if(o&&o.btn)o.btn.classList.add('on');
 requestAnimationFrame(()=>{if(!M||M.el!==el)return;place();el.classList.add('on');try{pn.focus({preventScroll:true})}catch(_){}});
 if(sheet){const hd=$('.cm-hd',el);let y0=null;
  hd.addEventListener('pointerdown',e=>{y0=e.clientY;hd.setPointerCapture&&hd.setPointerCapture(e.pointerId);pn.style.transition='none'});
  hd.addEventListener('pointermove',e=>{if(y0==null)return;pn.style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`});
  const up=e=>{if(y0==null)return;const dy=e.clientY-y0;y0=null;pn.style.transition='';pn.style.transform='';if(dy>70)close()};
  hd.addEventListener('pointerup',up);hd.addEventListener('pointercancel',up)}
 el.addEventListener('click',e=>{
  if(e.target.classList.contains('cm-bk')){close();return}
  const bt=e.target.closest('button');if(!bt||!pn.contains(bt))return;
  if(bt.dataset.cm=='more'){toggleMore();return}
  if(bt.dataset.cm=='scale'){scaleSel(bt.dataset.k=='fit'?'fit':+bt.dataset.k);close();return}
  close()});
 el.addEventListener('contextmenu',e=>{e.preventDefault();if(!e.target.classList.contains('cm-bk'))return;const x=e.clientX,y=e.clientY;close(true);const t=document.elementFromPoint(x,y);t&&onContext({clientX:x,clientY:y,target:t,preventDefault(){}})});
 el.addEventListener('wheel',e=>{if(!pn.contains(e.target))close()},{passive:true});
 el.addEventListener('keydown',e=>{
  if(e.key=='Escape'){e.preventDefault();e.stopPropagation();close();return}
  if(e.key=='Tab'){e.preventDefault()}
  const items=$$('button',pn).filter(x=>!x.closest('[inert]'));const i=items.indexOf(document.activeElement);
  if(e.key=='ArrowDown'){e.preventDefault();items[(i+1)%items.length].focus()}
  else if(e.key=='ArrowUp'){e.preventDefault();items[(i<=0?items.length:i)-1].focus()}
  else if(e.key=='Home'){e.preventDefault();items[0].focus()}else if(e.key=='End'){e.preventDefault();items[items.length-1].focus()}
  else if(e.key=='ArrowRight'&&document.activeElement.dataset.cm=='more'){e.preventDefault();toggleMore(true)}
  else if(e.key=='ArrowLeft'&&document.activeElement.dataset.cm=='more'){e.preventDefault();toggleMore(false)}
  e.stopPropagation()})}
DSX.openMenu=open;DSX.closeMenu=close;

/* ---------- right-click ---------- */
function onContext(e){
 const v=$('#dsview');if(!v||!root()||!v.contains(e.target))return;
 const S=V();if(S.editing||S.proto||S.protoPlay)return;
 e.preventDefault();if(e.target.closest('.dsctrl,.dsempty'))return;
 let kind='canvas';const le=e.target.closest('.dsl');
 if(le){const l=LAY(le.dataset.l);if(l&&!l.lk){if(!S.sel.includes(l.id))DSX.selectLayer(l.id,false);kind='layer'}}
 else if(e.target.closest('[data-h]')&&S.sel.length)kind='layer';
 open(kind,{x:e.clientX,y:e.clientY})}
document.addEventListener('contextmenu',onContext);

/* ---------- the compact selection bar: essentials + a reliable "More" button ---------- */
function trimBar(){
 const el=$('#dsctx');if(!el||!el.classList.contains('on'))return;const L=sel();if(!L.length)return;const l=L[0],desk=isDesk();
 const b=(a,i,t,on)=>`<button class="${on?'on':''}" data-ds="${a}" aria-label="${t}">${ico(i,18)}<span>${t}</span></button>`;
 el.innerHTML=(l.t=='text'?b('edit','pen','Edit'):'')+b('dup','dup','Duplicate')+b('lockt',l.lk?'lock':'unlock',l.lk?'Unlock':'Lock',l.lk)
  +(desk?'':b('multi','multi','Multi',V().multi))+(L.length>1?b('group','grp','Group'):l.gid?b('ungroup','ungrp','Ungroup'):'')+b('del','trash','Delete')
  +`<button data-cm="more" aria-haspopup="menu" aria-label="More options">${ico('more',18)}<span>More</span></button>`}
function wrapBar(){
 if(DSX.__v43bar||!DSX.ctxbar)return;DSX.__v43bar=1;const o=DSX.ctxbar;
 DSX.ctxbar=function(){const r=o.apply(this,arguments);if(M&&M.kind=='layer'&&!M.pinned)close(true);trimBar();return r}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#dsctx [data-cm="more"]');if(!b)return;
 if(M&&M.btn===b){close();return}open('layer',{btn:b})});

/* ---------- more keyboard shortcuts ---------- */
document.addEventListener('keydown',e=>{
 if(!root()||!$('#dsview')||M)return;const S=V();if(S.editing||S.protoPlay)return;
 const t=e.target,tg=t.tagName;if(/INPUT|TEXTAREA|SELECT/.test(tg)||t.isContentEditable)return;
 const m=(e.metaKey||e.ctrlKey)&&!e.altKey,L=sel(),c=e.code;let h=0;
 if(m&&c=='KeyG'){if(e.shiftKey){if(L.some(x=>x.gid))DSX.ungroup()}else DSX.group();h=1}
 else if(m&&e.shiftKey&&c=='KeyL'){if(L.length)DSX.lock();h=1}
 else if(m&&c=='BracketRight'){if(L.length)DSX.z(e.shiftKey?'front':'up');h=1}
 else if(m&&c=='BracketLeft'){if(L.length)DSX.z(e.shiftKey?'back':'down');h=1}
 else if(!m&&!e.altKey&&e.shiftKey&&c=='KeyH'){if(L.length)DSX.flip('fx');h=1}
 else if(!m&&!e.altKey&&e.shiftKey&&c=='KeyV'){if(L.length)DSX.flip('fy');h=1}
 else if(!m&&!e.shiftKey&&!e.altKey&&e.key=='Enter'&&tg!='BUTTON'&&L.length==1&&L[0].t=='text'&&!L[0].lk){DSX.editText(L[0].id);h=1}
 if(m&&(c=='KeyZ'||c=='KeyY'))peek();
 if(h){e.preventDefault();e.stopImmediatePropagation()}},true);

/* ---------- dynamic-island top bar (desktop only) ---------- */
const IDLE=3400;let isl=null,collapsed=false,last=0,mx=-1,my=-1,morphT=0,rsT=0;
const bar=()=>$('#ds .dstop');
function pillName(t){const n=$('#dsname',t),p=$('.islpn',t);if(p)p.textContent=(n&&n.value.trim())||'Untitled design'}
function measure(t){
 const keep=t.style.transition,was=t.classList.contains('islmin');t.style.transition='none';
 t.classList.remove('islmin','islon');t.style.removeProperty('--dxw');t.style.removeProperty('--dxcx');
 const r=t.getBoundingClientRect(),pr=root().getBoundingClientRect(),sc=pr.width/(root().offsetWidth||pr.width)||1;
 t.style.setProperty('--dxw',Math.round(r.width/sc)+'px');t.style.setProperty('--dxcx',Math.round((r.left-pr.left+r.width/2)/sc)+'px');
 t.classList.add('islon');if(was)t.classList.add('islmin');void t.offsetWidth;t.style.transition=keep}
function initIsland(){
 const t=bar();if(!t||!isDesk()||!$('#dxcv',t)||t.__isl)return;
 t.__isl=1;isl=t;
 const inner=document.createElement('div');inner.className='islin';while(t.firstChild)inner.appendChild(t.firstChild);t.appendChild(inner);
 t.insertAdjacentHTML('beforeend',`<div class="islpill" role="button" tabindex="-1" aria-label="Show toolbar"><i class="islpd"></i><span class="islpn"></span>${ico('down',13)}</div>`);
 const pill=$('.islpill',t);pillName(t);measure(t);
 collapsed=false;last=performance.now()+1400;
 const nm=$('#dsname',t);nm&&nm.addEventListener('input',()=>pillName(t));
 t.addEventListener('click',()=>{if(collapsed)expand();else touch()});
 pill.addEventListener('focus',()=>{expand();setTimeout(()=>{const f=$('button,input',inner);f&&f.focus()},30)});
 pill.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();expand()}});
 t.addEventListener('focusin',touch);t.addEventListener('keydown',touch);t.addEventListener('pointerdown',touch)}
function touch(){last=performance.now()}
function setMin(on){
 const t=isl;if(!t||!t.isConnected||on===collapsed)return;collapsed=on;
 if(on)pillName(t);
 t.classList.toggle('islmin',on);t.classList.add('islmorph');clearTimeout(morphT);morphT=setTimeout(()=>t.classList.remove('islmorph'),760);
 const inner=$('.islin',t),pill=$('.islpill',t);if(inner)inner.inert=on;if(pill){pill.tabIndex=on?0:-1;pill.setAttribute('aria-hidden',on?'false':'true')}
 if(on&&t.contains(document.activeElement))document.activeElement.blur()}
function expand(){touch();setMin(false)}
function peek(){if(isl&&isl.isConnected&&isDesk())expand()}
function zone(){
 const t=isl;if(!t||mx<0)return false;const r=t.getBoundingClientRect();
 const ix=collapsed?90:14,iyt=collapsed?30:14,iyb=collapsed?22:14;
 return mx>=r.left-ix&&mx<=r.right+ix&&my>=r.top-iyt&&my<=r.bottom+iyb}
function holding(){const t=isl;return t.contains(document.activeElement)||!!$('#dxcp.on')||!!$('#dscm')||zone()}
document.addEventListener('pointermove',e=>{
 if(e.pointerType=='touch')return;mx=e.clientX;my=e.clientY;
 if(!isl||!isl.isConnected||!isDesk())return;
 if(zone()){touch();if(collapsed)expand()}},{passive:true});
document.addEventListener('pointerleave',()=>{mx=my=-1},true);
window.addEventListener('blur',()=>{mx=my=-1});
window.addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if(isl&&isl.isConnected&&isDesk()&&root())measure(isl)},140)});

/* ---------- housekeeping tick ---------- */
function tick(){
 wrapBar();
 if(isl&&!isl.isConnected){isl=null;collapsed=false}
 if(!isDesk()){if(isl&&collapsed)setMin(false);return}
 if(!isl)initIsland();
 if(isl&&!collapsed){if(holding())touch();else if(performance.now()-last>IDLE)setMin(true)}}
setInterval(tick,250);tick();
})();
