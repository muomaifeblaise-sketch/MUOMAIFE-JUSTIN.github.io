
(function(){
if(typeof S==='undefined'||typeof go!=='function')return;
const ico=d=>`<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const BELL='M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 21h4';
const NAV=[['home','Home',ic('home')],['explore','Explore',ic('search')],['create','Create',ic('plus')],['comm','Community',ic('users')],['profile','Profile',ic('user')]];
const MY=[['library','Library',ic('bm')],['playmates','Playmates',ic('heart')],['notif','Notifications',ico(BELL)],['acct','Settings',ico('M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M8 15v4')]];
const SOLO=['studio','dstudio','ai','slook','simg','sbrief','sstyle','sskip','sresults','smore','sdetail','sedit','sexport','sdone'],AUTH=['splash','onb','sign'];
const RAILP=['profile','notif','playmates','plan','privacy','theme','editp','mystudio'];
const ACT={detail:'explore',search:'explore',qres:'explore',stackview:'library',mystudio:'profile',editp:'profile',tplhub:'create',tpllist:'create',tplnew:'create',tpldet:'create'};
const TIPS={home:'Save a Spark, then remix it.',explore:'Save three Sparks you like.',create:'Start blank or remix a Spark.',comm:'Ask for Insights on one thing.'};
const INTRO={explore:'Browse by craft, mood or creator.',comm:'Share work and get Insights.'};
const TAGS=['posterdesign','brandkit','remixed','typography','nightmarket','stickerpack','albumcover','flyerflash','logodesign','uikit','illustration','colorpalette','bold','minimal','retro'];
const PR=['Design a poster for a night market.','Remix a Spark using only two colors.','Make a sticker set for your favorite snack.','Redesign an album cover for a song you love.','Create a brand kit for a tiny bakery.','Turn a quote into a bold typographic poster.','Make a flyer for a street food festival.'];
const day=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);
const btn=x=>`<button class="dxn" data-go="${x[0]}" aria-label="${x[1]}">${x[2]}<span>${x[1]}</span></button>`;
const ind=document.createElement('i');ind.className='dxind';
const nav=document.createElement('nav');nav.id='dxnav';nav.setAttribute('aria-label','Main');
nav.innerHTML=`<button class="dxlogo" data-dxplx aria-label="Templix. Tap to chat with Plixie" title="Chat with Plixie"><img class="c" data-px="logo" src="${PXI('logo')}" alt=""><img class="w" src="${WM}" alt="Templix"><i class="dxon"></i></button>`+NAV.map(btn).join('')+'<div class="dxg">Yours</div>'+MY.map(btn).join('')+`<div class="dxsh"><kbd>1</kbd>–<kbd>5</kbd> jump between tabs<br><kbd>/</kbd> search Sparks</div>`;
nav.prepend(ind);
const top=document.createElement('header');top.id='dxtop';
top.innerHTML=`<button class="field" data-go="search" aria-label="Search">${ic('search')}<span>Search Sparks, creators and styles</span><kbd>/</kbd></button><span style="flex:1"></span><button class="btn" data-go="create">${ic('plus')}<span>Start a Play</span></button><button class="ib" data-go="notif" aria-label="Notifications">${ico(BELL).replace('class="i"','class="i" style="width:20px;height:20px"')}</button><button class="ib" data-go="profile" aria-label="Profile">${ic('user')}</button>`;
const rl=document.createElement('aside');rl.id='dxrail';rl.className='dxr';rl.setAttribute('aria-label','Highlights');
const bk=document.createElement('div');bk.id='dxbk';bk.setAttribute('aria-hidden','true');
bk.innerHTML=`<div class="l"><h2>Make it mean something.</h2><ul><li><b>Explore Sparks</b>Discover templates and creators you will love.</li><li><b>Remix with credit</b>Start from a template. Credit stays with the original.</li><li><b>Share your Plays</b>Publish your work and get Insights from Playmates.</li></ul></div><div class="r"><img src="${IM.a}" alt=""><img src="${IM.b}" alt=""><img src="${IM.d}" alt=""></div>`;
$('#app').append(nav,top,rl,bk);
const mb=document.createElement('button');mb.className='dxmin';mb.type='button';mb.setAttribute('aria-label','Minimise sidebar');mb.innerHTML=ic('back');$('#app').append(mb);
const setMin=(v,save)=>{document.body.classList.toggle('dx-min',v);mb.setAttribute('aria-label',v?'Expand sidebar':'Minimise sidebar');mb.setAttribute('aria-expanded',String(!v));$$('.dxn',nav).forEach(x=>{if(v)x.title=x.getAttribute('aria-label')||'';else x.removeAttribute('title')});if(save){try{localStorage.setItem('dxmin',v?'1':'0')}catch(e){}}};
let m0=false;try{m0=localStorage.getItem('dxmin')=='1'}catch(e){}
setMin(m0,false);
mb.addEventListener('click',e=>{e.stopPropagation();setMin(!document.body.classList.contains('dx-min'),true)});
document.addEventListener('keydown',e=>{const t=e.target;if(e.metaKey||e.ctrlKey||e.altKey||innerWidth<501||SOLO.includes(S.name)||AUTH.includes(S.name)||/INPUT|TEXTAREA|SELECT/.test(t.tagName)||t.isContentEditable)return;if(e.key=='/'){e.preventDefault();go('search')}else if(/^[1-5]$/.test(e.key))go(NAV[+e.key-1][0])});
document.addEventListener('click',e=>{if(e.target.closest('[data-dxplx]'))plx()});
const sv=()=>S.saved?S.saved.size:0,lk=()=>S.liked?S.liked.size:0,pc=()=>S.pm?S.pm.length:0;
const cr=c=>`<button class="dxrow" data-pview="${c}"><span class="av" style="width:44px;height:44px;background:${crcol(c)};flex:none"><b style="color:#0b0b0b">${c[0]}</b></span><span><b>${c}</b><small>${CR(c).role}</small></span><span class="go">View</span></button>`;
const trow=t=>`<button class="dxrow" data-open="${t.id}"><img src="${IM[t.im]||''}" alt=""><span><b>${t.t}</b><small>by ${t.by}</small></span></button>`;
const sec=(h,x)=>`<div><h3>${h}</h3>${x}</div>`;
const stats=()=>`<div class="dxst"><div><b data-cu="${sv()}">${sv()}</b><small>Saved</small></div><div><b data-cu="${lk()}">${lk()}</b><small>Liked</small></div><div><b data-cu="${pc()}">${pc()}</b><small>Playmates</small></div></div>`;
function rail(){try{const n=S.name,tip=TIPS[n]||'Change one thing and see.';
const pl=`<div class="dxc pl2"><img data-px="ai" src="${PXI('ai')}" alt=""><p>${tip}</p><button class="btn" data-dxplx>Ask Plixie</button></div>`;
const wk=sec('Your week',stats()),tr=sec('Trending Sparks',T.slice(0,4).map(trow).join('')),cs=sec('Creators to follow',Object.keys(CREATORS).slice(0,4).map(cr).join(''));
const pm=(S.pm&&S.pm.length)?sec('Playmates',S.pm.slice(0,4).map(cr).join('')):'';
const ps=sec('Profile strength',`<div class="dxch">${[['Add a photo and bio','editp',0],['Start your first Play','create',lk()>0],['Find Playmates','playmates',pc()>0],['Save a Spark','explore',sv()>0]].map(x=>`<button data-go="${x[1]}" class="${x[2]?'d':''}"><i></i>${x[0]}</button>`).join('')}</div>`);
rl.innerHTML=({profile:[ps,wk,pl,tr],playmates:[pm,pl,cs],notif:[pl,tr,cs],acct:[pl,tr,cs]}[n]||[pl,tr,cs]).join('')}catch(e){console.error(e)}}
const rcnt=()=>`<div class="dxrc">${[['Poster draft',0,'Edited 2h ago'],['Brand Kit',2,'Edited yesterday'],['Social post',1,'Edited 2 days ago'],['Illustration set',3,'Edited last week'],['Moodboard',4,'Edited last week']].map(r=>`<button data-go="studio"><img src="${IM[(T[r[1]]||T[0]).im]}" alt=""><b>${r[0]}</b><small>${r[2]}</small></button>`).join('')}</div>`;
const mq=(k)=>{const a=TAGS.map(t=>`<button data-qa="pop" data-a="${t}">#${t}</button>`).join('');return `<div class="dxmq"><div>${a}${a}</div></div>`};
function cu(root){$$('[data-cu]',root).forEach(e=>{const n=+e.dataset.cu,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/800);e.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})}
const W=(c,h,d)=>{const e=document.createElement('div');e.className='dxw '+c;e.style.setProperty('--d',d+'s');e.innerHTML=h;return e};
let dxcsN=0;
function dxCarousel(){
const n=T.length,uid='dxcsb'+(++dxcsN);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,DUR=2600;
const root=document.createElement('div');root.className='dxsp dxcs';root.tabIndex=0;root.setAttribute('role','region');root.setAttribute('aria-roledescription','carousel');root.setAttribute('aria-label','Sparks to explore');
root.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="${uid}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0 0"/></filter></svg><div class="dxcs-amb" aria-hidden="true">${T.map(t=>`<div>${art(t)}</div>`).join('')}</div><div class="dxcs-stage"><div class="dxcs-track">${T.map((t,i)=>`<div class="dxcs-s" data-open="${t.id}" data-i="${i}" role="group" aria-label="${t.t}, ${i+1} of ${n}"><div class="dxcs-c">${art(t)}</div></div>`).join('')}</div></div><div class="dxcs-ttl"><b></b><span></span></div><div class="dxcs-ctl"><div class="dxcs-pill"><button class="dxcs-b p" aria-label="Previous Spark">${ic('back')}</button><div class="dxcs-dots">${T.map((t,i)=>`<button data-d="${i}" aria-label="Show ${t.t}"><i></i></button>`).join('')}</div><button class="dxcs-b n" aria-label="Next Spark">${ic('back')}</button></div></div>`;
const stage=$('.dxcs-stage',root),track=$('.dxcs-track',root),sl=$$('.dxcs-s',root),amb=$$('.dxcs-amb>div',root),dots=$$('.dxcs-dots button',root),fe=$('feGaussianBlur',root),cap=$('.dxcs-ttl',root),capB=$('b',cap),capS=$('span',cap);
$$('img',root).forEach(im=>im.draggable=false);
let pos=0,vel=0,tgt=0,tw=null,bs=0,step=150,prog=0,drag=null,hov=false,foc=false,vis=true,cur=-1,lastB=-1,supUntil=0,last=performance.now();
const mod=i=>((i%n)+n)%n;
function size(){const W=stage.clientWidth||760,cw=Math.round(Math.min(200,Math.max(140,W*.23)));root.style.setProperty('--cw',cw+'px');root.style.setProperty('--ch',Math.round(cw*1.14)+'px');step=cw*.8}
function render(){
const idx=mod(Math.round(pos)),sx=reduce?1:1+Math.min(.07,Math.abs(vel)*step*.00009);
if(idx!==cur){cur=idx;sl.forEach((x,i)=>x.classList.toggle('on',i==idx));dots.forEach((x,i)=>{x.classList.toggle('on',i==idx);x.style.removeProperty('--p')});capB.textContent=T[idx].t;capS.textContent='by '+T[idx].by;cap.classList.remove('fx');void cap.offsetWidth;cap.classList.add('fx')}
dots[cur].style.setProperty('--p',prog.toFixed(3));
for(let i=0;i<n;i++){const e=sl[i];let d=i-pos;d-=n*Math.round(d/n);const ad=Math.abs(d);
amb[i].style.opacity=(Math.max(0,1-ad)*.6).toFixed(3);
if(ad>3.2){if(e.style.visibility!='hidden')e.style.visibility='hidden';continue}
if(e.style.visibility)e.style.visibility='';
const sg=d<0?-1:1,x=sg*step*(ad<=1?ad:1+(ad-1)*.84),y=Math.min(ad*ad,6)*5.5,r=Math.max(-26,Math.min(26,d*9)),s=1-.105*Math.min(ad,2.8);
const tt=Math.min(1,Math.max(0,(ad-.45)/2.45)),o=.5+.5*Math.cos(Math.PI*tt);
e.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${r.toFixed(2)}deg) scale(${(s*sx).toFixed(4)},${s.toFixed(4)})`;
e.style.opacity=o.toFixed(3);e.style.zIndex=Math.round(100-ad*10)}
bs+=((reduce?0:Math.min(12,Math.abs(vel)*step*.0105))-bs)*.4;let b=bs<.35?0:Math.round(bs*4)/4;
if(b!==lastB){lastB=b;fe.setAttribute('stdDeviation',b+' 0');track.style.filter=b?`url(#${uid})`:''}}
const eIO=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,eO=u=>1-Math.pow(1-u,4);
function to(t,out){tgt=t;prog=0;const dist=Math.abs(t-pos);if(dist<1e-4){tw=null;return}tw={from:pos,to:t,t:0,dur:out?Math.min(1.1,.5+.22*dist):Math.min(1.15,.8+.12*dist),e:out?eO:eIO}}
const goI=i=>{const c=Math.round(tgt);let d=mod(i-c);if(d>n/2)d-=n;to(c+d)};
function frame(now){
if(!root.isConnected)return;requestAnimationFrame(frame);
const dt=Math.min(.034,(now-last)/1000);last=now;if(dt<=0||!vis||document.hidden)return;
if(!drag){if(tw){const pv=pos;tw.t+=dt;const u=Math.min(1,tw.t/tw.dur);pos=tw.from+(tw.to-tw.from)*tw.e(u);vel=(pos-pv)/dt;if(u>=1){pos=tw.to;tw=null;vel=0}}else vel=0;
if(!reduce&&!tw){prog+=dt*1000/DUR;if(prog>=1){to(Math.round(tgt)+1)}}}
render()}
const mv=e=>{if(!drag)return;const dx=e.clientX-drag.x;drag.moved=Math.max(drag.moved,Math.abs(dx));if(drag.moved>4)stage.classList.add('drg');
pos=drag.p-dx/step;tgt=pos;const now=performance.now(),dm=now-drag.lt;if(dm>0){drag.v=drag.v*.6+(-(e.clientX-drag.lx)/step/(dm/1000))*.4;drag.lx=e.clientX;drag.lt=now}};
const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!drag)return;stage.classList.remove('drg');
const dv=Math.max(-10,Math.min(10,drag.v));if(drag.moved>6)supUntil=performance.now()+80;
drag=null;to(Math.round(pos+dv*.18),true)};
stage.addEventListener('pointerdown',e=>{if(e.button>0)return;drag={x:e.clientX,p:pos,lx:e.clientX,lt:performance.now(),v:0,moved:0};vel=0;tgt=pos;tw=null;addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
let wt;stage.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<2)return;e.preventDefault();tw=null;pos+=e.deltaX/step;tgt=pos;vel=0;prog=0;clearTimeout(wt);wt=setTimeout(()=>{to(Math.round(pos),true)},120)},{passive:false});
root.addEventListener('click',e=>{const inStage=e.target.closest('.dxcs-stage');if(inStage&&performance.now()<supUntil){e.stopPropagation();e.preventDefault();return}
const s=e.target.closest('.dxcs-s');if(s&&+s.dataset.i!==cur){e.stopPropagation();e.preventDefault();goI(+s.dataset.i);return}
const d=e.target.closest('[data-d]');if(d){goI(+d.dataset.d);return}
if(e.target.closest('.dxcs-b.p'))to(Math.round(tgt)-1);else if(e.target.closest('.dxcs-b.n'))to(Math.round(tgt)+1)},true);
root.addEventListener('keydown',e=>{if(e.key=='ArrowRight'){e.preventDefault();to(Math.round(tgt)+1)}else if(e.key=='ArrowLeft'){e.preventDefault();to(Math.round(tgt)-1)}});
root.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')hov=true});root.addEventListener('pointerleave',()=>{hov=false});
root.addEventListener('focusin',e=>{foc=!!(e.target.matches&&e.target.matches(':focus-visible'))});root.addEventListener('focusout',()=>{foc=false});
try{new ResizeObserver(()=>{size();render()}).observe(stage)}catch(e){}
try{new IntersectionObserver(en=>{vis=en[0].isIntersecting;last=performance.now()},{threshold:.1}).observe(root)}catch(e){}
size();render();requestAnimationFrame(frame);
return root}
function home(sc){
const top=$(':scope>.top',sc),h1=$('h1.h1',sc),gr=h1&&h1.parentElement,st=$(':scope>.btn.arcs',sc),rows=$$(':scope>.row',sc),secs=$$(':scope>.sec',sc),nh=$('#nh',sc);
if(!gr||!st||rows.length<2||secs.length<2||!nh)return;
gr.classList.add('dxa-gr');st.classList.add('dxa-st');rows[0].classList.add('dxa-qa');rows[1].classList.add('dxorig');secs[0].classList.add('dxa-sh');secs[1].classList.add('dxa-nw');nh.classList.add('dxa-nh');
const g=document.createElement('div');g.className='dxgs';g.innerHTML=`<span><i></i>Plixie is online</span>`;gr.append(g);
const q=rows[0],qa=(i,l,go,c)=>`<button class="card qa" data-go="${go}"><span class="ibc" style="--c:var(--${c})">${ic(i)}</span>${l}</button>`;
q.insertAdjacentHTML('beforeend',qa('search','Explore','explore','pink')+qa('users','Community','comm','lime')+qa('heart','Playmates','playmates','or'));
const TPLI='<svg class="i" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="7" height="7" rx="2.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2.2"/><path d="M17 3.5v7M13.5 7h7"/></svg>',STUI='<svg class="i" viewBox="0 0 24 24" fill="none"><path d="M4 16.5l9.6-9.6a2.2 2.2 0 013.1 0l.4.4a2.2 2.2 0 010 3.1L7.5 20H4z"/><path d="M12 8.5l3.5 3.5"/><path d="M13 20h7"/></svg>';[['tplhub',TPLI],['studio',STUI]].forEach(x=>{const b=q.querySelector('[data-go="'+x[0]+'"] .ibc');if(b)b.innerHTML=x[1]});
const sp=dxCarousel();sc.append(sp);
const bars=[38,62,30,78,52,92,58],dn=['M','T','W','T','F','S','S'],tdi=(new Date().getDay()+6)%7;
sc.append(
W('dtd',`<div class="dtd-l"><span class="dtd-tag"><i></i>Today’s Play</span><h2>${PR[day%7]}</h2><button class="pill2" data-go="create">Accept the Play ${ic('arr')}</button></div><span class="fan"><img src="${IM.a}" alt=""><img src="${IM.b}" alt=""><img src="${IM.c}" alt=""></span>`,.05),
W('dwk',`<h3>This week <small>Plays made</small></h3><div class="dxbars">${bars.map((h,i)=>`<i class="${i==tdi?'on':''}" style="--h:${h}%;--i:${i}" title="${dn[i]}: ${Math.round(h/20)} Plays"></i>`).join('')}</div><div class="dxdays">${dn.map(d=>`<span>${d}</span>`).join('')}</div>${stats()}`,.12),
W('dcv',`<div class="live">Plixie is sketching</div><div class="dxart"><i class="a1"></i><i class="a2"></i><i class="a3"></i><b class="tx">Make it bold.</b><span class="cur"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-3 6z"/></svg><b>Plixie</b></span></div><div class="dxsw">${['var(--pur)','var(--or)','var(--lime)','var(--blue)','var(--pink)','var(--cream)'].map((c,i)=>`<i style="--c:${c};--i:${i}"></i>`).join('')}</div>`,.19),
W('dcr',`<h3>Creators to follow <small data-go="explore" style="cursor:pointer">See all</small></h3>${Object.keys(CREATORS).slice(0,4).map(cr).join('')}`,.26),
W('dpl',`<h3>Plugins for your Studio <small data-go="tplhub" style="cursor:pointer">Browse all</small></h3>${[['Palette Pulse','Pull 5 colours from any photo','#FFE94A','grid'],['Iconify Pro','3,000 icons, one tap','#3DC4FF','spark'],['Mockup Maker','Put your work on a phone','#FF704D','pen'],['Plixie','Your design agent','#B79BFF','zap']].map(p=>`<button class="dxrow" data-go="tplhub"><span class="pic" style="--c:${p[2]}">${ic(p[3])}</span><span><b>${p[0]}</b><small>${p[1]}</small></span><span class="go">Add</span></button>`).join('')}`,.33),
W('drc',`<h3>Recent Plays <small data-go="library" style="cursor:pointer">Open Library</small></h3>${rcnt()}`,.4),
W('dmq',mq(),.45));
cu(sc)}
function bars(n,sc){
if($('.dxbar,.dxph,.dxcols,.dxdt,.dxmore',sc))return;
if(['profile','notif','playmates','privacy','editp'].includes(n)){const w=document.createElement('div');w.className='dxcols';while(sc.firstChild)w.append(sc.firstChild);sc.append(w);return}
if(n=='detail'||n=='tpldet'){const hero=$(':scope>.hero,:scope>.tx-big',sc);if(hero){const w=document.createElement('div'),r=document.createElement('div');w.className='dxdt';r.className='dxdr';const stop=$(':scope>.sec',sc);let x=hero.nextSibling;while(x&&x!==stop){const nx=x.nextSibling;r.append(x);x=nx}hero.before(w);w.append(hero,r);
if(n=='detail'){r.insertAdjacentHTML('beforeend',`<div class="dxhint"><img data-px="love" src="${PXI('love')}" alt=""><span><b>Remixes credit the original</b><small></small></span></div>`)}}return}
if(n=='create'){const m=document.createElement('div');m.className='dxhint';m.innerHTML=`<img data-px="love" src="${PXI('love')}" alt=""><span><b>Ask Plixie for a Spark</b><small>Get a palette and headline.</small></span><button class="btn" data-go="ai">Try it</button>`;const b=$(':scope>.btn.arcs',sc);b&&b.after(m);const cs=$$(':scope>.opt',sc);const base=cs[cs.length-1];if(base){['Make a sticker set for your favourite snack.','Turn a quote into a bold typographic poster.'].forEach(t=>{const k=base.cloneNode(true);k.dataset.p=t;const w=document.createTreeWalker(k,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.nodeValue.trim()){n.nodeValue=t;break}}base.after(k)})}}
const d=document.createElement('div');
if(n=='explore'){d.className='dxbar';const f=$('.field',sc);d.innerHTML=mq()+`<div class="dxcol">${['Poster','Social','Branding','Illustration'].map(c=>`<button class="dxcc" style="--c:${CC[c]}" data-cat="${c}"><b>${c}</b><small>${T.filter(t=>t.c==c).length} Sparks</small></button>`).join('')}</div>`;f?f.after(d):sc.prepend(d)}
else if(n=='search'||n=='qres'){d.className='dxbar';d.innerHTML=mq();const f=$('.field',sc);f?f.after(d):sc.prepend(d)}
else if(n=='create'){d.className='dxbar';d.style.marginTop='22px';d.innerHTML=`<div class="dxw drc" style="animation:none"><h3>Pick up where you left off <small data-go="library" style="cursor:pointer">Open Library</small></h3>${rcnt()}</div><div style="height:14px"></div>${mq()}`;sc.append(d)}
else if(n=='stackview'){d.className='dxmore';d.innerHTML=`<h3>More Sparks you might add <small data-go="explore" style="cursor:pointer">Explore</small></h3><div class="grid">${T.map(t=>tc(t)).join('')}</div><div class="dxhint"><img data-px="ai" src="${PXI('ai')}" alt=""><span><b>Build a Stack with Plixie</b><small>Pick a mood to start.</small></span><button class="btn" data-go="ai">Try it</button></div>`;sc.append(d)}
else if(n=='library'){d.className='dxbar';d.innerHTML=stats();sc.prepend(d)}
else if(INTRO[n]){d.className='dxph';d.innerHTML=`<p>${INTRO[n]}</p>`;sc.prepend(d)}
cu(d)}

