(()=>{
"use strict";
const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MOB=document.documentElement.classList.contains('mob');   /* phones and tablets: js/mobile.js + the light boot path (bootMob) at the bottom */
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);

let skOpen=false;const FINE=matchMedia('(pointer:fine)').matches&&!RM&&!MOB;
class Sm{constructor(g,s,m,el,skip){this.g=g;this.s=s;this.m=m;this.y=0;this.t=0;this.on=false;this.a=null;
 el.addEventListener('wheel',e=>{if(!FINE||e.ctrlKey||skip()||e.defaultPrevented)return;e.preventDefault();this.a=null;if(!this.on)this.y=this.t=this.g();this.t=clamp(this.t+e.deltaY*(e.deltaMode===1?34:1),0,this.m());this.on=true},{passive:false})}
 to(y,d=1.1){y=clamp(y,0,this.m());if(!FINE){this.s(y,!RM);return}this.t=y;this.y=this.g();this.a={f:this.y,t0:performance.now(),d:d*1000};this.on=true}
 step(dt,now){if(!this.on)return;if(this.a){const k=clamp((now-this.a.t0)/this.a.d,0,1);this.y=this.a.f+(this.t-this.a.f)*(k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2);if(k>=1)this.on=false,this.a=null}else{this.y=lerp(this.y,this.t,1-Math.pow(.0016,dt));if(Math.abs(this.t-this.y)<.5)this.y=this.t,this.on=false}this.s(this.y)}}
const caseOpen=()=>document.getElementById('case').classList.contains('show');
const SW=new Sm(()=>scrollY,(y,sm)=>scrollTo({top:y,behavior:sm?'smooth':'auto'}),()=>document.documentElement.scrollHeight-innerHeight,window,()=>skOpen||caseOpen());
const LY={work:0,workH:0,about:0,aboutH:0,contact:0,contactH:0};
function measure(){[['work',work],['about',$('#about')],['contact',$('#contact')]].forEach(([k,e])=>{const r=e.getBoundingClientRect();LY[k]=r.top+scrollY;LY[k+'H']=r.height})}

/* ───────── DATA ───────── */
const SK64=["assets/frames/hero/01.webp", "assets/frames/hero/02.webp", "assets/frames/hero/03.webp", "assets/frames/hero/04.webp", "assets/frames/hero/05.webp", "assets/frames/hero/06.webp", "assets/frames/hero/07.webp", "assets/frames/hero/08.webp", "assets/frames/hero/09.webp", "assets/frames/hero/10.webp", "assets/frames/hero/11.webp", "assets/frames/hero/12.webp", "assets/frames/hero/13.webp", "assets/frames/hero/14.webp", "assets/frames/hero/15.webp", "assets/frames/hero/16.webp", "assets/frames/hero/17.webp", "assets/frames/hero/18.webp", "assets/frames/hero/19.webp", "assets/frames/hero/20.webp"];


const N=SHOW.length;

/* ───────── helpers ───────── */
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(i);i.src=src});
const FILE=location.protocol==='file:';
const loadMedia=s=>FILE&&typeof SHOW_INLINE!=='undefined'&&SHOW_INLINE[s.src]?loadImg(SHOW_INLINE[s.src]):s.type==='video'?new Promise(r=>{const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='auto';v.setAttribute('muted','');let d=0;const ok=()=>{if(!d){d=1;r(v)}};v.addEventListener('loadeddata',ok);v.addEventListener('error',ok);setTimeout(ok,5000);v.src=s.src;v.load()}):loadImg(s.src);
const go=id=>{if(skOpen){history.replaceState(null,'',location.pathname+location.search);route()}const el=document.getElementById(id);if(!el)return;if(MOB){SW.to(id==='home'?0:el.getBoundingClientRect().top+scrollY,1);return}SW.to(id==='home'?0:el.getBoundingClientRect().top+scrollY+(id==='work'?HOLD*TKH:0),id==='work'?1.8:1.2)};
let snap=0;window.jumpTo=id=>{snap=4;SW.to=y=>{SW.on=false;SW.a=null;scrollTo({top:y,behavior:'instant'});sp=-1};go(id);delete SW.to};
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();go(a.dataset.go)});

/* ───────── NAV ───────── */
const nav=$('nav'),ind=$('.ind'),links=[...document.querySelectorAll('.navrow a')];
const more=$('.more'),moreBtn=more.querySelector('button'),openMore=on=>{more.classList.toggle('navopen',on);moreBtn.setAttribute('aria-expanded',on)};
moreBtn.onclick=()=>openMore(!more.classList.contains('navopen'));
document.addEventListener('click',e=>{if(!e.target.closest('.more>button'))openMore(false)},true);
addEventListener('keydown',e=>{if(e.key==='Escape')openMore(false)});
let navId='home';
function placeInd(){const a=links.find(l=>(l.dataset.go||l.dataset.page)===navId);if(!a||!nav.contains(a)){ind.style.width='0px';return}ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)'}
function setNav(id){
  navId=id;links.forEach(l=>l.setAttribute('aria-current',(l.dataset.go||l.dataset.page)===id?'true':'false'));
  document.body.dataset.nav=(id==='home'||id==='contact'||id==='skills'||id==='projects')?'blue':'paper';placeInd();
  if(window.MOBILE&&MOBILE.tab)MOBILE.tab(id);
}
addEventListener('resize',placeInd);
document.fonts&&document.fonts.ready.then(placeInd);

/* ───────── SKATER (cut-out frames, cross-faded) ───────── */
let frames=[];
const skCtx=[$('#sk1')].map(c=>c.getContext('2d'));
function drawSk(ctx,t){
  const n=frames.length;if(!n)return;
  const f=RM?0:t*2.6,i=Math.floor(f)%n,j=(i+1)%n,a=smooth(clamp((f-Math.floor(f)-.76)/.24,0,1));
  const W=460,H=512;ctx.clearRect(0,0,W,H);
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1-a;ctx.drawImage(frames[i],0,0);
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;ctx.drawImage(frames[j],0,0);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}

/* pointer parallax for hero */
let mx=0,my=0,tmx=0,tmy=0;
addEventListener('pointermove',e=>{tmx=(e.clientX/innerWidth-.5)*2;tmy=(e.clientY/innerHeight-.5)*2},{passive:true});

