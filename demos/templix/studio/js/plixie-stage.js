/* ===== Plixie Stage (v63) =====
   The welcome hero becomes a live playground. Plixie is the existing rig (face, blink, gaze, soft body);
   this file adds position, jumps with real anticipation / stretch / squash / landing, and behaviour:
   follows the cursor, chases a butterfly, climbs onto the side pictures, runs with the keyboard,
   runs "backward" into the distance when you scroll over the stage and comes forward again. */
(()=>{
'use strict';
const host=document.getElementById('pfx');
if(!host||!window.Plixie)return;
const Pl=window.Plixie,now=()=>performance.now();
const rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,pick=a=>a[Math.floor(Math.random()*a.length)];
const G=2900;
const LINES={
 intro:'Hi! I’m Plixie. I’m here to help.',
 idle:['Got an idea? I can shape it.','Need a Spark? I’ve got plenty.','Try a template, then make it yours.','Psst… I’m great with palettes.','Ask me anything about design.','Move your mouse. I’ll follow!'],
 follow:['I see you!','Wait for me!','Where are we going?','Race you!'],
 bf:['Ooh, a butterfly!','Look! A butterfly!'],miss:['So close!','Come back!','Almost had it!'],
 land:['It likes me!','We’re friends now.'],bye:['Bye bye!','Fly safe!'],
 card:['Ooh, nice portfolio!','Who made this one?','Great colours here.','Love this layout.'],
 card2:['Let’s see the other one.','Taking notes…','Inspiration, right here.'],
 back:['Wheee, running backward!','Going back, going back!','Catch me if you can!'],
 fwd:['Ta-da, I’m back!','Here I come!','Miss me?'],
 poke:['Hehe, that tickles!','Hey! Careful.','Again, again!','Okay, I’m dizzy now.'],
 key:['Look at me go!','Ready, set, jump!','Nice moves, right?'],
 wake:['Oh! You’re back.','I wasn’t sleeping. Promise.']
};
let R=null;

function start(home){
 const offs=[],on=(t,ev,fn,o)=>{t.addEventListener(ev,fn,o);offs.push(()=>t.removeEventListener(ev,fn,o))};
 const layer=document.createElement('div');layer.className='plx-stage';
 layer.innerHTML='<div class="plx-bfs"></div><div class="plx-pl"><div class="plx-svg"></div></div><div class="plx-say" role="status" aria-live="polite"></div>';
 host.appendChild(layer);
 const wr=layer.querySelector('.plx-pl'),svgEl=layer.querySelector('.plx-svg'),bub=layer.querySelector('.plx-say'),bfs=layer.querySelector('.plx-bfs');
 const SZ=host.clientWidth<700?104:136,AX=SZ/2,AY=SZ*1062/1180,cpp=1180/SZ;
 layer.style.setProperty('--plx',SZ+'px');wr.style.transformOrigin=AX+'px '+AY+'px';wr.style.opacity=0;
 const rig=Pl.mount(svgEl,{mood:'open',room:'jump',follow:true,wander:false,idle:true,interactive:false}),bo=rig.body;
 Object.defineProperty(rig,'vis',{get(){return true},set(){}});/* she starts above the panel; never let the offscreen check pause her */
 const S={x:0,y:0,z:0,zT:0,h:0,tilt:0,J:null,card:null,cx:-1,cy:-1,cT:-1e9,inT:now(),keyT:-1e9,wheelT:-1e9,dsT:0,dsDir:null,taps:0,tapT:0,jump:false,wait:0,last:now(),mt:-1e9,W:0,L:null,floor:200,dep:50,keys:{l:0,r:0,u:0,d:0}};
 let gen=null,lastG=null,pressed=0,dead=0;

 /* ---- body: the rig's own soft-body springs do squash / lean / face lag; we own position + air height ---- */
 const out0=Pl.Body.prototype.out;
 bo.out=function(){const o=out0.call(this);o.by=-S.h*cpp;o.bx=0;o.rot+=S.tilt;return o};

 /* ---- stage measure ---- */
 function measure(){const L=layer.getBoundingClientRect(),H=home.getBoundingClientRect();if(!L.width)return;S.L=L;S.W=L.width;S.floor=cl(H.bottom-L.top-8,150,L.height-40);S.dep=Math.min(64,S.floor*.24)}
 function cardRect(el){if(!el||!S.L)return null;const r=el.getBoundingClientRect();if(!r.width)return null;const c=r.left-S.L.left;return{y:r.top-S.L.top+r.height*.05+8,x0:c+r.width*.2,x1:c+r.width*.8,cx:c+r.width/2}}
 function surf(){if(S.card){const r=cardRect(S.card);if(r)return r}S.card=null;return{y:S.floor,x0:56,x1:S.W-56}}
 const inZone=()=>S.cx>0&&S.cx<S.W&&S.cy<=S.floor+30;

 /* ---- jumps: crouch (anticipation) > launch stretch > ballistic arc > landing squash + dust > settle ---- */
 function jump(o){const H=o.H==null?30:o.H,dist=Math.abs((o.x==null?S.x:o.x)-S.x),y1=o.y==null?S.y:o.y;
  const T=o.T||Math.max(.2,2*Math.sqrt(2*Math.max(H,10)/G),dist/1100+.16);
  S.J={x0:S.x,y0:S.y,z0:S.z,x1:o.x==null?S.x:o.x,y1,z1:o.z==null?S.z:o.z,H,T,tc:o.tc==null?(H>60?.16:H>25?.1:.04):o.tc,t:0,ph:o.tc===0?1:0,tilt:o.tilt||0,card:o.card||null,fall:!!o.fall,rec:H<30?.03:.1}}
 function stepJ(dt){const J=S.J;
  if(J.ph==0){J.t+=dt;bo.hold=-(.07+Math.min(.15,J.H*.0004));
   if(J.t>=J.tc){bo.hold=0;J.ph=1;J.t=0;const vx=(J.x1-J.x0)/J.T;bo.vs+=1.2*Math.min(1,.5+J.H/260);bo.vk+=vx*.3;bo.vfx+=-vx*.5;bo.vfy+=-J.H*.6;if(J.H>50)rig.puff(J.H*5)}}
  else if(J.ph==1){J.t+=dt;const u=Math.min(1,J.t/J.T);
   if(J.card){const r=cardRect(J.card);if(r)J.y1=r.y}
   S.x=lerp(J.x0,J.x1,u);S.y=lerp(J.y0,J.y1,J.fall?u*u:u);S.z=lerp(J.z0,J.z1,u);S.h=4*J.H*u*(1-u);
   bo.sBias=.13*Math.abs(1-2*u)-.02;S.tilt=J.tilt*Math.sin(u*Math.PI*2)*Math.sin(u*Math.PI);bo.rBias=cl((J.x1-J.x0)/J.T*.011,-8,8);
   if(u>=1){S.x=J.x1;S.y=J.y1;S.z=J.z1;S.h=0;S.tilt=0;bo.sBias=0;S.card=J.card;
    const imp=J.fall?2*(J.y1-J.y0)/J.T:4*J.H/J.T;
    bo.vs-=7*Math.min(1.1,imp/1300)*.9+.35;bo.vfy+=imp*.12;if(imp>420)rig.puff(imp*.8);
    if(J.card)J.card.animate([{scale:1},{scale:.962},{scale:1.02},{scale:1}],{duration:560,easing:'ease-out'});
    J.ph=2;J.t=0}}
  else{J.t+=dt;if(J.t>=J.rec){S.J=null}}}
 function* wj(){while(S.J)yield 0}
 function* runTo(x,o){o=o||{};let n=0;while(n++<(o.max||12)){const s=surf(),tx=cl(x,s.x0,s.x1),d=tx-S.x;if(Math.abs(d)<(o.tol||24))break;
   jump({x:S.x+cl(d,-78,78),H:o.H||15,T:o.T||.22,tc:.02});yield* wj()}}

 /* ---- speech: dots first, then typed, like an assistant thinking ---- */
 let sayK=0;
 function say(t,hold){const k=++sayK;bub.className='plx-say on dots';bub.innerHTML='<u></u><u></u><u></u>';
  setTimeout(()=>{if(k!=sayK||dead)return;bub.className='plx-say on';bub.innerHTML='<b class="gh"></b><b class="ty"></b>';
   bub.firstChild.textContent=t;const ty=bub.lastChild;let i=0;
   const tk=()=>{if(k!=sayK||dead)return;ty.textContent=t.slice(0,++i);if(i<t.length)setTimeout(tk,24);else setTimeout(()=>{if(k==sayK)bub.className='plx-say'},hold||1500+t.length*45)};tk()},420)}

 /* ---- butterfly ---- */
 let bf=null;
 function spawnBf(){if(bf)return bf;const el=document.createElement('i');el.className='plx-bf';
  el.innerHTML='<svg viewBox="-14 -12 28 24" overflow="visible"><g class="wl"><path d="M0 0C-4-9-13-11-13-4-13 2-6 3 0 0Z" fill="#FF704D"/><path d="M0 0C-3 6-10 10-9 5-9 2-5 0 0 0Z" fill="#FFB9D0"/></g><g class="wr"><path d="M0 0C-4-9-13-11-13-4-13 2-6 3 0 0Z" fill="#FF704D"/><path d="M0 0C-3 6-10 10-9 5-9 2-5 0 0 0Z" fill="#FFB9D0"/></g><path d="M0-3L0 5" stroke="#1A0A2E" stroke-width="1.8" stroke-linecap="round"/></svg>';
  bfs.appendChild(el);const side=Math.random()<.5?-1:1;
  bf={el,wl:el.querySelector('.wl'),wr:el.querySelector('.wr'),x:side<0?-30:S.W+30,y:S.floor-200,vx:0,vy:0,tx:S.W/2,ty:S.floor-150,tw:0,t:0,mode:'fly',life:0,panic:0};return bf}
 function stepBf(dt){const b=bf;if(!b)return;b.t+=dt;b.life+=dt;b.panic=Math.max(0,b.panic-dt);
  if(b.mode=='fly'&&b.life>16)b.mode='leave';
  let tx,ty,sp=150;
  if(b.mode=='head'){tx=S.x+6;ty=S.y-S.z*S.dep-S.h*lerp(1,.6,S.z)-SZ*.68*lerp(1,.6,S.z)-4;sp=0}
  else if(b.mode=='leave'){tx=S.W+80;ty=-60;sp=170}
  else{b.tw-=dt;if(b.tw<=0){b.tw=rnd(1.2,2.4);b.tx=rnd(90,S.W-90);b.ty=rnd(Math.max(40,S.floor-250),S.floor-70)}tx=b.tx;ty=b.ty;sp=b.panic>0?320:150}
  if(b.mode=='head'){b.x+=(tx-b.x)*Math.min(1,dt*7);b.y+=(ty-b.y)*Math.min(1,dt*7);b.vx*=.8}
  else{const dx=tx-b.x,dy=ty-b.y,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/120),wx=dx/d*sp*k,wy=dy/d*sp*k;
   b.vx+=(wx-b.vx)*Math.min(1,dt*3.2);b.vy+=(wy-b.vy)*Math.min(1,dt*3.2);b.x+=b.vx*dt;b.y+=b.vy*dt+Math.cos(b.t*7)*22*dt}
  const bob=b.mode=='head'?Math.sin(b.t*5)*1.5:Math.sin(b.t*9)*6,f=Math.abs(Math.cos(b.t*(b.mode=='head'?4:19)))*.85+.15;
  b.wl.setAttribute('transform','scale('+f.toFixed(2)+' 1)');b.wr.setAttribute('transform','scale('+(-f).toFixed(2)+' 1)');
  b.el.style.transform='translate('+(b.x-13).toFixed(1)+'px,'+(b.y+bob-11).toFixed(1)+'px) rotate('+cl(b.vx*.12,-26,26).toFixed(1)+'deg)';
  if(b.mode=='leave'&&(b.y<-30||b.x>S.W+40)){b.el.remove();bf=null}}

 /* ---- choreography (generators: every yield is a wait in ms, jumps resume when she lands) ---- */
 function* intro(){wr.style.opacity=1;S.x=S.W/2;S.y=-170;jump({x:S.W/2,y:S.floor,H:0,T:.62,tc:0,fall:true});yield* wj();
  rig.express('laughing',1300);say(LINES.intro,3400);yield 700;
  jump({H:46,T:.38,tilt:-10,tc:.07});yield* wj();jump({H:46,T:.38,tilt:10,tc:.07});yield* wj();yield 1800}
 function* idle(){const r=Math.random();
  if(r<.28){for(let i=0;i<3;i++){rig.gaze={x:rnd(-28,28),y:rnd(-14,8),until:now()+1100};yield rnd(900,1500)}}
  else if(r<.52){say(pick(LINES.idle));rig.express(pick(['wink','proud','content','happy']),1800);yield 2600}
  else if(r<.78){const s=surf();yield* runTo(rnd(s.x0+40,s.x1-40),{max:7});rig.express('content',900);yield 500}
  else{rig.express(pick(['laughing','silly','laugh']),1900);const d=Math.random()<.5?-1:1;
   for(let i=0;i<4;i++){const s=surf();jump({x:cl(S.x+d*(i%2?-34:34),s.x0,s.x1),H:44,T:.38,tilt:(i%2?-1:1)*12,tc:.06});yield* wj()}yield 300}}
 function* follow(){if(Math.random()<.6)say(pick(LINES.follow),1200);rig.express('happy',1400);let cool=0;
  while(now()-S.cT<2600&&inZone()){
   const dx=S.cx-S.x,high=S.y-S.z*S.dep-S.cy;
   if(!S.card&&cool<now()&&Math.abs(dx)<170&&high>150&&Math.random()<.5){cool=now()+3500;
    jump({x:S.cx,H:cl(high*.8,90,Math.max(90,S.floor-150)),T:.6,tilt:rnd(-14,14),tc:.14});yield* wj();rig.express('wow',900);yield 500;continue}
   const s=surf(),tx=cl(S.cx+(S.x<S.cx?-1:1)*125,s.x0,s.x1);
   if(Math.abs(tx-S.x)>30)yield* runTo(tx,{max:2,tol:30});else{rig.blink();yield 160}}}
 function* chase(){const b=spawnBf();rig.follow=false;say(pick(LINES.bf),1300);rig.express('wow',1100);yield 700;let miss=0;
  while(bf===b&&b.mode=='fly'){
   const hy=S.y-S.z*S.dep,above=hy-b.y,dx=b.x-S.x;
   rig.gaze={x:cl(dx/6,-28,28),y:cl(-above/8,-18,10),until:now()+200};
   if(Math.abs(dx)>100)yield* runTo(b.x-Math.sign(dx)*40,{max:2,tol:40});
   else if(above>30&&above<230){
    jump({x:b.x+b.vx*.3,H:cl(above*.95,70,Math.max(70,S.floor-140)),T:.6,tilt:rnd(-16,16),tc:.15});b.panic=1.1;yield* wj();
    if(miss>=2){b.mode='head';break}miss++;
    rig.express(pick(['oops','laughing','silly']),1000);say(pick(LINES.miss),1000);yield 900}
   else yield 250}
  if(bf===b&&b.mode=='head'){rig.express('love',2600);say(pick(LINES.land),2200);yield 2900;b.mode='leave';say(pick(LINES.bye),1000);yield 900}
  rig.follow=true}
 function* cards(){const els=[...host.querySelectorAll('.dxdec img.d1,.dxdec img.d3')].filter(e=>cardRect(e));if(!els.length)return;
  const el=pick(els);let r=cardRect(el);say(pick(LINES.card),1600);
  yield* runTo(r.cx+(S.x<r.cx?-150:150),{max:9,tol:30});r=cardRect(el);if(!r)return;
  rig.gaze={x:cl((r.cx-S.x)/8,-28,28),y:-12,until:now()+700};yield 500;
  jump({x:r.cx+rnd(-30,30),y:r.y,H:70+Math.max(0,S.y-r.y)*.25,T:.66,tilt:rnd(-12,12),tc:.18,card:el,z:0});yield* wj();
  rig.express('proud',1700);yield 1200;
  const other=els.find(e=>e!==el);
  if(other&&Math.random()<.6){say(pick(LINES.card2),1400);yield 1100;const o=cardRect(other);
   if(o){jump({x:o.cx+rnd(-20,20),y:o.y,H:150,T:.9,tilt:18,tc:.2,card:other,z:0});yield* wj();rig.express('wink',1500);yield 1700}}
  const s=surf();yield* runTo(rnd(s.x0,s.x1),{max:2,tol:20});
  jump({x:S.x+(S.x<S.W/2?150:-150),y:S.floor,H:50,T:.7,tilt:rnd(-10,10),tc:.12,card:null});yield* wj();rig.express('happy',1000);yield 400}
 function* sleep(){rig.setMood('sleepy');yield 2200;rig.setMood('asleep');bo.sBias=.05;say('Zzz…',2600);
  while(now()-S.inT>1200)yield 300;
  bo.sBias=0;rig.setMood('open');rig.express('startled',1000);jump({H:58,T:.42,tilt:8});yield* wj();say(pick(LINES.wake),1500);yield 1300}
 function drop(){gen=null;rig.follow=true;if(bo.sBias&&!S.J)bo.sBias=0;if(rig.mood!='open')rig.setMood('open');if(bf&&bf.mode=='head')bf.mode='leave'}
 function pickGen(){const n=now(),act=n-S.cT<2200&&inZone(),hasC=!!host.querySelector('.dxdec img.d1,.dxdec img.d3');
  if(n-S.inT>38000&&lastG!==sleep)return lastG=sleep,sleep();
  const w=[[follow,act?6:0],[chase,bf?0:2],[cards,hasC?2:0],[idle,3]].filter(a=>a[1]&&a[0]!==lastG);
  let t=w.reduce((s,a)=>s+a[1],0)*Math.random(),f=idle;for(const a of w){t-=a[1];if(t<=0){f=a[0];break}}
  lastG=f;return f()}

 /* ---- direct control ---- */
 function keyStep(){const k=S.keys,dir=k.r-k.l,s=surf();
  if(S.jump){S.jump=false;jump({x:cl(S.x+dir*95,s.x0,s.x1),H:cl(S.floor-170,70,150),T:.62,tilt:dir*12||rnd(-10,10),tc:.12});rig.express(pick(['laughing','proud','wow']),900);if(Math.random()<.4)say(pick(LINES.key),1100);return}
  if(dir||k.u||k.d)jump({x:cl(S.x+dir*64,s.x0,s.x1),H:16,T:.21,tc:.015,z:S.card?0:cl(S.z+(k.u-k.d)*.2,0,1)})}
 function depthStep(n){const dz=cl(S.zT-S.z,-.22,.22),back=dz>0;
  if(n-S.dsT>1500||S.dsDir!==back){S.dsT=n;S.dsDir=back;rig.express(back?'startled':'laughing',900);if(Math.random()<.75)say(pick(back?LINES.back:LINES.fwd),1100)}
  jump({H:16,T:.2,tc:.015,z:S.z+dz,tilt:back?-7:7})}
 function control(n,dt){const k=S.keys;
  if(k.l||k.r||k.u||k.d||S.jump){S.keyT=n;S.inT=n;drop();S.wait=0;keyStep();return}
  if(n-S.keyT<1600)return;
  if(!S.card&&n-S.wheelT>6000&&S.zT>0)S.zT=0;
  if(!S.card&&Math.abs(S.zT-S.z)>.04&&(n-S.wheelT<900||S.zT===0)){drop();S.wait=0;depthStep(n);return}
  if(S.wait>0){S.wait-=dt*1000;return}
  if(!gen)gen=intro0?(intro0=0,intro()):pickGen();
  const r=gen.next();if(r.done){gen=null;S.wait=rnd(400,1300)}else S.wait=r.value|0}
 let intro0=1;

 function update(n){if(dead)return;const dt=Math.min(.05,Math.max(.001,(n-S.last)/1000));S.last=n;
  if(n-S.mt>600){measure();S.mt=n}if(!S.W)return;
  if(S.card&&!S.J&&!cardRect(S.card)){S.card=null;drop();jump({x:S.x,y:S.floor,H:30,T:.5,tc:0})}
  if(S.J)stepJ(dt);
  else{const s=surf();S.y=S.card?S.y+(s.y-S.y)*Math.min(1,dt*14):s.y;S.x=cl(S.x,s.x0,s.x1);
   if(!pressed)bo.rBias+=(0-bo.rBias)*Math.min(1,dt*8);control(n,dt)}
  stepBf(dt);draw()}
 function draw(){const sc=lerp(1,.6,S.z),yy=S.y-S.z*S.dep;
  wr.style.transform='translate('+(S.x-AX).toFixed(1)+'px,'+(yy-AY).toFixed(1)+'px) scale('+sc.toFixed(3)+')';
  const w=bub.offsetWidth,bx=cl(S.x,w/2+8,S.W-w/2-8),by=yy-(S.h+SZ*.68)*sc-4;
  bub.style.setProperty('--tx',(S.x-bx).toFixed(1)+'px');bub.style.transform='translate('+bx.toFixed(1)+'px,'+by.toFixed(1)+'px) translate(-50%,calc(-100% - 10px))'}

 /* ---- input ---- */
 const KM={arrowleft:'l',a:'l',arrowright:'r',d:'r',arrowup:'u',w:'u',arrowdown:'d',s:'d'};
 const typing=e=>{const t=e.target;return t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(t.tagName))};
 on(document,'keydown',e=>{if(!host.classList.contains('on')||typing(e)||e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase();
  if(k===' '){e.preventDefault();if(!e.repeat)S.jump=true;return}
  const m=KM[k];if(m){e.preventDefault();S.keys[m]=1}});
 on(document,'keyup',e=>{const m=KM[e.key.toLowerCase()];if(m)S.keys[m]=0});
 on(window,'blur',()=>{S.keys={l:0,r:0,u:0,d:0}});
 on(window,'resize',()=>{S.mt=-1e9});
 on(host,'pointermove',e=>{if(!S.L)return;S.cx=e.clientX-S.L.left;S.cy=e.clientY-S.L.top;S.cT=S.inT=now()});
 on(host,'pointerdown',()=>{S.inT=now()});
 on(host,'wheel',e=>{if(!S.L||S.card)return;const x=e.clientX-S.L.left,y=e.clientY-S.L.top;if(x<0||x>S.W||y>S.floor+40)return;
  e.preventDefault();S.inT=S.wheelT=now();S.zT=cl(S.zT+e.deltaY*.0016,0,1)},{passive:false});
 const pos=e=>{const r=svgEl.getBoundingClientRect();return{nx:cl(((e.clientX-r.left)/(r.width||1)-.5)*2.2,-1,1),ny:cl(((e.clientY-r.top)/(r.height||1)-.55)*2.2,-1,1)}};
 let pq={nx:0,ny:0};
 on(svgEl,'pointerdown',e=>{e.preventDefault();pressed=1;pq=pos(e);bo.press(pq.nx,.2);rig.blink();S.inT=now()});
 const up=()=>{if(!pressed)return;pressed=0;bo.release();const n=now();S.taps=(n-S.tapT<2600)?S.taps+1:1;S.tapT=n;const i=Math.min(3,S.taps-1);
  bo.poke(pq.nx,pq.ny,.9+Math.min(.6,S.taps*.12));rig.blink();rig.express(pick(Pl.REACT[i]),[780,1000,1100,1500][i]);say(LINES.poke[i],1100);
  drop();S.wait=1800;if(S.taps>=2&&!S.J)jump({H:34+S.taps*10,T:.4,tilt:rnd(-10,10),tc:.08})};
 on(document,'pointerup',up);on(svgEl,'pointercancel',()=>{pressed=0;bo.release()});

 /* ---- go ---- */
 measure();
 if(rig.reduced){S.x=S.W/2;S.y=S.floor;wr.style.opacity=1;draw();bub.className='plx-say on';bub.innerHTML='<b class="gh"></b>';bub.firstChild.textContent=LINES.intro;bub.firstChild.style.visibility='visible';draw()}
 else{S.x=S.W/2;S.y=-170;S.wait=350;rig.tick=function(n){try{update(n)}catch(err){console.error('[plixie-stage]',err)}Pl.Rig.prototype.tick.call(rig,n)}}
 return{home,layer,stop(){dead=1;sayK++;offs.forEach(f=>f());rig.destroy();layer.remove()}}}

function sync(){
 const home=host.querySelector('.pf-s[data-step="welcome"] .plx-home'),ok=!!home&&host.classList.contains('on');
 if(R&&(!ok||R.home!==home||!R.layer.isConnected)){R.stop();R=null}
 if(!R&&ok)R=start(home)}
new MutationObserver(sync).observe(host,{childList:true,attributes:true,attributeFilter:['class']});
sync();
})();