/* ===== pass 4: desktop onboarding / wizard / popups ===== */
const CK='<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
const FLT=[[['Sparks','8%','14%'],['Remix','70%','10%','k'],['Stacks','12%','78%']],[['Got an idea?','62%','8%'],['Find a Spark','10%','82%','k']],[['Ready to Play?','8%','10%'],['Make it yours','60%','84%','k']],[['Share it','10%','12%','k'],['Insights','64%','78%']],[['Remix','64%','10%'],['Credit kept','8%','84%','k']],[['Stack it','10%','10%','k'],['Library','64%','84%']],[['Remix now','8%','12%'],['Build on it','62%','80%','k']]];
const QT=[['“I made my first poster in ten minutes.”','Lina Carter, Graphic Designer','a'],null,null,['“Sharing work in progress changed how I design.”','Kavi, Editorial Designer','b'],['“My Remixes always credit the original. Love that.”','Luna, Brand Designer','c'],['“My Library is basically my mood board now.”','Mira, Illustrator','d'],['“The feeling of building on each other is real.”','Tolu, Designer','e']];
const PERK=[['Free to start','No card needed'],['Remix with credit','Always'],['Made for creators','Of every kind']];
function pstage(i){
 if(i==7)return `<div class="dxst2"><div class="dxfan3">${['a','b','c','d','e','f'].map((k,n)=>`<img src="${IM[k]}" style="--k:${n}" alt="">`).join('')}</div></div><span class="dxfl" style="left:8%;top:9%">Posters</span><span class="dxfl k" style="right:8%;top:18%;--fd:.8s">Typography</span><span class="dxfl" style="left:10%;bottom:30%;--fd:1.4s">Stickers</span><div class="dxcap"><b>Your feed, tuned to you</b>Pick 3 or more and Explore fills with work you will love.</div>`;
 const T2={8:['Personal','Business','Creator','School'],9:['Brand kit','Menu','Pitch deck','Social pack'],10:['Invite','Share','Brand kit','Comment']}[i]||['Plan','Make','Share','Grow'];
 const cap={8:['Set up for how you work','We pick the right tools and templates for you.'],9:['Templates your industry loves','Menus, pitch decks, brand kits and more.'],10:['Built for crews of any size','Sharing and brand kits set up properly.']}[i]||['Almost there','One more tap.'];
 return `<img class="dxmas" data-px="success" src="${PXI('success')}" alt=""><span class="dxfl" style="left:8%;top:12%">${T2[0]}</span><span class="dxfl k" style="right:8%;top:22%;--fd:.7s">${T2[1]}</span><span class="dxfl k" style="left:9%;bottom:30%;--fd:1.3s">${T2[2]}</span><span class="dxfl" style="right:10%;bottom:36%;--fd:1.9s">${T2[3]}</span><div class="dxcap"><b>${cap[0]}</b>${cap[1]}</div>`}