/* ───────── CARD TEXTURES (images + video frames drawn onto a canvas per card) ───────── */
const TW=700,TH=1040,TS=1;
const AX=30,AY=84,AW=640,AH=920,AR=64;
let imgs={},cardCanvases=[];
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function cssVar(n){return getComputedStyle(document.getElementById('work')).getPropertyValue(n).trim()}
function paintCard(c,i){
  const s=SHOW[i],m=imgs[i],x=c.getContext('2d');
  x.setTransform(TS,0,0,TS,0,0);x.clearRect(0,0,TW,TH);
  x.save();rr(x,AX,AY,AW,AH,AR);x.clip();
  x.fillStyle='#1a1b26';x.fillRect(AX,AY,AW,AH);
  const iw=m&&(m.videoWidth||m.naturalWidth||m.width),ih=m&&(m.videoHeight||m.naturalHeight||m.height);
  if(iw&&ih){
    const cv=Math.max(AW/iw,AH/ih),w=iw*cv,h=ih*cv;
    if(iw/ih<.95)x.drawImage(m,AX+(AW-w)/2,AY+(AH-h)/2,w,h);
    else{ /* wide designs: blurred backdrop + the whole design, never cropped */
      x.filter='blur(26px) brightness(.85)';x.drawImage(m,AX+(AW-w*1.1)/2,AY+(AH-h*1.1)/2,w*1.1,h*1.1);x.filter='none';
      const k=Math.min((AW-36)/iw,(AH-36)/ih),cw=iw*k,ch=ih*k,cx=AX+(AW-cw)/2,cy=AY+(AH-ch)/2;
      x.save();rr(x,cx,cy,cw,ch,28);x.clip();x.drawImage(m,cx,cy,cw,ch);x.restore();
    }
  }
  x.restore();
  x.save();rr(x,AX+.5,AY+.5,AW-1,AH-1,AR);x.strokeStyle='rgba(21,22,29,.10)';x.lineWidth=1;x.stroke();x.restore();
  x.fillStyle='#15161d';x.textBaseline='middle';
  x.font='700 22px "Gabarito",system-ui,sans-serif';x.textAlign='left';x.fillText(String(i+1).padStart(2,'0'),AX+6,44);
  x.font='600 20px "Gabarito",system-ui,sans-serif';x.textAlign='right';x.fillText(s.tag.toUpperCase().split('').join(String.fromCharCode(8202)),AX+AW-6,44);
}
function buildCards(){cardCanvases=SHOW.map((s,i)=>{const c=document.createElement('canvas');c.width=TW*TS;c.height=TH*TS;paintCard(c,i);return c})}

/* ───────── WEBGL CAROUSEL ───────── */
const canvas=$('#gl'),stage=$('#stage'),work=$('#work');
let gl=null,prog,U={},tex=[],vbo,ibo,nIdx=0,isGL2=false;
const VS=`attribute vec2 aUV;uniform vec2 uRes;uniform float uRel,uStep,uR,uCam,uF,uWave,uStretch,uTime,uOffY;uniform vec2 uCard;
varying vec2 vUV;varying float vTh;
void main(){
 float th=(uRel*uStep+(aUV.x-.5)*uCard.x/uR)*uStretch;
 float y=(.5-aUV.y)*uCard.y;
 y+=sin(th*2.6+uTime*1.7+aUV.y*3.0)*uWave*(.35+abs(aUV.x-.5));
 vec3 p=vec3(uR*sin(th),y,-uR*cos(th));
 float d=uCam-p.z;
 vec2 s=p.xy*uF/d;
 gl_Position=vec4(s.x/(uRes.x*.5),(s.y+uOffY)/(uRes.y*.5),0.,1.);
 vUV=aUV;vTh=th;
}`;
const FS=`precision mediump float;uniform sampler2D uTex;uniform float uFocus,uAlpha,uMorph,uMT,uBR;uniform vec3 uBg,uNight;varying vec2 vUV;varying float vTh;
void main(){
 vec4 c=texture2D(uTex,vUV);
 float lab=step(vUV.y,.075);
 c*=mix(1.,mix(.22,1.,uFocus),clamp(lab,0.,1.));
 float night=uNight.z>0.?1.-smoothstep(uNight.z-30.,uNight.z,distance(gl_FragCoord.xy,uNight.xy)):0.;
 c.rgb=mix(c.rgb,vec3(.95,.95,.93)*c.a,night*lab);
 c.rgb=mix(c.rgb,mix(uBg,vec3(.063,.067,.098),night)*c.a,(1.-uFocus)*.10);
 float sh=pow(max(0.,sin(vTh*5.2+vUV.x*2.4)),12.)*.05;
 c.rgb+=c.a*sh*(.4+.6*uFocus);
 if(uMorph>.001){
  /* the card IS the blob: its outline melts from a rounded card into the blob outline, and its picture melts into the blob's colour */
  vec2 px=vUV*vec2(700.,1040.);
  vec2 q=px-vec2(350.,520.);
  vec2 b=vec2(320.,460.)-64.;vec2 dq=abs(q-vec2(0.,24.))-b;
  float dr=length(max(dq,0.))+min(max(dq.x,dq.y),0.)-64.;
  float an=atan(q.y,q.x);
  float lump=.075*sin(an*3.+uMT*.4)+.05*sin(an*2.-uMT*.3+1.);
  float db=length(q)-uBR*(1.+lump);
  float e=uMorph*uMorph*(3.-2.*uMorph);
  float d=mix(dr,db,e)+sin(an*2.+uMT*2.4)*uBR*.07*sin(3.14159*uMorph);
  float mask=1.-smoothstep(-1.5,1.5,d);
  vec2 pn=q/uBR;
  float z=sqrt(max(0.,1.-dot(pn,pn)));
  vec3 n=normalize(vec3(pn,z+.15));
  float s1=sin((pn.x*.62+pn.y*.78)*2.9+uMT*.16)*.5+.5;
  float s2=sin((-pn.x*.7+pn.y*.5)*3.4-uMT*.13+1.3)*.5+.5;
  float g=n.y*.5+.5;
  vec3 col=mix(vec3(.60,.89,.24),vec3(.06,.70,.64),smoothstep(.12,.88,s1));
  col=mix(col,vec3(.90,.97,1.),smoothstep(.5,1.,s2)*(.45+.55*g)*.85);
  col=mix(col,vec3(.04,.38,.50),smoothstep(.45,1.,1.-g)*.42);
  vec3 L=normalize(vec3(-.45,.7,.62));
  float df=dot(n,L)*.5+.5;
  col=col*(.5+.62*df)+vec3(.9,.97,1.)*pow(1.-clamp(n.z,0.,1.),2.4)*.4+pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),36.)*.42;
  float cm=smoothstep(.12,.7,uMorph);
  vec3 base=c.rgb/max(c.a,.001);
  float a=mask*mix(c.a,1.,cm);
  c=vec4(mix(base,col,cm)*a,a);
 }
 gl_FragColor=c*uAlpha;
}`;
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o}
function initGL(){
  gl=canvas.getContext('webgl2',{premultipliedAlpha:true,alpha:true,antialias:true})||canvas.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:true});
  if(!gl)return false;isGL2=typeof WebGL2RenderingContext!=='undefined'&&gl instanceof WebGL2RenderingContext;
  prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error('link');gl.useProgram(prog);
  ['uRes','uRel','uStep','uR','uCam','uF','uWave','uStretch','uTime','uCard','uTex','uFocus','uBg','uAlpha','uNight','uOffY','uMorph','uMT','uBR'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));
  const C=56,Rw=18,v=[],ix=[];
  for(let j=0;j<=Rw;j++)for(let i=0;i<=C;i++)v.push(i/C,j/Rw);
  for(let j=0;j<Rw;j++)for(let i=0;i<C;i++){const a=j*(C+1)+i,b=a+1,c=a+C+1,d=c+1;ix.push(a,b,c,b,d,c)}
  vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
  ibo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);nIdx=ix.length;
  const loc=gl.getAttribLocation(prog,'aUV');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  return true;
}
function uploadTextures(){
  tex.forEach(t=>gl.deleteTexture(t));tex=cardCanvases.map((c,i)=>{
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    if(isGL2&&SHOW[i].type!=='video'){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    return t;
  });
}
let W=0,H=0,DPR=1,cardW=0,cardH=0,stepPx=0,geo={},FINL=0,FSTATE=null;
function resize(){
  trkSize();DPR=Math.min(devicePixelRatio||1,2);W=stage.clientWidth;H=stage.clientHeight;
  canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);
  cardH=clamp(Math.min(H*.66,H-180),240,760);cardW=cardH*TW/TH;
  if(cardW>W*.66){cardW=W*.66;cardH=cardW*TH/TW}
  const R=cardW*2.15,cam=R*.5;
  geo={R,cam,F:R+cam,step:(cardW*1.0)/R};
  stepPx=H*.72;FINL=(window.FIN&&FIN.ok&&!RM)?FIN.FL:0;work.style.height=(H*(1+HOLD+NIGHT_LEN+FINL)+(N-1)*stepPx)+'px';nightSize();if(window.FIN&&FIN.ok)FIN.size(W,H);measure();
}
let BG=[.96,.95,.94];function refreshBG(){BG=hexRGB('#fdb52e')}
function hexRGB(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255)}

