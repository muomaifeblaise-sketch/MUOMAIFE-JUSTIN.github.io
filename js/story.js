/* MY STORY · floating card field (WebGL2) on a gray gradient. Cards tumble in depth; one at a time comes forward, flips and reveals a chapter.
   EDIT THE SCRIPT in index.html: the <article> blocks inside .sty-text. Your photo: assets/me.jpg */
(()=>{
"use strict";
const PACE=1;
const HOLD=.45;   /* extra screens of scroll with the last card settled, so the buttons can be used before the page moves on */     /* screens of scroll per card: bigger = slower */
const IMG=['nail-studio','mascot-icons','cinema-app','forma-studio','meditation-app','mobile-motion','nebula-music','smart-home','techwear-app','banking-app','shop-concept','fitness-app','social-profile','nft-card','education-app','motion-reel-1-poster','motion-reel-2-poster']
 .map(n=>'assets/showcase/'+n+'.jpg').concat(['templix','picme','peace','couture'].map(n=>'assets/projects/'+n+'.jpg'));
const sec=document.getElementById('about'),stage=document.getElementById('styStage'),cv=document.getElementById('styBg'),nav=document.getElementById('styRail'),end=document.getElementById('styEnd');
if(!sec||!cv)return;
const gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});
if(!gl||matchMedia('(prefers-reduced-motion:reduce)').matches){sec.classList.add('still');return}
const CARDS=[...sec.querySelectorAll('.sty-text article')].map(a=>({cap:a.dataset.label,bg:a.dataset.bg,ink:a.dataset.ink,photo:a.dataset.photo,big:a.querySelector('h3').textContent,text:a.querySelector('p').textContent}));
const N=CARDS.length;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10)},out=t=>1-Math.pow(1-clamp(t),3);
const rnd=n=>{const v=Math.sin(n*91.3458+7.7)*43758.5453;return v-Math.floor(v)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);

/* one smooth mesh per card: the bend happens in the vertex shader, edges are anti-aliased in the fragment shader */
const VS=`#version 300 es
in vec2 p;uniform vec2 res,c,size;uniform vec3 rot;uniform float bend;uniform vec2 wob;out vec2 uv;
void main(){uv=p+.5;vec3 v=vec3(p*size,0.);float e=4.*p.x*p.x;v.y+=bend*size.y*(e-.33);float wv=wob.x*size.x;v.z+=wv*1.3*sin(p.y*6.+wob.y)*(.6+p.x);v.x+=wv*.55*sin(p.y*5.+wob.y*1.2+1.)+wv*.4*sin(p.x*4.+wob.y*.8);v.y+=wv*.45*sin(p.x*5.+wob.y*.9);
float a=cos(rot.y),b=sin(rot.y);v=vec3(v.x*a+v.z*b,v.y,-v.x*b+v.z*a);
a=cos(rot.x);b=sin(rot.x);v=vec3(v.x,v.y*a-v.z*b,v.y*b+v.z*a);
a=cos(rot.z);b=sin(rot.z);vec2 q=mat2(a,b,-b,a)*v.xy*(1600./(1600.-v.z));
q=(c+q)/res*2.-1.;gl_Position=vec4(q.x,-q.y,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform sampler2D t;uniform vec2 size,mir,sheen;uniform vec4 col;uniform float solid,rad,soft,blur,dim,fog;
void main(){vec2 q=abs((uv-.5)*size)-size*.5+rad*size.x;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-rad*size.x;
float aa=max(fwidth(d),.6)+soft,al=1.-smoothstep(-aa,aa,d);
vec3 k=col.rgb;if(solid<.5){vec2 w=vec2(mir.x>.5?1.-uv.x:uv.x,mir.y>.5?1.-uv.y:uv.y);float b=log2(1.+blur*.8)-.4;k=texture(t,w,b).rgb;
float g=sheen.y*smoothstep(.24,0.,abs(uv.x*.7+uv.y*.55-sheen.x));k+=g*.26;k=mix(k,vec3(.64),fog);}
al*=col.a;o=vec4(k*(1.-dim)*al,al);}`;
const prog=gl.createProgram();
[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]].forEach(([y,src])=>{const sh=gl.createShader(y);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(prog,sh)});
gl.linkProgram(prog);
if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){sec.classList.add('still');return}
gl.useProgram(prog);
const S=22,mesh=[];for(let y=0;y<S;y++)for(let x=0;x<S;x++)for(const [i,j] of [[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]])mesh.push((x+i)/S-.5,(y+j)/S-.5);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh),gl.STATIC_DRAW);
const loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
const U={};'res c size rot bend col solid rad soft blur dim mir fog sheen wob'.split(' ').forEach(n=>U[n]=gl.getUniformLocation(prog,n));
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);