function fitStage(){$$('.dxa2').forEach(r=>{const a=$('.art2',r);if(a)a.style.setProperty('--k',Math.max(.7,Math.min(r.clientWidth/390,r.clientHeight/520)).toFixed(3))})}
function onbDesk(){const el=$('#s-onb');if(!el||$('.dxl',el)||!$('.pg',el))return;
 $$('.pg',el).forEach((pg,i)=>{
  const dark=getComputedStyle(pg).color=='rgb(255, 255, 255)';if(dark)pg.dataset.dark=1;
  const art=$(':scope>.art2',pg),L=document.createElement('div'),R=document.createElement('div');L.className='dxl';R.className='dxa2';
  [...pg.children].forEach(c=>{if(c===art||c.classList.contains('bg'))return;if(c.matches('.otile,.wm,.step,.ld')||(c.tagName=='IMG'&&c.src==MC.mark)){c.remove();return}L.append(c)});
  if(art){R.append(art);(FLT[i]||[]).forEach((f,n)=>R.insertAdjacentHTML('beforeend',`<span class="dxfl ${f[3]||''}" style="left:${f[1]};top:${f[2]};--fd:${n*.7}s">${f[0]}</span>`))}else R.innerHTML=pstage(i);
  const sn=document.createElement('div');sn.className='dxsn';sn.innerHTML=`<i></i><span>Step ${i+1} of <b data-sn>9</b></span>`;L.prepend(sn);
  const bt=document.createElement('div');bt.className='dxbt';$$(':scope>.ob-b,:scope>.arr2,:scope>.ob-l',L).forEach(x=>bt.append(x));
  if(i>0)bt.insertAdjacentHTML('afterbegin','<button class="ob-b dxbk2" data-dxback>Back</button>');L.append(bt);
  if(QT[i])L.insertAdjacentHTML('beforeend',`<div class="dxquote"><img src="${IM[QT[i][2]]}" alt=""><span>${QT[i][0]}<b>${QT[i][1]}</b></span></div>`);
  else L.insertAdjacentHTML('beforeend',`<div class="dxperks">${PERK.map(p=>`<span>${CK}${p[0]}</span>`).join('')}</div>`);
  L.insertAdjacentHTML('beforeend','<div class="dxkeys">Tip: use the arrow keys to move between steps</div>');
  pg.prepend(R);pg.prepend(L);
  pg.insertAdjacentHTML('afterbegin',`<img class="dxwm" src="${dark?MC.wl:MC.wd}" alt="Templix"><button class="dxtl" data-acct="in">Log in</button>`);
 });
 fitStage();pdUpd()}