/* state */
let pos=0,target=0,vel=0,shown=-1,reduceT=0;
function stagedTarget(p){const t=clamp(p,0,1)*(N-1);const f=Math.floor(t),fr=t-f;const e=smooth(clamp((fr-.28)/.44,0,1));return f+e}
function drawGL(time){
  gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);
  /* finale: the cards slide together behind the focus card, which flattens, then melts into the blob (state from finale.js) */
  const FS_=FSTATE,fl=FS_?FS_.flat:0,fR=geo.R*(1+5*fl),fCam=fR*.5,fF=fR+fCam;
  const fOff=FS_?FS_.y*H/2:0;
  gl.uniform2f(U.uRes,W,H);gl.uniform2f(U.uCard,cardW,cardH);gl.uniform1f(U.uR,fR);gl.uniform1f(U.uCam,fCam);gl.uniform1f(U.uF,fF*(1-.1*Math.sin(Math.PI*nw)));   /* cards duck back during nightfall */gl.uniform1f(U.uStep,geo.step*(fR>geo.R?geo.R/fR:1));gl.uniform1f(U.uOffY,fOff);
  const bR=window.FIN?FIN.R0*Math.min(1,(W/H)*.8)*(H/2)/(cardH/1040)*1.1:200;
  gl.uniform1f(U.uBR,bR);gl.uniform1f(U.uMT,time%200);
  const av=Math.min(Math.abs(vel),5);
  gl.uniform1f(U.uWave,RM?0:av*7+Math.sin(Math.PI*nw)*34);
  gl.uniform3f(U.uNight,canvas.width/2,canvas.height/2,nightR*DPR);gl.uniform1f(U.uStretch,1+av*.018);gl.uniform1f(U.uTime,time);
  gl.uniform3f(U.uBg,BG[0],BG[1],BG[2]);gl.uniform1i(U.uTex,0);
  const k=curIdx(),taken=window.MELT?MELT.frame(FS_,[-2,2,-1,1,0].map(o=>[o,cardCanvases[((k+o)%N+N)%N]]),W,H,cardW,bR*cardH/1040,time):0;
  const order=[];
  for(let i=0;i<N;i++){let r=((i-pos)%N+N)%N;if(r>N/2)r-=N;order.push([i,r])}
  order.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
  for(const [i,r] of order){
    const v=(SHOW[i].type==='video'&&imgs[i] instanceof HTMLVideoElement)?imgs[i]:null;
    if(Math.abs(r*geo.step)>1.5){if(v&&!v.paused)v.pause();continue}
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[i]);
    if(v&&v.readyState>=2){if(v.paused)v.play().catch(()=>{});paintCard(cardCanvases[i],i);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cardCanvases[i])}
    const foc=Math.abs(r)<.5,gt=FS_?FS_.gather:0;gl.uniform1f(U.uRel,foc?r:r*(1-gt));gl.uniform1f(U.uMorph,foc&&FS_&&!window.MELT?FS_.morph:0);gl.uniform1f(U.uAlpha,FS_?(foc?FS_.cardA*(1-taken):(1-gt)*FS_.cardA*(1-taken)):1);gl.uniform1f(U.uFocus,smooth(clamp(1-Math.abs(r)*.9,0,1)));
    gl.drawElements(gl.TRIANGLES,nIdx,gl.UNSIGNED_SHORT,0);
  }
}

/* title + UI */
const ttlIn=$('#ttlIn'),cnt=$('#cnt'),hint=$('#hint');
function setIdx(i,instant){
  if(i===shown)return;const first=shown<0;shown=i;const p=SHOW[i];
  cnt.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b> / '+String(N).padStart(2,'0');
  const apply=()=>{ttlIn.textContent=p.word};
  if(first||instant||RM){apply();return}
  ttlIn.className='o';
  setTimeout(()=>{apply();ttlIn.className='pre';void ttlIn.offsetWidth;ttlIn.className=''},230);
}
function curIdx(){return ((Math.round(pos)%N)+N)%N}
function goStep(k){k=clamp(k,0,N-1);SW.to(LY.work+HOLD*H+k*stepPx+(k>NIGHT_AT?NIGHT_LEN*H:0),(k>NIGHT_AT)!==(Math.round(pos)>NIGHT_AT)?2:.9)}
$('#next').onclick=()=>{const k=Math.round(pos);if(k>=N-1){if(FINL)SW.to(LY.about,4.5);else go('about')}else goStep(k+1)};
$('#prev').onclick=()=>{const k=Math.round(pos);if(k<=0)go('home');else goStep(k-1)};
canvas.addEventListener('click',e=>{
  const rc=canvas.getBoundingClientRect(),dx=e.clientX-rc.left-W/2;
  if(Math.abs(dx)<cardW*.5){goStep(Math.round(pos)+1)}
  else{const k=Math.round(pos)+(dx>0?1:-1);goStep(k)}
});
addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(caseOpen())closeCase();else if(skOpen)$('#skx').click();return}
  if(skOpen)return;const r=stage.getBoundingClientRect();if(r.top>H*.5||r.bottom<H*.5||caseEl.classList.contains('show'))return;
  if(e.key==='ArrowRight'){e.preventDefault();$('#next').click()}
  if(e.key==='ArrowLeft'){e.preventDefault();$('#prev').click()}
});

/* case modal */
const caseEl=$('#case');let lastFocus=null;
function openCase(i){
  const p=PROJECTS[i];lastFocus=document.activeElement;
  $('#cart').style.backgroundImage='url('+ART[p.art]+')';
  $('#ctag').textContent=p.tag;$('#ct').textContent=p.name;$('#crole').textContent=p.role;$('#ctext').textContent=p.text;
  $('#ctags').innerHTML=p.stack.map(s=>'<span>'+s+'</span>').join('');
  $('#cgo').innerHTML=(p.link?'<a class="pill fill" href="'+p.link+'" target="_blank" rel="noopener">View live site</a>':'')+'<a class="pill" href="#contact" data-go="contact">Talk about yours</a>';
  caseEl.classList.add('show');caseEl.setAttribute('aria-hidden','false');$('#cx').focus();
}
function closeCase(){if(!caseEl.classList.contains('show'))return;caseEl.classList.remove('show');caseEl.setAttribute('aria-hidden','true');lastFocus&&lastFocus.focus&&lastFocus.focus()}
$('#cx').onclick=closeCase;caseEl.addEventListener('click',e=>{if(e.target===caseEl||e.target.closest('[data-go]'))closeCase()});

