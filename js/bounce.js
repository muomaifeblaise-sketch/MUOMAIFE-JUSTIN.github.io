/* BOUNCE · footer headline  (rebuilt from a frame-by-frame study of the reference clip, 25 fps)

   ENTRY  (what the clip does, in order)
   1  a ball is thrown UP from below the screen: ease-out (cubic) for 10 frames, hangs at the top, then falls ease-in (cubic) for 8 frames.
      It never squashes or stretches, and drifts sideways the whole time.
   2  it lands on the "o" of the headline. One frame later EVERY letter pops out of it at the same moment, stacked in a column,
      as solid blobs. Their holes (the "counters") open up over the next ~10 frames while they fly: the ball becomes the "o".
   3  each letter flies its own arc: it rises with ease-out, hangs at the top, then falls with a steep ease-in and lands with NO bounce and NO squash.
      Far-away letters fly higher. They spin at a steady rate while airborne and arrive upright, overshoot, and wobble to rest like a spring.
   4  the letters land one after another (the fastest in ~0.55 s); one straggler hangs in the air, swinging and bobbing, and drops last.
   5  no trailing lines: just the ball and the letters.
   EXIT  (click the words or the Replay button)
   6  the letters stretch apart, squeeze together into one point, and a single glyph rockets
      up, spins, turns around at the top and falls out of the bottom. Then the ball comes back.

   TUNING: the numbers are in frames of the clip, written f(n). Words: edit #bn in index.html (one <span class="ln"> per line). */
(()=>{
"use strict";
const h=document.getElementById('bn'),sec=document.getElementById('contact'),cv=document.getElementById('bnCv'),
      goo=document.getElementById('bnBlur'),replayBtn=document.getElementById('bnReplay');
if(!h||!sec||!cv||matchMedia('(prefers-reduced-motion:reduce)').matches){if(replayBtn)replayBtn.hidden=true;return}   /* the words just stay put */
const ctx=cv.getContext('2d'),mc=document.createElement('canvas'),mctx=mc.getContext&&mc.getContext('2d');
const f=n=>n/25;                                  /* frames of the reference -> seconds */
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const eo3=u=>1-Math.pow(1-clamp(u),3),ei=(u,p)=>Math.pow(clamp(u),p),io=u=>.5-.5*Math.cos(Math.PI*clamp(u));
const rnd=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};

/* one span per letter; the heading keeps an aria-label so it still reads as one phrase */
h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());
const L=[];
h.querySelectorAll('.ln').forEach(ln=>{
  const s=ln.textContent;ln.textContent='';ln.setAttribute('aria-hidden','true');
  for(const c of s){
    if(c===' '){ln.appendChild(document.createTextNode(' '));continue}
    const e=document.createElement('span');e.className='ch';e.textContent=c;ln.appendChild(e);L.push({e,i:L.length,ch:c,ln});
  }
});
h.classList.add('js');

let W=0,H=0,D=90,fs=150,phase='idle',raf=0,t0=0,ball=null,boLetter=null,tB=0,hist=[],bh=[],ex=null;
const INK_TXT='244,243,239';

/* ---------- measuring: where each letter's ink really is ---------- */
function ink(l,fam){
  const r=l.e.getBoundingClientRect();let a=fs*1.16,d=fs*.288,aa=fs*.52,ad=0,al=0,ar=r.width*.94,w=r.width;
  if(mctx){mctx.font='400 '+fs+'px '+fam;const m=mctx.measureText(l.ch);
    if(m.fontBoundingBoxAscent!=null){a=m.fontBoundingBoxAscent;d=m.fontBoundingBoxDescent}
    if(m.actualBoundingBoxAscent!=null){aa=m.actualBoundingBoxAscent;ad=m.actualBoundingBoxDescent;al=m.actualBoundingBoxLeft;ar=m.actualBoundingBoxRight}}
  const base=r.top+(r.height-(a+d))/2+a;
  return {r,cx:r.left+(ar-al)/2,cy:base-(aa-ad)/2,w:Math.max(1,ar+al),ht:aa+ad,top:base-aa};
}