function pdUpd(){$$('[data-sn]').forEach(b=>b.textContent=typeof obLen=='function'?obLen():9)}
function acctDesk(){const s=$('#s-acct');if(!s||$('.dxp2',s)||!$('.astage',s))return;const st=$('.astage',s);if(!st)return;
 st.insertAdjacentHTML('beforeend',`<div class="dxp2"><span>${CK}Remix any Spark and keep the credit</span><span>${CK}Save Sparks into Stacks</span><span>${CK}Share Plays and get Insights</span></div>`);
 s.insertAdjacentHTML('afterbegin','<i class="dxbd" style="width:220px;height:220px;left:-60px;bottom:-40px"></i><i class="dxbd" style="width:120px;height:120px;left:38%;top:9%;animation-delay:1.2s"></i>')}
function signDesk(){const s=$('#s-sign');if(!s||$('.dxside',s)||!$('.onb',s))return;s.insertAdjacentHTML('beforeend',`<div class="dxside"><div class="dxfan3">${['a','b','c','d','e','f'].map((k,n)=>`<img src="${IM[k]}" style="--k:${n}" alt="">`).join('')}</div></div>`)}
function sxAside(sc){if($('.dxsxs',sc))return;const a=document.createElement('aside');a.className='dxsxs';a.innerHTML=`<img class="m" data-px="tip" src="${PXI('tip')}" alt=""><h3>Flyers in three steps</h3><p>Tell Plixie about your event and get a stack of ready designs to edit and export.</p><ul><li><i>1</i><span><b>Describe your event</b>Name, type, date and place.</span></li><li><i>2</i><span><b>Pick your styles</b>One, many or let Plixie mix them.</span></li><li><i>3</i><span><b>Edit and export</b>PNG, JPG or WebP up to 4×.</span></li></ul><div class="fan4"><img src="${IM.a}" alt=""><img src="${IM.b}" alt=""><img src="${IM.c}" alt=""></div>`;sc.append(a)}
document.addEventListener('keydown',e=>{if(S.name!='onb'||innerWidth<760||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key=='ArrowRight'){const b=$('.pg.on .dxbt .ob-b:not(.dxbk2)');if(b&&b.classList.contains('dis'))return;obNext()}else if(e.key=='ArrowLeft'&&S.ob>0)obSet(S.ob-1)});
document.addEventListener('click',e=>{if(e.target.closest('[data-dxback]')&&S.ob>0)obSet(S.ob-1)});
addEventListener('resize',fitStage);
const pd0=window.pdSync;window.pdSync=pdSync=function(){const r=pd0.apply(this,arguments);pdUpd();return r};
function pfxDecor(){const h=$('#pfx');if(!h||$('.dxdec',h))return;h.insertAdjacentHTML('afterbegin',`<div class="dxdec" aria-hidden="true"><img class="d1" src="${IM.a}" alt=""><img class="d2" src="${IM.c}" alt=""><img class="d3" src="${IM.b}" alt=""><span class="c1">Make it loud.</span><span class="c2">Remix a Spark</span><span class="c3">Ask Plixie</span><span class="c4">Big ideas start here</span></div>`)}
function dkSync(){const ds=$('#ds'),d=$('#ds .dsdock');if(!ds||!d)return;const set=()=>{ds.style.setProperty('--dkw',d.offsetWidth+'px');ds.style.setProperty('--dkh',d.offsetHeight+'px')};set();if(!d.__ro&&window.ResizeObserver){d.__ro=new ResizeObserver(set);d.__ro.observe(d)}}
function dsDesk(){hookFit();const s=$('#s-dstudio'),t=$('#ds .dstop',s);if(!t||$('#dxcv',t))return;
 const pr=$('.dsb.pr',t);const c=`<button class="dxcir cv" id="dxcv" type="button" aria-haspopup="dialog" aria-expanded="false" aria-label="Canvas colour" title="Canvas colour"></button>`;
 pr?pr.insertAdjacentHTML('beforebegin',c):t.insertAdjacentHTML('beforeend',c);
 dkSync();DSX.cvSync&&DSX.cvSync();
 setTimeout(()=>{const l=$('#ds .dsdock [data-a=layers]');if(l&&!$('#dssheet.on'))l.click()},700)}
