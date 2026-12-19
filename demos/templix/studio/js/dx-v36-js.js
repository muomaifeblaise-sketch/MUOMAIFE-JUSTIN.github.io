
(function(){
if(window.__dx36)return;window.__dx36=1;

/* ---- 1. tag every single-path icon so CSS knows which one it is ---- */
const MAP={};
try{if(typeof P!=='undefined')for(const k in P)if(typeof P[k]==='string'&&P[k].indexOf('<')<0)MAP[P[k]]=k}catch(e){}
try{if(typeof QP!=='undefined'&&QP.sl)MAP[QP.sl]='sliders'}catch(e){}
try{if(typeof IC!=='undefined'){if(IC.pen)MAP[IC.pen]='pen';if(IC.sl)MAP[IC.sl]='sliders'}}catch(e){}
MAP['M4 20l4-1 11-11-3-3L5 16zM14 6l3 3']='pen';MAP['M4 20l1-4L16 5l3 3L8 19zM14 7l3 3']='pen';
MAP['M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4']='sliders';
MAP['M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M8 15v4']='sliders';
MAP['M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 21h4']='bell';
const NS='http://www.w3.org/2000/svg';
const mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};

function splitPen(svg,p){
  const g=mk('g',{class:'pen'}),body=mk('path',{class:'pbody',d:p.getAttribute('d')});
  g.appendChild(body);
  const dash=mk('path',{class:'pdash',d:'M3.5 21.5h8',pathLength:'1'});
  p.replaceWith(dash);svg.insertBefore(g,dash);
}
function splitSliders(svg,p,d){
  const parts=d.split(/(?=M)/).filter(Boolean),rails=[],knobs=[];
  parts.forEach(s=>{(/^M[\d.]+ [\d.]+v[\d.]+$/.test(s)||/a2 2/.test(s))?knobs.push(s):rails.push(s)});
  if(knobs.length!==2)return;
  const y=s=>+(s.match(/^M[\d.]+ ([\d.]+)/)||[0,0])[1];
  knobs.sort((a,b)=>y(a)-y(b));
  const r=mk('path',{d:rails.join('')}),k1=mk('path',{class:'k k1',d:knobs[0]}),k2=mk('path',{class:'k k2',d:knobs[1]});
  p.replaceWith(r);r.after(k1,k2);
}
function enhance(root){
  (root||document).querySelectorAll('svg.i:not([data-fx])').forEach(svg=>{
    const ps=svg.querySelectorAll('path');
    if(ps.length===3&&/^M4 16\.5/.test(ps[0].getAttribute('d')||'')&&/^M13 20h/.test(ps[2].getAttribute('d')||'')){
      const g=mk('g',{class:'pen3'});ps[0].before(g);g.append(ps[0],ps[1]);
      ps[2].setAttribute('class','pdash3');ps[2].setAttribute('pathLength','1');svg.dataset.fx='pen3';return}
    if(ps.length!==1){svg.dataset.fx='x';return}
    const d=ps[0].getAttribute('d')||'';let k=MAP[d];
    if(!k&&svg.closest('[data-go=studio],[data-tool=brush]')&&/^M4 20/.test(d))k='pen';
    svg.dataset.fx=k||'x';
    if(k==='pen')splitPen(svg,ps[0]);else if(k==='sliders')splitSliders(svg,ps[0],d);
  });
}
enhance();
let q=0;
try{new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;enhance()})}).observe(document.body,{childList:true,subtree:true})}catch(e){}

/* ---- 2. sidebar selector: stretches and settles as it glides between tabs ---- */
const ind=document.querySelector('.dxind');
if(ind&&ind.animate){
  let last=null;
  new MutationObserver(()=>{
    const nav=ind.parentElement;if(nav&&nav.classList.contains('dxnt'))return;
    const m=/translateY\((-?[\d.]+)px\)/.exec(ind.style.transform||'');if(!m)return;
    const y=+m[1];
    if(last!==null&&Math.abs(y-last)>6){
      const s=1+Math.min(Math.abs(y-last)/600,.1);
      ind.animate([{scale:'1 1'},{scale:(1/s+.01).toFixed(2)+' '+s.toFixed(2),offset:.35},{scale:'1.015 .98',offset:.75},{scale:'1 1'}],{duration:520,easing:'ease-out'});
    }
    last=y;
  }).observe(ind,{attributes:true,attributeFilter:['style']});
}

/* ---- 3. whatever you hover is always the front-most thing ---- */
const SEL='button,a,[data-go],[data-open],[role=button],.card,.tp,.tpt,.nc,.tile,.dxw,.dxrow,.rw,.chip,.opt,.dxn';
const STOP='.s,#app,#phone,#dxnav,#dxtop,body';
let cur=[],tm=0;
const flexish=n=>{const p=n.parentElement;if(!p)return false;const d=getComputedStyle(p).display;return /flex|grid/.test(d)};
function clear(){cur.forEach(e=>{e.classList.remove('dx-up');if(e.__dxp){e.style.position=e.__dxp===1?'':e.__dxp;e.__dxp=0}});cur=[]}
function lift(el){
  clear();
  for(let n=el,i=0;n&&n.nodeType===1&&!n.matches(STOP)&&i<8;n=n.parentElement,i++){
    const cs=getComputedStyle(n),pos=cs.position;
    if(n!==el&&(pos==='absolute'||pos==='fixed'))break;
    const z=parseInt(cs.zIndex,10);
    if(!isNaN(z)&&z>=6)continue;
    if(pos==='static'){
      if(flexish(n)){}
      else if(n===el&&!n.querySelector('*')){n.style.position='relative';n.__dxp=1}
      else if(n===el){n.style.position='relative';n.__dxp=1}
      else continue;
    }
    n.classList.add('dx-up');cur.push(n);
  }
}
document.addEventListener('pointerover',e=>{
  if(e.pointerType==='touch')return;
  const el=e.target.closest&&e.target.closest(SEL);
  if(!el){clearTimeout(tm);tm=setTimeout(clear,260);return}
  clearTimeout(tm);
  if(cur[0]===el)return;
  lift(el);
},{passive:true});
document.addEventListener('pointerleave',()=>{clearTimeout(tm);tm=setTimeout(clear,260)},true);
window.addEventListener('blur',clear);
})();
