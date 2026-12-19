/* Liquid page transition for the nav bar. One sweep, no pause. Settings are on the next two lines. */
(()=>{
if(window.self!==window.top){                    /* Projects shown inside the main page */
  const st=document.createElement('style');st.textContent='nav{display:none}.rv{opacity:1!important;transform:none!important;filter:none!important;transition:none!important}';document.head.appendChild(st);
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target)return;const h=a.getAttribute('href');
    if(/^https?:/.test(h))a.target='_blank';else if(/\.html(#.*)?$/.test(h)){e.preventDefault();parent.postMessage({pt:h},'*')}},true);
  return;
}
if(document.documentElement.classList.contains('mob')){   /* phones: no full-screen liquid sweep, pages just slide/fade (css/mobile.css) */
  const open=href=>{const id=href.split('#')[1]||(href.startsWith('projects')?'projects':'home');
    if(id==='skills'||id==='projects'){if(location.hash!=='#'+id)location.hash=id}
    else if(window.__m)__m.go(id)};
  window.sweepTo=open;
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');if(!a||a.target||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
    const href=a.getAttribute('href');if(!/^[^:]*\.html(#.*)?$/.test(href))return;
    e.preventDefault();e.stopPropagation();open(href);
  },true);
  return;
}
const DUR=1.25;                                  /* seconds for the single sweep */
const COL=['#2d6be4','#c6f45d','#101119'];       /* back, middle, front */
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const cv=document.createElement('canvas'),x=cv.getContext('2d');
cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:9999;display:none';
document.body.appendChild(cv);
let W,H,busy=false,waves,drops,bubbles;
const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)};
addEventListener('resize',()=>busy&&size());
const rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
/* every click gets new waves and new splash positions */
function scatter(){
  waves=Array.from({length:6},()=>[[rnd(.045,.07),rnd(3,6),rnd(0,TAU),rnd(4,8)],[rnd(.022,.038),rnd(8,13),rnd(0,TAU),-rnd(6,11)],[rnd(.008,.016),rnd(17,26),rnd(0,TAU),rnd(8,14)]]);
  drops=Array.from({length:30},(_,n)=>({u:rnd(-.02,1.02),gap:Math.pow(Math.random(),1.7)*.34+.015,r:rnd(.002,.0055),i:n%3,tail:n%2,drift:rnd(-.03,.03),phase:rnd(0,TAU),long:rnd(1,1.5)}));
  bubbles=Array.from({length:8},(_,n)=>({u:rnd(0,1),v:rnd(.2,1.7),r:rnd(.002,.005),i:1+n%2,long:rnd(1.4,2.5),lag:rnd(-.06,.1)}));
}
const wave=(u,k,t)=>waves[k].reduce((y,[a,f,p,v])=>y+a*Math.sin(u*f+p+t*v),0)*H;
/* layer i: its front edge (side 0) and back edge (side 1) when the sweep baseline is at Y */
const edge=(u,Y,i,side,t)=>Y+H*(side?1.9+(2-i)*.11:-(2-i)*.11)+wave(u,i*2+side,t);
const blob=(cx,cy,rx,ry)=>{x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,TAU);x.fill()};
const pos=t=>H*1.45-H*3.85*(.5*t+.5*(.5-.5*Math.cos(Math.PI*t)));   /* never stops in the middle */
function draw(t){
  const Y=pos(t),m=Math.min(W,H);
  x.clearRect(0,0,W,H);
  COL.forEach((c,i)=>{
    x.fillStyle=c;x.beginPath();
    for(let k=0;k<=120;k++){const u=k/120;x.lineTo(u*W,edge(u,Y,i,0,t))}
    for(let k=120;k>=0;k--){const u=k/120;x.lineTo(u*W,edge(u,Y,i,1,t))}
    x.fill();
    drops.forEach(d=>{
      if(d.i!==i)return;
      const u=d.u+d.drift*Math.sin(t*5+d.phase),g=d.gap*(.6+.8*t)*H;
      const y=edge(d.u,Y,i,d.tail,t)+(d.tail?g:-g),r=d.r*m;
      if(y>-60&&y<H+60)blob(u*W,y,r,r*d.long);
    });
    bubbles.forEach(b=>{                         /* streaks of another colour riding inside the liquid */
      if(b.i!==i)return;
      const y=Y+(b.v+b.lag*Math.sin(t*4))*H,r=b.r*m;
      if(y>edge(b.u,Y,i,0,t)+r*5&&y<edge(b.u,Y,i,1,t)-r*5){x.fillStyle=COL[i-1];blob(b.u*W+wave(y/H,i,t)*.3,y,r,r*b.long);x.fillStyle=c}
    });
  });
}
function play(t,swap){
  busy=true;size();scatter();cv.style.display='block';
  let last=null;draw(t);
  requestAnimationFrame(function step(now){
    if(last!==null)t+=Math.min(1/30,(now-last)/1000)/DUR;
    last=now;draw(Math.min(t,1));
    if(swap&&pos(t)<=-.2*H){                     /* screen is covered: change the page and keep moving */
      const f=swap;swap=null;if(f()==='leave')return;
    }
    if(t<1)requestAnimationFrame(step);else{busy=false;cv.style.display='none'}
  });
}
function sweepTo(href){
  if(busy)return;
  const main=!!window.jumpTo,id=href.split('#')[1]||(href.startsWith('projects')?'projects':'home');
  play(0,()=>{
    if(!main){try{sessionStorage.setItem('pt','1')}catch(_){}location.href=href;return'leave'}
    if(id==='skills'||id==='projects'){const p=document.getElementById('skp');p.style.transition='none';setTimeout(()=>p.style.transition='',600);location.hash=id}
    else jumpTo(id);
  });
}
window.sweepTo=sweepTo;
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||a.target||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const href=a.getAttribute('href'),page=/^[^:]*\.html(#.*)?$/.test(href);
  if(!page&&!(a.closest('.navrow')&&href[0]==='#'))return;
  e.preventDefault();e.stopPropagation();sweepTo(href);
},true);
let arrived=false;try{arrived=sessionStorage.getItem('pt')==='1';sessionStorage.removeItem('pt')}catch(_){}
if(arrived)play(.5);
addEventListener('pageshow',e=>{if(e.persisted){busy=false;cv.style.display='none'}});
})();
