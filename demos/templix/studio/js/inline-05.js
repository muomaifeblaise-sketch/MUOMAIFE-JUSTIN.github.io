
/* ==========================================================
   TEMPLIX STUDIO FLOW
   Plixie-guided brief -> vibe -> designs -> edit -> export.
   Runs the original Templix design engine (styles, builders,
   overlays, fonts, round-robin generation) inside this app.
   ========================================================== */
(function(){
'use strict';
const STY={};DESIGN_STYLES.forEach(s=>STY[s.id]=s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const clone=o=>JSON.parse(JSON.stringify(o));
Object.assign(P,{cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',clock:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',pin:'M12 21s-6-5.5-6-11a6 6 0 1112 0c0 5.5-6 11-6 11zM12 12a2 2 0 100-4 2 2 0 000 4z',refresh:'M20 11a8 8 0 00-14.5-4M4 4v4h4M4 13a8 8 0 0014.5 4M20 20v-4h-4',dl:'M12 4v11M7 11l5 5 5-5M5 20h14',sliders:'M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4'});

/* ---------- data ---------- */
const TYPES=[
 {n:'Party',k:'party',t:'Nightclub / Party'},{n:'Business',k:'business',t:'Seminar / Training'},{n:'Campus',k:'campus',t:'Campus Life'},{n:'Music',k:'music',t:'Music Release'},
 {n:'Church / Ministry',k:'church',t:'Church / Ministry'},{n:'Wedding',k:'wedding',t:'Wedding'},{n:'Sports',k:'sports',t:'Sports Event'},{n:'Food & Drink',k:'food',t:'Food & Drink'},
 {n:'Fashion',k:'fashion',t:'Fashion Brand'},{n:'Fitness',k:'fitness',t:'Fitness / Gym'},{n:'Tech',k:'tech',t:'Tech Product'},{n:'Charity',k:'charity',t:'Charity / NGO'},
 {n:'Sale / Promo',k:'sale',t:'Sale Promo'},{n:'Other',k:'other',t:'Event Promo'}];
const CHIPS=['Party','Business','Campus','Music','Other'];
const NICHE={'menu-card':['food'],'menu-card-dark':['food'],'product-specs':['tech'],'product-specs-dark':['tech'],'infographic':['business','tech','charity'],'infographic-dark':['business','tech','charity'],'promo-banner':['sale'],'promo-banner-bold':['sale']};
const PREF={party:['chat-hook','giant-type','brush-pop','neon-city','neon-glow','street-art','retro-vintage','cyberpunk'],music:['giant-type','chat-hook','neon-glow','cyberpunk','street-art','cinema','punk-raw','grunge'],business:['split-two-tone','giant-type-lite','modern-clean','minimal','editorial','feature-split','modern-split'],campus:['chat-hook','review-wall','search-bar','feature-split-warm','retro-vintage','bold-impact','modern-split','pixel-game'],church:['laurel-badge','elegant-script','editorial','art-deco','cinema','minimal'],wedding:['elegant-script','art-deco','editorial','minimal'],sports:['bold-impact','street-art','punk-raw','modern-center'],food:['float-depth','giant-type','chat-hook','review-wall','caution-label','food-flyer','food-flyer-v2','menu-card','retro-vintage'],fashion:['editorial-bold','minimal','elegant-script','art-deco'],fitness:['bold-impact','punk-raw','modern-center','cyberpunk'],tech:['search-bar','brush-pop','cyberpunk','modern-clean','product-specs-dark','neon-glow','infographic-dark'],charity:['laurel-badge','review-wall-lite','feature-split','editorial','modern-clean','infographic'],sale:['caution-label','giant-type','search-bar','promo-banner-bold','promo-banner','bold-impact','modern-center']};
const VIBES=[
 {id:'bold',n:'Bold & loud',d:'Big type. Strong contrast. High energy.',tip:'Loud is good. Big type, big feelings.',ids:['bold-impact','punk-raw','street-art','grunge','cyberpunk','modern-center','neon-city','promo-banner-bold'],g:['brand-pink','fire','brand-orange','citrus','blood-moon','crimson','sunset','candy'],p:['diagonal','brick'],ac:['#ff3cac','#f9c859','#ff6b35','#00f5d4','#ff0044']},
 {id:'clean',n:'Clean & minimal',d:'Space, restraint and clear hierarchy.',tip:'Less noise, more message. Smart pick.',ids:['modern-clean','modern-split','minimal','feature-split','product-specs','product-specs-dark','infographic'],g:['midnight-blue','brand-sky','nordic','ocean','ash','emerald','dark-space'],p:['grid','dots'],ac:['#00f5d4','#00bfff','#ffffff','#4ade80','#2b86c5']},
 {id:'play',n:'Playful & colourful',d:'Colour, shapes and expressive energy.',tip:'Colour everywhere. I approve!',ids:['retro-vintage','pixel-game','neon-glow','food-flyer','food-flyer-v2','feature-split-warm','promo-banner','menu-card'],g:['brand-pop','candy','brand-violet','sunset','brand-pink','aurora','rose-gold','forest','citrus'],p:['triangles','waves'],ac:['#ff3cac','#4ade80','#f9c859','#a78bfa','#00f5d4','#e879f9']},
 {id:'edit',n:'Editorial & refined',d:'A more considered and stylish feel.',tip:'Refined taste. Let the words do the talking.',ids:['editorial','editorial-bold','elegant-script','art-deco','cinema','menu-card-dark','infographic-dark'],g:['gold-dust','violet-dream','midnight','dark-space','purple-haze','crimson'],p:['stars','morocco'],ac:['#f9c859','#d4a853','#ffffff','#c084fc','#e879f9']}];
VIBES.push({id:'ref',n:'Learned from references',d:'Hooks, giant type and brand fields distilled from pro flyers.',tip:'These were learned from real campaigns. Bold choice!',ids:['chat-hook','giant-type','review-wall','search-bar','float-depth','caution-label','brush-pop','laurel-badge','split-two-tone','chat-hook-lite','giant-type-lite','review-wall-lite'],g:['brand-pink','fire','brand-orange','brand-violet','crimson','sunset','citrus'],p:['dots','diagonal'],ac:['#D81F26','#2F6BFF','#E8431A','#7B4DFF','#2FA84F','#FF704D','#E58A2B']});
const vibeOf=id=>VIBES.find(v=>v.ids.includes(id))||VIBES[0];
const MP={cinema:'tr2','promo-banner':'tl','promo-banner-bold':'tl','food-flyer':'tr2','food-flyer-v2':'tr2','product-specs':'tr2','product-specs-dark':'tr2'};
const RATIOS=[['3/4','Portrait 3:4'],['4/5','Portrait 4:5'],['1/1','Square 1:1'],['9/16','Story 9:16'],['16/9','Landscape 16:9'],['2/3','Tall 2:3'],['4/3','Wide 4:3']];
const LPOS=['top-left','top-center','top-right','center','bottom-left','bottom-center','bottom-right'];
const BORDERS=['none','thin','thick','double','glow','dash'];
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],WD=['SUN','MON','TUE','WED','THU','FRI','SAT'];
const NATIVE={"ds-modern-clean": {"h": "Bebas Neue", "b": "Montserrat"}, "ds-editorial": {"h": "Playfair Display", "b": "Playfair Display"}, "ds-punk-raw": {"h": "Anton", "b": "Oswald"}, "ds-neon-glow": {"h": "Righteous", "b": "Rajdhani"}, "ds-minimal": {"h": "Montserrat", "b": "Montserrat"}, "ds-bold-impact": {"h": "Abril Fatface", "b": "Oswald"}, "ds-elegant-script": {"h": "Playfair Display", "b": "Dancing Script"}, "ds-retro-vintage": {"h": "Bebas Neue", "b": "Oswald"}, "ds-street-art": {"h": "Bungee", "b": "Rock Salt"}, "ds-pixel-game": {"h": "Press Start 2P", "b": "VT323"}, "ds-cinema": {"h": "Cinzel", "b": "Playfair Display"}, "ds-art-deco": {"h": "Fredericka the Great", "b": "Cinzel"}, "ds-cyberpunk": {"h": "Exo 2", "b": "Teko"}, "ds-grunge": {"h": "Big Shoulders Display", "b": "Special Elite"}, "ds-food-flyer": {"h": "Bebas Neue", "b": "Montserrat"}, "ds-product-specs": {"h": "Bebas Neue", "b": "Oswald"}, "ds-menu-card": {"h": "Anton", "b": "Montserrat"}, "ds-promo-banner": {"h": "Bebas Neue", "b": "Montserrat"}, "ds-feature-split": {"h": "Bebas Neue", "b": "Montserrat"}, "ds-infographic": {"h": "Bebas Neue", "b": "Montserrat"}};

/* ---------- state ---------- */
const newLook=()=>({accent:'',ov:0,ts:100,vig:0,noise:0,border:'none',fonts:{h:'',s:'',b:'',t:''},opts:{cta:true,hash:true,footer:true,deco:true,label:false,logo:true,wm:false},logo:{pos:'top-left',size:20,op:100},bgs:[]});
const SX=S.sx={look:newLook(),favs:[],hist:[],ltab:'saved',cols:2,prefix:'templix',edH:[],edI:0,brief:{name:'',type:'',date:'',time:'',place:'',desc:'',contact:'',hash:'',tag:'',sub:'',cta:'',kind:''},ratio:'3/4',n:4,mas:true,bgs:[],logo:null,sel:[],tpl:-1,sets:[],view:0,cursor:0,used:{},vn:{},cur:null,ed:null,lib:[],fav:{},gen:0,exp:0,seq:1,fmt:'png',scale:3,busy:false,more:false};
try{const L=JSON.parse(localStorage.getItem('tx_sx_lib')||'[]');if(Array.isArray(L))SX.lib=L}catch(e){}
window.TXSX={get posterHTML(){return posterHTML},get baseDesign(){return baseDesign},get pools(){return pools},get STY(){return STY},get gBg(){return gBg},SX:null};
const persist=()=>{try{localStorage.setItem('tx_sx_lib',JSON.stringify(SX.lib))}catch(e){}};
document.documentElement.style.setProperty('--sx-cat','url("'+PXI('create')+'")');

/* ---------- helpers ---------- */
const typeObj=()=>TYPES.find(t=>t.n==SX.brief.type)||TYPES[TYPES.length-1];
const kindOf=()=>SX.brief.kind||typeObj().k;
const TK={'Product Launch':'tech','Tech Product':'tech','Sale Promo':'sale','Black Friday':'sale','Food & Drink':'food','Restaurant Special':'food','Church / Ministry':'church','Ministry / Prayer':'church','Music Release':'music','Podcast Launch':'music','Wedding':'wedding','Fitness / Gym':'fitness','Health & Wellness':'fitness','Seminar / Training':'business','Conference':'business','Webinar / Online Event':'business','Financial Services':'business','Job Vacancy':'business','Real Estate':'business','Sports Event':'sports','Fashion Brand':'fashion','Charity / NGO':'charity','Environmental / Green':'charity','Nightclub / Party':'party','New Year':'party','Valentine\'s Day':'party','Award Show':'party','Campus Life':'campus','Graduation':'campus','School Admission':'campus'};
const TCOL=['#D7F36A','#FFB9D0','#B9D9FF','#FDF854','#FF704D','#C9A7FF'];
const cleanTag=t=>(t||'').replace(/^[^A-Za-z0-9]+/,'').replace(/&/g,'+');
const fmtDate=v=>{if(!v)return'';const d=new Date(v+'T12:00:00');return isNaN(d)?'':WD[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()]};
const fmtTime=v=>{if(!v)return'';let[h,m]=v.split(':').map(Number);const a=h>=12?'PM':'AM';h=h%12||12;return m?h+':'+String(m).padStart(2,'0')+a:h+a};
function contentFrom(){const b=SX.brief,tp=typeObj(),tpl=QUICK_TEMPLATES.find(t=>t.name==tp.t)||{};
 return{tag:b.tag.trim()||cleanTag(tpl.tag),heading:b.name.trim(),sub:b.sub.trim()||tpl.sub||'',body:b.desc.trim(),cta:b.cta.trim()||tpl.cta||'',hashtag:b.hash.trim(),footer:[fmtDate(b.date),fmtTime(b.time),b.place.trim()].filter(Boolean).join(' \u00B7 '),contact:b.contact.trim()}}
function interleave(A){const o=[],m=Math.max(0,...A.map(a=>a.length));for(let i=0;i<m;i++)A.forEach(a=>{if(a[i])o.push(a[i])});return o}
const BRAND={'brand-pink':{name:'Plixie Pink',css:'linear-gradient(135deg,#FF5FA2,#FF8A4D)',ov:36},'brand-orange':{name:'Orange Pop',css:'linear-gradient(135deg,#FF704D,#FFB347)',ov:36},'brand-pop':{name:'Pop Blue',css:'linear-gradient(135deg,#3DC4FF,#8A4BFA)',ov:38},'brand-violet':{name:'Violet Pop',css:'linear-gradient(135deg,#8A4BFA,#FF5FA2)',ov:34},'brand-sky':{name:'Sky',css:'linear-gradient(135deg,#3DA5F5,#3DC4FF)',ov:40}};
const gBg=id=>{if(BRAND[id])return{type:'gradient',css:BRAND[id].css,name:BRAND[id].name,key:'g:'+id,ov:BRAND[id].ov};const g=GRADIENTS.find(x=>x.id==id);return g&&{type:'gradient',css:g.css,name:g.name,key:'g:'+g.id}};
const pBg=id=>{const p=PATTERNS.find(x=>x.id==id);return p&&{type:'pattern',css:p.css,name:p.name,key:'p:'+p.id}};
function pools(){
 const kind=kindOf(),pref=PREF[kind]||[],ok=id=>{const n=NICHE[id];return!n||n.includes(kind)};
 const srt=a=>a.filter(i=>pref.includes(i)).sort((x,y)=>pref.indexOf(x)-pref.indexOf(y)).concat(a.filter(i=>!pref.includes(i)));
 const picked=SX.sel.length>0;
 const L=VIBES.map(v=>srt(picked?v.ids.filter(i=>SX.sel.includes(i)):v.ids.filter(ok)));
 let styles=interleave(L).map(i=>STY[i]).filter(Boolean);if(!picked&&window.TXRef)styles=TXRef.bias(styles);
 if(!styles.length)styles=DESIGN_STYLES.slice();
 const vs=VIBES.filter((v,k)=>L[k].length);
 const byVibe={};VIBES.forEach(v=>byVibe[v.id]=v.g.map(gBg).concat(v.p.map(pBg)).filter(Boolean));
 let bgs=SX.bgs.map(b=>({type:'image',url:b.url,name:b.name,key:'i:'+b.id})).concat(SX.look.bgs.map(k=>k[0]=='g'?gBg(k.slice(2)):pBg(k.slice(2))).filter(Boolean));
 if(!bgs.length)bgs=interleave((vs.length?vs:VIBES).map(v=>byVibe[v.id]));
 if(!bgs.length)bgs=GRADIENTS.slice(0,4).map(g=>gBg(g.id));
 return{styles,bgs,byVibe}}
function baseDesign(st,bg,accent){const L=SX.look;return{id:'d'+(SX.seq++),style:st.id,bg,accent:L.accent||accent,ov:L.ov||bg.ov||70,ts:L.ts,vig:L.vig,noise:L.noise,border:L.border,fx:{b:100,c:100,s:100,bl:0},ratio:SX.ratio,fonts:clone(L.fonts),opts:clone(L.opts),mas:SX.mas,mp:MP[st.id]||'tr',logo:{on:!!SX.logo&&L.opts.logo,pos:L.logo.pos,size:L.logo.size,op:L.logo.op},content:contentFrom()}}
function makeDesign(PL,i){
 const st=PL.styles[i%PL.styles.length],vb=vibeOf(st.id),nu=SX.used[st.id]||0,vn=SX.vn[vb.id]||0;
 SX.used[st.id]=nu+1;SX.vn[vb.id]=vn+1;
 let bg;if(SX.bgs.length||SX.look.bgs.length)bg=PL.bgs[i%PL.bgs.length];else{const L=PL.byVibe[vb.id]||PL.bgs;bg=L[vn%L.length]}
 let accent=nu==0?st.defaultAccent:vb.ac[(nu+vn)%vb.ac.length];if(window.TXRef&&!SX.look.accent)accent=TXRef.accent(accent,nu+vn+i);
 return baseDesign(st,bg,accent)}
function previewStyle(id){const st=STY[id],vb=vibeOf(id),PL=pools(),bg=(SX.bgs.length||SX.look.bgs.length)?PL.bgs[0]:PL.byVibe[vb.id][0];const seq=SX.seq;const d=baseDesign(st,bg,st.defaultAccent);SX.seq=seq;d.mas=false;d.ratio='3/4';if(!d.content.heading)d.content.heading='Your event';return d}
function reroll(d){const PL=pools(),vb=vibeOf(d.style),L=SX.bgs.length?PL.bgs:(PL.byVibe[vb.id]||PL.bgs);const i=L.findIndex(b=>b.key==d.bg.key);d.bg=L[(i+1)%L.length];d.ov=d.bg.ov||70;d.accent=vb.ac[(vb.ac.indexOf(d.accent)+1)%vb.ac.length]}
const findD=id=>{for(const s of SX.sets){const x=s.find(d=>d.id==id);if(x)return x}return SX.lib.find(d=>d.id==id||d.lid==id)};

/* ---------- poster renderer (port of createDesignCard layers) ---------- */
/* flyer pixel size: portrait and square keep a 400px base; landscape gets a taller canvas and slightly larger type so nothing is cut off */
function pdims(r){const[ra,rb]=String(r||'3/4').split('/').map(Number),a=ra/rb;if(a>1.05){const H=440;return[Math.round(H*a),H,Math.min(1.4,1+(a-1)*.5)]}return[400,Math.round(400*rb/ra),1]}
function posterHTML(d){
 const st=STY[d.style]||STY['modern-clean'],[W,H,FM]=pdims(d.ratio);
 let bg;if(d.bg.type=='image')bg='<div class="dc-bg" style="background-image:url('+d.bg.url+')"></div>';else if(d.bg.type=='pattern')bg='<div class="dc-bg" style="'+esc(d.bg.css)+'"></div>';else bg='<div class="dc-bg" style="background:'+esc(d.bg.css)+'"></div>';
 const acc=d.accent,c={};for(const k in d.content)c[k]=esc(d.content[k]);
 const o=d.opts||{};const opts={showCTA:o.cta!==false,showHashtag:o.hash!==false,showFooter:o.footer!==false,showDeco:o.deco!==false,showLabel:!!o.label,showWatermark:!!o.wm,mixStyles:false,bgImg:d.bg.type=='image'};
 let h=bg+'<div class="dc-overlay" style="background:'+esc(getOverlay(st.overlayType||'bottom-fade',d.ov,acc))+'"></div>';
 if(d.vig>0)h+='<div class="dc-vignette" style="background:'+esc(getVignette(d.vig))+'"></div>';
 if(d.noise>0)h+='<div class="dc-noise" style="'+esc(generateNoiseCSS(d.noise))+'"></div>';
 if(d.border!=='none')h+='<div class="dc-border-frame" style="'+esc(getBorderFrame(d.border,acc))+'"></div>';
 h+='<div class="dc-content"><div class="'+st.class+'" style="position:absolute;inset:0;font-size:'+(d.ts/100*16*FM)+'px"><div class="dc-content-inner">'+buildDesignHTML(st,c,acc,opts)+'</div></div></div>';
 if(d.mas)h+='<i class="pst-mas pm-'+d.mp+'"></i>';
 if(SX.logo&&d.logo&&d.logo.on&&o.logo!==false)h+='<div class="dc-logo-overlay logo-pos-'+d.logo.pos+'" style="width:'+d.logo.size+'%;opacity:'+d.logo.op/100+'"><img src="'+SX.logo+'" alt="" style="max-height:80px;filter:drop-shadow(0 1px 4px rgba(0,0,0,.5))"></div>';
 const f=d.fx,fl=(f.b!=100||f.c!=100||f.s!=100||f.bl>0)?'filter:brightness('+f.b+'%) contrast('+f.c+'%) saturate('+f.s+'%) blur('+f.bl+'px);':'';
 if(o.label)h+='<div class="pst-lbl">'+esc(st.name)+'</div>';if(o.wm)h+='<div class="dc-watermark"><img src="'+WM+'" alt="" style="height:22px;width:auto;display:block;opacity:.6"></div>';
 let fo='',fv='';const FF=d.fonts||{};['h','s','b','t'].forEach(k=>{if(FF[k]){ensureFont(FF[k]);fo+=' pst-f'+k;fv+='--f'+k+':'+fcss(FF[k])+';'}});
 return'<div class="pst'+fo+(FM>1?' pst-ls':'')+'" style="width:'+W+'px;height:'+H+'px;'+fl+esc(fv)+'">'+h+'</div>'}
const pw=(d,x)=>'<div class="pw" data-pw style="aspect-ratio:'+d.ratio.replace('/',' / ')+';'+(x||'')+'"><div class="pw-in">'+posterHTML(d)+'</div></div>';
const ro=new ResizeObserver(es=>es.forEach(e=>{const w=e.target.clientWidth;if(w)e.target.style.setProperty('--k',w/(+e.target.dataset.base||400))}));
function fitAll(){document.querySelectorAll('.pw:not([data-o])').forEach(p=>{p.dataset.o=1;ro.observe(p);const w=p.clientWidth;if(w)p.style.setProperty('--k',w/400)})}
new MutationObserver(fitAll).observe(document.getElementById('screens'),{childList:true,subtree:true});

/* ---------- export ---------- */
async function renderCanvas(d,scale){
 if(!window.html2canvas)throw new Error('lib');
 if(document.fonts&&document.fonts.ready)await document.fonts.ready;
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-10000px;top:0;pointer-events:none';host.innerHTML=posterHTML(d);document.body.appendChild(host);
 try{await Promise.all([...host.querySelectorAll('img')].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})));
  return await html2canvas(host.firstElementChild,{scale,useCORS:true,allowTaint:true,backgroundColor:null,logging:false,imageTimeout:0})}
 finally{host.remove()}}