document.addEventListener('click',e=>{if(e.target.closest('[data-dxadv]'))setTimeout(()=>{const h=[...$$('#dsbd *')].find(x=>!x.children.length&&x.textContent.trim()=='Project');h&&h.scrollIntoView({behavior:'smooth',block:'start'})},520)});
document.addEventListener('click',e=>{if(innerWidth>=900&&e.target.closest('[data-ds=newframe]'))setTimeout(()=>{const l=$('#ds .dsdock [data-a=layers]');if(l&&!$('#dssheet.on'))l.click()},700)});
const CVS=[['#FFFFFF','White'],['#F7F3EA','Cream'],['#ECECF1','Light'],['#D9D6CF','Paper'],['#FDE8EF','Blush'],['#FFE3D5','Peach'],['#FFF4D6','Butter'],['#E6F2E6','Mint'],['#DDF4F0','Aqua'],['#E8F0FE','Sky'],['#EDE7FF','Lilac'],['#D7F36A','Lime'],['#9464F5','Purple'],['#FF704D','Coral'],['#2D6BFF','Blue'],['#16C79A','Teal'],['#0E2A47','Blueprint'],['#2B1E3F','Plum'],['#1F3B2D','Forest'],['#3B1D2E','Wine'],['#2A2A2E','Graphite'],['#1B1B1F','Dark'],['#141416','Ink'],['#0A0A0A','Black']];
DSX.cvSync=()=>{const D=DSX.D,bg=D.canvas.bg||'#ECECF1',b=$('#dxcv');if(b)b.style.setProperty('--cvc',bg);const p=$('#dxcp');if(!p)return;const low=bg.toLowerCase();$$('[data-c]',p).forEach(x=>x.classList.toggle('on',x.dataset.c.toLowerCase()==low));$$('[data-p]',p).forEach(x=>x.classList.toggle('on',x.dataset.p==D.canvas.pat));const h=$('#dxcph',p);if(h)h.textContent=bg.toUpperCase();const c=$('#dxcpc',p);if(c&&/^#[0-9a-f]{6}$/i.test(bg))c.value=bg.toLowerCase();const x=$('#dxcpx',p);if(x&&document.activeElement!==x)x.value=bg.toUpperCase()};
function cvApply(c,e,commit){DSX.D.canvas.bg=c.toUpperCase();DSX.X4.applyCanvas(e?{x:e.clientX,y:e.clientY}:{animate:false});if(commit)DSX.commit();if(DSX.V.sheet=='more')DSX.refresh()}
function cvBuild(){const p=document.createElement('div');p.id='dxcp';p.className='dxcp';p.setAttribute('role','dialog');p.setAttribute('aria-label','Canvas colour');
 p.innerHTML=`<div class="hd"><b>Canvas colour</b><span id="dxcph"></span></div><div class="gr">${CVS.map(c=>`<button type="button" data-c="${c[0]}" style="background:${c[0]}" aria-label="${c[1]}" title="${c[1]}"></button>`).join('')}</div><div class="cu"><label class="cc" title="Pick any colour"><input type="color" id="dxcpc" aria-label="Custom colour"></label><input class="hx" id="dxcpx" maxlength="7" spellcheck="false" autocomplete="off" aria-label="Hex colour" placeholder="#RRGGBB"></div><div class="pt"><span>Pattern</span><div class="ch">${[['dots','Dots'],['grid','Grid'],['none','Plain']].map(a=>`<button type="button" data-p="${a[0]}">${a[1]}</button>`).join('')}</div></div><button type="button" class="mr" data-ds="sheet" data-a="more" data-dxadv data-dxcpclose>More canvas options<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>`;
 $('#ds').appendChild(p);
 p.addEventListener('click',e=>{const s=e.target.closest('[data-c]');if(s){cvApply(s.dataset.c,e,1);return}const q=e.target.closest('[data-p]');if(q){DSX.D.canvas.pat=q.dataset.p;DSX.X4.applyCanvas({animate:false});DSX.commit();if(DSX.V.sheet=='more')DSX.refresh();return}if(e.target.closest('[data-dxcpclose]'))cvClose()});
 const ci=$('#dxcpc',p),hx=$('#dxcpx',p);
 ci.addEventListener('input',()=>cvApply(ci.value,null,0));ci.addEventListener('change',()=>DSX.commit());
 hx.addEventListener('input',()=>{let v=hx.value.trim();if(v&&v[0]!='#')v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v)){const r=hx.getBoundingClientRect();cvApply(v,{clientX:r.left+r.width/2,clientY:r.top+r.height/2},0)}});
 hx.addEventListener('change',()=>{DSX.commit();DSX.cvSync()});hx.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Enter')hx.blur()});
 return p}