/* ───────── SKILLS PAGE ───────── */
const skp=$('#skp'),frm=$('#frm'),wd=$('#wd'),wp=$('#wp');
const SK=new Sm(()=>skp.scrollTop,(y,s)=>skp.scrollTo({top:y,behavior:s?'smooth':'auto'}),()=>skp.scrollHeight-skp.clientHeight,skp,()=>caseOpen());
const SKL=[['ui','UI design','Screens, type and colour that read at a glance.','#ff8fc8','#fdb52e'],['ux','UX flows','Orders, bookings and checkouts that make sense step by step.','#a9c9f5','#2d6be4'],['mo','Motion','Cards that expand, wheels that swipe, pages that glide.','#fdb52e','#ff8fc8'],['dr','Illustration','I’ve drawn since I was a child, and it shows in the colour and shape.','#ff8fc8','#a9c9f5'],['fe','Front-end','React, Vite and JavaScript, responsive from phone to wide screen.','#2d6be4','#a9c9f5'],['ds','Design systems','Shared colour, type and components, so many screens feel like one product.','#fdb52e','#2d6be4'],['db','Back-end and data','PHP, Node.js, Laravel API, MySQL and PostgreSQL behind the screen.','#a9c9f5','#ff8fc8'],['pr','Prototyping','Working versions people can click through before it’s final.','#ff8fc8','#2d6be4']];
const ic=k=>'<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#i-'+k+'"/></svg>';
const mkT=(h,c,d)=>{const e=document.createElement('div');e.className='tl';e.style.cssText='--c:'+c+';--d:'+d;e.innerHTML=h;frm.appendChild(e);return{e,x:0,y:0,r:0,s:0,o:0,vx:0,vy:0,vr:0,vs:0,vo:0,d:0,tg:null}};
const tiles=SKL.map(s=>mkT(ic(s[0]),s[3],s[4]));
const hx=mkT('<svg class="fc" viewBox="0 0 64 64"><g><ellipse class="ey" cx="22" cy="28" rx="4.5" ry="6.5" fill="#fff"/><ellipse class="ey" cx="42" cy="28" rx="4.5" ry="6.5" fill="#fff"/></g><path d="M24 43q8 8 16 0" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></svg><svg class="ar" viewBox="0 0 64 64"><path d="M32 50V16M18 29l14-14 14 14" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>','#fdb52e','#2d6be4');
hx.e.classList.add('hx');
const S3=window.SK3D&&!RM&&!MOB?SK3D.init(frm,SKL):null;   /* real 3D reel; the flat tiles below stay as the fallback */
if(S3){tiles.forEach(o=>o.e.remove());hx.e.remove()}
tiles.forEach((o,i)=>{o.e.onpointerenter=()=>hov=i;o.e.onpointerleave=()=>hov=-1});
$('#bnt').innerHTML=SKL.map((s,i)=>'<article class="bc rv" style="--i:'+i+';--c:'+s[3]+';--d:'+s[4]+'"><div class="ic">'+ic(s[0])+'</div><h3>'+s[1]+'</h3><p>'+s[2]+'</p></article>').join('')+'<article class="bc st rv"><b>47</b><span>screens designed and built for Templix</span><b>9</b><span>projects shipped or in progress</span><b>2023</b><span>when paid client work began</span></article>';
$('#prj').innerHTML=PROJECTS.map((p,i)=>p.cta?'':'<button class="pc rv" data-i="'+i+'" style="--i:'+i+'"><img alt="" src="'+ART[p.art]+'"><span><b>'+p.name+'</b>'+p.role+'</span></button>').join('');
$('#prj').addEventListener('click',e=>{const b=e.target.closest('.pc');if(b)openCase(+b.dataset.i)});
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{root:skp,threshold:.1});
skp.querySelectorAll('.rv').forEach(n=>rio.observe(n));
skp.addEventListener('pointermove',e=>{const c=e.target.closest('.bc');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});
let fm='',fW=0,fH=0,hov=-1,wi=-9,fOn=true,px=0,py=0;
frm.addEventListener('pointermove',e=>{const r=frm.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1;hx.e.style.setProperty('--gx',px*3+'px');hx.e.style.setProperty('--gy',py*3+'px')});
new IntersectionObserver(e=>fOn=e[0].isIntersecting,{root:skp}).observe(frm);
function skSize(){fW=frm.clientWidth;fH=frm.clientHeight;frm.style.setProperty('--s',Math.min(fW,fH)*(S3?.27:.19)+'px');S3&&S3.size()}
addEventListener('resize',skSize);
const setW=s=>{wd.innerHTML=[...s].map((c,i)=>'<span style="--i:'+i+'">'+(c===' '?'&nbsp;':c)+'</span>').join('')};
function skFrame(dt,t){
  if(!fOn)return;if(!fW)skSize();
  const c=RM?1:t%17,m=c<9?'o':c<13?'f':'a';
  if(m!==fm){fm=m;frm.dataset.m=m;tiles.forEach((o,i)=>o.d=i*.07);hx.d=.25;S3&&S3.stagger();wi=-9;if(m!=='o'){setW(m==='f'?'Hi, I’m Justin':'Now see the work');wp.textContent=''}}
  if(S3)hov=S3.hov;
  const w=m==='o'?(hov>=0?hov:Math.floor(c/1.5)%6):-2;
  if(w!==wi&&w>=0){wi=w;setW(SKL[w][1]);wp.textContent=SKL[w][2]}
  if(S3){S3.frame(dt,t,{m,w,px,py});return}
  const s=Math.min(fW,fH)*.19,rx=fW*.39,ry=fH*.37;
  tiles.concat(hx).forEach((o,i)=>{
    const th=i/8*6.283-1.57+.2,cx=Math.cos(th),cy=Math.sin(th),f=.82+((i*5)%3)*.16;let g;
    if(o===hx)g=m==='o'?{x:0,y:0,r:0,s:.1,o:0}:{x:0,y:0,r:m==='f'?-6:0,s:2.1,o:1};
    else g=m==='o'?{x:cx*rx+px*14*f,y:cy*ry+py*10*f+Math.sin(t*.9+i)*6,r:(i*37%24-12)+Math.sin(t*.7+i)*4,s:f*(i===w?1.3:1),o:w<0||i===w?1:.8}:{x:cx*rx*2.1,y:cy*ry*2.1,r:60-i*14,s:.5,o:0};
    if(!o.tg){o.x=cx*rx*2.1;o.y=cy*ry*2.1;o.s=.5;o.tg=g}
    if(o.d>0)o.d-=dt;else o.tg=g;const T=o.tg;
    ['x','y','r','s','o'].forEach(k=>{const v='v'+k;o[v]+=((T[k]-o[k])*70-o[v]*11)*dt;o[k]+=o[v]*dt});
    o.e.style.transform='translate3d('+o.x+'px,'+o.y+'px,0) rotate('+o.r+'deg) scale('+Math.max(o.s,0)+')';o.e.style.opacity=clamp(o.o,0,1);
  });
}
let skO=[innerWidth/2,40];
document.addEventListener('click',e=>{if(e.target.closest('[data-page]'))skO=[e.clientX,e.clientY]},true);
/* Skills and Projects open inside this page, fully built before the sweep uncovers them */
let pf=null,cur='';
function projectsFrame(){if(!pf){pf=document.createElement('iframe');pf.src='projects.html';pf.title='Projects';pf.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:28;visibility:hidden';document.body.appendChild(pf)}return pf}
if(MOB)addEventListener('load',()=>setTimeout(()=>{if(!document.hidden)projectsFrame()},3500));else addEventListener('load',projectsFrame);
function route(){
  const h=location.hash==='#skills'?'skills':location.hash==='#projects'?'projects':'';if(h===cur)return;cur=h;skOpen=!!h;
  skp.style.setProperty('--ox',skO[0]+'px');skp.style.setProperty('--oy',skO[1]+'px');
  skp.classList.toggle('on',h==='skills');skp.setAttribute('aria-hidden',h!=='skills');
  if(h==='projects'||pf)projectsFrame().style.visibility=h==='projects'?'visible':'hidden';
  if(h)setNav(h);
  if(h==='skills'){skp.scrollTop=0;skSize();fOn=true;for(let n=0;n<90;n++)skFrame(1/30,performance.now()/1000)}   /* tiles start already in place */
}
addEventListener('message',e=>{if(pf&&e.source===pf.contentWindow&&e.data&&typeof e.data.pt==='string'&&window.sweepTo)sweepTo(e.data.pt)});
addEventListener('hashchange',route);
$('#skx').onclick=()=>{history.replaceState(null,'',location.pathname+location.search);route()};

/* ───────── FOOTER CREW: cut-out frame animations, one canvas per character ─────────
   To add a character: append one object to CREW (name, fps, w, h, frames = list of transparent WebP files in assets/frames; optional s = size multiplier).
   The first entry sits at the right edge, the second at the left edge; more spread out between them. */
const CREW=[{"name": "Sneaker selfie", "fps": 9, "w": 664, "h": 496, "frames": ["assets/frames/crew-sneaker-selfie/01.webp", "assets/frames/crew-sneaker-selfie/02.webp", "assets/frames/crew-sneaker-selfie/03.webp", "assets/frames/crew-sneaker-selfie/04.webp", "assets/frames/crew-sneaker-selfie/05.webp", "assets/frames/crew-sneaker-selfie/06.webp", "assets/frames/crew-sneaker-selfie/07.webp", "assets/frames/crew-sneaker-selfie/08.webp", "assets/frames/crew-sneaker-selfie/09.webp", "assets/frames/crew-sneaker-selfie/10.webp", "assets/frames/crew-sneaker-selfie/11.webp", "assets/frames/crew-sneaker-selfie/12.webp", "assets/frames/crew-sneaker-selfie/13.webp", "assets/frames/crew-sneaker-selfie/14.webp", "assets/frames/crew-sneaker-selfie/15.webp", "assets/frames/crew-sneaker-selfie/16.webp"]}, {"name": "Skateboard trick loop", "fps": 8, "w": 556, "h": 780, "frames": ["assets/frames/crew-skateboard-trick-loop/01.webp", "assets/frames/crew-skateboard-trick-loop/02.webp", "assets/frames/crew-skateboard-trick-loop/03.webp", "assets/frames/crew-skateboard-trick-loop/04.webp", "assets/frames/crew-skateboard-trick-loop/05.webp", "assets/frames/crew-skateboard-trick-loop/06.webp", "assets/frames/crew-skateboard-trick-loop/07.webp", "assets/frames/crew-skateboard-trick-loop/08.webp", "assets/frames/crew-skateboard-trick-loop/09.webp", "assets/frames/crew-skateboard-trick-loop/10.webp", "assets/frames/crew-skateboard-trick-loop/11.webp", "assets/frames/crew-skateboard-trick-loop/12.webp", "assets/frames/crew-skateboard-trick-loop/13.webp", "assets/frames/crew-skateboard-trick-loop/14.webp"], "s": 1.4}];
const SHOW_CREW=false; /* true = footer characters back */
const crewEl=$('#crew');crewEl.hidden=!SHOW_CREW;crewEl.style.setProperty('--cs',Math.max(...CREW.map(c=>c.s||1)));
const crewPlayers=(SHOW_CREW?CREW:[]).map(ch=>{
  const cv=document.createElement('canvas');cv.width=ch.w;cv.height=ch.h;cv.className='cm';cv.style.setProperty('--s',ch.s||1);cv.style.aspectRatio=ch.w+'/'+ch.h;cv.setAttribute('aria-hidden','true');
  crewEl.appendChild(cv);
  const p={ch,cv,ctx:cv.getContext('2d'),imgs:[],at:-1};
  Promise.all(ch.frames.map(b=>loadImg(b))).then(a=>{p.imgs=a;p.at=-1});
  return p;
});
function crewFrame(t){
  crewPlayers.forEach(p=>{
    const n=p.imgs.length;if(!n)return;
    const i=RM?0:Math.floor(t*p.ch.fps)%n;if(i===p.at)return;p.at=i;
    p.ctx.clearRect(0,0,p.ch.w,p.ch.h);p.ctx.drawImage(p.imgs[i],0,0);
  });
}

/* ───────── HERO SLIDES: the whole screen wipes to a new colour, the big word swaps ───────── */
const SL=[
 {w:'Design',c:'#2a4089',t:'rgba(160,190,255,.42)',d:'Hi, I’m Justin Muomaife. A front-end developer and UI/UX designer building things that look as good as they work.'},
 {w:'Build',c:'#b4503a',t:'rgba(255,196,166,.5)',d:'Websites and web apps from brief to launch, responsive from phone to wide screen.'},
 {w:'Motion',c:'#12806a',t:'rgba(170,255,226,.4)',d:'Cards that expand, wheels that swipe, pages that glide.'},
 {w:'Create',c:'#6a3fd1',t:'rgba(214,196,255,.46)',d:'I’ve drawn since I was a child, and it shows in the colour and shape.'}];
const hvEl=$('#hv'),hbg=$('#hbg'),hword=$('#hword'),hnum=$('#hnum'),hdesc=$('#hdesc');
let si=0;
function heroSlide(i,first){
  si=i;const s=SL[i];hvEl.dataset.s=i;if(!first&&window.Doodles)Doodles.heroSlide(i);hvEl.style.setProperty('--wd',s.t);
  hword.innerHTML=[...s.w.toUpperCase()].map((c,k)=>'<span style="--i:'+k+'">'+c+'</span>').join('');
  hnum.textContent=String(i+1).padStart(2,'0');hdesc.textContent=s.d;hdesc.classList.remove('sw');void hdesc.offsetWidth;hdesc.classList.add('sw');
  if(first||RM){hbg.style.background=s.c;return}
  const w=document.createElement('i');w.style.setProperty('--c',s.c);hbg.appendChild(w);void w.offsetWidth;w.classList.add('go');
  setTimeout(()=>{hbg.style.background=s.c;w.remove()},1000);
}
if(!RM)setInterval(()=>{if(skOpen||document.hidden||scrollY>innerHeight*.04)return;heroSlide((si+1)%SL.length)},4800);

/* ───────── HERO → NEXT PAGE ─────────
   The hero is pinned while you scroll:
     1. the view tilts down, she rolls forward and leaves on the right
     2. the trail pours out from UNDER her wheels (flat, round turn, S)
     3. the trail swells until it fills the screen: the yellow trail IS the next page (#work is the same yellow)
     4. the next page's content rises into place on that yellow
   Everything follows scroll position, so it plays backwards cleanly. Tune timing in TL (units = screens scrolled). */
const TL={pin:1.02,lift:[0,.28],ride:[.02,.54],pour:[.02,.52],swell:[.14,.6],fade:[.02,.24],road:[.38,.6],flood:[.5,1.0],enter:[1.02,1.45]};
const HOLD=RM?0:TL.enter[1]-TL.pin;   /* screens the Design section stays still while its content arrives */
const trk=$('#trk'),tx=trk.getContext('2d'),hv=$('#hv'),trsh=$('.trsh'),heroEl=$('#home'),sceneEl=$('#scene'),workEl=$('#work');
let TKW=0,TKH=0,TD=1,phase=0,lastSy=-1,sp=-1,rideNow=0,lastE=-1,lastIn=null;
function trkSize(){
  TKW=heroEl.clientWidth;TKH=heroEl.clientHeight;
  TD=Math.max(1,Math.min(devicePixelRatio||1,2,Math.sqrt(9e6/Math.max(1,TKW*TKH))));
  trk.width=Math.max(1,Math.round(TKW*TD));trk.height=Math.max(1,Math.round(TKH*TD));
  trsh.style.height=Math.round(TKH*(RM?1:1+TL.pin))+'px';
  workEl.style.marginTop=RM?'0px':-TKH+'px';
}
/* e: how far the Design content has arrived (0..1). filled: the screen is solid yellow, so #work may paint its own */
function setWork(e,filled){
  if(e!==lastE){lastE=e;workEl.style.setProperty('--e',e.toFixed(3));stage.style.visibility=e>0?'':'hidden'}
  if(filled!==lastIn){lastIn=filled;workEl.classList.toggle('in',filled)}
}
const seg=(p,r)=>clamp((p-r[0])/(r[1]-r[0]),0,1);
const YEL='#fdb52e';
const bez=(a,b,c,d,t)=>{const m=1-t;return m*m*m*a+3*m*m*t*b+3*m*t*t*c+t*t*t*d};
/* The trail is drawn from its two EDGES (the two lines in the sketch), not from a centre line plus width,
   so the turn can never fold or kink. Each edge: flat start, round turn, down, swing outwards.
   Points are [share of the width right of x0, share of the screen height below the road]. */
const EDGE_TOP=[[0,0],[.14,0],[.28,0],[.42,.004], [.62,.012],[.8,.09],[.8,.2], [.8,.31],[.66,.33],[.66,.43], [.66,.53],[.8,.62],[.92,.82]];
const EDGE_LOW=[[0,0],[.06,.026],[.12,.04],[.22,.052], [.4,.075],[.45,.12],[.45,.21], [.45,.31],[.28,.33],[.27,.43], [.26,.55],[.32,.66],[.38,.82]];
function sampleEdge(E,W,H,yc,x0,swell){
  const pts=E.map(([fx,fy],i)=>{
    const wide=E===EDGE_LOW?-1:1,deep=clamp((fy-.3)/.4,0,1);   /* the mouth opens as you keep scrolling */
    return[x0+(W-x0)*fx+wide*deep*swell*W*.07,yc+H*fy];
  });
  const raw=[pts[0]];
  for(let s=0;s+3<pts.length;s+=3){const[a,b,c,d]=pts.slice(s,s+4);for(let i=1;i<=50;i++){const t=i/50;raw.push([bez(a[0],b[0],c[0],d[0],t),bez(a[1],b[1],c[1],d[1],t)])}}
  return raw;
}
/* first `head` share (by length) of a sampled edge */
function upTo(raw,head){
  const len=[0];for(let i=1;i<raw.length;i++)len.push(len[i-1]+Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]));
  const d=len[len.length-1]*head,out=[raw[0]];
  for(let i=1;i<raw.length;i++){
    if(len[i]<=d){out.push(raw[i]);continue}
    const f=(d-len[i-1])/((len[i]-len[i-1])||1);out.push([lerp(raw[i-1][0],raw[i][0],f),lerp(raw[i-1][1],raw[i][1],f)]);break;
  }
  return out;
}
function drawTrail(W,H,yc,x0,head,swell,flood){
  if(head<=.002)return;
  let A=upTo(sampleEdge(EDGE_TOP,W,H,yc,x0,swell),head),B=upTo(sampleEdge(EDGE_LOW,W,H,yc,x0,swell),head);
  if(flood>0){
    /* the two edges travel out to the screen's borders together, so the road widens evenly into the whole page */
    const L=-.12*W,R=1.12*W,T=-.12*H,Bt=1.2*H;
    const go=(P,to)=>P.map((p,i)=>{const u=i/(P.length-1),k=smooth(flood),q=to(u);return[lerp(p[0],q[0],k),lerp(p[1],q[1],k)]});
    A=go(A,u=>{const m=1-u;return[m*m*L+2*m*u*R*1.5+u*u*R,m*m*T+2*m*u*T*2+u*u*Bt]});
    B=go(B,u=>[L,lerp(T,Bt,u)]);
  }
  const g=tx.createLinearGradient(0,yc,0,H);g.addColorStop(0,YEL);g.addColorStop(.6,YEL);g.addColorStop(1,flood>.5?YEL:'rgb(242,'+Math.round(154+54*flood)+',31)');
  tx.fillStyle=g;tx.beginPath();tx.moveTo(A[0][0],A[0][1]);
  for(let i=1;i<A.length;i++)tx.lineTo(A[i][0],A[i][1]);
  /* rounded front while it pours */
  const a=A[A.length-1],a0=A[Math.max(0,A.length-6)],b=B[B.length-1],b0=B[Math.max(0,B.length-6)];
  const gap=Math.hypot(a[0]-b[0],a[1]-b[1])*.45,na=Math.hypot(a[0]-a0[0],a[1]-a0[1])||1,nb=Math.hypot(b[0]-b0[0],b[1]-b0[1])||1;
  tx.bezierCurveTo(a[0]+(a[0]-a0[0])/na*gap,a[1]+(a[1]-a0[1])/na*gap,b[0]+(b[0]-b0[0])/nb*gap,b[1]+(b[1]-b0[1])/nb*gap,b[0],b[1]);
  for(let i=B.length-2;i>=0;i--)tx.lineTo(B[i][0],B[i][1]);
  tx.closePath();tx.fill();
  if(flood>0){tx.strokeStyle=g;tx.lineJoin='round';tx.lineWidth=70*smooth(clamp(flood*3,0,1));tx.stroke()}   /* melts away any sharp nick while it spreads */
}
function trackFrame(dt,sy){
  const W=TKW,H=TKH;if(!W)return;
  if(lastSy<0)lastSy=sy;
  const dsy=sy-lastSy;lastSy=sy;
  const want=RM?0:clamp(sy/H,0,TL.enter[1]);
  sp=sp<0?want:lerp(sp,want,1-Math.pow(.00002,dt));if(Math.abs(sp-want)<.0005)sp=want;   /* a touch of weight, so wheel notches don't jolt */
  const p=sp;
  const lift=smooth(seg(p,TL.lift)),rt=seg(p,TL.ride),ride=rt*rt*(1.6-.6*rt),pour=smooth(seg(p,TL.pour)),swell=smooth(seg(p,TL.swell));
  const out=smooth(seg(p,TL.fade)),gone=smooth(seg(p,TL.road));
  rideNow=ride;
  if(!RM)phase+=dt*1.82*(1+ride*1.4)+Math.abs(dsy)*.012;

  /* road level under her wheels, at rest and after the tilt */
  const bo=W<=760?clamp(H*.12,70,110):clamp(H*.08,40,90);
  const y0=H-bo-15,y1=Math.min(y0,H*(W<=760?.52:.5)),yc=lerp(y0,y1,lift),dyUp=yc-y0;
  const sw=sceneEl.offsetWidth;

  /* she rolls forward and off the screen; a small lean as she kicks off */
  sceneEl.style.translate=(ride*(W/2+sw*.75)).toFixed(1)+'px '+dyUp.toFixed(1)+'px';
  sceneEl.style.rotate=(-5*Math.sin(Math.PI*clamp(rt*1.5,0,1))).toFixed(2)+'deg';
  sceneEl.style.scale=(1-.14*lift).toFixed(3);
  sceneEl.style.visibility=rt>=1?'hidden':'';
  /* the words drift up and fade, she stays sharp */
  hv.style.setProperty('--out',out.toFixed(3));
  hv.classList.toggle('left',out>.5);

  tx.setTransform(TD,0,0,TD,0,0);tx.clearRect(0,0,W,H);
  /* dashed road she rides on */
  if(gone<1){
    tx.save();tx.globalAlpha=1-gone;tx.strokeStyle=YEL;tx.lineWidth=4.4;tx.lineCap='round';
    const join=smooth(clamp(p/.1,0,1)),on=lerp(44,112,join);
    tx.setLineDash(join>=1?[]:[on,110-on+.01]);tx.lineDashOffset=(phase*110)%110;
    tx.beginPath();tx.moveTo(-120,yc+2.2);tx.lineTo(W+120,yc+2.2);tx.stroke();tx.restore();
  }
  const flood=seg(p,TL.flood);
  if(flood>=1){tx.fillStyle=YEL;tx.fillRect(0,0,W,H)}
  else drawTrail(W,H,yc,W<=760?W*.12:W/2-sw*.22,pour,swell,flood);
  setWork(RM?1:smooth(seg(p,TL.enter)),RM||flood>=1);

  if(navId==='home'){const nv=p>.95?'paper':'blue';if(document.body.dataset.nav!==nv)document.body.dataset.nav=nv}
}