const slug=s=>(s||'design').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,32)||'design';
const MIME={png:'image/png',jpg:'image/jpeg',webp:'image/webp'};
async function exportOne(d,n){const c=await renderCanvas(d,SX.scale);const blob=await new Promise(r=>c.toBlob(r,MIME[SX.fmt],.95));const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=slug(SX.prefix||'templix')+'-'+slug(d.content.heading)+(n?'-'+n:'')+'.'+SX.fmt;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);SX.exp++}
const exportErr=e=>toast(e&&e.message=='lib'?'Export needs a connection to load its image tool.':'Export failed. Try another browser.');
async function shareOne(d){try{const c=await renderCanvas(d,2),blob=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([blob],'templix-'+slug(d.content.heading)+'.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:d.content.heading||'My Templix design'})}
 else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click();toast("Sharing isn't available here, so I saved it instead.")}}catch(e){if(!e||e.name!='AbortError')exportErr(e)}}

/* ---------- generation ---------- */
const LINES=['Picking fonts to match...','Mixing colours...','Placing your headline...','Trying a few layouts...','Adding the finishing touches...'];
function genOverlay(){let g=$('#sxgen');if(!g){g=document.createElement('div');g.id='sxgen';g.className='sx-gen';$('#app').appendChild(g)}return g}
async function generate(n){
 if(SX.busy)return;SX.busy=true;const g=genOverlay();
 g.innerHTML='<div class="abub" id="sxb">Let me think about this one...</div><div class="gp">'+PXS().replace('m-idle','m-think')+'</div><div class="bar"><b id="sxbar"></b></div><div class="ct" id="sxct">Creating design 1 of '+n+'</div>';
 g.classList.add('on');
 const PL=pools(),set=[];
 for(let i=0;i<n;i++){
  $('#sxbar').style.width=Math.round(i/n*100)+'%';$('#sxct').textContent='Creating design '+(i+1)+' of '+n;
  const b=$('#sxb');b.textContent=LINES[i%LINES.length];b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');
  set.push(makeDesign(PL,SX.cursor++));await sleep(Math.max(70,Math.min(420,3200/n)))}
 $('#sxbar').style.width='100%';const sv=$('#gen svg')||g.querySelector('svg');if(sv){sv.classList.remove('m-think');sv.classList.add('m-happy')}
 $('#sxb').textContent=n+' designs, fresh out of the oven!';
 SX.sets.push(set);recordHistory(set);SX.view=SX.sets.length-1;SX.gen+=n;await sleep(650);
 g.classList.remove('on');SX.busy=false;
 go(SX.view?'smore':'sresults')}

/* ---------- screens ---------- */
const hdr=(step,t,av)=>'<div class="sx-top"><button class="ib" data-back aria-label="Back">'+ic('back')+'</button><div class="sx-ttl">'+(t||'Flyer Flash')+'</div>'+(av===false?'':'<button class="sx-av" data-sx="tour" aria-label="Plixie tips"><img data-px="tip" src="'+PXI('tip')+'" alt=""></button>')+'</div>'+(step?'<div class="sx-prog"><i><b style="width:'+step/3*100+'%"></b></i><span>'+step+' of 3</span></div>':'');
const mediaHTML=()=>(SX.bgs.length||SX.logo?'<div class="sx-th">'+SX.bgs.map(b=>'<div class="t" style="background-image:url('+b.url+')"><button data-sx="rmbg" data-a="'+b.id+'" aria-label="Remove">'+ic('x')+'</button></div>').join('')+(SX.logo?'<div class="t lg" style="background-image:url('+SX.logo+')"><button data-sx="rmlogo" aria-label="Remove logo">'+ic('x')+'</button></div>':'')+'</div><p class="xs" style="margin-top:8px">'+(SX.bgs.length?SX.bgs.length+' background'+(SX.bgs.length>1?'s':'')+' will be used. ':'')+(SX.logo?'Logo added.':'')+'</p>':'');
const chipsRow=(cur,list,act)=>list.map(x=>'<button class="chip '+(String(cur)==String(x[0])?'on':'')+'" data-sx="'+act+'" data-a="'+x[0]+'">'+x[1]+'</button>').join('');
function briefHTML(){const b=SX.brief;
 return hdr(1)+'<div class="sc sx-sc"><div class="sx-lab">Your creative brief</div>'+
 '<div class="sx-hero"><div><h1 class="h1">What are we making today?</h1><p class="sm">Tell Plixie about your event and we\u2019ll help you create the perfect design.</p></div><div class="sx-blob">'+PXS()+'</div></div>'+
 '<div class="sx-tip" style="margin:16px 0 8px"><img data-px="tip" src="'+PXI('tip')+'" alt=""><div class="b" id="sx-tpltip">'+(SX.tpl>-1?'Filled in! Change anything you like.':'Want a head start? Tap a template and I\u2019ll fill everything in for you.')+'</div></div><div class="sx-tpls" id="sx-tpls">'+QUICK_TEMPLATES.map((t,i)=>'<button class="sx-tp '+(SX.tpl==i?'on':'')+'" data-sx="tpl" data-a="'+i+'" style="--c:'+TCOL[i%TCOL.length]+'"><b>'+esc(t.name)+'</b><small>'+esc(cleanTag(t.tag))+'</small></button>').join('')+'</div>'+
 '<div class="sx-f"><label for="sx-name">What\u2019s the event called?</label><input id="sx-name" class="fld2" data-sxb="name" placeholder="e.g. The Creative Meetup" maxlength="120" autocomplete="off" value="'+esc(b.name)+'"></div>'+
 '<div class="sx-f"><label for="sx-type">What are we celebrating?</label><select id="sx-type" class="fld2" data-sxb="type"><option value="">Choose an event type</option>'+TYPES.map(t=>'<option '+(b.type==t.n?'selected':'')+'>'+esc(t.n)+'</option>').join('')+'</select><div class="sx-chips" id="sx-chips">'+CHIPS.map(c=>'<button class="chip '+(b.type==c?'on':'')+'" data-sx="type" data-a="'+c+'">'+c+'</button>').join('')+'</div></div>'+
 '<div class="sx-f"><label>Date &amp; time <span class="opt-t">(optional)</span></label><div class="row" style="gap:10px">'+
 '<label class="sx-pick '+(b.date?'has':'')+'">'+ic('cal')+'<span>'+(b.date?esc(fmtDate(b.date)):'Add date')+'</span><input type="date" data-sxb="date" value="'+esc(b.date)+'"></label>'+
 '<label class="sx-pick '+(b.time?'has':'')+'">'+ic('clock')+'<span>'+(b.time?esc(fmtTime(b.time)):'Add time')+'</span><input type="time" data-sxb="time" value="'+esc(b.time)+'"></label></div></div>'+
 '<div class="sx-f"><label for="sx-place">Where\u2019s it happening? <span class="opt-t">(optional)</span></label><input id="sx-place" class="fld2" data-sxb="place" placeholder="Venue or online location" maxlength="60" value="'+esc(b.place)+'"></div>'+
 '<div class="sx-more '+(SX.more?'open':'')+'" id="sx-more"><button data-sx="more"><span class="dot"></span><span><b>More details <span class="opt-t">(optional)</span></b><small>Description, contact, images and logo</small></span>'+ic('plus')+'</button><div class="sx-mb">'+
 '<div class="sx-f" style="margin-top:2px"><label>Description</label><textarea class="fld2" data-sxb="desc" maxlength="400" placeholder="What should people know?">'+esc(b.desc)+'</textarea></div>'+
 '<div class="sx-f"><label>Contact <span class="opt-t">(phone, website or email)</span></label><input class="fld2" data-sxb="contact" maxlength="80" placeholder="+234 800 000 0000 \u00B7 hello@brand.com" value="'+esc(b.contact)+'"></div>'+
 '<div class="sx-f"><label>Top label <span class="opt-t">(auto from event type)</span></label><input class="fld2" data-sxb="tag" maxlength="80" placeholder="e.g. LIVE THIS FRIDAY" value="'+esc(b.tag)+'"><div class="sx-chips" style="margin-top:8px">'+TAGP.map(t=>'<button class="chip" data-sx="tagp" data-a="'+t+'">'+t+'</button>').join('')+'</div></div>'+
 '<div class="sx-f"><label>Sub-headline</label><input class="fld2" data-sxb="sub" maxlength="120" placeholder="A short line under the headline" value="'+esc(b.sub)+'"></div>'+
 '<div class="sx-f"><label>Button text</label><input class="fld2" data-sxb="cta" maxlength="50" placeholder="e.g. GET TICKETS" value="'+esc(b.cta)+'"></div>'+
 '<div class="sx-f"><label>Handle or hashtag</label><input class="fld2" data-sxb="hash" maxlength="60" placeholder="#templix @yourbrand" value="'+esc(b.hash)+'"></div>'+
 '<div class="sx-f"><label>Format</label><div class="sx-chips" data-grp>'+chipsRow(SX.ratio,RATIOS,'ratio')+'</div></div>'+
  '<div class="sx-f"><label>Images &amp; logo</label><div class="sx-ups"><button data-sx="addbg">'+ic('img')+'Add backgrounds</button><button data-sx="addlogo">'+ic('up')+'Add logo</button></div><div id="sx-media">'+mediaHTML()+'</div></div>'+
 '</div></div></div>'+
 '<div class="sx-foot"><button class="btn lm" data-sx="tostyle">Choose a style '+ic('arr')+'</button><div class="xs">Step 1 of 3 \u00B7 Your brief</div></div>'}
const cntBar=()=>'<div class="sx-cb"><span class="l">How many designs?</span><div class="stp"><button data-sx="cnt" data-a="-1" aria-label="Fewer">\u2212</button><b data-cn>'+SX.n+'</b><button data-sx="cnt" data-a="1" aria-label="More">+</button></div><div class="qc">'+[1,2,3,4,6,8,12,16,24].map(n=>'<button class="chip '+(SX.n==n?'on':'')+'" data-sx="cnt" data-a="='+n+'" data-n="'+n+'">'+n+'</button>').join('')+'</div></div>';
function styleHTML(){
 const n=SX.sel.length,all=n==DESIGN_STYLES.length;
 const sect=VIBES.map(v=>{const full=v.ids.every(i=>SX.sel.includes(i));return'<div class="sx-vh"><div><b>'+v.n+'</b><small>'+v.d+'</small></div><button class="chip '+(full?'on':'')+'" data-sx="grp" data-a="'+v.id+'">'+(full?'Clear':'Select all')+'</button></div><div class="sx-sg">'+v.ids.map(id=>'<button class="sx-st '+(SX.sel.includes(id)?'on':'')+'" data-sx="stg" data-a="'+id+'">'+pw(previewStyle(id))+'<span class="ck">'+ic('check')+'</span><b>'+esc(STY[id].name)+'</b></button>').join('')+'</div>'}).join('');
 return hdr(2)+'<div class="sc sx-sc"><h2 class="h2 sx-h">Choose your styles</h2><p class="sm">Pick one style or many. Select them all for the widest variety, or skip and let Plixie mix them.</p>'+
 '<div class="sx-tip"><img data-px="tip" src="'+PXI('tip')+'" alt=""><div class="b" id="sx-tip">'+(n?(all?'All '+n+' styles on. Maximum variety!':n+' style'+(n>1?'s':'')+' picked. Nice mix.'):'Pick as many styles as you like. More styles, more variety.')+'</div></div>'+
 '<button class="sx-all" data-sx="all"><span class="dot"></span><span><b>Use all '+DESIGN_STYLES.length+' styles</b><small>Mix everything for more variety in your designs</small></span><span class="sw3 '+(all?'on':'')+'" id="sx-allsw"></span></button>'+sect+'</div>'+
 '<div class="sx-foot">'+cntBar()+'<button class="btn lm '+(n?'':'dis')+'" id="sx-cont" data-sx="cont">Generate designs '+ic('arr')+'</button><button class="sx-skip" data-sx="skip">Skip, let Plixie mix styles</button><div class="xs">Step 2 of 3 \u00B7 Choose a style</div></div>'}
