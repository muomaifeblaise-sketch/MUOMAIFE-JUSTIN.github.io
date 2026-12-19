
(()=>{
const N=[
{i:0,k:'rel',c:'New',t:'Remix with credit built in',s:'Build on any Spark. The original creator stays credited.',bg:'#78E301',m:'plush',b:'Remixing is now one tap. Credit to the original creator is added for you and stays visible on every export.',p:['Tap Remix on any Spark','Credit is added automatically','Creators are notified when you remix'],a:['Find a Spark to remix','explore']},
{i:1,k:'plug',c:'Plugin',t:'Palette Pulse',s:'Pull 5 colours from any photo.',bg:'#FFE94A',m:'flat',b:'Drop in a photo and get a palette that matches its mood. Tap a colour to apply it to your canvas.',p:['Works in Design Studio','Copy colours as hex','Save palettes to a Stack'],a:['Add to Studio']},
{i:2,k:'plug',c:'Plugin',t:'Iconify Pro',s:'3,000 icons, one tap.',bg:'#3DC4FF',m:'fs',b:'Search a huge icon library without leaving your canvas. Resize and recolour as you place.',p:['Line, filled and duotone styles','Recolour to your palette','Drag straight onto the canvas'],a:['Add to Studio']},
{i:3,k:'rel',c:'Update',t:'Stacks got smarter',s:'Reorder and rename in a tap.',bg:'#FF5F91',m:'fs2',b:'Keep Sparks, templates and projects together in one Stack, then drag them into the order you want.',p:['Reorder with Move','Rename any Stack','Add projects as well as Sparks'],a:['Open your Library','library']},
{i:4,k:'chal',c:'Challenge',t:'One colour, one typeface',s:'Make a poster. Ends Sunday.',bg:'#8A4BFA',fg:'#fff',m:'plush_s',b:'This week, limit yourself to one colour and one typeface. Post your Play and ask for Insights.',p:['Any format counts','Post by Sunday, 11:59 pm','Top Plays are featured on Home'],a:['Join the challenge']},
{i:5,k:'ins',c:'Insight',t:'“Cut the headline in half.”',s:'Kavi on Lina’s poster',bg:'#B9D9FF',m:'flat_s',w:0,b:'Kavi shared an Insight on a poster in progress. Lina applied it and posted the result.',p:['Short headlines read faster on posters','Leave more room around the type','Test it at thumbnail size']},
{i:6,k:'ins',c:'Insight',t:'“Try the blue one.”',s:'Luna on Mira’s sticker set',bg:'#FFB9D0',m:'fs',w:6,b:'Mira asked which background suits her cat sticker set. Luna and two others weighed in.',p:['Blue makes the orange pop','Pink feels too close to the cat','Keep a white outline either way']},
{i:7,k:'you',c:'Today',t:'Your day on Templix',s:'What you made and saved.',bg:'#D7F36A',m:'plush_s2',b:'A quick look at what you got up to today.',p:['Keep it going. Start a Play to add to today.']},
{i:8,k:'crt',c:'Spotlight',t:'Lina Carter',s:'Bold type, loud colour.',bg:'#FF704D',m:'plush',by:'Lina Carter',b:'Lina makes posters that shout in the best way. Her Poster Template has been remixed more than any other this month.',p:['1.2k followers','Open to Remix on every Spark','Playmates with 5 creators']},
{i:9,k:'soon',c:'Coming soon',t:'A new Spark every day',s:'Plixie drops one at 9 am.',bg:'#FFE94A',m:'plush_s',b:'Every morning Plixie will send one small creative prompt. Make it, share it, see what others did.',p:['One prompt a day','A palette and a headline to start','See everyone’s takes in Community'],a:['Remind me']},
{i:10,k:'plug',c:'Plugin',t:'Mockup Maker',s:'Put your work on a phone.',bg:'#FF704D',m:'flat_s',b:'Place a finished design inside a phone, poster frame or tote bag. Export it ready to share.',p:['12 mockup scenes','Auto-fits your canvas','Export as PNG'],a:['Add to Studio']},
{i:11,k:'plug',c:'Plugin',t:'Font Finder',s:'Spot and swap any font.',bg:'#B7B0F7',m:'plush_s2',b:'Identify the font in a design and swap it for another without leaving Templix.',p:['Identify fonts in one tap','Swap straight on the canvas','Keep favourites close'],a:['Add to Studio']},
{i:12,k:'plug',c:'Plugin',t:'BG Remover',s:'Cut out backgrounds fast.',bg:'#7CCBFF',m:'flat_s2',b:'Remove the background from a photo in one tap and drop the cut-out onto your canvas.',p:['One-tap cut-outs','Clean, smooth edges','Works on any photo'],a:['Add to Studio']},
{i:13,k:'plug',c:'Plugin',t:'Brush',s:'Paint right on the canvas.',bg:'#FF9A6B',m:'fs2',b:'Paint, sketch and add texture directly on your design with brushes that feel natural.',p:['Pencil, marker and spray','Adjustable size and softness','Undo any stroke'],a:['Add to Studio']},
{i:14,k:'plug',c:'Plugin',t:'AI Assist',s:'Copy, images and ideas.',bg:'#D7F36A',m:'plush',b:'Generate headlines, images and ideas inside the Studio when you are stuck.',p:['Headline ideas in seconds','Image suggestions','Stays inside your canvas'],a:['Add to Studio']},
{i:15,k:'plug',c:'Plugin',t:'Stickers',s:'Die-cut stickers and shapes.',bg:'#FFB9D0',m:'flat',b:'Add die-cut stickers and shapes with a clean outline to any design.',p:['Hundreds of stickers','Auto white outline','Resize and recolour'],a:['Add to Studio']},
{i:16,k:'plug',c:'Plugin',t:'Upscaler',s:'Sharper, bigger images.',bg:'#FFE94A',m:'fs',b:'Enlarge small images and keep them sharp so they print and post cleanly.',p:['2x and 4x enlarge','Keeps fine detail','Export-ready'],a:['Add to Studio']},
{i:17,k:'plug',c:'Plugin',t:'Figma',s:'Bring frames into Templix.',bg:'#FFB39A',m:'plush_s',b:'Bring Figma frames into Design Studio and send finished designs back.',p:['Import frames as layers','Send designs back','Keeps names and groups'],a:['Add to Studio']},
{i:18,k:'plug',c:'Plugin',t:'Claude',s:'Headlines and layout ideas.',bg:'#F0A98A',m:'flat_s',b:'Ask Claude for headlines, Insights and layout ideas without leaving your canvas.',p:['Headline and copy help','Feedback on your layout','Works beside your canvas'],a:['Add to Studio']}
];
const HS=[0,4,1,5,7],WORKS=[0,4,2,6,5,7,1,3];
const NC=[['All'],['New','rel'],['Plugins','plug'],['Community','crt'],['Insights','ins'],['Challenges','chal'],['Today','you']];
const Z=window.NS={N,cat:'All',id:0,join:new Set(),inst:new Set(),rem:new Set(),ins:new Set()};
const card=(n,x='')=>`<button class="nc ${x}" data-n="${n.i}" style="background:${n.bg};color:${n.fg||'#0b0b0b'}"><em>${n.c}</em><b>${n.t}</b><small>${n.s}</small><img src="${MC[n.m]}" alt=""></button>`;
const sh=(t,s,r='')=>`<div class="sec nsec"><div><span class="h3">${t}</span>${s?`<div class="xs" style="margin-top:2px">${s}</div>`:''}</div>${r}</div>`;
const show=k=>Z.cat=='All'||NC.find(c=>c[0]==Z.cat)[1]==k;
const stats=()=>[[S.saved.size,'Sparks saved','#FFE94A'],[S.liked.size,'Appreciated','#FF5F91'],[2,'Remixes started','#3DC4FF'],[4,'Insights shared','#fff']];

const oH=R.home;R.home=()=>oH().replace(/<\/div>\s*$/,`<div class="sec"><span class="h3">What’s new on Templix</span><button class="sm" data-news>See all</button></div>
<div class="nhero" id="nh"><div class="nbar">${HS.map(()=>'<i></i>').join('')}</div><span class="nsl-more">${ic('arr')}</span>${HS.map(i=>{const n=N[i];return `<button class="nslide" data-news style="background:${n.bg};color:${n.fg||'#0b0b0b'}"><em>${n.c}</em><b>${n.t}</b><small>${n.s}</small><img src="${MC[n.m]}" alt=""></button>`}).join('')}</div></div>`);

R.news=()=>hd('What’s new')+`<div class="sc" style="padding-top:0"><p class="sm" style="margin-bottom:12px">Releases, plugins, creators and Insights from around Templix.</p><div class="chips">${NC.map(c=>`<button class="chip ${Z.cat==c[0]?'on':''}" style="--c:var(--lime)" data-nc="${c[0]}">${c[0]}</button>`).join('')}</div>
${show('rel')?sh('Just released','New things from the Templix team')+card(N[0],'big')+`<div class="row" style="margin-top:12px">${card(N[3])}${card(N[9])}</div>`:''}
${show('chal')?sh('This week’s challenge','Make something with a limit')+card(N[4],'big'):''}
${show('plug')?sh('Plugins','Add more to your Studio','<button class="sm" data-go="tplhub">Browse all</button>')+`<div class="nhsw"><button class="nhs-a l" data-nhs="-1" aria-label="Previous plugins">${ic('back')}</button><div class="nhs">${[1,2,10,11,12,13,14,15,16,17,18].map(i=>card(N[i],'pl')).join('')}</div><button class="nhs-a r" data-nhs="1" aria-label="Next plugins">${ic('arr')}</button></div>`:''}
${show('crt')?sh('From the community','People’s work, posted lately')+`<div class="nm">${WORKS.map(i=>tc(T[i])).join('')}</div>`+sh('Creator spotlight')+card(N[8],'big'):''}
${show('ins')?sh('Insights people shared','Feedback that moved work forward')+[5,6].map(i=>{const n=N[i];return `<button class="card ni" data-n="${i}"><span class="th">${art(T[n.w])}</span><span style="flex:1;min-width:0"><b>${n.t}</b><span class="xs">${n.s}</span></span>${ic('arr')}</button>`}).join(''):''}
${show('you')?sh('You, today','What you did')+`<div class="nst">${stats().map(s=>`<button data-n="7" style="background:${s[2]}"><b>${s[0]}</b><span>${s[1]}</span></button>`).join('')}</div>`:''}</div>`;

R.ndet=()=>{const n=N[Z.id],fg=n.fg||'#0b0b0b',on={plug:Z.inst.has(n.i),chal:Z.join.has(n.i),soon:Z.rem.has(n.i),crt:S.follow.has(n.by)}[n.k];
const lab={rel:n.a&&n.a[0],plug:on?'Added to Studio':'Add to Studio',chal:on?'You’re in':'Join the challenge',soon:on?'Reminder set':'Remind me',crt:on?'Following':'Follow '+(n.by||''),ins:'Share an Insight',you:'Start a Play'}[n.k];
const btn=n.k=='crt'?`<button class="btn ${on?'done':''}" data-follow="${n.by}">${lab}</button>`:`<button class="btn ${on?'done':''}" data-nact="${n.i}">${lab}</button>`;
const pts=n.p.map(p=>`<div class="npt"><i>${ic('spark')}</i><span>${p}</span></div>`).join('');
let x='';const cr=n.k=='crt'?CRCARD(n.by):'';
if(n.k=='you')x=`<div class="nst" style="margin-bottom:8px">${stats().map(s=>`<button style="background:${s[2]};pointer-events:none"><b>${s[0]}</b><span>${s[1]}</span></button>`).join('')}</div><div class="h3" style="margin:14px 0 4px">Recent activity</div>`+[['Saved '+T[4].t,'Just now'],['Appreciated '+T[0].t,'2h ago'],['Started a Remix of '+T[7].t,'Today']].map(a=>`<div class="npt"><i style="--c:var(--blue)">${ic('heart')}</i><span>${a[0]}<br><small class="xs">${a[1]}</small></span></div>`).join('');
else if(n.k=='ins')x=`<div class="tp" data-open="${n.w}" style="margin:6px 0 14px;max-width:170px">${art(T[n.w])}<b>${T[n.w].t}</b><span class="xs">by ${T[n.w].by}</span></div><div class="h3" style="margin-bottom:8px">Insights on this work</div>`+ixPrev('p:'+n.w);
else if(n.k=='crt'||n.k=='chal')x=`<div class="h3" style="margin:16px 0 10px">${n.k=='crt'?'Work by '+n.by:'Entries so far'}</div><div class="nm">${(n.k=='crt'?T.filter(t=>t.by==n.by).concat([T[4],T[2]]):[T[7],T[2],T[6],T[4]]).slice(0,4).map(tc).join('')}</div>`;
const more=N.filter(m=>m.i!=n.i&&m.k!='you').slice(0,4);
return hd(n.c)+`<div class="sc" style="padding-top:0"><div class="ndh" style="background:${n.bg};color:${fg}"><em>${n.c}</em><b>${n.t}</b><img src="${MC[n.m]}" alt=""></div>
${cr}<p style="font:400 15px/1.5 var(--bd);margin-top:12px">${n.b}</p><div style="margin-top:8px">${pts}</div>${x}
<div class="ncta">${btn}<button class="ib" data-toast="Link copied" aria-label="Share">${ic('share')}</button></div>
${sh('More from What’s new')}<div class="nhs">${more.map(m=>card(m,'pl')).join('')}</div></div>`};

addEventListener('scroll',e=>{const s=e.target;if(!s||s.id!='nsl')return;const i=Math.round(s.scrollLeft/s.clientWidth);$$('.nbar i').forEach((b,k)=>{b.className=k<i?'d':k==i?'on':''})},true);
const tick=()=>{const s=$('#nsl');if(!s||s.offsetParent===null||s.dataset.h)return;const n=HS.length,i=Math.round(s.scrollLeft/s.clientWidth);if(!$('.nbar i.on'))$$('.nbar i')[i].className='on';s.scrollTo({left:((i+1)%n)*s.clientWidth,behavior:'smooth'})};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(tick,3600);
document.addEventListener('pointerdown',e=>{const s=e.target.closest&&e.target.closest('#nsl');if(s)s.dataset.h=1},true);
document.addEventListener('pointerup',()=>{const s=$('#nsl');if(s)setTimeout(()=>delete s.dataset.h,1200)},true);

document.addEventListener('click',ev=>{const t=ev.target,g=s=>t.closest(s);let e,h=1;
if(g('[data-news]'))go('news');
else if(e=g('[data-nc]')){Z.cat=e.dataset.nc;go('news',true)}
else if(e=g('[data-n]')){Z.id=+e.dataset.n;go('ndet')}
else if(e=g('[data-nact]')){const n=N[+e.dataset.nact],set={plug:Z.inst,chal:Z.join,soon:Z.rem}[n.k];
 if(set){const had=set.has(n.i);had?set.delete(n.i):set.add(n.i);toast({plug:had?'Removed from Studio.':'Added to Studio.',chal:had?'You left the challenge.':'You’re in. Post your Play by Sunday.',soon:had?'Reminder removed.':'We’ll remind you at 9 am.'}[n.k]);go('ndet',true)}
 else if(n.k=='rel')go(n.a[1]);else if(n.k=='ins')openIns('p:'+n.w);else go('create')}
else h=0;
if(h){ev.stopPropagation();ev.preventDefault()}},true);
})();