/* ───────── NIGHT FALLS: halfway through the cards the page turns back to the dark colour ─────────
   Scroll-driven, so it plays backwards too. Rings of paint burst out from behind the middle card
   (pink, then blue, then the dark), with flying sparks; the cards ripple with the shock.
   NIGHT_AT  = which card it happens on (0 = first)      NIGHT_LEN = how many screens of scrolling it takes */
const NIGHT_AT=2,NIGHT_LEN=1,NIGHT='#101119';
const nc=document.createElement('canvas');nc.className='night-fx';nc.setAttribute('aria-hidden','true');stage.insertBefore(nc,canvas);
const nx=nc.getContext('2d');
let nw=0,nightR=0,nDirty=false,ND=1,NW=0,NH=0;
function nightSize(){NW=stage.clientWidth;NH=stage.clientHeight;ND=Math.min(devicePixelRatio||1,1.5);nc.width=Math.round(NW*ND);nc.height=Math.round(NH*ND);nDirty=true}
const SPARKS=Array.from({length:46},(_,i)=>{const r=k=>{const v=Math.sin((i+1)*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
  return{a:i/46*Math.PI*2+r(1)*.5,sp:.75+r(2)*.7,d:r(3)*.18,s:5+r(4)*13,k:i%4,c:['#ff8fc8','#a9c9f5','#fdb52e','#c6f45d'][(i*7)%4],spin:(r(5)-.5)*9}});
function blob(cx,cy,R,t,ph,wild){
  nx.beginPath();
  for(let i=0;i<=120;i++){
    const a=i/120*Math.PI*2,m=1+wild*(.11*Math.sin(5*a+t*2.2+ph)+.065*Math.sin(9*a-t*3.1+ph*2)+.035*Math.sin(15*a+t*1.3));
    const x=cx+Math.cos(a)*R*m,y=cy+Math.sin(a)*R*m;i?nx.lineTo(x,y):nx.moveTo(x,y);
  }
  nx.closePath();nx.fill();
}
function spark(p,x,y,s,rot){
  nx.save();nx.translate(x,y);nx.rotate(rot);nx.fillStyle=nx.strokeStyle=p.c;nx.lineWidth=Math.max(2,s*.32);nx.lineCap='round';nx.beginPath();
  if(p.k===0){nx.arc(0,0,s*.55,0,7);nx.fill()}
  else if(p.k===1){for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?s*.32:s;i?nx.lineTo(Math.cos(a)*r,Math.sin(a)*r):nx.moveTo(r,0)}nx.closePath();nx.fill()}
  else if(p.k===2){nx.moveTo(-s,0);nx.quadraticCurveTo(-s*.5,-s,0,0);nx.quadraticCurveTo(s*.5,s,s,0);nx.stroke()}
  else{nx.arc(0,0,s*.6,0,7);nx.stroke()}
  nx.restore();
}
function nightFrame(dt,t,sy){
  const into=sy-LY.work-HOLD*H-NIGHT_AT*stepPx;
  let want=clamp(into/(NIGHT_LEN*H*.92),0,1);if(RM)want=want>.5?1:0;
  const was=nw;nw=RM||snap?want:lerp(nw,want,1-Math.pow(.001,dt));if(Math.abs(want-nw)<.002)nw=want;
  const max=Math.hypot(NW,NH)/2*1.06;
  const ring=(a,b)=>{const q=clamp((nw-a)/(b-a),0,1);return{q,R:smooth(q)*max,wild:1-smooth(clamp((q-.65)/.35,0,1))}};
  const ink=ring(.28,.97);
  nightR=ink.R;
  work.classList.toggle('night-low',nightR>NH*.4);
  work.classList.toggle('night',nightR>max*.82);
  work.classList.toggle('done',nw>=1);
  if(nw===was&&(nw<=0||nw>=1)&&!nDirty)return;
  nDirty=false;
  nx.setTransform(ND,0,0,ND,0,0);nx.clearRect(0,0,NW,NH);
  if(nw<=0||nw>=1)return;
  const cx=NW/2,cy=NH/2;
  [[ring(.04,.7),'#ff8fc8',0],[ring(.15,.83),'#2d6be4',2.1],[ink,NIGHT,4.2]].forEach(([r,col,ph])=>{
    if(r.q<=0)return;nx.fillStyle=col;blob(cx,cy,r.R,t,ph+nw*7,r.wild);
  });
  const reach=Math.hypot(NW,NH)*.62;
  SPARKS.forEach(p=>{
    const q=clamp((nw-.06-p.d)/.7,0,1);if(q<=0||q>=1)return;
    const e=1-Math.pow(1-q,2.2),d=cardW*.35+e*reach*p.sp,a=p.a+e*.5;
    nx.globalAlpha=Math.min(1,(1-q)*3);
    spark(p,cx+Math.cos(a)*d,cy+Math.sin(a)*d,p.s*(.5+Math.sin(Math.PI*q)),p.spin*q);
  });
  nx.globalAlpha=1;
}

/* ───────── MAIN LOOP ───────── */
const hero=$('#home'),scene=$('#scene');
let skT=0,last=performance.now(),glOK=false,navTick=0,lastFo=1,cleared=false;
function tick(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;if(snap)snap--;
  SW.step(dt,now);SK.step(dt,now);
  if(skOpen){skFrame(dt,t);requestAnimationFrame(tick);return}
  mx=lerp(mx,tmx,.06);my=lerp(my,tmy,.06);
  const sy=scrollY,vh=innerHeight,wt=LY.work-sy,at=LY.about-sy,ct=LY.contact-sy;
  const fo=clamp((at-vh*.5)/(vh*.42),0,1);if(fo!==lastFo){lastFo=fo;stage.style.opacity=fo}
  if(sy<(TKH||vh)*(TL.enter[1]+.4)){hero.style.setProperty('--mx',mx.toFixed(3));hero.style.setProperty('--my',my.toFixed(3));trackFrame(dt,sy);skT+=dt*(1+rideNow*(1-rideNow)*5);drawSk(skCtx[0],skT)}else{sp=TL.enter[1];setWork(1,true)}
  if(wt<vh&&wt+LY.workH>0&&tex.length||!glOK){
    const into=sy-LY.work-HOLD*H,a=NIGHT_AT*stepPx;   /* the cards wait on one card while the night spreads */
    const p=(into<a?into:Math.max(a,into-NIGHT_LEN*H))/((N-1)*stepPx);target=stagedTarget(p);
    const prev=pos;pos=RM||snap?target:lerp(pos,target,1-Math.pow(.004,dt));
    vel=lerp(vel,(pos-prev)/Math.max(dt,.001),.2);setIdx(curIdx());hint.style.opacity=pos<.2?1:0;
    /* finale progress: scroll past the last card */
    const fin0=sy-LY.work-HOLD*H-NIGHT_LEN*H-(N-1)*stepPx;
    const fp=FINL?clamp(fin0/(FINL*H),0,1):0;
    if(FINL&&window.FIN&&FIN.ok){FSTATE=FIN.frame(fp,t,RM);
      work.classList.toggle('fin',fp>0);work.style.setProperty('--fw',(FSTATE?FSTATE.uiFade:0).toFixed(3));work.classList.toggle('ink',!!(FSTATE&&FSTATE.inkOn))}
    if(glOK){if(!FSTATE||FSTATE.cardA>.004){drawGL(t);cleared=false}else if(!cleared){if(window.MELT)MELT.frame(null);gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);cleared=true}}
  }
  if(ct<vh&&ct+LY.contactH>0){
    crewFrame(t);
  }
  if(glOK)nightFrame(dt,t,sy);
  document.body.classList.toggle('onnight',(nightR>H*.52&&wt<=60&&at>60)||(at<=60&&ct>60));
  document.body.classList.toggle('onyellow',nightR<=H*.52&&at>60&&(wt<=60||sp>.9)&&!(FSTATE&&FSTATE.fp>.02));
  if(now-navTick>80){navTick=now;let id='home';if(ct<=60)id='contact';else if(at<=60)id='about';else if(wt<=60)id='work';if(id!==navId)setNav(id)}
  requestAnimationFrame(tick);
}

