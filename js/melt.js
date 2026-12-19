/* MELT · last carousel card → liquid → blob, outline driven by GSAP MorphSVGPlugin.
   Stages: card → softens → melts and drips → pulls together → blob. Scrubbed by scroll. */
(()=>{
"use strict";
if(!window.gsap||!window.MorphSVGPlugin)return;
gsap.registerPlugin(MorphSVGPlugin);
const cl=v=>Math.min(1,Math.max(0,v)),sm=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
const HH=1.486,N=96;                       /* units: half the card width = 1 */
const rr=(x,y,w,h,r)=>{const a=Math.abs(x)-w+r,b=Math.abs(y)-h+r;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-r};
function ring(w,h,r,fn){                   /* same angles for every shape, so points never swirl */
  const p=[];
  for(let i=0;i<N;i++){
    const a=-Math.PI/2+i/N*Math.PI*2,c=Math.cos(a),s=Math.sin(a);let lo=0,hi=4;
    for(let k=0;k<22;k++){const m=(lo+hi)/2;rr(c*m,s*m,w,h,r)<0?lo=m:hi=m}
    p.push(fn?fn(c*lo,s*lo,a):[c*lo,s*lo]);
  }
  return p;
}
const path=p=>{let d=`M${p[0][0]},${p[0][1]}`;for(let i=0;i<N;i++){const a=p[(i+N-1)%N],b=p[i],c=p[(i+1)%N],e=p[(i+2)%N];d+=`C${b[0]+(c[0]-a[0])/6},${b[1]+(c[1]-a[1])/6},${c[0]-(e[0]-b[0])/6},${c[1]-(e[1]-b[1])/6},${c[0]},${c[1]}`}return d+'Z'};
const g=(x,m,w)=>Math.exp(-(((x-m)/w)**2));
function shapes(rb){
  const card=ring(.914,1.412,.18);
  const soft=ring(.93,1.38,.42,(x,y,a)=>[x*(1+.05*Math.sin(y*4)),y+.07*Math.sin(x*4.5+1)+(y>0?.1*g(x,.1,.35):0)]);
  const drip=ring(.98,1.08,.7,(x,y)=>[x*(1+.1*sm(0,1,y)),y+.14+(y>0?.55*g(x,-.48,.15)+.82*g(x,.12,.17)+.38*g(x,.62,.13):.2*g(x,0,.5))]);
  const pull=ring(rb,rb,rb,(x,y,a)=>{const k=1+.13*Math.sin(a*3+.6);return[x*k*1.08,y*k*.96+(y>0?.12*g(x,0,.3):0)]});
  const blob=ring(rb,rb,rb,(x,y,a)=>{const k=1+.045*Math.sin(a*3)+.03*Math.sin(a*2+1);return[x*k,y*k]});
  return[card,soft,drip,pull,blob].map(path);
}
let cv,cx,el,tl,key=0;
function build(rb){
  const d=shapes(rb);el.setAttribute('d',d[0]);if(tl)tl.kill();
  tl=gsap.timeline({paused:true,defaults:{ease:'sine.inOut'}});
  [.22,.3,.24,.24].forEach((dur,i)=>tl.to(el,{morphSVG:{shape:d[i+1],shapeIndex:0},duration:dur}));
}
window.MELT={
  init(after){
    cv=document.createElement('canvas');cv.id='melt';cv.setAttribute('aria-hidden','true');after.after(cv);cx=cv.getContext('2d');
    el=document.createElementNS('http://www.w3.org/2000/svg','path');
  },
  /* returns how much of the carousel this layer has taken over (0..1) */
  frame(s,cards,W,H,cardW,rbPx,t){
    if(!cv)return 0;
    const m=s?s.melt:0,on=s&&m>0&&s.cardA>.004;
    cv.style.visibility=on?'visible':'hidden';
    if(!on)return s&&m>0?1:0;
    const D=Math.min(devicePixelRatio||1,1.5),u=cardW/2,rb=rbPx/u;
    if(cv.width!==Math.round(W*D)||cv.height!==Math.round(H*D)){cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
    if(key!==rb.toFixed(3)){key=rb.toFixed(3);build(rb)}
    const take=sm(0,.06,m),y0=H/2-s.y*H/2,pull=sm(.02,.6,m);
    /* the exact outline of the 3D blob that takes over, so the hand-over never shows a second edge */
    const k=sm(.72,.96,m),sil=k>0?silhouette(t):null,unit=s.r*Math.min(1,W/H*.8)*(H/2)/u;
    cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);
    cx.globalAlpha=take*s.cardA;
    for(const[o,img]of cards){
      /* neighbours run the same morph a little ahead, shrink to drops and are swallowed by the middle one */
      const side=o!==0,mm=side?cl(m*1.35):m;
      if(side&&pull>=.995)continue;
      const sc=side?1-.72*pull:1,x=o*cardW*1.02*(1-pull);
      cx.setTransform(D*u*sc,0,0,D*u*sc,D*(W/2+x),D*y0);
      paint(img,mm,t+o*1.7,rb,side?null:sil,k,unit,s);
    }
    return take;
  }
};
function paint(img,m,t,rb,sil,k,unit,s){
  tl.progress(m);
  /* a travelling ripple on top of the morph: strongest while it is most liquid */
  const wet=Math.sin(Math.PI*m),n=el.getAttribute('d').match(/-?\d*\.?\d+(e-?\d+)?/g).map(Number);
  let bot=-9,top=9;
  for(let i=0;i<n.length;i+=2){
    let x=n[i]+.045*wet*Math.sin(n[i+1]*4.2+t*3),y=n[i+1]+.04*wet*Math.sin(n[i]*5+t*2.4);
    if(sil){
      const a=Math.atan2(y/s.sy,x/s.sx),f=((a/(Math.PI*2))%1+1)%1*sil.length,j=f|0,R=sil[j]+(sil[(j+1)%sil.length]-sil[j])*(f-j);
      x+=(Math.cos(a)*R*unit*s.sx-x)*k;y+=(Math.sin(a)*R*unit*s.sy-y)*k;
    }
    n[i]=x;n[i+1]=y;bot=Math.max(bot,y);top=Math.min(top,y);
  }
  let d=`M${n[0]},${n[1]}`;for(let i=2;i+5<n.length;i+=6)d+=`C${n.slice(i,i+6)}`;
  const P=new Path2D(d+'Z'),span=bot-top;
  cx.save();cx.clip(P);                      /* no stroke anywhere: the shape is only its own fill */
  cx.fillStyle=tone(img);cx.fillRect(-2,-2,4,4);
  /* the picture, cut in strips that sway and stretch downward with the melt */
  const S=48,iw=img.width,ih=img.height,cut=ih*.075;
  for(let i=0;i<S;i++){
    const f=i/S,off=.13*wet*Math.sin(f*9+t*2.6)*sm(0,.5,m);
    cx.drawImage(img,0,cut+(ih-cut)*f,iw,(ih-cut)/S,-1.15+off,top+span*f,2.3,span/S+.012);
  }
  /* liquid colour rises from the bottom with a wavy surface */
  const fill=sm(.25,.82,m);
  if(fill>0){
    const lv=bot+.25-(span+.55)*fill,gr=cx.createLinearGradient(-rb,-rb,rb,rb*1.4);
    gr.addColorStop(0,'#c9f27a');gr.addColorStop(.38,'#7fd94a');gr.addColorStop(.7,'#12b0a0');gr.addColorStop(1,'#0a5f7c');
    cx.fillStyle=gr;cx.beginPath();cx.moveTo(-2,4);
    for(let x=-2;x<=2.01;x+=.1)cx.lineTo(x,lv+.11*(1-fill)*Math.sin(x*4+t*3)+.05*(1-fill)*Math.sin(x*9-t*4));
    cx.lineTo(2,4);cx.fill();
  }
  const gl=sm(.3,.7,m);
  if(gl>0){
    const hl=cx.createRadialGradient(-rb*.38,-rb*.45,0,-rb*.38,-rb*.45,rb*.5);
    hl.addColorStop(0,`rgba(255,255,255,${.7*gl})`);hl.addColorStop(1,'rgba(255,255,255,0)');
    cx.fillStyle=hl;cx.fillRect(-2,-2,4,4);
  }
  cx.restore();
}
const tones=new WeakMap();
function tone(img){                          /* the card's average colour, so no part of the shape is ever see-through */
  let c=tones.get(img);
  if(!c){const a=document.createElement('canvas');a.width=a.height=1;const g=a.getContext('2d');g.drawImage(img,0,0,1,1);
    try{const p=g.getImageData(0,0,1,1).data;c=`rgb(${p[0]},${p[1]},${p[2]})`}catch(e){c='#1b1830'}tones.set(img,c)}
  return c;
}
/* same distance field as the blob shader in finale.js, traced once around its rim */
function silhouette(time){
  const t=(time)*.35,balls=[];
  for(let i=0;i<6;i++){const an=i*1.0472+t*(.5+.1*i),w=.62+.12*Math.sin(t*.9+i);
    balls.push([Math.cos(an)*.78*w,Math.sin(an*1.3+i)*.78*w,Math.sin(an*.7+i*2)*.55*w])}
  const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
  const inside=(x,y)=>{for(let z=-1;z<=1.001;z+=.2){let d=Math.hypot(x,y,z)-.95;for(const b of balls)d=smin(d,Math.hypot(x-b[0],y-b[1],z-b[2])-.5,.55);if(d<0)return true}return false};
  return Array.from({length:64},(_,i)=>{
    const a=i/64*Math.PI*2,c=Math.cos(a),n=-Math.sin(a);let lo=.3,hi=2;   /* canvas y points down, the shader's up */
    for(let j=0;j<9;j++){const r=(lo+hi)/2;inside(c*r,n*r)?lo=r:hi=r}
    return lo;
  });
}
})();
