/* ─────────────────────────────────────────────────────────────
   FINALE · the end of the Design carousel
   The cards roll up into a glossy liquid blob, the blob climbs to
   the top of the screen, hangs by a thread, lets go and FALLS.
   On impact it does not slide along the floor: it splats. A crown
   of droplets is thrown up under gravity, the liquid bursts out
   from the point of impact in every direction with wet fingers and
   pinching-off beads at its edge, and the colour floods the whole
   screen. The colour then drains to ink and "Join me" is blown in
   as glossy drops, in a font cut from the same material as the blob.

   Everything is driven by ONE number, fp (0..1), taken from scroll.
   FIN.state(fp) is the single timeline. The WebGL cards in main.js
   and the blob shader below both read from it, so they never drift.
   ───────────────────────────────────────────────────────────── */
(()=>{
"use strict";
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
const seg=(p,a,b)=>clamp((p-a)/(b-a),0,1);
const eo3=t=>1-Math.pow(1-t,3);
const io3=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const back=t=>{const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};

/* the finale is FL screens of scroll long. Everything up to the moment of impact keeps the old pacing
   (it was designed on 3.6 screens: OLD), the splash and the flood get the extra room. */
const FL=4.0, OLD=3.6;

/* where each beat sits, in the OLD 0..1 scale (before impact) */
const T={
  morph:[0,.34],      /* the last card melts, as one object, into the blob */
  gather:[0,.20],     /* the other cards slide in behind it */
  flat:[0,.05],
  rise:[.37,.46],     /* and it floats to the top while it melts */
  cardFade:[.35,.37],   /* the flat liquid stays solid underneath until the 3D blob is fully in */ /* hand-over from the card-shader blob to the 3D blob (identical look) */
  hold:[.45,.50],     /* hangs from a thread that thins */
  fall:[.50,.60],     /* gravity */
  hit:[.60,.645]      /* impact: it flattens into a pancake */
};
/* after impact, in SCREENS of scroll from the start of the finale */
const X={
  hit:2.16,           /* the instant it lands (= .60 of OLD) */
  spread:[2.18,3.85], /* the splat bursts outward and covers everything */
  crown:[2.17,3.35],  /* droplets thrown up fly their arcs */
  shock:[2.17,2.75],  /* pressure ring + screen shake */
  ink:[2.95,3.95],    /* colour drains to ink, outward from the impact */
  word:[3.85,4.9],   /* then it holds, fully written, so it can be read */
  out:[6.1,6.4]
};
const Y_TOP=.42, FLOOR=-.88, R0=.31, Y_FLOOR=FLOOR+R0, CEIL=1.25;   /* in half-screen-heights; the floor is the bottom edge, y=-1 */

function state(fp,asp){
  asp=asp||1.78;
  const s={fp},x=fp*FL,fo=Math.min(1,x/OLD);   /* fo: the old 0..1 scale, only meaningful until impact */
  s.fo=fo;
  s.morph=io3(seg(fo,...T.morph));
  s.gather=smooth(seg(fo,...T.gather));
  s.flat=smooth(seg(fo,...T.flat));
  s.cardA=1-smooth(seg(fo,...T.cardFade));
  s.melt=seg(fo,...T.morph);
  s.blobA=smooth(seg(fo,.31,.35))*(1-smooth(seg(fo,.625,.70)));
  s.uiFade=smooth(seg(fo,0,.09));
  const rise=io3(seg(fo,...T.rise)),hold=seg(fo,...T.hold),tau=seg(fo,...T.fall),hit=seg(fo,...T.hit);
  s.rise=rise;
  let y=lerp(0,Y_TOP,rise),sy=1+.05*Math.sin(Math.PI*rise);
  s.neck=[0,0,0];
  const sag=smooth(hold);
  if(hold>0){
    /* it has reached the top and clings there by a thread; its own weight draws it down and the thread thins */
    y=Y_TOP-.075*sag*sag;
    sy=1+.12*sag;
    const rn=lerp(.46,.075,Math.pow(sag,.8))*smooth(seg(hold,0,.25));
    s.neck=[rn,0,(CEIL-y)/R0];
  }
  if(tau>0){
    /* pinch-off: the thread lets go and snaps back to the ceiling; the drop falls freely (distance grows with t squared) */
    const y0=Y_TOP-.075,pin=seg(tau,0,.12);
    y=lerp(y0,Y_FLOOR,tau*tau);
    const osc=Math.exp(-3.2*tau)*Math.cos(11*tau);   /* surface tension pulls it round: a damped wobble, not a stretch */
    sy=1+.17*osc;
    const low=lerp(.9,(CEIL-y)/R0,eo3(pin));
    s.neck=pin<1?[lerp(.075,.02,pin),low,(CEIL-y)/R0]:[0,0,0];
  }
  let sx=1/Math.sqrt(sy);
  const sq=eo3(hit);
  if(hit>0){ /* it lands: volume is conserved, so it flattens and widens; its base stays on the floor */
    sy=lerp(sy,.17,sq);sx=Math.min(1/sy,3.4);
    y=FLOOR+sy*R0;
    s.neck=[0,0,0];
  }
  s.r=R0;s.x=0;s.y=y;s.sx=sx;s.sy=sy;
  s.hue=lerp(0,2,smooth(clamp((fo-.37)/.25,0,1)));
  s.glow=s.blobA*(1-smooth(seg(fo,.5,.6)))*.8;

  /* ── the splat ── */
  const far=Math.hypot(asp,1.88);                    /* from the impact point to the farthest corner */
  const Rmax=far*1.32+.4;
  const u=seg(x,...X.spread);
  s.u=u;
  /* it bursts out fast and slows as it thins (ease-out); it starts as a pancake and thickens to a full circle */
  const R=lerp(.55,Rmax,1-Math.pow(1-u,2.6));
  const ay=lerp(.07,1,Math.pow(smooth(seg(u,0,.82)),.8));
  const lead=eo3(seg(u,0,.7));                        /* how far the fingers and beads run ahead of the front */
  s.sp=[R,ay,u,lead];
  s.liqA=smooth(seg(x,X.hit+.03,X.hit+.13));
  s.drop=x<X.crown[0]?-1:seg(x,...X.crown);
  const sh=seg(x,...X.shock);
  s.shock=x<X.shock[0]?0:eo3(sh)*2.6;                 /* radius of the pressure ring */
  s.shockA=x<X.shock[0]?0:Math.pow(1-sh,2)*smooth(seg(sh,0,.04));
  const sk=seg(x,X.hit,X.hit+.34);
  s.shake=x<X.hit?[0,0]:[Math.sin(sk*130)*Math.exp(-11*sk)*11,Math.cos(sk*101)*Math.exp(-11*sk)*8];
  s.inkR=(far+.7)*smooth(seg(x,...X.ink));
  s.inkOn=x>=X.ink[1]+.02;
  s.word=seg(x,...X.word);
  s.out=seg(x,...X.out);
  return s;
}

const VS=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;uniform float uT;
uniform vec2 uC;uniform float uR;uniform vec2 uSq;
uniform float uHue,uGlow,uBA,uDrop,uShk;
uniform vec4 uSp;      /* splat: radius, flatness, progress, finger reach */
uniform vec4 uIk;      /* ink radius, ink softness, liquid alpha, shock ring radius */
uniform vec3 uInkCol;uniform vec3 uNeck;
const float FL=-.88;

float hsh(float n){return fract(sin(n*91.345)*43758.5453);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
void pal(float h,out vec3 c1,out vec3 c2,out vec3 c3,out vec3 c4){
  vec3 a1=vec3(.60,.89,.24),a2=vec3(.06,.70,.64),a3=vec3(.90,.97,1.),a4=vec3(.04,.38,.50);
  vec3 b1=vec3(.93,.90,.18),b2=vec3(.40,.80,.30),b3=vec3(.98,1.,.86),b4=vec3(.20,.46,.20);
  vec3 w1=vec3(1.,.74,.16),w2=vec3(1.,.36,.30),w3=vec3(1.,.88,.80),w4=vec3(.80,.16,.34);
  float k1=clamp(h,0.,1.),k2=clamp(h-1.,0.,1.);
  c1=mix(mix(a1,b1,k1),w1,k2);c2=mix(mix(a2,b2,k1),w2,k2);c3=mix(mix(a3,b3,k1),w3,k2);c4=mix(mix(a4,b4,k1),w4,k2);
}
float map(vec3 p){
  float t=uT*.35;
  float d=length(p)-.95;
  for(int i=0;i<6;i++){
    float fi=float(i);
    float an=fi*1.0472+t*(.5+.1*fi);
    vec3 c=vec3(cos(an)*.78,sin(an*1.3+fi)*.78,sin(an*.7+fi*2.)*.55)*(.62+.12*sin(t*.9+fi));
    d=smin(d,length(p-c)-.5,.55);
  }
  if(uNeck.x>0.){float dn=length(vec3(p.x,p.y-clamp(p.y,uNeck.y,uNeck.z),p.z))-uNeck.x;d=smin(d,dn,.7);}
  return d+.012*sin(p.x*6.8+t)*sin(p.y*6.2-t)*sin(p.z*6.);
}
vec3 nrm(vec3 p){vec2 e=vec2(.004,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec4 over(vec4 top,vec4 bot){return top+bot*(1.-top.a);}

/* The splat as one signed-distance field (negative = liquid).
   A flattened disc that grows from the impact point, with
     · slow lobes along its rim,
     · twelve wet fingers whose tips pinch off into beads (smooth-min makes the neck stretch and snap),
     · a crown of droplets thrown up on real parabolas, which rejoin the liquid when they land. */
float liqD(vec2 uv){
  vec2 w=uv-vec2(0.,FL);
  float R=uSp.x,ay=max(uSp.y,.02),u=uSp.z,lead=uSp.w;
  vec2 q=vec2(w.x,w.y/ay);
  float r=length(q)+1e-4;
  float th=atan(q.y,q.x);
  float lobe=(.06*sin(th*3.+1.3+uT*.6)+.04*sin(th*7.-uT*.9+2.)+.025*sin(th*12.+uT*1.3))*(1.-.35*u);
  float g=sqrt(w.x*w.x+w.y*w.y/(ay*ay*ay*ay))/r;          /* turns the stretched radius into a real distance */
  float d=(r-R*(1.+lobe))/g;
  if(d<-.5)return d;
  for(int i=0;i<12;i++){
    float fi=float(i);
    float a=.08+(fi+hsh(fi+3.))*.2575;
    float len=(.14+.5*hsh(fi+9.))*lead;
    vec2 p=vec2(cos(a),sin(a)*ay)*R*(1.+len);
    float rad=(.028+.05*hsh(fi+17.))*(.35+.65*smoothstep(0.,.2,lead))*(1.-.5*u);
    d=smin(d,length(w-p)-rad,.16);
  }
  if(uDrop>=0.&&uDrop<1.){
    for(int i=0;i<22;i++){
      float fi=float(i);
      float a=.28+hsh(fi+1.)*2.58;
      float v=1.+hsh(fi+7.)*2.7;
      float tt=uDrop*1.15*(.85+hsh(fi+3.)*.3);
      vec2 vel=vec2(cos(a)*v*1.05,sin(a)*v-3.*tt);
      vec2 p=vec2((hsh(fi+31.)-.5)*.7+cos(a)*v*tt*1.05,sin(a)*v*tt-1.5*tt*tt);
      float rad=(.014+.042*pow(hsh(fi+11.),1.5))*(1.-.4*uDrop);
      vec2 dv=normalize(vel+vec2(1e-4)),rel=w-p;
      float st=1.+.22*length(vel);                         /* drops stretch along their flight, like real ones */
      vec2 e=vec2(dot(rel,dv)/st,dot(rel,vec2(-dv.y,dv.x)));
      d=smin(d,length(e)-rad,.08);
    }
  }
  return d;
}

void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/(.5*uRes.y);
  float px=2./uRes.y;
  vec3 c1,c2,c3,c4;pal(uHue,c1,c2,c3,c4);
  vec4 col=vec4(0.);
  float gd=length(uv-uC);
  col.rgb+=mix(c2,c1,.5)*uGlow*.30*exp(-gd*gd*1.35);

  /* the pressure ring that leaves the point of impact */
  if(uIk.w>0.&&uShk>0.){
    float rr=length((uv-vec2(0.,FL))*vec2(1.,1.5));
    float ring=exp(-((rr-uIk.w)/.022)*((rr-uIk.w)/.022))*uShk;
    col+=vec4(vec3(1.,.95,.9)*ring*.07,ring*.07);
  }

  /* the splat */
  if(uIk.z>0.){
    float D=liqD(uv);
    float m=(1.-smoothstep(-px*1.5,px*1.5,D))*uIk.z;
    if(m>.002){
      float dep=max(-D,0.);
      vec3 n=vec3(0.,0.,1.);
      if(dep<.5){
        float e=px*2.;
        vec2 gD=vec2(liqD(uv+vec2(e,0.))-D,liqD(uv+vec2(0.,e))-D);
        float gl=length(gD);
        vec2 gn=gl>1e-6?gD/gl:vec2(0.);
        float s=exp(-dep*6.)*.9;                           /* steep at the rim, flat in the middle: a drop of liquid, not a sticker */
        n=normalize(vec3(gn*s,sqrt(1.-s*s)));
      }
      vec2 w=uv-vec2(0.,FL);
      float r=length(w);
      float fo=smoothstep(.0,.9,r);                        /* angular terms fade out at the centre, so no pinwheel */
      float th=atan(w.y,w.x);
      /* surface undulation: a slow swell that moves the highlights around, so it reads as liquid not as a gradient */
      n.xy+=.22*vec2(sin(w.y*5.3+w.x*1.7+uT*.7+1.4*sin(w.x*2.1)),sin(w.x*4.7-w.y*2.9-uT*.6+1.2*sin(w.y*2.6)))*smoothstep(0.,.5,dep+.08);
      n=normalize(n);
      /* colour is carried outward by the flow, folded into marble veins */
      vec2 wp=w+.28*vec2(sin(w.y*3.1+uT*.35+uSp.z*3.),cos(w.x*2.7-uT*.3));
      float s1=sin(length(wp)*5.4-uSp.z*13.+fo*1.8*sin(th*3.+uT*.4))*.5+.5;
      float s2=sin(length(wp+.4)*9.3-uSp.z*19.+2.2*sin(wp.x*3.9+uT*.3)+1.6*sin(wp.y*4.4-uT*.25))*.5+.5;
      float s3=sin(wp.x*7.+wp.y*5.+3.*sin(wp.y*4.-uT*.4))*.5+.5;
      vec3 base=mix(c1,c2,smoothstep(.18,.82,s1));
      base=mix(base,c3,smoothstep(.62,1.,s2)*.5);
      base=mix(base,c4,smoothstep(.55,1.,s3)*.3);
      base=mix(base,c4,smoothstep(0.,.9,dep)*.4);
      vec3 L=normalize(vec3(-.45,.7,.62));
      float diff=dot(n,L)*.5+.5;
      vec3 sc=base*(.5+.66*diff)+c3*.07*(1.-diff);
      sc+=c3*pow(1.-clamp(n.z,0.,1.),2.2)*.5;
      vec3 hv=normalize(L+vec3(0.,0.,1.));
      sc+=pow(max(dot(n,hv),0.),48.)*.65;
      /* the colour drains to ink from the point of impact outward: a soft, round front with a wet bright edge */
      float rr=r+(.1*sin(th*5.+uT*.5)+.06*sin(th*11.-uT*.7))*fo;
      float mk=(1.-smoothstep(uIk.x-uIk.y,uIk.x,rr))*smoothstep(0.,.05,uIk.x);
      float edge=exp(-((rr-(uIk.x-uIk.y*.45))/(uIk.y*.3))*((rr-(uIk.x-uIk.y*.45))/(uIk.y*.3)))*smoothstep(0.,.05,uIk.x)*(1.-smoothstep(.0,.04,uIk.x-uIk.y*0.-9.));
      sc+=c3*edge*.22;
      vec3 lc=mix(sc,uInkCol,mk);
      col=vec4(col.rgb*(1.-m)+lc*m,col.a*(1.-m)+m);
    }
  }

  /* the blob (raymarched; matches the card's own blob shading) */
  float bound=uR*1.7*max(uSq.x,uSq.y);
  bool inb=length(uv-uC)<bound||(uNeck.x>0.&&abs(uv.x-uC.x)<uR*1.25&&uv.y>uC.y);
  if(uR>.002&&inb){
    vec2 q=(uv-uC)/uR;
    vec3 ro=vec3(q/uSq,2.6);
    float t=0.,minD=1e3,hit=0.;
    float kk=min(uSq.x,uSq.y);
    vec3 p=ro;
    for(int i=0;i<34;i++){
      p=ro+vec3(0.,0.,-t);
      float d=map(p)*kk;
      minD=min(minD,d);
      if(d<.002){hit=1.;break;}
      t+=d*.9;
      if(t>5.)break;
    }
    float aa=px/(uR*kk)*1.4;
    float cov=(hit>.5?1.:1.-smoothstep(0.,aa,minD))*uBA;
    if(cov>.003){
      vec3 n=nrm(p);
      float tt=uT;
      float g=n.y*.5+.5;
      float f1=dot(p,vec3(.62,.78,.34))*1.25+tt*.16+n.x*.5;
      float f2=dot(p,vec3(-.7,.5,.5))*1.6-tt*.13+n.z*.7;
      float s1=sin(f1*2.3)*.5+.5;
      float s2=sin(f2*2.6+1.3)*.5+.5;
      vec3 base=mix(c1,c2,smoothstep(.12,.88,s1));
      base=mix(base,c3,smoothstep(.5,1.,s2)*(.45+.55*g)*.85);
      base=mix(base,c4,smoothstep(.45,1.,1.-g)*.42);
      vec3 L=normalize(vec3(-.45,.7,.62));
      float diff=dot(n,L)*.5+.5;
      vec3 sc=base*(.5+.62*diff)+c3*.07*(1.-diff);
      sc+=c3*pow(1.-clamp(n.z,0.,1.),2.4)*.4;
      vec3 hv=normalize(L+vec3(0.,0.,1.));
      sc+=pow(max(dot(n,hv),0.),36.)*.42;
      col=over(vec4(sc*cov,cov),col);
    }
  }
  gl_FragColor=col;
}`;

const FIN={ok:false,FL,state,T,R0};
let cv=null,gl=null,prog=null,U={},W=0,H=0,S=1;
const word={el:null,sub:null,line:null,hint:null,on:false};

FIN.init=function(stage,after,txt){
  try{
    cv=document.createElement('canvas');cv.id='fin';cv.setAttribute('aria-hidden','true');
    after.after(cv);
    gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});
    if(!gl)return false;
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
    prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error('fin link');
    gl.useProgram(prog);
    ['uRes','uT','uC','uR','uSq','uHue','uGlow','uBA','uDrop','uShk','uSp','uIk','uInkCol','uNeck'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));
    const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const l=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
    gl.clearColor(0,0,0,0);
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();FIN.ok=false});
  }catch(err){console.warn('finale shader',err);if(cv)cv.remove();cv=null;return false}
  /* "Join me" text */
  word.el=txt;
  if(txt&&window.WORD)WORD.init(txt.querySelector('.fin-h'));
  if(txt){
    word.sub=txt.querySelector('.fin-sub');word.line=txt.querySelector('.fin-line path');word.hint=txt.querySelector('.fin-hint');
  }
  FIN.ok=true;return true;
};

FIN.size=function(w,h){
  if(!cv)return;W=w;H=h;
  S=Math.min(devicePixelRatio||1,1.25);
  if(W*H*S*S>1.2e6)S=Math.sqrt(1.2e6/(W*H));
  cv.width=Math.max(2,Math.round(W*S));cv.height=Math.max(2,Math.round(H*S));
  cv.style.width=W+'px';cv.style.height=H+'px';
};

FIN.frame=function(fp,t,RM){
  const asp=H?W/H:1.78;
  const s=state(fp,asp);
  /* canvas only runs while it has something to show */
  const showCv=s.fo>.2&&!s.inkOn&&FIN.ok;
  if(cv){
    cv.style.visibility=showCv?'visible':'hidden';
    /* the landing shakes the picture */
    cv.style.transform=(s.shake[0]||s.shake[1])?`translate3d(${s.shake[0].toFixed(2)}px,${s.shake[1].toFixed(2)}px,0)`:'';
  }
  if(showCv){
    gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U.uRes,cv.width,cv.height);gl.uniform1f(U.uT,t);
    gl.uniform2f(U.uC,s.x,s.y);gl.uniform1f(U.uR,Math.max(0,s.r)*Math.min(1,asp*.8));gl.uniform2f(U.uSq,s.sx,s.sy);
    gl.uniform1f(U.uHue,s.hue);gl.uniform1f(U.uGlow,s.glow);gl.uniform1f(U.uBA,s.blobA);
    gl.uniform4f(U.uSp,s.sp[0],s.sp[1],s.sp[2],s.sp[3]);
    gl.uniform4f(U.uIk,s.inkR,.4,s.liqA,s.shock);gl.uniform1f(U.uShk,s.shockA);
    gl.uniform3f(U.uNeck,s.neck[0],s.neck[1],s.neck[2]);
    gl.uniform1f(U.uDrop,s.drop);
    gl.uniform3f(U.uInkCol,0,0,0);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  /* "Join me": each letter is blown in like a drop of the same liquid, then settles with a wobble */
  if(word.el){
    const on=s.word>0&&s.out<1;
    if(on!==word.on){word.on=on;word.el.classList.toggle('on',on)}
    if(on){
      if(window.WORD)WORD.draw(s.word);
      const o=s.out;
      word.el.style.setProperty('--o',o.toFixed(3));
      word.el.style.transform=`translate3d(0,${-o*14}vh,0) scale(${1+o*.18})`;
      word.el.style.opacity=(1-smooth(o*1.15)).toFixed(3);
      if(word.sub){const q=smooth(seg(s.word,.6,.92));word.sub.style.opacity=q;word.sub.style.transform=`translate3d(0,${(1-q)*30}px,0)`;word.sub.style.letterSpacing=(.14-.12*q)+'em'}
      if(word.line){const q=eo3(seg(s.word,.62,1));word.line.style.strokeDashoffset=(1-q)*400;word.line.style.opacity=q>0?1:0}
      if(word.hint){word.hint.style.opacity=smooth(seg(s.word,.85,1))*(1-seg(s.out,0,.3))}
    }
  }
  return s;
};

window.FIN=FIN;
})();
