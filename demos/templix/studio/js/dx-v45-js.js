
(()=>{'use strict';
if(window.__v45)return;window.__v45=1;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const V=()=>DSX.V,D=()=>DSX.D,isDesk=()=>document.body.classList.contains('dx-ds');
const LAY=id=>{for(const f of D().frames){const l=f.layers.find(l=>l.id==id);if(l)return l}return null};
const IDLE=2600;let last=performance.now(),over=false,down=false,rt=0;
const sh=()=>$('#dssheet'),bump=()=>{last=performance.now()};
function selName(){const L=V().sel.map(LAY).filter(Boolean);if(!L.length)return'';if(L.length>1)return L.length+' selected';const l=L[0];return(l.t=='text'?String(l.tx||'').trim().slice(0,16):l.nm||l.t)||''}
function setTitle(){const b=$('#dstitle');if(!b)return;const n=selName();if(n)b.dataset.sel=n;else b.removeAttribute('data-sel')}
function scrollToSel(flash){
 const bd=$('#dsbd'),row=bd&&$('.dslr.on',bd);if(!row)return;
 const br=bd.getBoundingClientRect(),rr=row.getBoundingClientRect();
 bd.scrollTo({top:bd.scrollTop+(rr.top-br.top)-(br.height-rr.height)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 if(flash){row.classList.remove('flash');void row.offsetWidth;row.classList.add('flash')}}
function expand(){const s=sh();if(!s||!s.classList.contains('pc'))return;s.classList.remove('pc');bump();clearTimeout(rt);rt=setTimeout(()=>scrollToSel(false),420)}
function collapse(){const s=sh();if(s&&s.classList.contains('on')&&isDesk())s.classList.add('pc')}

/* selecting anything brings the Layers list up and lands on that row */
let rv=0;
function reveal(){
 if(!isDesk()||!$('#dssheet'))return;const S=V();setTitle();if(!S.sel.length)return;
 if(S.sheet&&S.sheet!=='layers')return;
 if(!S.sheet)DSX.openSheet('layers');else DSX.refresh();
 const s=sh();if(s)s.classList.remove('pc');bump();
 setTimeout(()=>scrollToSel(true),80);setTimeout(()=>scrollToSel(false),560)}
const os=DSX.select;DSX.select=function(){const r=os.apply(this,arguments);setTitle();clearTimeout(rv);rv=setTimeout(reveal,130);return r};
const oo=DSX.openSheet;DSX.openSheet=function(){const s=sh();if(s)s.classList.remove('pc');bump();const r=oo.apply(this,arguments);setTitle();return r};

/* pill behaviour, same idea as the top bar: out of the way when idle, back on hover / tap */
document.addEventListener('pointerenter',e=>{const s=sh();if(s&&e.target===s){over=true;bump();if(s.classList.contains('pc'))setTimeout(()=>{if(over)expand()},90)}},true);
document.addEventListener('pointerleave',e=>{const s=sh();if(s&&e.target===s){over=false;bump()}},true);
document.addEventListener('pointerdown',e=>{const s=sh();if(s&&s.contains(e.target)){down=true;bump()}},true);
document.addEventListener('pointerup',()=>{down=false;bump()},true);
document.addEventListener('pointermove',e=>{const s=sh();if(s&&s.contains(e.target))bump()},true);
document.addEventListener('wheel',e=>{const s=sh();if(s&&s.contains(e.target))bump()},{capture:true,passive:true});
document.addEventListener('click',e=>{const s=sh();if(s&&s.classList.contains('pc')&&s.contains(e.target)&&!e.target.closest('button')){expand()}},true);
setInterval(()=>{
 const s=sh();if(!s)return;
 if(!isDesk()||!s.classList.contains('on')){s.classList.remove('pc');return}
 const a=document.activeElement,typing=a&&s.contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName);
 if(over||down||typing||V().editing){bump();return}
 if(!s.classList.contains('pc')&&performance.now()-last>IDLE)collapse()},250);
})();