/* ---------- the whole performance, planned from where the letters sit ---------- */
function plan(){
  const sr=sec.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),cs=getComputedStyle(h);
  W=sr.width;H=sr.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  fs=parseFloat(cs.fontSize)||150;
  L.forEach(l=>{l.e.style.transform='none'});
  L.forEach(l=>{
    const k=ink(l,cs.fontFamily);
    l.fx=k.cx-sr.left;l.fy=k.cy-sr.top;l.iw=k.w;l.ih=k.ht;l.top=k.top-sr.top;
    l.col=getComputedStyle(l.e).color;
    l.e.style.transformOrigin=(k.cx-k.r.left).toFixed(1)+'px '+(k.cy-k.r.top).toFixed(1)+'px';
  });
  L.forEach(l=>{l.e.style.transform='';l.e.style.opacity=''});
  /* the ball turns into the first "o" of the last line (or that line's first letter) */
  const lastLn=L[L.length-1].ln,onLast=L.filter(l=>l.ln===lastLn);
  boLetter=onLast.find(l=>/o/i.test(l.ch))||onLast[0];
  D=Math.max(boLetter.iw,fs*.4);
  /* ball: thrown up from below, hangs, falls onto the o. Distances are in ball-diameters (D), straight from the clip. */
  const bx=boLetter.fx,by=boLetter.fy,apex=by-3.25*D;
  ball={bx,by,apex,start:by+6.1*D,xs:1.66*D,rise:f(10),fall:f(8)};
  tB=ball.rise+ball.fall+f(1);
  /* letters */
  const others=L.filter(l=>l!==boLetter),maxDx=Math.max(...others.map(l=>Math.abs(l.fx-bx)),1);
  let strag=0;
  others.forEach((l,k)=>{
    const r=n=>rnd(l.i*9.13+n),dx0=l.fx-bx;
    l.Sx=bx+(r(1)-.5)*D*.5;
    l.Sy=by-D*(.15+2.35*(.55*r(2)+.45*Math.abs(dx0)/maxDx));                 /* the column the letters pop out in */
    const dx=l.fx-l.Sx;
    l.strag=(k===others.length-2&&others.length>5)||(r(3)>.93&&strag<1&&others.length>5);if(l.strag)strag++;
    l.T=l.strag?f(46)+r(4)*f(12):f(14)+f(28)*Math.pow(r(4),1.35);            /* 14..42 frames in the air, the straggler 46..58 */
    l.tp=l.T*(.42+.16*r(5));                                                    /* when it tops out */
    l.Hy=Math.max(l.fy-Math.min(3.9*D,.5*D+.8*Math.abs(dx)),fs*.35);           /* far letters fly higher */
    l.pw=l.strag?5:3+1.8*r(6);                                                  /* how steep the final drop is */
    l.dir=r(7)>.5?1:-1;l.om=(205+35*r(8))/l.T;                                  /* steady spin, degrees per second */
    l.A=l.strag?5:10+12*r(9);l.hist=[];l.landed=0;l.end=tB+l.T+1.45;
  });
  boLetter.end=tB+f(14);
}

