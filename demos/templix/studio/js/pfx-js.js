
(()=>{
const app=$('#app');
const host=document.createElement('div');host.id='pfx';host.setAttribute('role','dialog');host.setAttribute('aria-label','Plixie');
app.insertBefore(host,$('#toast'));
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I=(d,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const D={chev:'M9 5l7 7-7 7',bulb:'M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.4 1 2.5h6c0-1.1.3-1.8 1-2.5A6 6 0 0012 3z',ring:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z',edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',swatch:'M12 3C7 3 3 7 3 12s4 9 9 9c1.5 0 2-1 1.5-2s-.5-2 1-2H17a4 4 0 004-4c0-5-4-10-9-10z',type:'M5 6V4h14v2M12 4v16M9 20h6',frame:'M4 4h16v16H4zM4 9h16M9 9v11'};
const SP=(s,c,st='')=>`<svg viewBox="0 0 24 24" style="width:${s}px;height:${s}px;color:${c};fill:currentColor;${st}"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>`;
const TW=(s,c,st,d=0)=>`<span class="pf-tw" style="${st};animation-delay:${d}s">${SP(s,c)}</span>`;

const PF={step:'welcome',hist:[],idea:'',tab:'For you',chat:[],typing:0,seen:0,spIn:'',spOut:null,salt:0};
const PAL=[['#9464F5','#111111','#FAF8F3','#FF704D'],['#FF704D','#111111','#FAF8F3','#D7F36A'],['#B9D9FF','#111111','#9464F5','#FFB9D0'],['#D7F36A','#111111','#9464F5','#FAF8F3']];
const HL=['Make it loud.','Play. Create. Share.','Weird is welcome.','Big ideas start here.'];
const spark=(v)=>{v=(v||'creative idea').trim();let h=PF.salt;for(const c of v)h=(h*31+c.charCodeAt(0))%97;return{v,p:PAL[h%4],hl:HL[h%4]}};

/* ---------- art ---------- */
const PALM=`<svg class="palm" viewBox="0 0 120 120"><g fill="#0E3A4B"><path d="M58 120C58 90 60 70 66 50l5 1C66 72 66 96 68 120z"/><path d="M68 48C52 34 34 38 20 52c16-8 30-8 48-4zM68 48C60 28 44 18 26 22c18 2 30 12 42 26zM68 48C78 30 96 24 112 30c-18 0-32 8-44 18zM68 48c16-6 30-4 44 10-14-6-28-6-44-10zM68 48C70 34 70 22 66 10c10 12 8 26 2 38z"/></g></svg>`;
const ART={
 sum:`<div class="pa pa-sum"><i class="sun"></i><b>SUMMER<br>PARTY</b>${PALM.replace('class="palm"','class="palm a"')}${PALM.replace('class="palm"','class="palm b"')}</div>`,
 pop:`<div class="pa pa-pop"><b>POP<br>ART!</b><i class="dot" style="right:8%;top:10%;width:26%;aspect-ratio:1;background:#FFE94A"></i><i class="dot" style="left:-8%;bottom:-10%;width:50%;aspect-ratio:1;background:#34C3FF"></i><img data-px="play" src="${PXI('play')}" alt=""></div>`,
 rad:`<div class="pa pa-rad"><b>RADIO<br>VIBES</b><i class="dial"></i></div>`,
 dis:`<div class="pa pa-dis"><b>DISCO<br>NIGHT</b><i class="ring"></i></div>`};
const PICKS=[['sum','Summer Party','summer party'],['pop','Pop Art','pop art poster'],['rad','Radio Vibes','radio vibes'],['dis','Disco Night','disco night']];
const tile=(k,cls,label)=>{const p=PICKS.find(x=>x[0]==k);return `<button class="pf-tile ${cls}" data-px="spk" data-xv="${p[2]}" aria-label="${p[1]}">${ART[k]}${label?`<small>${p[1]}</small>`:''}</button>`};

/* ---------- shared pieces ---------- */
const BAR=(back)=>`<div class="pf-bar">${back?`<button class="pf-ib" data-px="back" aria-label="Back">${ic('back')}</button>`:'<span></span>'}<button class="pf-ib" data-px="close" aria-label="Close">${ic('x')}</button></div>`;
const NAV=()=>`<nav class="pf-nav" aria-label="Main">${[['home','Home','home'],['explore','Explore','search'],['create','','plus'],['comm','Community','users'],['profile','Profile','user']].map((t,i)=>t[0]=='create'?`<button class="pf-nv pl" data-go="create" aria-label="Create"><span>${ic('plus')}</span></button>`:`<button class="pf-nv ${t[0]=='home'?'on':''}" data-go="${t[0]}">${ic(t[2])}${t[1]}</button>`).join('')}</nav>`;
const AV=(c='')=>`<span class="pf-av ${c}"><span><img data-px="profile" src="${PXI('profile')}" alt=""></span></span>`;
const bloom=()=>{const c=['#34C3FF','#B6F03C','#FFD23F','#FF5FA6','#8A4BFA','#FF7A4D','#34C3FF'],a=[-78,-52,-26,0,26,52,78];
 return `<svg class="pf-bloom" viewBox="0 0 310 222" aria-hidden="true"><defs><linearGradient id="pfg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF5FA6"/><stop offset="1" stop-color="#8A4BFA"/></linearGradient></defs>
 
 <g transform="translate(155 190)">${a.map((r,i)=>`<path d="M0 0C-44-30-44-100 0-138C44-100 44-30 0 0Z" fill="${c[i]}" opacity=".96" transform="rotate(${r}) scale(${i==3?1.02:i%2?.86:.96})"/>`).join('')}
 <ellipse cx="0" cy="-2" rx="112" ry="26" fill="url(#pfg)"/><ellipse cx="-30" cy="4" rx="70" ry="12" fill="#FFD23F" opacity=".9"/><ellipse cx="46" cy="8" rx="60" ry="10" fill="#34C3FF" opacity=".9"/></g></svg>`};
const ro=i=>`class="r" style="--i:${i}"`;

/* ---------- views ---------- */
const V={
welcome:()=>`${BAR(0)}<div class="pf-wel-b"><div class="pf-hero plx-home r" style="--i:0" role="img" aria-label="Plixie’s playground"></div>
<div class="pf-wel"><h2 class="pf-t r" style="--i:1">Hey, I’m Plixie!</h2><p class="pf-sub r" style="--i:2">Your creative companion.</p><p class="d r" style="--i:3">I’m here to help you find inspiration, explore templates, and turn your ideas into something real.</p></div>
<div class="pf-list r" style="--i:4">${[['spark','Get a Spark','Find new ideas & trends','linear-gradient(135deg,#FF5FA6,#B04CFF)','sparks'],['ring','Explore templates & plugins','Discover designs and tools','linear-gradient(135deg,#34C3FF,#2A8BFF)','templates'],['pen','Open Design Studio','Create and make it yours','linear-gradient(135deg,#FF7A4D,#FF5FA6)','studio']].map(a=>`<button class="pf-row" ${a[4]=='studio'?'data-go="studio"':`data-px="play" data-xt="${a[4]=='sparks'?'Sparks':'Templates'}"`}><span class="pf-ico" style="background:${a[3]}">${a[0]=='ring'?I(D.ring):ic(a[0])}</span><span><b>${a[1]}</b><small>${a[2]}</small></span></button>`).join('')}</div>
<div class="pf-foot r" style="--i:5"><button class="pf-cta" data-px="start">Let’s go ${ic('arr')}</button></div></div>`,

quick:()=>`${BAR(1)}<div class="pf-sc nonav"><div class="pf-qh"><img class="pf-cat" data-px="greet" src="${PXI('greet')}" alt="Plixie"><div class="pf-bub">What are we creating today?</div>${TW(14,'#B6F03C','left:20px;top:10px',.3)}${TW(10,'#FF5FA6','right:26px;top:8px',.9)}</div>
<form class="pf-in r" style="--i:1" data-xf="quick" autocomplete="off">${ic('spark')}<input id="pfi" placeholder="Tell me your idea..." value="${E(PF.idea)}" aria-label="Your idea" enterkeyhint="go"><button class="pf-go" type="submit" aria-label="Send">${ic('arr')}</button></form>
<p class="pf-lab r" style="--i:2">Try asking about...</p>
<div class="pf-chips r" style="--i:3">${['A birthday flyer','Logo ideas','Aesthetic style','Social media post','A poster','A moodboard'].map(t=>`<button class="pf-chip" data-px="pick" data-xv="${t}">${t}</button>`).join('')}</div>
<button class="pf-nsy r" style="--i:4" data-px="focus">${AV()}<span><b>Not sure yet?</b><small>Tap a suggestion or just say what’s on your mind.</small></span>${I(D.chev,'ch')}</button></div>`,

options:()=>`${BAR(1)}<div class="pf-sc nonav"><div class="pf-oh r" style="--i:0"><h2 class="pf-t">Here are some ways you can get started...</h2>${PF.idea?`<div class="pf-for"><span>For “${E(PF.idea)}”</span><button data-px="edit" aria-label="Change idea">${I(D.edit)}</button></div>`:''}</div>
<div class="pf-opts">${[['l','spark','Get a Spark','Fresh ideas, trends and creative directions.','spark'],['b','ring','Explore templates','Find ready-to-use designs and plugins.','tpl'],['p','bulb','Develop an idea','Turn your thoughts into a clear direction.','dev'],['v','pen','Open Design Studio','Start creating and make it yours.','studio']].map((o,i)=>`<button class="pf-card ${o[0]} r" style="--i:${i+1}" data-px="opt" data-xo="${o[4]}">${o[1]=='ring'||o[1]=='bulb'?I(D[o[1]]):ic(o[1])}<span><b>${o[2]}</b><small>${o[3]}</small></span>${I(D.chev,'ch')}</button>`).join('')}</div>
<button class="pf-own r" style="--i:5" data-px="own">${AV('sm')}<span><b>Or type your own idea</b><small>I’m always here.</small></span></button></div>`,

play:()=>{const T0=['For you','Templates','Sparks','Creators'];return `<div class="pf-sc"><div class="pf-ph r" style="--i:0" ><div><h2 class="pf-t">Creative Playground</h2><p class="pf-sub">Explore, experiment, and find your spark.</p></div><button class="pf-me" data-px="hub" aria-label="Open Plixie Hub"><img data-px="chat" src="${PXI('chat')}" alt=""></button></div>
<form class="pf-se r" style="--i:1" data-xf="search">${ic('search')}<input id="pfs" placeholder="Search anything..." aria-label="Search" enterkeyhint="search"><button type="submit" aria-label="Search">${SP(18,'#B6F03C')}</button></form>
<div class="pf-tabs r" style="--i:2" role="tablist">${T0.map(t=>`<button class="pf-tab ${PF.tab==t?'on':''}" role="tab" aria-selected="${PF.tab==t}" data-px="tab" data-xt="${t}">${t}</button>`).join('')}</div>
${TAB[PF.tab]()}</div>`},

hub:()=>`<div class="pf-bar" style="justify-content:flex-end;padding-top:12px"><button class="pf-ib" style="border-radius:12px" data-px="play" data-xt="For you" aria-label="Open Creative Playground">${ic('grid')}</button></div>
<div class="pf-sc"><div class="pf-hh r" style="--i:0"><i class="sw"></i><img class="pf-cat" data-px="greet" src="${PXI('greet')}" alt="Plixie">${TW(22,'#FF5FA6','left:22px;top:34px')}${TW(15,'#34C3FF','right:30px;top:20px',.6)}${TW(11,'#B6F03C','right:18px;top:96px',1.1)}</div>
<div class="pf-hub-t r" style="--i:1"><h2 class="pf-t">Welcome back!</h2><p class="pf-sub">Ready for your next idea?</p></div>
<form class="pf-in pf-hub-in r" style="--i:2" data-xf="hub" autocomplete="off">${ic('spark')}<input id="pfh" placeholder="Ask Plixie anything..." aria-label="Ask Plixie"><button class="pf-go" type="submit" aria-label="Send">${ic('arr')}</button></form>
<div class="pf-sh r" style="--i:3"><b>Continue your journey</b></div>
<div class="pf-j r" style="--i:3">${[['l','spark','Get a Spark','New ideas daily','play" data-xt="Sparks'],['b','ring','Explore','Find templates','play" data-xt="Templates'],['p','pen','Create','Open Design Studio','go'],['v','bm','Your Library','Saved & recent','lib']].map(a=>a[4]=='go'?`<button class="pf-jt ${a[0]}" data-go="studio">${ic(a[1])}<span><b>${a[2]}</b><small>${a[3]}</small></span></button>`:a[4]=='lib'?`<button class="pf-jt ${a[0]}" data-go="library">${ic(a[1])}<span><b>${a[2]}</b><small>${a[3]}</small></span></button>`:`<button class="pf-jt ${a[0]}" data-px="${a[4]}">${a[1]=='ring'?I(D.ring):ic(a[1])}<span><b>${a[2]}</b><small>${a[3]}</small></span></button>`).join('')}</div>
<div class="pf-sh r" style="--i:4"><b>Top picks for you</b><button data-px="play" data-xt="Templates">See all</button></div>
<div class="pf-hs r" style="--i:4">${PICKS.map(p=>tile(p[0],'pf-tp')).join('')}</div>
<section class="pf-end r" style="--i:5" aria-label="About Plixie"><div class="pf-hh"><i class="sw"></i><img class="pf-cat" data-px="profile" src="${PXI('profile')}" alt="">${TW(18,'#B6F03C','left:20px;top:8px')}${TW(14,'#FF5FA6','right:22px;top:22px',.7)}</div><h3 class="pf-t">One space.<br>Endless possibilities.</h3><p>Plixie is your creative companion, playground and hub, all in one.</p>
<div class="pf-ec"><button data-px="chat">Guidance</button><button data-px="play" data-xt="Sparks">Inspiration</button><button data-go="studio">Creation</button><button data-go="comm">Community</button></div><button class="pf-cta" data-px="play" data-xt="For you">Start your journey ${ic('arr')}</button></section>
<button class="pf-rep" data-px="replay">Replay the intro</button></div>`,

chat:()=>`${BAR(1)}<div class="pf-ch">${AV('sm')}<div><b>Plixie</b><small>Your creative companion</small></div></div>
<div class="pf-log" id="pflog" aria-live="polite">${PF.chat.map(bub).join('')}${PF.typing?`<div class="pf-m"><span class="mav"><img data-px="think" src="${PXI('think')}" alt=""></span><div class="bb"><span class="pf-dots"><u></u><u></u><u></u></span></div></div>`:''}</div>
<div class="pf-cin"><div class="pf-chips">${['Make a palette','Give me a headline','What should I make?'].map(t=>`<button class="pf-chip" data-px="cq" data-xv="${t}">${t}</button>`).join('')}</div><form class="pf-in" data-xf="chat" autocomplete="off">${ic('spark')}<input id="pfc" placeholder="Tell Plixie your idea..." aria-label="Message Plixie" enterkeyhint="send"><button class="pf-go" type="submit" aria-label="Send">${ic('arr')}</button></form></div>`
};

/* ---------- playground tabs ---------- */
const TAB={
'For you':()=>`<div class="pf-sh r" style="--i:3"><b>Trending now</b><button data-px="play" data-xt="Sparks" aria-label="See trending">${I(D.chev)}</button></div>
<div class="pf-hs r" style="--i:3">${PICKS.map(p=>tile(p[0],'pf-tr',1)).join('')}</div>
<div class="pf-sh r" style="--i:4"><b>Creative starters</b></div>
<div class="pf-st r" style="--i:4"><button class="pf-sti l" data-px="spk" data-xv="bold typography poster">${I(D.type)}<b>Bold<br>Typography</b><i class="dec"></i></button><button class="pf-sti p" data-px="spk" data-xv="colour palette">${I(D.swatch)}<b>Colour<br>Palettes</b><i class="dec"></i></button><button class="pf-sti b" data-tc="poster">${I(D.frame)}<b>Poster<br>Layouts</b><i class="dec"></i></button></div>`,
'Templates':()=>`<div class="pf-sh"><b>Templates for you</b><button data-go="tplhub">Plugins & more</button></div><div class="pf-gt">${T.map(t=>`<div class="tp" data-open="${t.id}">${art(t)}<b>${t.t}</b><span class="xs">${t.k}</span></div>`).join('')}</div>`,
'Sparks':()=>{const o=PF.spOut;return `<div class="pf-sh"><b>Tell Plixie a mood</b></div><form class="pf-in" data-xf="spark" autocomplete="off" style="height:50px">${ic('spark')}<input id="pfsp" placeholder="e.g. retro music festival" value="${E(PF.spIn)}" aria-label="Spark idea"><button class="pf-go" type="submit" aria-label="Get a Spark" style="width:36px;height:36px">${ic('arr')}</button></form>
${o?`<div class="pf-card2" style="margin-top:14px"><span class="pf-sub">Palette for “${E(o.v)}”</span><div class="pf-sw">${o.p.map(c=>`<i style="background:${c}"></i>`).join('')}</div><span class="pf-sub">Headline</span><div class="pf-hl">${o.hl}</div><button class="pf-cta" data-go="studio" style="height:46px;font-size:14px">Start in Design Studio ${ic('arr')}</button><button class="pf-btn2" data-px="again" style="margin-top:10px">${ic('spark')} Another Spark</button></div>`:''}
<div class="pf-sh"><b>Prompts to try</b></div>${['Design a poster using only 2 colours and 1 typeface.','Remake your favourite album cover as a sticker.','Turn your name into a logo with one shape.','Make a flyer for a party that does not exist.'].map(p=>`<button class="pf-pr" data-px="spk" data-xv="${p}">${ic('spark')}<span>${p}</span></button>`).join('')}`},
'Creators':()=>{const L=[['Plixie','Creative Guide at Templix','#9464F5',1],['Lina Carter','Graphic designer','#FF704D'],['Kavi','Editorial designer','#B9D9FF'],['Luna','Brand designer','#D7F36A'],['Mira','Illustrator','#FFB9D0'],['Tolu','Social content','#FF704D']];
 return `<div class="pf-sh"><b>Creators to follow</b></div>${L.map(c=>`<div class="pf-cr"><button class="a" style="background:${c[2]}" data-pview="${c[0]}" aria-label="Open ${c[0]}’s profile">${c[3]?`<img data-px="profile" src="${PXI('profile')}" alt="">`:c[0][0]}</button><div data-pview="${c[0]}" style="cursor:pointer"><b>${c[0]}</b><small>${c[1]}</small></div><button class="pf-fol ${S.follow.has(c[0])?'on':''}" data-px="fol" data-xn="${c[0]}">${S.follow.has(c[0])?'Following':'Follow'}</button></div>`).join('')}`}
};

/* ---------- chat ---------- */
const bub=m=>m.r=='u'?`<div class="pf-m u"><div class="bb">${E(m.t)}</div></div>`:`<div class="pf-m"><span class="mav"><img data-px="chat" src="${PXI('chat')}" alt=""></span><div class="bb">${m.t}${m.sw?`<div class="sw">${m.sw.map(c=>`<i style="background:${c}"></i>`).join('')}</div>`:''}${m.hl?`<div class="hl">${m.hl}</div>`:''}${m.ch?`<div class="ac">${m.ch.map(c=>c[1].startsWith('go:')?`<button data-go="${c[1].slice(3)}">${c[0]}</button>`:c[1].startsWith('tc:')?`<button data-tc="${c[1].slice(3)}">${c[0]}</button>`:`<button data-px="play" data-xt="${c[1].slice(3)}">${c[0]}</button>`).join('')}</div>`:''}</div></div>`;
const reply=q=>{const l=q.toLowerCase(),s=spark(q);let t,ch=[['Get a Spark','pf:Sparks'],['Browse templates','pf:Templates'],['Open Design Studio','go:studio']];
 if(/logo/.test(l)){t='Keep a logo simple: one shape, two colours, one bold wordmark. Here is a palette to start from.';ch=[['Logo templates','tc:logo'],['Open Design Studio','go:studio']]}
 else if(/flyer|birthday|party|invite/.test(l)){t='For a flyer, lead with one big headline, then the date and place. Start with this palette.';ch=[['Flyer templates','tc:flyer'],['Open Design Studio','go:studio']]}
 else if(/poster/.test(l)){t='A strong poster has one focal point. Make one thing huge and cut the rest back.';ch=[['Poster templates','tc:poster'],['Open Design Studio','go:studio']]}
 else if(/mood/.test(l)){t='A moodboard works with 6 to 9 images that share one colour family. This palette can hold them together.';ch=[['Moodboard templates','tc:mood'],['Open Design Studio','go:studio']]}
 else if(/social|post|insta/.test(l)){t='Social posts are read in a second. Use big type and one image, with plenty of space around them.';ch=[['Social templates','tc:social'],['Open Design Studio','go:studio']]}
 else if(/style|aesthetic/.test(l)){t='Pick one style and repeat it: the same two fonts, the same colours, the same corner shape.'}
 else if(/palette|colou?r/.test(l)){t='Here is a palette in that mood. Four colours is plenty.'}
 else if(/headline|title|words/.test(l)){t='Try a short headline in plain words. One of these might fit.'}
 else if(/what should|stuck|idea|not sure/.test(l)){t='Try this: make something for a friend’s next event. Here is a palette and a headline to begin.'}
 else t='Here is a direction for “'+E(q)+'”: a tight palette and one clear headline. Tell me more and I will sharpen it.';
 return{r:'a',t,sw:s.p,hl:s.hl,ch}};

/* ---------- engine ---------- */
let busy=0;
function render(step,dir=1,quiet){const prev=host.querySelector('.pf-sc,.pf-log'),y=prev?prev.scrollTop:0;PF.step=step;host.innerHTML=`<div class="pf-s ${dir<0?'back':''} ${quiet?'q':''} ${/welcome|quick|hub/.test(step)?'glow':''}" data-step="${step}">${V[step]()}</div>`;
 if(quiet){const n=host.querySelector('.pf-sc,.pf-log');if(n)n.scrollTop=y}
 if(step=='chat'){const L=$('#pflog');if(L)L.scrollTop=L.scrollHeight}
 const tb=$('#tabs'),st=step=='play'||step=='hub';if(st){PF.seen=1;setTab('home')}tb.classList.toggle('on',st)}
function nav(step,o={}){if(!o.noHist&&PF.step!=step)PF.hist.push(PF.step);render(step,1,o.quiet)}
function back(){const p=PF.hist.pop();if(!p){close();return}render(p,-1)}
function open(){PF.hist=[];PF.idea='';PF.chat=[];PF.typing=0;PF.spOut=null;PF.spIn='';PF.tab='For you';render(PF.seen?'hub':'welcome');host.classList.add('on')}
function close(){host.classList.remove('on');$('#tabs').classList.toggle('on',!NOTAB.includes(S.name))}
function playTab(t){PF.tab=t||'For you';if(PF.step=='play')render('play',1,1);else nav('play')}
function send(q){q=q.trim();if(!q)return;PF.chat.push({r:'u',t:q});PF.typing=1;if(PF.step!='chat')nav('chat');else render('chat',1,1);const L=$('#pflog');if(L)L.scrollTop=L.scrollHeight;
 setTimeout(()=>{PF.typing=0;PF.chat.push(reply(q));if(PF.step=='chat'){render('chat',1,1);const x=$('#pflog');if(x)x.scrollTop=x.scrollHeight;const i=$('#pfc');i&&i.focus({preventScroll:true})}},850)}
function openChat(first){if(!PF.chat.length)PF.chat.push({r:'a',t:'Hi, I’m Plixie. Give me a few words about what you want to make and I’ll shape a direction.'});nav('chat')}
function bad(sel){const e=$(sel);if(!e)return;e.classList.remove('bad');void e.offsetWidth;e.classList.add('bad');const i=e.querySelector('input');i&&i.focus()}

host.addEventListener('click',ev=>{const b=ev.target.closest('[data-px]');if(!b)return;const a=b.dataset.px;
 if(a=='close')close();
 else if(a=='back')back();
 else if(a=='start')nav('quick');
 else if(a=='pick'){PF.idea=b.dataset.xv;b.classList.add('on');setTimeout(()=>nav('options'),180)}
 else if(a=='focus'){const i=$('#pfi');i&&i.focus()}
 else if(a=='own'||a=='edit'){PF.hist.pop();render('quick',-1);setTimeout(()=>{const i=$('#pfi');i&&i.focus()},60)}
 else if(a=='opt'){const o=b.dataset.xo;if(o=='studio'){close();go('studio')}else if(o=='dev'){const q=PF.idea;PF.chat=[];if(q){send(q)}else openChat()}else{PF.spIn=PF.idea;if(o=='spark'&&PF.idea)PF.spOut=spark(PF.idea);playTab(o=='spark'?'Sparks':'Templates')}}
 else if(a=='play')playTab(b.dataset.xt);
 else if(a=='tab'){PF.tab=b.dataset.xt;render('play',1,1)}
 else if(a=='hub')nav('hub');
 else if(a=='spk'){PF.spIn=b.dataset.xv;PF.salt=0;PF.spOut=spark(b.dataset.xv);PF.tab='Sparks';if(PF.step=='play')render('play',1,1);else nav('play')}
 else if(a=='again'){PF.salt++;PF.spOut=spark(PF.spOut?PF.spOut.v:PF.spIn);render('play',1,1)}
 else if(a=='fol'){const n=b.dataset.xn;S.follow.has(n)?S.follow.delete(n):S.follow.add(n);render('play',1,1)}
 else if(a=='chat')openChat();
 else if(a=='cq'){send(b.dataset.xv)}
 else if(a=='replay'){PF.hist=[];PF.idea='';render('welcome',-1)}
});
host.addEventListener('input',ev=>{const t=ev.target;if(t.id=='pfi')PF.idea=t.value;if(t.id=='pfsp')PF.spIn=t.value});
host.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target.closest('[data-xf]');if(!f)return;const k=f.dataset.xf,v=(f.querySelector('input').value||'').trim();
 if(k=='quick'){if(!v)return bad('.pf-in');PF.idea=v;nav('options')}
 else if(k=='search'){if(!v)return bad('.pf-se');S.q=v;close();go('search')}
 else if(k=='hub'){if(!v)return bad('.pf-in');PF.chat=[];send(v)}
 else if(k=='chat'){if(!v)return bad('.pf-in');send(v)}
 else if(k=='spark'){PF.salt=0;PF.spIn=v;PF.spOut=spark(v||'creative idea');render('play',1,1)}
});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&host.classList.contains('on'))close()});

/* hook: Plixie icon on Home opens the flow; any app navigation closes it */
window.plx=plx=function(){open()};
const g1=window.go;window.go=go=function(){host.classList.remove('on');return g1.apply(this,arguments)};
window.PFX={open,close};
})();