/* ───────── BOOT ───────── */
async function boot(){
  heroSlide(0,true);
  if(FILE)await new Promise(r=>{const sc=document.createElement('script');sc.src='js/showcase-inline.js';sc.onload=sc.onerror=r;document.head.appendChild(sc)});
  setNav('home');
  const fontsReady=document.fonts?Promise.race([document.fonts.load('700 22px "Gabarito"'),new Promise(r=>setTimeout(r,2500))]):Promise.resolve();
  const [fr,fl]=await Promise.all([Promise.all(SK64.map(b=>loadImg(b))),Promise.all(SHOW.map(loadMedia)),fontsReady]).then(r=>[r[0],r[1]]);
  frames=fr;fl.forEach((m,i)=>imgs[i]=m);
  scene.classList.add('on');
  refreshBG();buildCards();
  try{glOK=initGL()}catch(err){console.warn(err);glOK=false}
  if(glOK&&window.FIN&&!RM){FIN.init(stage,canvas,document.getElementById('finTxt'))}
  if(glOK&&window.MELT&&window.FIN&&FIN.ok&&!RM)MELT.init(canvas);
  resize();
  if(glOK){try{uploadTextures()}catch(err){console.warn('Card textures blocked. Open the site over http://localhost, not file://',err);glOK=false}}
  if(glOK){
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();glOK=false});
    canvas.addEventListener('webglcontextrestored',()=>{initGL();uploadTextures();glOK=true});
  }else{
    /* fallback: horizontal snap row */
    canvas.style.display='none';const fb=$('#fallback');fb.style.cssText='display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;position:absolute;inset:0;margin:0;padding:120px 20px 120px;list-style:none;align-items:center';
    SHOW.forEach(s=>{const li=document.createElement('li');li.style.cssText='flex:0 0 min(70vw,360px);scroll-snap-align:center';const el=document.createElement(s.type==='video'?'video':'img');el.src=s.src;if(s.type==='video'){el.muted=el.loop=el.playsInline=el.autoplay=true}el.alt=s.word;el.style.cssText='width:100%;display:block;border-radius:28px';li.appendChild(el);fb.appendChild(li)});
    work.style.height=(innerHeight*(1+HOLD))+'px';
  }
  addEventListener('resize',resize);
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{refreshBG();buildCards();if(glOK)uploadTextures()});
  setIdx(0,true);measure();route();if(location.hash.length>1&&location.hash!=='#skills'&&location.hash!=='#projects')jumpTo(location.hash.slice(1));new ResizeObserver(measure).observe(document.body);document.fonts&&document.fonts.ready.then(measure);addEventListener('load',measure);requestAnimationFrame(tick);
}
/* ───────── PHONES: the light boot path ─────────
   No WebGL carousel, no scroll-scrubbed trail, no finale. The hero keeps its colour wipes and the skater; everything below it is built by js/mobile.js
   (swipe carousel, story deck, bottom bar). Here: skater frames, the dashed road, the Skills overlay reel and routing. */