/* where is the letter (ink centre) and how is it turned, tau seconds after the burst */
function fly(l,tau){
  const T=l.T;let x,y,rot;
  if(tau<T){
    const u=tau/T;x=lerp(l.Sx,l.fx,Math.pow(u,.9));
    if(tau<l.tp)y=lerp(l.Sy,l.Hy,eo3(tau/l.tp));
    else y=lerp(l.Hy,l.fy,Math.pow((tau-l.tp)/(T-l.tp),l.pw));
    if(l.strag){const v=clamp((tau-l.tp)/(T-.5-l.tp));y-=D*.22*Math.sin(Math.PI*v)*Math.sin(Math.PI*2*(tau-l.tp)/.9)}
    rot=l.strag?l.dir*swing(u):l.dir*l.om*(T-tau);
    return {x,y,rot,air:1};
  }
  const p=tau-T;
  return {x:l.fx,y:l.fy,rot:-l.dir*l.A*Math.sin(Math.PI*2*p/.95)*Math.exp(-p/.45),air:0};
}
/* the straggler "c" in the clip swings one way, turns around and swings back */
const SW=[[0,300],[.18,164],[.36,8],[.5,-75],[.64,-116],[.8,-44],[.93,-8],[1,0]];
function swing(u){for(let i=1;i<SW.length;i++)if(u<=SW[i][0]){const a=SW[i-1],b=SW[i],t=io((u-a[0])/(b[0]-a[0]));return lerp(a[1],b[1],t)}return 0}

/* ---------- drawing helpers ---------- */
function trail(points,color,w){
  if(points.length<2)return;
  ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
  for(let i=1;i<points.length-1;i++){const mx=(points[i][0]+points[i+1][0])/2,my=(points[i][1]+points[i+1][1])/2;ctx.quadraticCurveTo(points[i][0],points[i][1],mx,my)}
  const e=points[points.length-1];ctx.lineTo(e[0],e[1]);ctx.stroke();
}
const win=(hs,now,a,b)=>hs.filter(p=>p[2]>=now-a&&p[2]<=now-b);   /* the part of a path between a and b seconds ago */
const NOGOO=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);   /* iOS Safari renders SVG filters on HTML badly: the letters just pop out with their counters already open */
function setGoo(sd){
  if(!goo||NOGOO)return;
  if(sd>.35){goo.setAttribute('stdDeviation',sd.toFixed(2));h.style.filter='url(#bnGoo)'}else h.style.filter='';
}

/* ---------- ENTRY ---------- */
function frameEntry(now){
  const t=(now-t0)/1000;
  ctx.clearRect(0,0,W,H);ctx.lineCap='butt';ctx.lineJoin='round';
  const lw=Math.max(1.4,D*.055),bc=boLetter.col;
  /* the ball */
  if(t<tB){
    const R=ball.rise,Fl=ball.fall,tl=R+Fl;let y;
    if(t<=R)y=ball.apex+(ball.start-ball.apex)*Math.pow(1-t/R,3);else y=lerp(ball.apex,ball.by,Math.pow(clamp((t-R)/Fl),3));
    const x=ball.bx+ball.xs*(1-Math.pow(clamp(t/tl),1.12));
    ctx.fillStyle=bc;ctx.beginPath();ctx.arc(x,y,D/2,0,6.2832);ctx.fill();
  }
  /* the burst: counters open while the letters fly (a blur+threshold "gooey" filter shrinks to nothing) */
  const tau0=t-tB;
  if(tau0>=0)setGoo(D*.1*(1-io((tau0-f(2))/f(9))));
  let alive=t<tB+.01;
  boLetter.e.style.opacity=tau0>=0?1:'';
  for(const l of L){
    if(l===boLetter)continue;
    const tau=t-tB;
    if(tau<0){alive=true;continue}
    if(t>=l.end){if(!l.landed){l.landed=2;l.e.style.transform='';l.e.style.opacity=1}continue}
    alive=true;
    const s=fly(l,tau);
    l.e.style.opacity=1;
    l.e.style.transform='translate('+(s.x-l.fx).toFixed(2)+'px,'+(s.y-l.fy).toFixed(2)+'px) rotate('+s.rot.toFixed(2)+'deg)';
  }
  if(t<tB+f(14))alive=true;
  if(alive)raf=requestAnimationFrame(frameEntry);
  else{phase='rest';ctx.clearRect(0,0,W,H);setGoo(0);L.forEach(l=>{l.e.style.transform='';l.e.style.opacity=1});if(replayBtn)replayBtn.disabled=false}
}