/* textures */
function upload(t,src){gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cover=(x,im,w,h)=>{const k=Math.max(w/im.width,h/im.height);x.drawImage(im,(w-im.width*k)/2,(h-im.height*k)/2,im.width*k,im.height*k)};
/* Opened by double-click (file://)? Browsers then block WebGL textures from image files, so use the embedded copies from showcase-inline.js (main.js loads it). */
const FILE=location.protocol==='file:';
const photo=IMG.map(src=>{const o={sharp:null};let tries=0;
  const start=()=>{
    if(FILE){if(typeof SHOW_INLINE==='undefined'){if(tries++<60)setTimeout(start,250);return}if(!SHOW_INLINE[src])return}
    const im=new Image();im.onload=()=>{try{
      const big=canvas(512,640);cover(big.getContext('2d'),im,512,640);
      const t=gl.createTexture();upload(t,big);o.sharp=t;
    }catch(e){}};
    im.src=FILE?SHOW_INLINE[src]:src};
  start();return o});
const ready=()=>photo.filter(o=>o.sharp);
const faces=CARDS.map(()=>gl.createTexture()),shots=[];
function face(i){
  if(i===N-1&&CARDS[i].photo){faceMe();return}
  const d=CARDS[i],im=shots[i],c=canvas(800,1000),x=c.getContext('2d'),F=' Story,system-ui,sans-serif';
  const wrap=(s,w)=>{const L=[''];s.split(' ').forEach(v=>{const n=(L[L.length-1]+' '+v).trim();if(x.measureText(n).width>w&&L[L.length-1])L.push(v);else L[L.length-1]=n});return L};
  x.fillStyle=d.bg;x.fillRect(0,0,800,1000);
  if(d.photo){
    if(im){cover(x,im,800,1000);const g=x.createLinearGradient(0,400,0,1000);g.addColorStop(0,'rgba(10,10,16,0)');g.addColorStop(.5,'rgba(10,10,16,.85)');g.addColorStop(1,'rgba(10,10,16,.96)');x.fillStyle=g;x.fillRect(0,400,800,600)}
    else{const g=x.createLinearGradient(0,0,800,700);g.addColorStop(0,'#2d6be4');g.addColorStop(1,'#ff8fc8');x.fillStyle=g;x.fillRect(0,0,800,430);x.fillStyle='#fff';x.textAlign='center';x.font='600 230px'+F;x.fillText('JM',400,300);x.textAlign='left'}
  }
  x.fillStyle=d.ink;
  x.globalAlpha=.62;x.font='600 30px'+F;x.fillText(('0'+(i+1)).slice(-2)+'   /   '+d.cap.toUpperCase(),60,90);x.globalAlpha=1;
  x.font='600 36px'+F;const P=wrap(d.text,680),end=d.photo?850:930,py=end-(P.length-1)*54;
  let z=d.photo?88:120,T;do{x.font='600 '+z+'px'+F;T=wrap(d.big,680);z-=4}while(z>60&&(T.length*(z+4)*1.05>py-290||T.some(l=>x.measureText(l).width>680)));
  z+=4;const ty=d.photo?py-90-(T.length-1)*z*1.05:150+z*.8;
  x.font='600 '+z+'px'+F;T.forEach((l,n)=>x.fillText(l,60,ty+n*z*1.05));
  x.font='600 36px'+F;x.globalAlpha=.88;P.forEach((l,n)=>x.fillText(l,60,py+n*54));x.globalAlpha=1;
  upload(faces[i],c);
}

/* LAST CARD: your photo shown whole (3:4, never cropped) next to / above the text. Wide screens: photo left, text right. Phones: photo on top, text below.
   The card's shape follows the layout (meL.asp), so nothing is cut off. */
let meL={wide:true,cw:1600,ch:1032,asp:1032/1600,done:false};
function faceMe(){
  const i=N-1,d=CARDS[i],im=shots[i],F=' Story,system-ui,sans-serif',wide=W>=H;
  const c=canvas(8,8),x=c.getContext('2d');
  const wrap=(s,w)=>{const L=[''];s.split(' ').forEach(v=>{const n=(L[L.length-1]+' '+v).trim();if(x.measureText(n).width>w&&L[L.length-1])L.push(v);else L[L.length-1]=n});return L};
  const cw=wide?1600:800,PW=wide?774:800,PH=wide?1032:1067,tx=wide?PW+76:56,tw=cw-tx-(wide?72:56);
  let z=wide?124:100,T;do{x.font='600 '+z+'px'+F;T=wrap(d.big,tw);z-=4}while(z>56&&T.some(l=>x.measureText(l).width>tw));z+=4;
  const pz=wide?38:40,pl=Math.round(pz*1.42),hl=Math.round(z*1.02),lab=wide?84:PH+78;
  x.font='600 '+pz+'px'+F;const P=wrap(d.text,tw);
  const bh=z*.8+(T.length-1)*hl+(wide?98:90)+(P.length-1)*pl;
  const ty=wide?120+((1032-70-120)-bh)/2+z*.8:lab+44+z*.8,py=ty+(T.length-1)*hl+(wide?98:90);
  const ch=wide?1032:Math.round(py+(P.length-1)*pl+72);
  c.width=cw;c.height=ch;
  x.fillStyle=d.bg;x.fillRect(0,0,cw,ch);
  const px0=wide?PW:0,py0=wide?0:PH;
  let g=x.createRadialGradient(cw,py0,0,cw,py0,wide?900:720);g.addColorStop(0,'rgba(45,107,228,.45)');g.addColorStop(1,'rgba(45,107,228,0)');x.fillStyle=g;x.fillRect(px0,py0,cw-px0,ch-py0);
  g=x.createRadialGradient(px0+(wide?160:80),ch,0,px0+(wide?160:80),ch,wide?760:620);g.addColorStop(0,'rgba(255,143,200,.30)');g.addColorStop(1,'rgba(255,143,200,0)');x.fillStyle=g;x.fillRect(px0,py0,cw-px0,ch-py0);
  x.save();x.beginPath();x.rect(0,0,PW,PH);x.clip();
  if(im)cover(x,im,PW,PH);
  else{g=x.createLinearGradient(0,0,PW,PH);g.addColorStop(0,'#2d6be4');g.addColorStop(1,'#ff8fc8');x.fillStyle=g;x.fillRect(0,0,PW,PH);x.fillStyle='#fff';x.textAlign='center';x.font='600 230px'+F;x.fillText('JM',PW/2,PH/2+80);x.textAlign='left'}
  x.restore();
  g=wide?x.createLinearGradient(0,0,0,ch):x.createLinearGradient(0,0,cw,0);g.addColorStop(0,'#2d6be4');g.addColorStop(1,'#ff8fc8');x.fillStyle=g;
  if(wide)x.fillRect(PW-3,0,6,ch);else x.fillRect(0,PH-3,cw,6);
  x.fillStyle=d.ink;x.globalAlpha=.62;x.font='600 '+(wide?30:32)+'px'+F;x.fillText(('0'+(i+1)).slice(-2)+'   /   '+d.cap.toUpperCase(),tx,lab);x.globalAlpha=1;
  x.font='600 '+z+'px'+F;T.forEach((l,n)=>x.fillText(l,tx,ty+n*hl));
  x.font='600 '+pz+'px'+F;x.globalAlpha=.9;P.forEach((l,n)=>x.fillText(l,tx,py+n*pl));x.globalAlpha=1;
  meL={wide,cw,ch,asp:ch/cw,done:true};
  upload(faces[i],c);
}
const paintAll=()=>CARDS.forEach((_,i)=>face(i));
document.fonts.load('600 80px Story').then(paintAll);
CARDS.forEach((d,i)=>{if(!d.photo)return;let tries=0;
  const go2=()=>{let src=d.photo;
    if(FILE){if(typeof SHOW_INLINE==='undefined'||!SHOW_INLINE[src]){if(tries++<60)setTimeout(go2,250);return}src=SHOW_INLINE[src]}
    const im=new Image();im.onload=()=>{shots[i]=im;face(i)};im.src=src};go2()});

const cap=document.createElement('p');cap.className='sty-cap';cap.setAttribute('aria-hidden','true');stage.appendChild(cap);

/* layout */
let W=0,H=0,D=1,u=null,vel=0,last=0,live=false,raf=0,cards=[],specks=[],mx=0,my=0,px=0,py=0,shown=0;
paintAll();
const unit=()=>innerHeight*PACE,secTop=()=>sec.getBoundingClientRect().top+scrollY;
/* the globe: every card sits on one big sphere that scroll spins around a tilted axis. Chapter cards are placed so each one swings round to the front in turn. */
const AX=[Math.sin(.6),Math.cos(.6),0],DELTA=.85;
function rot(v,a,th){const c=Math.cos(th),s=Math.sin(th),d=(a[0]*v[0]+a[1]*v[1]+a[2]*v[2])*(1-c);
  return [v[0]*c+(a[1]*v[2]-a[2]*v[1])*s+a[0]*d,v[1]*c+(a[2]*v[0]-a[0]*v[2])*s+a[1]*d,v[2]*c+(a[0]*v[1]-a[1]*v[0])*s+a[2]*d]}
function size(){
  D=Math.min(devicePixelRatio||1,2);W=stage.clientWidth;H=stage.clientHeight;cv.width=W*D;cv.height=H*D;gl.viewport(0,0,cv.width,cv.height);
  sec.style.height=((N+HOLD)*unit()+innerHeight)+'px';
  if(meL.wide!==(W>=H)||!meL.done)faceMe();
  const n=W<700?46:Math.min(52,Math.round(W/H*22)),fib=(i,m)=>{const y=1-2*(i+.5)/m,r=Math.sqrt(1-y*y),a=i*2.399963;return [Math.cos(a)*r,y,Math.sin(a)*r]};
  cards=Array.from({length:n},(_,i)=>({i,s:i<N?i:-1,p:photo[i%photo.length],
    u:i<N?rot([0,0,1],AX,-(i+.5)*DELTA):fib(i-N,n-N),sz:.6+.5*rnd(i*3+2),roll:(rnd(i*7+9)-.5)*1.6,
    j:[rnd(i*5+3)-.5,rnd(i*6+8)-.5],bend:(rnd(i*7+4)-.5)*.5,v:.5+rnd(i*9+5)}));
  specks=Array.from({length:60},(_,i)=>{const y=rnd(i*3+50)*2-1,r=Math.sqrt(1-y*y),a=rnd(i*5+51)*6.283;
    return {i,u:[Math.cos(a)*r,y,Math.sin(a)*r],w:4+rnd(i*7+52)*9,v:.4+rnd(i*11+53),a:.55+rnd(i*17+55)*.45,col:PAL[Math.floor(rnd(i*19+56)*PAL.length)]}})}
const PAL=[[.05,.09,.3],[.76,.1,.2],[.08,.08,.09],[.97,.97,.97],[.78,.86,.98]];
const ticks=CARDS.map((d,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',d.cap);b.innerHTML='<i></i>';
  b.onclick=()=>scrollTo({top:secTop()+(i+.5)*unit(),behavior:'smooth'});nav.appendChild(b);return b});

function quad(x,y,w,h,{tex,col=[0,0,0],a=1,rx=0,ry=0,rz=0,bend=0,rad=.085,soft=0,dim=0,fog=0,sh=0,sa=0,wob=[0,0]}){
  gl.uniform2f(U.c,x,y);gl.uniform2f(U.size,w,h);gl.uniform3f(U.rot,rx,ry,rz);gl.uniform1f(U.bend,bend);gl.uniform2f(U.wob,wob[0],wob[1]);
  gl.uniform4f(U.col,col[0],col[1],col[2],a);gl.uniform1f(U.solid,tex?0:1);gl.uniform1f(U.rad,rad);gl.uniform1f(U.soft,soft);
  gl.uniform1f(U.blur,0);gl.uniform1f(U.dim,dim);gl.uniform1f(U.fog,fog);gl.uniform2f(U.sheen,sh,sa);
  gl.uniform2f(U.mir,Math.cos(ry)<0?1:0,Math.cos(rx)<0?1:0);
  if(tex)gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.drawArrays(gl.TRIANGLES,0,mesh.length/2);
}
const smooth=t=>{t=clamp(t);return t*t*(3-2*t)},outQ=t=>1-Math.pow(1-clamp(t),5);
function draw(time,intro){
  gl.uniform2f(U.res,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  const cx=W/2,cy=H*.52,Rs=Math.min(W,H)*.46,Dc=Rs*1.9,Kx=clamp(W/H,1,2.2),wb=Rs*.36;
  /* the last card + its buttons are centred together as one group, so both are always fully on screen */
  const mhMax=Math.max(140,Math.min(H*.72,H-190)),mw=Math.min(mhMax/meL.asp,W*.92),mh=mw*meL.asp,mtop=Math.max(40,(H-(mh+22+54))/2-4),mcy=mtop+mh/2;
  end.style.top=(mtop+mh+22)+'px';
  /* the whole globe turns with scroll, drifts a little on its own, and spins in when the section first appears */
  const th=u*DELTA+.22*Math.sin(time*.21)+(1-outQ(intro))*2.4,jel=clamp(Math.abs(vel)*.012,0,.07);
  const proj=(uv,r)=>{const P=rot(uv,AX,th),z=P[2]*r,sc=Dc/(Dc-z);return {P,z,sc,x:cx+P[0]*r*sc*Kx+px*W*.015*sc,y:cy+P[1]*r*sc+py*H*.015*sc}};
  for(const p of specks){
    const q=proj(p.u,Rs*1.18);
    quad(q.x,q.y,p.w*Math.pow(q.sc,.6),p.w*1.2*Math.pow(q.sc,.6),{col:p.col,a:p.a*clamp(intro*2),rx:time*.5*p.v+p.i,ry:time*.35*p.v+p.i*.7,rz:time*.4*p.v+p.i,rad:.12});
  }
  const list=cards.map(c=>{
    const T=time*c.v,story=c.s>=0,me=c.s===N-1;
    let d=0,k=0,f=0,sh=0,sa=0;
    if(story)d=c.s===0?Math.max(0,u-.5):u-(c.s+.5);
    const q=proj(c.u,Rs*(1+.06*Math.sin(T*.5+c.i))),z=q.P[2];
    const grow=.1+.9*outQ(clamp(intro*1.4-rnd(c.i+40)*.3));
    let x=q.x,y=q.y,w=wb*c.sz*q.sc*grow,bend=c.bend;
    /* each card faces mostly toward you, leaning with where it is on the globe, so you always see pictures, never edges */
    let nx=q.P[0]*.7+c.j[0]*.35+Math.sin(T*.4+c.i)*.1,ny=q.P[1]*.7+c.j[1]*.35+Math.sin(T*.33+c.i*2)*.1,nz=.9+.2*z;const nl=Math.hypot(nx,ny,nz);nx/=nl;ny/=nl;nz/=nl;
    let rx=Math.atan2(-ny,nz),ry=Math.atan2(nx,Math.hypot(ny,nz)),rz=c.roll*.6+(Math.atan2(q.P[1],q.P[0])-1.5708)*.3+Math.sin(T*.3+c.i)*.12;
    let tex=c.p.sharp;if(!tex){const r=ready();if(r.length)tex=r[c.i%r.length].sharp}
    let amp=.022+jel*(.5+c.v*.5);
    if(story){
      k=smooth((.76-Math.abs(d))/.54)*(c.s===0?smooth((intro-.55)/.45):1);
      if(me&&d>0)k=1;
      if(k>0){
        const nb=Math.min(H*.5,W*.5),g=1-clamp(k/.2),dir=d<0?1:-1,fp=ease((k-.2)/.72),tl=me?.25:1;
        x=mix(x,cx,k)+Math.sin(k*Math.PI)*W*.1*dir;y=mix(y,me?mix(cy,mcy,fp):cy,k);w=mix(w,me?mix(nb,mw,fp):nb,k);
        rx*=g;ry*=g;rz=mix(rz,0,k)+clamp(d,-.3,.3)*.06*tl+Math.sin(time*.7+c.i)*.012*k*tl;bend*=1-k;amp*=1-.85*k;if(me)amp*=1-.8*fp;
        /* flip: the card straightens out, lifts toward you, then turns over in depth (picture on one side, chapter on the other) */
        f=fp;const lift=Math.sin(f*Math.PI);
        ry+=f*Math.PI+px*.1*k*f;rx-=lift*.17;rz+=lift*.07*dir;w*=1+.08*lift;y-=lift*H*.025;
        sh=-.25+f*1.7;sa=lift;amp+=lift*.012;
        if(f>0&&Math.cos(ry)<0)tex=faces[c.s];
      }
    }
    const fog=(story&&k>0)?0:clamp(-z)*.6,dim=.3*(1-Math.abs(Math.cos(ry)*Math.cos(rx)));
    const sm=smooth((f-.3)/.4);   /* the card changes shape while it is edge-on during the flip */
    return {c,x,y,w,k,z,asp:me?mix(1.25,meL.asp,sm):1.25,o:{tex,rx,ry,rz,bend,dim,fog,sh,sa,rad:me&&meL.wide?mix(.085,.035,sm):.085,wob:[amp,time*(1.3+c.v)+c.i*1.7]}};
  }).sort((a,b)=>(a.k-b.k)||(a.z-b.z));
  cap.style.opacity=0;
  for(const q of list){
    if(!q.o.tex||q.w<1)continue;
    const h=q.w*q.asp;
    if(q.w>14)quad(q.x+q.w*.03,q.y+q.w*(.05+.09*q.k),q.w,h,{col:[0,0,0],a:(.12+.16*q.k)*(1-q.o.fog),soft:5+q.w*(.09+.07*q.k),rad:q.o.rad,rx:q.o.rx,ry:q.o.ry,rz:q.o.rz,bend:q.o.bend,wob:q.o.wob});
    quad(q.x,q.y,q.w,h,q.o);
    if(q.c.s>=0&&q.k>.85){
      const bottom=q.y+h/2,me=q.c.s===N-1;
      if(!me){cap.textContent=CARDS[q.c.s].cap;cap.style.top=bottom+12+'px';cap.style.opacity=clamp((q.k-.85)*7)}
    }
  }
  ticks.forEach((b,n)=>b.firstChild.style.width=clamp(u-n)*100+'%');
  const done=u>N-.7;nav.style.opacity=done?0:1;nav.style.pointerEvents=done?'none':'';
  end.classList.toggle('on',done);
}
function loop(now){
  raf=0;const dt=Math.min(.033,(now-last)/1000||0);last=now;
  const real=Math.min(.1,dt===.033?.05:dt),rel=scrollY-secTop(),want=clamp(rel/unit(),0,N);
  if(u===null){u=want;vel=0}
  vel+=((want-u)*55-vel*15)*dt;u+=vel*dt;          /* spring: glides between wheel steps and settles softly */
  px+=(mx-px)*Math.min(1,dt*6);py+=(my-py)*Math.min(1,dt*6);
  /* the reveal plays in its own time, so a fast scroll can't skip it */
  shown=clamp(shown+(rel>-innerHeight*.35?real/2.2:-real/.6));
  stage.style.setProperty('--fx',clamp(shown*1.8).toFixed(3));draw(now/1000,shown);
  if(live&&!document.hidden)raf=requestAnimationFrame(loop);
}
const go=()=>{if(!raf&&live){last=performance.now();raf=requestAnimationFrame(loop)}};
new IntersectionObserver(([en])=>{live=en.isIntersecting;if(live)go();else{u=null;shown=0}}).observe(sec);
document.addEventListener('visibilitychange',go);
stage.addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/innerHeight*2-1});
new ResizeObserver(size).observe(stage);size();
})();
