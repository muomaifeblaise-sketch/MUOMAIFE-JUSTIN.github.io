
/* ===== Templix Search Flow (10-screen) ===== */
(function(){
document.getElementById('app').style.setProperty('--cat',`url(${PXI('create')})`);
const QP={sl:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 100 4 2 2 0 000-4zM9 15a2 2 0 100 4 2 2 0 000-4z',chd:'M6 9l6 6 6-6',chr:'M9 5l7 7-7 7',rmx:'M4 8h12l-3-3M20 16H8l3 3',dl:'M12 4v11M7 11l5 5 5-5M5 20h14',up2:'M12 16V5M7 10l5-5 5 5M5 20h14',lock:'M7 11V8a5 5 0 0110 0v3M5 11h14v9H5z',wand:'M5 19L17 7M14 4v3M19 9h-3M8 4v2M5 7h2'};
const qi=n=>{const d=QP[n]||P[n]||P.search;return `<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`};
const SPK=(s,c,st)=>`<svg viewBox="0 0 24 24" style="width:${s}px;height:${s}px;color:${c};${st}"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>`;
const PALM=`<svg viewBox="0 0 100 140"><path d="M52 138C50 100 52 70 46 40" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="currentColor"><path d="M46 40C30 28 12 32 4 46C20 38 32 40 46 40z"/><path d="M46 40C34 22 18 14 6 18C22 22 34 30 46 40z"/><path d="M46 40C52 22 68 12 86 18C70 20 58 28 46 40z"/><path d="M46 40C62 30 82 34 94 48C76 40 62 40 46 40z"/><path d="M46 40C40 26 44 10 54 2C52 18 50 28 46 40z"/></g></svg>`;
const DAISY=`<svg class="fl" viewBox="0 0 100 100">${[0,45,90,135,180,225,270,315].map(a=>`<ellipse cx="50" cy="22" rx="11" ry="19" fill="#fff" stroke="#111" stroke-width="2" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="13" fill="#FFD23F" stroke="#111" stroke-width="2"/></svg>`;
const DECO={summer:`<span class="pl a">${PALM}</span><span class="pl b">${PALM}</span>`,good:`<span class="cat"></span>`,bw:DAISY,sun:`<span class="pl">${PALM}</span>`,pool:`<span class="ring"></span>`,vibes:`<span class="sunb"></span>`,beach:`<span class="wv"></span>`,smile:`<span class="sm2"><i></i></span>`};
const QD=[
{id:'sp',k:'summer',tx:['SUMMER PARTY','JUL 26 · 6PM','FOOD · MUSIC · DRINKS'],by:'Nova Studio',role:'Illustrator',fl:'3.2k',ttl:'Summer Party Flyer',st:'Retro',co:'Multi',fm:'Flyer',or:'Portrait',rm:1,ed:1,tg:['Party','Summer','Flyer']},
{id:'gv',k:'good',tx:['GOOD VIBES ONLY','SUNNICO PARTY · JUL 26-28','FOOD · MUSIC'],by:'Lina Carter',role:'Art director',fl:'8.1k',ttl:'Good Vibes Only',st:'Bold',co:'Pink',fm:'Poster',or:'Portrait',rm:1,ed:1,tg:['Party','Bold','Poster']},
{id:'bw',k:'bw',tx:['SUMMER PARTY','JUL 26','OPEN AIR'],by:'Kavi',role:'Type designer',fl:'5.6k',ttl:'Summer Party Mono',st:'Minimal',co:'Mono',fm:'Poster',or:'Portrait',rm:0,ed:0,tg:['Minimal','Type','Poster']},
{id:'sd',k:'sun',tx:['SUN DAYS','ALL SUMMER','BEACH CLUB'],by:'Tolu',role:'Designer',fl:'2.4k',ttl:'Sun Days',st:'Bold',co:'Yellow',fm:'Social post',or:'Square',rm:1,ed:1,tg:['Bold','Summer','Social']},
{id:'pp',k:'pool',tx:['POOL PARTY','AUG 02 · 2PM','SPLASH · SNACKS'],by:'Mira',role:'Illustrator',fl:'4.9k',ttl:'Pool Party',st:'Playful',co:'Blue',fm:'Flyer',or:'Portrait',rm:1,ed:1,tg:['Party','Pool','Playful']},
{id:'sv',k:'vibes',tx:['SUMMER VIBES','LIVE MUSIC','ROOFTOP · 7PM'],by:'Luna',role:'Brand designer',fl:'6.3k',ttl:'Summer Vibes',st:'Retro',co:'Multi',fm:'Flyer',or:'Portrait',rm:1,ed:1,tg:['Summer','Music','Flyer']},
{id:'bv',k:'beach',tx:['BEACH VIBES','SAT · 4PM','SAND · SUN · SOUND'],by:'Nova Studio',role:'Illustrator',fl:'3.2k',ttl:'Beach Vibes',st:'Minimal',co:'Blue',fm:'Poster',or:'Portrait',rm:0,ed:1,tg:['Beach','Minimal','Poster']},
{id:'gs',k:'smile',tx:['GOOD VIBES','SMILE MORE','OPEN MIC · FRI'],by:'Mira',role:'Illustrator',fl:'4.9k',ttl:'Good Vibes Smile',st:'Playful',co:'Yellow',fm:'Social post',or:'Square',rm:1,ed:1,tg:['Playful','Social','Music']}
];
const QV=[{k:'neon',tx:['NEON NIGHT','','']},{k:'retro',tx:['RETRO GIG','','']},{k:'tidal',tx:['TIDAL','','']},{k:'gold',tx:['GOLD RUSH','','']}];
const QS=['summer party flyer','summer party poster','summer vibes','summer festival','summer sale','party flyer','birthday flyer','music event poster','minimal poster','tech event','food festival','bold typography','aesthetic poster','beach party','pool party invite'];
const POP=['Summer vibes','Party flyer','Music event','Aesthetic poster','Bold typography','Food festival'];
const FO={style:['All','Retro','Bold','Minimal','Playful'],colour:['All','Multi','Pink','Yellow','Blue','Mono'],format:['All','Poster','Flyer','Social post'],orient:['All','Portrait','Square']};
const FN={style:'Style',colour:'Colour',format:'Format',orient:'Orientation'},FK={style:'st',colour:'co',format:'fm',orient:'or'};
const CCOL={'Nova Studio':'var(--lime)','Lina Carter':'var(--or)',Kavi:'var(--blue)',Luna:'var(--pink)',Mira:'var(--or)',Tolu:'var(--lime)'};
const SW=['#FAF8F3','#9464F5','#B9D9FF','#FF6FA8','#FFD23F'];
const Q={tab:'All',sel:'sp',liked:new Set(),saved:new Set(),f:{style:'All',colour:'All',format:'All',orient:'All'},vm:new Set(['layout']),open:null,ref:null,typing:0,ed:{},from:'qres',mt:'Templates',ec:0};
window.Q=Q;
const D=id=>QD.find(d=>d.id==id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function PZ(d,o={}){const t=o.t||d.tx,hl=o.c?`--hl:${o.c};`:'';return `<div class="pz pz-${d.k}" style="${hl}">${DECO[d.k]||''}<h4>${esc(t[0]).split(' ').join('<br>')}</h4>${t[1]?`<small class="s2">${esc(t[1])}</small>`:''}${t[2]?`<small class="s3">${esc(t[2])}</small>`:''}${o.img?`<img class="pimg" src="${o.img}" alt="">`:''}</div>`}
const nF=()=>Object.values(Q.f).filter(v=>v!='All').length;
function results(){const q=(S.q||'').toLowerCase().split(/\s+/).filter(Boolean);
 let L=QD.filter(d=>Object.keys(FK).every(k=>Q.f[k]=='All'||d[FK[k]]==Q.f[k]));
 const sc=d=>q.reduce((a,w)=>a+((d.ttl+' '+d.tg.join(' ')+' '+d.tx.join(' ')).toLowerCase().includes(w)?1:0),0);
 if(Q.vm.has('colours'))L=L.slice().sort((a,b)=>(b.co=='Multi')-(a.co=='Multi'));
 return L.map((d,i)=>[d,sc(d),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(x=>x[0])}
const count=n=>nF()?Math.round(n*13.8):124;
const hdr=(t,r='')=>`<div class="qh"><button class="bk" data-back aria-label="Back">${qi('back')}</button><span class="t">${t}</span>${r}</div>`;
const field=(q)=>`<div class="qf">${qi('search')}<input id="qin" placeholder="Search for templates, styles, creators…" value="${esc(q)}" autocomplete="off" enterkeyhint="search"><button class="cl ${q?'':'h'}" data-qa="clear" aria-label="Clear">${qi('x')}</button><button class="im" data-qa="vis" aria-label="Search by image">${qi('img')}</button></div>`;
const tabs=()=>`<div class="qt">${['All','Templates','Sparks','Creators'].map(t=>`<button class="${Q.tab==t?'on':''}" data-qa="tab" data-a="${t}">${t}</button>`).join('')}</div>`;
function sugHTML(q){if(!q||!Q.typing)return `<span class="qlab">Popular searches</span><div class="qchs">${POP.map(p=>`<button class="qch" data-qa="pop" data-a="${p}">${p}</button>`).join('')}</div>
<div class="qplx"><div class="qart"><i class="b1"></i><i class="b2"></i><i class="b3"></i><img data-px="search" src="${PXI('search')}" alt="Plixie">${SPK(16,'var(--lime)','left:52px;top:0')}${SPK(12,'var(--pink)','right:0;top:68px;animation-delay:.6s')}</div><h3>Search the way<br>you think.</h3><p>Use text, upload an image, or try one of our popular searches.</p></div>`;
 const w=q.toLowerCase().trim(),L=QS.filter(s=>s.includes(w)).slice(0,5);const m=L.length?L:[q];
 return `<div class="qsug">${m.map(s=>{const i=s.indexOf(w);const h=i<0?esc(s):`<b>${esc(s.slice(0,i+w.length))}</b>${esc(s.slice(i+w.length))}`;return `<button class="qsr" data-qa="pop" data-a="${esc(s)}">${qi('search')}<span>${h}</span><span class="go">${qi('arr')}</span></button>`}).join('')}<button class="qsr" data-qa="vis">${qi('img')}<span><b>Search by image</b> instead</span><span class="go">${qi('chr')}</span></button></div>`}
/* 2 · Search */
R.search=()=>hdr('Search')+`<div class="sc qsc">${field(S.q||'')}${tabs()}<div id="qsug">${sugHTML(S.q||'')}</div></div>`;
/* 3 · Results */
function sparksHTML(n){const L=T.slice(0,n);return `<div class="grid">${L.map(tc).join('')}</div>`}
function creatorsHTML(n){return ['Nova Studio','Lina Carter','Kavi','Luna','Mira','Tolu'].slice(0,n).map(c=>{const r=CR(c),f=S.follow.has(c);return `<div class="qrow"><span class="av2" style="background:${CCOL[c]||'var(--pur)'}">${c[0]}</span><div class="mid"><b>${c}</b><span class="xs">${r.role} · ${FMT(r.f)} followers</span></div><button class="chip ${f?'':'on'}" data-follow="${c}">${f?'Following':'Follow'}</button></div>`}).join('')}

const cardOpts=d=>{const sv=Q.saved.has(d.id);return `<span class="cmt" aria-label="Card options">${qi('more')}</span><div class="cm"><div class="cmi"><span class="cmv ${sv?'on':''}" data-ca="save" style="--i:0">${qi('bm')}<span class="cml">${sv?'Saved':'Save'}</span></span><div class="cmg">${[['insight','msg','Insight','#B9D9FF'],['scan','scan','Search','#FFE94A'],['dl','dl','Download','#FF704D'],['share','share','Share','#FFB9D0'],['ask',0,'Templix','#fff']].map((a,k)=>`<span class="cmb" data-ca="${a[0]}" style="--c:${a[3]};--i:${k+1}"><i>${a[1]?qi(a[1]):`<img src="${MC.mark}" alt="">`}</i><span>${a[2]}</span></span>`).join('')}</div></div></div>`};
const CARD=(d,heart=1)=>`<div class="qc cmh" data-qa="open" data-a="${d.id}" data-cx="q:${d.id}">${PZ(d)}${heart?`<button class="hrt ${Q.liked.has(d.id)?'on':''}" data-qa="like" data-a="${d.id}" aria-label="Like">${qi('heart')}</button>`:''}${cardOpts(d)}</div>`;
window.qT=id=>({t:D(id).ttl});
window.qO=id=>{const d=D(id);return{t:d.ttl,by:d.by,html:PZ(d)}};
function dlPoster(d){const css=document.getElementById('qflow-css').textContent,e=edOf(d);
 const html=`<div xmlns="http://www.w3.org/1999/xhtml" style="width:800px;--cat:url(${PXI('create')});--hd:'Bricolage Grotesque',sans-serif;--bd:'DM Sans',sans-serif;--ar:4/5"><style>${css}</style>${PZ(d,{t:e.t,c:e.c,img:e.img})}</div>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><foreignObject width="800" height="1000">${html}</foreignObject></svg>`;
 const name=d.ttl.replace(/\s+/g,'-').toLowerCase();
 const save=(href,ext)=>{const a=document.createElement('a');a.href=href;a.download=name+ext;document.body.appendChild(a);a.click();a.remove()};
 const img=new Image();img.onload=()=>{try{const c=document.createElement('canvas');c.width=800;c.height=1000;c.getContext('2d').drawImage(img,0,0);c.toBlob(b=>{if(b)save(URL.createObjectURL(b),'.png');else save('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),'.svg')},'image/png')}catch(x){save('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),'.svg')}};
 img.onerror=()=>save('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),'.svg');img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);toast('Downloading “'+d.ttl+'”')}
window.qAct=(a,h,id)=>{const d=D(id),clo=()=>$$('.cmh.cmon').forEach(x=>x.classList.remove('cmon'));
 if(a=='save'){Q.saved.has(id)?Q.saved.delete(id):Q.saved.add(id);const on=Q.saved.has(id);h.querySelector('.cmv').classList.toggle('on',on);h.querySelector('.cml').textContent=on?'Saved':'Save';toast(on?'Saved to your Library.':'Removed from your Library.');setTimeout(clo,650);return}
 clo();
 if(a=='insight')openIns('p:'+(QD.indexOf(d)%T.length));
 else if(a=='ask'){NS.x.src={t:'q',id};NS.x.who='templix';NS.x.msgs=[];go('askx')}
 else if(a=='scan'){S.q=d.ttl.toLowerCase();Q.tab='Templates';go('qres')}
 else if(a=='dl')dlPoster(d);
 else if(a=='share'){try{navigator.clipboard.writeText(location.href).catch(()=>{})}catch(x){}toast('Link copied')}};
function gridHTML(L){return `<div class="grid">${L.map(d=>CARD(d)).join('')}</div>`}
const emptyHTML=()=>`<div class="qemp"><img data-px="fail" src="${PXI('fail')}" alt=""><h3>No exact matches</h3><p class="sm">Try fewer filters or search with an image.</p><button class="qbtn lm" data-qa="cf" style="margin-top:16px">Clear filters</button></div>`;
R.qres=()=>{const L=results(),q=S.q||'';let body='';
 if(Q.tab=='Templates')body=`<div class="qcnt">${count(L.length)} templates found</div>${L.length?gridHTML(L):emptyHTML()}`;
 else if(Q.tab=='Sparks')body=`<div class="qcnt">86 sparks found</div>${sparksHTML(8)}`;
 else if(Q.tab=='Creators')body=`<div class="qcnt">32 creators found</div>${creatorsHTML(6)}`;
 else body=`<div class="qsec" style="margin-top:16px"><span>Templates</span><button data-qa="tab" data-a="Templates">See all</button></div>${L.length?gridHTML(L.slice(0,4)):emptyHTML()}<div class="qsec"><span>Sparks</span><button data-qa="tab" data-a="Sparks">See all</button></div>${sparksHTML(2)}<div class="qsec"><span>Creators</span><button data-qa="tab" data-a="Creators">See all</button></div>${creatorsHTML(3)}`;
 const fc=['style','colour','format','orient'].map(k=>`<button class="qfc ${Q.f[k]!='All'?'on':''}" data-qa="filt" data-a="${k}">${Q.f[k]!='All'?Q.f[k]:FN[k]}${k!='orient'||Q.f[k]!='All'?qi('chd'):''}</button>`).join('');
 return hdr('Search')+`<div class="sc qsc">${field(q)}${tabs()}${Q.tab=='Templates'||Q.tab=='All'?`<div class="qfr">${fc}<button class="qfc sl" data-qa="filt" aria-label="Filters">${qi('sl')}${nF()?'<i></i>':''}</button></div>`:''}${body}</div>`};
/* 4 · Visual search */
const refThumb=(cls='')=>Q.ref?(Q.ref.src?`<img src="${Q.ref.src}" alt="">`:PZ(QV[Q.ref.i])):'';
R.qvis=()=>hdr('Search')+`<div class="sc qsc">${field(S.q||'')}${tabs()}
<span class="qlab" style="margin-top:18px">Visual search</span>
<button class="qup" data-qa="upload"><span class="ic1">${qi('scan')}</span><span><b>Upload an image</b><span class="d">Find similar templates<br>based on your reference.</span></span><span class="pl2"><i>+</i><u>${qi('img')}</u></span></button>
<input type="file" id="qfile" accept="image/*" hidden>
<span class="xs" style="display:block;margin-top:16px;color:var(--t2)">or try one of these</span>
<div class="qsm">${QV.map((v,i)=>`<button class="th ${Q.ref&&Q.ref.i===i?'on':''}" data-qa="refpick" data-a="${i}" aria-label="Sample ${i+1}">${PZ(v)}</button>`).join('')}<span class="nx">${qi('chr')}</span></div>
<div class="qimc"><span class="h3" style="font-size:13px">Image search</span>${Q.ref?`<div class="rw"><div class="th2">${refThumb()}</div><button class="xx" data-qa="refx" aria-label="Remove image">${qi('x')}</button><span style="flex:1"></span></div>
<div class="qpills" style="margin-top:14px">${[['layout','Similar layout'],['colours','Similar colours'],['style','Similar style']].map(p=>`<button class="qpill ${Q.vm.has(p[0])?'on':''}" data-qa="vm" data-a="${p[0]}">${p[1]}</button>`).join('')}</div>
<button class="qbtn lm" data-qa="scan" style="margin-top:16px">${qi('search')} Find similar templates</button>`:`<p class="sm" style="margin-top:8px;line-height:1.5">Add a reference image above to match its layout, colours or style.</p>`}</div></div>
<div class="qscan" id="qscan"><div class="box" id="qsbox"></div><p>Finding similar designs…</p><small>Matching layout, colour and style</small></div>`;
/* 5 · Preview */
function simList(){const L=results();return Q.ref?L.slice().reverse():L}
R.qprev=()=>{const d=D(Q.sel),L=simList(),oth=L.filter(x=>x.id!=d.id),sv=Q.saved.has(d.id);
 return hdr('Results')+`<div class="sc qsc"><div class="qpv"><div class="hero2" id="qhero" data-qa="use">${PZ(d)}${Q.ref?`<span class="qmatch">${SPK(10,'var(--lime)','')}Matched from your image</span>`:''}</div>
<div class="ths">${[d,...oth.slice(0,2)].map((x,i)=>`<div class="${i?'':'on'}" data-qa="sel" data-a="${x.id}">${PZ(x)}</div>`).join('')}</div></div>
<div class="qsec" style="margin-top:20px"><span>Similar templates</span><button data-qa="more">See all</button></div>
<div class="qsim">${oth.slice(0,3).map(x=>CARD(x,0).replace('data-qa="open"','data-qa="sel"')).join('')}</div>
<div style="height:150px"></div></div>
<div class="qbar"><button class="qbtn lm" data-qa="use" style="margin-bottom:10px">Use this template</button><button class="qbtn g" data-qa="save" data-a="${d.id}"><span style="display:flex;${sv?'color:var(--pur)':''}">${qi('bm')}</span>${sv?'Saved to library':'Save to library'}</button></div>`};
/* 6 · Refine */
R.qref=()=>{const o=Q.open;const row=k=>`<button class="qfrow ${o==k?'op':''}" data-qa="fopen" data-a="${k}"><span>${FN[k]}</span><span>${Q.f[k]}${qi('chd')}</span></button><div class="qopt ${o==k?'op':''}"><div class="qpills">${FO[k].map(v=>`<button class="qpill ${Q.f[k]==v?'on':''}" data-qa="fset" data-k="${k}" data-a="${v}">${v}</button>`).join('')}</div></div>`;
 const vis=Q.ref||S.q;
 return hdr('Refine your search')+`<div class="sc qsc">${vis?`<div class="qcard"><span class="tl">Visual search</span><div class="rw" style="display:flex;align-items:center;gap:12px"><div style="width:44px;aspect-ratio:1;border-radius:10px;overflow:hidden;flex:none;--ar:1/1;position:relative">${Q.ref?refThumb():PZ(QD[0])}</div><span class="sm" style="flex:1;color:var(--cream);text-transform:capitalize">${Q.ref?'Your reference image':esc(S.q)}</span><button class="xx" style="width:26px;height:26px;border-radius:50%;background:var(--s2);display:grid;place-items:center" data-qa="${Q.ref?'refx2':'clear2'}">${qi('x').replace('class="i"','class="i" style="width:12px;height:12px"')}</button></div></div>`:''}
<div class="qcard"><span class="tl">Refine by</span><div class="qpills">${[['layout','Similar layout'],['colours','Similar colours'],['style','Similar style']].map(p=>`<button class="qpill ${Q.vm.has(p[0])?'on':''}" data-qa="vm" data-a="${p[0]}">${p[1]}</button>`).join('')}</div></div>
<div class="qcard"><span class="tl">More filters</span>${['style','colour','format','orient'].map(row).join('')}</div><div style="height:100px"></div></div>
<div class="qbar"><button class="qbtn lm" data-qa="apply">Apply filters${nF()?` (${nF()})`:''}</button></div>`};
/* 7 · Details */
R.qdet=()=>{const d=D(Q.sel),f=S.follow.has(d.by),sv=Q.saved.has(d.id);
 return `<div class="qh" style="padding-top:8px"><button class="bk" data-back>${qi('back')}</button><span class="t"></span><button class="x" data-toast="More options coming soon">${qi('more')}</button></div>
<div class="sc qsc"><div class="qdh">${PZ(d)}<button class="hrt qhr ${Q.liked.has(d.id)?'on':''}" data-qa="like" data-a="${d.id}" style="position:absolute;right:12px;top:12px;z-index:6;width:34px;height:34px;border-radius:50%;background:rgba(10,10,10,.45);display:grid;place-items:center;color:${Q.liked.has(d.id)?'var(--or)':'#fff'}">${qi('heart').replace('class="i"',`class="i" style="${Q.liked.has(d.id)?'fill:var(--or)':''}"`)}</button></div>
<div class="qcr"><span class="a" style="background:${CCOL[d.by]||'var(--or)'}">${d.by[0]}</span><div class="m"><b>Created by ${d.by}</b>${d.fl} followers</div><button class="qfol ${f?'on':''}" data-follow="${d.by}">${f?'Following':'Follow'}</button></div>
<div class="qact"><button class="pr" data-qa="usetpl">Use template</button><button class="${d.rm?'':'dis'}" data-qa="remix" data-a="${d.id}">${qi(d.rm?'rmx':'lock')}Remix</button><button class="${sv?'on':''}" data-qa="save" data-a="${d.id}">${qi('bm')}${sv?'Saved':'Save'}</button><button data-toast="Link copied">${qi('share')}Share</button></div>
<div class="qmeta"><h2>${d.ttl}</h2><p>${d.fm} · ${d.or} · ${d.st} style. ${d.ed?'Text, colours and image can be edited before you create.':'This design is used as-is.'}</p><div class="row" style="gap:8px;flex-wrap:wrap">${d.tg.map((t,i)=>`<span class="pill" style="--c:var(--${['lime','blue','pink'][i%3]})">${t}</span>`).join('')}</div>
<div class="qnote"><i>${qi(d.rm?'rmx':'lock')}</i><span>${d.rm?`<b>Open to Remix.</b> Credit to ${d.by} stays visible on every Remix.`:`<b>Remixing is off.</b> ${d.by} hasn’t opened this design to Remix.`}</span></div></div>
<div class="qsec"><span>More like this</span><button data-qa="more">See all</button></div><div class="qsim">${results().filter(x=>x.id!=d.id).slice(0,3).map(x=>CARD(x,0)).join('')}</div></div>`};
/* 8 · Customise */
const edOf=d=>Q.ed[d.id]||(Q.ed[d.id]={t:d.tx.slice(),c:null,img:null});
R.qedit=()=>{const d=D(Q.sel),e=edOf(d),lab=['Headline','Date / detail','Footer'];
 return `<div class="qh"><span class="t">Create from this template</span><button class="x" data-back aria-label="Close">${qi('x')}</button></div>
<div class="sc qsc"><div class="qed"><div class="pvw" id="qpvw">${PZ(d,{t:e.t,c:e.c,img:e.img})}</div><div>
<div class="qpn" id="qpn1"><button class="hh" data-qa="acc">Edit text ${qi('chd')}</button><div class="bd">${e.t.map((v,i)=>`<input data-qe="${i}" value="${esc(v)}" aria-label="${lab[i]}" maxlength="28">`).join('')}</div></div>
<span class="qlbl">Edit colours</span><div class="qsw">${SW.map((c,i)=>`<i class="${(e.c||'')==c||(!e.c&&0)?'on':''}" style="background:${c}" data-qa="swatch" data-a="${c}"></i>`).join('')}</div>
<span class="qlbl">Replace image</span><button class="qrp" data-qa="chgimg"><span class="tt">${e.img?`<img src="${e.img}" alt="">`:qi('img')}</span><span><b>Change image</b>${e.img?'Added':'Optional'}</span></button><input type="file" id="qefile" accept="image/*" hidden>
</div></div><div style="height:110px"></div></div>
<div class="qbar"><button class="qbtn lm" data-qa="cont">Continue</button></div>`};
/* 9 · Explore more */
R.qmore=()=>{const d=D(Q.sel),L=QD.filter(x=>x.id!=d.id);let body;
 if(Q.mt=='Templates')body=`<div class="grid" style="margin-top:14px">${L.slice(0,4).map(x=>CARD(x)).join('')}</div>`;
 else if(Q.mt=='Sparks')body=`<div style="margin-top:14px">${sparksHTML(4)}</div>`;else body=`<div style="margin-top:14px">${creatorsHTML(4)}</div>`;
 return `<div class="qmh"><button class="bk" data-back>${qi('back')}</button><div><b>More like this</b><small>Based on your search</small></div></div><div class="sc qsc"><div class="qt" style="grid-template-columns:repeat(3,1fr);margin-top:4px">${['Templates','Sparks','Creators'].map(t=>`<button class="${Q.mt==t?'on':''}" data-qa="mtab" data-a="${t}">${t}</button>`).join('')}</div>${body}<button class="qbtn g" data-qa="again" style="margin-top:16px">Explore more</button></div>`};
/* 10 · Next */
R.qnext=()=>`<div class="qnx" style="flex:1;display:flex;flex-direction:column;justify-content:center"><div class="cw"><img data-px="success" src="${PXI('success')}" alt="Plixie">${SPK(22,'#FFD23F','left:18px;top:26px')}${SPK(16,'var(--lime)','right:22px;top:6px;animation-delay:.5s')}${SPK(12,'var(--pink)','right:10px;bottom:46px;animation-delay:1s')}</div>
<h2>Ready to create<br>your own?</h2><p>Turn this template into something unique. Start from scratch or remix it.</p>
<button class="qbtn lm" data-qa="create">Create new ${qi('arr')}</button><button class="qbtn g" data-qa="exp">${qi('search')} Back to explore</button></div>`;
['qres','qvis','qprev','qref','qdet','qedit','qmore'].forEach(n=>NOTAB.push(n));
/* nav wrapper */
const _go=go;
go=function(n,re){const was=S.name;_go(n,re);if(n=='qnext')setTab('explore');if(n=='search'&&was!='search'){Q.typing=0;if(!S.q)setTimeout(()=>{const i=$('#qin');i&&S.name=='search'&&i.focus({preventScroll:true})},720)}};
const rr=(sel)=>{go(S.name,true);if(sel)pop(sel)};
function submit(){const v=($('#qin')?.value||S.q||'').trim();if(v)S.q=v;Q.typing=0;if(!v&&!Q.ref){toast('Type an idea or add an image');return}if(Q.tab=='All'&&S.name=='search')Q.tab='Templates';Q.from='qres';go('qres')}
document.addEventListener('input',e=>{const t=e.target;
 if(t.id=='qin'){S.q=t.value;Q.typing=1;const cl=$('.qf .cl');cl&&cl.classList.toggle('h',!t.value);if(S.name=='search')$('#qsug').innerHTML=sugHTML(t.value)}
 if(t.dataset&&t.dataset.qe!=null){const e2=edOf(D(Q.sel));e2.t[+t.dataset.qe]=t.value;$('#qpvw').innerHTML=PZ(D(Q.sel),{t:e2.t,c:e2.c,img:e2.img})}});
document.addEventListener('keydown',e=>{if(e.target.id=='qin'&&e.key=='Enter'){e.preventDefault();e.target.blur();submit()}});
document.addEventListener('change',e=>{const t=e.target,f=t.files&&t.files[0];if(!f)return;
 if(t.id=='qfile'){Q.ref={src:URL.createObjectURL(f)};toast('Image added');rr('.qimc')}
 if(t.id=='qefile'){edOf(D(Q.sel)).img=URL.createObjectURL(f);rr()}});
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-qa]');if(!el)return;const v=el.dataset.qa,a=el.dataset.a;
 switch(v){
 case 'tab':Q.tab=a;if(S.name=='search'){rr('.qt .on')}else{rr('.qt .on')}break;
 case 'pop':S.q=a;Q.tab=Q.tab=='All'?'Templates':Q.tab;Q.typing=0;go('qres');break;
 case 'clear':S.q='';Q.typing=0;{const i=$('#qin');i.value='';i.focus({preventScroll:true});$('.qf .cl').classList.add('h');if(S.name=='search')$('#qsug').innerHTML=sugHTML('')}break;
 case 'clear2':S.q='';rr();break;
 case 'vis':go('qvis');break;
 case 'filt':Q.open=a||null;go('qref');break;
 case 'open':Q.sel=a;go('qprev');break;
 case 'like':ev.stopPropagation();Q.liked.has(a)?Q.liked.delete(a):Q.liked.add(a);rr(`[data-qa="like"][data-a="${a}"]`);break;
 case 'sel':{Q.sel=a;const s=S.name;go(s,true);const h=$('#qhero');if(h){h.classList.remove('sw');void h.offsetWidth;h.classList.add('sw')}}break;
 case 'use':go('qdet');break;
 case 'save':{const d=D(a||Q.sel);Q.saved.has(d.id)?Q.saved.delete(d.id):Q.saved.add(d.id);toast(Q.saved.has(d.id)?'Saved to your Library.':'Removed from your Library.');rr(`[data-qa="save"]`)}break;
 case 'more':Q.mt='Templates';go('qmore');break;
 case 'mtab':Q.mt=a;rr('.qt .on');break;
 case 'again':Q.tab='Templates';go('qres');break;
 case 'upload':$('#qfile').click();break;
 case 'refpick':Q.ref={i:+a};rr('.qimc');break;
 case 'refx':case 'refx2':Q.ref=null;rr();break;
 case 'vm':Q.vm.has(a)?Q.vm.delete(a):Q.vm.add(a);if(!Q.vm.size)Q.vm.add('layout');rr();break;
 case 'scan':{const s=$('#qscan');$('#qsbox').innerHTML=refThumb();s.classList.add('on');setTimeout(()=>{go('qprev');setTimeout(()=>s.classList.remove('on'),700)},1500)}break;
 case 'fopen':Q.open=Q.open==a?null:a;rr();break;
 case 'fset':Q.f[el.dataset.k]=a;rr(`.qpill.on`);break;
 case 'apply':toast(nF()?'Filters applied':'Showing all results');Q.tab=Q.tab=='All'?'Templates':Q.tab;back();break;
 case 'cf':Object.keys(Q.f).forEach(k=>Q.f[k]='All');rr();break;
 case 'usetpl':if(D(Q.sel).ed)go('qedit');else{toast('This design is used as-is');go('qnext')}break;
 case 'remix':{const d=D(a);if(!d.rm){toast(d.by+' hasn’t enabled Remix for this design');break}S.rmx={qd:a};toast('Scanning the design into layers…');go('dstudio')}break;
 case 'acc':$('#qpn1').classList.toggle('cl');break;
 case 'swatch':{const e=edOf(D(Q.sel));e.c=e.c==a?null:a;const s=el.parentNode;[...s.children].forEach(x=>x.classList.toggle('on',x.dataset.a==e.c));$('#qpvw').innerHTML=PZ(D(Q.sel),{t:e.t,c:e.c,img:e.img});pop('.qsw i.on')}break;
 case 'chgimg':$('#qefile').click();break;
 case 'cont':go('qnext');break;
 case 'create':S.tpl=null;toast('Opening Design Studio');go('studio');break;
 case 'exp':S.hist=[];go('explore');break;
 }});
})();