/* ---------- EXIT ---------- */
function startExit(){
  if(phase!=='rest')return;
  phase='exit';cancelAnimationFrame(raf);
  const xs=L.map(l=>l.fx),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=L.reduce((a,l)=>a+l.fy,0)/L.length,
        lastY=Math.max(...L.map(l=>l.fy)),leader=L.reduce((m,l)=>Math.hypot(l.fx-cx,l.fy-cy)<Math.hypot(m.fx-cx,m.fy-cy)?l:m,L[0]);
  L.forEach(l=>{l.ex=l.fx-cx});
  ex={cx,cy,lastY,leader,half:(Math.max(...xs)-Math.min(...xs))/2,Hr:3.6*D};
  if(replayBtn)replayBtn.disabled=true;
  t0=performance.now();hist=[];raf=requestAnimationFrame(frameExit);
}
function frameExit(now){
  const t=(now-t0)/1000,E=ex;
  ctx.clearRect(0,0,W,H);ctx.lineCap='butt';
  const lw=Math.max(1.4,D*.05),col='rgb('+INK_TXT+')';
  const tExp0=f(3),tExp1=f(15),tCol1=f(18),tUp1=f(27),tDn1=f(40),tEnd=f(44);
  const e=io((t-tExp0)/(tExp1-tExp0)),k=.15;
  if(t<tCol1){
    /* stretch apart, then squeeze into one point */
    const c=ei((t-tExp1)/(tCol1-tExp1),2);
    for(const l of L){
      const x=lerp(l.fx+l.ex*k*e,E.cx,c),y=lerp(l.fy,E.cy,c);
      l.e.style.transform='translate('+(x-l.fx).toFixed(2)+'px,'+(y-l.fy).toFixed(2)+'px)';
    }
  }else{
    /* one glyph rockets up, turns round at the top, and falls out of the bottom */
    let y;const up=tUp1-tCol1,dn=tDn1-tUp1;
    if(t<tUp1)y=E.cy-E.Hr*eo3((t-tCol1)/up);else y=E.cy-E.Hr+(H-E.cy+E.Hr+2*D)*ei((t-tUp1)/dn,3);
    const x=E.cx+D*.4*clamp((t-tCol1)/(tEnd-tCol1)),rot=-20+200*io((t-tCol1)/(tEnd-tCol1));
    for(const l of L){
      if(l!==E.leader){l.e.style.opacity=0;continue}
      l.e.style.transform='translate('+(x-l.fx).toFixed(2)+'px,'+(y-l.fy).toFixed(2)+'px) rotate('+rot.toFixed(1)+'deg)';
    }
  }
  if(t<tEnd+f(2))raf=requestAnimationFrame(frameExit);
  else{ctx.clearRect(0,0,W,H);L.forEach(l=>{l.e.style.transform='';l.e.style.opacity=''});phase='idle';setTimeout(()=>{if(phase==='idle')start()},320)}
}

/* ---------- lifecycle ---------- */
function start(){
  if(phase!=='idle')return;phase='run';
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{
    if(phase!=='run')return;
    plan();bh=[];setGoo(0);if(replayBtn)replayBtn.disabled=true;
    L.forEach(l=>{l.landed=0;l.hist=[]});
    t0=performance.now();raf=requestAnimationFrame(frameEntry);
  });
}
function reset(){
  if(phase==='idle')return;phase='idle';cancelAnimationFrame(raf);raf=0;
  ctx.clearRect(0,0,W,H);setGoo(0);L.forEach(l=>{l.e.style.transform='';l.e.style.opacity='';l.landed=0});if(replayBtn)replayBtn.disabled=false;
}
new IntersectionObserver(es=>{
  for(const e of es){
    if(!e.isIntersecting)reset();
    else if(e.intersectionRatio>=.8)start();
  }
},{threshold:[0,.8]}).observe(h);
h.addEventListener('click',startExit);
if(replayBtn)replayBtn.addEventListener('click',startExit);
})();