function skipHTML(){
 return hdr(2)+'<div class="sc sx-sc" style="text-align:center"><div class="sx-skip-art">'+PXS()+'</div><h1 class="h1" style="margin-top:6px">No worries!</h1><p class="sm" style="margin-top:8px;font-size:14px">We\u2019ll explore a mix of styles<br>for your event.</p></div>'+
 '<div class="sx-foot">'+cntBar()+'<button class="btn lm" data-sx="mix">Continue to generate '+ic('arr')+'</button><div class="xs">Step 2 of 3 \u00B7 Choose a style</div></div>'}
function gridHTML(set){return'<div class="sx-grid">'+set.map(d=>{const st=STY[d.style];return'<div class="sx-rc" data-sx="open" data-a="'+d.id+'">'+pw(d)+'<div class="cap"><span><b>'+esc(st.name)+'</b><small>'+esc(vibeOf(d.style).n)+'</small></span><button class="hb '+(SX.fav[d.id]?'on':'')+'" data-sx="fav" data-a="'+d.id+'" aria-label="Favourite">'+ic('heart')+'</button></div></div>'}).join('')+'</div>'}
const bundle=()=>'<div class="sx-links"><button data-sx="expall">'+ic('dl')+'Export all</button><button data-sx="restyle">'+ic('sliders')+'Change styles</button><button data-go="home">'+ic('home')+'Home</button></div>';
function resultsHTML(){const set=SX.sets[0]||[];
 return hdr(3)+'<div class="sc sx-sc"><h2 class="h2 sx-h">Your designs</h2><p class="sm" style="margin-bottom:14px">Here are some variations for your event.<br>Pick your favourite or generate more.</p>'+gridHTML(set)+
 '<div style="margin-top:18px">'+cntBar()+'</div><button class="btn ol" data-sx="more2" style="margin-top:12px">'+ic('refresh')+' Generate more designs</button>'+bundle()+'</div>'}
function moreHTML(){const set=SX.sets[SX.view]||SX.sets[SX.sets.length-1]||[];
 return hdr(3)+'<div class="sc sx-sc"><h2 class="h2 sx-h">More designs for you</h2><p class="sm" style="margin-bottom:12px">Here are a few more directions.</p>'+
 '<div class="sx-sets">'+SX.sets.map((s,i)=>'<button class="chip '+(i==SX.view?'on':'')+'" data-sx="set" data-a="'+i+'">Set '+(i+1)+'</button>').join('')+'</div>'+gridHTML(set)+
 '<div style="margin-top:18px">'+cntBar()+'</div><button class="btn ol" data-sx="more2" style="margin-top:12px">'+ic('refresh')+' Generate new set</button>'+bundle()+'</div>'}