function cvOpen(){const b=$('#dxcv'),ds=$('#ds');if(!b||!ds)return;let p=$('#dxcp');if(!p)p=cvBuild();const br=b.getBoundingClientRect(),dr=ds.getBoundingClientRect(),W=276;let left=br.right-dr.left-W+10;left=Math.max(12,Math.min(left,dr.width-W-12));p.style.left=left+'px';p.style.top=(br.bottom-dr.top+12)+'px';const cx=Math.max(22,Math.min(W-22,br.left-dr.left+br.width/2-left));p.style.setProperty('--cx',cx+'px');p.style.setProperty('--ox',cx+'px');DSX.cvSync();p.classList.add('on');b.setAttribute('aria-expanded','true')}
function cvClose(){const p=$('#dxcp'),b=$('#dxcv');p&&p.classList.remove('on');b&&b.setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#dxcv')){const p=$('#dxcp');p&&p.classList.contains('on')?cvClose():cvOpen()}});
document.addEventListener('pointerdown',e=>{const p=$('#dxcp');if(!p||!p.classList.contains('on'))return;if(e.target.closest('#dxcp,#dxcv'))return;cvClose()},true);
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#dxcp.on')){e.stopPropagation();cvClose()}},true);
addEventListener('resize',()=>{dkSync();if($('#dxcp.on'))cvOpen()});
{const oOS=DSX.openSheet;DSX.openSheet=function(n,t){if(n=='export'){const E=DSX.EX;if(DSX.V.sel.length&&E.scope=='frame')E.scope='sel';else if(!DSX.V.sel.length&&E.scope=='sel')E.scope='frame'}return oOS.apply(this,arguments)}}
const altK=e=>{if(e.key!='Alt'||!DSX.hoverRe)return;const on=e.type=='keydown';if(on&&$('#dsview')&&document.body.classList.contains('dx-ds'))e.preventDefault();DSX.hoverRe(on)};document.addEventListener('keydown',altK);document.addEventListener('keyup',altK);
function hookFit(){if(window.DSX&&DSX.fit&&!DSX.__dx){DSX.__dx=1;const f0=DSX.fit;DSX.fit=function(all){if(!document.body.classList.contains('dx-ds'))return f0.apply(this,arguments);
 const v=$('#dsview');if(!v)return;const r=v.getBoundingClientRect(),fs=all?DSX.D.frames:[DSX.F()].filter(Boolean);if(!fs.length)return;
 const x0=Math.min(...fs.map(f=>f.x)),y0=Math.min(...fs.map(f=>f.y)),x1=Math.max(...fs.map(f=>f.x+f.w)),y1=Math.max(...fs.map(f=>f.y+f.h));
 const lp=96,rp=$('#dssheet.on')?340:40,tp=88,bt=108,aw=Math.max(200,r.width-lp-rp),ah=Math.max(200,r.height-tp-bt);
 const z=Math.max(.02,Math.min(8,Math.min(aw/(x1-x0),ah/(y1-y0))));DSX.V.z=z;DSX.V.px=lp+(aw-(x1-x0)*z)/2-x0*z;DSX.V.py=tp+(ah-(y1-y0)*z)/2-y0*z;DSX.applyView()}}}
function place(){const on=$('.dxn.on',nav);if(!on){ind.style.opacity=0;return}ind.style.opacity=1;const y=on.offsetTop;if(!ind.dataset.p){ind.style.transition='none';ind.style.transform=`translateY(${y}px)`;void ind.offsetWidth;ind.style.transition='';ind.dataset.p=1}else ind.style.transform=`translateY(${y}px)`}
function dx(){const n=S.name||'splash',b=document.body;
b.classList.toggle('dx-auth',AUTH.includes(n));b.classList.toggle('dx-solo',SOLO.includes(n));const wide=innerWidth>=760;b.classList.toggle('dx-rail',RAILP.includes(n));b.classList.toggle('dx-card',n=='acct'&&!wide);b.classList.toggle('dx-onb',n=='onb'&&wide);b.classList.toggle('dx-acct',n=='acct'&&wide);b.classList.toggle('dx-sign',n=='sign'&&wide);b.classList.toggle('dx-ds',n=='dstudio'&&innerWidth>=900);b.classList.toggle('dx-sx',!!$('#s-'+n+' .sx-sc'));
const a=MAIN.includes(n)||['library','playmates','notif','acct'].includes(n)?n:ACT[n]||'';
$$('.dxn',nav).forEach(x=>{const on=x.dataset.go==a,was=x.classList.contains('on');x.classList.toggle('on',on);if(on){x.setAttribute('aria-current','page');if(!was){x.classList.remove('bump');void x.offsetWidth;x.classList.add('bump')}}else{x.removeAttribute('aria-current');x.classList.remove('bump')}});
place();if(innerWidth<501)return;
if(n=='dstudio'&&innerWidth>=900)dsDesk();if(n=='onb'&&wide)onbDesk();if(n=='acct'&&wide)acctDesk();if(n=='sign'&&wide)signDesk();
if(n=='studio'){const x=$('#s-studio .sx-sc');if(x&&$('.sx-lab',x))sxAside(x)}
if(AUTH.includes(n))return;
if(RAILP.includes(n))rail();
const sc=$('#s-'+n+' .sc');if(!sc)return;try{if(n=='home'&&!$('.dxsp',sc))home(sc);else if(n!='home')bars(n,sc)}catch(e){console.error(e)}}
addEventListener('resize',place);
const g0=window.go;window.go=go=function(){const r=g0.apply(this,arguments);try{dx()}catch(e){console.error(e)}return r};
pfxDecor();try{new MutationObserver(()=>pfxDecor()).observe($('#pfx'),{childList:true})}catch(e){}dx();
})();