async function bootMob(){
  heroSlide(0,true);setNav('home');
  const fontsReady=document.fonts?Promise.race([document.fonts.load('700 22px "Gabarito"'),new Promise(r=>setTimeout(r,2500))]):Promise.resolve();
  const [fr]=await Promise.all([Promise.all(SK64.map(b=>loadImg(b))),fontsReady]);
  frames=fr;scene.classList.add('on');
  const D=Math.min(devicePixelRatio||1,1.5);let RW=0,RH=0,lastW=0;
  const roadSize=()=>{RW=heroEl.clientWidth;RH=heroEl.clientHeight;if(RW===lastW&&trk.width)return;lastW=RW;trk.width=Math.max(1,Math.round(RW*D));trk.height=Math.max(1,Math.round(RH*D))};
  roadSize();let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(roadSize,150)});
  document.fonts&&document.fonts.ready.then(roadSize);
  route();
  let mLast=performance.now(),mDraw=0,mSkT=0,mPh=0;
  (function mtick(now){
    const dt=Math.min(.05,(now-mLast)/1000);mLast=now;
    SK.step(dt,now);
    if(skOpen){skFrame(dt,now/1000)}
    else if(scrollY<innerHeight*1.05&&now-mDraw>30){            /* hero on screen: skater + road at ~30 fps */
      const step=(now-mDraw)/1000;mDraw=now;mSkT+=step;mPh+=step*1.82;
      drawSk(skCtx[0],mSkT);
      const yc=sceneEl.offsetTop+sceneEl.offsetHeight-15;
      tx.setTransform(D,0,0,D,0,0);tx.clearRect(0,0,RW,RH);
      tx.strokeStyle=YEL;tx.lineWidth=4.4;tx.lineCap='round';tx.setLineDash([44,66.01]);tx.lineDashOffset=RM?0:(mPh*110)%110;
      tx.beginPath();tx.moveTo(-120,yc+2.2);tx.lineTo(RW+120,yc+2.2);tx.stroke();
    }
    requestAnimationFrame(mtick);
  })(performance.now());
  window.__m={go,setNav,heroSlide};
}
if(MOB)bootMob();else boot();
})();