const hexes=d=>{const f=(d.bg.css||'').match(/#[0-9a-fA-F]{6}/g)||[];return[d.accent].concat(d.bg.type=='image'?['#FAF8F3','#111111']:f.filter((x,i,a)=>a.indexOf(x)==i).slice(0,3))};
function fontsOf(d){if(d.font){const p=FONT_PAIRS.find(x=>x.id==d.font);if(p)return p.displayFont+' + '+p.bodyFont}const n=NATIVE[(STY[d.style]||{}).class]||{};return(n.h||'Montserrat')+(n.b&&n.b!=n.h?' + '+n.b:'')}
function detailHTML(){const d=SX.cur;if(!d)return hdr(0,'Design details',false)+'<div class="sc sx-sc"><p class="sm">Nothing selected yet.</p></div>';
 const st=STY[d.style],saved=SX.lib.includes(d)||!!d.lid;
 return hdr(0,'Design details',false)+'<div class="sc sx-sc"><div id="sx-big">'+pw(d,'box-shadow:0 20px 50px rgba(0,0,0,.45)')+'</div>'+
 '<div class="sx-acts"><button data-sx="edit">'+ic('pen')+'Edit</button><button data-sx="reroll">'+ic('refresh')+'Regenerate</button><button data-sx="save" class="'+(saved?'on':'')+'">'+ic('bm')+(saved?'Saved':'Save')+'</button><button data-sx="toexport">'+ic('dl')+'Export</button></div>'+
 '<div class="sx-ab"><h4>About this design</h4><div class="r"><span>Style</span><span>'+esc(st.name)+' \u00B7 '+esc(vibeOf(d.style).n)+'</span></div><div class="r"><span>Colours</span><span class="sx-dots">'+hexes(d).map(c=>'<i style="background:'+c+'"></i>').join('')+'</span></div><div class="r"><span>Fonts</span><span>'+esc(fontsOf(d))+'</span></div><div class="r"><span>Background</span><span>'+esc(d.bg.name||'Photo')+'</span></div></div>'+
 '<button class="btn ol" data-sx="save" style="margin-bottom:10px">'+ic('bm')+' '+(saved?'Update in library':'Save to library')+'</button><button class="btn lm" data-sx="toexport">'+ic('dl')+' Export</button><button class="sx-skip" data-go="home" style="display:block;margin:10px auto 0">Back to home</button></div>'}
const rng=(l,k,min,max,v)=>'<div class="sx-rgr"><span>'+l+'</span><input type="range" data-sxr="'+k+'" min="'+min+'" max="'+max+'" value="'+v+'"><span id="rv-'+k+'">'+v+'</span></div>';
function editHTML(){const d=SX.ed;if(!d)return hdr(0,'Flyer Flash')+'<div class="sc sx-sc"></div>';
 const [ra,rb]=d.ratio.split('/').map(Number),w=Math.min(230,Math.round(290*ra/rb));
 const F=[['tag','Top label'],['heading','Headline'],['sub','Sub-headline'],['body','Body text'],['cta','Call to action'],['hashtag','Handle or hashtag'],['footer','Date, time & place'],['contact','Contact']];
 const txt=F.map(f=>f[0]=='body'?'<textarea class="fld2" data-sxf="body" placeholder="'+f[1]+'">'+esc(d.content.body)+'</textarea>':'<input class="fld2" data-sxf="'+f[0]+'" placeholder="'+f[1]+'" value="'+esc(d.content[f[0]])+'">').join('');
 const swb=SX.bgs.map(b=>'<button class="sx-sw sq '+(d.bg.key=='i:'+b.id?'on':'')+'" data-sx="bg" data-a="i:'+b.id+'" style="background-image:url('+b.url+')" aria-label="'+esc(b.name)+'"></button>').join('')+
  Object.keys(BRAND).map(id=>gBg(id)).map(g=>'<button class="sx-sw sq '+(d.bg.key==g.key?'on':'')+'" data-sx="bg" data-a="'+g.key+'" style="background:'+g.css+'" aria-label="'+esc(g.name)+'"></button>').join('')+GRADIENTS.map(g=>'<button class="sx-sw sq '+(d.bg.key=='g:'+g.id?'on':'')+'" data-sx="bg" data-a="g:'+g.id+'" style="background:'+g.css+'" aria-label="'+esc(g.name)+'"></button>').join('')+
  PATTERNS.map(p=>'<button class="sx-sw sq '+(d.bg.key=='p:'+p.id?'on':'')+'" data-sx="bg" data-a="p:'+p.id+'" style="'+esc(p.css)+'" aria-label="'+esc(p.name)+'"></button>').join('');
 const acc=ACCENT_COLORS.map(c=>'<button class="sx-sw '+(d.accent==c?'on':'')+'" data-sx="acc" data-a="'+c+'" style="background:'+c+'" aria-label="'+c+'"></button>').join('');
 const logo=SX.logo?'<div class="sx-sub">Logo</div><div class="sx-chips" data-grp><button class="chip '+(d.logo.on?'on':'')+'" data-sx="logotog">'+(d.logo.on?'Shown':'Hidden')+'</button>'+LPOS.map(p=>'<button class="chip '+(d.logo.pos==p?'on':'')+'" data-sx="lpos" data-a="'+p+'">'+p.replace('-',' ')+'</button>').join('')+'</div>'+rng('Logo size','lsize',5,60,d.logo.size)+rng('Logo opacity','lop',10,100,d.logo.op):'';
 const fine=rng('Overlay','ov',10,98,d.ov)+rng('Text size','ts',60,150,d.ts)+rng('Vignette','vig',0,100,d.vig)+rng('Grain','noise',0,100,d.noise)+
  '<div class="sx-sub">Border</div><div class="sx-chips" data-grp>'+BORDERS.map(b=>'<button class="chip '+(d.border==b?'on':'')+'" data-sx="border" data-a="'+b+'">'+b+'</button>').join('')+'</div>'+
  '<div class="sx-sub">Fonts</div><select class="fld2" data-sxs="font"><option value="">Auto (matched to the style)</option>'+FONT_PAIRS.map(p=>'<option value="'+p.id+'" '+(d.font==p.id?'selected':'')+'>'+esc(p.name)+' \u00B7 '+esc(p.displayFont)+' + '+esc(p.bodyFont)+'</option>').join('')+'</select>'+
  '<div class="sx-sub">Format</div><div class="sx-chips" data-grp>'+RATIOS.map(r=>'<button class="chip '+(d.ratio==r[0]?'on':'')+'" data-sx="edratio" data-a="'+r[0]+'">'+r[1]+'</button>').join('')+'</div>'+
  '<div class="sx-sub">Plixie sticker</div><div class="sx-chips" data-grp><button class="chip '+(d.mas?'on':'')+'" data-sx="mastog">'+(d.mas?'On':'Off')+'</button>'+[['tl','Top left'],['tr','Top right'],['bl','Bottom left'],['br','Bottom right']].map(p=>'<button class="chip '+(d.mp==p[0]?'on':'')+'" data-sx="mpos" data-a="'+p[0]+'">'+p[1]+'</button>').join('')+'</div>'+
  '<div class="sx-sub">Image tuning</div>'+rng('Brightness','fb',30,200,d.fx.b)+rng('Contrast','fc',30,200,d.fx.c)+rng('Saturation','fs',0,250,d.fx.s)+rng('Blur','fbl',0,20,d.fx.bl)+logo;
 const row=(i,c,l,s,p)=>rw(i,c,l,s,'data-sx="pn" data-a="'+p+'"');
 return hdr(0,'Flyer Flash')+'<div class="sc sx-sc"><div class="pw sx-prev" id="sx-prevbox" data-pw style="width:'+w+'px;aspect-ratio:'+d.ratio.replace('/',' / ')+'"><div class="pw-in" id="sx-edprev">'+posterHTML(d)+'</div></div>'+
 '<div class="sx-qe">Quick edits</div><div class="grp">'+
 row('pen',0,'Change text','Headline, details and more','text')+'<div class="sx-pn" data-pnl="text">'+txt+'</div>'+
 row('img',1,'Swap image','Photos, gradients and patterns','img')+'<div class="sx-pn" data-pnl="img"><div class="sx-ups" style="margin-bottom:10px"><button data-sx="addbg2">'+ic('img')+'Upload a photo</button><button data-sx="addlogo">'+ic('up')+'Add logo</button></div><div class="sx-sws">'+swb+'</div></div>'+
 row('palette',2,'Adjust colours','Accent colour and overlay','col')+'<div class="sx-pn" data-pnl="col"><div class="sx-sws">'+acc+'</div>'+rng('Overlay','ov',10,98,d.ov)+'</div>'+
 row('sliders',3,'Fine-tune','Fonts, border, format, sticker and more','fine')+'<div class="sx-pn" data-pnl="fine">'+fine+'</div>'+
 row('refresh',0,'Regenerate','Try new colours and background','regen')+'</div></div>'+
 '<div class="sx-foot"><div class="sx-two" style="width:100%"><button class="btn ol" data-back>Back</button><button class="btn lm" data-sx="apply">Apply</button></div></div>'}
function exportHTML(){const d=SX.cur;if(!d)return hdr(0,'Save & export',false)+'<div class="sc sx-sc"></div>';
 const [ra,rb]=d.ratio.split('/').map(Number),w=Math.min(210,Math.round(260*ra/rb)),PD=pdims(d.ratio),H=PD[1],PW=PD[0],saved=SX.lib.includes(d)||!!d.lid;
 return hdr(0,'Save & export',false)+'<div class="sc sx-sc" style="text-align:center"><p class="sm" style="margin:4px 0 14px">Your design is ready!</p><div class="pw sx-prev" data-pw style="width:'+w+'px;aspect-ratio:'+d.ratio.replace('/',' / ')+'">'+'<div class="pw-in">'+posterHTML(d)+'</div></div>'+
 '<div class="sx-fl" style="text-align:left;margin-top:6px">Format</div><div class="sx-chips sx-fmt" data-grp style="margin-top:0">'+[['png','PNG'],['jpg','JPG'],['webp','WebP']].map(f=>'<button class="chip '+(SX.fmt==f[0]?'on':'')+'" data-sx="fmt" data-a="'+f[0]+'">'+f[1]+'</button>').join('')+'</div>'+
 '<div class="sx-fl" style="text-align:left;margin-top:14px">Quality <span class="opt-t" id="sx-size">\u00B7 '+PW*SX.scale+' \u00D7 '+H*SX.scale+' px</span></div><div class="sx-chips sx-fmt" data-grp style="margin-top:0">'+[1,2,3,4].map(s=>'<button class="chip '+(SX.scale==s?'on':'')+'" data-sx="scale" data-a="'+s+'" data-h="'+H+'" data-w="'+PW+'">'+s+'\u00D7</button>').join('')+'</div></div>'+
 '<div class="sx-foot"><button class="btn lm" data-sx="save">'+ic('bm')+' '+(saved?'Update in library':'Save to library')+'</button><button class="btn ol" data-sx="doexport">'+ic('dl')+' Export</button><div class="sx-lnk"><button class="sx-skip" data-sx="share">Share</button><button class="sx-skip" data-go="home">Back to home</button></div></div>'}
function doneHTML(){return'<div class="sx-done"><i class="bl" style="width:420px;height:420px;right:-170px;top:-60px;background:#FF5FA2"></i><i class="bl" style="width:330px;height:330px;left:-150px;top:230px;background:#3DC4FF"></i><i class="bl" style="width:230px;height:230px;right:-60px;top:330px;background:#9464F5"></i><img class="cat" data-px="cool" src="'+PXI('cool')+'" alt="">'+
 '<div class="tx"><h1>Less sameness.<br>More you.</h1><img class="wmk" src="'+WM+'" alt="Templix"></div><div class="bt"><button class="btn dk" data-sx="again">Make another design</button><button class="btn lt2" data-sx="tolib">See my library</button><button class="btn lt2" data-sx="homefresh" style="background:none;border:2px solid #0b0b0b">Back to home</button></div></div>'}

/* ---------- route into the app ---------- */
NOTAB.push('slook','simg','sbrief','sstyle','sskip','sresults','smore','sdetail','sedit','sexport','sdone');
const oldStudio=R.studio,oldInit=initStudio;
const isCanvas=()=>S.cvmode||S.tpl!=null||S.up;
R.studio=()=>isCanvas()?oldStudio():briefHTML();
initStudio=function(){if(isCanvas()){S.cvmode=0;return oldInit()}try{if(!localStorage.getItem('tx_sx_tour')&&!SX.tourShown){SX.tourShown=1;setTimeout(()=>ACT.tour&&ACT.tour(),900)}}catch(e){}};
Object.assign(R,{sstyle:styleHTML,sskip:skipHTML,sresults:resultsHTML,smore:moreHTML,sdetail:detailHTML,sedit:editHTML,sexport:exportHTML,sdone:doneHTML});
const oldLib=R.library;
R.library=()=>{let h=oldLib();if(S.lib=='Projects'&&SX.lib.length){const g='<div class="sx-stat"><div><b>'+SX.gen+'</b><span>Generated</span></div><div><b>'+SX.exp+'</b><span>Exported</span></div><div><b>'+SX.lib.length+'</b><span>Saved</span></div></div><div class="grid">'+SX.lib.map(d=>'<div class="tp" data-sx="openlib" data-a="'+d.lid+'">'+pw(d)+'<b>'+esc(d.content.heading||STY[d.style].name)+'</b><span class="xs">'+esc(STY[d.style].name)+'</span></div>').join('')+'</div>';h=h.replace(/<div class="empty">[\s\S]*?<\/div>/,g)}return h};
const goSx=(n,re)=>{go(n,re);if(n=='sdone')setTimeout(()=>$('#app').style.setProperty('--sc','#0b0b0b'),30)};
function typeChanged(){const B=SX.brief;if(SX.tpl>-1||B.kind||B.tag||B.sub||B.cta){SX.tpl=-1;B.kind='';B.tag='';B.sub='';B.cta='';['tag','sub','cta'].forEach(k=>{const e=$('[data-sxb='+k+']');if(e)e.value=''});$$('.sx-tp').forEach(x=>x.classList.remove('on'));const tt=$('#sx-tpltip');if(tt)tt.textContent='Want a head start? Tap a template and I\u2019ll fill everything in for you.'}}
function syncSel(){const n=SX.sel.length,all=n==DESIGN_STYLES.length;$$('.sx-st').forEach(c=>c.classList.toggle('on',SX.sel.includes(c.dataset.a)));$$('[data-sx=grp]').forEach(c=>{const vb=VIBES.find(x=>x.id==c.dataset.a),full=vb.ids.every(i=>SX.sel.includes(i));c.classList.toggle('on',full);c.textContent=full?'Clear':'Select all'});const sw=$('#sx-allsw');if(sw)sw.classList.toggle('on',all);const tp=$('#sx-tip');if(tp){tp.textContent=n?(all?'All '+n+' styles on. Maximum variety!':n+' style'+(n>1?'s':'')+' picked. Nice mix.'):'Pick as many styles as you like. More styles, more variety.';tp.classList.remove('bump');void tp.offsetWidth;tp.classList.add('bump')}const c=$('#sx-cont');if(c)c.classList.toggle('dis',!n)}
function resetFlow(full){SX.sets=[];SX.view=0;SX.cursor=0;SX.used={};SX.vn={};SX.cur=null;SX.ed=null;if(full){SX.brief={name:'',type:'',date:'',time:'',place:'',desc:'',contact:'',hash:'',tag:'',sub:'',cta:'',kind:''};SX.sel=[];SX.tpl=-1;SX.bgs=[];SX.logo=null;SX.look=newLook();SX.edH=[];SX.edI=0;SX.more=false;SX.ratio='3/4';SX.n=4}}
function saveLib(d){if(SX.lib.includes(d)){persist();return false}const snap=clone(d);if(d.lid){const i=SX.lib.findIndex(x=>x.lid==d.lid);if(i>-1){snap.lid=d.lid;SX.lib[i]=snap;persist();return false}}d.lid=snap.lid='L'+Date.now();SX.lib.unshift(snap);persist();return true}

/* ---------- uploads ---------- */
function shrink(file,max,type){return new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=no;fr.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL(type,.86))};im.src=fr.result};fr.readAsDataURL(file)})}
function fileInput(id,multi,fn){let i=$('#'+id);if(!i){i=document.createElement('input');i.type='file';i.id=id;i.accept='image/*';i.multiple=!!multi;i.hidden=true;i.addEventListener('change',async e=>{const fs=[...e.target.files].filter(f=>/^image\//.test(f.type));e.target.value='';if(fs.length)try{await fn(fs)}catch(x){toast("Couldn't read that image")}});$('#app').appendChild(i)}return i}
const bgIn=()=>fileInput('sx-bgf',true,async fs=>{for(const f of fs)SX.bgs.push({id:Date.now()+Math.random().toString(36).slice(2,6),url:await shrink(f,1600,'image/jpeg'),name:f.name.replace(/\.[^.]+$/,'')});const m=$('#sx-media');if(m)m.innerHTML=mediaHTML();toast(fs.length+' background'+(fs.length>1?'s':'')+' added');if(S.name=='sedit'&&SX.ed){const b=SX.bgs[SX.bgs.length-1];SX.ed.bg={type:'image',url:b.url,name:b.name,key:'i:'+b.id};go('sedit',true);setTimeout(()=>{const p=$('[data-pnl=img]');p&&p.classList.add('open')},60)}});
const logoIn=()=>fileInput('sx-logof',false,async fs=>{SX.logo=await shrink(fs[0],600,'image/png');SX.sets.forEach(s=>s.forEach(d=>d.logo.on=d.logo.on||true));const m=$('#sx-media');if(m)m.innerHTML=mediaHTML();if(S.name=='sedit'&&SX.ed){SX.ed.logo.on=true;go('sedit',true)}toast('Logo added')});
bgIn();logoIn();

/* ====================================================================
   PARITY MODULE 1: look & finish, per-role fonts, font picker, sheets
   ==================================================================== */
const ACT={},INP={};
const TT=()=>S.name=='slook'?SX.look:SX.ed;
function refreshT(){S.name=='slook'?refreshLook():refreshEd()}
Object.assign(P,{undo:'M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3',redo:'M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3'});
const MAXL={tag:80,heading:120,sub:120,body:400,cta:50,hashtag:60,footer:100,contact:80};
const TAGP=['BREAKING','NEW','EXCLUSIVE','LIMITED','LIVE','SALE'];
const ROLES=[['h','Big text','Headline and big numbers'],['s','Medium text','Sub-headline'],['b','Small text','Body, details and footer'],['t','Label & button','Top label and call to action']];
const OPTS=[['cta','Show CTA button'],['hash','Show hashtag'],['footer','Show footer bar'],['deco','Decorative elements'],['label','Show style label'],['logo','Show logo on designs'],['wm','Watermark']];
const loadedF={};
function ensureFont(n){if(!n||loadedF[n])return;loadedF[n]=1;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(n).replace(/%20/g,'+')+':wght@400;700&display=swap';document.head.appendChild(l)}
const fcss=n=>{const f=ALL_FONTS.find(x=>x.name==n);return f?f.css:"'"+n+"', sans-serif"};

/* ---------- sheets ---------- */
function sheet(id,html){let sh=$('#'+id);if(!sh){sh=document.createElement('div');sh.id=id;sh.className='sx-sheet';$('#app').appendChild(sh)}sh.innerHTML='<div class="bd" data-sx="shx"></div><div class="pn">'+html+'</div>';requestAnimationFrame(()=>sh.classList.add('on'));return sh}
const shClose=()=>$$('.sx-sheet').forEach(x=>x.classList.remove('on'));
ACT.shx=shClose;

/* ---------- shared control fragments ---------- */
const rng2=(l,k,min,max,v,auto)=>'<div class="sx-rgr"><span>'+l+'</span><input type="range" data-sxr="'+k+'" min="'+min+'" max="'+max+'" value="'+v+'"><span id="rv-'+k+'">'+(auto&&!v?'Auto':v)+'</span></div>';
const gp=(title,sub,body,open)=>'<div class="sx-gp '+(open?'open':'')+'"><button class="sx-gh" data-sx="gp"><span><b>'+title+'</b><small>'+sub+'</small></span>'+ic('chev')+'</button><div class="sx-gb">'+body+'</div></div>';
ACT.gp=b=>b.parentElement.classList.toggle('open');
function colorsHTML(T,L){
 const sw=(c,a)=>'<button class="sx-sw '+(T.accent==c?'on':'')+(a?' auto':'')+'" data-sx="acc" data-a="'+c+'" style="'+(a?'':'background:'+c)+'" aria-label="'+(a?'Auto':c)+'">'+(a?'A':'')+'</button>';
 return '<div class="sx-sws">'+(L?sw('',1):'')+ACCENT_COLORS.map(c=>sw(c)).join('')+'</div>'+
 '<label class="sx-cust"><span>Custom colour</span><input type="color" data-sxi="cust" value="'+(/^#[0-9a-f]{6}$/i.test(T.accent)?T.accent:'#ff3cac')+'"></label>'+
 '<div class="sx-sub">Colour palettes</div><div class="sx-pls">'+COLOR_PALETTES.map((p,i)=>'<button class="sx-pl" data-sx="pal" data-a="'+i+'"><b>'+esc(p.name)+'</b><span>'+p.colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span></button>').join('')+'</div>'}
function fontsHTML(T){
 const rows=ROLES.map(r=>{const n=T.fonts[r[0]];return'<button class="sx-fr" data-sx="fpick" data-a="'+r[0]+'"><span><b>'+r[1]+'</b><small>'+r[2]+'</small></span><span class="fv" data-fv="'+r[0]+'" style="'+(n?'font-family:'+esc(fcss(n)):'')+'">'+(n?esc(n):'Auto')+'</span>'+ic('chev')+'</button>'}).join('');
 const pairs=FONT_PAIRS.map(p=>'<button class="sx-fp" data-sx="fpair" data-a="'+p.id+'"><i style="font-family:'+esc(p.displayCSS)+'">'+esc(p.preview)+'</i><em style="font-family:'+esc(p.bodyCSS)+'">'+esc(p.previewBody)+'</em><small>'+esc(p.name)+'</small></button>').join('');
 return rows+'<div class="sx-sub">Font pairs (sets all four at once)</div><div class="sx-fps">'+pairs+'</div><button class="chip" data-sx="fauto" style="margin-top:10px">Reset to auto</button>'}
function effectsHTML(T,L){
 return rng2('Overlay darkness','ov',L?0:10,98,T.ov,L)+rng2('Text size','ts',60,150,T.ts)+rng2('Vignette','vig',0,100,T.vig)+rng2('Grain','noise',0,100,T.noise)+
 '<div class="sx-sub">Border</div><div class="sx-chips" data-grp>'+BORDERS.map(b=>'<button class="chip '+(T.border==b?'on':'')+'" data-sx="border" data-a="'+b+'">'+(b=='dash'?'dashed':b)+'</button>').join('')+'</div>'}
function elemsHTML(T){return OPTS.map(o=>'<button class="sx-tgl" data-sx="opt" data-a="'+o[0]+'"><span>'+o[1]+'</span><span class="sw3 '+(T.opts[o[0]]?'on':'')+'"></span></button>').join('')}
function ratioHTML(T,L){return'<div class="sx-chips" data-grp>'+RATIOS.map(r=>'<button class="chip '+((L?SX.ratio:T.ratio)==r[0]?'on':'')+'" data-sx="'+(L?'lratio':'edratio')+'" data-a="'+r[0]+'">'+r[1]+'</button>').join('')+'</div>'}
function bgPickHTML(){
 const keys=SX.look.bgs;const sw=g=>'<button class="sx-sw sq '+(keys.includes(g.key)?'on':'')+'" data-sx="lbg" data-a="'+g.key+'" style="background:'+esc(g.css)+'" aria-label="'+esc(g.name)+'"></button>';
 const pat=p=>'<button class="sx-sw sq '+(keys.includes(p.key)?'on':'')+'" data-sx="lbg" data-a="'+p.key+'" style="'+esc(p.css)+'" aria-label="'+esc(p.name)+'"></button>';
 return'<p class="xs" style="margin-bottom:8px">Tap any to use them as backgrounds. Pick several to mix. Leave empty and Plixie chooses for you.</p><div class="sx-sub" style="margin-top:4px">Gradients</div><div class="sx-sws">'+Object.keys(BRAND).map(id=>sw(gBg(id))).join('')+GRADIENTS.map(g=>sw(gBg(g.id))).join('')+'</div><div class="sx-sub">Patterns</div><div class="sx-sws">'+PATTERNS.map(p=>pat(pBg(p.id))).join('')+'</div>'+
 '<div class="sx-sub">Your photos</div>'+(SX.bgs.length?'<div class="sx-th" id="sx-lkmedia">'+mediaHTML()+'</div>':'<p class="xs" id="sx-lkmedia">None added yet.</p>')+
 '<div class="sx-ups" style="margin-top:10px"><button data-sx="addbg">'+ic('img')+'Add photos</button></div>'}

/* ---------- look & finish screen ---------- */
function lookPrevDesign(){const d=previewStyle(SX.sel[0]||'modern-clean');d.mas=SX.mas;return d}
function lookHTML(){const d=lookPrevDesign(),[ra,rb]=SX.ratio.split('/').map(Number),w=Math.min(150,Math.round(200*ra/rb)),L=SX.look;
 return hdr(0,'Look & finish',false)+'<div class="sc sx-sc"><div class="sx-lkp"><div class="pw sx-prev" id="sx-lkbox" data-pw style="width:'+w+'px;aspect-ratio:'+SX.ratio.replace('/',' / ')+'"><div class="pw-in" id="sx-lkprev">'+posterHTML(d)+'</div></div></div>'+
 '<p class="sm" style="margin:2px 0 10px">Everything here applies to every design Plixie generates. You can still fine-tune each design afterwards.</p>'+
 gp('Fonts','Pick a different font for big text, small text and more',fontsHTML(L),true)+
 gp('Colours','Accent colour and palettes',colorsHTML(L,true))+
 gp('Overlay, border & effects','Darkness, border, vignette, grain, text size',effectsHTML(L,true))+
 gp('Backgrounds','Gradients, patterns and your own photos',bgPickHTML())+
 gp('Elements','Choose what shows on each design',elemsHTML(L)+'<button class="sx-tgl" data-sx="gmas"><span>Plixie sticker</span><span class="sw3 '+(SX.mas?'on':'')+'" id="sx-gmas"></span></button>')+
 gp('Format','Poster shape',ratioHTML(L,true))+
 '</div><div class="sx-foot"><button class="btn lm" data-back>Done</button></div>'}
function refreshLook(){const p=$('#sx-lkprev');if(!p)return;p.innerHTML=posterHTML(lookPrevDesign());const b=$('#sx-lkbox'),[ra,rb]=SX.ratio.split('/').map(Number);b.style.aspectRatio=SX.ratio.replace('/',' / ');b.style.width=Math.min(150,Math.round(200*ra/rb))+'px'}
R.slook=lookHTML;
ACT.tolook=()=>go('slook');
ACT.gmas=()=>{SX.mas=!SX.mas;$('#sx-gmas').classList.toggle('on',SX.mas);refreshLook()};
ACT.lratio=(b,v)=>{SX.ratio=v;grpOn(b);refreshLook()};
ACT.lbg=(b,v)=>{const k=SX.look.bgs,i=k.indexOf(v);i>-1?k.splice(i,1):k.push(v);b.classList.toggle('on',i<0);refreshLook()};
ACT.opt=(b,v)=>{const T=TT();T.opts[v]=!T.opts[v];b.querySelector('.sw3').classList.toggle('on',T.opts[v]);refreshT()};
ACT.pal=(b,v)=>{const p=COLOR_PALETTES[+v];TT().accent=p.colors[0];$$('[data-sx=acc]').forEach(x=>x.classList.toggle('on',x.dataset.a==p.colors[0]));refreshT();toast('\u201C'+p.name+'\u201D palette applied')};
INP.cust=t=>{TT().accent=t.value;$$('[data-sx=acc]').forEach(x=>x.classList.remove('on'));refreshT()};

/* ---------- fonts ---------- */
function syncFonts(){const T=TT();if(!T)return;$$('[data-fv]').forEach(e=>{const n=T.fonts[e.dataset.fv];e.textContent=n||'Auto';e.style.fontFamily=n?fcss(n):''})}
ACT.fpair=(b,v)=>{const p=FONT_PAIRS.find(x=>x.id==v),T=TT();T.fonts={h:p.displayFont,s:p.bodyFont,b:p.bodyFont,t:p.bodyFont};[p.displayFont,p.bodyFont].forEach(ensureFont);syncFonts();refreshT();toast('\u201C'+p.name+'\u201D fonts applied')};
ACT.fauto=()=>{TT().fonts={h:'',s:'',b:'',t:''};syncFonts();refreshT();toast('Back to each style\u2019s own fonts')};
let fpRole='h',fpCat='All',fpQ='';
function fpRender(){const l=$('#fp-list');if(!l)return;const T=TT(),cur=T&&T.fonts[fpRole];const q=fpQ.toLowerCase();
 const list=ALL_FONTS.filter(f=>(fpCat=='All'||f.category==fpCat)&&(!q||f.name.toLowerCase().includes(q)||f.category.toLowerCase().includes(q)));
 l.innerHTML=list.length?list.map(f=>'<button class="sx-fi '+(cur==f.name?'on':'')+'" data-sx="fpset" data-a="'+esc(f.name)+'"><i style="font-family:'+esc(f.css)+'">'+esc(f.preview)+'</i><span>'+esc(f.name)+'<small>'+esc(f.category)+'</small></span></button>').join(''):'<p class="sm" style="padding:20px 0;text-align:center">No fonts match that search.</p>';
 $$('#fp-cats .chip').forEach(c=>c.classList.toggle('on',c.dataset.a==fpCat))}
ACT.fpick=(b,v)=>{fpRole=v;fpCat='All';fpQ='';const r=ROLES.find(x=>x[0]==v);
 sheet('sxfp','<div class="sx-sh-h"><h3 class="h3">'+r[1]+' font</h3><button class="ib" data-sx="shx" aria-label="Close">'+ic('x')+'</button></div><input class="fld2" data-sxi="fpq" placeholder="Search fonts..." style="margin:8px 0 10px"><div class="sx-chips" id="fp-cats" style="margin:0 0 10px;flex-wrap:nowrap;overflow-x:auto">'+['All'].concat([...new Set(ALL_FONTS.map(f=>f.category))]).map(c=>'<button class="chip" style="flex:none" data-sx="fpcat" data-a="'+c+'">'+c+'</button>').join('')+'</div><div class="sx-fl2" id="fp-list"></div>');
 fpRender()};
ACT.fpcat=(b,v)=>{fpCat=v;fpRender()};
INP.fpq=t=>{fpQ=t.value;fpRender()};
ACT.fpset=(b,v)=>{const T=TT();T.fonts[fpRole]=v;ensureFont(v);syncFonts();refreshT();shClose();toast(v+' selected')};

/* ---------- misc helpers shared by later modules ---------- */
const numId=id=>+String(id).replace(/\D/g,'')||0;
const curSet=()=>S.name=='smore'?SX.sets[SX.view]:SX.sets[0];

/* ====================================================================
   PARITY MODULE 2: edit, results tools, detail nav, export extras,
   library tabs, history, undo/redo, tag presets, style search
   ==================================================================== */
const rw3=(i,c,l,s,p)=>rw(i,c,l,s,'data-sx="pn" data-a="'+p+'"');
function editHTML(){const d=SX.ed;if(!d)return hdr(0,'Flyer Flash')+'<div class="sc sx-sc"></div>';
 const [ra,rb]=d.ratio.split('/').map(Number),w=Math.min(230,Math.round(290*ra/rb));
 const F=[['tag','Top label'],['heading','Headline'],['sub','Sub-headline'],['body','Body text'],['cta','Call to action'],['hashtag','Handle or hashtag'],['footer','Date, time & place'],['contact','Contact']];
 const txt=F.map(f=>{const v=d.content[f[0]]||'';return'<div class="sx-lblr"><span>'+f[1]+'</span><span class="cc" data-cc="'+f[0]+'">'+v.length+'/'+MAXL[f[0]]+'</span></div>'+(f[0]=='body'?'<textarea class="fld2" data-sxf="body" maxlength="400" placeholder="'+f[1]+'">'+esc(v)+'</textarea>':'<input class="fld2" data-sxf="'+f[0]+'" maxlength="'+MAXL[f[0]]+'" placeholder="'+f[1]+'" value="'+esc(v)+'">')+(f[0]=='tag'?'<div class="sx-chips" style="margin:-2px 0 10px">'+TAGP.map(t=>'<button class="chip" data-sx="tagp" data-a="'+t+'">'+t+'</button>').join('')+'</div>':'')}).join('');
 const swb=SX.bgs.map(b=>'<button class="sx-sw sq '+(d.bg.key=='i:'+b.id?'on':'')+'" data-sx="bg" data-a="i:'+b.id+'" style="background-image:url('+b.url+')" aria-label="'+esc(b.name)+'"></button>').join('')+
  Object.keys(BRAND).map(id=>gBg(id)).map(g=>'<button class="sx-sw sq '+(d.bg.key==g.key?'on':'')+'" data-sx="bg" data-a="'+g.key+'" style="background:'+g.css+'" aria-label="'+esc(g.name)+'"></button>').join('')+
  GRADIENTS.map(g=>'<button class="sx-sw sq '+(d.bg.key=='g:'+g.id?'on':'')+'" data-sx="bg" data-a="g:'+g.id+'" style="background:'+g.css+'" aria-label="'+esc(g.name)+'"></button>').join('')+
  PATTERNS.map(p=>'<button class="sx-sw sq '+(d.bg.key=='p:'+p.id?'on':'')+'" data-sx="bg" data-a="p:'+p.id+'" style="'+esc(p.css)+'" aria-label="'+esc(p.name)+'"></button>').join('');
 const logo=SX.logo?'<div class="sx-sub">Logo</div><div class="sx-chips" data-grp><button class="chip '+(d.logo.on?'on':'')+'" data-sx="logotog">'+(d.logo.on?'Shown':'Hidden')+'</button>'+LPOS.map(p=>'<button class="chip '+(d.logo.pos==p?'on':'')+'" data-sx="lpos" data-a="'+p+'">'+p.replace('-',' ')+'</button>').join('')+'</div>'+rng2('Logo size','lsize',5,60,d.logo.size)+rng2('Logo opacity','lop',10,100,d.logo.op):'';
 const stick='<div class="sx-sub">Plixie sticker</div><div class="sx-chips" data-grp><button class="chip '+(d.mas?'on':'')+'" data-sx="mastog">'+(d.mas?'On':'Off')+'</button>'+[['tl','Top left'],['tr','Top right'],['bl','Bottom left'],['br','Bottom right']].map(p=>'<button class="chip '+(d.mp==p[0]?'on':'')+'" data-sx="mpos" data-a="'+p[0]+'">'+p[1]+'</button>').join('')+'</div>';
 const tune=rng2('Brightness','fb',30,200,d.fx.b)+rng2('Contrast','fc',30,200,d.fx.c)+rng2('Saturation','fs',0,250,d.fx.s)+rng2('Blur','fbl',0,20,d.fx.bl);
 return'<div class="sx-top"><button class="ib" data-back aria-label="Back">'+ic('back')+'</button><div class="sx-ttl">Edit design</div><button class="ib dis" id="sx-undo" data-sx="undo" aria-label="Undo">'+ic('undo')+'</button><button class="ib dis" id="sx-redo" data-sx="redo" aria-label="Redo">'+ic('redo')+'</button></div>'+
 '<div class="sc sx-sc"><div class="pw sx-prev" id="sx-prevbox" data-pw style="width:'+w+'px;aspect-ratio:'+d.ratio.replace('/',' / ')+'"><div class="pw-in" id="sx-edprev">'+posterHTML(d)+'</div></div>'+
 '<div class="sx-qe">Quick edits</div><div class="grp">'+
 rw3('pen',0,'Change text','Headline, details, label and more','text')+'<div class="sx-pn" data-pnl="text">'+txt+'</div>'+
 rw3('img',1,'Swap image','Photos, gradients and patterns','img')+'<div class="sx-pn" data-pnl="img"><div class="sx-ups" style="margin-bottom:10px"><button data-sx="addbg2">'+ic('img')+'Upload a photo</button></div><div class="sx-sws">'+swb+'</div></div>'+
 rw3('palette',2,'Adjust colours','Accent colour and palettes','col')+'<div class="sx-pn" data-pnl="col">'+colorsHTML(d,false)+'</div>'+
 rw3('tag',3,'Fonts','Different fonts for big and small text','font')+'<div class="sx-pn" data-pnl="font">'+fontsHTML(d)+'</div>'+
 rw3('sliders',0,'Overlay, border & effects','Darkness, border, vignette, grain, text size','fx')+'<div class="sx-pn" data-pnl="fx">'+effectsHTML(d,false)+'</div>'+
 rw3('layers',1,'Elements','CTA, hashtag, footer, label, sticker, logo','opt')+'<div class="sx-pn" data-pnl="opt">'+elemsHTML(d)+stick+logo+'</div>'+
 rw3('eye',2,'Image tuning','Brightness, contrast, saturation, blur','tune')+'<div class="sx-pn" data-pnl="tune">'+tune+'</div>'+
 rw3('grid',3,'Format','Poster shape','fmt')+'<div class="sx-pn" data-pnl="fmt">'+ratioHTML(d,false)+'</div>'+
 rw3('refresh',0,'Regenerate','Try new colours and background','regen')+'</div></div>'+
 '<div class="sx-foot"><div class="sx-two" style="width:100%"><button class="btn ol" data-back>Back</button><button class="btn lm" data-sx="apply">Apply</button></div></div>'}
/* undo / redo for the edit screen */
let edT;
function syncUR(){const u=$('#sx-undo'),r=$('#sx-redo');if(u)u.classList.toggle('dis',SX.edI<=0);if(r)r.classList.toggle('dis',SX.edI>=SX.edH.length-1)}
function pushEdSoon(){clearTimeout(edT);edT=setTimeout(()=>{if(!SX.ed)return;const j=JSON.stringify(SX.ed);if(SX.edH[SX.edI]===j)return;SX.edH=SX.edH.slice(0,SX.edI+1);SX.edH.push(j);if(SX.edH.length>60)SX.edH.shift();SX.edI=SX.edH.length-1;syncUR()},350)}
function reEd(){const o=$('.sx-pn.open'),id=o&&o.dataset.pnl;go('sedit',true);setTimeout(()=>{if(id){const p=$('[data-pnl="'+id+'"]');p&&p.classList.add('open')}syncUR()},40)}
ACT.undo=()=>{if(SX.edI>0){clearTimeout(edT);SX.edI--;SX.ed=JSON.parse(SX.edH[SX.edI]);reEd()}};
ACT.redo=()=>{if(SX.edI<SX.edH.length-1){clearTimeout(edT);SX.edI++;SX.ed=JSON.parse(SX.edH[SX.edI]);reEd()}};
ACT.tagp=(b,v)=>{if(S.name=='sedit'&&SX.ed){SX.ed.content.tag=v;const i=$('[data-sxf=tag]');if(i)i.value=v;const c=$('[data-cc=tag]');if(c)c.textContent=v.length+'/'+MAXL.tag;refreshEd()}else{SX.brief.tag=v;const i=$('[data-sxb=tag]');if(i)i.value=v}};

/* ---------- results grid tools ---------- */
const bundle2=()=>'<div class="sx-links"><button data-sx="expall">'+ic('dl')+'Export all</button><button data-sx="tolook">'+ic('sliders')+'Look</button><button data-sx="restyle">'+ic('grid')+'Styles</button><button data-go="home">'+ic('home')+'Home</button></div>';
const tbHTML=()=>'<div class="sx-tb"><div class="vw"><span>View</span>'+[1,2,3].map(c=>'<button class="'+(SX.cols==c?'on':'')+'" data-sx="cols" data-a="'+c+'">'+c+'</button>').join('')+'</div><button data-sx="shuf">'+ic('refresh')+'Shuffle</button><button data-sx="sort">'+ic('sliders')+'Sort</button><button data-sx="clr" class="dg">'+ic('trash')+'Clear</button></div>';
function gridHTML(set){return'<div class="sx-grid" style="grid-template-columns:repeat('+SX.cols+',minmax(0,1fr))">'+set.map(d=>{const st=STY[d.style];return'<div class="sx-rc" data-sx="open" data-a="'+d.id+'">'+pw(d)+'<div class="cap"><span><b>'+esc(st.name)+'</b>'+(SX.cols<3?'<small>'+esc(vibeOf(d.style).n)+'</small>':'')+'</span><button class="hb '+(SX.fav[d.id]?'on':'')+'" data-sx="fav" data-a="'+d.id+'" aria-label="Favourite">'+ic('heart')+'</button><button class="hb" data-sx="cmenu" data-a="'+d.id+'" aria-label="More">'+ic('more')+'</button></div></div>'}).join('')+'</div>'}
function resultsHTML(){const set=SX.sets[0]||[];
 return hdr(3)+'<div class="sc sx-sc"><h2 class="h2 sx-h">Your designs</h2><p class="sm" style="margin-bottom:12px">Here are some variations for your event.<br>Pick your favourite or generate more.</p>'+tbHTML()+gridHTML(set)+
 '<div style="margin-top:18px">'+cntBar()+'</div><button class="btn ol" data-sx="more2" style="margin-top:12px">'+ic('refresh')+' Generate more designs</button>'+bundle2()+'</div>'}
function moreHTML(){const set=SX.sets[SX.view]||SX.sets[SX.sets.length-1]||[];
 return hdr(3)+'<div class="sc sx-sc"><h2 class="h2 sx-h">More designs for you</h2><p class="sm" style="margin-bottom:12px">Here are a few more directions.</p>'+
 '<div class="sx-sets">'+SX.sets.map((s,i)=>'<button class="chip '+(i==SX.view?'on':'')+'" data-sx="set" data-a="'+i+'">Set '+(i+1)+'</button>').join('')+'</div>'+tbHTML()+gridHTML(set)+
 '<div style="margin-top:18px">'+cntBar()+'</div><button class="btn ol" data-sx="more2" style="margin-top:12px">'+ic('refresh')+' Generate new set</button>'+bundle2()+'</div>'}
ACT.cols=(b,v)=>{SX.cols=+v;go(S.name,true)};
ACT.shuf=()=>{const s=curSet();if(!s||s.length<2)return;for(let i=s.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[s[i],s[j]]=[s[j],s[i]]}go(S.name,true);toast('Shuffled')};
ACT.sort=()=>{const s=curSet();if(!s)return;s.sort((a,b)=>numId(a.id)-numId(b.id));go(S.name,true);toast('Back in creation order')};
ACT.clr=()=>{const s=curSet();if(!s||!s.length)return;sheet('sxsh','<h3 class="h3">Clear these designs?</h3><p class="sm" style="margin:6px 0 16px">This removes all '+s.length+' designs in this set. Saved designs stay in your library.</p><div class="sx-two"><button class="btn ol" data-sx="shx">Cancel</button><button class="btn lm" data-sx="clrgo">Clear</button></div>')};
ACT.clrgo=()=>{const i=S.name=='smore'?SX.view:0;SX.sets.splice(i,1);shClose();if(!SX.sets.length){go('sstyle',true);toast('Cleared. Pick styles to start again')}else{SX.view=Math.min(SX.view,SX.sets.length-1);go(SX.view?'smore':'sresults',true);toast('Set cleared')}};
ACT.cmenu=(b,v,ev)=>{ev.stopPropagation();const d=findD(v);if(!d)return;const f=SX.fav[v];
 sheet('sxsh','<h3 class="h3">'+esc(STY[d.style].name)+'</h3><div class="sx-mi">'+[['preview','eye','Preview'],['cexp','dl','Export '+SX.fmt.toUpperCase()],['dup','layers','Duplicate'],['cfav','heart',f?'Remove favourite':'Add to favourites'],['del','trash','Delete']].map(m=>'<button class="'+(m[0]=='del'?'dg':'')+'" data-sx="cm" data-a="'+m[0]+':'+v+'">'+ic(m[1])+m[2]+'</button>').join('')+'</div>')};
ACT.cm=(b,v)=>{const[a,id]=v.split(':'),d=findD(id);shClose();if(!d)return;
 if(a=='preview'){SX.cur=d;go('sdetail')}
 else if(a=='cexp'){toast('Exporting...');exportOne(d).then(()=>toast('Exported')).catch(exportErr)}
 else if(a=='dup'){const s=SX.sets.find(x=>x.includes(d));if(s){const c=clone(d);c.id='d'+(SX.seq++);delete c.lid;s.splice(s.indexOf(d)+1,0,c);go(S.name,true);toast('Duplicated')}}
 else if(a=='cfav'){toggleFav(d);go(S.name,true)}
 else if(a=='del'){const s=SX.sets.find(x=>x.includes(d));if(s){s.splice(s.indexOf(d),1);if(!s.length)SX.sets.splice(SX.sets.indexOf(s),1);if(!SX.sets.length){go('sstyle',true)}else{SX.view=Math.min(SX.view,SX.sets.length-1);go(SX.view?'smore':'sresults',true)}toast('Deleted')}}};
function toggleFav(d){const was=SX.fav[d.id];SX.fav[d.id]=!was;if(!was){SX.favs=SX.favs.filter(x=>x.id!=d.id);const c=clone(d);c.fid=d.id;SX.favs.unshift(c);toast('Added to favourites')}else{SX.favs=SX.favs.filter(x=>x.id!=d.id);toast('Removed from favourites')}persistAll()}

/* ---------- detail with prev / next ---------- */
function listOf(d){return SX.sets.find(s=>s.includes(d))||(SX.lib.includes(d)?SX.lib:SX.favs.includes(d)?SX.favs:[d])}
function detailHTML(){const d=SX.cur;if(!d)return hdr(0,'Design details',false)+'<div class="sc sx-sc"><p class="sm">Nothing selected yet.</p></div>';
 const st=STY[d.style],saved=SX.lib.includes(d)||!!d.lid,L=listOf(d),i=L.indexOf(d);
 return hdr(0,'Design details',false)+'<div class="sc sx-sc">'+(L.length>1?'<div class="sx-nav"><button data-sx="nav" data-a="-1" aria-label="Previous">'+ic('back')+'</button><span>'+(i+1)+' / '+L.length+'</span><button data-sx="nav" data-a="1" aria-label="Next" style="transform:scaleX(-1)">'+ic('back')+'</button></div>':'')+'<div id="sx-big">'+pw(d,'box-shadow:0 20px 50px rgba(0,0,0,.45)')+'</div>'+
 '<div class="sx-acts"><button data-sx="edit">'+ic('pen')+'Edit</button><button data-sx="reroll">'+ic('refresh')+'Regenerate</button><button data-sx="save" class="'+(saved?'on':'')+'">'+ic('bm')+(saved?'Saved':'Save')+'</button><button data-sx="toexport">'+ic('dl')+'Export</button></div>'+
 '<div class="sx-ab"><h4>About this design</h4><div class="r"><span>Style</span><span>'+esc(st.name)+' \u00B7 '+esc(vibeOf(d.style).n)+'</span></div><div class="r"><span>Colours</span><span class="sx-dots">'+hexes(d).map(c=>'<i style="background:'+c+'"></i>').join('')+'</span></div><div class="r"><span>Fonts</span><span>'+esc(fontsOf(d))+'</span></div><div class="r"><span>Background</span><span>'+esc(d.bg.name||'Photo')+'</span></div></div>'+
 '<button class="btn ol" data-sx="save" style="margin-bottom:10px">'+ic('bm')+' '+(saved?'Update in library':'Save to library')+'</button><button class="btn lm" data-sx="toexport">'+ic('dl')+' Export</button><button class="sx-skip" data-go="home" style="display:block;margin:10px auto 0">Back to home</button></div>'}
function fontsOf(d){const F=d.fonts||{};if(F.h||F.s||F.b||F.t){const a=[...new Set([F.h,F.s,F.b,F.t].filter(Boolean))];return a.join(' + ')}const n=NATIVE[(STY[d.style]||{}).class]||{};return(n.h||'Montserrat')+(n.b&&n.b!=n.h?' + '+n.b:'')}
ACT.nav=(b,v)=>{const L=listOf(SX.cur),i=L.indexOf(SX.cur)+(+v);if(i<0||i>=L.length)return;SX.cur=L[i];go('sdetail',true)};
let swX=null;
document.addEventListener('touchstart',e=>{swX=e.target.closest&&e.target.closest('#sx-big')?e.touches[0].clientX:null},{passive:true});
document.addEventListener('touchend',e=>{if(swX==null)return;const dx=e.changedTouches[0].clientX-swX;swX=null;if(Math.abs(dx)>60)ACT.nav(null,dx<0?1:-1)},{passive:true});

/* ---------- export screen extras ---------- */
function exportHTML(){const d=SX.cur;if(!d)return hdr(0,'Save & export',false)+'<div class="sc sx-sc"></div>';
 const [ra,rb]=d.ratio.split('/').map(Number),w=Math.min(210,Math.round(260*ra/rb)),PD=pdims(d.ratio),H=PD[1],PW=PD[0],saved=SX.lib.includes(d)||!!d.lid;
 return hdr(0,'Save & export',false)+'<div class="sc sx-sc" style="text-align:center"><p class="sm" style="margin:4px 0 14px">Your design is ready!</p><div class="pw sx-prev" data-pw style="width:'+w+'px;aspect-ratio:'+d.ratio.replace('/',' / ')+'"><div class="pw-in">'+posterHTML(d)+'</div></div>'+
 '<div class="sx-fl" style="text-align:left;margin-top:6px">Format</div><div class="sx-chips sx-fmt" data-grp style="margin-top:0">'+[['png','PNG'],['jpg','JPG'],['webp','WebP']].map(f=>'<button class="chip '+(SX.fmt==f[0]?'on':'')+'" data-sx="fmt" data-a="'+f[0]+'">'+f[1]+'</button>').join('')+'</div>'+
 '<div class="sx-fl" style="text-align:left;margin-top:14px">Quality <span class="opt-t" id="sx-size">\u00B7 '+PW*SX.scale+' \u00D7 '+H*SX.scale+' px</span></div><div class="sx-chips sx-fmt" data-grp style="margin-top:0">'+[1,2,3,4].map(s=>'<button class="chip '+(SX.scale==s?'on':'')+'" data-sx="scale" data-a="'+s+'" data-h="'+H+'" data-w="'+PW+'">'+s+'\u00D7</button>').join('')+'</div>'+
 '<div class="sx-fl" style="text-align:left;margin-top:14px">File name</div><input class="fld2" data-sxi="prefix" maxlength="40" placeholder="templix-design" value="'+esc(SX.prefix)+'"><div class="sx-chips" style="margin-top:12px"><button class="chip" data-sx="copyimg">'+ic('layers')+' Copy to clipboard</button><button class="chip" data-sx="print">'+ic('dl')+' Print</button></div></div>'+
 '<div class="sx-foot"><button class="btn lm" data-sx="save">'+ic('bm')+' '+(saved?'Update in library':'Save to library')+'</button><button class="btn ol" data-sx="doexport">'+ic('dl')+' Export</button><div class="sx-lnk"><button class="sx-skip" data-sx="share">Share</button><button class="sx-skip" data-go="home">Back to home</button></div></div>'}
INP.prefix=t=>{SX.prefix=t.value.trim()||'templix'};
ACT.copyimg=async()=>{if(!SX.cur)return;try{toast('Copying...');const c=await renderCanvas(SX.cur,2),blob=await new Promise(r=>c.toBlob(r,'image/png'));await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);toast('Copied to clipboard')}catch(e){e&&e.message=='lib'?exportErr(e):toast("Copying isn't supported in this browser")}};
ACT.print=async()=>{if(!SX.cur)return;try{toast('Preparing print...');const c=await renderCanvas(SX.cur,2),u=c.toDataURL('image/png'),f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);const dd=f.contentWindow.document;dd.open();dd.write('<html><body style="margin:0"><img src="'+u+'" style="width:100%"></body></html>');dd.close();const im=dd.querySelector('img');const go2=()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),4000)};im.complete?go2():im.onload=go2}catch(e){exportErr(e)}};

/* ---------- saving with a name ---------- */
function askSave(){const d=SX.cur;if(!d)return;if(SX.lib.includes(d)||d.lid){saveLib(d);persistAll();toast('Library updated.');refreshSaveUI();return}
 sheet('sxsh','<h3 class="h3">Save design project</h3><p class="sm" style="margin:4px 0 12px">Give this project a name so you can find it later.</p><input class="fld2" id="sx-pname" maxlength="60" placeholder="e.g. My Event Poster" value="'+esc(d.pname||d.content.heading||'')+'"><div class="sx-two" style="margin-top:14px"><button class="btn ol" data-sx="shx">Cancel</button><button class="btn lm" data-sx="savego">Save project</button></div>')}
function refreshSaveUI(){if(S.name=='sdetail')go('sdetail',true);else if(S.name=='sexport')go('sexport',true)}
ACT.savego=()=>{const d=SX.cur,n=($('#sx-pname')||{}).value||'';d.pname=n.trim()||d.content.heading||'Untitled';saveLib(d);persistAll();shClose();toast('Saved to your library.');refreshSaveUI()};

/* ---------- persistence, favourites, history ---------- */
function persistAll(){const w=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};w('tx_sx_lib',SX.lib);w('tx_sx_favs',SX.favs.filter(d=>d.bg.type!='image'));w('tx_sx_hist',SX.hist.map(h=>({...h,designs:h.designs.filter(d=>d.bg.type!='image')})).filter(h=>h.designs.length))}
try{const F=JSON.parse(localStorage.getItem('tx_sx_favs')||'[]'),H=JSON.parse(localStorage.getItem('tx_sx_hist')||'[]');if(Array.isArray(F)){SX.favs=F;F.forEach(d=>SX.fav[d.fid||d.id]=true)}if(Array.isArray(H))SX.hist=H}catch(e){}
function recordHistory(set){SX.hist.unshift({id:'H'+Date.now(),t:Date.now(),name:SX.brief.name||'Untitled',n:set.length,designs:clone(set)});SX.hist=SX.hist.slice(0,20);persistAll()}
const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
function projectsHTML(){
 const tab=SX.ltab,n=[SX.lib.length,SX.favs.length,SX.hist.length];if(!n[0]&&!n[1]&&!n[2])return'';
 const card=(d,k)=>'<div class="tp" data-sx="'+k+'" data-a="'+(d.lid||d.id)+'">'+pw(d)+'<b>'+esc(d.pname||d.content.heading||STY[d.style].name)+'</b><span class="xs">'+esc(STY[d.style].name)+'</span>'+(k=='openlib'?'<button class="lmn" data-sx="lmenu" data-a="'+d.lid+'" aria-label="More">'+ic('more')+'</button>':'')+'</div>';
 let body='';
 if(tab=='saved')body=n[0]?'<div class="grid">'+SX.lib.map(d=>card(d,'openlib')).join('')+'</div>':'<p class="sm" style="padding:24px 0;text-align:center">No saved projects yet. Open a design and tap Save.</p>';
 else if(tab=='fav')body=n[1]?'<div class="grid">'+SX.favs.map(d=>card(d,'openfav')).join('')+'</div>':'<p class="sm" style="padding:24px 0;text-align:center">No favourites yet. Tap the heart on any design.</p>';
 else body=n[2]?'<div class="sx-hl">'+SX.hist.map(h=>'<button class="sx-hr" data-sx="hopen" data-a="'+h.id+'"><span><b>'+esc(h.name)+'</b><small>'+h.n+' design'+(h.n>1?'s':'')+' \u00B7 '+ago(h.t)+'</small></span>'+ic('chev')+'</button>').join('')+'</div>':'<p class="sm" style="padding:24px 0;text-align:center">Nothing generated yet.</p>';
 return'<div class="sx-stat"><div><b>'+SX.gen+'</b><span>Generated</span></div><div><b>'+SX.exp+'</b><span>Exported</span></div><div><b>'+n[0]+'</b><span>Saved</span></div></div><div class="sx-chips" style="margin:0 0 14px">'+[['saved','Saved'],['fav','Favorites'],['hist','History']].map((t,i)=>'<button class="chip '+(tab==t[0]?'on':'')+'" data-sx="ltab" data-a="'+t[0]+'">'+t[1]+' '+n[i]+'</button>').join('')+'</div>'+body}
R.library=()=>{let h=oldLib();if(S.lib=='Projects'){const p=projectsHTML();if(p)h=h.replace(/<div class="empty">[\s\S]*?<\/div>/,p)}return h};
ACT.ltab=(b,v)=>{SX.ltab=v;go('library',true)};
ACT.openfav=(b,v)=>{SX.cur=SX.favs.find(d=>(d.lid||d.id)==v);if(SX.cur)go('sdetail')};
ACT.hopen=(b,v)=>{const h=SX.hist.find(x=>x.id==v);if(!h)return;SX.sets=[clone(h.designs)];SX.view=0;go('sresults')};
ACT.lmenu=(b,v,ev)=>{ev.stopPropagation();const d=SX.lib.find(x=>x.lid==v);if(!d)return;sheet('sxsh','<h3 class="h3">'+esc(d.pname||d.content.heading||'Project')+'</h3><div class="sx-mi"><button data-sx="lm" data-a="open:'+v+'">'+ic('eye')+'Open</button><button data-sx="lm" data-a="ren:'+v+'">'+ic('pen')+'Rename</button><button class="dg" data-sx="lm" data-a="del:'+v+'">'+ic('trash')+'Delete</button></div>')};
ACT.lm=(b,v)=>{const[a,id]=v.split(':'),d=SX.lib.find(x=>x.lid==id);if(!d)return;
 if(a=='open'){shClose();SX.cur=d;go('sdetail')}
 else if(a=='ren')sheet('sxsh','<h3 class="h3">Rename project</h3><input class="fld2" id="sx-rn" maxlength="60" style="margin:10px 0 14px" value="'+esc(d.pname||d.content.heading||'')+'"><div class="sx-two"><button class="btn ol" data-sx="shx">Cancel</button><button class="btn lm" data-sx="rngo" data-a="'+id+'">Save</button></div>');
 else{SX.lib=SX.lib.filter(x=>x.lid!=id);persistAll();shClose();go('library',true);toast('Project deleted')}};
ACT.rngo=(b,v)=>{const d=SX.lib.find(x=>x.lid==v);if(d)d.pname=($('#sx-rn')||{}).value.trim()||d.pname;persistAll();shClose();go('library',true);toast('Renamed')};

/* ---------- style step: search, categories, look entry ---------- */
function styleHTML(){
 const n=SX.sel.length,all=n==DESIGN_STYLES.length;
 const sect=VIBES.map(v=>{const full=v.ids.every(i=>SX.sel.includes(i));return'<div class="sx-vsec"><div class="sx-vh"><div><b>'+v.n+'</b><small>'+v.d+'</small></div><button class="chip '+(full?'on':'')+'" data-sx="grp" data-a="'+v.id+'">'+(full?'Clear':'Select all')+'</button></div><div class="sx-sg">'+v.ids.map(id=>'<button class="sx-st '+(SX.sel.includes(id)?'on':'')+'" data-sx="stg" data-a="'+id+'" data-nm="'+esc(STY[id].name.toLowerCase()+' '+STY[id].category)+'">'+pw(previewStyle(id))+'<span class="ck">'+ic('check')+'</span><b>'+esc(STY[id].name)+'</b></button>').join('')+'</div></div>'}).join('');
 const cats=CATEGORIES.filter(c=>c.id!='all').map(c=>{const ids=DESIGN_STYLES.filter(s=>s.category==c.id).map(s=>s.id);return'<button class="chip '+(ids.length&&ids.every(i=>SX.sel.includes(i))?'on':'')+'" data-sx="cat" data-a="'+c.id+'" style="flex:none">'+esc(c.name)+' '+ids.length+'</button>'}).join('');
 return hdr(2)+'<div class="sc sx-sc"><h2 class="h2 sx-h">Choose your styles</h2><p class="sm">Pick one style or many. Select them all for the widest variety, or skip and let Plixie mix them.</p>'+
 '<div class="sx-tip"><img data-px="tip" src="'+PXI('tip')+'" alt=""><div class="b" id="sx-tip">'+(n?(all?'All '+n+' styles on. Maximum variety!':n+' style'+(n>1?'s':'')+' picked. Nice mix.'):'Pick as many styles as you like. More styles, more variety.')+'</div></div>'+
 '<div class="sx-learn"><div><b>Teach Plixie from your references</b><small>'+(window.TXRef&&TXRef.get().refs.length?TXRef.get().refs.length+' reference'+(TXRef.get().refs.length>1?'s':'')+' learned. New designs lean toward their colours and layouts.':'Upload flyers you love. Plixie reads their colours and composition, then favours matching styles.')+'</small><div class="dots">'+(window.TXRef?TXRef.get().pal.map(c=>'<i style="background:'+c+'"></i>').join(''):'')+'</div></div><div style="display:flex;gap:6px"><button class="chip" data-sx="teach">Add references</button>'+(window.TXRef&&TXRef.get().refs.length?'<button class="chip" data-sx="unteach">Reset</button>':'')+'</div></div>'+'<button class="sx-all" data-sx="all"><span class="dot"></span><span><b>Use all '+DESIGN_STYLES.length+' styles</b><small>Mix everything for more variety in your designs</small></span><span class="sw3 '+(all?'on':'')+'" id="sx-allsw"></span></button>'+
 '<button class="sx-all" data-sx="tolook"><span class="dot" style="background:color-mix(in srgb,var(--pur) 30%,transparent)"></span><span><b>Look &amp; finish</b><small>Fonts, colours, border, overlay, backgrounds and more</small></span>'+ic('chev')+'</button>'+
 '<input class="fld2" data-sxi="ssearch" placeholder="Search styles..." style="margin:6px 0 10px"><div class="sx-chips sx-cats">'+cats+'</div>'+sect+'<p class="sm" id="sx-nores" style="display:none;text-align:center;padding:20px 0">No styles match that search.</p></div>'+
 '<div class="sx-foot">'+cntBar()+'<button class="btn lm '+(n?'':'dis')+'" id="sx-cont" data-sx="cont">Generate designs '+ic('arr')+'</button><button class="sx-skip" data-sx="skip">Skip, let Plixie mix styles</button><div class="xs">Step 2 of 3 \u00B7 Choose a style</div></div>'}
INP.ssearch=t=>{const q=t.value.trim().toLowerCase();let any=0;$$('.sx-st').forEach(c=>{const m=!q||c.dataset.nm.includes(q);c.style.display=m?'':'none';if(m)any++});$$('.sx-vsec').forEach(s=>s.style.display=[...s.querySelectorAll('.sx-st')].some(c=>c.style.display!='none')?'':'none');const nr=$('#sx-nores');if(nr)nr.style.display=any?'none':'block'};
ACT.teach=()=>{let f=$('#txref-in');if(!f){f=document.createElement('input');f.type='file';f.accept='image/*';f.multiple=true;f.id='txref-in';f.style.display='none';f.onchange=async()=>{const fs=[...f.files].slice(0,20);let ok=0;for(const x of fs){if(await TXRef.load(x))ok++}f.value='';toast(ok?'Plixie studied '+ok+' reference'+(ok>1?'s':''):'Could not read those images');go('sstyle')};document.body.appendChild(f)}f.click()};
ACT.unteach=()=>{TXRef.clear();toast('Learned references cleared');go('sstyle')};
ACT.cat=(b,v)=>{const ids=DESIGN_STYLES.filter(s=>s.category==v).map(s=>s.id),full=ids.every(i=>SX.sel.includes(i));if(full)SX.sel=SX.sel.filter(i=>!ids.includes(i));else ids.forEach(i=>{if(!SX.sel.includes(i))SX.sel.push(i)});syncSel();$$('.sx-cats .chip').forEach(c=>{const cc=DESIGN_STYLES.filter(s=>s.category==c.dataset.a).map(s=>s.id);c.classList.toggle('on',cc.length>0&&cc.every(i=>SX.sel.includes(i)))})};
function skipHTML(){
 return hdr(2)+'<div class="sc sx-sc" style="text-align:center"><div class="sx-skip-art">'+PXS()+'</div><h1 class="h1" style="margin-top:6px">No worries!</h1><p class="sm" style="margin-top:8px;font-size:14px">We\u2019ll explore a mix of styles<br>for your event.</p><button class="chip" data-sx="tolook" style="margin-top:16px">'+ic('sliders')+' Customise fonts, colours &amp; borders</button></div>'+
 '<div class="sx-foot">'+cntBar()+'<button class="btn lm" data-sx="mix">Continue to generate '+ic('arr')+'</button><div class="xs">Step 2 of 3 \u00B7 Choose a style</div></div>'}

/* ====================================================================
   PARITY MODULE 3: photo editor (brush, eraser, fill, text, crop,
   blur, lighten, darken, filters, adjustments) and Plixie tour
   ==================================================================== */
window.IE_dbg=()=>IE.c?IE.c.width+'x'+IE.c.height+' hist='+IE.hist.length+' hi='+IE.hi:'none';const IE={c:null,x:null,orig:null,hist:[],hi:-1,tool:'brush',color:'#ff3cac',zoom:1,paint:false,lx:0,ly:0,adj:{b:100,c:100,s:100,bl:0,h:0},crop:null,src:null,s:{size:24,op:80,hard:70},t:{text:'Your text',size:48,font:'Bebas Neue',color:'#ffffff'},data:null};
const BRUSHC=['#ffffff','#000000','#ff3cac','#ff0044','#ff6b35','#f9c859','#4ade80','#00f5d4','#2b86c5','#a78bfa','#e879f9','#d7f36a'];
const ITOOLS=[['brush','Brush'],['eraser','Eraser'],['fill','Fill'],['text','Text'],['crop','Crop'],['blur','Blur brush'],['light','Lighten'],['dark','Darken']];
const IFILTERS=['grayscale','sepia','invert','vintage','cold','warm','fade','sharpen','emboss'];
function imgHTML(){
 return'<div class="sx-top"><button class="ib" data-back aria-label="Back">'+ic('back')+'</button><div class="sx-ttl">Photo editor</div><button class="ib" data-sx="iundo" aria-label="Undo">'+ic('undo')+'</button><button class="ib" data-sx="iredo" aria-label="Redo">'+ic('redo')+'</button></div>'+
 '<div class="sc sx-sc"><div class="ie-stage" id="ie-stage"><div class="ie-wrap" id="ie-wrap"><canvas id="ie-c"></canvas><div class="ie-crop" id="ie-crop"></div></div><div class="ie-ph" id="ie-ph"><button class="btn lm" data-sx="iopen" style="width:auto;padding:0 22px">'+ic('img')+' Open a photo</button></div></div>'+
 '<div class="sx-chips ie-row">'+ITOOLS.map(t=>'<button class="chip '+(IE.tool==t[0]?'on':'')+'" data-sx="itool" data-a="'+t[0]+'">'+t[1]+'</button>').join('')+'</div>'+
 '<div class="sx-chips ie-row act">'+[['zin','Zoom +'],['zout','Zoom \u2212'],['fit','Fit'],['rl','Rotate left'],['rr','Rotate right'],['fh','Flip H'],['fv','Flip V']].map(a=>'<button class="chip" data-sx="iact" data-a="'+a[0]+'">'+a[1]+'</button>').join('')+'<button class="chip on" id="ie-cropok" data-sx="iact" data-a="cropok" style="display:none">Apply crop</button></div>'+
 gp('Brush settings','Size, opacity, hardness and colour','<div class="sx-rgr"><span>Size</span><input type="range" data-ie="size" min="2" max="80" value="'+IE.s.size+'"><span id="iev-size">'+IE.s.size+'</span></div><div class="sx-rgr"><span>Opacity</span><input type="range" data-ie="op" min="1" max="100" value="'+IE.s.op+'"><span id="iev-op">'+IE.s.op+'</span></div><div class="sx-rgr"><span>Hardness</span><input type="range" data-ie="hard" min="0" max="100" value="'+IE.s.hard+'"><span id="iev-hard">'+IE.s.hard+'</span></div><div class="sx-sws">'+BRUSHC.map(c=>'<button class="sx-sw '+(IE.color==c?'on':'')+'" data-sx="icol" data-a="'+c+'" style="background:'+c+'" aria-label="'+c+'"></button>').join('')+'</div><label class="sx-cust"><span>Custom colour</span><input type="color" data-ie="color" value="'+IE.color+'"></label>',true)+
 gp('Adjustments','Brightness, contrast, saturation, blur, hue','<div class="sx-rgr"><span>Brightness</span><input type="range" data-ia="b" min="0" max="200" value="'+IE.adj.b+'"><span id="iav-b">'+IE.adj.b+'</span></div><div class="sx-rgr"><span>Contrast</span><input type="range" data-ia="c" min="0" max="200" value="'+IE.adj.c+'"><span id="iav-c">'+IE.adj.c+'</span></div><div class="sx-rgr"><span>Saturation</span><input type="range" data-ia="s" min="0" max="300" value="'+IE.adj.s+'"><span id="iav-s">'+IE.adj.s+'</span></div><div class="sx-rgr"><span>Blur</span><input type="range" data-ia="bl" min="0" max="20" value="'+IE.adj.bl+'"><span id="iav-bl">'+IE.adj.bl+'</span></div><div class="sx-rgr"><span>Hue</span><input type="range" data-ia="h" min="-180" max="180" value="'+IE.adj.h+'"><span id="iav-h">'+IE.adj.h+'</span></div>')+
 gp('Filters','One-tap looks','<div class="sx-chips">'+IFILTERS.map(f=>'<button class="chip" data-sx="ifil" data-a="'+f+'">'+f+'</button>').join('')+'<button class="chip" data-sx="ifil" data-a="reset">Reset all</button></div>')+
 gp('Add text','Pick the Text tool, then tap the photo','<input class="fld2" data-ie="ttext" value="'+esc(IE.t.text)+'" placeholder="Your text"><div class="sx-rgr"><span>Size</span><input type="range" data-ie="tsize" min="12" max="160" value="'+IE.t.size+'"><span id="iev-tsize">'+IE.t.size+'</span></div><select class="fld2" data-ie="tfont">'+ALL_FONTS.map(f=>'<option '+(f.name==IE.t.font?'selected':'')+'>'+esc(f.name)+'</option>').join('')+'</select><label class="sx-cust"><span>Text colour</span><input type="color" data-ie="tcolor" value="'+IE.t.color+'"></label>')+
 '</div><div class="sx-foot"><button class="btn lm" data-sx="iuse">'+ic('img')+' Use as background</button><div class="sx-lnk"><button class="sx-skip" data-sx="iopen">Open photo</button><button class="sx-skip" data-sx="ireset">Reset</button><button class="sx-skip" data-sx="idl">Download</button></div></div>'}
R.simg=imgHTML;
function imgFile(){return fileInput('sx-imgf',false,async fs=>{IE.src=await shrink(fs[0],2000,'image/jpeg');imgLoad()})}
function imgLoad(){if(!IE.src)return;const im=new Image();im.onload=()=>{const c=$('#ie-c');if(!c)return;const k=Math.min(1,1400/Math.max(im.width,im.height));c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);IE.c=c;IE.x=c.getContext('2d',{willReadFrequently:true});IE.x.drawImage(im,0,0,c.width,c.height);IE.orig=IE.x.getImageData(0,0,c.width,c.height);IE.hist=[IE.x.getImageData(0,0,c.width,c.height)];IE.hi=0;IE.adj={b:100,c:100,s:100,bl:0,h:0};IE.zoom=1;showCanvas()};im.src=IE.src}
function showCanvas(){const c=$('#ie-c');if(!c)return;c.style.display='block';const ph=$('#ie-ph');if(ph)ph.style.display='none';applyAdj();zoomSet(IE.zoom)}
function zoomSet(z){IE.zoom=Math.max(.5,Math.min(4,z));const w=$('#ie-wrap');if(w)w.style.width=IE.zoom*100+'%'}
function applyAdj(){const c=$('#ie-c');if(c)c.style.filter='brightness('+IE.adj.b+'%) contrast('+IE.adj.c+'%) saturate('+IE.adj.s+'%) blur('+IE.adj.bl+'px) hue-rotate('+IE.adj.h+'deg)'}
function imgInit(){const c=$('#ie-c');if(!c)return;IE.c=c;if(IE.data){c.width=IE.data.width;c.height=IE.data.height;IE.x=c.getContext('2d',{willReadFrequently:true});IE.x.putImageData(IE.data,0,0);showCanvas()}else{c.style.display='none';IE.x=c.getContext('2d',{willReadFrequently:true})}
 if(IE.pending){IE.src=IE.pending;IE.pending=null;imgLoad()}
 const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.style.touchAction='none';
 c.addEventListener('pointerdown',e=>{if(!IE.orig)return;e.preventDefault();c.setPointerCapture(e.pointerId);const[x,y]=pt(e);IE.paint=true;IE.lx=x;IE.ly=y;
  if(IE.tool=='text'){ieText(x,y);IE.paint=false}else if(IE.tool=='fill'){ieFill(x,y);IE.paint=false}else if(IE.tool=='crop'){IE.crop={x0:x,y0:y,x1:x,y1:y};ieCropUI()}else ieStroke(x,y,x,y)});
 c.addEventListener('pointermove',e=>{if(!IE.paint)return;const[x,y]=pt(e);if(IE.tool=='crop'){IE.crop.x1=x;IE.crop.y1=y;ieCropUI()}else{ieStroke(IE.lx,IE.ly,x,y);IE.lx=x;IE.ly=y}});
 const up=()=>{if(IE.paint){IE.paint=false;if(IE.tool!='crop')iePush()}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
function ieCropUI(){const c=IE.c,cr=IE.crop,box=$('#ie-crop');if(!cr||!box)return;const r=c.getBoundingClientRect(),sx=r.width/c.width,sy=r.height/c.height;box.style.display='block';box.style.left=Math.min(cr.x0,cr.x1)*sx+'px';box.style.top=Math.min(cr.y0,cr.y1)*sy+'px';box.style.width=Math.abs(cr.x1-cr.x0)*sx+'px';box.style.height=Math.abs(cr.y1-cr.y0)*sy+'px';const ok=$('#ie-cropok');if(ok)ok.style.display=''}
function iePush(){const x=IE.x,c=IE.c;IE.hist=IE.hist.slice(0,IE.hi+1);IE.hist.push(x.getImageData(0,0,c.width,c.height));if(IE.hist.length>30)IE.hist.shift();IE.hi=IE.hist.length-1;IE.data=IE.hist[IE.hi]}
function ieRestore(){const d=IE.hist[IE.hi];IE.c.width=d.width;IE.c.height=d.height;IE.x.putImageData(d,0,0);IE.data=d}
function ieStroke(x1,y1,x2,y2){const x=IE.x,t=IE.tool,s=IE.s,size=s.size;
 if(t=='brush'){x.globalAlpha=s.op/100;x.strokeStyle=IE.color;x.lineWidth=size;x.lineCap='round';x.lineJoin='round';
  if(s.hard<50){const g=x.createRadialGradient(x2,y2,0,x2,y2,size/2);g.addColorStop(0,IE.color);g.addColorStop(1,'transparent');x.fillStyle=g;x.beginPath();x.arc(x2,y2,size/2,0,Math.PI*2);x.fill()}else{x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()}x.globalAlpha=1}
 else if(t=='eraser'){x.globalCompositeOperation='destination-out';x.strokeStyle='#000';x.lineWidth=size;x.lineCap='round';x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();x.globalCompositeOperation='source-over'}
 else if(t=='blur'){x.save();x.filter='blur(4px)';x.drawImage(IE.c,x2-size/2,y2-size/2,size,size,x2-size/2,y2-size/2,size,size);x.restore()}
 else if(t=='light'||t=='dark'){const a=t=='light'?10:-10,w=Math.max(1,Math.round(size)),px=Math.max(0,Math.round(x2-size/2)),py=Math.max(0,Math.round(y2-size/2)),cw=Math.min(w,IE.c.width-px),ch=Math.min(w,IE.c.height-py);if(cw<1||ch<1)return;const id=x.getImageData(px,py,cw,ch),d=id.data;for(let i=0;i<d.length;i+=4){d[i]=Math.max(0,Math.min(255,d[i]+a));d[i+1]=Math.max(0,Math.min(255,d[i+1]+a));d[i+2]=Math.max(0,Math.min(255,d[i+2]+a))}x.putImageData(id,px,py)}}
function ieText(px,py){const x=IE.x,t=IE.t;ensureFont(t.font);x.font=t.size+"px '"+t.font+"', sans-serif";x.fillStyle=t.color;x.fillText(t.text||'Your text',px,py);iePush()}
function ieFill(px,py){const x=IE.x,c=IE.c,id=x.getImageData(0,0,c.width,c.height),d=id.data,W=c.width,H=c.height,col=IE.color,r=parseInt(col.slice(1,3),16),g=parseInt(col.slice(3,5),16),b=parseInt(col.slice(5,7),16),sx=Math.round(px),sy=Math.round(py),ti=(sy*W+sx)*4,tr=d[ti],tg=d[ti+1],tb=d[ti+2],tol=36;if(Math.abs(tr-r)<2&&Math.abs(tg-g)<2&&Math.abs(tb-b)<2)return;const st=[[sx,sy]],seen=new Uint8Array(W*H);
 while(st.length){const[x0,y0]=st.pop();if(x0<0||x0>=W||y0<0||y0>=H)continue;const k=y0*W+x0;if(seen[k])continue;const i=k*4;if(Math.abs(d[i]-tr)>tol||Math.abs(d[i+1]-tg)>tol||Math.abs(d[i+2]-tb)>tol)continue;seen[k]=1;d[i]=r;d[i+1]=g;d[i+2]=b;st.push([x0+1,y0],[x0-1,y0],[x0,y0+1],[x0,y0-1])}
 x.putImageData(id,0,0);iePush()}
function ieFilter(f){const x=IE.x,c=IE.c;if(!IE.orig){toast('Open a photo first');return}
 if(f=='reset'){IE.hist=[IE.orig];IE.hi=0;ieRestore();IE.adj={b:100,c:100,s:100,bl:0,h:0};$$('[data-ia]').forEach(i=>{i.value=i.dataset.ia=='b'||i.dataset.ia=='c'||i.dataset.ia=='s'?100:0;const v=$('#iav-'+i.dataset.ia);if(v)v.textContent=i.value});applyAdj();toast('All filters reset');return}
 const id=x.getImageData(0,0,c.width,c.height),d=id.data,W=c.width,H=c.height;
 if(f=='grayscale')for(let i=0;i<d.length;i+=4){const g=.299*d[i]+.587*d[i+1]+.114*d[i+2];d[i]=d[i+1]=d[i+2]=g}
 else if(f=='sepia')for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2];d[i]=Math.min(255,r*.393+g*.769+b*.189);d[i+1]=Math.min(255,r*.349+g*.686+b*.168);d[i+2]=Math.min(255,r*.272+g*.534+b*.131)}
 else if(f=='invert')for(let i=0;i<d.length;i+=4){d[i]=255-d[i];d[i+1]=255-d[i+1];d[i+2]=255-d[i+2]}
 else if(f=='vintage')for(let i=0;i<d.length;i+=4){d[i]=Math.min(255,d[i]*.9+30);d[i+1]=Math.min(255,d[i+1]*.85+20);d[i+2]=Math.min(255,d[i+2]*.7)}
 else if(f=='cold')for(let i=0;i<d.length;i+=4){d[i]=Math.max(0,d[i]-30);d[i+2]=Math.min(255,d[i+2]+30)}
 else if(f=='warm')for(let i=0;i<d.length;i+=4){d[i]=Math.min(255,d[i]+30);d[i+2]=Math.max(0,d[i+2]-20)}
 else if(f=='fade')for(let i=0;i<d.length;i+=4){d[i]=d[i]*.8+40;d[i+1]=d[i+1]*.8+40;d[i+2]=d[i+2]*.8+40}
 else{const k=f=='sharpen'?[0,-1,0,-1,5,-1,0,-1,0]:[-2,-1,0,-1,1,1,0,1,2],base=f=='sharpen'?0:128,tmp=new Uint8ClampedArray(d);for(let y=1;y<H-1;y++)for(let xx=1;xx<W-1;xx++){const i=(y*W+xx)*4;for(let ch=0;ch<3;ch++){let s=base;for(let ky=-1;ky<=1;ky++)for(let kx=-1;kx<=1;kx++)s+=tmp[((y+ky)*W+(xx+kx))*4+ch]*k[(ky+1)*3+(kx+1)];d[i+ch]=Math.max(0,Math.min(255,s))}}}
 x.putImageData(id,0,0);iePush();toast(f.charAt(0).toUpperCase()+f.slice(1)+' applied')}
function ieBake(){const o=document.createElement('canvas'),k=Math.min(1,1600/Math.max(IE.c.width,IE.c.height));o.width=Math.round(IE.c.width*k);o.height=Math.round(IE.c.height*k);const x=o.getContext('2d');x.filter='brightness('+IE.adj.b+'%) contrast('+IE.adj.c+'%) saturate('+IE.adj.s+'%) blur('+IE.adj.bl+'px) hue-rotate('+IE.adj.h+'deg)';x.drawImage(IE.c,0,0,o.width,o.height);return o}
ACT.imged=(b,v)=>{toast('Photo editing lives in Design Studio');return;if(v){const x=SX.bgs.find(y=>y.id==v);IE.pending=x&&x.url;IE.data=null;IE.orig=null}IE.crop=null;go('simg');setTimeout(imgInit,80)};
ACT.iopen=()=>imgFile().click();
ACT.itool=(b,v)=>{IE.tool=v;grpOn(b);const ok=$('#ie-cropok'),bx=$('#ie-crop');if(v!='crop'){IE.crop=null;if(ok)ok.style.display='none';if(bx)bx.style.display='none'}if(v=='text')toast('Tap the photo where the text should go')};
ACT.icol=(b,v)=>{IE.color=v;$$('[data-sx=icol]').forEach(x=>x.classList.toggle('on',x===b));const ci=$('[data-ie=color]');if(ci)ci.value=v};
ACT.iundo=()=>{if(IE.hi<=0){toast('Nothing to undo');return}IE.hi--;ieRestore()};
ACT.iredo=()=>{if(IE.hi>=IE.hist.length-1){toast('Nothing to redo');return}IE.hi++;ieRestore()};
ACT.ifil=(b,v)=>ieFilter(v);
ACT.ireset=()=>{if(!IE.orig){toast('Open a photo first');return}ieFilter('reset')};
ACT.iact=(b,v)=>{if(!IE.orig){toast('Open a photo first');return}const c=IE.c,x=IE.x;
 if(v=='zin')zoomSet(IE.zoom*1.25);else if(v=='zout')zoomSet(IE.zoom/1.25);else if(v=='fit')zoomSet(1);
 else if(v=='rl'||v=='rr'){const deg=v=='rl'?-90:90,w=c.width,h=c.height,src=document.createElement('canvas');src.width=w;src.height=h;src.getContext('2d').drawImage(c,0,0);c.width=h;c.height=w;x.translate(h/2,w/2);x.rotate(deg*Math.PI/180);x.drawImage(src,-w/2,-h/2);x.setTransform(1,0,0,1,0,0);iePush()}
 else if(v=='fh'||v=='fv'){const w=c.width,h=c.height,src=document.createElement('canvas');src.width=w;src.height=h;src.getContext('2d').drawImage(c,0,0);x.clearRect(0,0,w,h);x.save();if(v=='fh'){x.translate(w,0);x.scale(-1,1)}else{x.translate(0,h);x.scale(1,-1)}x.drawImage(src,0,0);x.restore();iePush()}
 else if(v=='cropok'&&IE.crop){const cr=IE.crop,rx=Math.round(Math.min(cr.x0,cr.x1)),ry=Math.round(Math.min(cr.y0,cr.y1)),rw=Math.round(Math.abs(cr.x1-cr.x0)),rh=Math.round(Math.abs(cr.y1-cr.y0));if(rw<8||rh<8){toast('Drag a bigger area to crop');return}const id=x.getImageData(rx,ry,rw,rh);c.width=rw;c.height=rh;x.putImageData(id,0,0);IE.crop=null;$('#ie-crop').style.display='none';$('#ie-cropok').style.display='none';iePush();toast('Cropped')}};
ACT.iuse=()=>{if(!IE.orig){toast('Open a photo first');return}const o=ieBake(),url=o.toDataURL('image/jpeg',.9);SX.bgs.push({id:Date.now()+Math.random().toString(36).slice(2,6),url,name:'Edited photo'});toast('Edited photo added as a background');back()};
ACT.idl=()=>{if(!IE.orig){toast('Open a photo first');return}const a=document.createElement('a');a.href=ieBake().toDataURL('image/png');a.download='templix-edited-photo.png';a.click();toast('Photo downloaded')};
INP.ie=t=>{const k=t.dataset.ie,v=t.value;
 if(['size','op','hard'].includes(k)){IE.s[k]=+v;const e=$('#iev-'+k);if(e)e.textContent=v}
 else if(k=='color')IE.color=v;else if(k=='ttext')IE.t.text=v;else if(k=='tsize'){IE.t.size=+v;const e=$('#iev-tsize');if(e)e.textContent=v}else if(k=='tfont'){IE.t.font=v;ensureFont(v)}else if(k=='tcolor')IE.t.color=v};
INP.ia=t=>{IE.adj[t.dataset.ia]=+t.value;const e=$('#iav-'+t.dataset.ia);if(e)e.textContent=t.value;applyAdj()};

/* ---------- Plixie tour ---------- */
const TOUR=[['Hi, I\u2019m Plixie!','I\u2019ll help you design flyers and posters in a few taps. Here\u2019s a quick tour.'],['1. Tell me about it','Type your event, or tap a ready-made template and I\u2019ll fill in everything for you.'],['2. Pick your styles','Choose one style, a few, or all of them for the widest variety. Or skip and I\u2019ll mix them.'],['3. Make it yours','Look & finish lets you set fonts for big and small text, colours, borders, overlay darkness, backgrounds and more.'],['4. Choose how many','Ask for anywhere from 1 to 24 designs, then keep generating new sets until you love one.'],['5. Edit and export','Tweak text, colours and fonts on any design, then save it, export it or share it.']];
let tourI=0;
function tourShow(){const t=TOUR[tourI];sheet('sxtour','<div class="sx-tour"><div class="tp-art">'+PXS()+'</div><div class="tp-dots">'+TOUR.map((x,i)=>'<i class="'+(i==tourI?'on':'')+'"></i>').join('')+'</div><h3 class="h3">'+t[0]+'</h3><p class="sm" style="margin:6px 0 16px">'+t[1]+'</p><div class="sx-two"><button class="btn ol" data-sx="tourx">'+(tourI==TOUR.length-1?'Close':'Skip tour')+'</button><button class="btn lm" data-sx="tourn">'+(tourI==TOUR.length-1?'Let\u2019s go':'Next')+'</button></div></div>')}
ACT.tour=()=>{tourI=0;tourShow()};
ACT.tourn=()=>{if(tourI>=TOUR.length-1){ACT.tourx();return}tourI++;tourShow()};
ACT.tourx=()=>{shClose();try{localStorage.setItem('tx_sx_tour','1')}catch(e){}};

/* ---------- events ---------- */
function refreshEd(){const d=SX.ed,p=$('#sx-edprev');if(!p)return;p.innerHTML=posterHTML(d);const b=$('#sx-prevbox');const [ra,rb]=d.ratio.split('/').map(Number);b.style.aspectRatio=d.ratio.replace('/',' / ');b.style.width=Math.min(230,Math.round(290*ra/rb))+'px';pushEdSoon()}
const grpOn=(e,sel)=>{const g=e.closest('[data-grp]');if(g)g.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===e))};
document.addEventListener('input',ev=>{const t=ev.target;let k;
 if(k=t.dataset&&t.dataset.sxb){SX.brief[k]=t.value;if(k=='date'||k=='time'){const l=t.closest('.sx-pick'),sp=l.querySelector('span');l.classList.toggle('has',!!t.value);sp.textContent=t.value?(k=='date'?fmtDate(t.value):fmtTime(t.value)):(k=='date'?'Add date':'Add time')}
  if(k=='type'){typeChanged();$$('#sx-chips .chip').forEach(c=>c.classList.toggle('on',c.dataset.a==t.value))}t.classList.remove('sxbad')}
 else if(k=t.dataset&&t.dataset.sxf){if(SX.ed){SX.ed.content[k]=t.value;const cc=$('[data-cc="'+k+'"]');if(cc)cc.textContent=t.value.length+'/'+(MAXL[k]||0);refreshT()}}
 else if(k=t.dataset&&t.dataset.sxr){const d=TT();if(!d)return;const v=+t.value;({ov:()=>d.ov=v,ts:()=>d.ts=v,vig:()=>d.vig=v,noise:()=>d.noise=v,fb:()=>d.fx.b=v,fc:()=>d.fx.c=v,fs:()=>d.fx.s=v,fbl:()=>d.fx.bl=v,lsize:()=>d.logo.size=v,lop:()=>d.logo.op=v})[k]();$$('[data-sxr="'+k+'"]').forEach(x=>{if(x!==t)x.value=v});$$('#rv-'+k).forEach(x=>x.textContent=(d===SX.look&&k=='ov'&&!v)?'Auto':v);refreshT()}
 else if(k=t.dataset&&t.dataset.sxs){if(SX.ed&&k=='font'){SX.ed.font=t.value;refreshT()}}
 else if((k=t.dataset&&t.dataset.sxi)&&INP[k])INP[k](t);else if(t.dataset&&t.dataset.ie)INP.ie(t);else if(t.dataset&&t.dataset.ia)INP.ia(t)});
document.addEventListener('click',ev=>{const t=ev.target,pk=t.closest('.sx-pick');if(pk){const i=pk.querySelector('input');try{i.showPicker&&i.showPicker()}catch(e){}}
 const b=t.closest('[data-sx]');if(!b)return;const a=b.dataset.sx,v=b.dataset.a;const d=TT();
 switch(a){
 case'more':SX.more=!SX.more;$('#sx-more').classList.toggle('open',SX.more);break;
 case'type':{SX.brief.type=v;typeChanged();$('#sx-type').value=v;$$('#sx-chips .chip').forEach(c=>c.classList.toggle('on',c===b));break}
 case'ratio':SX.ratio=v;grpOn(b);break;
 case'count':SX.n=+v;grpOn(b);break;
 case'addbg':case'addbg2':bgIn().click();break;
 case'addlogo':logoIn().click();break;
 case'rmbg':SX.bgs=SX.bgs.filter(x=>x.id!=v);$('#sx-media').innerHTML=mediaHTML();break;
 case'rmlogo':SX.logo=null;$('#sx-media').innerHTML=mediaHTML();break;
 case'tostyle':{const n=$('#sx-name');if(!SX.brief.name.trim()){n.classList.add('sxbad');n.focus();toast('Tell Plixie what it\u2019s called first');return}resetFlow(false);go('sstyle');break}
 case'stg':{const k=SX.sel.indexOf(v);k>-1?SX.sel.splice(k,1):SX.sel.push(v);syncSel();break}
 case'grp':{const vb=VIBES.find(x=>x.id==v),full=vb.ids.every(i=>SX.sel.includes(i));if(full)SX.sel=SX.sel.filter(i=>!vb.ids.includes(i));else vb.ids.forEach(i=>{if(!SX.sel.includes(i))SX.sel.push(i)});syncSel();break}
 case'all':{SX.sel=SX.sel.length==DESIGN_STYLES.length?[]:DESIGN_STYLES.map(x=>x.id);syncSel();break}
 case'cnt':{SX.n=Math.max(1,Math.min(24,v[0]=='='?+v.slice(1):SX.n+(+v)));$$('[data-cn]').forEach(x=>x.textContent=SX.n);$$('.sx-cb .chip').forEach(c=>c.classList.toggle('on',+c.dataset.n==SX.n));break}
 case'tpl':{const sl=($('#sx-tpls')||{}).scrollLeft||0,t=QUICK_TEMPLATES[+v],B=SX.brief;SX.tpl=+v;B.name=t.heading;B.desc=t.body;B.hash=t.hashtag;B.contact=t.contact;B.place=t.footer;B.date='';B.time='';B.tag=cleanTag(t.tag);B.sub=t.sub;B.cta=t.cta;B.kind=TK[t.name]||'other';B.type=(TYPES.find(x=>x.t==t.name)||{n:'Other'}).n;SX.more=true;go('studio',true);const st=$('#sx-tpls');if(st)st.scrollLeft=sl;toast(t.name+' template filled in');break}
 case'cont':if(SX.sel.length)generate(SX.n);break;
 case'skip':SX.sel=[];go('sskip');break;
 case'mix':SX.sel=[];generate(SX.n);break;
 case'more2':generate(SX.n);break;
 case'restyle':resetFlow(false);go('sstyle');break;
 case'set':{const i=+v;if(i==0){go('sresults',true)}else{SX.view=i;go('smore',true)}break}
 case'fav':{ev.stopPropagation();const dd=findD(v);if(dd){toggleFav(dd);b.classList.toggle('on',!!SX.fav[v])}break}
 case'open':SX.cur=findD(v);go('sdetail');break;
 case'openlib':SX.cur=SX.lib.find(x=>x.lid==v);go('sdetail');break;
 case'reroll':if(SX.cur){reroll(SX.cur);$('#sx-big').innerHTML=pw(SX.cur,'box-shadow:0 20px 50px rgba(0,0,0,.45)');$('#sx-big').classList.remove('pop');void $('#sx-big').offsetWidth;$('#sx-big').classList.add('pop');go('sdetail',true)}break;
 case'edit':SX.ed=clone(SX.cur);SX.ed.opts=Object.assign({cta:true,hash:true,footer:true,deco:true,label:false,logo:true,wm:false},SX.ed.opts||{});SX.ed.fonts=Object.assign({h:'',s:'',b:'',t:''},SX.ed.fonts||{});SX.edH=[JSON.stringify(SX.ed)];SX.edI=0;go('sedit');break;
 case'save':askSave();break;
 case'toexport':go('sexport');break;
 case'fmt':SX.fmt=v;grpOn(b);break;
 case'scale':{SX.scale=+v;grpOn(b);$('#sx-size').textContent='\u00B7 '+(+b.dataset.w||400)*SX.scale+' \u00D7 '+(+b.dataset.h)*SX.scale+' px';break}
 case'doexport':{if(SX.busy||!SX.cur)break;SX.busy=true;toast('Exporting at '+SX.scale+'\u00D7...');exportOne(SX.cur).then(()=>{SX.busy=false;goSx('sdone')}).catch(e=>{SX.busy=false;exportErr(e)});break}
 case'share':if(SX.cur)shareOne(SX.cur);break;
 case'expall':{const set=S.name=='smore'?SX.sets[SX.view]:SX.sets[0];if(!set||SX.busy)break;SX.busy=true;toast('Exporting '+set.length+' designs...');(async()=>{try{for(let i=0;i<set.length;i++){await exportOne(set[i],i+1);await sleep(350)}toast(set.length+' designs exported')}catch(e){exportErr(e)}SX.busy=false})();break}
 case'homefresh':resetFlow(true);goSx('home');break;
 case'again':resetFlow(true);goSx('studio');S.hist=[];break;
 case'tolib':S.lib='Projects';goSx('library');break;
 case'pn':{const p=$('[data-pnl="'+v+'"]');if(v=='regen'){reroll(d);refreshT();$$('[data-sx=acc]').forEach(x=>x.classList.toggle('on',x.dataset.a==d.accent));toast('Fresh look!');break}if(!p)break;const o=p.classList.contains('open');$$('.sx-pn').forEach(x=>x.classList.remove('open'));if(!o)p.classList.add('open');break}
 case'bg':{const[k,id]=[v.slice(0,1),v.slice(2)];let nb;if(k=='i'){const x=SX.bgs.find(y=>y.id==id);nb=x&&{type:'image',url:x.url,name:x.name,key:v}}else nb=k=='g'?gBg(id):pBg(id);if(nb){d.bg=nb;$$('[data-sx=bg]').forEach(x=>x.classList.toggle('on',x===b));refreshT()}break}
 case'acc':d.accent=v;$$('[data-sx=acc]').forEach(x=>x.classList.toggle('on',x===b));refreshT();break;
 case'border':d.border=v;grpOn(b);refreshT();break;
 case'edratio':d.ratio=v;grpOn(b);refreshT();break;
 case'mastog':d.mas=!d.mas;b.classList.toggle('on',d.mas);b.textContent=d.mas?'On':'Off';refreshT();break;
 case'mpos':d.mp=v;d.mas=true;grpOn(b);refreshT();break;
 case'logotog':d.logo.on=!d.logo.on;b.classList.toggle('on',d.logo.on);b.textContent=d.logo.on?'Shown':'Hidden';refreshT();break;
 case'lpos':d.logo.pos=v;grpOn(b);refreshT();break;
 case'apply':{if(d&&SX.cur){Object.keys(d).forEach(k=>SX.cur[k]=d[k]);SX.ed=null;toast('Changes applied');back()}break}
 default:if(ACT[a])ACT[a](b,v,ev)
 }});
;window.TXSX.SX=SX;
})();

