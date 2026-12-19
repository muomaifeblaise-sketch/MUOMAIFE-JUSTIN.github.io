
P.zap='M13 2L4 14h7l-1 8 9-12h-7z';
/* Google Fonts catalogue (popular + display + script). Any other Google font can be added by name. */
const GF_RAW={
sans:"Inter|Roboto|Open Sans|Montserrat|Poppins|Lato|Nunito|Nunito Sans|Raleway|Work Sans|DM Sans|Manrope|Outfit|Plus Jakarta Sans|Sora|Rubik|Karla|Mulish|Quicksand|Barlow|Barlow Condensed|Barlow Semi Condensed|Source Sans 3|Noto Sans|Ubuntu|Cabin|Heebo|Hind|Fira Sans|Fira Sans Condensed|PT Sans|Josefin Sans|Archivo|Archivo Narrow|Archivo Black|Lexend|Lexend Deca|Figtree|Albert Sans|Be Vietnam Pro|Urbanist|Red Hat Display|Red Hat Text|Space Grotesk|Bricolage Grotesque|Onest|Instrument Sans|Geologica|Epilogue|Syne|Jost|Mukta|Oxygen|Titillium Web|Catamaran|Assistant|Exo 2|Kanit|Prompt|Sarabun|Overpass|Asap|Maven Pro|Questrial|Signika|Varela Round|Hanken Grotesk|Schibsted Grotesk|Public Sans|IBM Plex Sans|Commissioner|Readex Pro|Golos Text|Wix Madefor Display|Gantari|Reddit Sans|Atkinson Hyperlegible|M PLUS Rounded 1c|Zen Maru Gothic|Noto Sans JP|Noto Sans KR|Noto Sans SC|Noto Sans Arabic|Cairo|Tajawal|Almarai|Alata|Dosis|Teko|Rajdhani|Saira|Saira Condensed|Chakra Petch|Orbitron|Michroma|Audiowide|Oxanium|Tomorrow|Sen|Spartan|League Spartan|Livvic|Gothic A1|Pontano Sans|Didact Gothic|Tenor Sans|Gudea|Imprima|Mada|Metrophobic|Ruda",
serif:"Playfair Display|Merriweather|Lora|PT Serif|Noto Serif|Source Serif 4|Libre Baskerville|Cormorant Garamond|Cormorant|EB Garamond|Crimson Text|Crimson Pro|Bitter|Roboto Slab|Zilla Slab|Arvo|Domine|Spectral|DM Serif Display|DM Serif Text|Fraunces|Newsreader|Literata|Gelasio|Vollkorn|Alegreya|Cardo|Libre Caslon Text|Old Standard TT|Frank Ruhl Libre|Marcellus|Cinzel|Cinzel Decorative|Abril Fatface|Bodoni Moda|Prata|Rufina|Gloock|Young Serif|Instrument Serif|Bellefair|Cormorant Infant|Italiana|Tinos|Playfair Display SC|Yeseva One|Sorts Mill Goudy|Lustria|Judson|Neuton|Slabo 27px|Aleo|Rokkitt|Josefin Slab|Kameron|Trirong|Taviraj|Noto Serif Display|Libre Bodoni|Ovo|Quattrocento",
display:"Bebas Neue|Anton|Oswald|Righteous|Lobster|Lobster Two|Pacifico|Fredoka|Fredoka One|Bungee|Bungee Shade|Bungee Inline|Luckiest Guy|Bangers|Permanent Marker|Press Start 2P|Black Ops One|Russo One|Staatliches|Alfa Slab One|Passion One|Titan One|Chango|Shrikhand|Modak|Rammetto One|Monoton|Fascinate|Fascinate Inline|Faster One|Gravitas One|Ultra|Rubik Mono One|Rubik Glitch|Rubik Bubbles|Rubik Wet Paint|Rubik Dirt|Rubik Spray Paint|Rubik Burned|Rubik Microbe|Rubik Maze|Climate Crisis|Bowlby One|Bowlby One SC|Changa One|Concert One|Carter One|Coiny|Chicle|Creepster|Eater|Nosifer|Special Elite|Fugaz One|Sigmar One|Sniglet|Spicy Rice|Knewave|Londrina Solid|Londrina Shadow|Londrina Outline|Londrina Sketch|Unbounded|Big Shoulders Display|Syncopate|Megrim|Wallpoet|Stalinist One|Jolly Lodger|Kumar One|Kumar One Outline|League Gothic|Fjalla One|Francois One|Squada One|Secular One|Paytone One|Baloo 2|Dela Gothic One|Mochiy Pop One|Rampart One|Yuji Syuku|Poiret One|Limelight|Federo|Gruppo|Vast Shadow|Elsie|Elsie Swash Caps|Abril Fatface|Playwrite US Trad|Bagel Fat One|Rowdies|Oi|Tilt Warp|Tilt Neon|Tilt Prism|Sansita Swashed|Ribeye|Ribeye Marrow|Emilys Candy|Griffy|Henny Penny|Butcherman|Flavors|Fontdiner Swanky|Lemon|Metal Mania|Miltonian|Mystery Quest|Nova Square|Plaster|Slackey|Smokum|Sonsie One|Trade Winds|Warnes|Yatra One",
hand:"Dancing Script|Caveat|Satisfy|Great Vibes|Sacramento|Kaushan Script|Courgette|Cookie|Allura|Alex Brush|Parisienne|Tangerine|Pinyon Script|Rouge Script|Yellowtail|Marck Script|Handlee|Shadows Into Light|Shadows Into Light Two|Indie Flower|Gloria Hallelujah|Patrick Hand|Amatic SC|Architects Daughter|Covered By Your Grace|Reenie Beanie|Rock Salt|Nanum Pen Script|Homemade Apple|Just Another Hand|Kalam|Gochi Hand|Mansalva|Nothing You Could Do|Over the Rainbow|Permanent Marker|Sue Ellen Francisco|Waiting for the Sunrise|Zeyada|La Belle Aurore|Mr Dafoe|Mrs Saint Delafield|Herr Von Muellerhoff|Meddon|Montez|Norican|Oleo Script|Playball|Qwigley|Seaweed Script|Stalemate|The Girl Next Door|Vibur|Yesteryear|Arizonia|Bad Script|Bilbo Swash Caps|Euphoria Script|Fondamento|Gwendolyn|League Script|Lovers Quarrel|Mea Culpa|Miss Fajardose|Monsieur La Doulaise|Niconne|Petit Formal Script|Ruthie|Splash|Sofia|Shalimar|Style Script|Whisper|WindSong|Licorice|Birthstone|Caramel|Ole|Gideon Roman|Rochester|Redressed|Bonbon|Charm|Charmonman|Srisakdi|Pangolin|Sriracha|Mali|Itim|Gaegu|Hi Melody|Single Day|Cute Font|East Sea Dokdo|Black And White Picture",
mono:"JetBrains Mono|Fira Code|Source Code Pro|IBM Plex Mono|Space Mono|Roboto Mono|Ubuntu Mono|Inconsolata|DM Mono|Courier Prime|Cutive Mono|Anonymous Pro|Overpass Mono|Red Hat Mono|Martian Mono|Sometype Mono|Azeret Mono|VT323|Share Tech Mono|Major Mono Display|Nova Mono|PT Mono|Xanh Mono|B612 Mono|Oxygen Mono|Syne Mono|Reddit Mono|Fragment Mono|Geist Mono"
};
const GF=[];const _seen=new Set();
Object.keys(GF_RAW).forEach(k=>GF_RAW[k].split('|').forEach(n=>{if(!_seen.has(n)){_seen.add(n);GF.push({n,c:k})}}));

/* ===== Templix Design Studio — core (model, shapes, render, canvas export) ===== */
const DSX={};
(function(){
const uid=(p='l')=>p+Math.random().toString(36).slice(2,8);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(v,n=2)=>{const m=Math.pow(10,n);return Math.round(v*m)/m};
/* ---- model ---- */
const D=DSX.D={name:'Untitled design',frames:[],assets:{},fonts:[],colors:['#9464F5','#FF704D','#D7F36A','#B9D9FF','#FFB9D0','#FAF8F3','#0A0A0A'],tstyles:[],res:{tpl:[],plug:[]},start:null,canvas:{bg:'#ECECF1',pat:'dots'},cm:[],fpacks:[]};
const V=DSX.V={z:.4,px:20,py:40,sel:[],cf:null,tool:'select',shape:'rect',sheet:null,tab:{},snap:1,grid:0,guides:1,hist:[],fut:[],proto:0,editing:null,brush:{c:'#FAF8F3',w:8,o:1,sm:.5,eraser:0},drawing:null};
const F=()=>D.frames.find(f=>f.id==V.cf)||D.frames[0];
const frameOf=id=>D.frames.find(f=>f.layers.some(l=>l.id==id));
const LAY=id=>{for(const f of D.frames){const l=f.layers.find(l=>l.id==id);if(l)return l}return null};
const SEL=()=>V.sel.map(LAY).filter(Boolean);
Object.assign(DSX,{uid,esc,clamp,rnd,F,frameOf,LAY,SEL});
/* ---- defaults ---- */
const FILL=(c='#9464F5')=>({t:'solid',c,c2:'#FF704D',c3:'',a:45,o:1});
DSX.newLayer=(t,o={})=>Object.assign({id:uid(),t,nm:'',x:0,y:0,w:200,h:200,rot:0,fl:FILL(),st:{c:'#0A0A0A',w:0,d:0,o:1},r:[0,0,0,0],op:1,bl:'normal',sh:{on:0,x:0,y:10,b:24,c:'#000000',o:.4},ish:{on:0,x:0,y:4,b:10,c:'#000000',o:.4},blr:0,bgb:0,lk:0,hd:0,fx:0,fy:0,gid:'',lnk:null,n:5,ir:.45},o);
DSX.ink=f=>{const c=(f&&f.bg&&f.bg.t!='none'?f.bg.c:'#ffffff').replace('#','');const n=parseInt(c.slice(0,6),16);return (.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255>.55?'#0A0A0A':'#FAF8F3'};
DSX.newText=(o={})=>DSX.newLayer('text',Object.assign({w:360,h:60,fl:FILL('#FAF8F3'),tx:'Double tap to edit',ff:'DM Sans',fs:48,fw:600,it:0,ul:0,sk:0,al:'left',ls:0,lh:1.15,cs:'none',ts:{c:'#000000',w:0}},o));
DSX.newImage=(aid,w,h,o={})=>DSX.newLayer('image',Object.assign({aid,w,h,fit:'cover',zm:1,ox:0,oy:0,flt:{br:100,ct:100,sa:100,bl:0,hu:0,gr:0,sp:0,inv:0}},o));
DSX.newFrame=(w,h,nm,o={})=>({id:uid('f'),nm:nm||'Frame',x:0,y:0,w,h,bg:{t:'solid',c:'#FFFFFF',c2:'#B9D9FF',a:180,o:1,aid:''},clip:1,r:[0,0,0,0],layers:[],lg:{on:0,cols:4,rows:0,m:24,g:16},...o});
DSX.rrect=rrect;
/* frame corner radius: always read through frameR so old projects (no f.r) and shrinking frames stay valid */
const frameR=f=>{const r=Array.isArray(f.r)?f.r:[0,0,0,0],m=Math.min(f.w,f.h)/2;return[0,1,2,3].map(i=>Math.max(0,Math.min(+r[i]||0,m)))};DSX.frameR=frameR;
/* ---- shapes ---- */
const SHAPES={rect:'Rectangle',ellipse:'Ellipse',tri:'Triangle',rtri:'Right triangle',diamond:'Diamond',penta:'Pentagon',hexa:'Hexagon',octa:'Octagon',star:'Star',burst:'Burst',heart:'Heart',cross:'Plus',arrowb:'Block arrow',chevron:'Chevron',bubble:'Speech bubble',ring:'Ring',blob:'Blob',line:'Line',arrow:'Arrow',cloud:'Cloud',drop:'Drop'};
DSX.SHAPES=SHAPES;
const poly=(w,h,pts)=>'M'+pts.map(p=>rnd(p[0]*w,1)+','+rnd(p[1]*h,1)).join('L')+'Z';
const ngon=(n,w,h,rot=-Math.PI/2,ir=0)=>{const pts=[];const m=ir?n*2:n;for(let i=0;i<m;i++){const a=rot+i*2*Math.PI/m,r=ir&&i%2?ir:1;pts.push([.5+Math.cos(a)*.5*r,.5+Math.sin(a)*.5*r])}return poly(w,h,pts)};
function rrect(w,h,r){let[a,b,c,d]=r.map(v=>Math.max(0,v));const m=Math.min(w,h)/2;a=Math.min(a,m);b=Math.min(b,m);c=Math.min(c,m);d=Math.min(d,m);
 return `M${a},0H${w-b}${b?`A${b},${b} 0 0 1 ${w},${b}`:''}V${h-c}${c?`A${c},${c} 0 0 1 ${w-c},${h}`:''}H${d}${d?`A${d},${d} 0 0 1 0,${h-d}`:''}V${a}${a?`A${a},${a} 0 0 1 ${a},0`:''}Z`}
DSX.shapeD=l=>{const w=Math.max(1,l.w),h=Math.max(1,l.h);switch(l.t){
 case 'rect':return rrect(w,h,l.r);
 case 'ellipse':return `M0,${h/2}A${w/2},${h/2} 0 1 1 ${w},${h/2}A${w/2},${h/2} 0 1 1 0,${h/2}Z`;
 case 'tri':return poly(w,h,[[.5,0],[1,1],[0,1]]);
 case 'rtri':return poly(w,h,[[0,0],[1,1],[0,1]]);
 case 'diamond':return poly(w,h,[[.5,0],[1,.5],[.5,1],[0,.5]]);
 case 'penta':return ngon(5,w,h);
 case 'hexa':return ngon(6,w,h,0);
 case 'octa':return ngon(8,w,h,Math.PI/8);
 case 'star':return ngon(l.n||5,w,h,-Math.PI/2,l.ir||.45);
 case 'burst':return ngon(14,w,h,-Math.PI/2,.82);
 case 'heart':return `M${w/2},${h*.92}C${-w*.1},${h*.45} ${w*.12},${-h*.05} ${w/2},${h*.28}C${w*.88},${-h*.05} ${w*1.1},${h*.45} ${w/2},${h*.92}Z`;
 case 'cross':return poly(w,h,[[.35,0],[.65,0],[.65,.35],[1,.35],[1,.65],[.65,.65],[.65,1],[.35,1],[.35,.65],[0,.65],[0,.35],[.35,.35]]);
 case 'arrowb':return poly(w,h,[[0,.3],[.6,.3],[.6,0],[1,.5],[.6,1],[.6,.7],[0,.7]]);
 case 'chevron':return poly(w,h,[[0,0],[.65,0],[1,.5],[.65,1],[0,1],[.35,.5]]);
 case 'bubble':return `M${h*.2},0H${w-h*.2}A${h*.2},${h*.2} 0 0 1 ${w},${h*.2}V${h*.62}A${h*.2},${h*.2} 0 0 1 ${w-h*.2},${h*.82}H${w*.38}L${w*.2},${h}L${w*.24},${h*.82}H${h*.2}A${h*.2},${h*.2} 0 0 1 0,${h*.62}V${h*.2}A${h*.2},${h*.2} 0 0 1 ${h*.2},0Z`;
 case 'ring':{const rx=w/2,ry=h/2,ix=rx*.62,iy=ry*.62;return `M0,${ry}A${rx},${ry} 0 1 1 ${w},${ry}A${rx},${ry} 0 1 1 0,${ry}ZM${rx-ix},${ry}A${ix},${iy} 0 1 0 ${rx+ix},${ry}A${ix},${iy} 0 1 0 ${rx-ix},${ry}Z`}
 case 'blob':return `M${w*.5},0C${w*.8},0 ${w},${h*.2} ${w},${h*.5}C${w},${h*.85} ${w*.75},${h} ${w*.45},${h}C${w*.15},${h} 0,${h*.78} 0,${h*.5}C0,${h*.2} ${w*.2},0 ${w*.5},0Z`;
 case 'cloud':return `M${w*.25},${h*.9}A${w*.2},${h*.3} 0 0 1 ${w*.2},${h*.4}A${w*.25},${h*.35} 0 0 1 ${w*.62},${h*.2}A${w*.2},${h*.3} 0 0 1 ${w*.88},${h*.55}A${w*.15},${h*.2} 0 0 1 ${w*.78},${h*.9}Z`;
 case 'drop':return `M${w/2},0C${w*.75},${h*.3} ${w},${h*.5} ${w},${h*.68}A${w/2},${h*.32} 0 0 1 0,${h*.68}C0,${h*.5} ${w*.25},${h*.3} ${w/2},0Z`;
 case 'line':return `M0,${h/2}H${w}`;
 case 'arrow':{const hs=Math.min(h*.9,w*.3,60)||12;return `M0,${h/2}H${w}M${w-hs},${h/2-hs*.6}L${w},${h/2}L${w-hs},${h/2+hs*.6}`}
 case 'path':return l.p||'';
 }return rrect(w,h,[0,0,0,0])};
const NOFILL={line:1,arrow:1};
DSX.isShape=l=>l.t!='text'&&l.t!='image';
/* ---- fills ---- */
const hexA=(c,o=1)=>{c=(c||'#000').replace('#','');if(c.length==3)c=c.split('').map(x=>x+x).join('');const n=parseInt(c,16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${o})`};
DSX.hexA=hexA;
const stopsOf=fl=>{if(fl.stops&&fl.stops.length>1)return fl.stops.slice().sort((a,b)=>a.p-b.p);const st=[fl.c,fl.c2];if(fl.c3)st.splice(1,0,fl.c3);return st.map((c,i)=>({p:i/(st.length-1),c}))};DSX.stopsOf=stopsOf;
DSX.fillCSS=(fl)=>{if(fl.t=='solid')return hexA(fl.c,fl.o);if(fl.t=='image'||fl.t=='video')return `url(${D.assets[fl.pid||fl.aid]||''}) center/cover no-repeat`;const st=stopsOf(fl).map(s=>hexA(s.c,fl.o)+' '+Math.round(s.p*100)+'%').join(',');return fl.t=='radial'?`radial-gradient(circle at 50% 50%,${st})`:fl.t=='conic'?`conic-gradient(from ${fl.a}deg at 50% 50%,${st})`:`linear-gradient(${fl.a}deg,${st})`};
function svgFill(l){const fl=l.fl,id='g'+l.id;if(fl.t=='solid')return{def:'',fill:fl.c,fo:fl.o};
 const stops=stopsOf(fl).map(s=>`<stop offset="${s.p*100}%" stop-color="${s.c}" stop-opacity="${fl.o}"/>`).join('');
 if(fl.t=='conic'){const st=stopsOf(fl);return{def:'',fill:st[0].c,fo:fl.o}}
 if(fl.t=='radial')return{def:`<radialGradient id="${id}">${stops}</radialGradient>`,fill:`url(#${id})`,fo:1};
 const a=(fl.a-90)*Math.PI/180,x=Math.cos(a)/2,y=Math.sin(a)/2;
 return{def:`<linearGradient id="${id}" x1="${.5-x}" y1="${.5-y}" x2="${.5+x}" y2="${.5+y}">${stops}</linearGradient>`,fill:`url(#${id})`,fo:1}}
DSX.svgStr=l=>{const w=l.w,h=l.h,f=svgFill(l),vb=l.t=='path'?[l.vw||24,l.vh||24]:[w,h];const nf=NOFILL[l.t]||(l.t=='path'&&l.po);
 const sw=l.st.w,dash=l.st.d?(l.st.d==1?`${sw*2.5} ${sw*2}`:`${sw*.5} ${sw*2}`):'';
 return `<svg width="${w}" height="${h}" viewBox="0 0 ${vb[0]} ${vb[1]}" preserveAspectRatio="none" style="overflow:visible;display:block"><defs>${f.def}</defs><path d="${DSX.shapeD(l)}" fill="${nf?'none':f.fill}" fill-opacity="${f.fo}" fill-rule="evenodd" stroke="${sw?l.st.c:'none'}" stroke-opacity="${l.st.o}" stroke-width="${sw}" ${dash?`stroke-dasharray="${dash}"`:''} stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`};
/* ---- DOM render ---- */
const FT=l=>({cap:'capitalize',upper:'uppercase',lower:'lowercase',none:'none'})[l.cs]||'none';
DSX.imgFilter=f=>`brightness(${f.br}%) contrast(${f.ct}%) saturate(${f.sa}%) hue-rotate(${f.hu}deg) grayscale(${f.gr}%) sepia(${f.sp}%) invert(${f.inv}%) blur(${f.bl}px)`;
function layerStyle(l){const fl=[];if(l.blr)fl.push(`blur(${l.blr}px)`);
 if(l.sh.on)fl.push(`drop-shadow(${l.sh.x}px ${l.sh.y}px ${l.sh.b/2}px ${hexA(l.sh.c,l.sh.o)})`);
 return `left:${l.x}px;top:${l.y}px;width:${l.w}px;height:${l.h}px;transform:rotate(${l.rot}deg) scale(${l.fx?-1:1},${l.fy?-1:1});opacity:${l.op};mix-blend-mode:${l.bl};${fl.length?`filter:${fl.join(' ')};`:''}${l.bgb?`backdrop-filter:blur(${l.bgb}px);`:''}${l.hd?'display:none;':''}`}
function inner(l){
 if(l.t=='text'){const g=l.fl.t!='solid';const col=g?`background:${DSX.fillCSS(l.fl)};-webkit-background-clip:text;background-clip:text;color:transparent;`:`color:${hexA(l.fl.c,l.fl.o)};`;
  return `<div class="dst" style="font-family:'${l.ff}',sans-serif;font-size:${l.fs}px;font-weight:${l.fw};font-style:${l.it?'italic':'normal'};text-decoration:${[l.ul?'underline':'',l.sk?'line-through':''].join(' ').trim()||'none'};text-align:${l.al};letter-spacing:${l.ls}em;line-height:${l.lh};text-transform:${FT(l)};${col}${l.ts.w?`-webkit-text-stroke:${l.ts.w}px ${l.ts.c};`:''}${l.tb&&l.tb.on?`background-color:${hexA(l.tb.c,l.tb.o==null?1:l.tb.o)};padding:${l.tb.p||0}px;border-radius:${l.tb.r||0}px;`:''}${l.tsh&&l.tsh.on?`text-shadow:${l.tsh.x}px ${l.tsh.y}px ${l.tsh.b}px ${hexA(l.tsh.c,l.tsh.o==null?1:l.tsh.o)};`:''}">${esc(l.tx).replace(/\n$/,'\n ')}</div>`}
 if(l.t=='image'){const src=D.assets[l.aid]||'';const rad=l.r.map(v=>v+'px').join(' ');const st=l.st.w?`<i class="dsis" style="border:${l.st.w}px ${l.st.d?'dashed':'solid'} ${hexA(l.st.c,l.st.o)};border-radius:${rad}"></i>`:'';
  return `<div class="dsi" style="border-radius:${rad};${l.ibg?'background:'+DSX.fillCSS(l.ibg)+';':''}"><img src="${src}" draggable="false" alt="" style="object-fit:${l.fit};transform:translate(${l.ox}%,${l.oy}%) scale(${l.zm});filter:${DSX.imgFilter(l.flt)}"></div>${st}`}
 const inset=l.ish&&l.ish.on?`<i class="dsis" style="border-radius:${l.t=='rect'?l.r.map(v=>v+'px').join(' '):l.t=='ellipse'?'50%':'0'};box-shadow:inset ${l.ish.x}px ${l.ish.y}px ${l.ish.b}px ${hexA(l.ish.c,l.ish.o)}"></i>`:'';
 return (DSX.mediaFill&&DSX.mediaFill(l))||(DSX.svgStr(l)+inset)}
DSX.layerHTML=l=>`<div class="dsl dsl-${l.t}${l.lk?' lk':''}" data-l="${l.id}" style="${layerStyle(l)}">${inner(l)}</div>`;
const bgCSS=bg=>{if(bg.t=='none')return 'background:transparent;';if(bg.t=='image'&&bg.aid&&D.assets[bg.aid])return `background:#fff url(${D.assets[bg.aid]}) center/cover;`;if(bg.t=='solid')return `background:${bg.c};`;return `background:${DSX.fillCSS({t:bg.t,c:bg.c,c2:bg.c2,c3:'',a:bg.a,o:1,stops:bg.stops})};`};
DSX.bgCSS=bgCSS;
const gridHTML=f=>{if(!f.lg.on)return '';const g=f.lg,cols=g.cols?`<i class="dslg" style="left:${g.m}px;right:${g.m}px;top:0;bottom:0;background:repeating-linear-gradient(90deg,rgba(255,60,120,.14) 0 calc((100% - ${g.g*(g.cols-1)}px)/${g.cols}),transparent 0 calc((100% - ${g.g*(g.cols-1)}px)/${g.cols} + ${g.g}px))"></i>`:'';
 const rows=g.rows?`<i class="dslg" style="top:${g.m}px;bottom:${g.m}px;left:0;right:0;background:repeating-linear-gradient(180deg,rgba(60,160,255,.14) 0 calc((100% - ${g.g*(g.rows-1)}px)/${g.rows}),transparent 0 calc((100% - ${g.g*(g.rows-1)}px)/${g.rows} + ${g.g}px))"></i>`:'';return cols+rows};
DSX.frameHTML=f=>{const rr=frameR(f),cr=rr.some(v=>v>0)?`border-radius:${rr.map(v=>v+'px').join(' ')};${f.clip?'overflow:hidden;':''}`:'';return `<div class="dsf${f.id==V.cf?' cur':''}${f.id==V.fsel?' fsel':''}" data-f="${f.id}" style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px"><div class="dsft" data-ft="${f.id}">${esc(f.nm)}<small> ${f.w}×${f.h}</small></div><div class="dsfb" style="${bgCSS(f.bg)}${cr}">${f.layers.map(DSX.layerHTML).join('')}${gridHTML(f)}${V.grid?'<i class="dsgr"></i>':''}</div></div>`};
/* ---- canvas painter (export / thumbnails) ---- */
const BLEND={normal:'source-over',multiply:'multiply',screen:'screen',overlay:'overlay',darken:'darken',lighten:'lighten','color-dodge':'color-dodge','color-burn':'color-burn','hard-light':'hard-light','soft-light':'soft-light',difference:'difference',exclusion:'exclusion',hue:'hue',saturation:'saturation',color:'color',luminosity:'luminosity'};
DSX.BLENDS=Object.keys(BLEND);
const IMG={};DSX.imgCache=aid=>new Promise(res=>{if(IMG[aid]&&IMG[aid].complete)return res(IMG[aid]);const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=D.assets[aid]||'';IMG[aid]=i});
function cgrad(ctx,fl,w,h){if(fl.t=='solid')return hexA(fl.c,fl.o);if(fl.t=='image'||fl.t=='video'){const im=IMG[fl.pid||fl.aid];if(im&&im.complete&&im.naturalWidth){const p=ctx.createPattern(im,'no-repeat'),sc=Math.max(w/im.naturalWidth,h/im.naturalHeight)*(fl.zm||1);p.setTransform(new DOMMatrix([sc,0,0,sc,(w-im.naturalWidth*sc)/2+(fl.ox||0)/100*w,(h-im.naturalHeight*sc)/2+(fl.oy||0)/100*h]));return p}return hexA(fl.c,fl.o)}let g;if(fl.t=='conic'&&ctx.createConicGradient)g=ctx.createConicGradient((fl.a-90)*Math.PI/180,w/2,h/2);else if(fl.t=='radial')g=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.max(w,h)/2);else{const a=(fl.a-90)*Math.PI/180,dx=Math.cos(a)*w/2,dy=Math.sin(a)*h/2;g=ctx.createLinearGradient(w/2-dx,h/2-dy,w/2+dx,h/2+dy)}
 stopsOf(fl).forEach(s=>g.addColorStop(Math.min(1,Math.max(0,s.p)),hexA(s.c,fl.o)));return g}
function wrapText(ctx,l){const txt=l.cs=='upper'?l.tx.toUpperCase():l.cs=='lower'?l.tx.toLowerCase():l.cs=='cap'?l.tx.replace(/\b\w/g,c=>c.toUpperCase()):l.tx;const out=[];txt.split('\n').forEach(par=>{let line='';par.split(/(\s+)/).forEach(wd=>{const t=line+wd;if(ctx.measureText(t).width>l.w&&line.trim()){out.push(line.trimEnd());line=wd.trimStart()}else line=t});out.push(line.trimEnd())});return out}
async function paintLayer(ctx,l){if(l.hd)return;if(l.fl&&(l.fl.t=='image'||l.fl.t=='video'))await DSX.imgCache(l.fl.pid||l.fl.aid);ctx.save();ctx.translate(l.x+l.w/2,l.y+l.h/2);ctx.rotate(l.rot*Math.PI/180);ctx.scale(l.fx?-1:1,l.fy?-1:1);ctx.translate(-l.w/2,-l.h/2);
 ctx.globalAlpha=l.op;ctx.globalCompositeOperation=BLEND[l.bl]||'source-over';
 const flt=[];if(l.blr)flt.push(`blur(${l.blr}px)`);
 if(l.sh.on){ctx.shadowColor=hexA(l.sh.c,l.sh.o);ctx.shadowBlur=l.sh.b;ctx.shadowOffsetX=l.sh.x;ctx.shadowOffsetY=l.sh.y}
 if(l.t=='text'){await DSX.loadFont(l.ff,l.fw,l.it);ctx.font=`${l.it?'italic ':''}${l.fw} ${l.fs}px "${l.ff}",sans-serif`;try{ctx.letterSpacing=(l.ls*l.fs)+'px'}catch(e){}ctx.textBaseline='top';
  const lines=wrapText(ctx,l),lh=l.fs*l.lh;ctx.fillStyle=cgrad(ctx,l.fl,l.w,lines.length*lh);if(flt.length)ctx.filter=flt.join(' ');
  if(l.tb&&l.tb.on){const p=l.tb.p||0;ctx.save();ctx.fillStyle=hexA(l.tb.c,l.tb.o==null?1:l.tb.o);ctx.shadowColor='transparent';ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-p,-p,l.w+2*p,lines.length*lh+2*p,l.tb.r||0);else ctx.rect(-p,-p,l.w+2*p,lines.length*lh+2*p);ctx.fill();ctx.restore();ctx.fillStyle=cgrad(ctx,l.fl,l.w,lines.length*lh)}
  if(l.tsh&&l.tsh.on){ctx.shadowColor=hexA(l.tsh.c,l.tsh.o==null?1:l.tsh.o);ctx.shadowBlur=l.tsh.b;ctx.shadowOffsetX=l.tsh.x;ctx.shadowOffsetY=l.tsh.y}
  lines.forEach((ln,i)=>{const tw=ctx.measureText(ln).width;const x=l.al=='center'?(l.w-tw)/2:l.al=='right'?l.w-tw:0,y=i*lh+(lh-l.fs)/2;
   if(l.ts.w){ctx.lineWidth=l.ts.w;ctx.strokeStyle=l.ts.c;ctx.strokeText(ln,x,y)}ctx.fillText(ln,x,y);
   if(l.ul||l.sk){ctx.fillRect(x,y+(l.sk?l.fs*.55:l.fs*1.02),tw,Math.max(1,l.fs/16))}})}
 else if(l.t=='image'){const im=await DSX.imgCache(l.aid);if(im){ctx.save();const p=new Path2D(rrect(l.w,l.h,l.r));ctx.clip(p);if(l.ibg){ctx.fillStyle=cgrad(ctx,l.ibg,l.w,l.h);ctx.fillRect(0,0,l.w,l.h)}ctx.filter=DSX.imgFilter(l.flt)+(l.blr?` blur(${l.blr}px)`:'');
   const iw=im.naturalWidth,ih=im.naturalHeight;let sc=l.fit=='fill'?null:l.fit=='contain'?Math.min(l.w/iw,l.h/ih):Math.max(l.w/iw,l.h/ih);let dw=sc?iw*sc:l.w,dh=sc?ih*sc:l.h;dw*=l.zm;dh*=l.zm;
   ctx.drawImage(im,(l.w-dw)/2+l.ox/100*l.w,(l.h-dh)/2+l.oy/100*l.h,dw,dh);ctx.restore()}
  if(l.st.w){ctx.shadowColor='transparent';ctx.lineWidth=l.st.w*2;ctx.strokeStyle=hexA(l.st.c,l.st.o);ctx.save();ctx.clip(new Path2D(rrect(l.w,l.h,l.r)));ctx.stroke(new Path2D(rrect(l.w,l.h,l.r)));ctx.restore()}}
 else{if(flt.length)ctx.filter=flt.join(' ');const p=new Path2D(DSX.shapeD(l));ctx.save();if(l.t=='path'){ctx.scale(l.w/(l.vw||24),l.h/(l.vh||24))}
  if(!(NOFILL[l.t]||(l.t=='path'&&l.po))){ctx.fillStyle=cgrad(ctx,l.fl,l.t=='path'?(l.vw||24):l.w,l.t=='path'?(l.vh||24):l.h);ctx.fill(p,'evenodd')}
  if(l.st.w){ctx.shadowColor='transparent';const sc=l.t=='path'?Math.min(l.w/(l.vw||24),l.h/(l.vh||24)):1;ctx.lineWidth=l.st.w/sc;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=hexA(l.st.c,l.st.o);if(l.st.d)ctx.setLineDash(l.st.d==1?[l.st.w*2.5/sc,l.st.w*2/sc]:[l.st.w*.5/sc,l.st.w*2/sc]);ctx.stroke(p)}ctx.restore()}
 ctx.restore()}
DSX.paintFrame=async(ctx,f,s=1,off=[0,0])=>{ctx.save();ctx.translate(off[0],off[1]);ctx.scale(s,s);
 const b=f.bg,rr=frameR(f),rp=rr.some(v=>v>0)?new Path2D(rrect(f.w,f.h,rr)):null;if(b.t!='none'){ctx.save();if(rp)ctx.clip(rp);if(b.t=='image'&&b.aid){ctx.fillStyle='#fff';ctx.fillRect(0,0,f.w,f.h);const im=await DSX.imgCache(b.aid);if(im){const sc=Math.max(f.w/im.naturalWidth,f.h/im.naturalHeight);ctx.drawImage(im,(f.w-im.naturalWidth*sc)/2,(f.h-im.naturalHeight*sc)/2,im.naturalWidth*sc,im.naturalHeight*sc)}}
  else{ctx.fillStyle=b.t=='solid'?b.c:cgrad(ctx,{t:b.t,c:b.c,c2:b.c2,c3:'',a:b.a,o:1,stops:b.stops},f.w,f.h);ctx.fillRect(0,0,f.w,f.h)}ctx.restore()}
 if(f.clip){if(rp)ctx.clip(rp);else{ctx.beginPath();ctx.rect(0,0,f.w,f.h);ctx.clip()}}
 for(const l of f.layers)await paintLayer(ctx,l);ctx.restore()};
DSX.frameCanvas=async(f,s=1)=>{const c=document.createElement('canvas');c.width=Math.round(f.w*s);c.height=Math.round(f.h*s);const x=c.getContext('2d');if(f.bg.t=='none'&&0)x.clearRect(0,0,c.width,c.height);await DSX.paintFrame(x,f,s);return c};
/* ---- fonts ---- */
const FL={};
DSX.loadFont=(name,w=400,it=0)=>{if(!name)return Promise.resolve();
 if(!FL[name]){FL[name]=new Promise(res=>{if(document.fonts&&[...document.fonts].some(f=>f.family.replace(/["']/g,'')==name&&f.status!='error'&&f.__up)){return res()}
  const urls=[`https://fonts.googleapis.com/css2?family=${encodeURIComponent(name).replace(/%20/g,'+')}:ital,wght@0,100..900;1,100..900&display=swap`,`https://fonts.googleapis.com/css2?family=${encodeURIComponent(name).replace(/%20/g,'+')}:ital,wght@0,400;0,700;1,400;1,700&display=swap`,`https://fonts.googleapis.com/css2?family=${encodeURIComponent(name).replace(/%20/g,'+')}&display=swap`];
  let i=0;const tryNext=()=>{if(i>=urls.length)return res();const k=document.createElement('link');k.rel='stylesheet';k.href=urls[i++];k.onload=()=>res();k.onerror=()=>{k.remove();tryNext()};document.head.appendChild(k)};tryNext()})}
 return FL[name].then(()=>document.fonts&&document.fonts.load?document.fonts.load(`${it?'italic ':''}${w} 24px "${name}"`,'Aa').catch(()=>{}):0)};
DSX.fontPreview=name=>{if(FL['pv:'+name])return;FL['pv:'+name]=1;const k=document.createElement('link');k.rel='stylesheet';k.href=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(name).replace(/%20/g,'+')}&text=${encodeURIComponent(name)}&display=swap`;document.head.appendChild(k)};
})();

/* ===== Design Studio — view, gestures, selection, history ===== */
(function(){
const {D,V,uid,esc,clamp,rnd,F,frameOf,LAY,SEL}=DSX;
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
DSX.$=$;DSX.$$=$$;
const world=()=>$('#dsworld'),view=()=>$('#dsview'),frames=()=>$('#dsframes'),ov=()=>$('#dsov');
/* ---- persistence + history ---- */
const KEY='tx_ds_v1';
const snap=()=>JSON.stringify({frames:D.frames,start:D.start,colors:D.colors,tstyles:D.tstyles,name:D.name,fonts:D.fonts,canvas:D.canvas,cm:D.cm,remix:D.remix});
DSX.save=()=>{try{localStorage.setItem(KEY,JSON.stringify({s:snap(),assets:D.assets,res:D.res}))}catch(e){try{localStorage.setItem(KEY,JSON.stringify({s:snap(),assets:{},res:D.res}))}catch(x){}}};
DSX.load=()=>{try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(!j)return;const o=JSON.parse(j.s);D.frames=o.frames||[];D.start=o.start;D.colors=o.colors||D.colors;D.tstyles=o.tstyles||[];D.name=o.name||D.name;D.fonts=o.fonts||[];D.canvas=o.canvas||D.canvas;D.cm=o.cm||[];D.remix=o.remix||null;D.assets=j.assets||{};D.res=j.res||D.res;D.fonts.forEach(f=>DSX.loadFont(f));V.cf=D.frames[0]&&D.frames[0].id}catch(e){}};
let st;DSX.commit=()=>{V.hist.push(snap());if(V.hist.length>80)V.hist.shift();V.fut=[];clearTimeout(st);st=setTimeout(DSX.save,500);updUndo()};
const restore=s=>{const o=JSON.parse(s);D.frames=o.frames;D.start=o.start;D.colors=o.colors;D.tstyles=o.tstyles;D.name=o.name;D.fonts=o.fonts||D.fonts;D.canvas=o.canvas||D.canvas;D.cm=o.cm||[];D.remix=o.remix||null;V.sel=V.sel.filter(LAY);if(!D.frames.find(f=>f.id==V.cf))V.cf=D.frames[0]&&D.frames[0].id;DSX.X4&&DSX.X4.applyCanvas&&DSX.X4.applyCanvas({animate:false});DSX.RA();DSX.refresh();clearTimeout(st);st=setTimeout(DSX.save,500);updUndo()};
DSX.undo=()=>{if(V.hist.length<2)return;V.fut.push(V.hist.pop());restore(V.hist[V.hist.length-1])};
DSX.redo=()=>{if(!V.fut.length)return;const s=V.fut.pop();V.hist.push(s);restore(s)};
const updUndo=()=>{const u=$('#dsundo'),r=$('#dsredo');if(u)u.disabled=V.hist.length<2;if(r)r.disabled=!V.fut.length};
/* ---- rendering ---- */
DSX.RA=()=>{const el=frames();if(!el)return;el.innerHTML=D.frames.map(DSX.frameHTML).join('');DSX.measureText();DSX.overlay();DSX.empty()};
DSX.RF=f=>{const el=$(`.dsf[data-f="${f.id}"]`);if(!el)return DSX.RA();el.outerHTML=DSX.frameHTML(f);DSX.measureText(f);DSX.overlay()};
DSX.RL=l=>{const el=$(`.dsl[data-l="${l.id}"]`);if(!el)return;const f=frameOf(l.id);const nw=document.createElement('div');nw.innerHTML=DSX.layerHTML(l);el.replaceWith(nw.firstChild);if(l.t=='text')DSX.measureText(f,l)};
DSX.measureText=(f,only)=>{(f?[f]:D.frames).forEach(fr=>fr.layers.forEach(l=>{if(l.t!='text'||(only&&l!==only))return;const el=$(`.dsl[data-l="${l.id}"] .dst`);if(!el)return;const h=Math.ceil(el.scrollHeight);if(h&&Math.abs(h-l.h)>1){l.h=h;const le=el.parentNode;le.style.height=h+'px'}}))};
DSX.empty=()=>{const e=$('#dsempty');if(e)e.style.display=D.frames.length?'none':'flex'};
/* ---- view ---- */
const applyView=()=>{const w=world();if(!w)return;w.style.transform=`translate(${V.px}px,${V.py}px) scale(${V.z})`;w.style.setProperty('--z',V.z);const z=$('#dszoom');if(z)z.textContent=Math.round(V.z*100)+'%';DSX.tinyChk&&DSX.tinyChk()};
DSX.applyView=applyView;
DSX.fit=(all)=>{const v=view();if(!v)return;const r=v.getBoundingClientRect();const fs=all?D.frames:[F()].filter(Boolean);if(!fs.length)return;const x0=Math.min(...fs.map(f=>f.x)),y0=Math.min(...fs.map(f=>f.y)),x1=Math.max(...fs.map(f=>f.x+f.w)),y1=Math.max(...fs.map(f=>f.y+f.h));const pad=36;V.z=clamp(Math.min((r.width-pad*2)/(x1-x0),(r.height-pad*2-20)/(y1-y0)),.02,8);V.px=(r.width-(x1-x0)*V.z)/2-x0*V.z;V.py=(r.height-(y1-y0)*V.z)/2-y0*V.z+8;applyView()};
const toWorld=(cx,cy)=>{const r=view().getBoundingClientRect();return[(cx-r.left-V.px)/V.z,(cy-r.top-V.py)/V.z]};
DSX.zoomAt=(cx,cy,nz)=>{const r=view().getBoundingClientRect(),z=clamp(nz,.02,8),wx=(cx-r.left-V.px)/V.z,wy=(cy-r.top-V.py)/V.z;V.z=z;V.px=cx-r.left-wx*z;V.py=cy-r.top-wy*z;applyView()};
DSX.zoomBy=k=>{const r=view().getBoundingClientRect();DSX.zoomAt(r.left+r.width/2,r.top+r.height/2,V.z*k)};
/* ---- selection overlay: Figma-style (hover outline, 1px box, corner handles, edge zones, rotate zones, size pill, radius dots) ---- */
let LHE=null,HOV=null;
const layerBox=l=>{const f=frameOf(l.id);return{x:f.x+l.x,y:f.y+l.y,w:l.w,h:l.h,r:l.rot}};
const unionBox=L=>{const bs=L.map(l=>{const f=frameOf(l.id);return[f.x+l.x,f.y+l.y,f.x+l.x+l.w,f.y+l.y+l.h]});const x0=Math.min(...bs.map(a=>a[0])),y0=Math.min(...bs.map(a=>a[1])),x1=Math.max(...bs.map(a=>a[2])),y1=Math.max(...bs.map(a=>a[3]));return{x:x0,y:y0,w:x1-x0,h:y1-y0,r:0}};
const CORN=[['nw',0,0],['ne',1,0],['se',1,1],['sw',0,1]],EDGE=['n','e','s','w'];
DSX.frameBox=f=>({w:f.w,h:f.h,r:DSX.frameR(f)});
const radOf=(l,i)=>Math.max(0,Math.min((l.r&&+l.r[i])||0,Math.min(l.w,l.h)/2));
const boxCSS=b=>`left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;transform:rotate(${b.r||0}deg)`;
DSX.tinyChk=()=>{$$('.dsbox').forEach(b=>b.classList.toggle('tiny',Math.min(parseFloat(b.style.width)||0,parseFloat(b.style.height)||0)*V.z<44))};
DSX.overlay=()=>{const o=ov();if(!o)return;const L=SEL();let html='<div id="dshov" class="dshov"></div><div id="dsmeas"></div>';HOV=null;
 const key=L.map(l=>l.id).join(',')||(V.fsel?'f:'+V.fsel:'');const fresh=!!key&&key!==DSX.__sk;DSX.__sk=key;
 if(L.length&&!V.proto){const one=L.length==1,l0=L[0],lock=one&&!!l0.lk,b=one?layerBox(l0):unionBox(L);
  if(!one)L.forEach(l=>{html+=`<div class="dsbx" style="${boxCSS(layerBox(l))}"></div>`});
  let hs='';
  if(!lock){
   if(one)hs+=CORN.map(c=>`<b class="dsrz" data-h="rot" data-c="${c[0]}" style="left:${c[1]*100}%;top:${c[2]*100}%"></b>`).join('');
   hs+=EDGE.map(e=>`<b class="dse" data-h="${e}"><i></i></b>`).join('')+CORN.map(c=>`<b class="dsh" data-h="${c[0]}" style="left:${c[1]*100}%;top:${c[2]*100}%"></b>`).join('');
   if(one)hs+='<i class="dsstem"></i><b class="dsh dsrot" data-h="rot" data-c="knob"></b>';
   if(one&&(l0.t=='rect'||l0.t=='image'))hs+=[0,1,2,3].map(i=>`<b class="dsrd" data-h="rad" data-i="${i}" style="--ri:${radOf(l0,i)}"></b>`).join('')}
  html+=`<div class="dsbox${one?'':' multi'}${lock?' locked':''}${fresh?' fresh':''}${V.editing?' ed':''}" style="${boxCSS(b)};--r:${b.r||0}deg">${hs}${lock?'<span class="dslk">Locked</span>':''}<span class="dsdim">${Math.round(b.w)} × ${Math.round(b.h)}</span></div>`}
 if(!L.length&&V.fsel&&!V.proto){const f=D.frames.find(x=>x.id==V.fsel);if(!f)V.fsel=null;else{const hs=EDGE.map(e=>`<b class="dse" data-h="${e}"><i></i></b>`).join('')+CORN.map(c=>`<b class="dsh" data-h="${c[0]}" style="left:${c[1]*100}%;top:${c[2]*100}%"></b>`).join('')+[0,1,2,3].map(i=>`<b class="dsrd" data-h="rad" data-i="${i}" style="--ri:${radOf(DSX.frameBox(f),i)}"></b>`).join('');html+=`<div class="dsbox frm${fresh?' fresh':''}" style="${boxCSS({x:f.x,y:f.y,w:f.w,h:f.h,r:0})};--r:0deg">${hs}<span class="dsdim">${Math.round(f.w)} × ${Math.round(f.h)}</span></div>`}}
 if(V.proto)html+=protoLines();
 o.innerHTML=html+'<div id="dsguides"></div>';DSX.tinyChk()};
DSX.moveOverlay=()=>{const L=SEL();const bx=$('.dsbox');if(!L.length&&V.fsel){const f=D.frames.find(x=>x.id==V.fsel);if(!f||!bx)return;bx.style.cssText=`${boxCSS({x:f.x,y:f.y,w:f.w,h:f.h,r:0})};--r:0deg`;const d=$('.dsdim',bx);if(d)d.textContent=Math.round(f.w)+' × '+Math.round(f.h);$$('.dsrd',bx).forEach(x=>x.style.setProperty('--ri',radOf(DSX.frameBox(f),+x.dataset.i)));DSX.tinyChk();return}if(!bx||!L.length)return;
 if(L.length==1){const l=L[0],b=layerBox(l);bx.style.cssText=`${boxCSS(b)};--r:${b.r||0}deg`;const d=$('.dsdim',bx);if(d)d.textContent=Math.round(l.w)+' × '+Math.round(l.h);$$('.dsrd',bx).forEach(x=>x.style.setProperty('--ri',radOf(l,+x.dataset.i)));DSX.tinyChk()}else DSX.overlay()};
function protoLines(){let s='';D.frames.forEach(f=>f.layers.forEach(l=>{if(!l.lnk||l.lnk.k!='frame')return;const t=D.frames.find(x=>x.id==l.lnk.to);if(!t)return;const x1=f.x+l.x+l.w/2,y1=f.y+l.y+l.h/2,x2=t.x,y2=t.y+t.h/2;const mx=(x1+x2)/2;s+=`<svg class="dspl" style="left:0;top:0;width:1px;height:1px;overflow:visible"><path d="M${x1},${y1}C${mx},${y1} ${mx},${y2} ${x2},${y2}" fill="none" stroke="#9464F5" stroke-width="${3/V.z}" stroke-dasharray="${8/V.z} ${6/V.z}"/><circle cx="${x1}" cy="${y1}" r="${7/V.z}" fill="#9464F5"/><path d="M${x2},${y2}l${-14/V.z},${-8/V.z}v${16/V.z}z" fill="#9464F5"/></svg>`}));return s}
const guides=g=>{const el=$('#dsguides');if(!el)return;const t=1/V.z;el.innerHTML=g.map(a=>{const v=a[0]=='v',m=(a[4]||[]).map(p=>`<em class="dsxm" style="${v?`left:${a[1]}px;top:${p}px`:`left:${p}px;top:${a[1]}px`}"></em>`).join('');return(v?`<i class="dsg" style="left:${a[1]}px;top:${a[2]}px;width:${t}px;height:${a[3]-a[2]}px;margin-left:${-t/2}px"></i>`:`<i class="dsg" style="top:${a[1]}px;left:${a[2]}px;height:${t}px;width:${a[3]-a[2]}px;margin-top:${-t/2}px"></i>`)+m}).join('')};
/* ---- select helpers ---- */
DSX.select=(ids,keepSheet)=>{V.sel=ids;V.fsel=null;if(ids.length){const f=frameOf(ids[0]);if(f)V.cf=f.id}$$('.dsf').forEach(e=>{e.classList.toggle('cur',e.dataset.f==V.cf);e.classList.remove('fsel')});DSX.overlay();DSX.ctxbar();if(!keepSheet)DSX.refresh()};
DSX.selectLayer=(id,add)=>{const l=LAY(id);if(!l)return;let ids=l.gid?frameOf(id).layers.filter(x=>x.gid==l.gid).map(x=>x.id):[id];if(add||V.multi){const cur=new Set(V.sel);const has=ids.every(i=>cur.has(i));ids.forEach(i=>has?cur.delete(i):cur.add(i));ids=[...cur]}DSX.select(ids)};
/* ---- layer ops ---- */
DSX.addLayer=(l,o={})=>{const f=F();if(!f)return;if(!o.keepPos){l.x=Math.round((f.w-l.w)/2);l.y=Math.round((f.h-l.h)/2)}if(!l.nm)l.nm=({text:'Text',image:'Image',rect:'Rectangle',ellipse:'Ellipse',path:'Vector'}[l.t]||DSX.SHAPES[l.t]||'Layer');f.layers.push(l);DSX.RF(f);DSX.select([l.id]);DSX.commit();return l};
DSX.del=()=>{if(V.fsel&&!SEL().length){DSX.delFrame();return}SEL().forEach(l=>{const f=frameOf(l.id);f.layers=f.layers.filter(x=>x!==l)});const f=F();V.sel=[];if(f)DSX.RF(f);DSX.overlay();DSX.ctxbar();DSX.refresh();DSX.commit()};
DSX.dup=()=>{if(V.fsel&&!SEL().length){DSX.dupFrame();return}const out=[];const ng={};SEL().forEach(l=>{const f=frameOf(l.id),c=JSON.parse(JSON.stringify(l));c.id=uid();c.x+=24;c.y+=24;c.nm=l.nm+' copy';if(l.gid){ng[l.gid]=ng[l.gid]||uid('g');c.gid=ng[l.gid]}f.layers.push(c);out.push(c.id)});DSX.RF(F());DSX.select(out);DSX.commit()};
DSX.z=(dir)=>{const L=SEL();if(!L.length)return;const f=frameOf(L[0].id),arr=f.layers;const ids=new Set(L.map(l=>l.id));
 if(dir=='front'){f.layers=arr.filter(l=>!ids.has(l.id)).concat(arr.filter(l=>ids.has(l.id)))}else if(dir=='back'){f.layers=arr.filter(l=>ids.has(l.id)).concat(arr.filter(l=>!ids.has(l.id)))}
 else if(dir=='up'){for(let i=arr.length-2;i>=0;i--)if(ids.has(arr[i].id)&&!ids.has(arr[i+1].id)){[arr[i],arr[i+1]]=[arr[i+1],arr[i]]}}else{for(let i=1;i<arr.length;i++)if(ids.has(arr[i].id)&&!ids.has(arr[i-1].id)){[arr[i],arr[i-1]]=[arr[i-1],arr[i]]}}
 DSX.RF(f);DSX.refresh();DSX.commit()};
DSX.align=(k)=>{const L=SEL();if(!L.length)return;const f=frameOf(L[0].id);let x0=0,y0=0,x1=f.w,y1=f.h;if(L.length>1&&k[0]!='f'){x0=Math.min(...L.map(l=>l.x));y0=Math.min(...L.map(l=>l.y));x1=Math.max(...L.map(l=>l.x+l.w));y1=Math.max(...L.map(l=>l.y+l.h))}
 L.forEach(l=>{if(k=='l'||k=='fl')l.x=x0;if(k=='r'||k=='fr')l.x=x1-l.w;if(k=='ch'||k=='fch')l.x=(x0+x1)/2-l.w/2;if(k=='t'||k=='ft')l.y=y0;if(k=='b'||k=='fb')l.y=y1-l.h;if(k=='cv'||k=='fcv')l.y=(y0+y1)/2-l.h/2});
 DSX.RF(f);DSX.refresh();DSX.commit()};
DSX.distribute=(ax)=>{const L=SEL().slice().sort((a,b)=>ax=='h'?a.x-b.x:a.y-b.y);if(L.length<3)return;const f=frameOf(L[0].id);const tot=L.reduce((s,l)=>s+(ax=='h'?l.w:l.h),0),a=ax=='h'?L[0].x:L[0].y,b=ax=='h'?L[L.length-1].x+L[L.length-1].w:L[L.length-1].y+L[L.length-1].h;const gap=(b-a-tot)/(L.length-1);let p=a;L.forEach(l=>{if(ax=='h'){l.x=p;p+=l.w+gap}else{l.y=p;p+=l.h+gap}});DSX.RF(f);DSX.commit()};
DSX.group=()=>{const L=SEL();if(L.length<2)return;const g=uid('g');L.forEach(l=>l.gid=g);DSX.toast('Grouped');DSX.refresh();DSX.commit()};
DSX.ungroup=()=>{SEL().forEach(l=>l.gid='');DSX.toast('Ungrouped');DSX.refresh();DSX.commit()};
DSX.lock=()=>{const L=SEL();const v=!L[0].lk;L.forEach(l=>l.lk=v?1:0);DSX.RF(F());DSX.ctxbar();DSX.refresh();DSX.commit()};
DSX.flip=(a)=>{SEL().forEach(l=>{l[a]=l[a]?0:1;DSX.RL(l)});DSX.commit()};
let CLIP=null;DSX.copy=()=>{CLIP=JSON.parse(JSON.stringify(SEL()));DSX.toast('Copied')};
DSX.paste=()=>{if(!CLIP||!F())return;const out=[];CLIP.forEach(c=>{const l=JSON.parse(JSON.stringify(c));l.id=uid();l.x+=20;l.y+=20;F().layers.push(l);out.push(l.id)});DSX.RF(F());DSX.select(out);DSX.commit()};
DSX.selectAll=()=>{const f=F();if(f)DSX.select(f.layers.filter(l=>!l.lk&&!l.hd).map(l=>l.id))};
DSX.toast=m=>toast(m);
/* ---- frames as selectable objects (move, resize, corner radius, delete, duplicate) ---- */
DSX.selectFrame=id=>{const f=D.frames.find(x=>x.id==id);if(!f)return;V.sel=[];V.fsel=id;V.cf=id;$$('.dsf').forEach(e=>{e.classList.toggle('cur',e.dataset.f==V.cf);e.classList.toggle('fsel',e.dataset.f==id)});DSX.overlay();DSX.ctxbar();DSX.refresh()};
DSX.frameStyle=f=>{const el=$(`.dsf[data-f="${f.id}"]`);if(!el)return DSX.RF(f);el.style.left=f.x+'px';el.style.top=f.y+'px';el.style.width=f.w+'px';el.style.height=f.h+'px';
 const fb=$('.dsfb',el);if(fb){const rr=DSX.frameR(f);if(rr.some(v=>v>0)){fb.style.borderRadius=rr.map(v=>v+'px').join(' ');fb.style.overflow=f.clip?'hidden':''}else{fb.style.borderRadius='';fb.style.overflow=''}}
 const sm=$('.dsft small',el);if(sm)sm.textContent=' '+f.w+'×'+f.h};
DSX.delFrame=()=>{const f=D.frames.find(x=>x.id==V.fsel);if(!f)return;D.frames=D.frames.filter(x=>x!==f);V.cf=D.frames[0]&&D.frames[0].id;V.sel=[];V.fsel=null;DSX.RA();DSX.commit();DSX.refresh()};
DSX.dupFrame=()=>{const f=D.frames.find(x=>x.id==V.fsel);if(!f)return;const c=JSON.parse(JSON.stringify(f));c.id=uid('f');c.nm+=' copy';c.x=f.x+f.w+120;c.layers.forEach(l=>l.id=uid());D.frames.push(c);V.cf=c.id;V.fsel=c.id;DSX.RA();DSX.fit();DSX.commit();DSX.refresh()};
/* ---- gestures ---- */
const P=new Map();let op=null,pinch=null;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
/* ---- cursors, hover outline, alt-measure (Figma-style) ---- */
const CURC={};
const RSA={e:0,w:0,se:45,nw:45,s:90,n:90,sw:135,ne:135},RTA={nw:0,ne:90,se:180,sw:270},RSF={e:'ew-resize',w:'ew-resize',n:'ns-resize',s:'ns-resize',nw:'nwse-resize',se:'nwse-resize',ne:'nesw-resize',sw:'nesw-resize'};
const mkcur=(kind,ang,fb)=>{ang=((Math.round(ang||0)%360)+360)%360;if(kind=='rs')ang%=180;const k=kind+ang+(fb||'');if(CURC[k])return CURC[k];let b;
 if(kind=='rs')b=`<g transform='rotate(${ang} 16 16)'><path d='M3 16L10 10v4h12v-4l7 6-7 6v-4H10v4z' fill='#000' stroke='#fff' stroke-width='1.6' stroke-linejoin='round'/></g>`;
 else if(kind=='rt')b=`<g transform='rotate(${ang} 16 16)'><path d='M10 20A10 10 0 0 1 20 10' fill='none' stroke='#fff' stroke-width='5.2'/><path d='M10 20A10 10 0 0 1 20 10' fill='none' stroke='#000' stroke-width='2'/><path d='M10 27.5L5.6 20.2h8.8z' fill='#000' stroke='#fff' stroke-width='1.5' stroke-linejoin='round'/><path d='M27.5 10L20.2 5.6v8.8z' fill='#000' stroke='#fff' stroke-width='1.5' stroke-linejoin='round'/></g>`;
 else b=`<path d='M16 2.5l5 6h-3v5.5h5.5v-3l6 5-6 5v-3H18v5.5h3l-5 6-5-6h3V18H8.5v3l-6-5 6-5v3H14V8.5h-3z' fill='#000' stroke='#fff' stroke-width='1.5' stroke-linejoin='round'/>`;
 return CURC[k]=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>${b}</svg>`)}") 16 16, ${fb||'default'}`};
const setCur=c=>{const v=view();if(v&&v.__cur!==c){v.__cur=c;v.style.cursor=c}};
const curFor=h=>{const k=h.dataset.h,L=SEL(),rot=L.length==1?(L[0].rot||0):0;if(k=='rot')return mkcur('rt',h.dataset.c=='knob'?rot:(RTA[h.dataset.c]||0)+rot,'crosshair');if(k=='rad')return 'default';return mkcur('rs',(RSA[k]||0)+rot,RSF[k])};
const hoverBox=(b,cls)=>{const el=$('#dshov');if(!el)return;if(!b){el.style.display='none';return}el.style.cssText=`display:block;${boxCSS(b)}`;el.className='dshov'+(cls?' '+cls:'')};
const clearHover=()=>{if(HOV!==null){HOV=null;hoverBox(null);const m=$('#dsmeas');if(m)m.innerHTML=''}};
const showH=(b,key,cls,A)=>{if(HOV===key)return;HOV=key;hoverBox(b,cls);const m=$('#dsmeas');if(m)m.innerHTML='';if(A)drawMeasure(A,b)};
const tip=(x,y,txt)=>{const g=$('#dsguides');if(g)g.innerHTML=`<i class="dsang" style="left:${x+16/V.z}px;top:${y+18/V.z}px">${txt}</i>`};
function drawMeasure(a,b){const m=$('#dsmeas');if(!m)return;const A={x0:a.x,y0:a.y,x1:a.x+a.w,y1:a.y+a.h},B={x0:b.x,y0:b.y,x1:b.x+b.w,y1:b.y+b.h},t=1/V.z;let h='';
 const ov1=(a0,a1,b0,b1)=>{const s=Math.max(a0,b0),e=Math.min(a1,b1);return e>s?[s,e]:null};
 const seg=(a0,a1,b0,b1)=>{if(a1<=b0)return[[a1,b0,b0]];if(b1<=a0)return[[b1,a0,b1]];const r=[];if(a0!==b0)r.push([Math.min(a0,b0),Math.max(a0,b0),null]);if(a1!==b1)r.push([Math.min(a1,b1),Math.max(a1,b1),null]);return r};
 const fm=n=>{const r=Math.round(n*10)/10;return Number.isInteger(r)?r:r.toFixed(1)};
 const oX=ov1(A.x0,A.x1,B.x0,B.x1),oY=ov1(A.y0,A.y1,B.y0,B.y1);
 if(!oX||oY){const y=oY?(oY[0]+oY[1])/2:(A.y0+A.y1)/2;seg(A.x0,A.x1,B.x0,B.x1).forEach(s=>{if(s[1]-s[0]<.5)return;h+=`<i class="dsm h" style="left:${s[0]}px;top:${y}px;width:${s[1]-s[0]}px"></i><b class="dsml" style="left:${(s[0]+s[1])/2}px;top:${y-13*t}px">${fm(s[1]-s[0])}</b>`;if(!oY&&s[2]!=null){const yb=y<B.y0?B.y0:B.y1;h+=`<i class="dsm xv" style="left:${s[2]}px;top:${Math.min(y,yb)}px;height:${Math.abs(yb-y)}px"></i>`}})}
 if(!oY||oX){const x=oX?(oX[0]+oX[1])/2:(A.x0+A.x1)/2;seg(A.y0,A.y1,B.y0,B.y1).forEach(s=>{if(s[1]-s[0]<.5)return;h+=`<i class="dsm v" style="top:${s[0]}px;left:${x}px;height:${s[1]-s[0]}px"></i><b class="dsml" style="top:${(s[0]+s[1])/2}px;left:${x+15*t}px">${fm(s[1]-s[0])}</b>`;if(!oX&&s[2]!=null){const xb=x<B.x0?B.x0:B.x1;h+=`<i class="dsm xh" style="top:${s[2]}px;left:${Math.min(x,xb)}px;width:${Math.abs(xb-x)}px"></i>`}})}
 m.innerHTML=h}
function hoverAt(t,cx,cy,alt){const v=view();if(!v)return;
 if(op){return}
 if(V.tool!='select'||V.editing||V.protoPlay||V.proto){setCur('');clearHover();return}
 if(!t||!t.closest||t.closest('.dsctrl,.dsempty')){setCur('');clearHover();return}
 const h=t.closest('[data-h]');
 if(h){setCur(curFor(h));clearHover();return}
 const S0=SEL(),selB=S0.length?unionBox(S0):null,le=t.closest('.dsl'),l=le&&LAY(le.dataset.l);
 if(l&&!l.lk){
  if(V.sel.includes(l.id)){setCur(V.mvc===0?'default':mkcur('mv',0,'move'));clearHover();return}
  setCur('default');
  const gm=l.gid?frameOf(l.id).layers.filter(x=>x.gid==l.gid&&!x.hd):[l],b=gm.length>1?unionBox(gm):layerBox(l),ms=alt&&selB;
  showH(b,(ms?'m':'h')+gm.map(x=>x.id).join(),ms?'meas':'',ms?selB:null);return}
 if(l&&l.lk){setCur('default');clearHover();return}
 const ft=t.closest('[data-ft]');
 if(ft){const f=D.frames.find(x=>x.id==ft.dataset.ft);if(f){setCur('');showH({x:f.x,y:f.y,w:f.w,h:f.h,r:0},'f'+f.id,'fr',null);return}}
 const fe=t.closest('.dsf');
 if(alt&&selB&&fe){const f=D.frames.find(x=>x.id==fe.dataset.f);if(f){setCur('');showH({x:f.x,y:f.y,w:f.w,h:f.h,r:0},'mf'+f.id,'meas',selB);return}}
 setCur('');clearHover()}
DSX.hoverRe=alt=>{if(!LHE||op)return;hoverAt(document.elementFromPoint(LHE.x,LHE.y),LHE.x,LHE.y,alt)};
function snapMove(base,dx,dy,f,ids){const thr=7/V.z;const xs=[[0,0,f.h],[f.w/2,0,f.h],[f.w,0,f.h]],ys=[[0,0,f.w],[f.h/2,0,f.w],[f.h,0,f.w]];f.layers.forEach(l=>{if(ids.has(l.id)||l.hd)return;xs.push([l.x,l.y,l.y+l.h],[l.x+l.w/2,l.y,l.y+l.h],[l.x+l.w,l.y,l.y+l.h]);ys.push([l.y,l.x,l.x+l.w],[l.y+l.h/2,l.x,l.x+l.w],[l.y+l.h,l.x,l.x+l.w])});
 let nx=base.x+dx,ny=base.y+dy,g=[];if(!V.snap)return{x:nx,y:ny,g};
 let bx=null,by=null;[0,base.w/2,base.w].forEach(o=>{xs.forEach(t=>{const d=t[0]-(nx+o);if(Math.abs(d)<thr&&(!bx||Math.abs(d)<Math.abs(bx.d)))bx={d,t}})});[0,base.h/2,base.h].forEach(o=>{ys.forEach(t=>{const d=t[0]-(ny+o);if(Math.abs(d)<thr&&(!by||Math.abs(d)<Math.abs(by.d)))by={d,t}})});
 if(bx)nx+=bx.d;if(by)ny+=by.d;
 if(bx){const a=Math.min(ny,bx.t[1]),b=Math.max(ny+base.h,bx.t[2]);g.push(['v',f.x+bx.t[0],f.y+a,f.y+b,[...new Set([f.y+ny,f.y+ny+base.h,f.y+bx.t[1],f.y+bx.t[2]])]])}
 if(by){const a=Math.min(nx,by.t[1]),b=Math.max(nx+base.w,by.t[2]);g.push(['h',f.y+by.t[0],f.x+a,f.x+b,[...new Set([f.x+nx,f.x+nx+base.w,f.x+by.t[1],f.x+by.t[2]])]])}
 if(V.grid){nx=Math.round(nx/8)*8;ny=Math.round(ny/8)*8}return{x:nx,y:ny,g}}
function onDown(e){if(V.editing||V.protoPlay||e.button===2||(e.ctrlKey&&/Mac|iPhone|iPad/.test(navigator.platform||'')))return;const v=view();if(e.target.closest('.dsctrl,.dsempty'))return;
 v.setPointerCapture&&v.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(P.size==2){op=null;const[a,b]=[...P.values()];pinch={d:dist(a,b),z:V.z,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,px:V.px,py:V.py};return}
 const t=e.target,[wx,wy]=toWorld(e.clientX,e.clientY);const h=t.closest('[data-h]');
 if(h&&!SEL().length&&V.fsel){const f=D.frames.find(x=>x.id==V.fsel),hk=h.dataset.h;if(f&&hk!='rot'){if(hk=='rad'){op={k:'frad',i:+h.dataset.i,f,o:{w:f.w,h:f.h,r:DSX.frameR(f).slice(),r0:JSON.stringify(f.r)}};setCur('default');return}op={k:'frs',h:hk,sx:wx,sy:wy,f,o:{x:f.x,y:f.y,w:f.w,h:f.h}};setCur(curFor(h));return}}
 if(h&&SEL().length){const L=SEL(),hk=h.dataset.h;
  if(L.length>1){op={k:'rsm',h:hk,sx:wx,sy:wy,bb:unionBox(L),items:L.map(q=>{const f=frameOf(q.id);return{l:q,f,x:f.x+q.x,y:f.y+q.y,w:q.w,h:q.h,fs:q.fs}}),mv:0};setCur(curFor(h));return}
  const l=L[0],f=frameOf(l.id);
  if(hk=='rad'){op={k:'rad',i:+h.dataset.i,id:l.id,l:JSON.parse(JSON.stringify(l)),cx:f.x+l.x+l.w/2,cy:f.y+l.y+l.h/2};setCur('default');return}
  if(hk=='rot'){const cx=f.x+l.x+l.w/2,cy=f.y+l.y+l.h/2;op={k:'rot',h:'rot',a0:Math.atan2(wy-cy,wx-cx),sx:wx,sy:wy,l:JSON.parse(JSON.stringify(l)),id:l.id,ids:[l.id],c:h.dataset.c};ov().classList.add('rotating');setCur(curFor(h));return}
  op={k:'rs',h:hk,sx:wx,sy:wy,l:JSON.parse(JSON.stringify(l)),id:l.id,ids:L.map(x=>x.id)};setCur(curFor(h));return}
 if(V.tool=='draw'){const f=frameAt(wx,wy);if(!f)return;V.cf=f.id;op={k:'draw',pts:[[wx,wy]],f};if(V.brush.eraser){op.k='erase'}return}
 if(V.tool=='text'||V.tool=='shape'||V.tool=='frame'){const f=V.tool=='frame'?null:(frameAt(wx,wy)||nearestFrame(wx,wy));if(V.tool!='frame'&&!f){return}if(f)V.cf=f.id;op={k:'create',tool:V.tool,sx:wx,sy:wy,f,mv:0};return}
 const ft=t.closest('[data-ft]');if(ft){const f=D.frames.find(x=>x.id==ft.dataset.ft);DSX.selectFrame(f.id);op={k:'fmove',f,sx:wx,sy:wy,ox:f.x,oy:f.y,mv:0};return}
 const le=t.closest('.dsl');if(le&&!V.protoEdit){const l=LAY(le.dataset.l);if(l&&!l.lk){const was=V.sel.includes(l.id);{const addK=e.shiftKey||e.metaKey||(e.ctrlKey&&!/Mac|iPhone|iPad/.test(navigator.platform||''));if(!was||(addK||V.multi))DSX.selectLayer(l.id,addK)}const L=SEL();op={k:'move',sx:wx,sy:wy,was,wasText:was&&l.t=='text'&&V.sel.length==1,items:L.map(x=>({l:x,x:x.x,y:x.y})),mv:0,f:frameOf(l.id)};return}}
 if(le&&V.protoEdit){const l=LAY(le.dataset.l);DSX.select([l.id]);DSX.openSheet('design','link');return}
 const fe=t.closest('.dsf');if(fe){V.cf=fe.dataset.f;$$('.dsf').forEach(x=>x.classList.toggle('cur',x.dataset.f==V.cf))}
 op={k:'pan',sx:e.clientX,sy:e.clientY,px:V.px,py:V.py,mv:0,tap:1};if(V.tool=='select')setCur('grabbing')}
function nearestFrame(x,y){let best=null,bd=1e18;D.frames.forEach(f=>{const dx=Math.max(f.x-x,0,x-(f.x+f.w)),dy=Math.max(f.y-y,0,y-(f.y+f.h)),d=dx*dx+dy*dy;if(d<bd){bd=d;best=f}});return best}
function frameAt(x,y){return D.frames.find(f=>x>=f.x&&x<=f.x+f.w&&y>=f.y&&y<=f.y+f.h)||null}
DSX.frameAt=frameAt;
function onMove(e){if(!P.has(e.pointerId)){if(e.pointerType!='touch'){LHE={x:e.clientX,y:e.clientY};hoverAt(e.target,e.clientX,e.clientY,e.altKey)}return}P.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pinch&&P.size>=2){const[a,b]=[...P.values()];const nz=clamp(pinch.z*dist(a,b)/pinch.d,.02,8),mx=(a.x+b.x)/2,my=(a.y+b.y)/2,r=view().getBoundingClientRect();const wx=(pinch.mx-r.left-pinch.px)/pinch.z,wy=(pinch.my-r.top-pinch.py)/pinch.z;V.z=nz;V.px=mx-r.left-wx*nz;V.py=my-r.top-wy*nz;applyView();return}
 if(!op)return;const[wx,wy]=toWorld(e.clientX,e.clientY);
 if(op.k=='pan'){const dx=e.clientX-op.sx,dy=e.clientY-op.sy;if(Math.abs(dx)+Math.abs(dy)>4)op.mv=1;V.px=op.px+dx;V.py=op.py+dy;applyView();return}
 if(op.k=='fmove'){const dx=wx-op.sx,dy=wy-op.sy;if(Math.abs(dx*V.z)+Math.abs(dy*V.z)>4)op.mv=1;if(!op.mv)return;op.f.x=Math.round(op.ox+dx);op.f.y=Math.round(op.oy+dy);const el=$(`.dsf[data-f="${op.f.id}"]`);el.style.left=op.f.x+'px';el.style.top=op.f.y+'px';DSX.moveOverlay();return}
 if(op.k=='frs'){const o=op.o,f=op.f,hx={nw:-1,n:0,ne:1,e:1,se:1,s:0,sw:-1,w:-1}[op.h],hy={nw:-1,n:-1,ne:-1,e:0,se:1,s:1,sw:1,w:0}[op.h],al=e.altKey,k2=al?2:1,dx=wx-op.sx,dy=wy-op.sy;
  let w=o.w+hx*dx*k2,h=o.h+hy*dy*k2;if(e.shiftKey){const k=(hx&&hy)?Math.max(w/o.w,h/o.h):hx?w/o.w:h/o.h;w=o.w*k;h=o.h*k}
  f.w=Math.round(Math.max(8,w));f.h=Math.round(Math.max(8,h));const dw=f.w-o.w,dh=f.h-o.h;f.x=Math.round(al?o.x-dw/2:hx<0?o.x-dw:hx>0?o.x:o.x-dw/2);f.y=Math.round(al?o.y-dh/2:hy<0?o.y-dh:hy>0?o.y:o.y-dh/2);
  DSX.frameStyle(f);DSX.moveOverlay();return}
 if(op.k=='frad'){const f=op.f,o=op.o,i=op.i,lx=wx-f.x,ly=wy-f.y;const ex=(i==0||i==3)?lx:o.w-lx,ey=(i==0||i==1)?ly:o.h-ly;const r=Math.round(clamp((ex+ey)/2-11/V.z,0,Math.min(o.w,o.h)/2));
  if(e.altKey){const a=o.r.slice();a[i]=r;f.r=a}else f.r=[r,r,r,r];DSX.frameStyle(f);DSX.moveOverlay();tip(wx,wy,r+'');return}
 if(op.k=='move'){const dx=wx-op.sx,dy=wy-op.sy;if(!op.mv&&Math.abs(dx*V.z)+Math.abs(dy*V.z)<4)return;if(!op.mv){op.mv=1;{const ovr=ov();ovr&&ovr.classList.add('moving')}if(V.mvc!==0)setCur(mkcur('mv',0,'move'))}const ids=new Set(op.items.map(i=>i.l.id));
  const bx=Math.min(...op.items.map(i=>i.x)),by=Math.min(...op.items.map(i=>i.y)),bw=Math.max(...op.items.map(i=>i.x+i.l.w))-bx,bh=Math.max(...op.items.map(i=>i.y+i.l.h))-by;
  const s=snapMove({x:bx,y:by,w:bw,h:bh},dx,dy,op.f,ids);const ax=s.x-bx,ay=s.y-by;op.items.forEach(i=>{i.l.x=rnd(i.x+ax,1);i.l.y=rnd(i.y+ay,1);const el=$(`.dsl[data-l="${i.l.id}"]`);if(el){el.style.left=i.l.x+'px';el.style.top=i.l.y+'px'}});DSX.moveOverlay();guides(s.g);return}
 if(op.k=='rot'){const l=LAY(op.id),f=frameOf(l.id),cx=f.x+op.l.x+op.l.w/2,cy=f.y+op.l.y+op.l.h/2;let a=op.l.rot+(Math.atan2(wy-cy,wx-cx)-op.a0)*180/Math.PI;a=((a%360)+540)%360-180;const sn=Math.round(a/15)*15;if(e.shiftKey||Math.abs(a-sn)<2.5)a=sn;l.rot=Math.round(a);const el=$(`.dsl[data-l="${l.id}"]`);el.style.transform=`rotate(${l.rot}deg) scale(${l.fx?-1:1},${l.fy?-1:1})`;DSX.moveOverlay();tip(wx,wy,l.rot+'°');return}
 if(op.k=='rs'){const l=LAY(op.id),o=op.l,rad=o.rot*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad);const dx=wx-op.sx,dy=wy-op.sy;const ld=[dx*c+dy*s,-dx*s+dy*c];const hx={nw:-1,n:0,ne:1,e:1,se:1,s:0,sw:-1,w:-1}[op.h],hy={nw:-1,n:-1,ne:-1,e:0,se:1,s:1,sw:1,w:0}[op.h];const al=e.altKey,k2=al?2:1;
  let w=o.w+hx*ld[0]*k2,h=o.h+hy*ld[1]*k2;const corner=hx&&hy;const keep=(corner&&(l.t=='image'||l.t=='text'||l.la))||e.shiftKey;
  if(keep){const k=corner?Math.max(w/o.w,h/o.h):hx?w/o.w:h/o.h;w=o.w*k;h=o.h*k}
  w=Math.max(8,w);h=Math.max(8,h);if(l.t=='text'){if(corner){const k=w/o.w;l.fs=Math.max(6,Math.round(o.fs*k));w=o.w*k;h=o.h*k}else if(hy){w=o.w;h=o.h}}
  const dw=w-o.w,dh=h-o.h,ox=al?0:hx*dw/2,oy=al?0:hy*dh/2;const ccx=o.x+o.w/2+(ox*c-oy*s),ccy=o.y+o.h/2+(ox*s+oy*c);l.w=Math.round(w);l.h=l.t=='text'&&!corner?l.h:Math.round(h);l.x=Math.round(ccx-l.w/2);l.y=Math.round(ccy-l.h/2);
  DSX.RL(l);DSX.moveOverlay();return}
 if(op.k=='rsm'){const bb=op.bb,hx={nw:-1,n:0,ne:1,e:1,se:1,s:0,sw:-1,w:-1}[op.h],hy={nw:-1,n:-1,ne:-1,e:0,se:1,s:1,sw:1,w:0}[op.h],al=e.altKey,k2=al?2:1,dx=wx-op.sx,dy=wy-op.sy;if(!op.mv&&Math.abs(dx*V.z)+Math.abs(dy*V.z)<2)return;op.mv=1;
  let w=bb.w+hx*dx*k2,h=bb.h+hy*dy*k2;const corner=hx&&hy;if(corner||e.shiftKey){const k=corner?Math.max(w/bb.w,h/bb.h):hx?w/bb.w:h/bb.h;w=bb.w*k;h=bb.h*k}
  w=Math.max(8,w);h=Math.max(8,h);const sx=w/bb.w,sy=h/bb.h,dw=w-bb.w,dh=h-bb.h;
  const nx=al?bb.x-dw/2:hx<0?bb.x-dw:hx>0?bb.x:bb.x-dw/2,ny=al?bb.y-dh/2:hy<0?bb.y-dh:hy>0?bb.y:bb.y-dh/2;
  const uni=corner||e.shiftKey,kf=Math.sqrt(sx*sy);
  op.items.forEach(it=>{const l=it.l;l.x=Math.round(nx+(it.x-bb.x)*sx-it.f.x);l.y=Math.round(ny+(it.y-bb.y)*sy-it.f.y);l.w=Math.max(4,Math.round(it.w*sx));if(l.t=='text'){if(uni)l.fs=Math.max(6,Math.round(it.fs*kf))}else l.h=Math.max(4,Math.round(it.h*sy));DSX.RL(l)});DSX.overlay();return}
 if(op.k=='rad'){const l=LAY(op.id),o=op.l,rad=o.rot*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad),dx=wx-op.cx,dy=wy-op.cy,lx=dx*c+dy*s+o.w/2,ly=-dx*s+dy*c+o.h/2,i=op.i;const ex=(i==0||i==3)?lx:o.w-lx,ey=(i==0||i==1)?ly:o.h-ly;const r=Math.round(clamp((ex+ey)/2-11/V.z,0,Math.min(o.w,o.h)/2));
  if(e.altKey){const a=(o.r||[0,0,0,0]).slice();a[i]=r;l.r=a}else l.r=[r,r,r,r];DSX.RL(l);DSX.moveOverlay();tip(wx,wy,r+'');return}
 if(op.k=='create'){const dx=wx-op.sx,dy=wy-op.sy;if(Math.abs(dx*V.z)+Math.abs(dy*V.z)>6)op.mv=1;if(!op.mv)return;const g=$('#dsguides');const x=Math.min(op.sx,wx),y=Math.min(op.sy,wy);g.innerHTML=`<i class="dsrubber" style="left:${x}px;top:${y}px;width:${Math.abs(dx)}px;height:${Math.abs(dy)}px"></i>`;return}
 if(op.k=='draw'){const last=op.pts[op.pts.length-1];if(Math.hypot(wx-last[0],wy-last[1])*V.z<2)return;op.pts.push([wx,wy]);const g=$('#dsguides');g.innerHTML=`<svg style="position:absolute;left:0;top:0;overflow:visible"><path d="${pathFromPts(op.pts,V.brush.sm)}" fill="none" stroke="${V.brush.c}" stroke-opacity="${V.brush.o}" stroke-width="${V.brush.w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;return}
 if(op.k=='erase'){const el=document.elementFromPoint(e.clientX,e.clientY);const le=el&&el.closest('.dsl-path');if(le){const l=LAY(le.dataset.l);if(l&&l.dr&&!l.lk){const f=frameOf(l.id);f.layers=f.layers.filter(x=>x!==l);le.remove();op.did=1}}return}}
function pathFromPts(p,sm){if(p.length<2)return `M${p[0][0]},${p[0][1]}l.01,0`;if(sm<.1||p.length<3)return 'M'+p.map(a=>rnd(a[0],1)+','+rnd(a[1],1)).join('L');let d=`M${p[0][0]},${p[0][1]}`;for(let i=1;i<p.length-1;i++){const mx=(p[i][0]+p[i+1][0])/2,my=(p[i][1]+p[i+1][1])/2;d+=`Q${rnd(p[i][0],1)},${rnd(p[i][1],1)} ${rnd(mx,1)},${rnd(my,1)}`}const l=p[p.length-1];return d+`L${rnd(l[0],1)},${rnd(l[1],1)}`}
function onUp(e){P.delete(e.pointerId);if(pinch){if(P.size<2)pinch=null;if(!P.size)op=null;return}
 const o=op;op=null;if(!o)return;const g=$('#dsguides');if(g)g.innerHTML='';{const ovr=ov();ovr&&ovr.classList.remove('moving','rotating');setCur('')}
 if(o.k=='pan'){if(!o.mv){DSX.select([]);$$('.dsf').forEach(x=>x.classList.toggle('cur',x.dataset.f==V.cf))}return}
 if(o.k=='fmove'){if(o.mv){DSX.commit();DSX.overlay()}else{DSX.openSheet('design')}return}
 if(o.k=='frs'||o.k=='frad'){const f=o.f,ch=o.k=='frs'?(f.x!=o.o.x||f.y!=o.o.y||f.w!=o.o.w||f.h!=o.o.h):JSON.stringify(f.r)!=o.o.r0;if(ch){DSX.RF(f);DSX.commit();DSX.refresh()}return}
 if(o.k=='move'){if(o.mv){reparent(o);DSX.commit()}else if(o.wasText){DSX.editText(V.sel[0])}return}
 if(o.k=='rot'||o.k=='rs'||o.k=='rad'){const l=LAY(o.id),q=o.l;if(l.x!=q.x||l.y!=q.y||l.w!=q.w||l.h!=q.h||l.rot!=q.rot||l.fs!=q.fs||JSON.stringify(l.r)!=JSON.stringify(q.r)){DSX.RL(l);DSX.commit();DSX.refresh()}return}
 if(o.k=='rsm'){if(o.mv){o.items.forEach(it=>DSX.RL(it.l));DSX.commit();DSX.refresh()}DSX.overlay();return}
 if(o.k=='erase'){if(o.did){DSX.RF(F());DSX.commit()}return}
 if(o.k=='draw'){if(o.pts.length<1)return;const xs=o.pts.map(p=>p[0]),ys=o.pts.map(p=>p[1]);const bw=V.brush.w/2;const x0=Math.min(...xs)-bw,y0=Math.min(...ys)-bw,x1=Math.max(...xs)+bw,y1=Math.max(...ys)+bw;const rel=o.pts.map(p=>[p[0]-x0,p[1]-y0]);const d=pathFromPts(rel,V.brush.sm);
  const l=DSX.newLayer('path',{nm:'Drawing',x:Math.round(x0-o.f.x),y:Math.round(y0-o.f.y),w:Math.max(2,Math.round(x1-x0)),h:Math.max(2,Math.round(y1-y0)),p:d,vw:Math.max(2,Math.round(x1-x0)),vh:Math.max(2,Math.round(y1-y0)),po:1,dr:1,fl:{t:'solid',c:'#000',c2:'#000',c3:'',a:0,o:0},st:{c:V.brush.c,w:V.brush.w,d:0,o:V.brush.o}});o.f.layers.push(l);DSX.RF(o.f);DSX.commit();V.sel=[];DSX.overlay();return}
 if(o.k=='create'){const f=o.f;const dx=Math.abs(e.clientX?toWorld(e.clientX,e.clientY)[0]-o.sx:0),dy=Math.abs(toWorld(e.clientX,e.clientY)[1]-o.sy);
  const[wx,wy]=toWorld(e.clientX,e.clientY);const x0=Math.min(o.sx,wx),y0=Math.min(o.sy,wy),w=Math.abs(wx-o.sx),h=Math.abs(wy-o.sy);
  if(o.tool=='frame'){const fw=o.mv?Math.round(w):390,fh=o.mv?Math.round(h):844;const nf=DSX.newFrame(fw,fh,'Frame '+(D.frames.length+1),{x:Math.round(o.mv?x0:o.sx),y:Math.round(o.mv?y0:o.sy)});D.frames.push(nf);V.cf=nf.id;DSX.RA();DSX.select([]);DSX.setTool('select');DSX.commit();return}
  if(o.tool=='text'){const l=DSX.newText({fl:{t:'solid',c:DSX.ink(f),c2:'#FF704D',c3:'',a:45,o:1},x:Math.round(o.mv?x0-f.x:o.sx-f.x),y:Math.round(o.mv?y0-f.y:o.sy-f.y),w:o.mv?Math.max(80,Math.round(w)):Math.round(Math.min(f.w*.7,420)),fs:Math.round(clamp(f.w/14,18,96)),nm:'Text'});if(!o.mv){const cx=o.sx-f.x-l.w/2;l.x=Math.round(frameAt(o.sx,o.sy)===f?clamp(cx,0,f.w-l.w):cx)}f.layers.push(l);DSX.RF(f);DSX.select([l.id]);DSX.setTool('select');DSX.commit();setTimeout(()=>DSX.editText(l.id,1),60);return}
  if(o.tool=='shape'){const k=V.shape;const sz=Math.round(Math.min(f.w,f.h)*.28);let l=DSX.newLayer(k,{nm:DSX.SHAPES[k],w:o.mv?Math.max(8,Math.round(w)):sz,h:o.mv?Math.max(8,Math.round(h)):sz,x:Math.round(o.mv?x0-f.x:o.sx-f.x-sz/2),y:Math.round(o.mv?y0-f.y:o.sy-f.y-sz/2)});
   if(k=='line'||k=='arrow'){l.h=Math.max(l.h,20);if(!o.mv)l.w=sz*1.2;l.st={c:'#0A0A0A',w:Math.max(4,Math.round(f.w/180)),d:0,o:1};l.fl.o=0}
   f.layers.push(l);DSX.RF(f);DSX.select([l.id]);DSX.setTool('select');DSX.commit();return}}}
function reparent(o){const L=o.items.map(i=>i.l);const l0=L[0],f0=o.f;const cx=f0.x+l0.x+l0.w/2,cy=f0.y+l0.y+l0.h/2;const nf=frameAt(cx,cy);if(nf&&nf!==f0){L.forEach(l=>{f0.layers=f0.layers.filter(x=>x!==l);l.x=l.x+f0.x-nf.x;l.y=l.y+f0.y-nf.y;nf.layers.push(l)});V.cf=nf.id;DSX.RA();DSX.select(L.map(l=>l.id));DSX.toast('Moved to '+nf.nm)}else{DSX.overlay()}}
/* ---- text editing ---- */
DSX.editText=(id,selectAll)=>{const l=LAY(id);if(!l||l.t!='text')return;const el=$(`.dsl[data-l="${id}"] .dst`);if(!el)return;V.editing=id;el.contentEditable='true';el.style.outline='none';el.style.cursor='text';el.style.webkitTextFillColor='';el.focus();{const bx=$('.dsbox');bx&&bx.classList.add('ed')}
 const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();if(selectAll)s.addRange(r);else{r.collapse(false);s.addRange(r)}
 const done=()=>{el.removeEventListener('blur',done);V.editing=null;l.tx=el.innerText.replace(/ /g,' ').replace(/\n$/,'');if(!l.tx)l.tx=' ';el.contentEditable='false';DSX.RL(l);DSX.overlay();DSX.commit();DSX.refresh()};
 el.addEventListener('blur',done);el.addEventListener('keydown',ev=>{if(ev.key=='Escape'){el.blur()}ev.stopPropagation()});el.addEventListener('input',()=>{l.h=Math.ceil(el.scrollHeight);DSX.moveOverlay()})};
/* ---- tools ---- */
DSX.setTool=t=>{V.tool=t;$$('.dsdock [data-tool]').forEach(b=>b.classList.toggle('on',b.dataset.tool==t));const v=view();if(v)v.dataset.tool=t;if(t=='draw'){if(V.sheet!='brush'){V.bm='pen';DSX.openSheet('brush')}}else if((V.sheet=='draw'||V.sheet=='brush')&&!['retouch','objerase'].includes(t)&&!DSX.keepBrush)DSX.closeSheet()};
/* ---- wheel / keys ---- */
function onWheel(e){e.preventDefault();if(e.ctrlKey||e.metaKey)DSX.zoomAt(e.clientX,e.clientY,V.z*Math.exp(-e.deltaY*.01));else{V.px-=e.deltaX;V.py-=e.deltaY;applyView()}}
function onKey(e){if(S.name!='dstudio'||V.editing)return;const tg=e.target.tagName;if(tg=='INPUT'||tg=='TEXTAREA'||tg=='SELECT')return;const m=e.metaKey||e.ctrlKey;
 if(m&&e.key.toLowerCase()=='z'){e.preventDefault();e.shiftKey?DSX.redo():DSX.undo()}else if(m&&e.key.toLowerCase()=='y'){DSX.redo()}else if(m&&e.key.toLowerCase()=='d'){e.preventDefault();DSX.dup()}else if(m&&e.key.toLowerCase()=='c'){DSX.copy()}else if(m&&e.key.toLowerCase()=='v'){DSX.paste()}else if(m&&e.key.toLowerCase()=='a'){e.preventDefault();DSX.selectAll()}
 else if(e.key=='Delete'||e.key=='Backspace'){if(V.sel.length||V.fsel){e.preventDefault();DSX.del()}}
 else if(e.key.startsWith('Arrow')&&!V.sel.length&&V.fsel){e.preventDefault();const k=e.shiftKey?10:1,f=D.frames.find(x=>x.id==V.fsel);if(f){if(e.key=='ArrowLeft')f.x-=k;if(e.key=='ArrowRight')f.x+=k;if(e.key=='ArrowUp')f.y-=k;if(e.key=='ArrowDown')f.y+=k;DSX.frameStyle(f);DSX.moveOverlay();DSX.commit()}}
 else if(e.key.startsWith('Arrow')&&V.sel.length){e.preventDefault();const k=e.shiftKey?10:1;SEL().forEach(l=>{if(e.key=='ArrowLeft')l.x-=k;if(e.key=='ArrowRight')l.x+=k;if(e.key=='ArrowUp')l.y-=k;if(e.key=='ArrowDown')l.y+=k;DSX.RL(l)});DSX.moveOverlay();DSX.commit()}
 else if(e.key=='v')DSX.setTool('select');else if(e.key=='t')DSX.setTool('text');else if(e.key=='r'){V.shape='rect';DSX.setTool('shape')}else if(e.key=='o'){V.shape='ellipse';DSX.setTool('shape')}else if(e.key=='f')DSX.setTool('frame');else if(e.key=='p')DSX.setTool('draw');else if(e.key=='Escape'){DSX.select([]);DSX.setTool('select')}}
DSX.bindView=()=>{const v=view();if(!v||v.__b)return;v.__b=1;v.addEventListener('pointerdown',onDown);v.addEventListener('pointermove',onMove);v.addEventListener('pointerup',onUp);v.addEventListener('pointercancel',onUp);v.addEventListener('pointerleave',()=>{LHE=null;if(!op){setCur('');clearHover()}});v.addEventListener('wheel',onWheel,{passive:false});v.addEventListener('dblclick',e=>{const le=e.target.closest('.dsl-text');if(le){const l=LAY(le.dataset.l);if(l&&!l.lk){DSX.select([l.id]);DSX.editText(l.id)}}})};
if(!window.__dsKey){window.__dsKey=1;document.addEventListener('keydown',onKey)}
DSX.updUndo=updUndo;
})();

/* ===== Design Studio — screen, dock, sheets, property panels ===== */
(function(){
const {D,V,uid,esc,clamp,rnd,F,frameOf,LAY,SEL,$,$$}=DSX;
const IC={sel:'M5 3l14 7-6 2-2 6z',text:'M5 6V4h14v2M12 4v16M9 20h6',shape:'M4 4h9v9H4zM15 15m-4 0a4 4 0 108 0 4 4 0 10-8 0',img:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',pen:'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',frame:'M7 3v18M17 3v18M3 7h18M3 17h18',layers:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',folder:'M3 6h6l2 2h10v11H3z',sl:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 100 4 2 2 0 000-4zM9 15a2 2 0 100 4 2 2 0 000-4z',undo:'M9 14L4 9l5-5M4 9h9a6 6 0 010 12h-3',redo:'M15 14l5-5-5-5M20 9h-9a6 6 0 000 12h3',play:'M7 4l13 8-13 8z',exp:'M12 16V4M7 9l5-5 5 5M5 20h14',share:'M12 4v11M7 9l5-5 5 5M5 20h14',dup:'M8 8h12v12H8zM4 16V4h12',trash:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',lock:'M7 11V8a5 5 0 0110 0v3M5 11h14v9H5z',unlock:'M7 11V8a5 5 0 019-2M5 11h14v9H5z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',eyeoff:'M3 3l18 18M10 6a9 9 0 0112 6M6 8c-2 1-4 4-4 4s4 7 10 7c2 0 3-.5 5-1.5',up:'M6 15l6-6 6 6',down:'M6 9l6 6 6-6',flipH:'M12 3v18M8 7L3 12l5 5zM16 7l5 5-5 5z',flipV:'M3 12h18M7 8l5-5 5 5zM7 16l5 5 5-5z',grp:'M4 4h7v7H4zM13 13h7v7h-7z',ungrp:'M4 4h7v7H4zM13 13h7v7h-7zM9 9l6 6',plus:'M12 5v14M5 12h14',minus:'M5 12h14',x:'M6 6l12 12M18 6L6 18',check:'M5 12l5 5 9-10',fit:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',grid:'M4 4h16v16H4zM4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16',magnet:'M6 3v8a6 6 0 0012 0V3M6 7h4M14 7h4',hand:'M8 13V6a1.5 1.5 0 013 0v5M11 11V4.5a1.5 1.5 0 013 0V11M14 11V6a1.5 1.5 0 013 0v8a6 6 0 01-6 6h-1a5 5 0 01-4-2l-3-4a1.5 1.5 0 012-2l2 2',multi:'M4 4h10v10H4zM10 10h10v10H10z',aL:'M4 3v18M8 7h12M8 14h8',aCH:'M12 3v18M6 7h12M8 14h8',aR:'M20 3v18M4 7h12M8 14h8',aT:'M3 4h18M7 8v12M14 8v8',aCV:'M3 12h18M7 6v12M14 8v8',aB:'M3 20h18M7 4v12M14 8v8',dH:'M3 4v16M21 4v16M9 8h6v8H9z',dV:'M4 3h16M4 21h16M8 9v6h8V9z',more:'M5 12h.01M12 12h.01M19 12h.01',back:'M15 5l-7 7 7 7',chev:'M9 5l7 7-7 7',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',up2:'M12 16V5M7 10l5-5 5 5M5 20h14',dl:'M12 4v11M7 11l5 5 5-5M5 20h14',link:'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1',copy:'M8 8h12v12H8zM4 16V4h12',paste:'M9 4h6v3H9zM6 5h3M15 5h3v16H6V5',expand:'M5 15l7-7 7 7',star:'M12 3l2.6 6 6.4.6-4.8 4.3 1.4 6.3L12 17l-5.6 3.2 1.4-6.3L3 9.6 9.4 9z',wand:'M5 19L17 7M14 4v3M19 9h-3M8 4v2M5 7h2',search:'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5'};
DSX.IC=IC;
const ico=(n,s=20)=>`<svg class="i" viewBox="0 0 24 24" style="width:${s}px;height:${s}px"><path d="${IC[n]||n}"/></svg>`;DSX.ico=ico;
/* ---- screen ---- */
const PRESETS=[['Phone',[['iPhone 15',393,852],['iPhone SE',375,667],['Android',360,800],['Android large',412,915]]],['Tablet & Desktop',[['iPad',768,1024],['iPad Pro 11"',834,1194],['Laptop',1280,800],['Desktop',1440,1024],['Watch',184,224]]],['Social',[['Instagram post',1080,1080],['Instagram portrait',1080,1350],['Story / Reel',1080,1920],['Facebook cover',820,312],['X post',1600,900],['YouTube thumbnail',1280,720],['LinkedIn banner',1584,396],['Pinterest pin',1000,1500],['TikTok cover',1080,1920]]],['Print',[['Flyer A5',420,595],['A4',595,842],['A3',842,1191],['US Letter',612,792],['Poster 18×24',1296,1728],['Business card',336,192],['Postcard',432,288],['Menu',396,792]]],['Presentation',[['Slide 16:9',1920,1080],['Slide 4:3',1024,768],['Square slide',1080,1080]]]];
DSX.PRESETS=PRESETS;
const MKT='<svg class="i mkt" viewBox="0 0 24 24" style="width:24px;height:24px"><g class="mk-a"><path class="mk-aw" d="M3.5 9L5 4h14l1.5 5z"/><path d="M4 9v1.2a2.1 2.1 0 004.2 0 2.1 2.1 0 004.2 0 2.1 2.1 0 004.2 0 2.1 2.1 0 003.4-1.2" /></g><path d="M5 13v7h14v-7"/><path d="M10 20v-4h4v4"/><circle class="mk-c" cx="19" cy="4" r="1.6" fill="currentColor" stroke="none"/></svg>';
DSX.screen=()=>`<div class="ds" id="ds"><div class="dstop"><button class="dsb" data-ds="exit" aria-label="Back">${ico('back')}</button><input id="dsname" class="dsnm" value="${esc(D.name)}" maxlength="40" aria-label="Project name"><button class="dsb" id="dsundo" data-ds="undo" aria-label="Undo">${ico('undo')}</button><button class="dsb" id="dsredo" data-ds="redo" aria-label="Redo">${ico('redo')}</button><button class="dsb" data-ds="play" aria-label="Preview prototype">${ico('play')}</button><button class="dsb pr" data-ds="export" aria-label="Export">${ico('exp')}</button></div>
<div id="dsview" class="dsview" data-tool="select"><div id="dsworld"><div id="dsframes"></div><div id="dsov"></div></div>
<div id="dsempty" class="dsempty"><b>Pick a frame to start</b><span>Frames are your artboards: phone, poster, social, slides or custom.</span><div class="dsfp">${[['Instagram post',1080,1080],['Story / Reel',1080,1920],['iPhone 15',393,852],['Slide 16:9',1920,1080],['A4',595,842],['Desktop',1440,1024]].map(p=>`<button data-ds="newframe" data-w="${p[1]}" data-h="${p[2]}" data-nm="${p[0]}"><i style="aspect-ratio:${p[1]}/${p[2]}"></i><b>${p[0]}</b><small>${p[1]}×${p[2]}</small></button>`).join('')}</div><button class="dsmore" data-ds="sheet" data-a="frames">More sizes…</button></div>
<div class="dszc dsctrl"><button data-ds="zout" aria-label="Zoom out">${ico('minus',16)}</button><button id="dszoom" data-ds="fit" aria-label="Fit to screen">40%</button><button data-ds="zin" aria-label="Zoom in">${ico('plus',16)}</button><button data-ds="sheet" data-a="more" aria-label="Canvas options">${ico('more',16)}</button></div>
<div class="dsctx dsctrl" id="dsctx"></div></div>
<div class="dssheet" id="dssheet"><div class="dsgrab" data-ds="expand"></div><div class="dshd"><b id="dstitle"></b><span id="dshx"></span><button class="dsb sm" data-ds="expand" aria-label="Expand">${ico('expand',18)}</button><button class="dsb sm" data-ds="close" aria-label="Close">${ico('x',18)}</button></div><div class="dsbd" id="dsbd"></div></div>
<div class="dsdock dsctrl">${[['select','sel','Move'],['text','text','Text'],['shape','shape','Shapes'],['image','img','Image'],['brush','pen','Brush'],['frame','frame','Frame'],['layers','layers','Layers'],['market','store','Market'],['design','sl','Design']].map(t=>`<button data-tool="${t[0]}" ${t[0]=='brush'||t[0]=='market'?'data-x="dock"':'data-ds="tool"'} data-a="${t[0]}" class="${t[0]=='select'?'on':''}">${t[0]=='market'?MKT:ico(t[1],22)}<span>${t[2]}</span></button>`).join('')}</div>
<input type="file" id="dsfile" accept="image/*,.svg" multiple hidden><input type="file" id="dsproj" accept=".json,application/json" hidden><input type="file" id="dsfont" accept=".ttf,.otf,.woff,.woff2,.ttc,.zip,application/zip,font/*" multiple hidden></div>`;
/* ---- context bar ---- */
DSX.ctxbar=()=>{const el=$('#dsctx');if(!el)return;const L=SEL();if(!L.length||V.proto){el.innerHTML='';el.classList.remove('on');return}const l=L[0];
 const b=(a,i,t,on)=>`<button class="${on?'on':''}" data-ds="${a}" aria-label="${t}">${ico(i,18)}<span>${t}</span></button>`;
 el.innerHTML=(l.t=='text'?b('edit','pen','Edit'):'')+b('dup','dup','Duplicate')+b('lockt',l.lk?'lock':'unlock',l.lk?'Unlock':'Lock',l.lk)+b('multi','multi','Multi',V.multi)+(L.length>1?b('group','grp','Group'):l.gid?b('ungroup','ungrp','Ungroup'):'')+b('copy','copy','Copy')+b('flipH','flipH','Flip H')+b('front','up','Front')+b('back','down','Back')+b('del','trash','Delete');el.classList.add('on')};
/* ---- sheets ---- */
const TITLES={comments:'Comments',health:'Design health',assets:'Assets',fpack:'Font packs',color:'Colour',grad:'Gradient',place:'Place',market:'Marketplace',plixie:'Plixie',retouch:'Edit pixels',brush:'Brush',canvas:'Canvas',design:'Design',layers:'Layers',frames:'Frames',res:'Assets & plugins',insert:'Add',draw:'Draw',export:'Export',proto:'Prototype',plug:'Plugin',more:'Canvas & more',fonts:'Fonts'};
DSX.openSheet=(name,tab)=>{V.sheet=name;if(tab)V.tab[name]=tab;$('#ds').classList.add('sh');$('#dssheet').classList.add('on');$('#dstitle').textContent=TITLES[name]||name;DSX.refresh();$$('.dsdock button').forEach(b=>b.classList.toggle('on',b.dataset.a==name||(b.dataset.a=='select'&&!['text','shape','draw','frame'].includes(V.tool)&&name==null)||(V.tool==b.dataset.a)));setTimeout(()=>ensureVisible(),320)};
DSX.closeSheet=()=>{V.sheet=null;$('#ds').classList.remove('sh','big');$('#dssheet').classList.remove('on');$$('.dsdock button').forEach(b=>b.classList.toggle('on',b.dataset.a==V.tool))};
function ensureVisible(){const l=SEL()[0];const v=$('#dsview');if(!l||!v)return;const f=frameOf(l.id),r=v.getBoundingClientRect();const cy=(f.y+l.y+l.h/2)*V.z+V.py,cx=(f.x+l.x+l.w/2)*V.z+V.px;if(cy<30||cy>r.height-40){V.py+=r.height/2-cy;DSX.applyView()}if(cx<20||cx>r.width-20){V.px+=r.width/2-cx;DSX.applyView()}}
DSX.refresh=()=>{if(!V.sheet||!$('#dsbd'))return;const y=$('#dsbd').scrollTop;const h=SHEETS[V.sheet]?SHEETS[V.sheet]():'';$('#dsbd').innerHTML=h;$('#dsbd').scrollTop=y;$('#dstitle').textContent=TITLES[V.sheet]||'';if(V.sheet=='frames')thumbs();if(V.sheet=='fonts')fontsInit();if(AFTER[V.sheet])AFTER[V.sheet]()};
const AFTER={};DSX.AFTER=AFTER;
/* ---- control builders ---- */
const get=(o,k)=>k.split('.').reduce((a,b)=>a==null?a:a[b],o);
const set=(o,k,v)=>{const p=k.split('.');const last=p.pop();const t=p.reduce((a,b)=>a[b],o);t[last]=v};
const tgt=()=>V.sel.length?SEL():[F()];
const rng=(lab,k,min,max,step,val,u='',o='')=>`<label class="dsr"><span>${lab}</span><input type="range" data-t="rng" data-k="${k}" data-o="${o}" min="${min}" max="${max}" step="${step}" value="${val}"><output>${rnd(val,2)}${u}</output></label>`;
const num=(lab,k,val,o='',step=1)=>`<label class="dsn"><span>${lab}</span><input type="number" data-t="num" data-k="${k}" data-o="${o}" step="${step}" value="${rnd(val,2)}"></label>`;
const col=(lab,k,val,o='')=>`<button class="dsc" data-x="pick" data-k="${k}" data-o="${o}" data-v="${val}"><span>${lab}</span><i style="background:${val}"></i><em>${String(val).toUpperCase()}</em></button>`;
const chips=(k,opts,cur,o='')=>`<div class="dscp">${opts.map(a=>`<button class="${String(cur)==String(a[0])?'on':''}" data-t="chip" data-k="${k}" data-o="${o}" data-v="${a[0]}">${a[1]}</button>`).join('')}</div>`;
const tog=(lab,k,val,o='')=>`<label class="dstg"><span>${lab}</span><input type="checkbox" data-t="chk" data-k="${k}" data-o="${o}" ${val?'checked':''}><i></i></label>`;
const sel=(lab,k,opts,cur,o='')=>`<label class="dsse"><span>${lab}</span><select data-t="sel" data-k="${k}" data-o="${o}">${opts.map(a=>`<option value="${a[0]}" ${String(cur)==String(a[0])?'selected':''}>${a[1]}</option>`).join('')}</select></label>`;
const sw=(arr,k,o='')=>`<div class="dssw">${arr.map(c=>`<button data-t="swatch" data-k="${k}" data-o="${o}" data-v="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}<button data-ds="addcol" class="add" aria-label="Save colour">${ico('plus',14)}</button></div>`;
const grp=(t,h)=>`<div class="dsg2"><h5>${t}</h5>${h}</div>`;
const btn=(a,t,i,x='')=>`<button class="dsbt ${x}" data-ds="${a}">${i?ico(i,16):''}${t}</button>`;
DSX.ui={rng,num,col,chips,tog,sel,sw,grp,btn,get,set};
/* fill editor */
function fillEd(path,fl,o='',label='Fill'){if(DSX.fillEd2)return DSX.fillEd2(path,fl,o,label);const T=[['solid','Solid'],['linear','Linear'],['radial','Radial']];
 return grp(label,chips(path+'.t',T,fl.t,o)+col('Colour',path+'.c',fl.c,o)+(fl.t!='solid'?col('Colour 2',path+'.c2',fl.c2,o)+(fl.c3?col('Colour 3',path+'.c3',fl.c3,o)+btn('rmc3','Remove colour 3','x'):btn('addc3','Add colour 3','plus'))+(fl.t=='linear'?rng('Angle',path+'.a',0,360,1,fl.a,'°',o):''):'')+rng('Opacity',path+'.o',0,1,.01,fl.o,'',o)+sw(D.colors,path+'.c',o))}
/* ---- DESIGN sheet ---- */
const DT=l=>{const t=['Layout','Fill','Stroke'];if(l.t=='rect'||l.t=='image')t.push('Corners');if(l.t=='text')t.splice(1,1,'Text');if(l.t=='image')t.splice(1,1,'Image');t.push('Effects','Arrange','Link');return t};
const SHEETS={};DSX.SHEETS=SHEETS;
SHEETS.design=()=>{const L=SEL();if(!L.length)return frameSheet();const l=L[0];const tabs=DT(l);let cur=V.tab.design;if(!tabs.includes(cur))cur=tabs[0];
 return `<div class="dstabs">${tabs.map(t=>`<button class="${t==cur?'on':''}" data-ds="dtab" data-a="${t}">${t}</button>`).join('')}</div>${L.length>1?`<p class="dshint">${L.length} layers selected. Changes apply to all.</p>`:''}`+DP[cur](l,L)};
const DP={};DSX.DP=DP;
DP.Layout=(l,L)=>{const f=frameOf(l.id);return grp('Position & size',`<div class="dsg4">${num('X','x',l.x)}${num('Y','y',l.y)}${num('W','w',l.w)}${num('H','h',l.h)}</div>${rng('Rotation','rot',-180,180,1,l.rot,'°')}${tog('Lock aspect ratio','la',l.la)}`)+grp('Quick',`<div class="dsbr">${btn('fillframe','Fill frame')}${btn('center','Centre')}${btn('fitframe','Fit in frame')}</div>`)+grp('Name',`<input class="dsin" data-t="txt" data-k="nm" value="${esc(l.nm)}" placeholder="Layer name">`)};
DP.Fill=(l)=>l.t=='line'||l.t=='arrow'?grp('Line','<p class="dshint">Lines use stroke colour. Open the Stroke tab.</p>'):fillEd('fl',l.fl)+(l.t!='path'||!l.po?'':'');
DP.Stroke=l=>grp('Stroke',col('Colour','st.c',l.st.c)+rng('Width','st.w',0,l.t=='line'||l.t=='arrow'?80:60,1,l.st.w,'px')+rng('Opacity','st.o',0,1,.01,l.st.o)+chips('st.d',[[0,'Solid'],[1,'Dashed'],[2,'Dotted']],l.st.d)+sw(D.colors,'st.c'));
DP.Corners=l=>{const u=l.r[0]==l.r[1]&&l.r[1]==l.r[2]&&l.r[2]==l.r[3];const mx=Math.round(Math.min(l.w,l.h)/2);return grp('Corner radius',rng('All corners','rall',0,mx,1,l.r[0],'px')+`<details class="dsdet" ${u?'':'open'}><summary>Independent corners</summary><div class="dsg4">${num('↖','r.0',l.r[0])}${num('↗','r.1',l.r[1])}${num('↘','r.2',l.r[2])}${num('↙','r.3',l.r[3])}</div></details>`)};
DP.Effects=l=>grp('Appearance',rng('Opacity','op',0,1,.01,l.op)+sel('Blend mode','bl',DSX.BLENDS.map(b=>[b,b[0].toUpperCase()+b.slice(1)]),l.bl))+grp('Drop shadow',tog('Enable','sh.on',l.sh.on)+(l.sh.on?rng('X','sh.x',-80,80,1,l.sh.x)+rng('Y','sh.y',-80,80,1,l.sh.y)+rng('Blur','sh.b',0,120,1,l.sh.b)+col('Colour','sh.c',l.sh.c)+rng('Opacity','sh.o',0,1,.01,l.sh.o):''))+(DSX.isShape(l)?grp('Inner shadow',tog('Enable','ish.on',l.ish.on)+(l.ish.on?rng('X','ish.x',-60,60,1,l.ish.x)+rng('Y','ish.y',-60,60,1,l.ish.y)+rng('Blur','ish.b',0,100,1,l.ish.b)+col('Colour','ish.c',l.ish.c)+rng('Opacity','ish.o',0,1,.01,l.ish.o):'')):'')+grp('Blur',rng('Layer blur','blr',0,60,1,l.blr,'px')+rng('Background blur (glass)','bgb',0,60,1,l.bgb,'px'));
DP.Arrange=(l,L)=>grp('Order',`<div class="dsbr">${btn('z:front','Front','up')}${btn('z:up','Forward','up')}${btn('z:down','Backward','down')}${btn('z:back','Back','down')}</div>`)+grp(L.length>1?'Align selection':'Align to frame',`<div class="dsbr ic">${[['l','aL','Left'],['ch','aCH','Centre'],['r','aR','Right'],['t','aT','Top'],['cv','aCV','Middle'],['b','aB','Bottom']].map(a=>`<button data-ds="align" data-a="${L.length>1?a[0]:'f'+a[0]}" aria-label="${a[2]}">${ico(a[1],20)}</button>`).join('')}</div>`+(L.length>2?`<div class="dsbr">${btn('dist:h','Distribute H','dH')}${btn('dist:v','Distribute V','dV')}</div>`:''))+grp('Transform',`<div class="dsbr">${btn('flipH','Flip H','flipH')}${btn('flipV','Flip V','flipV')}${btn('dup','Duplicate','dup')}${btn('del','Delete','trash')}</div><div class="dsbr">${L.length>1?btn('group','Group','grp'):''}${l.gid?btn('ungroup','Ungroup','ungrp'):''}${btn('lockt',l.lk?'Unlock':'Lock',l.lk?'lock':'unlock')}</div>`)+grp('Save',`<div class="dsbr">${btn('addcolfill','Save fill colour','plus')}${l.t=='text'?btn('savetstyle','Save text style','plus'):''}</div>`);
DP.Text=l=>grp('Content',`<textarea class="dsta" data-t="txt" data-k="tx" rows="2">${esc(l.tx)}</textarea>`)+grp('Font',`<button class="dsfont" data-ds="fonts"><span style="font-family:'${l.ff}'">${esc(l.ff)}</span>${ico('chev',16)}</button>${rng('Size','fs',6,400,1,l.fs,'px')}${sel('Weight','fw',[[100,'Thin 100'],[200,'ExtraLight 200'],[300,'Light 300'],[400,'Regular 400'],[500,'Medium 500'],[600,'SemiBold 600'],[700,'Bold 700'],[800,'ExtraBold 800'],[900,'Black 900']],l.fw)}<div class="dsbr ic"><button class="${l.it?'on':''}" data-t="chip" data-k="it" data-v="${l.it?0:1}"><i style="font:italic 600 16px serif">I</i></button><button class="${l.ul?'on':''}" data-t="chip" data-k="ul" data-v="${l.ul?0:1}"><u style="font:600 16px serif">U</u></button><button class="${l.sk?'on':''}" data-t="chip" data-k="sk" data-v="${l.sk?0:1}"><s style="font:600 16px serif">S</s></button>${[['none','Aa'],['upper','AA'],['lower','aa'],['cap','Ab']].map(a=>`<button class="${l.cs==a[0]?'on':''}" data-t="chip" data-k="cs" data-v="${a[0]}">${a[1]}</button>`).join('')}</div>`)+grp('Paragraph',chips('al',[['left','Left'],['center','Centre'],['right','Right']],l.al)+rng('Letter spacing','ls',-.1,1,.01,l.ls,'em')+rng('Line height','lh',.6,3,.01,l.lh))+fillEd('fl',l.fl,'','Text colour')+grp('Outline',rng('Width','ts.w',0,20,.5,l.ts.w,'px')+col('Colour','ts.c',l.ts.c));
DP.Image=l=>grp('Image',`<div class="dsbr">${btn('replace','Replace','img')}${btn('rmbg','Remove BG','wand')}${btn('upscale','Upscale 2×','up2')}${btn('flipH','Flip','flipH')}</div>`+chips('fit',[['cover','Fill'],['contain','Fit'],['fill','Stretch']],l.fit)+rng('Zoom','zm',.2,5,.01,l.zm,'×')+rng('Pan X','ox',-100,100,1,l.ox,'%')+rng('Pan Y','oy',-100,100,1,l.oy,'%'))+grp('Filters',`<div class="dscp scroll">${[['Original',{}],['Vivid',{sa:160,ct:110}],['Warm',{sp:25,sa:120,br:104}],['Cool',{hu:200,sa:90}],['Mono',{gr:100}],['Noir',{gr:100,ct:140,br:90}],['Fade',{ct:80,br:112,sa:80}],['Dream',{bl:1,br:110,sa:130}]].map(a=>`<button data-ds="preset" data-a='${JSON.stringify(a[1])}'>${a[0]}</button>`).join('')}</div>`+rng('Brightness','flt.br',0,200,1,l.flt.br,'%')+rng('Contrast','flt.ct',0,200,1,l.flt.ct,'%')+rng('Saturation','flt.sa',0,300,1,l.flt.sa,'%')+rng('Hue','flt.hu',0,360,1,l.flt.hu,'°')+rng('Grayscale','flt.gr',0,100,1,l.flt.gr,'%')+rng('Sepia','flt.sp',0,100,1,l.flt.sp,'%')+rng('Invert','flt.inv',0,100,1,l.flt.inv,'%')+rng('Blur','flt.bl',0,20,.5,l.flt.bl,'px'));
DP.Link=l=>{const fs=D.frames.filter(f=>f.id!=frameOf(l.id).id);const k=l.lnk?l.lnk.k:'none';return grp('Prototype interaction',`<p class="dshint">On tap, go somewhere. Preview with ▶ at the top.</p>`+chips('lnk.k',[['none','None'],['frame','Go to frame'],['back','Back'],['url','Open link']],k)+(k=='frame'?sel('Frame','lnk.to',fs.map(f=>[f.id,f.nm]).concat(fs.length?[]:[['','Add another frame first']]),l.lnk.to||'')+chips('lnk.an',[['none','Instant'],['fade','Dissolve'],['left','Slide left'],['right','Slide right'],['up','Slide up'],['push','Push']],l.lnk.an||'none')+rng('Duration','lnk.ms',100,1200,50,l.lnk.ms||350,'ms'):'')+(k=='url'?`<input class="dsin" data-t="txt" data-k="lnk.u" value="${esc(l.lnk.u||'https://')}">`:''))+grp('Flow',`<div class="dsbr">${btn('setstart','Set frame as flow start','play')}</div>`)};
DSX.frameSheet=frameSheet;DSX.PRESETS_SET=p=>{PRESETS.length=0;p.forEach(x=>PRESETS.push(x))};DSX.fillEd=fillEd;
function frameSheet(){if(DSX.frameSheet2)return DSX.frameSheet2();const f=F();if(!f)return `<div class="dsemp">${btn('sheet:frames','Choose a frame','frame')}</div>`;const b=f.bg;
 return grp('Frame',`<input class="dsin" data-t="txt" data-o="f" data-k="nm" value="${esc(f.nm)}">`+`<div class="dsg4 w2">${num('W','w',f.w,'f')}${num('H','h',f.h,'f')}</div><div class="dsbr">${btn('swapwh','Rotate','flipH')}${btn('sheet:frames','Sizes','frame')}${btn('dupframe','Duplicate','dup')}${btn('delframe','Delete','trash')}</div>`+tog('Clip content','clip',f.clip,'f'))+grp('Background',chips('bg.t',[['solid','Solid'],['linear','Linear'],['radial','Radial'],['image','Image'],['none','None']],b.t,'f')+(b.t=='image'?`<div class="dsbr">${btn('bgimg','Choose image','img')}</div>`:b.t=='none'?'':col('Colour','bg.c',b.c,'f')+(b.t!='solid'?col('Colour 2','bg.c2',b.c2,'f')+(b.t=='linear'?rng('Angle','bg.a',0,360,1,b.a,'°','f'):''):'')+sw(D.colors,'bg.c','f')))+grp('Layout grid',tog('Show grid','lg.on',f.lg.on,'f')+(f.lg.on?rng('Columns','lg.cols',0,12,1,f.lg.cols,'','f')+rng('Rows','lg.rows',0,12,1,f.lg.rows,'','f')+rng('Margin','lg.m',0,200,1,f.lg.m,'px','f')+rng('Gutter','lg.g',0,100,1,f.lg.g,'px','f'):''))};
/* ---- LAYERS ---- */
const TI={text:'text',image:'img',path:'pen'};
SHEETS.layers=()=>{const f=F();if(!f)return '<p class="dshint">No frames yet.</p>';
 return `<div class="dsfr">${D.frames.map(x=>`<button class="${x.id==f.id?'on':''}" data-ds="curframe" data-a="${x.id}">${esc(x.nm)}</button>`).join('')}</div><div class="dsbr" style="margin:8px 0">${btn('selall','Select all')}${btn('sheet:frames','Frames','frame')}</div>`+
 (f.layers.length?f.layers.slice().reverse().map(l=>`<div class="dslr ${V.sel.includes(l.id)?'on':''}${l.hd?' hid':''}" data-ds="pick" data-a="${l.id}"><span class="ti">${ico(TI[l.t]||'shape',16)}</span><span class="nm">${esc(l.t=='text'?l.tx.slice(0,28):l.nm||l.t)}${l.gid?'<small> · group</small>':''}${l.lnk&&l.lnk.k!='none'?'<small> · link</small>':''}</span><button data-ds="lvis" data-a="${l.id}" aria-label="Toggle visibility">${ico(l.hd?'eyeoff':'eye',16)}</button><button data-ds="llock" data-a="${l.id}" aria-label="Lock">${ico(l.lk?'lock':'unlock',16)}</button><button data-ds="lup" data-a="${l.id}" aria-label="Move up">${ico('up',16)}</button><button data-ds="ldn" data-a="${l.id}" aria-label="Move down">${ico('down',16)}</button></div>`).join(''):'<p class="dshint">Nothing here yet. Use the dock to add text, shapes or images.</p>')};
/* ---- FRAMES ---- */
SHEETS.frames=()=>`<div class="dsbr">${btn('newcustom','New custom frame','plus')}</div>`+grp('Your frames',`<div class="dsfl">${D.frames.map(f=>`<div class="dsfc ${f.id==V.cf?'on':''}" data-ds="gotoframe" data-a="${f.id}"><canvas data-th="${f.id}" width="80" height="80"></canvas><b>${esc(f.nm)}</b><small>${f.w}×${f.h}</small>${D.start==f.id?'<em>Start</em>':''}</div>`).join('')||'<p class="dshint">None yet.</p>'}</div>`)+PRESETS.map(c=>grp(c[0],`<div class="dsfp2">${c[1].map(p=>`<button data-ds="newframe" data-w="${p[1]}" data-h="${p[2]}" data-nm="${p[0]}"><i style="aspect-ratio:${p[1]}/${p[2]}"></i><b>${p[0]}</b><small>${p[1]}×${p[2]}</small></button>`).join('')}</div>`)).join('');
function thumbs(){$$('canvas[data-th]').forEach(async c=>{const f=D.frames.find(x=>x.id==c.dataset.th);if(!f)return;const s=Math.min(80/f.w,80/f.h);const x=c.getContext('2d');x.clearRect(0,0,80,80);try{await DSX.paintFrame(x,f,s,[(80-f.w*s)/2,(80-f.h*s)/2])}catch(e){}})}
/* ---- INSERT ---- */
const TPRE=[['Heading',{fs:96,fw:800,ff:'Bricolage Grotesque'}],['Subheading',{fs:48,fw:600,ff:'DM Sans'}],['Body text',{fs:28,fw:400,ff:'DM Sans'}],['Caption',{fs:18,fw:500,ff:'DM Sans',ls:.08,cs:'upper'}],['Display',{fs:140,fw:400,ff:'Bebas Neue'}],['Script',{fs:96,fw:400,ff:'Pacifico'}],['Elegant',{fs:80,fw:500,ff:'Playfair Display',it:1}],['Mono',{fs:32,fw:500,ff:'JetBrains Mono'}]];
SHEETS.insert=()=>{const t=V.tab.insert||'Shapes';return `<div class="dstabs">${['Shapes','Text','Icons','Images'].map(x=>`<button class="${t==x?'on':''}" data-ds="itab" data-a="${x}">${x}</button>`).join('')}</div>`+(t=='Shapes'?`<div class="dsshp">${Object.keys(DSX.SHAPES).map(k=>`<button data-ds="shape" data-a="${k}" class="${V.shape==k&&V.tool=='shape'?'on':''}"><svg viewBox="0 0 40 40" width="34" height="34"><path d="${DSX.shapeD({t:k,w:34,h:34,r:[6,6,6,6],n:5,ir:.45})}" transform="translate(3 3)" fill="${k=='line'||k=='arrow'?'none':'currentColor'}" stroke="currentColor" stroke-width="${k=='line'||k=='arrow'?3:0}" fill-rule="evenodd"/></svg><span>${DSX.SHAPES[k]}</span></button>`).join('')}</div><p class="dshint">Tap a shape, then tap or drag on the frame to place it.</p>`:t=='Text'?`<div class="dstp">${TPRE.map((a,i)=>`<button data-ds="textp" data-a="${i}" style="font-family:'${a[1].ff}';font-weight:${a[1].fw};${a[1].it?'font-style:italic':''}">${a[0]}</button>`).join('')}</div>${D.tstyles.length?grp('Saved text styles',`<div class="dstp">${D.tstyles.map((a,i)=>`<button data-ds="textsty" data-a="${i}" style="font-family:'${a.ff}';font-weight:${a.fw}">${esc(a.ff)}</button>`).join('')}</div>`):''}`:t=='Icons'?DSX.iconGrid():`<div class="dsbr">${btn('upload','Upload image','up2')}${btn('stock','Demo photos','img')}</div><div id="dsstock"></div>${Object.keys(D.assets).length?grp('Your uploads',`<div class="dsas">${Object.keys(D.assets).map(k=>`<button data-ds="useasset" data-a="${k}"><img src="${D.assets[k]}" alt=""></button>`).join('')}</div>`):''}`)};
/* ---- DRAW ---- */
SHEETS.draw=()=>{const b=V.brush;return grp('Brush',chips('brush.eraser',[[0,'Pen'],[1,'Eraser']],b.eraser?1:0,'v')+(b.eraser?'<p class="dshint">Drag over drawings to erase them.</p>':col('Colour','brush.c',b.c,'v')+rng('Size','brush.w',1,80,1,b.w,'px','v')+rng('Opacity','brush.o',.05,1,.01,b.o,'','v')+rng('Smoothing','brush.sm',0,1,.05,b.sm,'','v')+sw(D.colors,'brush.c','v')))+`<p class="dshint">Drag on a frame to draw. Each stroke becomes an editable vector layer.</p>`};
/* ---- MORE ---- */
SHEETS.more=()=>grp('Canvas',tog('Snap to guides','snap',V.snap,'v')+tog('8px dot grid + grid snap','grid',V.grid,'v')+`<div class="dsbr">${btn('fitall','Fit all frames','fit')}${btn('fitcur','Fit frame','fit')}${btn('selall','Select all','multi')}</div>`)+grp('Project',`<div class="dsbr">${btn('importproj','Import project (.json)','up2')}${btn('saveproj','Save project file','dl')}${btn('clearall','New blank project','plus')}</div>`)+grp('Edit',`<div class="dsbr">${btn('copy','Copy','copy')}${btn('paste','Paste','paste')}${btn('undo','Undo','undo')}${btn('redo','Redo','redo')}</div>`)+grp('Shortcuts','<p class="dshint">V move · T text · R rectangle · O ellipse · F frame · P draw · Del delete · ⌘/Ctrl Z undo · ⌘/Ctrl D duplicate · Arrows nudge · Pinch or ⌘/Ctrl+wheel to zoom.</p>');
/* ---- fonts picker ---- */
const FST={q:'',c:'all',n:40};
SHEETS.fonts=()=>`<div class="dsbr"><button class="dsbt" data-ds="fontback">${ico('back',16)}Back</button>${btn('upfont','Upload font','up2')}</div><input class="dsin" id="dsfq" placeholder="Search all Google Fonts…" value="${esc(FST.q)}" autocomplete="off"><div class="dscp scroll">${[['all','All'],['mine','My fonts'],['recent','Used'],['sans','Sans'],['serif','Serif'],['display','Display'],['hand','Script'],['mono','Mono']].map(a=>`<button class="${FST.c==a[0]?'on':''}" data-ds="fcat" data-a="${a[0]}">${a[1]}</button>`).join('')}</div><div id="dsfl"></div>`;
function fontList(){const q=FST.q.trim().toLowerCase();let L=GF;if(FST.c=='mine')L=(DSX.myFonts?DSX.myFonts():[]).map(n=>({n,c:'upload'}));else if(FST.c=='recent')L=D.fonts.map(n=>({n,c:'x'}));else if(FST.c!='all')L=GF.filter(f=>f.c==FST.c);if(q)L=L.filter(f=>f.n.toLowerCase().includes(q));
 const l=SEL()[0];const cur=l&&l.ff;let h=L.slice(0,FST.n).map(f=>{DSX.fontPreview(f.n);return `<button class="dsfo ${cur==f.n?'on':''}" data-ds="usefont" data-a="${esc(f.n)}"><span style="font-family:'${f.n}',sans-serif">${esc(f.n)}</span><small>${f.c=='hand'?'script':f.c}</small></button>`}).join('');
 if(L.length>FST.n)h+=`<button class="dsbt" data-ds="fmore">Show more (${L.length-FST.n})</button>`;
 if(q&&!GF.some(f=>f.n.toLowerCase()==q))h=`<button class="dsfo any" data-ds="usefont" data-a="${esc(FST.q.trim())}"><span>Use “${esc(FST.q.trim())}” from Google Fonts</span><small>any family</small></button>`+h;
 if(!L.length&&!q)h=FST.c=='mine'?'<p class="dshint">No uploaded fonts yet. Tap Upload font to add a .zip pack or font files. They are saved here for later.</p>':'<p class="dshint">No fonts used yet.</p>';$('#dsfl').innerHTML=h}
function fontsInit(){fontList();const i=$('#dsfq');if(i&&!i.__b){i.__b=1;i.addEventListener('input',()=>{FST.q=i.value;FST.n=40;fontList()})}}
DSX.fontStore=FST;DSX.fontList=fontList;
DSX.useFont=name=>{const L=SEL().filter(l=>l.t=='text');if(!L.length){DSX.toast('Select a text layer first');return}DSX.loadFont(name,L[0].fw,L[0].it).then(()=>{L.forEach(l=>{l.ff=name;DSX.RL(l)});if(!D.fonts.includes(name))D.fonts.unshift(name);DSX.moveOverlay();DSX.commit();DSX.toast(name)})};
})();

/* ===== Design Studio — actions, resources, plugins, templates, export, prototype, app integration ===== */
(function(){
const {D,V,uid,esc,clamp,rnd,F,frameOf,LAY,SEL,$,$$,ico,IC,ui}=DSX;
const {rng,num,col,chips,tog,sel,sw,grp,btn,get,set}=ui;
const rd=(f)=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});
const imgSize=src=>new Promise(r=>{const i=new Image();i.onload=()=>r([i.naturalWidth,i.naturalHeight]);i.onerror=()=>r([600,600]);i.src=src});
const addAsset=src=>{const id='a'+uid('').slice(0,6);D.assets[id]=src;return id};
DSX.addAsset=addAsset;
async function addImage(src,o={}){const f=F();if(!f)return;const[iw,ih]=await imgSize(src);const k=Math.min(f.w*.8/iw,f.h*.8/ih,1.6);const l=DSX.newImage(addAsset(src),Math.round(iw*k),Math.round(ih*k),Object.assign({nm:o.nm||'Image',fit:'fill'},o.o||{}));DSX.addLayer(l);return l}
DSX.addImage=addImage;
function newFrame(w,h,n,o={}){const last=D.frames[D.frames.length-1];const f=DSX.newFrame(+w,+h,n||'Frame '+(D.frames.length+1),Object.assign({x:last?last.x+last.w+120:0,y:last?last.y:0},o));D.frames.push(f);V.cf=f.id;if(!D.start)D.start=f.id;DSX.RA();DSX.select([]);DSX.fit();DSX.commit();DSX.empty();return f}
DSX.newFrameAt=newFrame;
/* ---- icons (Iconify) ---- */
const ICONS={heart:'M12 21s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z',star:'M12 3l2.6 6 6.4.6-4.8 4.3 1.4 6.3L12 17l-5.6 3.2 1.4-6.3L3 9.6 9.4 9z',home:'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',search:'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',users:'M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 000-6M21 20c0-2-1-4-4-5',mail:'M3 6h18v12H3zM3 7l9 7 9-7',phone:'M6 3h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 014 5a2 2 0 012-2z',camera:'M4 7h4l2-3h4l2 3h4v13H4zM12 10a3.5 3.5 0 100 7 3.5 3.5 0 000-7z',image:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',music:'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z',play:'M7 4l13 8-13 8z',pause:'M7 4h3v16H7zM14 4h3v16h-3z',calendar:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',clock:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',pin:'M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 7a3 3 0 100 6 3 3 0 000-6z',globe:'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',cart:'M3 4h3l2 12h11l2-8H7M10 20a1 1 0 100 .1M17 20a1 1 0 100 .1',bag:'M5 8h14l-1 13H6zM9 8V6a3 3 0 016 0v2',tag:'M4 4h8l8 8-8 8-8-8zM8 8h.01',gift:'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-3 0-5-1-4-3s4 0 4 3zM12 7c3 0 5-1 4-3s-4 0-4 3z',bell:'M6 16V11a6 6 0 0112 0v5l2 2H4zM10 20a2 2 0 004 0',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',sun:'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',moon:'M20 14A8 8 0 019 3a8 8 0 1011 11z',cloud:'M7 18a4 4 0 01-.5-8 5.5 5.5 0 0110.5 1.5A3.5 3.5 0 0116.5 18z',leaf:'M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8',fire:'M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z',check:'M5 12l5 5 9-10',x:'M6 6l12 12M18 6L6 18',plus:'M12 5v14M5 12h14',arrow:'M5 12h14M13 6l6 6-6 6',arrowup:'M12 19V5M6 11l6-6 6 6',share:'M12 4v11M7 9l5-5 5 5M5 20h14',download:'M12 4v11M7 11l5 5 5-5M5 20h14',settings:'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',link:'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1',lock:'M7 11V8a5 5 0 0110 0v3M5 11h14v9H5z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',coffee:'M4 8h12v6a4 4 0 01-4 4H8a4 4 0 01-4-4zM16 9h2a2 2 0 010 5h-2M7 3v2M11 3v2',wifi:'M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5v.01',bookmark:'M6 3h12v18l-6-4-6 4z',chat:'M4 5h16v11H9l-5 4z',thumb:'M7 11v9H4v-9zM7 11l4-8c2 0 3 1 3 3v3h5a2 2 0 012 2l-1 7a2 2 0 01-2 2H7',smile:'M12 3a9 9 0 100 18 9 9 0 000-18zM8 14s1.5 3 4 3 4-3 4-3M9 9.5h.01M15 9.5h.01',trophy:'M7 4h10v5a5 5 0 01-10 0zM7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3M12 14v4M8 21h8M10 18h4',rocket:'M5 19l3-1 8-8a6 6 0 00-6-6l-8 8-1 3zM15 9a1 1 0 100 .1',menu:'M4 7h16M4 12h16M4 17h16',more:'M5 12h.01M12 12h.01M19 12h.01',map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',mic:'M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM6 11a6 6 0 0012 0M12 17v4',film:'M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4',pizza:'M3 6a20 20 0 0118 0l-9 16zM9 10h.01M14 11h.01M12 15h.01',ticket:'M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4z'};
DSX.ICONS=ICONS;
let IQ='';
DSX.iconGrid=()=>`<input class="dsin" id="dsiq" placeholder="Search icons…" value="${esc(IQ)}" autocomplete="off"><div class="dsic" id="dsicg">${iconBtns()}</div>`;
const iconBtns=()=>Object.keys(ICONS).filter(k=>!IQ||k.includes(IQ.toLowerCase())).map(k=>`<button data-ds="icon" data-a="${k}" aria-label="${k}"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[k]}"/></svg></button>`).join('');
function addIcon(k){const f=F();const s=Math.round(Math.min(f.w,f.h)*.14);DSX.addLayer(DSX.newLayer('path',{nm:k,w:s,h:s,p:ICONS[k],vw:24,vh:24,po:1,fl:{t:'solid',c:'#000',c2:'#000',c3:'',a:0,o:0},st:{c:'#0A0A0A',w:Math.max(2,Math.round(s/14)),d:0,o:1}}))}
/* ---- templates → layers ---- */
const lum=h=>{const n=parseInt((h||'#888888').slice(1,7),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255};
function tplBuild(it){const base=it.col&&/^#/.test(it.col)?it.col:'#9464F5';const dark=lum(base)>.55;const ink=dark?'#0A0A0A':'#FAF8F3',acc=dark?'#FAF8F3':'#D7F36A';const cat=it.cat||'flyer';const N=it.n;const L=[];const T=(o)=>DSX.newText(Object.assign({fl:{t:'solid',c:ink,c2:'#fff',c3:'',a:0,o:1}},o));const R=(t,o)=>DSX.newLayer(t,o);
 const fam=cat=='ui'?'ui':cat=='social'?'social':cat=='mood'?'mood':cat=='brand'?'brand':cat=='logo'?'logo':'poster';
 if(fam=='ui'){const f=DSX.newFrame(393,852,N,{bg:{t:'solid',c:'#F6F3EC',c2:'#fff',a:0,o:1,aid:''}});L.push(R('rect',{nm:'Header',x:0,y:0,w:393,h:150,fl:{t:'solid',c:base,c2:base,c3:'',a:0,o:1},r:[0,0,28,28]}),T({tx:N,x:24,y:72,w:300,fs:30,fw:800,ff:'Bricolage Grotesque'}),R('ellipse',{nm:'Avatar',x:321,y:68,w:48,h:48,fl:{t:'solid',c:acc,c2:acc,c3:'',a:0,o:1}}));
  for(let i=0;i<3;i++)L.push(R('rect',{nm:'Card '+(i+1),x:24,y:176+i*136,w:345,h:120,r:[20,20,20,20],fl:{t:'solid',c:'#FFFFFF',c2:'#fff',c3:'',a:0,o:1},sh:{on:1,x:0,y:8,b:24,c:'#000000',o:.12}}),R('rect',{nm:'Thumb',x:40,y:192+i*136,w:88,h:88,r:[16,16,16,16],fl:{t:'linear',c:base,c2:acc,c3:'',a:135,o:1}}),T({tx:['Overview','Activity','Insights'][i],x:144,y:200+i*136,w:200,fs:20,fw:700,fl:{t:'solid',c:'#0A0A0A',c2:'#fff',c3:'',a:0,o:1}}),T({tx:'Tap to open details',x:144,y:232+i*136,w:200,fs:14,fw:400,fl:{t:'solid',c:'#5b5b5b',c2:'#fff',c3:'',a:0,o:1}}));
  L.push(R('rect',{nm:'Button',x:24,y:600,w:345,h:56,r:[28,28,28,28],fl:{t:'solid',c:'#0A0A0A',c2:'#000',c3:'',a:0,o:1}}),T({tx:'Get started',x:24,y:614,w:345,fs:20,fw:700,al:'center',fl:{t:'solid',c:'#FAF8F3',c2:'#fff',c3:'',a:0,o:1}}),R('rect',{nm:'Nav bar',x:24,y:760,w:345,h:64,r:[32,32,32,32],fl:{t:'solid',c:'#0A0A0A',c2:'#000',c3:'',a:0,o:1}}));[0,1,2,3].forEach(i=>L.push(R('ellipse',{nm:'Tab',x:54+i*84,y:782,w:20,h:20,fl:{t:'solid',c:i==0?'#D7F36A':'#777',c2:'#fff',c3:'',a:0,o:1}})));return{f,L}}
 if(fam=='social'){const f=DSX.newFrame(1080,1080,N,{bg:{t:'solid',c:base,c2:base,a:0,o:1,aid:''}});L.push(R('ellipse',{nm:'Blob',x:620,y:-140,w:620,h:620,fl:{t:'solid',c:acc,c2:acc,c3:'',a:0,o:1}}),R('burst',{nm:'Burst',x:70,y:690,w:260,h:260,fl:{t:'solid',c:'#FF704D',c2:'#fff',c3:'',a:0,o:1},rot:-12}),T({tx:'NEW',x:70,y:790,w:260,fs:70,fw:900,ff:'Bricolage Grotesque',al:'center',rot:-12,fl:{t:'solid',c:'#0A0A0A',c2:'#fff',c3:'',a:0,o:1}}),T({tx:N.toUpperCase(),x:80,y:220,w:860,fs:170,fw:800,lh:.92,ff:'Bricolage Grotesque'}),T({tx:'Swipe to see more →',x:80,y:960,w:600,fs:34,fw:500,ff:'DM Sans'}));return{f,L}}
 if(fam=='mood'){const f=DSX.newFrame(1080,1350,N,{bg:{t:'solid',c:'#F6F3EC',c2:'#fff',a:0,o:1,aid:''}});const cs=[base,'#FF704D','#D7F36A','#B9D9FF','#FFB9D0','#9464F5'];[[60,60,470,600],[550,60,470,280],[550,360,225,300],[795,360,225,300],[60,690,300,300],[380,690,640,300]].forEach((a,i)=>L.push(R(i%2?'ellipse':'rect',{nm:'Tile '+(i+1),x:a[0],y:a[1],w:a[2],h:a[3],r:[28,28,28,28],fl:{t:'solid',c:cs[i],c2:'#fff',c3:'',a:0,o:1}})));L.push(T({tx:N,x:60,y:1060,w:900,fs:110,fw:800,ff:'Bricolage Grotesque',fl:{t:'solid',c:'#0A0A0A',c2:'#fff',c3:'',a:0,o:1}}),T({tx:'Mood board · colour, texture, feeling',x:60,y:1230,w:900,fs:32,fw:500,fl:{t:'solid',c:'#5b5b5b',c2:'#fff',c3:'',a:0,o:1}}));return{f,L}}
 if(fam=='brand'||fam=='logo'){const sq=fam=='logo';const f=DSX.newFrame(1080,sq?1080:1350,N,{bg:{t:'solid',c:base,c2:base,a:0,o:1,aid:''}});L.push(R('ring',{nm:'Mark',x:sq?340:390,y:sq?260:180,w:300,h:300,fl:{t:'solid',c:ink,c2:'#fff',c3:'',a:0,o:1}}),R('star',{nm:'Spark',x:sq?455:505,y:sq?375:295,w:70,h:70,fl:{t:'solid',c:acc,c2:'#fff',c3:'',a:0,o:1}}),T({tx:N,x:80,y:sq?620:560,w:920,fs:sq?120:110,fw:800,al:'center',ff:'Bricolage Grotesque'}),T({tx:'Make it mean something.',x:80,y:sq?800:710,w:920,fs:38,fw:500,al:'center',ff:'DM Sans'}));if(!sq){[base,'#0A0A0A','#FAF8F3','#FF704D','#D7F36A'].forEach((c,i)=>L.push(R('ellipse',{nm:'Swatch',x:140+i*160,y:900,w:120,h:120,fl:{t:'solid',c,c2:'#fff',c3:'',a:0,o:1},st:{c:ink,w:3,d:0,o:.4}})));L.push(T({tx:'Aa  Bricolage Grotesque / DM Sans',x:80,y:1120,w:920,fs:40,fw:600,al:'center'}))}return{f,L}}
 const f=DSX.newFrame(1080,1350,N,{bg:{t:'solid',c:base,c2:base,a:0,o:1,aid:''}});L.push(R('ellipse',{nm:'Sun',x:560,y:-120,w:700,h:700,fl:{t:'linear',c:acc,c2:'#FF704D',c3:'',a:200,o:1}}),R('burst',{nm:'Burst',x:60,y:60,w:200,h:200,fl:{t:'solid',c:'#FF704D',c2:'#fff',c3:'',a:0,o:1},rot:10}),T({tx:'LIVE',x:60,y:130,w:200,fs:56,fw:900,al:'center',ff:'Bricolage Grotesque',rot:10,fl:{t:'solid',c:'#0A0A0A',c2:'#fff',c3:'',a:0,o:1}}),T({tx:N.toUpperCase(),x:70,y:470,w:940,fs:190,fw:800,lh:.9,ff:'Bricolage Grotesque'}),T({tx:'FRI 26 JULY · 6PM\nTHE ROOFTOP, LAGOS',x:70,y:1010,w:700,fs:44,fw:600,ff:'DM Sans'}),R('rect',{nm:'CTA',x:70,y:1180,w:420,h:92,r:[46,46,46,46],fl:{t:'solid',c:ink,c2:'#fff',c3:'',a:0,o:1}}),T({tx:'Get tickets →',x:70,y:1204,w:420,fs:36,fw:700,al:'center',fl:{t:'solid',c:base,c2:'#fff',c3:'',a:0,o:1}}));return{f,L}}
DSX.insertTpl=(it,mode)=>{const b=tplBuild(it);const names=new Set();b.f.layers=b.L.map(l=>{if(!l.nm)l.nm=l.t=='text'?'Text':DSX.SHAPES[l.t]||l.t;return l});
 const fonts=new Set(b.L.filter(l=>l.t=='text').map(l=>l.ff));fonts.forEach(n=>{DSX.loadFont(n);if(!D.fonts.includes(n))D.fonts.unshift(n)});
 if(mode=='apply'&&F()){const f=F();const sx=f.w/b.f.w,sy=f.h/b.f.h,s=Math.min(sx,sy);f.bg=b.f.bg;b.f.layers.forEach(l=>{l.x=Math.round(l.x*s+(f.w-b.f.w*s)/2);l.y=Math.round(l.y*s+(f.h-b.f.h*s)/2);l.w=Math.round(l.w*s);if(l.t=='text')l.fs=Math.max(6,Math.round(l.fs*s));else l.h=Math.round(l.h*s);f.layers.push(l)});DSX.RF(f);DSX.select([]);DSX.commit();DSX.toast('Template applied')}
 else{const nf=newFrame(b.f.w,b.f.h,it.n,{bg:b.f.bg,layers:b.f.layers});DSX.toast('Added “'+it.n+'” as a new frame')}};
/* ---- resources ---- */
const XH=()=>window.XH;
DSX.addResource=it=>{if(!it)return;const snap={id:it.id,n:it.n,col:it.col,g:it.g,cat:it.cat,by:it.by,kind:it.kind,d:it.d};if(it.kind=='P'){if(!D.res.plug.includes(it.id))D.res.plug.push(it.id);const X=XH()&&XH().X;if(X&&!X.pl.includes(it.id))X.pl.push(it.id);V.tab.res='Plugins';V.newRes=it.id}else{if(!D.res.tpl.find(t=>t.id==it.id))D.res.tpl.push(snap);V.tab.res='Templates';V.newRes=it.id}DSX.save()};
const plugList=()=>{const X=XH()&&XH().X;const ids=[...new Set([...(X?X.pl:[]),...D.res.plug])];return ids.map(id=>XH()&&XH().plug(id)).filter(Boolean)};
const glyph=(g)=>XH()&&XH().svg?XH().svg(g):'';
DSX.SHEETS.res=()=>{const t=V.tab.res||'Templates';const tabs=['Templates','Plugins','Assets','Colours'];
 let b='';
 if(t=='Templates'){b=`<div class="dsbr">${btn('browse:tpl','Browse templates','plus')}</div>`+(D.res.tpl.length?`<div class="dsrg">${D.res.tpl.map(it=>`<div class="dsrc ${V.newRes==it.id?'new':''}" style="--c:${it.col}"><div class="gl">${glyph(it.g)}</div><b>${esc(it.n)}</b><small>${it.by=='You'?'You':esc(it.by||'Templix')}</small><div class="ac"><button data-ds="tplnew" data-a="${it.id}">New frame</button><button data-ds="tplapply" data-a="${it.id}">Apply</button></div></div>`).join('')}</div>`:`<div class="dsemp"><b>No templates yet</b><p>Open the Templates hub, pick a design and tap “Use in Design Studio”. It will appear here, ready to use.</p></div>`)}
 else if(t=='Plugins'){const P=plugList();b=`<div class="dsbr">${btn('browse:plug','Browse plugins','plus')}</div>`+(P.length?`<div class="dspl">${P.map(p=>`<button class="${V.newRes==p.id?'new':''}" data-ds="plug" data-a="${p.cat}" style="--c:${p.col}"><span class="gl">${glyph(p.g)}</span><span><b>${esc(p.n)}</b><small>${esc((p.d||'').slice(0,52))}</small></span>${ico('chev',16)}</button>`).join('')}</div>`:`<div class="dsemp"><b>No plugins yet</b><p>Add plugins from the Templates & Plugins hub. They show up here.</p></div>`)}
 else if(t=='Assets'){const k=Object.keys(D.assets);b=`<div class="dsbr">${btn('upload','Upload','up2')}${btn('importproj','Import project','up2')}</div>`+(k.length?`<div class="dsas">${k.map(a=>`<button data-ds="useasset" data-a="${a}"><img src="${D.assets[a]}" alt=""></button>`).join('')}</div>`:'<div class="dsemp"><b>No uploads yet</b><p>Images you add to the canvas are kept here for reuse.</p></div>')}
 else{b=grp('Document colours',`<div class="dssw big">${D.colors.map(c=>`<button data-ds="usecolour" data-a="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div><p class="dshint">Tap a colour to apply it to the selection (or the frame background). Save the current fill with the + in the Fill tab.</p>`)+grp('Text styles',D.tstyles.length?`<div class="dstp">${D.tstyles.map((a,i)=>`<button data-ds="textsty" data-a="${i}" style="font-family:'${a.ff}';font-weight:${a.fw}">${esc(a.ff)} ${a.fs}</button>`).join('')}</div>`:'<p class="dshint">Select text, open Arrange → Save text style.</p>')}
 return `<div class="dstabs">${tabs.map(x=>`<button class="${t==x?'on':''}" data-ds="rtab" data-a="${x}">${x}</button>`).join('')}</div>`+b};
/* ---- plugins ---- */
const SUG={headline:['Make it loud.','Less sameness. More you.','Made for the bold.','Small steps. Big ideas.','Start something weird.','Your story, your way.','Fresh drops. Zero rules.','Come as you are.'],tag:['Limited time only','Doors open at 7','RSVP today','Free entry · All welcome','New season, new you','Tickets selling fast']};
const PAL=[['Sunset pop',['#FF704D','#FFB9D0','#9464F5','#FAF8F3','#0A0A0A']],['Lime night',['#D7F36A','#0A0A0A','#9464F5','#B9D9FF','#FAF8F3']],['Retro summer',['#FFD23F','#FF6FA8','#19C6E8','#7B5CFF','#FF7A3D']],['Soft studio',['#F6F3EC','#E8DFD0','#C9B8A3','#8E7B66','#3A2E26']],['Ocean',['#0B1B5C','#1D4ED8','#19C6E8','#B9F3FF','#FAF8F3']],['Berry',['#2B0B3D','#7B2CFF','#FF4FD8','#FFB9D0','#FAF8F3']]];
const hsl=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));const x=v=>Math.round(255*v).toString(16).padStart(2,'0');return '#'+x(f(0))+x(f(8))+x(f(4))};
const hue=hex=>{const n=parseInt(hex.slice(1,7),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return[0,0,mx*100];let h=mx==r?((g-b)/d)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360;const l=(mx+mn)/2;return[h,d/(1-Math.abs(2*l-1))*100,l*100]};
const harmonies=hex=>{const[h,s,l]=hue(hex);return[['Complementary',[hex,hsl((h+180)%360,s,l),hsl(h,s*.5,92),hsl(h,s,l*.4)]],['Analogous',[hsl((h+330)%360,s,l),hex,hsl((h+30)%360,s,l),hsl(h,s*.4,90)]],['Triad',[hex,hsl((h+120)%360,s,l),hsl((h+240)%360,s,l),hsl(h,10,95)]]]};
const swr=a=>`<div class="dspal">${a.map(c=>`<button data-ds="usecolour" data-a="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`;
async function dominant(src,n=5){const im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});if(!im)return[];const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.drawImage(im,0,0,48,48);const d=x.getImageData(0,0,48,48).data;const bk={};for(let i=0;i<d.length;i+=4){const k=[d[i]>>5,d[i+1]>>5,d[i+2]>>5].join();(bk[k]=bk[k]||[0,0,0,0]);bk[k][0]+=d[i];bk[k][1]+=d[i+1];bk[k][2]+=d[i+2];bk[k][3]++}
 return Object.values(bk).sort((a,b)=>b[3]-a[3]).slice(0,n).map(a=>'#'+[a[0],a[1],a[2]].map(v=>Math.round(v/a[3]).toString(16).padStart(2,'0')).join(''))}
async function removeBg(l,tol){const src=D.assets[l.aid];const im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=src});const k=Math.min(1,1200/Math.max(im.naturalWidth,im.naturalHeight));const w=Math.round(im.naturalWidth*k),h=Math.round(im.naturalHeight*k);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);const id=x.getImageData(0,0,w,h),d=id.data;
 const px=(i)=>[d[i*4],d[i*4+1],d[i*4+2]];const cs=[px(0),px(w-1),px((h-1)*w),px(h*w-1)];const bg=[0,1,2].map(j=>cs.reduce((a,c)=>a+c[j],0)/4);const dist=i=>Math.hypot(d[i*4]-bg[0],d[i*4+1]-bg[1],d[i*4+2]-bg[2]);
 const seen=new Uint8Array(w*h),q=[];const push=i=>{if(!seen[i]&&dist(i)<tol){seen[i]=1;q.push(i)}};for(let i=0;i<w;i++){push(i);push((h-1)*w+i)}for(let j=0;j<h;j++){push(j*w);push(j*w+w-1)}
 while(q.length){const i=q.pop(),xx=i%w,yy=(i/w)|0;if(xx>0)push(i-1);if(xx<w-1)push(i+1);if(yy>0)push(i-w);if(yy<h-1)push(i+w)}
 for(let i=0;i<w*h;i++)if(seen[i])d[i*4+3]=0;else{let edge=0;const xx=i%w,yy=(i/w)|0;if((xx>0&&seen[i-1])||(xx<w-1&&seen[i+1])||(yy>0&&seen[i-w])||(yy<h-1&&seen[i+w]))edge=1;if(edge)d[i*4+3]=140}
 x.putImageData(id,0,0);return c.toDataURL('image/png')}
async function upscale(l,k=2){const im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=D.assets[l.aid]});const w=Math.min(4096,im.naturalWidth*k),h=Math.min(4096,im.naturalHeight*k);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,w,h);
 const id=x.getImageData(0,0,w,h),s=new Uint8ClampedArray(id.data),d=id.data,a=.35;for(let y=1;y<h-1;y++)for(let xx=1;xx<w-1;xx++){const i=(y*w+xx)*4;for(let j=0;j<3;j++){const v=s[i+j]*(1+4*a)-a*(s[i+j-4]+s[i+j+4]+s[i+j-w*4]+s[i+j+w*4]);d[i+j]=v}}x.putImageData(id,0,0);return c.toDataURL('image/png')}
const PLUGH={
 font:()=>{const l=SEL().find(x=>x.t=='text');const same=l?GF.filter(f=>f.c==(GF.find(g=>g.n==l.ff)||{}).c).slice(0,10):GF.slice(0,10);return `<p class="dshint">Pick text on the canvas, then browse fonts or try similar ones.</p><div class="dsbr">${btn('fonts','Browse all Google Fonts','search')}</div>`+(l?`<div class="dscp scroll">${same.map(f=>`<button data-ds="usefont" data-a="${esc(f.n)}" style="font-family:'${f.n}'">${esc(f.n)}</button>`).join('')}</div>`:'')},
 bg:()=>{const l=SEL().find(x=>x.t=='image');return l?`<p class="dshint">Removes a plain background by colour. Works best on solid backdrops.</p>`+rng('Sensitivity','__tol',10,160,1,V.tol||60,'','v')+`<div class="dsbr">${btn('rmbg','Remove background','wand')}</div>`:'<p class="dshint">Select an image layer first.</p>'},
 brush:()=>`<div class="dscp scroll">${[['Marker',{w:14,o:1,sm:.6}],['Highlighter',{w:30,o:.35,sm:.5}],['Fine liner',{w:3,o:1,sm:.4}],['Brush',{w:24,o:.9,sm:.9}],['Spray soft',{w:50,o:.18,sm:.8}]].map(a=>`<button data-ds="brushp" data-a='${JSON.stringify(a[1])}'>${a[0]}</button>`).join('')}</div><div class="dsbr">${btn('tool','Start drawing','pen')}</div>`.replace('data-ds="tool"','data-ds="tool" data-a="draw"'),
 ai:()=>assist('Write with Plixie'),
 chatgpt:()=>assist('ChatGPT'),
 claude:()=>assist('Claude'),
 pin:()=>`<p class="dshint">Curated inspiration palettes. Tap a colour to apply, or add a whole palette to your document.</p>`+PAL.map(p=>`<div class="dspr"><b>${p[0]}</b>${swr(p[1])}<button class="dsbt" data-ds="addpal" data-a='${JSON.stringify(p[1])}'>Add all</button></div>`).join(''),
 iconify:()=>DSX.iconGrid(),
 palette:()=>`<div class="dsbr">${btn('extract','From selected image','img')}</div><div id="dsexr"></div>`+harmonies(SEL()[0]&&SEL()[0].fl&&SEL()[0].t!='image'?SEL()[0].fl.c:(D.colors[0]||'#9464F5')).map(h=>`<div class="dspr"><b>${h[0]}</b>${swr(h[1])}<button class="dsbt" data-ds="addpal" data-a='${JSON.stringify(h[1])}'>Add all</button></div>`).join(''),
 mock:()=>`<p class="dshint">Adds a device mockup. If an image is selected it goes inside the screen.</p><div class="dsbr">${btn('mock:phone','Phone','frame')}${btn('mock:browser','Browser','frame')}${btn('mock:card','Business card','frame')}</div>`,
 sticker:()=>`<div class="dsbr">${btn('stick:make','Die-cut selected','wand')}</div><div class="dsshp">${[['burst','#FF704D'],['blob','#D7F36A'],['heart','#FFB9D0'],['star','#FFD23F'],['bubble','#B9D9FF'],['drop','#9464F5']].map(a=>`<button data-ds="stick" data-a="${a[0]}:${a[1]}"><svg viewBox="0 0 40 40" width="38" height="38"><path d="${DSX.shapeD({t:a[0],w:34,h:34,r:[6,6,6,6],n:5,ir:.45})}" transform="translate(3 3)" fill="${a[1]}" stroke="#fff" stroke-width="2.5"/></svg><span>${DSX.SHAPES[a[0]]}</span></button>`).join('')}</div>`,
 upscale:()=>{const l=SEL().find(x=>x.t=='image');return l?`<p class="dshint">Enlarges and sharpens the selected image (up to 4096px).</p><div class="dsbr">${btn('upscale','Upscale 2×','up2')}${btn('upscale3','Upscale 3×','up2')}</div>`:'<p class="dshint">Select an image layer first.</p>'},
 figma:()=>`<p class="dshint">Move work between Figma and Design Studio using SVG.</p><div class="dsbr">${btn('upload','Import SVG / image','up2')}${btn('copysvg','Copy frame as SVG','copy')}${btn('exportsvg','Download SVG','dl')}</div><p class="dshint">In Figma: File → Place image, or paste the copied SVG onto the canvas.</p>`,
 notion:()=>`<p class="dshint">Paste text from a Notion page. Each line becomes a text layer.</p><textarea class="dsta" id="dsnote" rows="5" placeholder="Paste text here…"></textarea><div class="dsbr">${btn('notionadd','Add as text layers','plus')}</div>`,
 unsplash:()=>`<p class="dshint">Free demo photos. Needs an internet connection.</p><div class="dsbr">${btn('stock','Load photos','img')}</div><div id="dsstock"></div>`,
 slack:()=>sendP('Slack'),drive:()=>sendP('Google Drive'),dropbox:()=>sendP('Dropbox')};
const sendP=n=>`<p class="dshint">Send the current frame to ${n}. (Prototype: this simulates the hand-off.)</p><div class="dsbr">${btn('send:'+n,'Send frame to '+n,'exp')}</div>`;
const assist=t=>{const q=V.aiq||'';return `<p class="dshint">${t}: describe your event or brand and get headline ideas. In this prototype, suggestions are generated locally.</p><input class="dsin" id="dsaiq" placeholder="e.g. rooftop summer party" value="${esc(q)}"><div class="dsbr">${btn('aigo','Get ideas','wand')}</div><div id="dsaio">${V.aiout?V.aiout.map(s=>`<button class="dsai" data-ds="aiuse" data-a="${esc(s)}">${esc(s)}</button>`).join(''):''}</div>`};
DSX.SHEETS.plug=()=>{const id=V.plug;const c=XH()&&XH().cat(id);return `<div class="dsbr"><button class="dsbt" data-ds="sheet" data-a="res">${ico('back',16)}Assets</button><b style="margin-left:auto">${c?esc(c[1]):''}</b></div>`+((PLUGH[id]||(()=>'<p class="dshint">This plugin has no tools yet.</p>'))())};
/* ---- stock photos ---- */
function stock(){const el=$('#dsstock');if(!el)return;el.innerHTML='<div class="dsas">'+[11,23,37,48,59,64,72,85].map(n=>`<button data-ds="photo" data-a="${n}"><img src="https://picsum.photos/seed/tx${n}/240/320" crossorigin="anonymous" alt="" onerror="this.parentNode.style.display='none'"></button>`).join('')+'</div>'}
/* ---- export ---- */
const EX={scope:'frame',fmt:'png',scale:1};
DSX.SHEETS.export=()=>{const f=F();return grp('What',chips('scope',[['frame','This frame'],['all','All frames'],['sel','Selection']],EX.scope,'e'))+grp('Format',chips('fmt',[['png','PNG'],['jpg','JPG'],['webp','WebP'],['svg','SVG'],['json','Project']],EX.fmt,'e'))+(EX.fmt!='svg'&&EX.fmt!='json'?grp('Size',chips('scale',[[.5,'0.5×'],[1,'1×'],[2,'2×'],[3,'3×'],[4,'4×']],EX.scale,'e')+(f?`<p class="dshint">${Math.round(f.w*EX.scale)} × ${Math.round(f.h*EX.scale)} px</p>`:'')):'')+`<div class="dsbr big">${btn('doexport','Download','dl','lm')}${btn('copyimg','Copy image','copy')}${btn('shareimg','Share','share')}</div>`+grp('Send to',`<div class="dsbr">${['Slack','Google Drive','Dropbox'].map(n=>btn('send:'+n,n,'exp')).join('')}</div>`)};
const dl=(href,name)=>{const a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove()};
const mime={png:'image/png',jpg:'image/jpeg',webp:'image/webp'};
const slug=s=>(s||'design').replace(/[^a-z0-9]+/gi,'-').toLowerCase();
async function canvasFor(f,fmt,sc){let c=await DSX.frameCanvas(f,sc);if(fmt!='png'||f.bg.t=='none'&&0){}if(fmt=='jpg'){const w=document.createElement('canvas');w.width=c.width;w.height=c.height;const x=w.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w.width,w.height);x.drawImage(c,0,0);c=w}return c}
function svgOf(f){const items=f.layers.filter(l=>!l.hd).map(l=>{const tf=`translate(${l.x} ${l.y}) rotate(${l.rot} ${l.w/2} ${l.h/2}) ${l.fx||l.fy?`translate(${l.fx?l.w:0} ${l.fy?l.h:0}) scale(${l.fx?-1:1} ${l.fy?-1:1})`:''}`;let inner='';
 if(l.t=='text')inner=`<foreignObject width="${l.w}" height="${l.h+20}"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:'${l.ff}';font-size:${l.fs}px;font-weight:${l.fw};font-style:${l.it?'italic':'normal'};text-align:${l.al};letter-spacing:${l.ls}em;line-height:${l.lh};color:${l.fl.c};white-space:pre-wrap">${esc(l.tx)}</div></foreignObject>`;
 else if(l.t=='image')inner=`<image href="${D.assets[l.aid]||''}" width="${l.w}" height="${l.h}" preserveAspectRatio="${l.fit=='fill'?'none':l.fit=='contain'?'xMidYMid meet':'xMidYMid slice'}"/>`;
 else inner=DSX.svgStr(l);return `<g transform="${tf}" opacity="${l.op}">${inner}</g>`}).join('');
 const fr=DSX.frameR(f),hasR=fr.some(v=>v>0),rd=hasR?DSX.rrect(f.w,f.h,fr):'';const bg=f.bg.t=='none'?'':(hasR?`<path d="${rd}" fill="${f.bg.c}"/>`:`<rect width="${f.w}" height="${f.h}" fill="${f.bg.t=='solid'?f.bg.c:f.bg.c}"/>`);const body=hasR&&f.clip?`<clipPath id="fclip"><path d="${rd}"/></clipPath><g clip-path="url(#fclip)">${items}</g>`:items;return `<svg xmlns="http://www.w3.org/2000/svg" width="${f.w}" height="${f.h}" viewBox="0 0 ${f.w} ${f.h}">${bg}${body}</svg>`}
function selFrame(){const L=SEL();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;L.forEach(l=>{const f=frameOf(l.id),cx=f.x+l.x+l.w/2,cy=f.y+l.y+l.h/2,r=(l.rot||0)*Math.PI/180,c=Math.abs(Math.cos(r)),sn=Math.abs(Math.sin(r)),hw=(l.w*c+l.h*sn)/2,hh=(l.w*sn+l.h*c)/2;x0=Math.min(x0,cx-hw);y0=Math.min(y0,cy-hh);x1=Math.max(x1,cx+hw);y1=Math.max(y1,cy+hh)});x0=Math.floor(x0);y0=Math.floor(y0);const w=Math.max(1,Math.ceil(x1-x0)),h=Math.max(1,Math.ceil(y1-y0));return DSX.newFrame(w,h,'selection',{bg:{t:'none'},clip:0,layers:JSON.parse(JSON.stringify(L)).map(l=>{const f=frameOf(l.id);return{...l,x:Math.round(f.x+l.x-x0),y:Math.round(f.y+l.y-y0)}})})}
const targets=()=>EX.scope=='all'?D.frames:EX.scope=='sel'&&V.sel.length?[F()]:[F()];
async function doExport(mode){const T=targets().filter(Boolean);if(!T.length){DSX.toast('Add a frame first');return}
 if(EX.fmt=='json'){return saveProject()}
 if(EX.fmt=='svg'){T.forEach((f,i)=>dl('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgOf(EX.scope=='sel'&&V.sel.length?selFrame():f)),slug(D.name)+(T.length>1?'-'+(i+1):'')+'.svg'));DSX.toast('SVG downloaded');return}
 DSX.toast('Rendering…');const out=[];for(const f of T){let c;if(EX.scope=='sel'&&V.sel.length){c=await canvasFor(selFrame(),EX.fmt,EX.scale)}else c=await canvasFor(f,EX.fmt,EX.scale);out.push([f,c])}
 for(let i=0;i<out.length;i++){const[f,c]=out[i];const q=EX.fmt=='png'?undefined:.92;if(mode=='copy'){try{const b=await new Promise(r=>c.toBlob(r,'image/png'));await navigator.clipboard.write([new ClipboardItem({'image/png':b})]);DSX.toast('Image copied')}catch(e){DSX.toast('Copy isn’t supported here')}return}
  const blob=await new Promise(r=>c.toBlob(r,mime[EX.fmt],q));if(!blob){DSX.toast('Export failed');return}
  if(mode=='share'&&navigator.share){try{await navigator.share({files:[new File([blob],slug(D.name)+'.'+EX.fmt,{type:blob.type})],title:D.name})}catch(e){}return}
  dl(URL.createObjectURL(blob),slug(D.name)+(out.length>1?'-'+slug(f.nm):'')+'.'+EX.fmt)}
 DSX.toast(mode=='share'?'Downloaded (sharing not supported here)':'Exported '+out.length+' file'+(out.length>1?'s':''))}
function saveProject(){const o={templix:1,name:D.name,frames:D.frames,assets:D.assets,start:D.start,colors:D.colors,tstyles:D.tstyles,fonts:D.fonts};dl('data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(o)),slug(D.name)+'.templix.json');DSX.toast('Project saved')}
async function importProject(file){try{const o=JSON.parse(await file.text());if(!o.frames)throw 0;D.name=o.name||D.name;D.frames=o.frames;D.assets=o.assets||{};D.start=o.start;D.colors=o.colors||D.colors;D.tstyles=o.tstyles||[];D.fonts=o.fonts||[];D.fonts.forEach(f=>DSX.loadFont(f));V.cf=D.frames[0]&&D.frames[0].id;V.sel=[];DSX.RA();DSX.fit(1);DSX.commit();DSX.toast('Project imported')}catch(e){DSX.toast('That file isn’t a Templix project')}}
/* ---- prototype player ---- */
function play(){if(!D.frames.length){DSX.toast('Add a frame first');return}const linked=D.frames.some(f=>f.layers.some(l=>l.lnk&&l.lnk.k&&l.lnk.k!='none'));if(!linked)DSX.toast('No interactions yet. Select a layer → Link.');
 const start=D.frames.find(f=>f.id==(D.start||V.cf))||D.frames[0];const ov=document.createElement('div');ov.className='dsplay';ov.innerHTML=`<div class="dspb"><button data-pl="close" aria-label="Close">${ico('x',20)}</button><span>${esc(D.name)}</span><button data-pl="restart" aria-label="Restart">${ico('undo',18)}</button></div><div class="dsstage" id="dsstage"></div><p class="dsph">Tap highlighted areas to navigate</p>`;$('#ds').appendChild(ov);V.protoPlay=1;const hist=[];let cur=null;
 const stage=$('#dsstage');const box=()=>stage.getBoundingClientRect();
 function mount(f){const b=box(),s=Math.min((b.width-8)/f.w,(b.height-8)/f.h);const d=document.createElement('div');d.className='dspf';d.dataset.f=f.id;d.style.cssText=`width:${f.w*s}px;height:${f.h*s}px;left:${(b.width-f.w*s)/2}px;top:${(b.height-f.h*s)/2}px`;d.innerHTML=`<div style="width:${f.w}px;height:${f.h}px;transform:scale(${s});transform-origin:0 0;position:relative;${DSX.bgCSS(f.bg)}overflow:hidden;${DSX.frameR(f).some(v=>v>0)?'border-radius:'+DSX.frameR(f).map(v=>v+'px').join(' ')+';':''}">${f.layers.map(DSX.layerHTML).join('')}</div>`;$$('.dsl',d).forEach(e=>{const l=f.layers.find(x=>x.id==e.dataset.l);if(l&&l.lnk&&l.lnk.k!='none')e.classList.add('hot')});return d}
 function go(f,an='none',ms=350,back){const nd=mount(f);const old=stage.querySelector('.dspf');stage.appendChild(nd);if(old&&an!='none'){const dir={left:[100,-30],right:[-100,30],up:[0,0],push:[100,-100]}[an]||[0,0];const k={duration:ms,easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'};
   if(an=='fade'){nd.animate([{opacity:0},{opacity:1}],k)}else if(an=='up'){nd.animate([{transform:'translateY(100%)'},{transform:'none'}],k)}else{nd.animate([{transform:`translateX(${back?-dir[0]:dir[0]}%)`},{transform:'none'}],k);old.animate([{transform:'none'},{transform:`translateX(${back?-dir[1]*-1:dir[1]}%)`}],k)}setTimeout(()=>old.remove(),ms)}else if(old)old.remove();cur=f}
 go(start);const flash=()=>$$('.dsl.hot',stage).forEach(e=>{e.classList.add('flash');setTimeout(()=>e.classList.remove('flash'),700)});
 ov.addEventListener('click',e=>{const c=e.target.closest('[data-pl]');if(c){if(c.dataset.pl=='close'){ov.remove();V.protoPlay=0}else{hist.length=0;go(start,'fade',250)}return}
  const le=e.target.closest('.dsl');const l=le&&D.frames.flatMap(f=>f.layers).find(x=>x.id==le.dataset.l);if(!l||!l.lnk||l.lnk.k=='none'){flash();return}
  const k=l.lnk;if(k.k=='frame'){const t=D.frames.find(f=>f.id==k.to);if(t){hist.push(cur);go(t,k.an||'none',k.ms||350)}}else if(k.k=='back'){const p=hist.pop();if(p)go(p,cur&&'left',350,1)}else if(k.k=='url'){try{window.open(k.u,'_blank')}catch(x){}}})}
/* ---- mockups / stickers ---- */
function mock(kind){const f=F();const im=SEL().find(l=>l.t=='image');const R=(t,o)=>DSX.newLayer(t,Object.assign({},o));const fl=c=>({t:'solid',c,c2:c,c3:'',a:0,o:1});const out=[];
 if(kind=='phone'){const w=Math.round(f.w*.46),h=Math.round(w*2.05),x=Math.round((f.w-w)/2),y=Math.round((f.h-h)/2);out.push(R('rect',{nm:'Phone body',x,y,w,h,r:[w*.14,w*.14,w*.14,w*.14],fl:fl('#0A0A0A'),sh:{on:1,x:0,y:24,b:50,c:'#000000',o:.35}}),R('rect',{nm:'Screen',x:x+w*.04,y:y+w*.04,w:w*.92,h:h-w*.08,r:[w*.11,w*.11,w*.11,w*.11],fl:{t:'linear',c:'#9464F5',c2:'#FF704D',c3:'',a:160,o:1}}),R('rect',{nm:'Notch',x:x+w*.34,y:y+w*.07,w:w*.32,h:w*.08,r:[w*.04,w*.04,w*.04,w*.04],fl:fl('#0A0A0A')}));if(im)out.splice(2,0,DSX.newLayer('image',{...JSON.parse(JSON.stringify(im)),id:uid(),nm:'Screen image',x:x+w*.04,y:y+w*.04,w:w*.92,h:h-w*.08,r:[w*.11,w*.11,w*.11,w*.11],fit:'cover'}))}
 else if(kind=='browser'){const w=Math.round(f.w*.84),h=Math.round(w*.62),x=Math.round((f.w-w)/2),y=Math.round((f.h-h)/2);out.push(R('rect',{nm:'Window',x,y,w,h,r:[16,16,16,16],fl:fl('#FFFFFF'),sh:{on:1,x:0,y:20,b:40,c:'#000000',o:.3}}),R('rect',{nm:'Title bar',x,y,w,h:Math.round(h*.09),r:[16,16,0,0],fl:fl('#E8E4DC')}));[['#FF5F57',0],['#FEBC2E',1],['#28C840',2]].forEach(a=>out.push(R('ellipse',{nm:'Dot',x:x+14+a[1]*22,y:y+Math.round(h*.045)-6,w:12,h:12,fl:fl(a[0])})));if(im)out.push(DSX.newLayer('image',{...JSON.parse(JSON.stringify(im)),id:uid(),nm:'Page image',x:x+4,y:y+Math.round(h*.09),w:w-8,h:h-Math.round(h*.09)-4,r:[0,0,12,12],fit:'cover'}))}
 else{const w=Math.round(f.w*.62),h=Math.round(w*.57),x=Math.round((f.w-w)/2),y=Math.round((f.h-h)/2);out.push(R('rect',{nm:'Card',x,y,w,h,r:[12,12,12,12],fl:{t:'linear',c:'#0A0A0A',c2:'#2a2a2a',c3:'',a:135,o:1},sh:{on:1,x:0,y:18,b:36,c:'#000000',o:.35}}),DSX.newText({nm:'Name',tx:'Your Name',x:x+w*.08,y:y+h*.55,w:w*.8,fs:Math.round(w*.08),fw:700,ff:'Bricolage Grotesque'}),DSX.newText({nm:'Role',tx:'Creative · you@email.com',x:x+w*.08,y:y+h*.75,w:w*.8,fs:Math.round(w*.045),fw:400}))}
 out.forEach(l=>{if(!l.nm)l.nm='Mockup';f.layers.push(l)});DSX.RF(f);DSX.select(out.map(l=>l.id));DSX.commit();DSX.toast('Mockup added')}
/* ---- click router ---- */
DSX.setProp=(k,v,o)=>setProp(k,v,o);
function setProp(k,v,o){let L;
 if(o=='v'){if(k=='canvas.bg'||k=='canvas.pat'){D.canvas[k.split('.')[1]]=v;DSX.X4.applyCanvas();return}if(k=='brush.eraser'){V.brush.eraser=+v;DSX.refresh();return}if(k=='__tol'){V.tol=+v;return}set(V,k,v);if(k=='grid')DSX.RA();return}
 if(o=='f'){const f=F();if(k=='rall')f.r=[v,v,v,v];else{if(k.startsWith('r.')&&!Array.isArray(f.r))f.r=[0,0,0,0];set(f,k,v)}if(k=='w'||k=='h'){f.w=Math.max(8,f.w);f.h=Math.max(8,f.h)}if(k=='rall'||k=='clip'||/^(r\.[0-3]|x|y|w|h)$/.test(k)){DSX.frameStyle(f);DSX.moveOverlay()}else DSX.RF(f);return}
 L=SEL();L.forEach(l=>{if(k=='rall'){l.r=[v,v,v,v]}else if(k.startsWith('lnk.')){if(!l.lnk)l.lnk={k:'none'};set(l,k,v);if(k=='lnk.k'&&v=='frame'&&!l.lnk.to){const o2=D.frames.find(x=>x.id!=frameOf(l.id).id);if(o2)l.lnk.to=o2.id}}else set(l,k,v);if(l.t=='text'&&(k=='w'))l.w=Math.max(20,l.w);DSX.RL(l)});DSX.moveOverlay()}
DSX.EX=EX;DSX.targets=()=>targets();
const cast=(el)=>{const t=el.dataset.t;if(t=='chk')return el.checked?1:0;if(t=='rng'||t=='num')return parseFloat(el.value)||0;if(t=='chip'||t=='swatch'){const v=el.dataset.v;return /^-?\d+(\.\d+)?$/.test(v)?parseFloat(v):v}if(t=='sel'){return /^-?\d+(\.\d+)?$/.test(el.value)&&el.dataset.k!='lnk.to'&&el.dataset.k!='bl'?parseFloat(el.value):el.value}return el.value};
document.addEventListener('input',e=>{const el=e.target;if(!el.closest||!el.closest('#ds'))return;
 if(el.id=='dsname'){D.name=el.value;DSX.save();return}if(el.id=='dsiq'){IQ=el.value;$('#dsicg').innerHTML=iconBtns();return}
 const t=el.dataset&&el.dataset.t;if(!t||t=='chip'||t=='swatch'||t=='chk'||t=='sel')return;const v=cast(el);setProp(el.dataset.k,v,el.dataset.o);
 if(t=='rng'){const out=el.parentNode.querySelector('output');if(out)out.textContent=rnd(v,2)+(out.textContent.replace(/^-?[\d.]+/,''))}
 if(t=='col'){el.parentNode.querySelector('i').style.background=v;el.parentNode.querySelector('em').textContent=v.toUpperCase()}});
document.addEventListener('change',e=>{const el=e.target;if(!el.closest||!el.closest('#ds'))return;
 if(el.id=='dsfile'){const fs=[...el.files];el.value='';(async()=>{for(const f of fs){const src=f.type=='image/svg+xml'||f.name.endsWith('.svg')?await rd(f):await rd(f);if(V.replace){const l=LAY(V.replace);V.replace=null;if(l){l.aid=addAsset(src);DSX.RL(l);DSX.commit();DSX.refresh()}}else if(V.bgimg){const fr=F();V.bgimg=0;fr.bg.t='image';fr.bg.aid=addAsset(src);DSX.RF(fr);DSX.commit();DSX.refresh()}else await addImage(src,{nm:f.name.replace(/\.[^.]+$/,'')})}})();return}
 if(el.id=='dsproj'){const f=el.files[0];el.value='';f&&importProject(f);return}
 if(el.id=='dsfont_old'){const f=el.files[0];el.value='';if(f)(async()=>{const name=f.name.replace(/\.[^.]+$/,'');const ff=new FontFace(name,await f.arrayBuffer());await ff.load();document.fonts.add(ff);ff.__up=1;if(!D.fonts.includes(name))D.fonts.unshift(name);DSX.useFont(name);DSX.toast('Font “'+name+'” added')})();return}
 const t=el.dataset&&el.dataset.t;if(!t)return;if(t=='chk'||t=='sel'){setProp(el.dataset.k,cast(el),el.dataset.o)}
 if(el.dataset.o=='e'){}DSX.commit();if(t!='rng'&&t!='num'&&t!='col'&&t!='txt'||el.dataset.k=='rall'||el.dataset.k=='lnk.to')DSX.refresh();else if(el.dataset.k=='st.w'||el.dataset.k=='sh.on')DSX.refresh()});
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('#ds [data-t="chip"],#ds [data-t="swatch"]');if(!el)return;
 if(el.dataset.o=='e'){EX[el.dataset.k]=cast(el);DSX.refresh();return}
 const v=cast(el);setProp(el.dataset.k,v,el.dataset.o);DSX.commit();DSX.refresh();if(el.dataset.o=='v'&&el.dataset.k=='brush.eraser')return});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#ds [data-ds]');if(!b)return;const a=b.dataset.ds,v=b.dataset.a;const[k0,k1]=a.split(':');
 switch(k0){
 case 'exit':DSX.save();back();break;
 case 'undo':DSX.undo();break;case 'redo':DSX.redo();break;
 case 'play':play();break;
 case 'export':V.sheet=='export'?DSX.closeSheet():DSX.openSheet('export');break;
 case 'tool':{if(v=='select'){DSX.setTool('select');DSX.closeSheet();break}
  if(v=='text'||v=='frame'){DSX.setTool(v);DSX.closeSheet();DSX.toast(v=='text'?'Tap on a frame to add text':'Drag to draw a frame, or tap for a phone frame');break}
  if(v=='draw'){DSX.setTool('draw');break}
  if(v=='shape'){DSX.setTool('select');V.sheet=='insert'&&V.tab.insert=='Shapes'?DSX.closeSheet():DSX.openSheet('insert','Shapes');break}
  if(v=='image'){V.sheet=='insert'&&V.tab.insert=='Images'?DSX.closeSheet():DSX.openSheet('insert','Images');break}
  if(V.sheet==v){DSX.closeSheet();break}DSX.setTool('select');DSX.openSheet(v);
  $$('.dsdock button').forEach(x=>x.classList.toggle('on',x.dataset.a==v));break}
 case 'sheet':DSX.openSheet(k1||v);break;
 case 'close':DSX.closeSheet();DSX.setTool('select');break;
 case 'expand':$('#ds').classList.toggle('big');break;
 case 'newframe':newFrame(b.dataset.w,b.dataset.h,b.dataset.nm);DSX.closeSheet();break;
 case 'newcustom':newFrame(1080,1080,'Custom frame');DSX.openSheet('design');break;
 case 'curframe':V.cf=v;DSX.select([],1);DSX.refresh();break;
 case 'gotoframe':V.cf=v;DSX.fit();DSX.refresh();DSX.select([],1);break;
 case 'dupframe':{const f=F();const c=JSON.parse(JSON.stringify(f));c.id=uid('f');c.nm+=' copy';c.x=f.x+f.w+120;c.layers.forEach(l=>l.id=uid());D.frames.push(c);V.cf=c.id;if(V.fsel)V.fsel=c.id;DSX.RA();DSX.fit();DSX.commit();DSX.refresh();break}
 case 'delframe':{if(!F())break;const f=F();D.frames=D.frames.filter(x=>x!==f);V.cf=D.frames[0]&&D.frames[0].id;V.sel=[];V.fsel=null;DSX.RA();DSX.fit(1);DSX.commit();DSX.refresh();break}
 case 'swapwh':{const f=F();[f.w,f.h]=[f.h,f.w];DSX.RF(f);DSX.fit();DSX.commit();DSX.refresh();break}
 case 'dtab':V.tab.design=v;DSX.refresh();break;
 case 'itab':V.tab.insert=v;DSX.refresh();if(v=='Images')stock0();break;
 case 'rtab':V.tab.res=v;V.newRes=null;DSX.refresh();break;
 case 'shape':V.shape=v;DSX.setTool('shape');DSX.closeSheet();DSX.toast('Tap or drag on a frame to place');break;
 case 'textp':{const p=TPRE_[+v][1],f=F();if(!f)break;await DSX.loadFont(p.ff,p.fw,p.it);const k=f.w/1080;DSX.addLayer(DSX.newText(Object.assign({fl:{t:'solid',c:DSX.ink(f),c2:'#FF704D',c3:'',a:45,o:1}},p,{tx:TPRE_[+v][0],fs:Math.max(10,Math.round(p.fs*Math.max(k,.35))),w:Math.round(f.w*.7)})));if(!D.fonts.includes(p.ff))D.fonts.unshift(p.ff);break}
 case 'textsty':{const p=D.tstyles[+v],f=F();if(!f)break;await DSX.loadFont(p.ff,p.fw,p.it);DSX.addLayer(DSX.newText(JSON.parse(JSON.stringify(p))));break}
 case 'savetstyle':{const l=SEL().find(x=>x.t=='text');if(l){const{ff,fs,fw,it,ul,sk,al,ls,lh,cs,fl,ts}=l;D.tstyles.push(JSON.parse(JSON.stringify({ff,fs,fw,it,ul,sk,al,ls,lh,cs,fl,ts})));DSX.commit();DSX.toast('Text style saved')}break}
 case 'icon':addIcon(v);break;
 case 'upload':V.replace=null;$('#dsfile').click();break;
 case 'replace':V.replace=V.sel[0];$('#dsfile').click();break;
 case 'bgimg':V.bgimg=1;$('#dsfile').click();break;
 case 'useasset':{const src=D.assets[v];const[w,h]=await imgSize(src);const f=F();const k=Math.min(f.w*.8/w,f.h*.8/h,1.6);DSX.addLayer(DSX.newImage(v,Math.round(w*k),Math.round(h*k),{nm:'Image',fit:'fill'}));break}
 case 'stock':stock();break;
 case 'photo':{try{const r=await fetch(`https://picsum.photos/seed/tx${v}/900/1200`);const bl=await r.blob();addImage(await rd(bl),{nm:'Photo'})}catch(x){DSX.toast('Couldn’t load the photo. Check your connection.')}break}
 case 'edit':DSX.editText(V.sel[0]);break;
 case 'dup':DSX.dup();break;case 'del':DSX.del();break;case 'lockt':DSX.lock();break;case 'group':DSX.group();break;case 'ungroup':DSX.ungroup();break;case 'copy':DSX.copy();break;case 'paste':DSX.paste();break;
 case 'multi':V.multi=V.multi?0:1;DSX.ctxbar();DSX.toast(V.multi?'Multi-select on: tap layers to add':'Multi-select off');break;
 case 'flipH':DSX.flip('fx');break;case 'flipV':DSX.flip('fy');break;
 case 'front':DSX.z('front');break;case 'back':DSX.z('back');break;
 case 'z':DSX.z(k1);break;
 case 'align':DSX.align(v);break;case 'dist':DSX.distribute(k1);break;
 case 'selall':DSX.selectAll();break;
 case 'pick':{DSX.selectLayer(v);DSX.refresh();break}
 case 'lvis':{e.stopPropagation();const l=LAY(v);l.hd=l.hd?0:1;DSX.RL(l);DSX.commit();DSX.refresh();break}
 case 'llock':{e.stopPropagation();const l=LAY(v);l.lk=l.lk?0:1;DSX.commit();DSX.refresh();DSX.overlay();break}
 case 'lup':case 'ldn':{e.stopPropagation();const f=frameOf(v),i=f.layers.findIndex(l=>l.id==v),j=k0=='lup'?i+1:i-1;if(j<0||j>=f.layers.length)break;[f.layers[i],f.layers[j]]=[f.layers[j],f.layers[i]];DSX.RF(f);DSX.commit();DSX.refresh();break}
 case 'fillframe':{SEL().forEach(l=>{const f=frameOf(l.id);l.x=0;l.y=0;l.w=f.w;if(l.t!='text')l.h=f.h;DSX.RL(l)});DSX.moveOverlay();DSX.commit();DSX.refresh();break}
 case 'center':DSX.align('fch');DSX.align('fcv');break;
 case 'fitframe':{SEL().forEach(l=>{const f=frameOf(l.id);const k=Math.min(f.w/l.w,f.h/l.h);l.w=Math.round(l.w*k);l.h=Math.round(l.h*k);l.x=Math.round((f.w-l.w)/2);l.y=Math.round((f.h-l.h)/2);DSX.RL(l)});DSX.moveOverlay();DSX.commit();DSX.refresh();break}
 case 'addcol':case 'addcolfill':{const l=SEL()[0];const c=l?(l.fl&&l.t!='image'?l.fl.c:l.st.c):F().bg.c;if(c&&!D.colors.includes(c)){D.colors.unshift(c);D.colors=D.colors.slice(0,18);DSX.commit();DSX.toast('Colour saved');DSX.refresh()}break}
 case 'usecolour':{const L=SEL();if(L.length)L.forEach(l=>{if(l.t=='image')l.st.c=v;else l.fl.c=v;l.fl.t=l.fl.t;DSX.RL(l)});else{const f=F();f.bg.t=f.bg.t=='none'||f.bg.t=='image'?'solid':f.bg.t;f.bg.c=v;DSX.RF(f)}DSX.commit();DSX.refresh();break}
 case 'addpal':{JSON.parse(v).forEach(c=>{if(!D.colors.includes(c))D.colors.unshift(c)});D.colors=D.colors.slice(0,18);DSX.commit();DSX.toast('Palette added');break}
 case 'addc3':SEL().forEach(l=>{l.fl.c3=l.fl.c3||'#FFD23F';DSX.RL(l)});DSX.commit();DSX.refresh();break;
 case 'rmc3':SEL().forEach(l=>{l.fl.c3='';DSX.RL(l)});DSX.commit();DSX.refresh();break;
 case 'preset':{const p=JSON.parse(v);SEL().forEach(l=>{if(l.t=='image'){l.flt={br:100,ct:100,sa:100,bl:0,hu:0,gr:0,sp:0,inv:0,...p};DSX.RL(l)}});DSX.commit();DSX.refresh();break}
 case 'setstart':{D.start=frameOf(V.sel[0]).id;DSX.commit();DSX.toast('Flow starts at this frame');break}
 case 'fonts':DSX.openSheet('fonts');break;
 case 'fontback':DSX.openSheet('design');break;
 case 'usefont':DSX.useFont(v);DSX.fontList();break;
 case 'fmore':DSX.fontStore.n+=40;DSX.fontList();break;
 case 'fcat':DSX.fontStore.c=v;DSX.fontStore.n=40;DSX.refresh();break;
 case 'upfont':$('#dsfont').click();break;
 case 'zin':DSX.zoomBy(1.25);break;case 'zout':DSX.zoomBy(.8);break;case 'fit':DSX.fit(!F());break;
 case 'fitall':DSX.fit(1);break;case 'fitcur':DSX.fit();break;
 case 'importproj':$('#dsproj').click();break;case 'saveproj':saveProject();break;
 case 'clearall':if(confirm('Start a new blank project? Your current one will be cleared.')){D.frames=[];D.assets={};D.start=null;V.sel=[];V.cf=null;D.name='Untitled design';DSX.RA();DSX.commit();DSX.closeSheet()}break;
 case 'browse':DSX.save();go(k1=='tpl'?'tplhub':'tplhub');break;
 case 'tplnew':case 'tplapply':{const it=D.res.tpl.find(t=>t.id==v);if(it){if(!F()&&k0=='tplapply')newFrame(1080,1350);DSX.insertTpl(it,k0=='tplapply'?'apply':'new')}break}
 case 'plug':V.plug=v;DSX.openSheet('plug');break;
 case 'brushp':{Object.assign(V.brush,JSON.parse(v));V.brush.eraser=0;DSX.toast('Brush ready');break}
 case 'extract':{const l=SEL().find(x=>x.t=='image');if(!l){DSX.toast('Select an image first');break}const c=await dominant(D.assets[l.aid]);$('#dsexr').innerHTML=`<div class="dspr"><b>From your image</b>${swr(c)}<button class="dsbt" data-ds="addpal" data-a='${JSON.stringify(c)}'>Add all</button></div>`;break}
 case 'rmbg':{const l=SEL().find(x=>x.t=='image');if(!l){DSX.toast('Select an image first');break}DSX.toast('Removing background…');const u=await removeBg(l,V.tol||60);l.aid=addAsset(u);DSX.RL(l);DSX.commit();DSX.toast('Background removed');break}
 case 'upscale':case 'upscale3':{const l=SEL().find(x=>x.t=='image');if(!l){DSX.toast('Select an image first');break}DSX.toast('Upscaling…');const u=await upscale(l,k0=='upscale3'?3:2);l.aid=addAsset(u);DSX.RL(l);DSX.commit();DSX.toast('Image upscaled');break}
 case 'mock':mock(k1);break;
 case 'stick':{if(k1=='make'){const L=SEL();if(!L.length){DSX.toast('Select something first');break}L.forEach(l=>{l.st={c:'#FFFFFF',w:Math.max(8,Math.round(Math.min(l.w,l.h)/18)),d:0,o:1};l.sh={on:1,x:0,y:8,b:20,c:'#000000',o:.3};DSX.RL(l)});DSX.commit();DSX.refresh();break}
  const[sh,c]=v.split(':');const f=F(),s=Math.round(Math.min(f.w,f.h)*.3);DSX.addLayer(DSX.newLayer(sh,{nm:'Sticker',w:s,h:s,fl:{t:'solid',c,c2:c,c3:'',a:0,o:1},st:{c:'#FFFFFF',w:Math.max(8,Math.round(s/18)),d:0,o:1},sh:{on:1,x:0,y:8,b:20,c:'#000000',o:.3}}));break}
 case 'aigo':{V.aiq=$('#dsaiq').value;const w=(V.aiq||'your idea').trim();V.aiout=[...SUG.headline.slice().sort(()=>Math.random()-.5).slice(0,4),w.charAt(0).toUpperCase()+w.slice(1)+' — this weekend',...SUG.tag.slice().sort(()=>Math.random()-.5).slice(0,2)];DSX.refresh();break}
 case 'aiuse':{const f=F();if(!f)break;await DSX.loadFont('DM Sans',700);DSX.addLayer(DSX.newText({fl:{t:'solid',c:DSX.ink(f),c2:'#FF704D',c3:'',a:45,o:1},tx:v,fs:Math.round(f.w/12),fw:700,w:Math.round(f.w*.8)}));break}
 case 'notionadd':{const f=F();if(!f)break;const lines=($('#dsnote').value||'').split('\n').map(s=>s.trim()).filter(Boolean);let y=Math.round(f.h*.12);lines.slice(0,12).forEach((t,i)=>{const l=DSX.newText({tx:t.replace(/^#+\s*/,''),x:Math.round(f.w*.1),y,w:Math.round(f.w*.8),fs:i==0?Math.round(f.w/12):Math.round(f.w/28),fw:i==0?800:400,nm:'Notion text'});f.layers.push(l);y+=Math.round(l.fs*1.8)});DSX.RF(f);DSX.commit();DSX.toast('Text added');break}
 case 'copysvg':{const f=F();try{await navigator.clipboard.writeText(svgOf(f));DSX.toast('SVG copied')}catch(x){DSX.toast('Copy isn’t supported here')}break}
 case 'exportsvg':{const f=F();dl('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgOf(f)),slug(D.name)+'.svg');break}
 case 'send':DSX.toast('Sent “'+(F()?F().nm:'frame')+'” to '+k1+' (demo)');break;
 case 'doexport':doExport();break;case 'copyimg':doExport('copy');break;case 'shareimg':doExport('share');break;
 }});
const TPRE_=[['Heading',{fs:96,fw:800,ff:'Bricolage Grotesque'}],['Subheading',{fs:48,fw:600,ff:'DM Sans'}],['Body text',{fs:28,fw:400,ff:'DM Sans'}],['Caption',{fs:18,fw:500,ff:'DM Sans',ls:.08,cs:'upper'}],['Display',{fs:140,fw:400,ff:'Bebas Neue'}],['Script',{fs:96,fw:400,ff:'Pacifico'}],['Elegant',{fs:80,fw:500,ff:'Playfair Display',it:1}],['Mono',{fs:32,fw:500,ff:'JetBrains Mono'}]];
const stock0=()=>{};
/* ---- icon search inside plugin ---- */
DSX.AFTER.plug=()=>{};
/* ---- app integration ---- */
R.dstudio=()=>DSX.screen();
NOTAB.push('dstudio');
let inited=0;
async function initDS(){if(!inited){inited=1;DSX.load()}DSX.bindView();DSX.RA();DSX.applyView();DSX.empty();DSX.afterInit&&DSX.afterInit();
 if(S.tpl!=null||S.rmx){const a=S.tpl,b=S.rmx;S.tpl=null;S.rmx=null;await DSX.remixStart(a!=null?{tpl:a}:b)}
 if(S.cvmode){S.cvmode=0;if(S.bg&&F()){F().bg.c=S.bg;DSX.RF(F())}S.bg=null}
 if(D.frames.length)DSX.fit(D.frames.length>1);else{V.z=.4}
 if(!V.hist.length)V.hist.push(snapNow());DSX.updUndo();DSX.ctxbar();
 if(V.openRes){const r=V.openRes;V.openRes=0;DSX.openSheet('res')}}
const snapNow=()=>JSON.stringify({frames:D.frames,start:D.start,colors:D.colors,tstyles:D.tstyles,name:D.name,fonts:D.fonts});
DSX.use=it=>{DSX.addResource(it);V.openRes=1;go('dstudio')};
window.DSX_use=DSX.use;
const SXN=['studio','slook','simg','sbrief','sstyle','sskip','sresults','smore','sdetail','sedit','sexport','sdone'];
const _go2=window.go;
window.go=function(n,re){let t=n;if(n=='studio'&&!window.__ff&&!SXN.includes(S.name))t='dstudio';window.__ff=0;const r=_go2.call(this,t,re);if(t=='dstudio')setTimeout(initDS,40);return r};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-ff]'))window.__ff=1},true);
})();

/* ===== v27 layer A — colour wheel, gradient editor, parent canvas, tool rail, placement, frames, text, export ===== */
(function(){
const {D,V,uid,esc,clamp,rnd,F,frameOf,LAY,SEL,$,$$}=DSX;
const {rng,num,col,chips,tog,sel,sw,grp,btn}=DSX.ui,ico=DSX.ico,SHEETS=DSX.SHEETS,AFTER=DSX.AFTER,DP=DSX.DP,IC=DSX.IC;
const X4=DSX.X4={};
Object.assign(IC,{hand:IC.hand,marq:'M4 4h4M10 4h4M16 4h4M4 20h4M10 20h4M16 20h4M4 10v4M20 10v4',cmt:'M4 5h16v11H9l-5 4z',eyed:'M14 4l6 6-3 3-6-6zM11 7l-7 7v4h4l7-7M9 16l-2 2',cwheel:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 3v9l6 6',place:'M4 4h16v16H4zM9 4v16M15 4v16M4 9h16M4 15h16',hp:'M12 21s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z',health:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5L16 9',plix:'M5 4l4 3h6l4-3v9a7 7 0 01-14 0z',store:'M4 9l1.5-5h13L20 9M4 9h16v2a2.5 2.5 0 01-5 0 2.5 2.5 0 01-5 0 2.5 2.5 0 01-5 0zM5 13v7h14v-7',lt:'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M12 8a4 4 0 100 8 4 4 0 000-8z',blur:'M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z',eras:'M4 16l9-10 7 6-6 7H8zM8 20h12',ptr:'M5 3l14 7-6 2-2 6z',wand:'M5 19L17 7M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM18 12l.6 1.2 1.2.6-1.2.6L18 15.6l-.6-1.2-1.2-.6 1.2-.6z',star:'M12 3l2.6 6 6.4.6-4.8 4.3 1.4 6.3L12 17l-5.6 3.2 1.4-6.3L3 9.6 9.4 9z',send:'M4 12l16-8-6 16-3-7z',target:'M12 3v4M12 17v4M3 12h4M17 12h4M12 9a3 3 0 100 6 3 3 0 000-6z',globe:'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',search:'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5',pkg:'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',slash:'M5 19L19 5'});
/* ---------- colour maths ---------- */
const h2r=h=>{h=(h||'#000000').replace('#','');if(h.length==3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h.slice(0,6),16)||0;return[n>>16&255,n>>8&255,n&255]};
const r2h=(r,g,b)=>'#'+[r,g,b].map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('').toUpperCase();
const rgb2hsv=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){if(mx==r)h=((g-b)/d)%6;else if(mx==g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,mx?d/mx:0,mx]};
const hsv2rgb=(h,s,v)=>{const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;let r=0,g=0,b=0;if(h<60)[r,g,b]=[c,x,0];else if(h<120)[r,g,b]=[x,c,0];else if(h<180)[r,g,b]=[0,c,x];else if(h<240)[r,g,b]=[0,x,c];else if(h<300)[r,g,b]=[x,0,c];else[r,g,b]=[c,0,x];return[(r+m)*255,(g+m)*255,(b+m)*255]};
const hsv2hex=(h,s,v)=>r2h(...hsv2rgb(h,s,v));
const lumOf=hex=>{const[r,g,b]=h2r(hex).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{const l1=lumOf(a),l2=lumOf(b);return(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)};
DSX.col={h2r,r2h,hsv2hex,rgb2hsv,lumOf,contrast};
const mix=(a,b,t)=>{const A=h2r(a),B=h2r(b);return r2h(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t)};
/* ---------- preset palettes ---------- */
const PALS=[['Neutral',['#FFFFFF','#F5F3EE','#E9E6DF','#CFCBC2','#9A968E','#5B5852','#2A2926','#0A0A0A']],['Pastel',['#FFE3EC','#FFE9D6','#FFF6C9','#E3F8D2','#D2F3EF','#D6E6FF','#E4DAFF','#F6D8F3']],['Vivid',['#FF3B30','#FF704D','#FFB020','#D7F36A','#34C759','#00BFD6','#4C6FFF','#9464F5']],['Earth',['#F1E8D8','#D9C4A0','#B89368','#8A6A4A','#6B7A4F','#43523A','#A5543A','#5A2F27']],['Neon',['#FF2E93','#FF6A00','#FFEE00','#39FF14','#00F0FF','#2D6BFF','#B026FF','#FF00E5']],['Night',['#0A0A0A','#141416','#1E1B2E','#16253B','#10302A','#2B1326','#3A2A12','#262626']],['Sunset',['#FFD1A9','#FFA17A','#FF704D','#E8466B','#B13A7F','#6B2D86','#3C2A75','#1E1F4B']],['Ocean',['#E6F7FF','#B9E6F5','#7CCBFF','#3AA0E8','#1F6FBF','#124A8C','#0B2E5C','#071A38']]];
const GRADS=[['Sunset pop',['#FF704D','#FFB9D0'],35],['Lime night',['#D7F36A','#16C79A'],140],['Purple haze',['#9464F5','#FFB9D0'],135],['Ocean',['#7CCBFF','#2D6BFF'],160],['Aurora',['#16C79A','#7CCBFF','#9464F5'],120],['Peach',['#FFE3C8','#FFA17A'],150],['Candy',['#FF2E93','#FFEE00'],45],['Midnight',['#0A0A0A','#3C2A75'],160],['Mint',['#E3F8D2','#7CE0C3'],135],['Fire',['#FFEE00','#FF704D','#E8466B'],180],['Dusk',['#3C2A75','#B13A7F','#FFA17A'],160],['Sky',['#FFFFFF','#B9D9FF'],180],['Gold',['#FFE177','#E0A100'],135],['Berry',['#E8466B','#6B2D86'],145],['Forest',['#43523A','#0A0A0A'],170],['Cotton',['#FFE3EC','#D6E6FF'],130],['Neon grid',['#00F0FF','#B026FF','#FF2E93'],90],['Paper',['#FFFFFF','#E9E6DF'],180]];
DSX.PALS=PALS;DSX.GRADS=GRADS;
const palsHTML=(attrs,open)=>PALS.map((p,i)=>`<details class="dsdet" ${open&&i<2?'open':''}><summary>${p[0]}</summary><div class="dssw">${p[1].map(c=>`<button ${attrs} data-v="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div></details>`).join('');
X4.palsHTML=palsHTML;
/* ---------- colour sheet ---------- */
const getVal=()=>{const cp=V.cp;if(!cp)return'#000000';if(cp.stop)return cp.stop.c;return cp.hex};
function openPicker(k,o,hex,stop,back){const[h,s,v]=rgb2hsv(...h2r(hex));V.cp={k,o,hex:/^#[0-9a-f]{6}$/i.test(hex)?hex.toUpperCase():'#000000',h,s,v,stop:stop||null,back:back||V.sheet||'design'};DSX.openSheet('color')}
X4.openPicker=openPicker;
SHEETS.color=()=>{const cp=V.cp||{hex:'#000000',v:1};return `<div class="dsbr"><button class="dsbt" data-x="cpback">${ico('back',16)}Done</button><button class="dsbt" data-x="eyedrop">${ico('eyed',16)}Pick from canvas</button></div>
<div class="dscw"><canvas id="dscw" width="260" height="260"></canvas><i id="dscwk"></i></div>
<label class="dsr dscv"><span>Brightness</span><input type="range" id="dscv" min="0" max="100" step="1" value="${Math.round((cp.v==null?1:cp.v)*100)}"><output id="dscvo">${Math.round((cp.v==null?1:cp.v)*100)}</output></label>
<div class="dshex"><i id="dscp" style="background:${cp.hex}"></i><input id="dscx" value="${cp.hex}" maxlength="7" spellcheck="false" aria-label="Hex colour"><button class="dsbt" data-x="cpsave">${ico('plus',14)}Save</button></div>
${grp('Document colours',`<div class="dssw">${D.colors.map(c=>`<button data-x="cpset" data-v="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`)}${grp('Presets',palsHTML('data-x="cpset"',1))}`};
function cpApply(hex,live){const cp=V.cp;if(!cp)return;cp.hex=hex.toUpperCase();const i=$('#dscp'),x=$('#dscx');if(i)i.style.background=cp.hex;if(x&&document.activeElement!==x)x.value=cp.hex;
 if(cp.stop){cp.stop.c=cp.hex;gApply()}else if(cp.k)DSX.setProp(cp.k,cp.hex,cp.o);else if(cp.cb)cp.cb(cp.hex);
 if(!live)DSX.commit()}
function drawWheel(){const c=$('#dscw');if(!c)return;const ctx=c.getContext('2d'),N=c.width,R=N/2-2,im=ctx.createImageData(N,N),v=V.cp.v==null?1:V.cp.v;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=x-N/2,dy=y-N/2,d=Math.hypot(dx,dy),i=(y*N+x)*4;if(d>R+1){im.data[i+3]=0;continue}let h=Math.atan2(dy,dx)*180/Math.PI+90;if(h<0)h+=360;const[r,g,b]=hsv2rgb(h,Math.min(1,d/R),v);im.data[i]=r;im.data[i+1]=g;im.data[i+2]=b;im.data[i+3]=d>R?Math.max(0,255*(R+1-d)):255}
 ctx.putImageData(im,0,0);knob()}
function knob(){const k=$('#dscwk'),c=$('#dscw');if(!k||!c)return;const cp=V.cp,R=c.clientWidth/2-1,a=(cp.h-90)*Math.PI/180;k.style.left=(c.clientWidth/2+Math.cos(a)*cp.s*R)+'px';k.style.top=(c.clientHeight/2+Math.sin(a)*cp.s*R)+'px';k.style.background=cp.hex}
AFTER.color=()=>{const cp=V.cp;if(!cp)return;drawWheel();const c=$('#dscw');let on=0;
 const pick=e=>{const r=c.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,R=r.width/2;let h=Math.atan2(dy,dx)*180/Math.PI+90;if(h<0)h+=360;cp.h=h;cp.s=Math.min(1,Math.hypot(dx,dy)/R);cpApply(hsv2hex(cp.h,cp.s,cp.v),1);knob()};
 c.onpointerdown=e=>{on=1;c.setPointerCapture(e.pointerId);pick(e);e.preventDefault()};c.onpointermove=e=>{if(on)pick(e)};c.onpointerup=c.onpointercancel=()=>{if(on){on=0;DSX.commit()}};
 const s=$('#dscv');s.oninput=()=>{cp.v=s.value/100;$('#dscvo').textContent=s.value;drawWheel();cpApply(hsv2hex(cp.h,cp.s,cp.v),1)};s.onchange=()=>DSX.commit();
 const x=$('#dscx');x.oninput=()=>{let t=x.value.trim();if(t[0]!='#')t='#'+t;if(/^#[0-9a-f]{6}$/i.test(t)){const[h,sa,v]=rgb2hsv(...h2r(t));cp.h=h;cp.s=sa;cp.v=v;$('#dscv').value=Math.round(v*100);$('#dscvo').textContent=Math.round(v*100);drawWheel();cpApply(t,1)}};x.onchange=()=>DSX.commit()};
/* ---------- gradient editor ---------- */
const gT=()=>{const g=V.gp;return g.k=='bg'?[F()].filter(Boolean):SEL()};
const gF=t=>V.gp.k=='bg'?t.bg:t.fl;
function ensureStops(fl){if(!fl.stops||fl.stops.length<2)fl.stops=DSX.stopsOf(fl).map(s=>({p:rnd(s.p,3),c:s.c}));return fl.stops}
function gApply(commit){const g=V.gp;if(!g)return;const T=gT();const src=gF(T[0]);const st=src.stops;T.forEach((t,i)=>{const f=gF(t);if(i){f.stops=JSON.parse(JSON.stringify(st));f.t=src.t;f.a=src.a}f.c=st.slice().sort((a,b)=>a.p-b.p)[0].c;f.c2=st.slice().sort((a,b)=>a.p-b.p).slice(-1)[0].c;f.c3='';if(g.k=='bg')DSX.RF(t);else DSX.RL(t)});if(g.k!='bg')DSX.moveOverlay();paintBar();if(commit)DSX.commit()}
function openGrad(k,o){const T=k=='bg'?[F()].filter(Boolean):SEL();if(!T.length)return;V.gp={k,o,back:V.sheet||'design'};const f=k=='bg'?T[0].bg:T[0].fl;if(f.t=='solid'||f.t=='image'||f.t=='none')f.t='linear';ensureStops(f);V.gp.s=f.stops[0];gApply(1);DSX.openSheet('grad')}
X4.openGrad=openGrad;
const pctCSS=fl=>DSX.fillCSS({t:'linear',a:90,o:1,stops:fl.stops,c:fl.c,c2:fl.c2});
SHEETS.grad=()=>{const g=V.gp;if(!g)return'';const T=gT();if(!T.length)return'<p class="dshint">Select something first.</p>';const f=gF(T[0]);const st=ensureStops(f);if(!st.includes(g.s))g.s=st[0];const ks=g.k+'.',o=g.o||'';
 return `<div class="dsbr"><button class="dsbt" data-x="gback">${ico('back',16)}Done</button><button class="dsbt" data-x="grev">${ico('flipH',16)}Reverse</button><button class="dsbt" data-x="gdist">${ico('dH',16)}Even</button></div>
<div class="dsgw"><div class="dsgbar" id="dsgbar">${st.map((s,i)=>`<i class="dsgs ${s==g.s?'on':''}" data-i="${i}" style="left:${s.p*100}%;background:${s.c}"></i>`).join('')}</div><p class="dshint">Drag stops to move them. Tap the bar to add one.</p></div>
${chips(ks+'t',[['linear','Linear'],['radial','Radial'],['conic','Angular']],f.t,o)}${f.t!='radial'?rng('Angle',ks+'a',0,360,1,f.a,'°',o):''}
<div class="dsgsel"><button class="dsc" data-x="gstopcol"><span>Stop colour</span><i style="background:${g.s.c}"></i><em>${g.s.c.toUpperCase()}</em></button>
<label class="dsr"><span>Position</span><input type="range" id="dsgpos" min="0" max="100" step="1" value="${Math.round(g.s.p*100)}"><output>${Math.round(g.s.p*100)}%</output></label><div class="dsbr">${btn('gadd','Add stop','plus')}${st.length>2?`<button class="dsbt" data-x="gdel">${ico('trash',16)}Remove stop</button>`:''}</div></div>
${rng('Opacity',ks+'o',0,1,.01,f.o,'',o)}
${grp('Presets',`<div class="dsgp">${GRADS.map((a,i)=>`<button data-x="gpre" data-i="${i}" style="background:linear-gradient(${a[2]}deg,${a[1].join(',')})" aria-label="${a[0]}"></button>`).join('')}</div>`)}`};
function paintBar(){const T=gT();if(!T.length)return;const f=gF(T[0]);const b=$('#dsgbar');if(b)b.style.background=pctCSS(f)}
AFTER.grad=()=>{const bar=$('#dsgbar');if(!bar)return;paintBar();const g=V.gp;let drag=null;const T0=()=>gF(gT()[0]);
 bar.onpointerdown=e=>{const h=e.target.closest('.dsgs');const r=bar.getBoundingClientRect(),p=clamp((e.clientX-r.left)/r.width,0,1);const f=T0();const st=f.stops;
  if(h){g.s=st[+h.dataset.i];drag=g.s;$$('.dsgs',bar).forEach(x=>x.classList.toggle('on',x==h));bar.setPointerCapture(e.pointerId);syncSel()}
  else{const sorted=st.slice().sort((a,b)=>a.p-b.p);let a=sorted[0],b=sorted[sorted.length-1];for(let i=0;i<sorted.length-1;i++)if(p>=sorted[i].p&&p<=sorted[i+1].p){a=sorted[i];b=sorted[i+1]}const t=b.p==a.p?0:(p-a.p)/(b.p-a.p);const ns={p:rnd(p,3),c:mix(a.c,b.c,clamp(t,0,1))};st.push(ns);g.s=ns;gApply(1);DSX.refresh();DSX.commit()}
  e.preventDefault()};
 bar.onpointermove=e=>{if(!drag)return;const r=bar.getBoundingClientRect();drag.p=rnd(clamp((e.clientX-r.left)/r.width,0,1),3);const i=T0().stops.indexOf(drag);const el=$(`.dsgs[data-i="${i}"]`,bar);if(el)el.style.left=drag.p*100+'%';gApply();syncSel()};
 bar.onpointerup=bar.onpointercancel=()=>{if(drag){drag=null;gApply(1)}};
 const pos=$('#dsgpos');if(pos)pos.oninput=()=>{g.s.p=pos.value/100;const i=T0().stops.indexOf(g.s);const el=$(`.dsgs[data-i="${i}"]`,bar);if(el)el.style.left=pos.value+'%';pos.nextElementSibling.textContent=pos.value+'%';gApply()};if(pos)pos.onchange=()=>gApply(1)};
function syncSel(){const g=V.gp;const p=$('#dsgpos');if(p){p.value=Math.round(g.s.p*100);p.nextElementSibling.textContent=Math.round(g.s.p*100)+'%'}const b=$('.dsgsel .dsc');if(b){b.querySelector('i').style.background=g.s.c;b.querySelector('em').textContent=g.s.c.toUpperCase()}}
/* ---------- fill editor (replaces ui2 chips-only editor) ---------- */
DSX.fillEd2=function(path,fl,o='',label='Fill'){const isG=fl.t!='solid';const kk=path=='bg'?'bg':'fl';
 return grp(label,chips(path+'.t',[['solid','Solid'],['linear','Linear'],['radial','Radial'],['conic','Angular']],fl.t,o)+(isG?`<button class="dsgb" data-x="grad" data-k="${kk}" data-o="${o}" style="background:${pctCSS(Object.assign({},fl,{stops:fl.stops}))}"><span>Edit gradient</span>${ico('chev',16)}</button><div class="dsgp sm">${GRADS.slice(0,10).map((a,i)=>`<button data-x="gpre" data-i="${i}" data-k="${kk}" style="background:linear-gradient(${a[2]}deg,${a[1].join(',')})" aria-label="${a[0]}"></button>`).join('')}</div>`:col('Colour',path+'.c',fl.c,o)+sw(D.colors,path+'.c',o))+rng('Opacity',path+'.o',0,1,.01,fl.o,'',o)+(isG?'':`<details class="dsdet"><summary>Preset colours</summary>${palsHTML('data-t="swatch" data-k="'+path+'.c" data-o="'+o+'"',0)}</details>`))};
/* ---------- parent canvas ---------- */
const CBG=[['#ECECF1','Light'],['#FFFFFF','White'],['#D9D6CF','Paper'],['#1B1B1F','Dark'],['#141416','Ink'],['#0E2A47','Blueprint'],['#2B1E3F','Plum'],['#E6F2E6','Mint']];
X4.CBG=CBG;
X4.applyCanvas=(o)=>{const v=$('#dsview'),w=$('#dsworld');if(!v||!w)return;let b=$('#dscbg');if(!b){b=document.createElement('div');b.id='dscbg';w.insertBefore(b,w.firstChild)}
 const c=D.canvas.bg,dark=lumOf(c)<.35,ln=dark?'rgba(255,255,255,.11)':'rgba(0,0,0,.12)',pat=D.canvas.pat;
 b.style.backgroundColor='transparent';b.style.setProperty('--pl',ln);b.style.backgroundImage=pat=='dots'?'radial-gradient(var(--pl) 1.6px,transparent 2px)':pat=='grid'?'linear-gradient(var(--pl) 1px,transparent 1px),linear-gradient(90deg,var(--pl) 1px,transparent 1px)':'none';b.style.backgroundSize=pat=='dots'?'24px 24px':'48px 48px';
 v.style.backgroundImage='none';$('#ds').classList.toggle('lightcv',!dark);X4.paintCanvas(v,c,o);DSX.cvSync&&DSX.cvSync()};
document.addEventListener('pointerdown',e=>{X4.__lp={x:e.clientX,y:e.clientY,t:performance.now()}},true);
X4.paintCanvas=(v,c,o)=>{o=o||{};const now=performance.now(),run=X4._sp;let base=v.__pc;
 if(run){cancelAnimationFrame(run.raf);run.cv.remove();X4._sp=null;v.style.backgroundColor=run.to;base=run.to}
 const quick=now-(v.__pt||0)<260;v.__pt=now;v.__pc=c;const r=v.getBoundingClientRect();
 if(!base||o.animate===false||quick||String(base).toLowerCase()==String(c).toLowerCase()||r.width<40||r.height<40||matchMedia('(prefers-reduced-motion:reduce)').matches){v.style.backgroundColor=c;return}
 let ox=r.width/2,oy=r.height/2;const lp=X4.__lp;
 if(o.x!=null){ox=o.x-r.left;oy=o.y-r.top}else if(lp&&now-lp.t<2500){ox=lp.x-r.left;oy=lp.y-r.top}
 ox=clamp(ox,0,r.width);oy=clamp(oy,0,r.height);
 const dpr=Math.min(window.devicePixelRatio||1,1.5),W=r.width,H=r.height;
 const cv=document.createElement('canvas');cv.id='dsspread';cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);v.insertBefore(cv,v.firstChild);
 const x=cv.getContext('2d');x.scale(dpr,dpr);
 const far=Math.max(Math.hypot(ox,oy),Math.hypot(W-ox,oy),Math.hypot(ox,H-oy),Math.hypot(W-ox,H-oy)),R0=far*1.2;
 const hx=s=>{s=s.replace('#','');if(s.length==3)s=s.split('').map(q=>q+q).join('');const n=parseInt(s.slice(0,6),16);return[n>>16&255,n>>8&255,n&255]};
 const mixc=(a,b2,t)=>{const A=hx(a),B=hx(b2);return'rgb('+A.map((q,i)=>Math.round(q+(B[i]-q)*t)).join(',')+')'};
 const tint=lumOf(c)<.35?mixc(c,'#ffffff',.2):mixc(c,'#000000',.07);
 const DUR=560,N=96,ph=[Math.random()*6.283,Math.random()*6.283,Math.random()*6.283],t0=performance.now();
 const ease=p=>1-Math.pow(1-p,3.4);
 const wob=(a,p,k)=>1+.11*Math.pow(1-p,1.4)*(Math.sin(a*3+ph[0]*k+p*5)*.55+Math.sin(a*5+ph[1]*k-p*6)*.3+Math.sin(a*8+ph[2]*k+p*8)*.15);
 const blob=(Rr,p,col,k)=>{x.beginPath();for(let i=0;i<=N;i++){const a=i/N*6.2832,rr=Rr*wob(a,p,k);const px=ox+Math.cos(a)*rr,py=oy+Math.sin(a)*rr;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.fillStyle=col;x.fill()};
 const st={cv,to:c,raf:0};X4._sp=st;
 const fin=()=>{v.style.backgroundColor=c;X4._sp=null;requestAnimationFrame(()=>cv.remove())};
 const tick=n2=>{const p=Math.min(1,(n2-t0)/DUR),pm=Math.min(1,Math.max(0,(p-.07)/.93));x.clearRect(0,0,W,H);blob(R0*ease(p),p,tint,1);blob(R0*ease(pm),pm,c,1.7);if(p<1)st.raf=requestAnimationFrame(tick);else fin()};
 st.raf=requestAnimationFrame(tick)};
const oMore=SHEETS.more;
SHEETS.more=()=>grp('Parent canvas',`<p class="dshint">The canvas holds all your frames, like a desk. Frames are the artboards you export.</p><div class="dssw big">${CBG.map(a=>`<button data-x="cbg" data-v="${a[0]}" class="${D.canvas.bg.toLowerCase()==a[0].toLowerCase()?'on':''}" style="background:${a[0]}" aria-label="${a[1]}"></button>`).join('')}</div>${col('Custom','canvas.bg',D.canvas.bg,'v')}${chips('canvas.pat',[['dots','Dots'],['grid','Grid'],['none','Plain']],D.canvas.pat,'v')}`)+oMore();
const oSet=DSX.setProp;DSX.setProp=(k,v,o)=>{if(o=='v'&&k=='canvas.bg'){D.canvas.bg=v;X4.applyCanvas();return}if(o=='v'&&k=='canvas.pat'){D.canvas.pat=v;X4.applyCanvas();return}return oSet(k,v,o)};
/* setProp inside ui3 is closure-bound, so route canvas keys through the 'v' branch there */
/* ---------- tool rail ---------- */
const TOOLS=[['select','ptr','Move (V)'],['hand','hand','Hand (H)'],['marquee','marq','Marquee select (M)'],['comment','cmt','Comment (C)'],['eyedrop','eyed','Colour picker (I)'],['fill','M19 11l-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11zM5 11h12M21 15s2 2.2 2 3.5a2 2 0 0 1-4 0C19 17.2 21 15 21 15z','Fill (G)']];
X4.rail=()=>{const v=$('#dsview');if(!v||$('#dsrail'))return;const r=document.createElement('div');r.id='dsrail';r.className='dsrail dsctrl';r.innerHTML=TOOLS.map(t=>`<button data-x="tool" data-a="${t[0]}" aria-label="${t[2]}" title="${t[2]}">${ico(t[1],19)}</button>`).join('');v.appendChild(r);X4.railOn()};
X4.railOn=()=>{$$('#dsrail button').forEach(b=>b.classList.toggle('on',b.dataset.a==(['select','hand','marquee','comment','eyedrop','fill'].includes(V.tool)?V.tool:'select')))};
const oST=DSX.setTool;DSX.setTool=t=>{oST(t);X4.railOn();if(t!='eyedrop'&&t!='comment'&&t!='hand'&&t!='marquee'){}};
/* ---------- placement pad (Pixel Lab style) ---------- */
V.pm=V.pm==null?0:V.pm;
function bbox(L){return{x0:Math.min(...L.map(l=>l.x)),y0:Math.min(...L.map(l=>l.y)),x1:Math.max(...L.map(l=>l.x+l.w)),y1:Math.max(...L.map(l=>l.y+l.h))}}
function moveBy(L,dx,dy){L.forEach(l=>{l.x=rnd(l.x+dx,1);l.y=rnd(l.y+dy,1);DSX.RL(l)});DSX.moveOverlay()}
X4.place=(a)=>{const L=SEL().filter(l=>!l.lk);if(!L.length){DSX.toast('Select something first');return}const f=frameOf(L[0].id),m=V.pm,b=bbox(L),w=b.x1-b.x0,h=b.y1-b.y0;
 const ax={l:m-b.x0,c:(f.w-w)/2-b.x0,r:f.w-m-w-b.x0},ay={t:m-b.y0,m:(f.h-h)/2-b.y0,b:f.h-m-h-b.y0};
 if(a.length==2&&'lcr'.includes(a[0])&&'tmb'.includes(a[1])){moveBy(L,ax[a[0]],ay[a[1]])}
 else if(a=='fw'){L.forEach(l=>{l.x=m;l.w=Math.max(8,f.w-2*m);DSX.RL(l)});DSX.moveOverlay()}
 else if(a=='fh'){L.forEach(l=>{l.y=m;if(l.t!='text')l.h=Math.max(8,f.h-2*m);DSX.RL(l)});DSX.moveOverlay()}
 else if(a=='ff'){L.forEach(l=>{l.x=m;l.y=m;l.w=f.w-2*m;if(l.t!='text')l.h=f.h-2*m;DSX.RL(l)});DSX.moveOverlay()}
 else if(a=='dh'||a=='dv'){if(L.length<3){DSX.toast('Select 3 or more to distribute');return}DSX.distribute&&DSX.distribute(a=='dh'?'h':'v')}
 else if(a=='justify'){if(L.length>1){const s=L.slice().sort((p,q)=>p.x-q.x);const tot=s.reduce((q,l)=>q+l.w,0),gap=(f.w-2*m-tot)/(s.length-1);let x=m;s.forEach(l=>{l.x=rnd(x,1);x+=l.w+gap;DSX.RL(l)});DSX.moveOverlay()}else{const l=L[0];l.x=m;l.w=f.w-2*m;DSX.RL(l);DSX.moveOverlay()}}
 else if(a=='stack'){const s=L.slice().sort((p,q)=>p.y-q.y);let y=s[0].y;const gap=16;s.forEach(l=>{l.y=rnd(y,1);y+=l.h+gap;DSX.RL(l)});DSX.moveOverlay()}
 else if(a=='ctr'){moveBy(L,ax.c,ay.m)}
 else if(a[0]=='n'){const st=V.pn||10,d={nl:[-st,0],nr:[st,0],nu:[0,-st],nd:[0,st]}[a];moveBy(L,d[0],d[1])}
 DSX.commit()};
const padHTML=()=>{const cells=['lt','ct','rt','lm','cm','rm','lb','cb','rb'];const nm={lt:'Top left',ct:'Top centre',rt:'Top right',lm:'Middle left',cm:'Centre',rm:'Middle right',lb:'Bottom left',cb:'Bottom centre',rb:'Bottom right'};
 return `<div class="dsplace"><div class="dspad">${cells.map(c=>`<button data-x="place" data-a="${c.replace('m','m').replace('c','c')}" aria-label="${nm[c]}"><i></i></button>`).join('')}</div>
 <div class="dspr"><button data-x="place" data-a="fw">Fill width</button><button data-x="place" data-a="fh">Fill height</button><button data-x="place" data-a="ff">Fill frame</button><button data-x="place" data-a="justify">Justify</button><button data-x="place" data-a="stack">Stack</button><button data-x="place" data-a="dh">Space H</button><button data-x="place" data-a="dv">Space V</button></div>
 <div class="dsdp"><button data-x="place" data-a="nu" aria-label="Nudge up">${ico('up',18)}</button><button data-x="place" data-a="nl" aria-label="Nudge left" style="grid-area:l">${ico('back',18)}</button><button data-x="place" data-a="nr" aria-label="Nudge right" style="grid-area:r"><span style="display:inline-flex;transform:rotate(180deg)">${ico('back',18)}</span></button><button data-x="place" data-a="nd" aria-label="Nudge down" style="grid-area:d">${ico('down',18)}</button></div></div>
 <div class="dsrow2"><div><small>Margin</small>${chips('pm',[[0,'0'],[16,'16'],[32,'32'],[64,'64']],V.pm,'v')}</div><div><small>Nudge</small>${chips('pn',[[1,'1'],[10,'10'],[50,'50']],V.pn||10,'v')}</div></div>`};
SHEETS.place=()=>`<p class="dshint">Tap a spot to place the selection in the frame. Works with several layers too.</p>${padHTML()}`;
const oLay=DP.Layout;DP.Layout=(l,L)=>oLay(l,L)+grp('Place',padHTML());
/* ctx bar: add Place button */
const oCtx=DSX.ctxbar;DSX.ctxbar=()=>{oCtx();const el=$('#dsctx');if(!el||!el.classList.contains('on'))return;el.insertAdjacentHTML('beforeend',`<button data-x="sheet" data-a="export" aria-label="Export selection"><svg class="i" viewBox="0 0 24 24" style="width:18px;height:18px"><path d="M12 3v12M7 10l5 5 5-5M5 21h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Export</span></button>`);el.insertAdjacentHTML('afterbegin',`<button data-x="sheet" data-a="place" aria-label="Place"><svg class="i" viewBox="0 0 24 24" style="width:18px;height:18px"><path d="${IC.place}"/></svg><span>Place</span></button>`)};
/* ---------- frames: broad categories, presets, backgrounds ---------- */
const FP=[
['Phone',[['iPhone 16 Pro Max',440,956],['iPhone 16 Pro',402,874],['iPhone 16',393,852],['iPhone SE',375,667],['Pixel 9',412,923],['Galaxy S24',360,780],['Android compact',360,640],['Foldable open',673,841],['Phone landscape',852,393]]],
['Tablet',[['iPad mini',744,1133],['iPad 10.9"',820,1180],['iPad Pro 11"',834,1194],['iPad Pro 13"',1032,1376],['Galaxy Tab',800,1280],['Surface Pro',912,1368],['Tablet landscape',1194,834]]],
['Desktop & Web',[['MacBook Air',1280,832],['MacBook Pro 14"',1512,982],['MacBook Pro 16"',1728,1117],['Desktop',1440,1024],['Full HD',1920,1080],['4K',3840,2160],['Wireframe',1024,768],['Landing page',1440,3000],['Ultrawide',2560,1080],['Browser window',1200,800]]],
['Watch & TV',[['Apple Watch Ultra',205,251],['Apple Watch 45mm',198,242],['Wear OS',454,454],['TV 1080p',1920,1080],['TV 4K',3840,2160],['Kiosk portrait',1080,1920],['Car display',1280,720]]],
['Social',[['Instagram post',1080,1080],['Instagram portrait',1080,1350],['Story / Reel',1080,1920],['Facebook post',1200,630],['Facebook cover',820,312],['X post',1600,900],['X header',1500,500],['YouTube thumbnail',1280,720],['YouTube banner',2560,1440],['LinkedIn post',1200,627],['LinkedIn banner',1584,396],['Pinterest pin',1000,1500],['TikTok cover',1080,1920],['Twitch banner',1200,480],['WhatsApp status',1080,1920],['Threads post',1080,1350]]],
['Video',[['Video 16:9',1920,1080],['Vertical 9:16',1080,1920],['Square 1:1',1080,1080],['Cinema 2.39:1',1920,804],['4K video',3840,2160],['Podcast cover',3000,3000],['Lower third',1920,300]]],
['Print',[['A0',2384,3370],['A1',1684,2384],['A2',1191,1684],['A3',842,1191],['A4',595,842],['A5 flyer',420,595],['A6',298,420],['US Letter',612,792],['Legal',612,1008],['Tabloid',792,1224],['Poster 18×24',1296,1728],['Poster 24×36',1728,2592],['DL flyer',280,595]]],
['Cards & Stationery',[['Business card',336,192],['Business card (US)',252,144],['Postcard 4×6',432,288],['Invitation 5×7',360,504],['Greeting card',360,504],['Thank-you card',252,360],['Letterhead',612,792],['Envelope DL',624,312],['Name badge',252,324],['Ticket',576,216],['Bookmark',144,432]]],
['Presentation',[['Slide 16:9',1920,1080],['Slide 4:3',1024,768],['Slide 16:10',1280,800],['Square slide',1080,1080],['Portrait slide',1080,1920],['Pitch deck',1920,1080]]],
['Ads & Marketing',[['Leaderboard',728,90],['Medium rectangle',300,250],['Large rectangle',336,280],['Skyscraper',160,600],['Half page',300,600],['Billboard',970,250],['Email header',600,200],['Newsletter',600,900],['Banner',1200,300],['Web hero',1920,800],['Open Graph',1200,630]]],
['Logos & Icons',[['Logo',500,500],['Wordmark',1000,300],['App icon iOS',1024,1024],['Android icon',432,432],['Favicon',512,512],['Avatar',400,400],['Badge',300,300],['Sticker',512,512],['Emoji',128,128],['Icon 24',24,24],['Icon 48',48,48]]],
['Merch & Packaging',[['T-shirt print',3600,4800],['Mug wrap',2475,1155],['Tote bag',1800,1800],['Phone case',1000,2000],['Shipping label 4×6',288,432],['Bottle label',360,180],['Box dieline',900,600],['Poster tube',1200,400],['Sticker sheet',900,1200]]],
['Docs & Content',[['Blog graphic',1200,628],['Infographic',800,2000],['Resume',612,792],['eBook cover',1600,2560],['Book cover 6×9',432,648],['Certificate',842,595],['Menu',396,792],['Magazine',612,792],['Album cover',3000,3000],['Worksheet',612,792]]]];
DSX.PRESETS_SET(FP);
V.fc=V.fc||'All';V.fq=V.fq||'';
SHEETS.frames=()=>{const cats=['All',...FP.map(c=>c[0])];let list=[];FP.forEach(c=>{if(V.fc=='All'||V.fc==c[0])c[1].forEach(p=>list.push([c[0],...p]))});const q=V.fq.trim().toLowerCase();if(q)list=list.filter(p=>(p[1]+' '+p[0]).toLowerCase().includes(q));
 return `<div class="dsbr">${btn('newcustom','Custom size','plus')}${btn('xframe','Auto-fit all','fit')}</div>${D.frames.length?grp('On this canvas',`<div class="dsfl">${D.frames.map(f=>`<div class="dsfc ${f.id==V.cf?'on':''}" data-ds="gotoframe" data-a="${f.id}"><canvas data-th="${f.id}" width="80" height="80"></canvas><b>${esc(f.nm)}</b><small>${f.w}×${f.h}</small>${D.start==f.id?'<em>Start</em>':''}</div>`).join('')}</div>`):''}
 <input class="dsin" id="dsfqi" placeholder="Search frame sizes…" value="${esc(V.fq)}" autocomplete="off"><div class="dscp scroll">${cats.map(c=>`<button class="${V.fc==c?'on':''}" data-x="fcat" data-v="${esc(c)}">${c}</button>`).join('')}</div>
 <div class="dsfp2">${list.slice(0,60).map(p=>`<button data-ds="newframe" data-w="${p[2]}" data-h="${p[3]}" data-nm="${esc(p[1])}"><i style="aspect-ratio:${p[2]}/${p[3]};max-height:44px"></i><b>${esc(p[1])}</b><small>${p[2]}×${p[3]}</small></button>`).join('')||'<p class="dshint">No sizes match.</p>'}</div>`};
AFTER.frames=()=>{const i=$('#dsfqi');if(i&&!i.__b){i.__b=1;i.addEventListener('input',()=>{V.fq=i.value;const p=i.selectionStart;DSX.refresh();const n=$('#dsfqi');if(n){n.focus();n.setSelectionRange(p,p)}})}};
/* thumbs hook still handled by ui2 refresh() for sheet=='frames' */
const FBG=[['Neutrals',PALS[0][1]],['Pastels',PALS[1][1]],['Vivid',PALS[2][1]],['Dark',PALS[5][1]],['Earth',PALS[3][1]],['Sunset',PALS[6][1]]];
const frCorners=f=>{const r=DSX.frameR(f),u=r[0]==r[1]&&r[1]==r[2]&&r[2]==r[3],mx=Math.round(Math.min(f.w,f.h)/2);return grp('Corner radius',rng('All corners','rall',0,mx,1,r[0],'px','f')+`<details class="dsdet" ${u?'':'open'}><summary>Independent corners</summary><div class="dsg4">${num('↖','r.0',r[0],'f')}${num('↗','r.1',r[1],'f')}${num('↘','r.2',r[2],'f')}${num('↙','r.3',r[3],'f')}</div></details>`)};
DSX.frameSheet2=()=>{const f=F();if(!f)return `<div class="dsemp">${btn('sheet:frames','Choose a frame','frame')}</div>`;const b=f.bg;
 return grp('Frame',`<input class="dsin" data-t="txt" data-o="f" data-k="nm" value="${esc(f.nm)}">`+`<div class="dsg4">${num('X','x',f.x,'f')}${num('Y','y',f.y,'f')}${num('W','w',f.w,'f')}${num('H','h',f.h,'f')}</div><div class="dsbr">${btn('swapwh','Rotate','flipH')}${btn('sheet:frames','Sizes','frame')}${btn('dupframe','Duplicate','dup')}${btn('delframe','Delete','trash')}</div>`+tog('Clip content','clip',f.clip,'f'))+frCorners(f)
 +grp('Background',`<div class="dsfbg"><button data-x="fbgmode" data-v="solid" class="${b.t=='solid'?'on':''}"><i style="background:${b.c}"></i>Colour</button><button data-x="fbgmode" data-v="linear" class="${b.t=='linear'||b.t=='radial'||b.t=='conic'?'on':''}"><i style="background:linear-gradient(135deg,${b.c},${b.c2})"></i>Gradient</button><button data-x="fbgmode" data-v="image" class="${b.t=='image'?'on':''}"><i class="im"></i>Image</button><button data-x="fbgmode" data-v="none" class="${b.t=='none'?'on':''}"><i class="no"></i>None</button></div>`
 +(b.t=='solid'?col('Colour','bg.c',b.c,'f')+FBG.map((p,i)=>`<h6 class="dsh6">${p[0]}</h6><div class="dssw">${p[1].map(c=>`<button data-x="fbgset" data-v="${c}" class="${b.c.toUpperCase()==c.toUpperCase()?'on':''}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`).join(''):b.t=='image'?`<div class="dsbr">${btn('bgimg','Choose image','img')}</div><h6 class="dsh6">Or start from a colour</h6><div class="dssw">${PALS[1][1].map(c=>`<button data-x="fbgset" data-v="${c}" style="background:${c}"></button>`).join('')}</div>`:b.t=='none'?'<p class="dshint">Transparent frame. Export PNG keeps it clear.</p>':`<button class="dsgb" data-x="grad" data-k="bg" data-o="f" style="background:${pctCSS(b)}"><span>Edit gradient</span>${ico('chev',16)}</button>${chips('bg.t',[['linear','Linear'],['radial','Radial'],['conic','Angular']],b.t,'f')}<div class="dsgp">${GRADS.map((a,i)=>`<button data-x="gpre" data-i="${i}" data-k="bg" style="background:linear-gradient(${a[2]}deg,${a[1].join(',')})" aria-label="${a[0]}"></button>`).join('')}</div>`))
 +grp('Layout grid',tog('Show grid','lg.on',f.lg.on,'f')+(f.lg.on?rng('Columns','lg.cols',0,12,1,f.lg.cols,'','f')+rng('Rows','lg.rows',0,12,1,f.lg.rows,'','f')+rng('Margin','lg.m',0,200,1,f.lg.m,'px','f')+rng('Gutter','lg.g',0,100,1,f.lg.g,'px','f'):''))};
/* ---------- text: weight / size presets, font templates, highlight, shadow ---------- */
const WTS=[[100,'Thin'],[200,'Extra light'],[300,'Light'],[400,'Regular'],[500,'Medium'],[600,'Semi-bold'],[700,'Bold'],[800,'Extra bold'],[900,'Black']];
const SZS=[['XS',12],['Small',16],['Medium',24],['Large',40],['XL',64],['Display',96],['Mega',144]];
const FTPL=[
 {n:'Neon sign',ff:'Monoton',fw:400,fs:1.2,fl:['#FF2E93'],tsh:{on:1,x:0,y:0,b:18,c:'#FF2E93',o:1},ls:.04},
 {n:'Editorial',ff:'Playfair Display',fw:800,fs:1.1,fl:['#0A0A0A'],ls:-.02,lh:1.02},
 {n:'Sticker',ff:'Bangers',fw:400,fs:1.15,fl:['#FFEE00'],ts:{w:6,c:'#0A0A0A'},tsh:{on:1,x:4,y:5,b:0,c:'#0A0A0A',o:1},ls:.02},
 {n:'Gradient pop',ff:'Poppins',fw:800,fs:1.1,grad:['#FF704D','#9464F5'],ls:-.02},
 {n:'Outline',ff:'Archivo Black',fw:400,fs:1.1,fl:['#FFFFFF'],ts:{w:3,c:'#0A0A0A'},cs:'upper'},
 {n:'Retro 3D',ff:'Lilita One',fw:400,fs:1.15,fl:['#FFB020'],tsh:{on:1,x:5,y:5,b:0,c:'#E8466B',o:1},ts:{w:2,c:'#0A0A0A'}},
 {n:'Minimal',ff:'Inter',fw:300,fs:1,fl:['#0A0A0A'],ls:.2,cs:'upper'},
 {n:'Handwritten',ff:'Caveat',fw:700,fs:1.3,fl:['#2D6BFF'],ls:0},
 {n:'Poster',ff:'Anton',fw:400,fs:1.4,fl:['#FAF8F3'],cs:'upper',ls:.01,lh:.95},
 {n:'Glass label',ff:'DM Sans',fw:600,fs:1,fl:['#FFFFFF'],tb:{on:1,c:'#0A0A0A',o:.55,p:14,r:12}},
 {n:'Highlight',ff:'DM Sans',fw:700,fs:1,fl:['#0A0A0A'],tb:{on:1,c:'#D7F36A',o:1,p:8,r:6}},
 {n:'Script',ff:'Pacifico',fw:400,fs:1.2,fl:['#FF2E93'],tsh:{on:1,x:0,y:4,b:12,c:'#FF2E93',o:.4}},
 {n:'Mono tech',ff:'Space Mono',fw:700,fs:.9,fl:['#39FF14'],tb:{on:1,c:'#0A0A0A',o:1,p:10,r:4}},
 {n:'Soft shadow',ff:'Fraunces',fw:700,fs:1.1,fl:['#FAF8F3'],tsh:{on:1,x:0,y:8,b:24,c:'#000000',o:.45}},
 {n:'Pastel pill',ff:'Nunito',fw:800,fs:1,fl:['#6B2D86'],tb:{on:1,c:'#E4DAFF',o:1,p:12,r:40}},
 {n:'Chrome',ff:'Bebas Neue',fw:400,fs:1.4,grad:['#FFFFFF','#9A968E','#FFFFFF'],cs:'upper',ls:.04}];
const HLC=['#D7F36A','#FFE177','#FFB9D0','#B9D9FF','#E4DAFF','#FF704D','#0A0A0A','#FAF8F3'];
X4.ftpl=FTPL;
X4.applyFtpl=(i,L)=>{const t=FTPL[i];(L||SEL().filter(l=>l.t=='text')).forEach(l=>{const f=frameOf(l.id),base=clamp(f.w/390,1,4);const sz=Math.round(Math.max(l.fs,28*base)*t.fs);l.ff=t.ff;l.fw=t.fw;l.it=0;l.fs=Math.round(Math.max(24*base,Math.min(sz,200*base)));l.ls=t.ls||0;l.lh=t.lh||1.15;l.cs=t.cs||'none';l.ts=t.ts?{w:t.ts.w,c:t.ts.c}:{w:0,c:'#000000'};l.tsh=t.tsh?Object.assign({},t.tsh):{on:0,x:0,y:4,b:8,c:'#000000',o:.5};l.tb=t.tb?Object.assign({},t.tb):{on:0,c:'#D7F36A',o:1,p:8,r:8};
  if(t.grad){l.fl=Object.assign({},l.fl,{t:'linear',c:t.grad[0],c2:t.grad[t.grad.length-1],c3:'',a:90,stops:t.grad.map((c,i)=>({p:i/(t.grad.length-1),c}))})}else{l.fl=Object.assign({},l.fl,{t:'solid',c:t.fl[0],stops:null})}
  DSX.loadFont(t.ff,t.fw,0).then(()=>{DSX.RL(l);DSX.measureText(f,l);DSX.moveOverlay()});DSX.RL(l)});DSX.commit();DSX.refresh()};
const prep=l=>{l.tb=l.tb||{on:0,c:'#D7F36A',o:1,p:8,r:8};l.tsh=l.tsh||{on:0,x:0,y:4,b:8,c:'#000000',o:.5}};
const oText=DP.Text;DP.Text=l=>{prep(l);const f=frameOf(l.id),base=clamp(f.w/390,1,4);
 const head=oText(l);
 const extra=grp('Weight',`<div class="dscp scroll wts">${WTS.map(w=>`<button class="${l.fw==w[0]?'on':''}" data-t="chip" data-k="fw" data-v="${w[0]}" style="font-family:'${l.ff}',sans-serif;font-weight:${w[0]}">${w[1]}</button>`).join('')}</div>`)
  +grp('Size',`<div class="dscp scroll">${SZS.map(s=>{const px=Math.round(s[1]*base);return `<button class="${Math.abs(l.fs-px)<2?'on':''}" data-t="chip" data-k="fs" data-v="${px}">${s[0]}<small> ${px}</small></button>`}).join('')}</div>`)
  +grp('Font templates',`<div class="dsftp">${FTPL.map((t,i)=>{DSX.fontPreview(t.ff);return `<button data-x="ftpl" data-a="${i}"><span style="font-family:'${t.ff}',sans-serif;font-weight:${t.fw};${t.grad?`background:linear-gradient(90deg,${t.grad.join(',')});-webkit-background-clip:text;background-clip:text;color:transparent;`:`color:${t.fl[0]};`}${t.tsh?`text-shadow:${t.tsh.x}px ${t.tsh.y}px ${Math.min(10,t.tsh.b)}px ${t.tsh.c};`:''}${t.ts?`-webkit-text-stroke:1px ${t.ts.c};`:''}${t.tb?`background-color:${t.tb.c};padding:2px 6px;border-radius:${Math.min(t.tb.r,8)}px;`:''}">Aa</span><small>${t.n}</small></button>`}).join('')}</div>`)
  +grp('Text background',tog('Highlight box','tb.on',l.tb.on)+(l.tb.on?col('Colour','tb.c',l.tb.c)+rng('Padding','tb.p',0,60,1,l.tb.p,'px')+rng('Corners','tb.r',0,60,1,l.tb.r,'px')+rng('Opacity','tb.o',0,1,.01,l.tb.o):'')+`<div class="dssw">${HLC.map(c=>`<button data-x="tbset" data-v="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`)
  +grp('Text shadow',tog('Shadow','tsh.on',l.tsh.on)+(l.tsh.on?rng('X','tsh.x',-40,40,1,l.tsh.x)+rng('Y','tsh.y',-40,40,1,l.tsh.y)+rng('Blur','tsh.b',0,60,1,l.tsh.b)+col('Colour','tsh.c',l.tsh.c):''));
 return head+extra};
/* ---------- frame/canvas export ---------- */
X4.exportCanvas=async(mode)=>{const E=DSX.EX;if(!D.frames.length){DSX.toast('Add a frame first');return}
 const pad=E.cpad==null?48:E.cpad,x0=Math.min(...D.frames.map(f=>f.x))-pad,y0=Math.min(...D.frames.map(f=>f.y))-pad,x1=Math.max(...D.frames.map(f=>f.x+f.w))+pad,y1=Math.max(...D.frames.map(f=>f.y+f.h))+pad;
 let s=E.scale||1;const mx=8000;if((x1-x0)*s>mx||(y1-y0)*s>mx)s=mx/Math.max(x1-x0,y1-y0);
 const c=document.createElement('canvas');c.width=Math.round((x1-x0)*s);c.height=Math.round((y1-y0)*s);const ctx=c.getContext('2d');
 if(E.cbg!==0||E.fmt=='jpg'){ctx.fillStyle=D.canvas.bg;ctx.fillRect(0,0,c.width,c.height)}
 DSX.toast('Rendering canvas…');for(const f of D.frames){await DSX.paintFrame(ctx,f,s,[(f.x-x0)*s,(f.y-y0)*s])}
 const mime={png:'image/png',jpg:'image/jpeg',webp:'image/webp'}[E.fmt]||'image/png',ext=E.fmt=='jpg'?'jpg':E.fmt=='webp'?'webp':'png';
 const blob=await new Promise(r=>c.toBlob(r,mime,.92));if(!blob){DSX.toast('Export failed');return}
 if(mode=='copy'){try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);DSX.toast('Canvas copied')}catch(e){DSX.toast('Copy isn’t supported here')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(D.name||'design').replace(/[^a-z0-9]+/gi,'-').toLowerCase()+'-canvas.'+ext;document.body.appendChild(a);a.click();a.remove();DSX.toast('Canvas exported')};
const oExp=SHEETS.export;SHEETS.export=()=>{let h=oExp();const E=DSX.EX;if(E.scope=='sel'&&!V.sel.length){E.scope='frame';h=oExp()}
 h=h.replace('<div class="dscp">',`<div class="dscp"><button class="${E.scope=='canvas'?'on':''}" data-t="chip" data-k="scope" data-o="e" data-v="canvas">Whole canvas</button>`);
 if(E.scope=='canvas')h=h.replace(/(<div class="dsg2"><h5>What<\/h5>.*?<\/div>)/,`$1<p class="dshint">Exports everything on the parent canvas, with all frames in place.</p>${tog('Include canvas background','cbg',E.cbg!==0,'e')}`);return h};
/* ---------- init / bindings ---------- */
const oInit=DSX.afterInit;
DSX.afterInit=()=>{X4.applyCanvas();X4.rail();X4.railOn();if(oInit)oInit()};
/* generic x-router */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ds [data-x]');if(!b)return;const a=b.dataset.x,v=b.dataset.v,A=b.dataset.a;
 switch(a){
 case 'pick':openPicker(b.dataset.k,b.dataset.o,b.dataset.v);break;
 case 'cpback':{const bk=V.cp&&V.cp.back;if(V.cp&&V.cp.stop){V.cp=null;DSX.openSheet('grad')}else{V.cp=null;DSX.openSheet(bk&&bk!='color'?bk:'design')}break}
 case 'cpset':{const[h,s,vv]=rgb2hsv(...h2r(v));V.cp.h=h;V.cp.s=s;V.cp.v=vv;cpApply(v);DSX.refresh();break}
 case 'cpsave':{const hx=V.cp.hex;if(!D.colors.includes(hx)){D.colors.unshift(hx);D.colors=D.colors.slice(0,24)}DSX.commit();DSX.refresh();DSX.toast('Saved colour');break}
 case 'grad':openGrad(b.dataset.k,b.dataset.o);break;
 case 'gback':DSX.openSheet(V.gp&&V.gp.back&&V.gp.back!='grad'&&V.gp.back!='color'?V.gp.back:'design');break;
 case 'grev':{const f=gF(gT()[0]);f.stops.forEach(s=>s.p=rnd(1-s.p,3));gApply(1);DSX.refresh();break}
 case 'gdist':{const f=gF(gT()[0]);const s=f.stops.slice().sort((p,q)=>p.p-q.p);s.forEach((x,i)=>x.p=rnd(i/(s.length-1),3));gApply(1);DSX.refresh();break}
 case 'gadd':{const f=gF(gT()[0]);const s=f.stops.slice().sort((p,q)=>p.p-q.p);let bi=0,bg=0;for(let i=0;i<s.length-1;i++)if(s[i+1].p-s[i].p>bg){bg=s[i+1].p-s[i].p;bi=i}const ns={p:rnd((s[bi].p+s[bi+1].p)/2,3),c:mix(s[bi].c,s[bi+1].c,.5)};f.stops.push(ns);V.gp.s=ns;gApply(1);DSX.refresh();break}
 case 'gdel':{const f=gF(gT()[0]);if(f.stops.length>2){f.stops.splice(f.stops.indexOf(V.gp.s),1);V.gp.s=f.stops[0];gApply(1);DSX.refresh()}break}
 case 'gstopcol':openPicker(null,'',V.gp.s.c,V.gp.s,'grad');break;
 case 'gpre':{const g=GRADS[+b.dataset.i];const k=b.dataset.k||(V.gp&&V.gp.k)||'fl';const T=k=='bg'?[F()].filter(Boolean):SEL();T.forEach(t=>{const f=k=='bg'?t.bg:t.fl;if(f.t=='solid'||f.t=='image'||f.t=='none')f.t='linear';f.a=g[2];f.stops=g[1].map((c,i)=>({p:i/(g[1].length-1),c}));f.c=g[1][0];f.c2=g[1][g[1].length-1];f.c3='';k=='bg'?DSX.RF(t):DSX.RL(t)});DSX.moveOverlay();DSX.commit();DSX.refresh();break}
 case 'cbg':D.canvas.bg=v;X4.applyCanvas();DSX.commit();DSX.refresh();break;
 case 'fbgmode':{const f=F();if(!f)break;f.bg.t=v=='linear'&&(f.bg.t=='radial'||f.bg.t=='conic')?f.bg.t:v;DSX.RF(f);DSX.commit();DSX.refresh();if(v=='image'&&!f.bg.aid){V.bgimg=1;$('#dsfile').click()}break}
 case 'fbgset':{const f=F();f.bg.t='solid';f.bg.c=v;DSX.RF(f);DSX.commit();DSX.refresh();break}
 case 'fcat':V.fc=v;DSX.refresh();break;
 case 'xframe':DSX.fit(1);DSX.toast('Showing all frames');break;
 case 'place':X4.place(A);if(A[0]=='n')break;DSX.refresh();break;
 case 'sheet':DSX.openSheet(A);break;
 case 'tool':DSX.setTool(A);if(A=='hand')DSX.toast('Hand: drag to move around');if(A=='marquee')DSX.toast('Drag a box to select layers');if(A=='comment')DSX.toast('Tap anywhere to drop a comment');if(A=='eyedrop')DSX.toast('Tap the canvas to pick a colour');break;
 case 'ftpl':X4.applyFtpl(+A);break;
 case 'tbset':{const L=SEL().filter(l=>l.t=='text');L.forEach(l=>{prep(l);l.tb.on=1;l.tb.c=v;l.fl.t=='solid'&&(l.fl.c=lumOf(v)>.5?'#0A0A0A':'#FFFFFF');DSX.RL(l)});DSX.commit();DSX.refresh();break}
 }},true);
/* keys */
document.addEventListener('keydown',e=>{if(!$('#ds')||V.editing||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')||e.metaKey||e.ctrlKey)return;const m={h:'hand',m:'marquee',c:'comment',i:'eyedrop',g:'fill'}[e.key];if(m)DSX.setTool(m)});
/* canvas pointer tools: hand / marquee / comment / eyedrop + two-finger navigation for all custom tools */
const CT=new Set(['hand','marquee','comment','eyedrop','fill']);X4.CT=CT;
X4.bindView=()=>{const v=$('#dsview');if(!v||v.__b4)return;v.__b4=1;
 const ptr=new Map();let op=null,pin=null;
 const toW=(cx,cy)=>{const r=v.getBoundingClientRect();return[(cx-r.left-V.px)/V.z,(cy-r.top-V.py)/V.z]};
 const mine=()=>CT.has(V.tool)||(X4.RT&&X4.RT.owns&&X4.RT.owns());
 v.addEventListener('pointerdown',e=>{if(e.target.closest('.dsctrl,.dsempty,.dspin'))return;if(!mine())return;
  e.stopImmediatePropagation();v.setPointerCapture&&v.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptr.size==2){if(op&&op.end)op.end(1);op=null;const[a,b]=[...ptr.values()];pin={d:Math.hypot(a.x-b.x,a.y-b.y),z:V.z,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,px:V.px,py:V.py};return}
  const[wx,wy]=toW(e.clientX,e.clientY);const t=V.tool;
  if(t=='hand'){op={k:'pan',sx:e.clientX,sy:e.clientY,px:V.px,py:V.py}}
  else if(t=='marquee'){op={k:'mq',sx:wx,sy:wy,x:wx,y:wy}}
  else if(t=='comment'){op={k:'cm',wx,wy,cx:e.clientX,cy:e.clientY}}
  else if(t=='eyedrop'){op={k:'ey',wx,wy};X4.sample(wx,wy)}
  else if(t=='fill'){op={k:'fl'};DSX.FL.tap(e,wx,wy)}
  else if(X4.RT&&X4.RT.down){op=X4.RT.down(e,wx,wy)}},true);
 v.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pin&&ptr.size>=2){const[a,b]=[...ptr.values()];const nz=clamp(pin.z*Math.hypot(a.x-b.x,a.y-b.y)/pin.d,.02,8),mx=(a.x+b.x)/2,my=(a.y+b.y)/2,r=v.getBoundingClientRect();const wx=(pin.mx-r.left-pin.px)/pin.z,wy=(pin.my-r.top-pin.py)/pin.z;V.z=nz;V.px=mx-r.left-wx*nz;V.py=my-r.top-wy*nz;DSX.applyView();return}
  if(!op)return;const[wx,wy]=toW(e.clientX,e.clientY);
  if(op.k=='pan'){V.px=op.px+e.clientX-op.sx;V.py=op.py+e.clientY-op.sy;DSX.applyView()}
  else if(op.k=='mq'){op.x=wx;op.y=wy;const g=$('#dsguides')||(()=>{const o=$('#dsov');o.innerHTML='<div id="dsguides"></div>';return $('#dsguides')})();const x=Math.min(op.sx,wx),y=Math.min(op.sy,wy);g.innerHTML=`<i class="dsrubber" style="left:${x}px;top:${y}px;width:${Math.abs(wx-op.sx)}px;height:${Math.abs(wy-op.sy)}px"></i>`}
  else if(op.move)op.move(e,wx,wy)},true);
 const up=e=>{if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);if(pin){if(ptr.size<2)pin=null;if(!ptr.size)op=null;return}const o=op;op=null;if(!o)return;
  if(o.k=='mq'){const g=$('#dsguides');if(g)g.innerHTML='';const x0=Math.min(o.sx,o.x),x1=Math.max(o.sx,o.x),y0=Math.min(o.sy,o.y),y1=Math.max(o.sy,o.y);const ids=[];D.frames.forEach(f=>f.layers.forEach(l=>{if(l.hd||l.lk)return;const lx=f.x+l.x,ly=f.y+l.y;if(lx<x1&&lx+l.w>x0&&ly<y1&&ly+l.h>y0)ids.push(l.id)}));if(ids.length){DSX.select(ids);DSX.setTool('select');DSX.toast(ids.length+' selected')}else DSX.toast('Nothing in that box')}
  else if(o.k=='cm'){X4.addPin(o.wx,o.wy)}
  else if(o.end)o.end()};
 v.addEventListener('pointerup',up,true);v.addEventListener('pointercancel',up,true)};
const oI=DSX.afterInit;DSX.afterInit=()=>{X4.bindView();if(oI)oI()};
/* eyedropper: sample composite pixel */
X4.sample=async(wx,wy)=>{const f=DSX.frameAt(wx,wy);let hex=D.canvas.bg;if(f){const c=await DSX.frameCanvas(f,1);const x=Math.floor(wx-f.x),y=Math.floor(wy-f.y);const d=c.getContext('2d').getImageData(clamp(x,0,c.width-1),clamp(y,0,c.height-1),1,1).data;hex=d[3]<8?D.canvas.bg:r2h(d[0],d[1],d[2])}
 if(V.sheet=='color'&&V.cp){const[h,s,vv]=rgb2hsv(...h2r(hex));V.cp.h=h;V.cp.s=s;V.cp.v=vv;cpApply(hex);DSX.setTool('select');DSX.refresh();DSX.toast('Picked '+hex);return}
 if(!D.colors.includes(hex)){D.colors.unshift(hex);D.colors=D.colors.slice(0,24)}
 const L=SEL();if(L.length){L.forEach(l=>{if(l.t=='image')return;l.fl.t='solid';l.fl.c=hex;l.fl.stops=null;DSX.RL(l)});DSX.moveOverlay();DSX.toast('Applied '+hex)}else DSX.toast('Picked '+hex+' (saved to colours)');DSX.commit();DSX.setTool('select')};
/* comments (pins) */
X4.pins=()=>{const w=$('#dsworld');if(!w)return;let c=$('#dspins');if(!c){c=document.createElement('div');c.id='dspins';w.appendChild(c)}c.innerHTML=D.cm.map((m,i)=>`<button class="dspin ${m.done?'done':''}" data-x="pin" data-a="${i}" style="left:${m.x}px;top:${m.y}px" aria-label="Comment ${i+1}"><span>${i+1}</span></button>`).join('')};
X4.addPin=(x,y)=>{V.cmDraft={x,y};DSX.openSheet('comments')};
SHEETS.comments=()=>{const d=V.cmDraft;return (d?grp('New comment',`<input class="dsin" id="dscmi" placeholder="Leave a note for yourself or your team…" autocomplete="off"><div class="dsbr"><button class="dsbt pri" data-x="cmadd">${ico('check',16)}Add comment</button><button class="dsbt" data-x="cmcancel">Cancel</button></div>`):'')+grp('Comments',D.cm.length?D.cm.map((m,i)=>`<div class="dscmt ${m.done?'done':''}"><b>${i+1}</b><span>${esc(m.t)}</span><button data-x="cmdone" data-a="${i}" aria-label="Resolve">${ico('check',16)}</button><button data-x="cmdel" data-a="${i}" aria-label="Delete">${ico('trash',16)}</button></div>`).join(''):'<p class="dshint">Pins you drop with the Comment tool show up here.</p>')};
DSX.SHEETS.comments=SHEETS.comments;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ds [data-x]');if(!b)return;const a=b.dataset.x,A=b.dataset.a;
 if(a=='pin'){V.cmDraft=null;DSX.openSheet('comments')}
 else if(a=='cmadd'){const i=$('#dscmi');const t=(i&&i.value.trim())||'Note';D.cm.push({x:rnd(V.cmDraft.x,0),y:rnd(V.cmDraft.y,0),t,done:0});V.cmDraft=null;X4.pins();DSX.commit();DSX.setTool('select');DSX.refresh()}
 else if(a=='cmcancel'){V.cmDraft=null;DSX.setTool('select');DSX.closeSheet()}
 else if(a=='cmdone'){D.cm[+A].done=!D.cm[+A].done;X4.pins();DSX.commit();DSX.refresh()}
 else if(a=='cmdel'){D.cm.splice(+A,1);X4.pins();DSX.commit();DSX.refresh()}},true);
const oI2=DSX.afterInit;DSX.afterInit=()=>{X4.pins();if(oI2)oI2()};
TITLESET();function TITLESET(){}
})();

/* ===== v27 layer B — Brush system (pen / eraser modes / blur / light), image retouch, cutouts, develop ===== */
(function(){
const {D,V,uid,esc,clamp,rnd,F,frameOf,LAY,SEL,$,$$}=DSX;
const {rng,num,col,chips,tog,sel,sw,grp,btn}=DSX.ui,ico=DSX.ico,SHEETS=DSX.SHEETS,AFTER=DSX.AFTER,DP=DSX.DP,X4=DSX.X4;
V.rt=V.rt||{mode:'erase',size:60,hard:.6,flow:.5,str:8,c:'#FFF3B0'};
V.bm=V.bm||'pen';   // pen | eraser | blur | light
V.em=V.em||'pixels'; // strokes | pixels | objects | frame
V.esel=V.esel==null?1:V.esel;
const RT=X4.RT={on:0,l:null,cv:null,orig:null,aid:null};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
const newAsset=cv=>{const id='a'+uid('').slice(0,6);D.assets[id]=cv.toDataURL('image/png');return id};
/* ---------- bake image layer so brush coordinates map 1:1 ---------- */
async function bake(l){if(l.baked&&l.fit=='fill'&&l.zm==1&&!l.ox&&!l.oy)return;const im=await DSX.imgCache(l.aid);if(!im)return;const sc=Math.min(3,2000/Math.max(l.w,l.h)),c=mk(l.w*sc,l.h*sc),x=c.getContext('2d');
 const iw=im.naturalWidth,ih=im.naturalHeight;const s=l.fit=='fill'?null:l.fit=='contain'?Math.min(l.w/iw,l.h/ih):Math.max(l.w/iw,l.h/ih);let dw=s?iw*s:l.w,dh=s?ih*s:l.h;dw*=l.zm;dh*=l.zm;
 x.drawImage(im,((l.w-dw)/2+l.ox/100*l.w)*sc,((l.h-dh)/2+l.oy/100*l.h)*sc,dw*sc,dh*sc);const id=newAsset(c);l.aid=id;l.oa=l.oa&&l.baked?l.oa:id;l.baked=1;l.fit='fill';l.zm=1;l.ox=0;l.oy=0;DSX.RL(l)}
async function session(l){if(RT.on&&RT.l===l&&RT.aid===l.aid&&RT.cvEl&&document.body.contains(RT.cvEl))return true;
 await bake(l);const im=await DSX.imgCache(l.aid);if(!im)return false;endSession(0);
 const cv=mk(im.naturalWidth,im.naturalHeight);cv.getContext('2d').drawImage(im,0,0);RT.cv=cv;RT.l=l;RT.aid=l.aid;RT.on=1;
 const oi=await DSX.imgCache(l.oa||l.aid);RT.orig=mk(cv.width,cv.height);if(oi)RT.orig.getContext('2d').drawImage(oi,0,0,cv.width,cv.height);
 const holder=$(`.dsl[data-l="${l.id}"] .dsi`);if(!holder)return false;const img=holder.querySelector('img');cv.className='dsrt';cv.style.cssText=`position:absolute;inset:0;width:100%;height:100%;filter:${DSX.imgFilter(l.flt)};pointer-events:none`;if(img)img.style.visibility='hidden';holder.appendChild(cv);RT.cvEl=cv;return true}
function endSession(render=1){if(RT.cvEl){const h=RT.cvEl.parentNode;if(h){const im=h.querySelector('img');if(im)im.style.visibility=''}RT.cvEl.remove()}RT.cvEl=null;RT.on=0;if(render&&RT.l){const l=RT.l;RT.l=null;if(LAY(l.id))DSX.RL(l)}else RT.l=null}
X4.endRT=endSession;
function commitStroke(){const l=RT.l;if(!l)return;const id=newAsset(RT.cv);l.aid=id;RT.aid=id;DSX.commit()}
/* ---------- mapping + stamps ---------- */
function toLocal(l,wx,wy){const f=frameOf(l.id),cx=f.x+l.x+l.w/2,cy=f.y+l.y+l.h/2;let dx=wx-cx,dy=wy-cy;const a=-l.rot*Math.PI/180;let rx=dx*Math.cos(a)-dy*Math.sin(a),ry=dx*Math.sin(a)+dy*Math.cos(a);if(l.fx)rx=-rx;if(l.fy)ry=-ry;return[(rx+l.w/2)*(RT.cv.width/l.w),(ry+l.h/2)*(RT.cv.height/l.h)]}
const soft=(ctx,x,y,r,hard,rgba,a)=>{const g=ctx.createRadialGradient(x,y,Math.max(0,r*hard*.98),x,y,r);g.addColorStop(0,rgba(a));g.addColorStop(1,rgba(0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
function stamp(x,y){const r=V.rt,l=RT.l,k=RT.cv.width/l.w,rad=r.size/2*k,ctx=RT.cv.getContext('2d'),m=r.mode;
 if(m=='erase'){ctx.save();ctx.globalCompositeOperation='destination-out';soft(ctx,x,y,rad,r.hard,a=>`rgba(0,0,0,${a})`,r.flow>.95?1:Math.min(1,r.flow*1.4));ctx.restore()}
 else if(m=='restore'){const bx=Math.floor(x-rad),by=Math.floor(y-rad),bs=Math.ceil(rad*2);const t=mk(bs,bs),tc=t.getContext('2d');tc.drawImage(RT.orig,bx,by,bs,bs,0,0,bs,bs);tc.globalCompositeOperation='destination-in';soft(tc,rad,rad,rad,r.hard,a=>`rgba(0,0,0,${a})`,Math.min(1,r.flow*1.4));ctx.drawImage(t,bx,by)}
 else if(m=='blur'){const bx=Math.floor(x-rad),by=Math.floor(y-rad),bs=Math.ceil(rad*2);const t=mk(bs,bs),tc=t.getContext('2d');tc.drawImage(RT.bl,bx,by,bs,bs,0,0,bs,bs);tc.globalCompositeOperation='destination-in';soft(tc,rad,rad,rad,r.hard,a=>`rgba(0,0,0,${a})`,Math.min(1,r.flow*1.2));ctx.save();ctx.globalCompositeOperation='source-over';ctx.drawImage(t,bx,by);ctx.restore()}
 else{const col=m=='lighten'?[255,255,255]:m=='darken'?[0,0,0]:DSX.col.h2r(r.c);ctx.save();ctx.globalCompositeOperation='source-atop';soft(ctx,x,y,rad,r.hard,a=>`rgba(${col[0]},${col[1]},${col[2]},${a})`,Math.min(1,r.flow*(m=='glow'?.5:.35)));ctx.restore()}}
function blurCopy(){const k=RT.cv.width/RT.l.w,px=Math.max(1,V.rt.str*k);const c=mk(RT.cv.width,RT.cv.height),x=c.getContext('2d');x.filter=`blur(${px}px)`;const pad=px*3;x.drawImage(RT.cv,0,0);x.filter='none';RT.bl=c}
/* ---------- pointer hook (called by tool binder in ui4a) ---------- */
RT.owns=()=>V.tool=='retouch'||V.tool=='objerase';
RT.down=(e,wx,wy)=>{if(V.tool=='objerase')return objDown(e,wx,wy);
 const L=SEL();let l=L.find(x=>x.t=='image');
 if(!l){const f=DSX.frameAt(wx,wy);const hit=f&&f.layers.slice().reverse().find(x=>x.t=='image'&&!x.hd&&!x.lk&&wx>=f.x+x.x&&wx<=f.x+x.x+x.w&&wy>=f.y+x.y&&wy<=f.y+x.y+x.h);if(hit){DSX.select([hit.id],1);l=hit}}
 if(!l){const ls=L.filter(x=>x.t!='image'&&!x.lk);if(ls.length){rasterizeSel().then(()=>DSX.toast('Rasterized so pixels can be edited. Undo to revert.'));return null}DSX.toast('Select an image first');return null}
 const op={k:'rt',pts:null,last:null};let ready=0,pending=[];
 const feed=(wx,wy)=>{const p=toLocal(l,wx,wy);const k=RT.cv.width/l.w,sp=Math.max(1,V.rt.size/2*k*.22);if(op.last){const dx=p[0]-op.last[0],dy=p[1]-op.last[1],d=Math.hypot(dx,dy),n=Math.max(1,Math.floor(d/sp));for(let i=1;i<=n;i++)stamp(op.last[0]+dx*i/n,op.last[1]+dy*i/n)}else stamp(...p);op.last=p;op.dirty=1};
 session(l).then(ok=>{ready=ok?1:-1;if(ok){if(V.rt.mode=='blur')blurCopy();pending.forEach(q=>feed(...q));pending=[]}});
 const walk=(wx,wy)=>{if(ready<0)return;if(ready==1)feed(wx,wy);else pending.push([wx,wy])};
 op.move=(ev,wx2,wy2)=>{walk(wx2,wy2);ring(ev.clientX,ev.clientY)};
 op.end=(cancel)=>{hideRing();const t=setInterval(()=>{if(ready==0)return;clearInterval(t);if(ready==1&&op.dirty){commitStroke();if(V.rt.mode=='blur')blurCopy()}},30)};
 walk(wx,wy);return op};
/* brush ring cursor */
function ring(cx,cy){let r=$('#dsring');const v=$('#dsview');if(!v)return;if(!r){r=document.createElement('i');r.id='dsring';v.appendChild(r)}const b=v.getBoundingClientRect(),d=V.rt.size*V.z;r.style.cssText=`left:${cx-b.left}px;top:${cy-b.top}px;width:${d}px;height:${d}px;display:block`}
function hideRing(){const r=$('#dsring');if(r)r.style.display='none'}
document.addEventListener('pointermove',e=>{if(V.tool=='retouch'&&$('#dsview')&&e.target.closest&&e.target.closest('#dsview')&&e.pointerType=='mouse')ring(e.clientX,e.clientY)});
/* ---------- objects eraser (safe) ---------- */
function objDown(e,wx,wy){const hits=new Set();const op={k:'obj'};const mark=(wx,wy)=>{const f=DSX.frameAt(wx,wy);if(!f)return;const pool=V.esel&&SEL().length?SEL():f.layers.slice().reverse();for(const l of pool){if(l.hd||l.lk)continue;const ff=frameOf(l.id);if(ff!==f)continue;if(wx>=f.x+l.x&&wx<=f.x+l.x+l.w&&wy>=f.y+l.y&&wy<=f.y+l.y+l.h){hits.add(l);const el=$(`.dsl[data-l="${l.id}"]`);if(el)el.classList.add('dsdying');break}}};
 mark(wx,wy);op.move=(ev,x,y)=>mark(x,y);
 op.end=()=>{if(!hits.size)return;const n=hits.size;hits.forEach(l=>{const f=frameOf(l.id);f.layers=f.layers.filter(z=>z!==l)});DSX.select([]);DSX.RA();DSX.commit();DSX.toast(n+' layer'+(n>1?'s':'')+' removed. Undo to bring back')};return op}
/* ---------- rasterize (any layer → editable pixels) ---------- */
async function rasterizeSel(){const L=SEL().filter(l=>!l.lk);if(!L.length)return;const f=frameOf(L[0].id);const ids=[];
 for(const l of L){if(l.t=='image')continue;const tmp=DSX.newFrame(l.w,l.h,'r',{bg:{t:'none'},clip:0,layers:[Object.assign(JSON.parse(JSON.stringify(l)),{x:0,y:0,rot:0,fx:0,fy:0,op:1,bl:'normal',lnk:null})]});const sc=Math.min(3,2000/Math.max(l.w,l.h));const c=await DSX.frameCanvas(tmp,sc);const id=newAsset(c);const il=DSX.newLayer('image',{nm:(l.nm||l.t)+' (pixels)',x:l.x,y:l.y,w:l.w,h:l.h,rot:l.rot,aid:id,fit:'fill',baked:1,oa:id,op:l.op,bl:l.bl,fx:l.fx,fy:l.fy,sh:l.sh,r:[0,0,0,0],lnk:l.lnk});const i=f.layers.indexOf(l);f.layers.splice(i,1,il);ids.push(il.id)}
 DSX.RF(f);DSX.select(ids.length?ids:L.map(l=>l.id));DSX.commit()}
X4.rasterize=rasterizeSel;
/* ---------- BRUSH sheet ---------- */
const MODES=[['pen','Pen','pen'],['eraser','Eraser','eras'],['blur','Blur','blur'],['light','Light','lt']];
const EMODES=[['strokes','Strokes','Remove whole pen strokes'],['pixels','Pixels','Soft erase / restore on images'],['objects','Objects','Tap to remove layers'],['frame','Clean up','Bulk, with confirmation']];
function setBrushTool(){const m=V.bm;if(m=='pen'){V.brush.eraser=0;DSX.setTool('draw')}
 else if(m=='eraser'){const e=V.em;if(e=='strokes'){V.brush.eraser=1;DSX.setTool('draw')}else if(e=='pixels'){V.rt.mode=V.rt.mode=='restore'?'restore':'erase';DSX.setTool('retouch')}else if(e=='objects')DSX.setTool('objerase');else{V.tool='select';if(RT.on)endSession(1)}}
 else if(m=='blur'){if(V.rt.mode!='restore')V.rt.mode='blur';DSX.setTool('retouch')}
 else{if(!['lighten','darken','glow'].includes(V.rt.mode))V.rt.mode='lighten';DSX.setTool('retouch')}
 const v=$('#dsview');if(v)v.dataset.tool=V.tool}
const brushCommon=()=>rng('Size','rt.size',4,400,1,V.rt.size,'px','v')+rng('Softness','rt.hardr',0,100,1,Math.round((1-V.rt.hard)*100),'%','v');
SHEETS.brush=()=>{const t=V.bm;let b=`<div class="dsmodes">${MODES.map(m=>`<button class="${t==m[0]?'on':''}" data-x="bmode" data-v="${m[0]}">${ico(m[2],20)}<span>${m[1]}</span></button>`).join('')}</div>`;
 if(t=='pen')b+=DSX.SHEETS.draw?penPanel():'';
 else if(t=='eraser'){b+=`<div class="dscp scroll em">${EMODES.map(m=>`<button class="${V.em==m[0]?'on':''}" data-x="emode" data-v="${m[0]}">${m[1]}</button>`).join('')}</div><p class="dshint">${EMODES.find(m=>m[0]==V.em)[2]}.</p>`;
  if(V.em=='pixels')b+=chips('rt.mode',[['erase','Erase'],['restore','Restore']],V.rt.mode=='restore'?'restore':'erase','v')+brushCommon()+rng('Strength','rt.flow',.05,1,.01,V.rt.flow,'','v')+`<p class="dshint">Erase on an image layer. On shapes and text, Templix turns the layer into pixels first (undoable). “Restore” paints the original back.</p>`;
  else if(V.em=='objects')b+=tog('Only the selected layers','esel',V.esel,'v')+`<p class="dshint">Drag across layers. They highlight, and are removed when you lift. Locked and hidden layers are always skipped.</p>`;
  else if(V.em=='strokes')b+=`<p class="dshint">Drag over pen strokes to remove them. Shapes, text and images are never touched in this mode.</p>`;
  else b+=grp('Clean up',`<div class="dsbr">${btn('x:cleandraw','Clear drawings','pen')}${btn('x:cleanhidden','Delete hidden layers','eyeoff')}${btn('x:cleanframe','Clear frame','trash')}</div><p class="dshint">Each action asks first and can be undone.</p>`)}
 else if(t=='blur'){b+=`<div class="dscp">${chips('rt.mode',[['blur','Paint blur'],['restore','Un-blur']],V.rt.mode=='restore'?'restore':'blur','v')}</div>`+brushCommon()+rng('Blur amount','rt.str',1,40,1,V.rt.str,'px','v')+rng('Build-up','rt.flow',.05,1,.01,V.rt.flow,'','v')+`<p class="dshint">Paint over an image. Go over a spot again to make it blurrier. Un-blur paints sharpness back. Works on shapes and text too (they become pixels first).</p>`+grp('Quick looks',`<div class="dsbr">${btn('x:bv','Vignette blur','blur')}${btn('x:bt','Blur top','up')}${btn('x:bb','Blur bottom','down')}${btn('x:bbg','Blur all','blur')}</div>`)}
 else{b+=`<div class="dscp">${chips('rt.mode',[['lighten','Lighten'],['darken','Darken'],['glow','Glow']],['lighten','darken','glow'].includes(V.rt.mode)?V.rt.mode:'lighten','v')}</div>`+brushCommon()+rng('Intensity','rt.flow',.05,1,.01,V.rt.flow,'','v')+(V.rt.mode=='glow'?col('Glow colour','rt.c',V.rt.c,'v'):'')+`<p class="dshint">Paint light or shade onto an image like a dodge and burn brush. Build it up with repeated passes.</p>`}
 return b};
const penPanel=()=>{const b=V.brush;return col('Colour','brush.c',b.c,'v')+rng('Size','brush.w',1,80,1,b.w,'px','v')+rng('Opacity','brush.o',.05,1,.01,b.o,'','v')+rng('Smoothing','brush.sm',0,1,.05,b.sm,'','v')+sw(D.colors,'brush.c','v')+'<p class="dshint">Drag on a frame to draw. Each stroke becomes an editable vector layer.</p>'};
/* route custom v-keys */
const oSP=DSX.setProp;DSX.setProp=(k,v,o)=>{if(o=='v'&&k.startsWith('rt.')){const kk=k.slice(3);if(kk=='hardr')V.rt.hard=1-v/100;else V.rt[kk]=v;if(kk=='mode'){setBrushTool();DSX.refresh()}return}return oSP(k,v,o)};
/* ui3's closure setProp handles 'v' keys: patch through generic set(V,..) by mirroring rt into V */
X4.setV=(k,v)=>DSX.setProp(k,v,'v');
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#ds [data-x]');if(!b)return;const a=b.dataset.x,v=b.dataset.v,A=b.dataset.a;
 if(a=='dock'){e.stopPropagation();if(A=='brush'){if(V.sheet=='brush'){DSX.closeSheet();DSX.setTool('select');return}DSX.openSheet('brush');setBrushTool()}else if(A=='market'){V.sheet=='market'?DSX.closeSheet():(DSX.setTool('select'),DSX.openSheet('market'))}}
 else if(a=='bmode'){V.bm=v;DSX.refresh();setBrushTool()}
 else if(a=='emode'){V.em=v;DSX.refresh();setBrushTool()}},true);
/* chips/ranges with o='v' for rt.* and esel / pm go through ui3 setProp → mirror */
document.addEventListener('input',e=>{const el=e.target;if(!el.dataset||el.dataset.o!='v'||!el.dataset.k||!el.dataset.k.startsWith('rt.'))return;e.stopImmediatePropagation();const v=parseFloat(el.value);const k=el.dataset.k.slice(3);if(k=='hardr')V.rt.hard=1-v/100;else V.rt[k]=v;const out=el.nextElementSibling;if(out&&out.tagName=='OUTPUT')out.textContent=(Math.round(v*100)/100)+(k=='hardr'?'%':k=='size'||k=='str'?'px':'')},true);
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset||el.dataset.o!='v'||!el.dataset.k||!el.dataset.k.startsWith('rt.'))return;e.stopImmediatePropagation()},true);
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('#ds [data-t="chip"]');if(!el||el.dataset.o!='v'||!el.dataset.k||!el.dataset.k.startsWith('rt.'))return;e.stopImmediatePropagation();V.rt[el.dataset.k.slice(3)]=el.dataset.v;setBrushTool();DSX.refresh()},true);
/* esel toggle (chk) */
document.addEventListener('change',e=>{const el=e.target;if(el.dataset&&el.dataset.k=='esel'){e.stopImmediatePropagation();V.esel=el.checked?1:0}},true);
/* ---------- bulk clean-ups with confirmation ---------- */
function confirmBar(msg,fn){const old=$('#dsconf');if(old)old.remove();const d=document.createElement('div');d.id='dsconf';d.innerHTML=`<span>${msg}</span><button data-c="no">Cancel</button><button data-c="yes" class="pri">Do it</button>`;$('#ds').appendChild(d);d.onclick=e=>{const c=e.target.closest('[data-c]');if(!c)return;d.remove();if(c.dataset.c=='yes')fn()};setTimeout(()=>d.remove(),9000)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ds [data-ds]');if(!b)return;const[k0,k1]=b.dataset.ds.split(':');if(k0!='x'||!['cleandraw','cleanhidden','cleanframe','bv','bt','bb','bbg'].includes(k1))return;e.stopImmediatePropagation();const f=F();if(!f)return;
 if(k1=='cleandraw')confirmBar('Remove all pen strokes in “'+f.nm+'”?',()=>{f.layers=f.layers.filter(l=>!l.dr||l.lk);DSX.RA();DSX.commit();DSX.toast('Drawings cleared')});
 else if(k1=='cleanhidden')confirmBar('Delete hidden layers in this frame?',()=>{f.layers=f.layers.filter(l=>!l.hd);DSX.RA();DSX.commit()});
 else if(k1=='cleanframe')confirmBar('Clear everything unlocked in this frame?',()=>{f.layers=f.layers.filter(l=>l.lk);DSX.select([]);DSX.RA();DSX.commit();DSX.toast('Frame cleared. Undo to restore')});
 else if(['bv','bt','bb','bbg'].includes(k1))blurPreset(k1)},true);
async function blurPreset(k){let L=SEL();if(!L.length){DSX.toast('Select a layer first');return}if(L.some(l=>l.t!='image')){await rasterizeSel();L=SEL()}const l=L.find(x=>x.t=='image');if(!l)return;V.rt.mode='blur';await session(l);blurCopy();const w=RT.cv.width,h=RT.cv.height,m=mk(w,h),mc=m.getContext('2d');
 if(k=='bbg'){mc.fillStyle='#000';mc.fillRect(0,0,w,h)}else if(k=='bv'){const g=mc.createRadialGradient(w/2,h/2,Math.min(w,h)*.25,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');mc.fillStyle=g;mc.fillRect(0,0,w,h)}else{const g=mc.createLinearGradient(0,k=='bt'?0:h,0,k=='bt'?h*.6:h*.4);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');mc.fillStyle=g;mc.fillRect(0,0,w,h)}
 const t=mk(w,h),tc=t.getContext('2d');tc.drawImage(RT.bl,0,0);tc.globalCompositeOperation='destination-in';tc.drawImage(m,0,0);RT.cv.getContext('2d').drawImage(t,0,0);commitStroke();endSession(1);DSX.toast('Blur applied')}
/* ---------- Image tab upgrade: Retouch, cutout, adjust, backdrop ---------- */
const oImg=DP.Image;
const LOOKS=[['Original',{}],['Vivid',{sa:160,ct:110}],['Warm',{sp:25,sa:120,br:104}],['Cool',{hu:200,sa:90}],['Mono',{gr:100}],['Noir',{gr:100,ct:140,br:90}],['Fade',{ct:80,br:112,sa:80}],['Dream',{bl:1,br:110,sa:130}],['Matte',{ct:88,br:108,sa:85,sp:10}],['Cyber',{hu:260,sa:180,ct:115}],['Vintage',{sp:55,ct:92,sa:85,br:104}],['Punch',{ct:135,sa:140}],['Soft',{br:108,ct:90,bl:.6}],['Sunset',{sp:30,hu:340,sa:150}],['Ice',{hu:180,sa:70,br:108}],['B&W hi',{gr:100,ct:170,br:95}]];
const BKD=[['None',null],['White',{t:'solid',c:'#FFFFFF'}],['Cream',{t:'solid',c:'#FAF8F3'}],['Lime',{t:'solid',c:'#D7F36A'}],['Purple',{t:'solid',c:'#9464F5'}],['Orange',{t:'solid',c:'#FF704D'}],['Pink',{t:'solid',c:'#FFB9D0'}],['Sky',{t:'solid',c:'#B9D9FF'}],['Night',{t:'solid',c:'#0A0A0A'}],['Sunset',{t:'linear',c:'#FF704D',c2:'#FFB9D0',a:160}],['Aurora',{t:'linear',c:'#16C79A',c2:'#9464F5',a:135}],['Ocean',{t:'linear',c:'#7CCBFF',c2:'#2D6BFF',a:170}],['Peach',{t:'linear',c:'#FFE3C8',c2:'#FFA17A',a:150}],['Spotlight',{t:'radial',c:'#FFFFFF',c2:'#8A8A92'}]];
DP.Image=l=>{l.ibg=l.ibg||null;const dev=V.dev&&V.dev.id==l.id?V.dev:{br:0,hi:0,sh:0,tp:0,tn:0,vb:0,sp:0,gr:0,vg:0};
 const retouch=grp('Retouch',`<div class="dsbr two">${btn('x:rt:erase','Erase brush','eras')}${btn('x:rt:restore','Restore brush','pen')}</div><div class="dsbr two">${btn('x:cut:smart','Smart cutout','wand')}${btn('x:cut:edge','Remove colour BG','wand')}</div><div class="dsbr two">${btn('x:rt:blur','Blur brush','blur')}${btn('x:rt:glow','Light brush','lt')}</div>`+rng('Cutout strength','__tol',2,80,1,V.tol||28,'','v')+`<div class="dsbr two">${btn('x:feather','Soften edge','blur')}${btn('x:sticker','Sticker outline','star')}</div><div class="dsbr two">${btn('x:crop','Crop shape','fit')}${btn('x:rot90','Rotate 90°','flipH')}</div>`);
 const dv=grp('Adjust',`<div class="dsdev">${[['Exposure','br'],['Highlights','hi'],['Shadows','sh'],['Temperature','tp'],['Tint','tn'],['Vibrance','vb']].map(a=>rng(a[0],'dv.'+a[1],-100,100,1,dev[a[1]])).join('')}${rng('Sharpen','dv.sp',0,100,1,dev.sp)}${rng('Grain','dv.gr',0,100,1,dev.gr)}${rng('Vignette','dv.vg',-100,100,1,dev.vg)}</div><div class="dsbr two">${btn('x:devapply','Apply','check','pri')}${btn('x:devreset','Reset','undo')}</div>`);
 const bk=grp('Background colour',`<div class="dsbk">${BKD.map((a,i)=>`<button data-x="ibg" data-v="${i}" class="${(!a[1]&&!l.ibg)||(a[1]&&l.ibg&&l.ibg.c==a[1].c&&l.ibg.t==a[1].t)?'on':''}" style="background:${a[1]?DSX.fillCSS(Object.assign({o:1,a:135,c2:a[1].c},a[1])):'repeating-conic-gradient(#8884 0 25%,transparent 0 50%) 0 0/10px 10px'}" aria-label="${a[0]}"></button>`).join('')}</div><p class="dshint">Fills transparent areas, great after a cutout.</p>`);
 let h=oImg(l);h=h.replace(/<div class="dscp scroll">[^]*?<\/div>/,`<div class="dscp scroll">${LOOKS.map(a=>`<button data-ds="preset" data-a='${JSON.stringify(a[1])}'>${a[0]}</button>`).join('')}</div>`);
 return retouch+h+dv+bk};
/* image-tab actions */
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#ds [data-x],#ds [data-ds^="x:"]');if(!b)return;const raw=b.dataset.x?null:b.dataset.ds;if(raw){}const a=b.dataset.x;
 if(a=='ibg'){const l=SEL().find(x=>x.t=='image');if(!l)return;const o=BKD[+b.dataset.v][1];l.ibg=o?Object.assign({o:1,a:135,c2:o.c},o):null;DSX.RL(l);DSX.commit();DSX.refresh()}},true);
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#ds [data-ds^="x:"]');if(!b)return;const p=b.dataset.ds.split(':');if(p[0]!='x')return;const k=p[1],m=p[2];if(['cleandraw','cleanhidden','cleanframe','bv','bt','bb','bbg'].includes(k))return;e.stopImmediatePropagation();
 const l=SEL().find(x=>x.t=='image');
 if(k=='rt'){V.rt.mode=m;V.bm=m=='blur'?'blur':m=='glow'?'light':'eraser';V.em='pixels';DSX.openSheet('brush');setBrushTool();DSX.toast(m=='restore'?'Paint over the area to restore':m=='erase'?'Paint to erase the background':m=='blur'?'Paint to blur':'Paint light');return}
 if(!l){DSX.toast('Select an image first');return}
 if(k=='cut'){DSX.toast('Cutting out…');await bake(l);await cutout(l,m);return}
 if(k=='feather'){await bake(l);await edgeOp(l,'soft');return}
 if(k=='sticker'){await bake(l);await sticker(l);return}
 if(k=='rot90'){await bake(l);await rot90(l);return}
 if(k=='crop'){cropSheet(l);return}
 if(k=='devapply'){await devApply(l);return}
 if(k=='devreset'){V.dev=null;endSession(1);DSX.RL(l);DSX.refresh();return}},true);
/* ---------- cutouts ---------- */
async function pixels(l){const im=await DSX.imgCache(l.aid);const c=mk(im.naturalWidth,im.naturalHeight);const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);return{c,x,w:c.width,h:c.height,d:x.getImageData(0,0,c.width,c.height)}}
function finish(l,P,msg){P.x.putImageData(P.d,0,0);endSession(0);const id=newAsset(P.c);l.aid=id;DSX.RL(l);DSX.commit();DSX.refresh();DSX.toast(msg)}
async function cutout(l,mode){const P=await pixels(l),{w,h,d}=P,D8=d.data,tol=V.tol||28;
 const dist=(i,r,g,b)=>Math.hypot(D8[i]-r,D8[i+1]-g,D8[i+2]-b);
 // sample border colours
 const border=[];const step=Math.max(1,Math.floor(Math.max(w,h)/120));for(let x=0;x<w;x+=step){border.push((x)*4);border.push(((h-1)*w+x)*4)}for(let y=0;y<h;y+=step){border.push((y*w)*4);border.push((y*w+w-1)*4)}
 // k-means (k=3) on border colours
 let cs=[border[0],border[Math.floor(border.length/3)],border[Math.floor(border.length*2/3)]].map(i=>[D8[i],D8[i+1],D8[i+2]]);
 for(let it=0;it<6;it++){const acc=cs.map(()=>[0,0,0,0]);border.forEach(i=>{let bi=0,bd=1e9;cs.forEach((c,j)=>{const dd=Math.hypot(D8[i]-c[0],D8[i+1]-c[1],D8[i+2]-c[2]);if(dd<bd){bd=dd;bi=j}});acc[bi][0]+=D8[i];acc[bi][1]+=D8[i+1];acc[bi][2]+=D8[i+2];acc[bi][3]++});cs=cs.map((c,j)=>acc[j][3]?[acc[j][0]/acc[j][3],acc[j][1]/acc[j][3],acc[j][2]/acc[j][3]]:c)}
 const bgDist=i=>Math.min(...cs.map(c=>Math.hypot(D8[i]-c[0],D8[i+1]-c[1],D8[i+2]-c[2])));
 const thr=mode=='smart'?Math.max(18,tol*1.1):tol*1.6;const bgm=new Uint8Array(w*h);// 1=background
 if(mode=='edge'){const st=[];const push=(x,y)=>{const p=y*w+x;if(!bgm[p]&&bgDist(p*4)<thr){bgm[p]=1;st.push(p)}};for(let x=0;x<w;x++){push(x,0);push(x,h-1)}for(let y=0;y<h;y++){push(0,y);push(w-1,y)}
  while(st.length){const p=st.pop(),x=p%w,y=(p/w)|0;if(x>0)push(x-1,y);if(x<w-1)push(x+1,y);if(y>0)push(x,y-1);if(y<h-1)push(x,y+1)}}
 else{ // smart: flood-fill from the border with an adaptive threshold + keep the main subject
  const st=[];const push=(x,y,t)=>{const p=y*w+x;if(!bgm[p]&&bgDist(p*4)<t){bgm[p]=1;st.push(p)}};const t0=thr*1.15;for(let x=0;x<w;x++){push(x,0,t0);push(x,h-1,t0)}for(let y=0;y<h;y++){push(0,y,t0);push(w-1,y,t0)}
  while(st.length){const p=st.pop(),x=p%w,y=(p/w)|0;const q=(nx,ny)=>{const pp=ny*w+nx;if(!bgm[pp]){const i=pp*4,j=p*4;const local=Math.hypot(D8[i]-D8[j],D8[i+1]-D8[j+1],D8[i+2]-D8[j+2]);if(bgDist(i)<t0*1.35&&local<thr*.55){bgm[pp]=1;st.push(pp)}}};if(x>0)q(x-1,y);if(x<w-1)q(x+1,y);if(y>0)q(x,y-1);if(y<h-1)q(x,y+1)}
  // keep largest foreground component; drop specks
  const lab=new Int32Array(w*h);let best=0,bestN=0,n=0;const sizes=[0];for(let p0=0;p0<w*h;p0++){if(bgm[p0]||lab[p0])continue;n++;let cnt=0;const s=[p0];lab[p0]=n;while(s.length){const p=s.pop();cnt++;const x=p%w,y=(p/w)|0;[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].forEach(([nx,ny])=>{if(nx<0||ny<0||nx>=w||ny>=h)return;const pp=ny*w+nx;if(!bgm[pp]&&!lab[pp]){lab[pp]=n;s.push(pp)}})}sizes.push(cnt);if(cnt>bestN){bestN=cnt;best=n}}
  for(let p=0;p<w*h;p++){if(!bgm[p]&&lab[p]!=best&&sizes[lab[p]]<bestN*.18)bgm[p]=1}}
 // alpha with soft edge
 const a=new Float32Array(w*h);for(let p=0;p<w*h;p++)a[p]=bgm[p]?0:1;
 const ac=mk(w,h),ax=ac.getContext('2d'),ai=ax.createImageData(w,h);for(let p=0;p<w*h;p++){ai.data[p*4+3]=a[p]*255}ax.putImageData(ai,0,0);const bc=mk(w,h),bx=bc.getContext('2d');bx.filter=`blur(${Math.max(.6,Math.max(w,h)/900)}px)`;bx.drawImage(ac,0,0);const bd=bx.getImageData(0,0,w,h).data;
 let kept=0;for(let p=0;p<w*h;p++){const al=bd[p*4+3];D8[p*4+3]=Math.round(D8[p*4+3]*(al/255));if(al>128)kept++}
 const ratio=kept/(w*h);finish(l,P,ratio<.02?'Nothing left. Lower the cutout strength and try again':ratio>.97?'Background not found. Try Smart cutout or raise strength':mode=='smart'?'Subject cut out. Fine-tune with the Restore or Erase brush':'Background removed. Fine-tune with the brush')}
async function edgeOp(l,kind){const P=await pixels(l);const{w,h}=P;const ac=mk(w,h);ac.getContext('2d').drawImage(P.c,0,0);const o=mk(w,h),ox=o.getContext('2d');const px=Math.max(1.5,Math.max(w,h)/300);ox.filter=`blur(${px}px)`;ox.drawImage(P.c,0,0);const bd=ox.getImageData(0,0,w,h).data;for(let p=0;p<w*h;p++){const al=bd[p*4+3];if(P.d.data[p*4+3]>0)P.d.data[p*4+3]=Math.min(P.d.data[p*4+3],Math.round(Math.pow(al/255,1.6)*255))}finish(l,P,'Edges softened')}
async function sticker(l){const P=await pixels(l);const pad=Math.round(Math.max(P.w,P.h)*.03),W=P.w+pad*2,H=P.h+pad*2;const c=mk(W,H),x=c.getContext('2d');const sil=mk(W,H),sx=sil.getContext('2d');sx.drawImage(P.c,pad,pad);sx.globalCompositeOperation='source-in';sx.fillStyle='#FFFFFF';sx.fillRect(0,0,W,H);const r=pad*.8;for(let a=0;a<360;a+=15){x.drawImage(sil,Math.cos(a*Math.PI/180)*r,Math.sin(a*Math.PI/180)*r)}x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=pad*.4;x.shadowOffsetY=pad*.15;x.drawImage(sil,0,0);x.shadowColor='transparent';x.drawImage(P.c,pad,pad);
 const kx=l.w/P.w,ky=l.h/P.h;const id=newAsset(c);l.x-=pad*kx;l.y-=pad*ky;l.w=Math.round(W*kx);l.h=Math.round(H*ky);l.aid=id;l.oa=id;DSX.RL(l);DSX.moveOverlay();DSX.commit();DSX.refresh();DSX.toast('Sticker outline added')}
async function rot90(l){const P=await pixels(l);const c=mk(P.h,P.w),x=c.getContext('2d');x.translate(P.h,0);x.rotate(Math.PI/2);x.drawImage(P.c,0,0);const id=newAsset(c);const cx=l.x+l.w/2,cy=l.y+l.h/2;const nw=l.h,nh=l.w;l.w=nw;l.h=nh;l.x=Math.round(cx-nw/2);l.y=Math.round(cy-nh/2);l.aid=id;l.oa=id;DSX.RL(l);DSX.moveOverlay();DSX.commit();DSX.refresh()}
function cropSheet(l){V.crop=l.id;DSX.toast('Pick a shape. Use Zoom and Pan to place the photo inside it');const ar=[[1,1],[4,5],[3,4],[16,9],[9,16],[3,2]];const f=frameOf(l.id);const old=document.getElementById('dscropbar');if(old)old.remove();const d=document.createElement('div');d.id='dscropbar';d.className='dsfloat';d.innerHTML=`<b>Crop</b>${ar.map((a,i)=>`<button data-i="${i}">${a[0]}:${a[1]}</button>`).join('')}<button data-i="x">${ico('x',14)}</button>`;$('#ds').appendChild(d);d.onclick=ev=>{const bt=ev.target.closest('button');if(!bt)return;if(bt.dataset.i=='x'){d.remove();return}const r=ar[+bt.dataset.i];const cx=l.x+l.w/2,cy=l.y+l.h/2;const area=l.w*l.h;const nh=Math.sqrt(area*r[1]/r[0]),nw=nh*r[0]/r[1];l.w=Math.round(nw);l.h=Math.round(nh);l.x=Math.round(cx-l.w/2);l.y=Math.round(cy-l.h/2);l.fit='cover';DSX.RL(l);DSX.moveOverlay();DSX.commit();DSX.refresh()}}
/* ---------- develop (adjustments) ---------- */
V.dev=null;
function devRun(src,p,dst){const w=src.width,h=src.height,sx=src.getContext('2d'),id=sx.getImageData(0,0,w,h),dx=dst.getContext('2d');const d=id.data;const ex=p.br/100*.8,hi=p.hi/100,sh=p.sh/100,tp=p.tp/100,tn=p.tn/100,vb=p.vb/100,gr=p.gr/100,vg=p.vg/100;
 let blurred=null;if(p.sp>0){const bc=mk(w,h),bx=bc.getContext('2d');bx.filter='blur(2px)';bx.drawImage(src,0,0);blurred=bx.getImageData(0,0,w,h).data}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]==0)continue;let r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255;
  r*=1+ex;g*=1+ex;b*=1+ex;const L=.299*r+.587*g+.114*b;
  if(hi)(()=>{const k=Math.max(0,(L-.5)*2)*hi*.5;r+=k;g+=k;b+=k})();if(sh)(()=>{const k=Math.max(0,(.5-L)*2)*sh*.5;r+=k;g+=k;b+=k})();
  r+=tp*.12;b-=tp*.12;g+=tn*.08;r-=tn*.04;b-=tn*.04;
  if(vb){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),s=mx-mn,k=(1-s)*vb;const av=(r+g+b)/3;r+=(r-av)*k;g+=(g-av)*k;b+=(b-av)*k}
  if(blurred){const k=p.sp/100*1.6;r+=(r-blurred[i]/255)*k;g+=(g-blurred[i+1]/255)*k;b+=(b-blurred[i+2]/255)*k}
  if(vg){const dx2=(x/w-.5)*2,dy2=(y/h-.5)*2,dd=Math.min(1,Math.hypot(dx2,dy2)/1.41);const k=-vg*Math.pow(dd,2.2)*.8;r+=k;g+=k;b+=k}
  if(gr){const n=(Math.random()-.5)*gr*.35;r+=n;g+=n;b+=n}
  d[i]=clamp(r*255,0,255);d[i+1]=clamp(g*255,0,255);d[i+2]=clamp(b*255,0,255)}
 dx.putImageData(id,0,0)}
let devT=0,devPrev=null;
async function devPreview(l){const im=await DSX.imgCache(l.aid);if(!im)return;const holder=$(`.dsl[data-l="${l.id}"] .dsi`);if(!holder)return;const sc=Math.min(1,640/Math.max(im.naturalWidth,im.naturalHeight));const s=mk(im.naturalWidth*sc,im.naturalHeight*sc);s.getContext('2d').drawImage(im,0,0,s.width,s.height);const out=mk(s.width,s.height);devRun(s,V.dev,out);out.className='dsrt';out.style.cssText=`position:absolute;inset:0;width:100%;height:100%;filter:${DSX.imgFilter(l.flt)};pointer-events:none`;if(devPrev)devPrev.remove();devPrev=out;const img=holder.querySelector('img');if(img)img.style.visibility='hidden';holder.appendChild(out)}
async function devApply(l){const d=V.dev;if(!d||!Object.values(d).some(v=>v&&typeof v=='number')){DSX.toast('Move a slider first');return}await bake(l);const P=await pixels(l);const out=mk(P.w,P.h);devRun(P.c,d,out);const id=newAsset(out);l.aid=id;V.dev=null;if(devPrev){devPrev.remove();devPrev=null}DSX.RL(l);DSX.commit();DSX.refresh();DSX.toast('Adjustments applied')}
document.addEventListener('input',e=>{const el=e.target;if(!el.dataset||!el.dataset.k||!el.dataset.k.startsWith('dv.'))return;e.stopImmediatePropagation();const l=SEL().find(x=>x.t=='image');if(!l)return;if(!V.dev||V.dev.id!=l.id)V.dev={id:l.id,br:0,hi:0,sh:0,tp:0,tn:0,vb:0,sp:0,gr:0,vg:0};V.dev[el.dataset.k.slice(3)]=parseFloat(el.value);const out=el.nextElementSibling;if(out)out.textContent=el.value;clearTimeout(devT);devT=setTimeout(()=>devPreview(l),40)},true);
document.addEventListener('change',e=>{const el=e.target;if(el.dataset&&el.dataset.k&&el.dataset.k.startsWith('dv.'))e.stopImmediatePropagation()},true);
/* leave retouch session when selection / tool changes */
const oSel=DSX.select;DSX.select=(ids,k)=>{if(RT.on&&RT.l&&!(ids||[]).includes(RT.l.id))endSession(1);if(devPrev&&(!V.dev||!(ids||[]).includes(V.dev.id))){devPrev.remove();devPrev=null;V.dev=null;const l=SEL()[0];}return oSel(ids,k)};
const oTool=DSX.setTool;DSX.setTool=t=>{if(!['retouch'].includes(t)&&RT.on)endSession(1);const r=oTool(t);hideRing();return r};
/* remove-BG button (old rmbg) upgrade: smart */
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#ds [data-ds="rmbg"]');if(!b)return;e.stopImmediatePropagation();const l=SEL().find(x=>x.t=='image');if(!l){DSX.toast('Select an image first');return}DSX.toast('Cutting out…');await bake(l);await cutout(l,'smart')},true);
X4.cutout=async(l,m)=>{await bake(l);await cutout(l,m||'smart')};X4.bake=bake;
})();

/* ===== v27 layer C — Assets & Marketplace, Plixie agent, font packs, Design Health, Remix scan ===== */
(function(){
const {D,V,uid,esc,clamp,rnd,F,frameOf,LAY,SEL,$,$$}=DSX;
const {rng,num,col,chips,tog,sel,sw,grp,btn}=DSX.ui,ico=DSX.ico,SHEETS=DSX.SHEETS,AFTER=DSX.AFTER,DP=DSX.DP,X4=DSX.X4,IC=DSX.IC;
const XH=()=>window.XH||{};const glyph=g=>XH().svg?XH().svg(g):'';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const catImg=()=>PXI('create');
/* persistence: IndexedDB for assets (big) and fonts (blobs) */
const idb=(()=>{let p=null;const open=()=>p||(p=new Promise((res,rej)=>{try{const r=indexedDB.open('templix_ds',1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('fonts'))d.createObjectStore('fonts',{keyPath:'id'});if(!d.objectStoreNames.contains('assets'))d.createObjectStore('assets')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}}));
 const tx=(st,m,fn)=>open().then(db=>new Promise((res,rej)=>{const t=db.transaction(st,m),s=t.objectStore(st),q=fn(s);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})).catch(()=>null);
 return{put:(st,v,k)=>tx(st,'readwrite',s=>k!=null?s.put(v,k):s.put(v)),all:st=>tx(st,'readonly',s=>s.getAll()),keys:st=>tx(st,'readonly',s=>s.getAllKeys()),del:(st,k)=>tx(st,'readwrite',s=>s.delete(k))}})();
X4.idb=idb;
/* assets → IDB so big images survive reloads */
const used=()=>{const u=new Set();D.frames.forEach(f=>{if(f.bg&&f.bg.aid)u.add(f.bg.aid);if(f.bg&&f.bg.pid)u.add(f.bg.pid);f.layers.forEach(l=>{if(l.aid)u.add(l.aid);if(l.oa)u.add(l.oa);if(l.fl&&l.fl.aid)u.add(l.fl.aid);if(l.fl&&l.fl.pid)u.add(l.fl.pid)})});return u};
const saved=new Set();
const oSave=DSX.save;DSX.save=()=>{oSave();const u=used();u.forEach(id=>{if(!saved.has(id)&&D.assets[id]){saved.add(id);idb.put('assets',D.assets[id],id)}})};
X4.restoreAssets=async()=>{const keys=await idb.keys('assets');if(!keys)return;let n=0;for(const k of keys){if(!D.assets[k]){const v=await idb.put('assets',null,null).catch(()=>0);}}
 const db=await new Promise(r=>{const q=indexedDB.open('templix_ds',1);q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)});if(!db)return;await new Promise(res=>{const t=db.transaction('assets','readonly'),s=t.objectStore('assets'),c=s.openCursor();c.onsuccess=()=>{const cur=c.result;if(cur){if(!D.assets[cur.key]){D.assets[cur.key]=cur.value;n++}saved.add(cur.key);cur.continue()}};t.oncomplete=res;t.onerror=res});if(n){DSX.RA()}};
/* ================= FONT PACKS ================= */
const FP={fonts:[],fams:{}};
const styleOf=s=>{s=(s||'').toLowerCase();const it=/italic|oblique/.test(s)?1:0;let w=400;if(/thin|hairline/.test(s))w=100;else if(/extra ?light|ultra ?light/.test(s))w=200;else if(/light/.test(s))w=300;else if(/semi ?bold|demi/.test(s))w=600;else if(/extra ?bold|ultra ?bold|heavy/.test(s))w=800;else if(/black/.test(s))w=900;else if(/bold/.test(s))w=700;else if(/medium/.test(s))w=500;return{w,it}};
function nameTable(buf){try{const v=new DataView(buf);let off=0;if(v.getUint32(0)==0x74746366)off=v.getUint32(12);const n=v.getUint16(off+4);let nt=null;for(let i=0;i<n;i++){const p=off+12+i*16;if(String.fromCharCode(v.getUint8(p),v.getUint8(p+1),v.getUint8(p+2),v.getUint8(p+3))=='name'){nt=[v.getUint32(p+8),v.getUint32(p+12)];break}}if(!nt)return null;const base=nt[0],cnt=v.getUint16(base+2),so=v.getUint16(base+4),out={};for(let i=0;i<cnt;i++){const p=base+6+i*12,pid=v.getUint16(p),id=v.getUint16(p+6),len=v.getUint16(p+8),o=v.getUint16(p+10);if(![1,2,16,17].includes(id)||out[id])continue;let s='';if(pid==3||pid==0){for(let j=0;j<len;j+=2)s+=String.fromCharCode(v.getUint16(base+so+o+j))}else{for(let j=0;j<len;j++)s+=String.fromCharCode(v.getUint8(base+so+o+j))}out[id]=s}return{fam:out[16]||out[1],sub:out[17]||out[2]}}catch(e){return null}}
async function inflateRaw(u8){const ds=new DecompressionStream('deflate-raw');const w=ds.writable.getWriter();w.write(u8);w.close();return new Uint8Array(await new Response(ds.readable).arrayBuffer())}
async function unzip(buf){const u=new Uint8Array(buf),v=new DataView(buf);let e=u.length-22;while(e>=0&&v.getUint32(e,true)!=0x06054b50)e--;if(e<0)throw new Error('Not a zip');const n=v.getUint16(e+10,true);let p=v.getUint32(e+16,true);const out=[];
 for(let i=0;i<n;i++){if(v.getUint32(p,true)!=0x02014b50)break;const meth=v.getUint16(p+10,true),csz=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),el=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lo=v.getUint32(p+42,true);const name=new TextDecoder().decode(u.subarray(p+46,p+46+nl));p+=46+nl+el+cl;
  if(/\/$/.test(name)||/__MACOSX|\/\./.test(name))continue;if(!/\.(ttf|otf|woff2?|ttc)$/i.test(name))continue;const lnl=v.getUint16(lo+26,true),lel=v.getUint16(lo+28,true),ds=lo+30+lnl+lel;const raw=u.subarray(ds,ds+csz);let data=raw;if(meth==8)data=await inflateRaw(raw);else if(meth!=0)continue;out.push({name:name.split('/').pop(),buf:data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength)})}return out}
const reg=async(rec)=>{try{const ff=new FontFace(rec.fam,rec.buf,{weight:String(rec.w),style:rec.it?'italic':'normal'});await ff.load();ff.__up=1;document.fonts.add(ff);return 1}catch(e){return 0}};
async function addFontFiles(files){let added=0,skipped=0;const fams=new Set();const items=[];
 for(const f of files){const nm=f.name||'';if(/\.zip$/i.test(nm)||f.type=='application/zip'||f.type=='application/x-zip-compressed'){try{const z=await unzip(await f.arrayBuffer());z.forEach(x=>items.push(x))}catch(e){skipped++}}else if(/\.(ttf|otf|woff2?|ttc)$/i.test(nm))items.push({name:nm,buf:await f.arrayBuffer()});else skipped++}
 for(const it of items){let fam,sub;const t=/\.(ttf|otf|ttc)$/i.test(it.name)?nameTable(it.buf):null;const base=it.name.replace(/\.[^.]+$/,'');if(t&&t.fam){fam=t.fam;sub=t.sub||''}else{const m=base.split(/[-_ ](?=[A-Z0-9]|[a-z]+$)/);fam=(m[0]||base).replace(/([a-z])([A-Z])/g,'$1 $2');sub=base.slice((m[0]||'').length)||'Regular'}
  const st=styleOf(sub+' '+base);const rec={id:fam+'|'+st.w+'|'+st.it,fam,w:st.w,it:st.it,file:it.name,buf:it.buf};if(FP.fonts.find(x=>x.id==rec.id)){skipped++;continue}
  if(await reg(rec)){FP.fonts.push(rec);await idb.put('fonts',rec);fams.add(fam);added++}else skipped++}
 X4.myFontsChanged();return{added,skipped,fams:[...fams]}}
DSX.myFonts=()=>[...new Set(FP.fonts.map(f=>f.fam))].sort();
X4.myFontsChanged=()=>{if(V.sheet=='fonts'){DSX.fontList()}if(V.sheet=='market')DSX.refresh()};
X4.loadFonts=async()=>{const all=await idb.all('fonts');if(!all)return;for(const r of all){if(!FP.fonts.find(x=>x.id==r.id)){if(await reg(r))FP.fonts.push(r)}}X4.myFontsChanged()};
document.addEventListener('change',async e=>{const el=e.target;if(!el||el.id!='dsfont')return;e.stopImmediatePropagation();const fs=[...el.files];el.value='';if(!fs.length)return;DSX.toast('Importing fonts…');const r=await addFontFiles(fs);
 if(r.added){DSX.toast(r.fams.length==1?'Added “'+r.fams[0]+'”. Saved to My fonts':'Added '+r.fams.length+' font families ('+r.added+' styles). Saved to My fonts');DSX.fontStore.c='mine';const t=SEL().filter(l=>l.t=='text')[0];if(r.fams.length==1&&t){DSX.useFont(r.fams[0])}if(V.sheet=='fonts')DSX.refresh()}else DSX.toast('No usable fonts found in that file'+(r.skipped?' ('+r.skipped+' skipped)':''))},true);
/* ================= MARKETPLACE + ASSETS ================= */
V.mk=V.mk||{tab:'market',cat:'Templates',q:'',acat:'Plugins',aq:'',st:{}};
const MCATS=[['Templates','pkg'],['Plugins','wand'],['Photos','img'],['Icons','star'],['Fonts','text'],['Web','globe']];
const ACATS=['Plugins','Templates','Uploads','Fonts','Colours'];
const catsT=()=>(XH().CATS||[]).filter(c=>c[2]=='T'),catsP=()=>(XH().CATS||[]).filter(c=>c[2]=='P');
const instP=()=>{const X=XH().X;return new Set([...(X?X.pl:[]),...D.res.plug])};
const plugList=()=>{const X=XH().X;const ids=[...new Set([...(X?X.pl:[]),...D.res.plug])];return ids.map(id=>XH().plug&&XH().plug(id)).filter(Boolean)};
const online=()=>navigator.onLine!==false;
const SAFE=[['Dribbble','https://dribbble.com/search/','Shots & UI inspiration'],['Behance','https://www.behance.net/search/projects?search=','Design projects'],['Figma Community','https://www.figma.com/community/search?resource_type=mixed&q=','Files & plugins'],['Unsplash','https://unsplash.com/s/photos/','Free photos'],['Pexels','https://www.pexels.com/search/','Free photos & video'],['Google Fonts','https://fonts.google.com/?query=','Open-source fonts'],['Iconify','https://icon-sets.iconify.design/?query=','Open-source icons']];
function seg(){return `<div class="dsseg"><button class="${V.mk.tab=='assets'?'on':''}" data-x="mktab" data-v="assets">${ico('folder',16)}Assets</button><button class="${V.mk.tab=='market'?'on':''}" data-x="mktab" data-v="market">${ico('globe',16)}Marketplace</button></div>`}
const searchBar=(ph,val)=>`<div class="dssrch">${ico('search',16)}<input id="dsmq" placeholder="${ph}" value="${esc(val)}" autocomplete="off" enterkeyhint="search"><button data-x="mkclr" aria-label="Clear" class="${val?'':'h'}">${ico('x',14)}</button></div>`;
const tplCard=(it,inAssets)=>{const has=D.res.tpl.find(t=>t.id==it.id);return `<div class="dsrc ${V.newRes==it.id?'new':''}" style="--c:${it.col}"><div class="gl">${glyph(it.g)}</div><b>${esc(it.n)}</b><small>${esc(it.by||'Templix')}</small><div class="ac">${inAssets?`<button data-ds="tplnew" data-a="${it.id}">New frame</button><button data-ds="tplapply" data-a="${it.id}">Apply</button>`:`<button data-x="mkadd" data-id="${it.id}" class="${has?'dn':''}">${has?'Added':'Add'}</button><button data-x="mkuse" data-id="${it.id}">Use</button>`}</div></div>`};
const plugCard=(c,has)=>`<div class="dspc" style="--c:${c[3]}"><span class="gl">${glyph(c[4])}</span><span class="tx"><b>${esc(c[1])}${c[0]=='plixie'?'<em>Agent</em>':''}</b><small>${esc(c[6]||'')}</small></span><button data-x="mkaddp" data-id="p:${c[0]}" class="${has?'dn':''}">${has?'Added':'Add'}</button></div>`;
const loadingEl=t=>`<div class="dsld"><i></i><i></i><i></i><span>${t}</span></div>`;
const offlineEl=(t)=>`<div class="dsemp"><b>Can’t reach the internet</b><p>${t||'Check your connection and try again.'}</p>${btn('x:mkretry','Try again','undo')}</div>`;
SHEETS.market=()=>{const M=V.mk;let h=seg();
 if(M.tab=='assets'){h+=searchBar('Search your assets…',M.aq)+`<div class="dscp scroll">${ACATS.map(c=>`<button class="${M.acat==c?'on':''}" data-x="acat" data-v="${c}">${c}</button>`).join('')}</div>`;const q=M.aq.trim().toLowerCase();
  if(M.acat=='Plugins'){let P=plugList();if(q)P=P.filter(p=>(p.n+' '+(p.d||'')).toLowerCase().includes(q));
   h+=P.length?`<div class="dspl">${P.map(p=>p.cat=='plixie'?`<button class="plx ${V.newRes==p.id?'new':''}" data-x="plixie" style="--c:${p.col}"><span class="gl">${catImg()?`<img src="${catImg()}" alt="">`:glyph(p.g)}</span><span><b>Plixie<em>Agent</em></b><small>Your design helper. Reviews, options, references, and hands-on edits.</small></span>${ico('chev',16)}</button>`:`<button class="${V.newRes==p.id?'new':''}" data-ds="plug" data-a="${p.cat}" style="--c:${p.col}"><span class="gl">${glyph(p.g)}</span><span><b>${esc(p.n)}</b><small>${esc((p.d||'').slice(0,52))}</small></span>${ico('chev',16)}</button>`).join('')}</div>`:`<div class="dsemp"><b>No plugins</b><p>Open the Marketplace to add some.</p>${btn('x:gomk','Browse marketplace','globe')}</div>`;h+=`<div class="dsbr">${btn('x:gomk','Find more plugins','globe')}</div>`}
  else if(M.acat=='Templates'){let L=D.res.tpl;if(q)L=L.filter(t=>t.n.toLowerCase().includes(q));h+=L.length?`<div class="dsrg">${L.map(t=>tplCard(t,1)).join('')}</div>`:`<div class="dsemp"><b>${q?'No matches':'No templates yet'}</b><p>${q?'Try another word.':'Add some from the Marketplace. They land here ready to use.'}</p>${btn('x:gomk','Browse templates','globe')}</div>`}
  else if(M.acat=='Uploads'){const k=Object.keys(D.assets).filter(a=>used().has(a));h+=`<div class="dsbr">${btn('upload','Upload image','up2')}${btn('importproj','Import project','up2')}</div>`+(k.length?`<div class="dsas">${k.map(a=>`<button data-ds="useasset" data-a="${a}"><img src="${D.assets[a]}" alt=""></button>`).join('')}</div>`:'<div class="dsemp"><b>No uploads yet</b><p>Images you add to the canvas are kept here for reuse.</p></div>')}
  else if(M.acat=='Fonts'){const fams=DSX.myFonts().filter(f=>!q||f.toLowerCase().includes(q));h+=`<div class="dsbr">${btn('upfont','Upload font pack','up2')}${btn('sheet:fonts','Browse Google Fonts','text')}</div><p class="dshint">Upload font files or a .zip pack you downloaded. It is saved on this device and ready next time.</p>`+(fams.length?`<div class="dsmf">${fams.map(f=>`<button data-ds="usefont" data-a="${esc(f)}"><span style="font-family:'${f}'">${esc(f)}</span><small>${FP.fonts.filter(x=>x.fam==f).length} style${FP.fonts.filter(x=>x.fam==f).length>1?'s':''}</small></button>`).join('')}</div>`:'<div class="dsemp"><b>No fonts uploaded</b></div>')}
  else h+=grp('Document colours',`<div class="dssw big">${D.colors.map(c=>`<button data-ds="usecolour" data-a="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`)+grp('Text styles',D.tstyles.length?`<div class="dstp">${D.tstyles.map((a,i)=>`<button data-ds="textsty" data-a="${i}" style="font-family:'${a.ff}';font-weight:${a.fw}">${esc(a.ff)} ${a.fs}</button>`).join('')}</div>`:'<p class="dshint">Select text, open Arrange → Save text style.</p>')}
 else{h+=searchBar(M.cat=='Templates'?'Search templates…':M.cat=='Plugins'?'Search plugins…':M.cat=='Photos'?'Search free photos online…':M.cat=='Icons'?'Search icons & graphics online…':M.cat=='Fonts'?'Search fonts…':'Search the web…',M.q)+`<div class="dscp scroll mkc">${MCATS.map(c=>`<button class="${M.cat==c[0]?'on':''}" data-x="mcat" data-v="${c[0]}">${ico(c[1],15)}${c[0]}</button>`).join('')}</div><div id="dsmk"></div>`}
 return h};
const TITL=()=>V.mk.tab=='assets'?'Assets':'Marketplace';
async function mkLoad(){const M=V.mk,host=$('#dsmk');if(!host)return;const q=M.q.trim();
 if(M.cat=='Templates'){const cs=catsT();const sc=M.tc||'all';let items=[];cs.forEach(c=>{if(sc=='all'||sc==c[0])items=items.concat(XH().itemsOf(c[0]))});if(q)items=items.filter(i=>(i.n+' '+i.d+' '+i.cat).toLowerCase().includes(q.toLowerCase()));
  host.innerHTML=`<div class="dscp scroll sub"><button class="${sc=='all'?'on':''}" data-x="tcat" data-v="all">All</button>${cs.map(c=>`<button class="${sc==c[0]?'on':''}" data-x="tcat" data-v="${c[0]}">${esc(c[1])}</button>`).join('')}</div>`+(items.length?`<div class="dsrg">${items.slice(0,60).map(i=>tplCard(i,0)).join('')}</div>`:'<div class="dsemp"><b>No matches</b><p>Try another word or category.</p></div>')}
 else if(M.cat=='Plugins'){const inst=instP();let ps=catsP();if(q)ps=ps.filter(c=>(c[1]+' '+(c[6]||'')).toLowerCase().includes(q.toLowerCase()));host.innerHTML=ps.length?`<div class="dspls">${ps.map(c=>plugCard(c,inst.has('p:'+c[0]))).join('')}</div>`:'<div class="dsemp"><b>No matches</b></div>'}
 else if(M.cat=='Photos'){if(!online()){host.innerHTML=offlineEl('Free photo search needs a connection.');return}const key='ph:'+(q||'trending');host.innerHTML=loadingEl('Searching free photos…');
  try{const r=await fetch(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q||'background texture')}&page_size=24&license_type=commercial&mature=false&category=photograph`);if(!r.ok)throw 0;const j=await r.json();if(M.cat!='Photos'||$('#dsmk')!==host)return;host.innerHTML=j.results&&j.results.length?`<p class="dshint">Free to use photos from Openverse. The licence is saved in the layer name.</p><div class="dsph">${j.results.map(p=>`<button data-x="mkphoto" data-id="${p.id}" data-by="${esc(p.creator||'Unknown')}" data-lic="${esc((p.license||'').toUpperCase())}" data-t="${esc(p.title||'Photo')}"><img src="${p.thumbnail||p.url}" alt="${esc(p.title||'')}" loading="lazy"><small>${esc((p.license||'').toUpperCase())}</small></button>`).join('')}</div>`:'<div class="dsemp"><b>No photos found</b><p>Try a different word.</p></div>'}catch(e){host.innerHTML=offlineEl('Couldn’t reach the photo service.')}}
 else if(M.cat=='Icons'){if(!online()){host.innerHTML=offlineEl('Icon search needs a connection.');return}host.innerHTML=loadingEl('Searching icons…');
  try{const r=await fetch(`https://api.iconify.design/search?query=${encodeURIComponent(q||'star')}&limit=48&prefixes=lucide,tabler,mdi,ph,fluent-emoji,twemoji,noto`);if(!r.ok)throw 0;const j=await r.json();if(M.cat!='Icons'||$('#dsmk')!==host)return;host.innerHTML=j.icons&&j.icons.length?`<p class="dshint">Open-source icons from Iconify.</p><div class="dsic">${j.icons.map(n=>{const[p,nm]=n.split(':');return `<button data-x="mkicon" data-n="${n}" aria-label="${nm}"><img src="https://api.iconify.design/${p}/${nm}.svg?color=%23ffffff&height=28" alt="" loading="lazy"></button>`}).join('')}</div>`:'<div class="dsemp"><b>No icons found</b></div>'}catch(e){host.innerHTML=offlineEl('Couldn’t reach the icon service.')}}
 else if(M.cat=='Fonts'){let L=(window.DSX&&DSX.GFLIST?DSX.GFLIST():[]);const mine=DSX.myFonts();host.innerHTML=`<div class="dsbr">${btn('upfont','Upload font pack','up2')}${btn('sheet:fonts','Browse all Google Fonts','text')}</div><p class="dshint">${mine.length?mine.length+' of your own font famil'+(mine.length>1?'ies are':'y is')+' saved.':'Add any downloaded font pack (.zip, .ttf, .otf, .woff). It stays in Templix.'}</p>`}
 else{const t=q;host.innerHTML=`<p class="dshint">These open in your browser. Nothing is added to Templix until you save it and upload it here.</p><div class="dswb">${SAFE.map(s=>`<button data-x="web" data-u="${s[1]}" data-n="${s[0]}"><b>${s[0]}</b><small>${s[2]}</small>${ico('chev',16)}</button>`).join('')}</div>`}}
AFTER.market=()=>{$('#dstitle').textContent=TITL();$('#ds').classList.add('big');const i=$('#dsmq');if(i&&!i.__b){i.__b=1;let t=0;i.addEventListener('input',()=>{const k=V.mk.tab=='assets'?'aq':'q';V.mk[k]=i.value;const c=i.nextElementSibling;if(c)c.classList.toggle('h',!i.value);clearTimeout(t);t=setTimeout(()=>{if(V.mk.tab=='assets'){const y=$('#dsbd').scrollTop;const f=document.activeElement===i;DSX.refresh();const n=$('#dsmq');if(n&&f){n.focus();n.setSelectionRange(n.value.length,n.value.length)}}else mkLoad()},V.mk.cat=='Photos'||V.mk.cat=='Icons'?450:120)})}
 if(V.mk.tab=='market')mkLoad()};
SHEETS.res=()=>{V.mk.tab='assets';return SHEETS.market()};AFTER.res=AFTER.market;
/* market router */
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#ds [data-x],#ds [data-ds^="x:"]');if(!b)return;const a=b.dataset.x,v=b.dataset.v,id=b.dataset.id;const M=V.mk;
 if(!a&&b.dataset.ds){const[k0,k1]=b.dataset.ds.split(':');if(k0!='x')return;if(k1=='gomk'){e.stopImmediatePropagation();M.tab='market';DSX.refresh();return}if(k1=='mkretry'){e.stopImmediatePropagation();DSX.refresh();return}return}
 if(a=='mktab'){M.tab=v;DSX.refresh()}
 else if(a=='mcat'){M.cat=v;M.q='';DSX.refresh()}
 else if(a=='acat'){M.acat=v;M.aq='';DSX.refresh()}
 else if(a=='tcat'){M.tc=v;mkLoad();$$('.dscp.sub button').forEach(x=>x.classList.toggle('on',x.dataset.v==v))}
 else if(a=='mkclr'){const i=$('#dsmq');if(i){i.value='';i.dispatchEvent(new Event('input'))}}
 else if(a=='mkadd'){const it=XH().find(id);DSX.addResource(it);V.tab.res='Templates';DSX.toast('Added to Assets');b.textContent='Added';b.classList.add('dn')}
 else if(a=='mkuse'){const it=XH().find(id);DSX.addResource(it);if(!F())DSX.newFrameAt(1080,1350);DSX.insertTpl(it,'new');DSX.toast('Added to Assets and placed on the canvas');DSX.closeSheet()}
 else if(a=='mkaddp'){const c=XH().find(id);if(c){DSX.addResource(c);b.textContent='Added';b.classList.add('dn');DSX.toast(c.n+' added to Assets')}}
 else if(a=='mkphoto'){try{DSX.toast('Adding photo…');const r=await fetch(`https://api.openverse.org/v1/images/${id}/thumb/`);if(!r.ok)throw 0;const bl=await r.blob();const src=await new Promise(rs=>{const fr=new FileReader();fr.onload=()=>rs(fr.result);fr.readAsDataURL(bl)});if(!F())DSX.newFrameAt(1080,1350);await DSX.addImage(src,{nm:b.dataset.t.slice(0,28)+' · '+b.dataset.by.slice(0,20)+' ('+b.dataset.lic+')'});DSX.toast('Photo added. Licence: '+b.dataset.lic)}catch(x){DSX.toast('Couldn’t load that photo')}}
 else if(a=='mkicon'){try{const r=await fetch(`https://api.iconify.design/${b.dataset.n.replace(':','/')}.svg?height=256`);if(!r.ok)throw 0;let t=await r.text();if(!/currentColor/.test(t)&&!/fill=/.test(t)){}t=t.replace(/currentColor/g,'#FAF8F3');const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(t);if(!F())DSX.newFrameAt(1080,1350);await DSX.addImage(src,{nm:b.dataset.n});DSX.toast('Icon added')}catch(x){DSX.toast('Couldn’t load that icon')}}
 else if(a=='web'){const q=encodeURIComponent((M.q||'').trim()||'design');const url=b.dataset.u+q;confirmLeave(b.dataset.n,url)}
 else if(a=='plixie'){openPlixie()}
 else if(a=='cleanup'){}},true);
function confirmLeave(n,url){const old=$('#dsconf');if(old)old.remove();const d=document.createElement('div');d.id='dsconf';d.innerHTML=`<span>Open ${esc(n)} in your browser?</span><button data-c="no">Stay</button><button data-c="yes" class="pri">Open</button>`;$('#ds').appendChild(d);d.onclick=e=>{const c=e.target.closest('[data-c]');if(!c)return;d.remove();if(c.dataset.c=='yes')window.open(url,'_blank','noopener,noreferrer')};setTimeout(()=>d.remove(),9000)}
/* ================= DESIGN HEALTH (our answer to the problem every tool has) ================= */
const HL={issues:[],ok:1,t:0,run:0};X4.HL=HL;
const hexOf=(c,fb)=>/^#[0-9a-f]{6}$/i.test(c||'')?c:fb;
const textHex=l=>{const f=l.fl;if(f.t=='solid')return f.c;const s=DSX.stopsOf(f);return s[Math.floor(s.length/2)].c};
async function runHealth(){const my=++HL.run;const issues=[];const frames=D.frames.slice(0,10);
 for(const f of frames){const texts=f.layers.filter(l=>l.t=='text'&&!l.hd);const imgs=f.layers.filter(l=>l.t=='image'&&!l.hd);
  if(texts.length){const clone=JSON.parse(JSON.stringify(f));clone.layers.forEach(l=>{if(l.t=='text')l.hd=1});const sc=Math.min(.3,360/Math.max(f.w,f.h));let cv;try{cv=await DSX.frameCanvas(clone,sc)}catch(e){cv=null}
   if(my!=HL.run)return;
   texts.forEach(l=>{if(l.tb&&l.tb.on&&(l.tb.o==null||l.tb.o>.5)){var bg=hexOf(l.tb.c,'#FFFFFF')}else if(cv){const x=Math.floor(clamp(l.x*sc,0,cv.width-2)),y=Math.floor(clamp(l.y*sc,0,cv.height-2)),w=Math.max(1,Math.min(cv.width-x,Math.floor(l.w*sc))),h=Math.max(1,Math.min(cv.height-y,Math.floor(l.h*sc)));const d=cv.getContext('2d').getImageData(x,y,w,h).data;let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4){if(d[i+3]<20)continue;r+=d[i];g+=d[i+1];b+=d[i+2];n++}bg=n?DSX.col.r2h(r/n,g/n,b/n):(D.canvas.bg)}else bg='#FFFFFF';
    const fg=hexOf(textHex(l),'#000000');const op=l.fl.o==null?1:l.fl.o;const eff=op<1?DSX.col.r2h(...DSX.col.h2r(fg).map((v,i)=>v*op+DSX.col.h2r(bg)[i]*(1-op))):fg;const ratio=DSX.col.contrast(eff,bg);const large=l.fs>=24||(l.fs>=19&&l.fw>=700);const need=large?3:4.5;
    if(ratio<need)issues.push({k:'contrast',sev:2,fid:f.id,lid:l.id,msg:`“${(l.tx||'').slice(0,22)}” is hard to read (contrast ${ratio.toFixed(1)}:1, needs ${need}:1)`,fix:()=>{const dk=DSX.col.contrast('#0A0A0A',bg),lt=DSX.col.contrast('#FFFFFF',bg);l.fl.t='solid';l.fl.stops=null;l.fl.o=1;l.fl.c=dk>=lt?'#0A0A0A':'#FFFFFF';DSX.RL(l)},label:'Fix colour'});
    const minFs=f.w<=1000&&f.h/f.w>1.5?Math.max(12,f.w*.018):Math.max(11,f.w*.012);if(l.fs<minFs)issues.push({k:'small',sev:1,fid:f.id,lid:l.id,msg:`“${(l.tx||'').slice(0,22)}” is very small (${l.fs}px)`,fix:()=>{l.fs=Math.ceil(minFs);DSX.RL(l);DSX.measureText(f,l)},label:'Enlarge'});
    const tall=f.h/f.w>=1.7;if(tall){const top=f.h*.12,bot=f.h*.8;if(l.y<top||l.y+l.h>bot)issues.push({k:'safe',sev:1,fid:f.id,lid:l.id,msg:`“${(l.tx||'').slice(0,22)}” sits in the area apps cover on stories`,fix:()=>{if(l.y<top)l.y=Math.round(top);else l.y=Math.round(bot-l.h);DSX.RL(l)},label:'Move into safe area'})}});}
  f.layers.forEach(l=>{if(l.hd)return;const cx=l.x+l.w/2,cy=l.y+l.h/2;const out=Math.max(0,-l.x)+Math.max(0,l.x+l.w-f.w);if(l.t!='image'&&l.w<f.w*1.5&&l.h<f.h*1.5&&(cx<0||cy<0||cx>f.w||cy>f.h||(l.t=='text'&&(l.x<-4||l.x+l.w>f.w+4))))issues.push({k:'out',sev:1,fid:f.id,lid:l.id,msg:`${l.t=='text'?'Text':'A layer'} (${(l.nm||l.t).slice(0,18)}) runs outside the frame`,fix:()=>{l.x=Math.round(clamp(l.x,0,Math.max(0,f.w-l.w)));l.y=Math.round(clamp(l.y,0,Math.max(0,f.h-l.h)));DSX.RL(l)},label:'Pull inside'});
   if(l.lnk&&l.lnk.k&&l.lnk.k!='none'&&f.w<=900&&Math.min(l.w,l.h)<44)issues.push({k:'tap',sev:1,fid:f.id,lid:l.id,msg:`Tap target “${(l.nm||l.t).slice(0,18)}” is smaller than 44px`,fix:()=>{const cx=l.x+l.w/2,cy=l.y+l.h/2;l.w=Math.max(l.w,44);l.h=Math.max(l.h,44);l.x=Math.round(cx-l.w/2);l.y=Math.round(cy-l.h/2);DSX.RL(l)},label:'Make 44px'})});
  for(const l of imgs){const im=await DSX.imgCache(l.aid);if(my!=HL.run)return;if(im&&im.naturalWidth&&l.w*(f.w>=1000?1:1)>im.naturalWidth*1.6&&l.w>200)issues.push({k:'res',sev:1,fid:f.id,lid:l.id,msg:`“${(l.nm||'Image').slice(0,20)}” is low resolution (${im.naturalWidth}px shown at ${Math.round(l.w)}px)`,fix:async()=>{const c=document.createElement('canvas');c.width=im.naturalWidth*2;c.height=im.naturalHeight*2;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);const id='a'+uid('').slice(0,6);D.assets[id]=c.toDataURL('image/png');l.aid=id;DSX.RL(l)},label:'Upscale 2×'})}}
 if(my!=HL.run)return;HL.issues=issues;HL.t=Date.now();hpill();if(V.sheet=='health')DSX.refresh();return issues}
X4.runHealth=runHealth;
let hT=0;X4.healthSoon=()=>{clearTimeout(hT);hT=setTimeout(()=>runHealth().catch(()=>{}),900)};
const oCm=DSX.commit;DSX.commit=()=>{oCm();X4.healthSoon()};
function hpill(){const v=$('#dsview');if(!v)return;let p=$('#dshp');if(!p){p=document.createElement('button');p.id='dshp';p.className='dshp dsctrl';p.dataset.x='health';v.appendChild(p)}const n=HL.issues.length;p.className='dshp dsctrl '+(n?'warn':'ok');p.innerHTML=`${ico('health',16)}<span>${D.frames.length?(n?n+' to fix':'Healthy'):'Health'}</span>`}
SHEETS.health=()=>{const I=HL.issues;const head=`<p class="dshint">Templix checks every design as you work: contrast, size, safe areas, resolution and tap targets. Other tools make you find out after you ship.</p>`;
 if(!D.frames.length)return head+'<div class="dsemp"><b>Add a frame to start</b></div>';
 if(!I.length)return head+`<div class="dshok">${ico('health',28)}<b>Everything passes</b><span>Contrast, text size, safe areas, resolution and tap targets all look good.</span></div>`;
 return head+`<div class="dsbr">${btn('x:healall','Fix all ('+I.length+')','check','pri')}</div>`+I.map((x,i)=>`<div class="dshi sev${x.sev}"><i></i><span>${esc(x.msg)}</span><button data-x="hshow" data-a="${i}">Show</button><button data-x="hfix" data-a="${i}" class="pri">${x.label}</button></div>`).join('')};
AFTER.health=()=>{};
async function fixAll(ghost){const I=HL.issues.slice();for(const x of I){const l=LAY(x.lid);if(!l)continue;if(ghost){await plixieGo({layer:l},'Fixing: '+x.label.toLowerCase());DSX.select([l.id],1)}await x.fix();await sleep(ghost?250:0)}DSX.moveOverlay();DSX.commit();await runHealth();return I.length}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#ds [data-x],#ds [data-ds^="x:"]');if(!b)return;
 if(!b.dataset.x&&b.dataset.ds=='x:healall'){e.stopImmediatePropagation();const n=await fixAll(0);DSX.toast('Fixed '+n+' issue'+(n>1?'s':''));DSX.refresh();return}
 const a=b.dataset.x,A=+b.dataset.a;if(a=='health'){V.sheet=='health'?DSX.closeSheet():(DSX.openSheet('health'),runHealth())}
 else if(a=='hshow'){const x=HL.issues[A];if(x){V.cf=x.fid;DSX.select([x.lid]);DSX.fit();DSX.openSheet('health')}}
 else if(a=='hfix'){const x=HL.issues[A];if(x){await x.fix();DSX.moveOverlay();DSX.commit();await runHealth();DSX.refresh()}}},true);
/* ================= PLIXIE — in-studio design agent ================= */
const PX=X4.PX={log:[],busy:0,home:null};
const PREF={headline:'Headline',title:'Title',button:'Button'};
const NAMEDCOL={red:'#FF3B30',orange:'#FF704D',yellow:'#FFE177',green:'#34C759',lime:'#D7F36A',blue:'#2D6BFF',sky:'#B9D9FF',purple:'#9464F5',violet:'#9464F5',pink:'#FFB9D0',hotpink:'#FF2E93',black:'#0A0A0A',white:'#FFFFFF',cream:'#FAF8F3',grey:'#9A968E',gray:'#9A968E',gold:'#E0A100',teal:'#16C79A',navy:'#0E2A47',peach:'#FFA17A',mint:'#7CE0C3',brown:'#8A6A4A'};
const el=(sel)=>typeof sel=='string'?$(sel):sel;
function ghost(){let g=$('#dsplx');if(!g){g=document.createElement('div');g.id='dsplx';g.innerHTML=`<img src="${catImg()}" alt=""><i class="rip"></i><span class="say"></span>`;$('#ds').appendChild(g)}return g}
function homePos(){const v=$('#dsview'),r=v.getBoundingClientRect(),s=$('#ds').getBoundingClientRect();const pb=$('#dsplxb');if(pb&&document.body.classList.contains('dx-ds')){const q=pb.getBoundingClientRect();if(q.width)return{x:q.left-s.left+q.width/2,y:q.top-s.top+q.height/2}}return{x:r.right-s.left-34,y:r.top-s.top+58}}
function placeGhost(x,y,say,tapAnim){const g=ghost();g.classList.add('on');g.style.transform=`translate(${x-22}px,${y-22}px)`;const s=g.querySelector('.say');if(say!=null){s.textContent=say;g.classList.toggle('talk',!!say)}if(tapAnim){g.classList.remove('tap');void g.offsetWidth;g.classList.add('tap')}}
X4.plixieHome=()=>{const g=ghost();const h=homePos();g.classList.remove('roam');placeGhost(h.x,h.y,'');g.classList.remove('talk')};
async function plixieGo(t,say,tap){const g=ghost();g.classList.add('roam');const s=$('#ds').getBoundingClientRect();let x,y;
 if(t.layer){const l=t.layer,f=frameOf(l.id),v=$('#dsview').getBoundingClientRect();x=v.left-s.left+(f.x+l.x+l.w/2)*V.z+V.px;y=v.top-s.top+(f.y+l.y+l.h/2)*V.z+V.py;x=clamp(x,30,s.width-30);y=clamp(y,80,s.height-80)}
 else if(t.el){const r=t.el.getBoundingClientRect();x=r.left-s.left+r.width/2;y=r.top-s.top+r.height/2}
 else{x=t.x;y=t.y}
 placeGhost(x,y,say||'');await sleep(720);if(tap){placeGhost(x,y,say||'',1);await sleep(260);if(t.el)t.el.click()}return}
const home=()=>sleep(900).then(()=>{if(!PX.busy)X4.plixieHome()});
function msg(role,text,acts){PX.log.push({role,text,acts});if(V.sheet=='plixie')renderChat()}
const quick=[['review','Review my design'],['options','Give me options'],['refs','References'],['fix','Fix issues'],['tidy','Tidy up'],['add','Add a design'],['market','Open marketplace']];
SHEETS.plixie=()=>`<div class="plxh"><span class="av">${catImg()?`<img src="${catImg()}" alt="">`:''}</span><span><b>Plixie</b><small>${PX.busy?'Working on it…':'Design agent · only I can roam the workspace'}</small></span></div><div class="dscp scroll plxq">${quick.map(q=>`<button data-x="plxq" data-v="${q[0]}">${q[1]}</button>`).join('')}</div><div id="plxlog" class="plxlog"></div><form class="plxin" id="plxform"><input id="plxi" placeholder="Ask or tell me… “make the title bigger”" autocomplete="off" enterkeyhint="send"><button type="submit" aria-label="Send">${ico('send',18)}</button></form>`;
function renderChat(){const l=$('#plxlog');if(!l)return;l.innerHTML=PX.log.map((m,i)=>`<div class="plm ${m.role}"><div class="b">${m.text}</div>${m.acts?`<div class="acts">${m.acts.map((a,j)=>`<button data-x="plxa" data-i="${i}" data-j="${j}">${esc(a[0])}</button>`).join('')}</div>`:''}</div>`).join('')+(PX.busy?'<div class="plm bot"><div class="b dots"><i></i><i></i><i></i></div></div>':'');const bd=$('#dsbd');if(bd)bd.scrollTop=bd.scrollHeight}
AFTER.plixie=()=>{renderChat();const f=$('#plxform');if(f&&!f.__b){f.__b=1;f.onsubmit=ev=>{ev.preventDefault();const i=$('#plxi'),t=i.value.trim();if(!t)return;i.value='';ask(t)}}
 if(!PX.log.length)msg('bot',`Hi, I’m Plixie. I can review your design, suggest options, find references, and make edits for you. I’ll point at things on the canvas while I work. Try a chip below, or tell me what you need.`)};
function openPlixie(){DSX.setTool('select');DSX.openSheet('plixie');setTimeout(()=>{const i=$('#plxi');i&&i.focus&&0},50)}
X4.openPlixie=openPlixie;
const frameKind=f=>!f?'flyer':f.h/f.w>1.7?'social':f.w<=500?'ui':f.w>=1200&&f.w/f.h>1.4?'ui':f.w==f.h?'social':'flyer';
const kids=()=>{const f=F();return f?f.layers.filter(l=>!l.hd):[]};
async function review(){const f=F();if(!f||!f.layers.length){msg('bot','There is nothing to review yet. Add a frame with some text or images and ask me again, or tell me to add a design.',[['Add a design','add']]);return}
 await plixieGo({layer:f.layers[f.layers.length-1]},'Looking…');await runHealth();const T=f.layers.filter(l=>l.t=='text'&&!l.hd).sort((a,b)=>b.fs-a.fs);const pts=[];
 if(T.length>1){const r=T[0].fs/T[T.length-1].fs;pts.push(r<1.8?'<b>Hierarchy:</b> your biggest and smallest text are close in size. Make the headline at least 2× the body so the eye knows where to start.':'<b>Hierarchy:</b> good size contrast between headline and supporting text.')}else if(T.length==1)pts.push('<b>Hierarchy:</b> only one text layer. A smaller supporting line would add depth.');else pts.push('<b>Text:</b> no text yet. Add a headline so the message is clear.');
 const cols=new Set();f.layers.forEach(l=>{if(l.t!='image'&&l.fl)cols.add((l.fl.c||'').toUpperCase())});if(f.bg.t=='solid')cols.add(f.bg.c.toUpperCase());pts.push(cols.size>5?`<b>Colour:</b> ${cols.size} different colours. Try keeping to 3 or 4 for a calmer look.`:`<b>Colour:</b> ${cols.size||1} colour${cols.size>1?'s':''}, nicely restrained.`);
 const cover=f.layers.reduce((s,l)=>s+(l.w*l.h),0)/(f.w*f.h);pts.push(cover>2.2?'<b>Space:</b> it feels crowded. Remove one element or shrink things to let it breathe.':cover<.25?'<b>Space:</b> lots of empty room. Scale up your main element to give it presence.':'<b>Space:</b> balanced use of the frame.');
 const L=T.filter(l=>l.al=='left').length,C=T.filter(l=>l.al=='center').length;if(L&&C)pts.push('<b>Alignment:</b> text mixes left and centre alignment. Pick one for a cleaner read.');
 const n=HL.issues.length;pts.push(n?`<b>Health:</b> ${n} thing${n>1?'s':''} to fix (readability, size, safe areas).`:'<b>Health:</b> contrast, size, safe areas and resolution all pass.');
 msg('bot','Here’s my read:<ul>'+pts.map(p=>`<li>${p}</li>`).join('')+'</ul>',[...(n?[['Fix the issues','fix']]:[]),['Give me options','options'],['Tidy alignment','tidy']]);home()}
async function fixIssues(){await runHealth();if(!HL.issues.length){msg('bot','Nothing to fix. Contrast, sizes, safe areas and resolution all pass.');return}PX.busy=1;renderChat();const n=await fixAll(1);PX.busy=0;msg('bot',`Fixed ${n} issue${n>1?'s':''}. You can undo any of it with the undo button.`,[['Review again','review']]);home()}
function recolor(f,pal){f.bg.t='solid';f.bg.c=pal[0];f.layers.forEach(l=>{if(l.t=='text'){const dark=DSX.col.lumOf(pal[0])<.4;l.fl.t='solid';l.fl.stops=null;l.fl.c=dark?pal[3]||'#FFFFFF':pal[1]}else if(l.t!='image'&&l.fl&&l.fl.t=='solid'&&l.w<f.w*.95){l.fl.c=pal[2]}})}
async function options(){const f=F();if(!f||!f.layers.length){msg('bot','Add something first and I’ll show you variations.');return}
 PX.busy=1;renderChat();await plixieGo({layer:f.layers[0]},'Making 3 versions…');
 const mkVar=(name,fn)=>{const c=JSON.parse(JSON.stringify(f));c.id=uid('f');c.nm=f.nm+' · '+name;c.layers.forEach(l=>{l.id=uid()});fn(c);return c};
 const gap=60;let x=f.x+f.w+gap;const vs=[mkVar('A · Bold type',c=>{const T=c.layers.filter(l=>l.t=='text').sort((a,b)=>b.fs-a.fs);if(T[0]){T[0].fs=Math.round(T[0].fs*1.3);T[0].fw=Math.max(T[0].fw,800);T[0].al='center';T[0].x=Math.round((c.w-T[0].w)/2)}}),mkVar('B · New palette',c=>recolor(c,['#0E2A47','#FAF8F3','#FF704D','#FFE177'])),mkVar('C · Calm & airy',c=>{c.bg.t='solid';c.bg.c='#FAF8F3';c.layers.forEach(l=>{if(l.t=='text'){l.fl.t='solid';l.fl.stops=null;l.fl.c='#0A0A0A';l.fw=Math.min(l.fw,500);l.ls=Math.max(l.ls,.02)}else if(l.t!='image'&&l.w<c.w*.95)l.op=Math.min(l.op,.8)})})];
 vs.forEach(c=>{c.x=x;c.y=f.y;x+=c.w+gap;D.frames.push(c)});DSX.RA();DSX.fit(1);DSX.commit();PX.busy=0;msg('bot','Made 3 versions next to your design: <b>A</b> bolder type, <b>B</b> a new palette, <b>C</b> calm and airy. Tap one to keep working on it, and delete the rest.',[['Review design','review'],['Show references','refs']]);runHealth();home()}
async function refs(){const f=F();PX.busy=1;renderChat();await plixieGo({x:$('#ds').getBoundingClientRect().width/2,y:$('#ds').getBoundingClientRect().height*.35},'Finding references…');
 const kind=frameKind(f);const cats=[kind=='ui'?'ui':kind=='social'?'social':'flyer','poster','brand'];let items=[];cats.forEach(c=>{try{items=items.concat((XH().itemsOf(c)||[]).slice(0,2))}catch(e){}});items=items.slice(0,4);
 const base=(f&&f.bg&&f.bg.t=='solid'?f.bg.c:null)||(D.colors[0]||'#9464F5');const H=hueOf(base);const pals=[['Analogous',[base,hsl((H+30)%360,60,60),hsl((H+330)%360,60,45),'#FAF8F3']],['Complementary',[base,hsl((H+180)%360,65,55),hsl(H,30,92),'#0A0A0A']],['Triad',[base,hsl((H+120)%360,60,55),hsl((H+240)%360,60,55),'#FAF8F3']]];
 const pairs=[['Playfair Display','DM Sans'],['Space Grotesk','Inter'],['Bebas Neue','Poppins'],['Fraunces','Nunito']];pairs.forEach(p=>DSX.fontPreview(p[0]));
 const html=`<div class="plref"><h6>Palettes from your colours</h6>${pals.map((p,i)=>`<button class="pal" data-x="plxpal" data-i="${i}">${p[1].map(c=>`<i style="background:${c}"></i>`).join('')}<span>${p[0]}</span></button>`).join('')}<h6>Type pairings</h6><div class="pairs">${pairs.map((p,i)=>`<button data-x="plxpair" data-i="${i}"><b style="font-family:'${p[0]}'">${p[0]}</b><small style="font-family:'${p[1]}'">${p[1]}</small></button>`).join('')}</div>${items.length?`<h6>Layouts to learn from</h6><div class="tpls">${items.map(it=>`<button data-x="plxtpl" data-id="${it.id}" style="--c:${it.col}"><span class="gl">${glyph(it.g)}</span><b>${esc(it.n)}</b></button>`).join('')}</div>`:''}</div>`;
 PX.pals=pals;PX.pairs=pairs;PX.busy=0;msg('bot','Here are references based on your design. Tap a palette to try it, a pairing to apply it to your text, or a layout to add it as a new frame.'+html);home()}
const hueOf=h=>DSX.col.rgb2hsv(...DSX.col.h2r(h))[0];const hsl=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return DSX.col.r2h(f(0)*255,f(8)*255,f(4)*255)};
async function tidy(){const f=F();if(!f||!f.layers.length){msg('bot','Nothing to tidy yet.');return}PX.busy=1;renderChat();const L=f.layers.filter(l=>l.t=='text'&&!l.hd&&!l.lk);if(!L.length){PX.busy=0;msg('bot','No text layers to align.');return}await plixieGo({layer:L[0]},'Aligning…');
 const m=Math.round(f.w*.08);const c=L.filter(l=>l.al=='center').length>=L.length/2;L.forEach(l=>{l.al=c?'center':'left';l.w=Math.round(f.w-2*m);l.x=m;DSX.RL(l);DSX.measureText(f,l)});
 const s=L.slice().sort((a,b)=>a.y-b.y);for(let i=1;i<s.length;i++){const p=s[i-1];if(s[i].y<p.y+p.h+8){s[i].y=Math.round(p.y+p.h+Math.max(8,f.h*.015));DSX.RL(s[i])}}
 DSX.moveOverlay();DSX.commit();PX.busy=0;msg('bot',`Lined up ${L.length} text layer${L.length>1?'s':''} on a ${m}px margin with ${c?'centred':'left'} alignment and fixed any overlaps.`,[['Review design','review']]);home()}
async function goMarket(q,cat){PX.busy=1;const dock=$('.dsdock [data-a="market"]');await plixieGo({el:dock},'Opening the marketplace',1);V.mk.tab='market';V.mk.cat=cat||'Templates';V.mk.q=q||'';DSX.refresh();await sleep(250);const inp=$('#dsmq');if(inp&&q){await plixieGo({el:inp},'Searching “'+q+'”');inp.value='';for(const ch of q){inp.value+=ch;await sleep(45)}inp.dispatchEvent(new Event('input'))}await sleep(500);PX.busy=0;return}
async function addDesign(q){const t=(q||'').toLowerCase();const map=[[/story|reel/,'social'],[/post|social|insta/,'social'],[/flyer/,'flyer'],[/poster/,'poster'],[/invite|invitation|party/,'invite'],[/logo/,'logo'],[/brand/,'brand'],[/food|menu|restaurant/,'food'],[/market|ad\b|promo|sale/,'market'],[/mood/,'mood'],[/ui|app|screen|dashboard|landing|web/,'ui']];let c='flyer';for(const m of map)if(m[0].test(t)){c=m[1];break}
 const items=XH().itemsOf(c)||[];const it=items[0];if(!it){msg('bot','I couldn’t find a template for that.');return}await goMarket((XH().cat(c)||[,c])[1],'Templates');PX.busy=1;const card=$(`[data-x="mkuse"][data-id="${it.id}"]`);if(card){await plixieGo({el:card},'This one looks right',1)}else{V.mk.cat='Templates';if(!F())DSX.newFrameAt(1080,1350);DSX.addResource(it);DSX.insertTpl(it,'new')}await sleep(300);PX.busy=0;openPlixie();msg('bot',`Added <b>${esc(it.n)}</b> to your canvas and saved it in Assets. Every layer is editable. Want me to review it?`,[['Review design','review'],['Give me options','options']]);home()}
function pickText(){const L=SEL().filter(l=>l.t=='text');return L.length?L:kids().filter(l=>l.t=='text').sort((a,b)=>b.fs-a.fs).slice(0,1)}
async function ask(text){msg('user',esc(text));const t=text.toLowerCase();PX.busy=1;renderChat();await sleep(380);PX.busy=0;const f=F();let m;
 const named=Object.keys(NAMEDCOL).find(k=>new RegExp('\\b'+k+'\\b').test(t));
 if(/\b(review|critique|feedback|insights?|opinion|how('?s| is) (it|this|my)|check (it|my|this))\b/.test(t))return review();
 if(/\b(variation|version|options?|alternatives?|ideas?|different)\b/.test(t))return options();
 if(/\b(references?|inspiration|inspire|similar|palettes?|type pairings?|font pairings?)\b/.test(t))return refs();
 if(/\b(fix|repair|issues?|problems?|accessib)/.test(t))return fixIssues();
 if(/\b(tidy|align|organi[sz]e|neaten|clean up|spacing)\b/.test(t))return tidy();
 if(/\b(open|go to|show|take me to)\b.*\b(market|marketplace|plugins?|assets?)\b/.test(t)||/^(market|marketplace)$/.test(t)){const cat=/plugin/.test(t)?'Plugins':/photo/.test(t)?'Photos':/icon/.test(t)?'Icons':'Templates';await goMarket('',cat);openPlixie();msg('bot','Here is the marketplace. I can also search it for you.');return home()}
 if(/\b(remove|cut ?out|delete)\b.*\b(background|bg)\b/.test(t)){const l=SEL().find(x=>x.t=='image')||kids().find(x=>x.t=='image');if(!l){msg('bot','Select an image first and I’ll cut the background out.');return}DSX.select([l.id]);PX.busy=1;await plixieGo({layer:l},'Cutting out…');await X4.cutout(l,'smart');PX.busy=0;msg('bot','Done. If an edge is off, use the Erase or Restore brush in Image → Retouch.');return home()}
 if(/\bblur\b/.test(t)){const l=SEL()[0]||kids()[0];if(!l){msg('bot','Select a layer to blur.');return}DSX.select([l.id]);l.blr=Math.min(60,(l.blr||0)+6);DSX.RL(l);DSX.commit();msg('bot','Added a soft blur. For painted, local blur use the Brush → Blur tool.');return}
 if(/\b(export|download|save)\b/.test(t)){DSX.openSheet('export');msg('bot','Export is open. Choose frame or whole canvas.');return}
 if(/\bundo\b/.test(t)){DSX.undo();msg('bot','Undone.');return}
 if(/\bfonts?\b/.test(t)&&!/size/.test(t)){DSX.openSheet('fonts');msg('bot','Opened fonts. You can also upload your own pack there.');return}
 if(/\b(bigger|larger|increase|enlarge)\b/.test(t)||/\b(smaller|decrease|reduce|shrink)\b/.test(t)){const up=/bigger|larger|increase|enlarge/.test(t);const L=/title|headline|heading/.test(t)||!SEL().length?pickText():SEL();if(!L.length){msg('bot','Nothing to resize yet.');return}await plixieGo({layer:L[0]},up?'Scaling up':'Scaling down');L.forEach(l=>{if(l.t=='text'){l.fs=Math.round(l.fs*(up?1.25:.8));DSX.RL(l);DSX.measureText(frameOf(l.id),l)}else{const cx=l.x+l.w/2,cy=l.y+l.h/2,k=up?1.2:.83;l.w=Math.round(l.w*k);l.h=Math.round(l.h*k);l.x=Math.round(cx-l.w/2);l.y=Math.round(cy-l.h/2);DSX.RL(l)}});DSX.moveOverlay();DSX.commit();msg('bot',up?'Made it bigger.':'Made it smaller.');return home()}
 if(/\b(centre|center|middle)\b/.test(t)){const L=SEL().length?SEL():kids().slice(-1);if(!L.length){msg('bot','Nothing to centre.');return}await plixieGo({layer:L[0]},'Centring');DSX.select(L.map(l=>l.id),1);X4.place('cm');msg('bot','Centred.');return home()}
 if(/\b(bold|pop|punch|stand out|stronger)\b/.test(t)){const L=pickText();if(!L.length){msg('bot','Add some text first.');return}await plixieGo({layer:L[0]},'Punching it up');L.forEach(l=>{l.fw=Math.max(l.fw,800);l.fs=Math.round(l.fs*1.15);DSX.RL(l);DSX.measureText(frameOf(l.id),l)});DSX.commit();msg('bot','Heavier weight and a bit larger.');return home()}
 if(/\b(background|backdrop|bg)\b/.test(t)&&named&&f){await plixieGo({x:$('#ds').getBoundingClientRect().width/2,y:$('#ds').getBoundingClientRect().height*.4},'Changing the background');f.bg.t='solid';f.bg.c=NAMEDCOL[named];DSX.RF(f);DSX.commit();runHealth();msg('bot',`Background is now ${named}. I’ll check readability next.`);return home()}
 if((m=t.match(/\b(add|insert|draw|put)\b.*\b(circle|ellipse|rectangle|square|star|heart|arrow|line|triangle|button|badge)\b/))&&f){const k={circle:'ellipse',ellipse:'ellipse',rectangle:'rect',square:'rect',star:'star',heart:'heart',arrow:'arrow',line:'line',triangle:'tri',button:'rect',badge:'burst'}[m[2]];const sz=Math.round(Math.min(f.w,f.h)*.22);const l=DSX.newLayer(k,{nm:DSX.SHAPES[k]||k,w:m[2]=='button'?Math.round(f.w*.5):sz,h:m[2]=='button'?Math.round(sz*.35):sz,r:m[2]=='button'?[999,999,999,999]:[0,0,0,0]});l.fl.c=named?NAMEDCOL[named]:D.colors[0];DSX.addLayer(l);await plixieGo({layer:l},'Adding a '+m[2]);if(m[2]=='button'){const tx=DSX.newText({tx:'Get started',fs:Math.round(l.h*.4),fw:700,al:'center',w:l.w,x:l.x,y:Math.round(l.y+l.h*.28),fl:{t:'solid',c:DSX.col.lumOf(l.fl.c)>.5?'#0A0A0A':'#FFFFFF',c2:'#fff',c3:'',a:90,o:1}});DSX.addLayer(tx,{keepPos:1})}DSX.commit();msg('bot','Added a '+m[2]+'.');return home()}
 if(/\b(add|write|put|insert|make)\b.*\b(headline|title|heading|text|caption|subtitle|tagline)\b/.test(t)&&f){const q=text.match(/["“”']([^"“”']+)["“”']/);const sug=q?q[1]:/subtitle|tagline|caption/.test(t)?'Your supporting line here':'Make it bold.';const big=!/subtitle|tagline|caption/.test(t);const l=DSX.newText({tx:sug,fs:Math.round(f.w*(big?.1:.045)),fw:big?800:500,w:Math.round(f.w*.84),x:Math.round(f.w*.08),y:Math.round(f.h*(big?.12:.3)),fl:{t:'solid',c:DSX.ink(f),c2:'#fff',c3:'',a:90,o:1}});DSX.addLayer(l,{keepPos:1});await plixieGo({layer:l},'Adding text');DSX.loadFont(l.ff,l.fw,0).then(()=>{DSX.RL(l);DSX.measureText(f,l)});DSX.commit();msg('bot','Added a '+(big?'headline':'supporting line')+'. Double-tap it to edit the words.');return home()}
 if(/\b(template|layout|flyer|poster|story|invite|invitation|logo|menu|design (for|a)|make me|create)\b/.test(t))return addDesign(t);
 if(/\b(hello|hi|hey|help|what can you do|who are you)\b/.test(t)){msg('bot','I can review your design, make 3 versions, find palettes, fonts and layouts, fix readability issues, tidy alignment, add text or shapes, cut out backgrounds, and fetch templates from the marketplace. Just say what you want.',[['Review my design','review'],['Give me options','options']]);return}
 msg('bot','I’m not sure how to do that yet. I can review, make options, find references, fix issues, tidy up, add text or shapes, change the background colour, resize, centre, cut out backgrounds, or fetch a template. Try one of those.',[['Review my design','review'],['Add a design','add']])}
async function runQ(k){if(k=='review')return review();if(k=='options')return options();if(k=='refs')return refs();if(k=='fix')return fixIssues();if(k=='tidy')return tidy();if(k=='market'){await goMarket('','Templates');openPlixie();msg('bot','Opened the marketplace.');return home()}if(k=='add'){msg('bot','What should I add? For example “a flyer for a summer party”, “an Instagram story”, or “a logo”.');return}}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#ds [data-x]');if(!b)return;const a=b.dataset.x;
 if(a=='plxq'){e.stopImmediatePropagation();msg('user',esc(quick.find(q=>q[0]==b.dataset.v)[1]));runQ(b.dataset.v)}
 else if(a=='plxa'){const m=PX.log[+b.dataset.i];if(m&&m.acts){const k=m.acts[+b.dataset.j][1];runQ(k)}}
 else if(a=='plxpal'){const p=PX.pals[+b.dataset.i];const f=F();if(f){recolor(f,[p[1][0],p[1][3],p[1][1],p[1][2]]);DSX.RF(f);DSX.commit();DSX.toast(p[0]+' palette applied');runHealth()}}
 else if(a=='plxpair'){const p=PX.pairs[+b.dataset.i];const T=kids().filter(l=>l.t=='text').sort((x,y)=>y.fs-x.fs);if(!T.length){DSX.toast('Add text first');return}await DSX.loadFont(p[0],700,0);await DSX.loadFont(p[1],400,0);T.forEach((l,i)=>{l.ff=i==0?p[0]:p[1];l.fw=i==0?Math.max(l.fw,700):Math.min(l.fw,500);DSX.RL(l);DSX.measureText(frameOf(l.id),l)});DSX.commit();DSX.toast(p[0]+' + '+p[1])}
 else if(a=='plxtpl'){const it=XH().find(b.dataset.id);if(it){DSX.addResource(it);DSX.insertTpl(it,'new');DSX.toast('Added as a new frame')}}
 else if(a=='plixie'){openPlixie()}},true);
/* floating Plixie button (always reachable, hides when Plixie plugin is removed) */
X4.plixieBtn=()=>{const v=$('#dsview');if(!v||$('#dsplxb'))return;const b=document.createElement('button');b.id='dsplxb';b.className='dsplxb dsctrl';b.dataset.x='plixie';b.setAttribute('aria-label','Ask Plixie');b.innerHTML=`<img src="${catImg()}" alt=""><i></i><span class="tp">Ask Plixie</span>`;v.appendChild(b);b.classList.add('hint');setTimeout(()=>b.classList.remove('hint'),5200)};
/* ================= REMIX SCAN ================= */
const rgbHex=s=>{const m=(s||'').match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(',').map(x=>parseFloat(x));return{hex:DSX.col.r2h(p[0],p[1],p[2]),a:p.length>3?p[3]:1}};
function gradFrom(bi){const m=bi.match(/(linear|radial|conic)-gradient\(([^]*)\)/);if(!m)return null;const cols=[...m[2].matchAll(/rgba?\([^)]+\)/g)].map(x=>rgbHex(x[0])).filter(Boolean);if(cols.length<2)return null;const ang=(m[2].match(/(-?\d+)deg/)||[])[1];return{t:m[1],a:ang!=null?+ang:180,stops:cols.map((c,i)=>({p:i/(cols.length-1),c:c.hex}))}}
function scanDOM(root,W){const rr=root.getBoundingClientRect(),k=W/rr.width;const H=Math.round(rr.height*k);const layers=[];const rcs=getComputedStyle(root);const bg={t:'solid',c:'#FFFFFF',c2:'#B9D9FF',a:180,o:1,aid:''};const rg=gradFrom(rcs.backgroundImage||'');const rc=rgbHex(rcs.backgroundColor);if(rg){bg.t=rg.t;bg.a=rg.a;bg.stops=rg.stops;bg.c=rg.stops[0].c;bg.c2=rg.stops[rg.stops.length-1].c}else if(rc&&rc.a>.02)bg.c=rc.hex;
 const skip=new Set();const walk=n=>{[...n.children].forEach(el=>{if(skip.has(el))return;const cs=getComputedStyle(el);if(cs.display=='none'||cs.visibility=='hidden'||parseFloat(cs.opacity)==0)return;const r=el.getBoundingClientRect();const x=(r.left-rr.left)*k,y=(r.top-rr.top)*k,w=r.width*k,h=r.height*k;if(w<3||h<3){walk(el);return}
  const base={x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(h)};const op=parseFloat(cs.opacity);
  if(el.tagName=='IMG'){layers.push({t:'image',nm:'Image',src:el.src,...base,op,r:cs.borderRadius});return}
  if(el.tagName.toLowerCase()=='svg'){const c=el.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');if(!c.getAttribute('viewBox')&&r.width)c.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);c.setAttribute('width',Math.round(r.width));c.setAttribute('height',Math.round(r.height));layers.push({t:'image',nm:'Graphic',src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c)),...base,op});return}
  const bc=rgbHex(cs.backgroundColor),bgr=gradFrom(cs.backgroundImage||'');const hasBg=(bc&&bc.a>.02)||bgr;
  if(hasBg&&!(el.children.length==0&&el.textContent.trim()&&0)){const rad=parseFloat(cs.borderTopLeftRadius)||0;const ell=cs.borderTopLeftRadius.includes('%')&&parseFloat(cs.borderTopLeftRadius)>=49||rad>=Math.min(r.width,r.height)/2*.96;const fl={t:'solid',c:(bc||{hex:'#888888'}).hex,c2:'#fff',c3:'',a:180,o:bc?bc.a:1};if(bgr){fl.t=bgr.t;fl.a=bgr.a;fl.stops=bgr.stops;fl.c=bgr.stops[0].c;fl.c2=bgr.stops[bgr.stops.length-1].c}layers.push({t:ell?'ellipse':'rect',nm:ell?'Circle':'Shape',...base,fl,op,rad:Math.round(rad*k)})}
  const own=[...el.childNodes].filter(n=>n.nodeType==3&&n.textContent.trim()).map(n=>n.textContent.trim());const hasBr=el.querySelector(':scope > br');
  if(own.length){const tx=hasBr?[...el.childNodes].map(n=>n.nodeType==3?n.textContent.trim():n.tagName=='BR'?'\n':'').join('').replace(/\n+/g,'\n').trim():own.join(' ');const fs=parseFloat(cs.fontSize)*k;const col=rgbHex(cs.color);let tt=cs.textTransform;const T=tt=='uppercase'?tx.toUpperCase():tx;const ff=cs.fontFamily.split(',')[0].replace(/["']/g,'').trim();const ls=cs.letterSpacing=='normal'?0:parseFloat(cs.letterSpacing)*k/fs;const lh=cs.lineHeight=='normal'?1.15:parseFloat(cs.lineHeight)/parseFloat(cs.fontSize);layers.push({t:'text',nm:tx.split('\n')[0].slice(0,24),tx:T,...base,ff,fs:Math.round(fs),fw:parseInt(cs.fontWeight)||400,al:cs.textAlign=='center'?'center':cs.textAlign=='right'||cs.textAlign=='end'?'right':'left',col:col?col.hex:'#000000',ls:rnd(ls,3),lh:rnd(lh,2),it:cs.fontStyle=='italic'?1:0})}
  if(el.tagName.toLowerCase()!='svg')walk(el)})};walk(root);return{w:W,h:H,bg,layers}}
async function paletteOf(src,n=5){const im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});if(!im)return[];const c=document.createElement('canvas');c.width=40;c.height=40;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,40,40);const d=x.getImageData(0,0,40,40).data;const bins={};for(let i=0;i<d.length;i+=4){if(d[i+3]<128)continue;const k=(d[i]>>5)+','+(d[i+1]>>5)+','+(d[i+2]>>5);const b=bins[k]||(bins[k]={n:0,r:0,g:0,b:0});b.n++;b.r+=d[i];b.g+=d[i+1];b.b+=d[i+2]}const out=[];Object.values(bins).sort((a,b)=>b.n-a.n).forEach(b=>{const hx=DSX.col.r2h(b.r/b.n,b.g/b.n,b.b/b.n);if(out.length<n&&!out.some(o=>Math.hypot(...DSX.col.h2r(o).map((v,i)=>v-DSX.col.h2r(hx)[i]))<60))out.push(hx)});return out}
function scanOverlay(steps){return new Promise(async res=>{const v=$('#dsview');let o=$('#dsscan');if(o)o.remove();o=document.createElement('div');o.id='dsscan';o.className='dsctrl';o.innerHTML=`<div class="box"><div class="beam"></div>${catImg()?`<img src="${catImg()}" alt="">`:''}<b>Scanning design</b><ul>${steps.map(s=>`<li>${s}</li>`).join('')}</ul></div>`;v.appendChild(o);const lis=[...o.querySelectorAll('li')];for(let i=0;i<lis.length;i++){await sleep(520);lis[i].classList.add('on')}await sleep(450);o.classList.add('out');setTimeout(()=>o.remove(),360);res()})}
async function buildFromScan(sc,nm){const f=DSX.newFrame(sc.w,sc.h,nm,{bg:sc.bg,clip:1});const f0=D.frames[D.frames.length-1];f.x=f0?f0.x+f0.w+120:0;f.y=f0?f0.y:0;D.frames.push(f);V.cf=f.id;let i=0;
 for(const s of sc.layers){let l;if(s.t=='text'){await DSX.loadFont(s.ff,s.fw,s.it).catch(()=>{});l=DSX.newText({nm:s.nm,tx:s.tx,x:s.x,y:s.y,w:Math.max(20,s.w+Math.round(s.fs*.5)),h:s.h,ff:s.ff,fs:s.fs,fw:s.fw,it:s.it,al:s.al,ls:s.ls,lh:s.lh,fl:{t:'solid',c:s.col,c2:'#FFFFFF',c3:'',a:90,o:1}});}
  else if(s.t=='image'){const id='a'+uid('').slice(0,6);D.assets[id]=s.src;l=DSX.newImage(id,s.w,s.h,{nm:s.nm,fit:s.nm=='Graphic'||s.photo?'fill':'cover',op:s.op});if(s.r&&parseFloat(s.r)>0){const rr=parseFloat(s.r);l.r=[rr,rr,rr,rr]}}
  else{l=DSX.newLayer(s.t,{nm:s.nm,x:s.x,y:s.y,w:s.w,h:s.h,fl:Object.assign(DSX.newLayer('rect').fl,s.fl),op:s.op,r:s.t=='rect'?[s.rad,s.rad,s.rad,s.rad]:[0,0,0,0]})}
  l.x=s.x;l.y=s.y;l.pop=i++;f.layers.push(l)}return f}
X4.remixStart=async(src)=>{D.remix={ts:Date.now()};let nm='Remix',scan,pal=[];
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-9999px;top:0;width:360px;pointer-events:none';document.body.appendChild(host);
 try{if(src.qd&&window.qO){host.innerHTML=`<div class="qart" style="width:360px;position:relative;container-type:inline-size">${window.qO(src.qd).html}</div>`;nm='Remix · '+window.qT(src.qd).t;await sleep(60);scan=scanDOM(host.querySelector('.pz')||host.firstChild,1080)}
  else if(src.tpl!=null&&window.art){const t=T[src.tpl];nm='Remix · '+t.t;host.innerHTML=window.art(t,'im');const root=host.firstElementChild;if(root.tagName=='IMG'){const im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=root.src});const W=1080,H=Math.round(W*im.naturalHeight/im.naturalWidth);scan={w:W,h:H,bg:{t:'solid',c:'#FFFFFF',c2:'#B9D9FF',a:180,o:1,aid:''},layers:[{t:'image',nm:'Photo',src:root.src,x:0,y:0,w:W,h:H,op:1,photo:1}]};pal=await paletteOf(root.src)}else{host.style.width='360px';root.style.cssText+=';width:360px;aspect-ratio:4/5;position:relative';await sleep(60);scan=scanDOM(root,1080)}}}
 catch(e){scan=null}host.remove();
 if(!scan||!scan.layers.length){DSX.toast('Couldn’t split that design into layers');return}
 if(pal.length){scan.bg.c=pal[0]}
 const nl=scan.layers.length+(scan.layers.some(l=>l.photo)?1:0);
 DSX.setTool('select');await scanOverlay(['Reading the layout','Finding text, shapes and images','Splitting into raw layers',nl+' editable layers ready']);
 const f=await buildFromScan(scan,nm);DSX.RA();
 const photo=f.layers.find(l=>scan.layers[f.layers.indexOf(l)]&&scan.layers[f.layers.indexOf(l)].photo);
 if(pal.length){pal.forEach(c=>{if(!D.colors.includes(c))D.colors.unshift(c)});D.colors=D.colors.slice(0,24)}
 DSX.fit();DSX.commit();DSX.toast('Scanned into '+f.layers.length+' layers. Redesign anything, then post it');
 $$('.dsl').forEach((e,i)=>{e.classList.add('pop');e.style.animationDelay=(i*70)+'ms'});X4.rmxTag();
 if(photo){setTimeout(async()=>{try{const sub=JSON.parse(JSON.stringify(photo));sub.id=uid();sub.nm='Subject (cutout)';const i=f.layers.indexOf(photo);photo.nm='Background photo';f.layers.splice(i+1,0,sub);DSX.RA();await X4.cutout(sub,'smart');DSX.toast('Split into background + subject')}catch(e){}},900)}
 setTimeout(()=>{if(F())runHealth()},1200)};
DSX.remixStart=X4.remixStart;
X4.rmxTag=()=>{const top=$('.dstop');if(!top)return;let t=$('#dsrmx');if(D.remix){if(!t){t=document.createElement('span');t.id='dsrmx';t.className='dsrmx';t.textContent='Remixed';const n=$('#dsname');n&&n.insertAdjacentElement('afterend',t)}}else if(t)t.remove()};
/* hub "Share" opener from the studio */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ds [data-x="post"]');if(!b)return;if(!D.frames.length){DSX.toast('Add a frame first');return}const X=XH().X;if(!X||!XH().pub){DSX.toast('Posting isn’t available here');return}X.pf.rm=D.remix?1:0;X.pf.t=D.name&&D.name!='Untitled design'?D.name:'';XH().pub()},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ds [data-ds="clearall"]');if(b){D.remix=null;X4.rmxTag()}},true);
const oExp2=SHEETS.export;SHEETS.export=()=>oExp2()+grp('Share',`<div class="dsbr"><button class="dsbt pri" data-x="post">${ico('send',16)}Post to Community${D.remix?' · Remixed':''}</button></div>${D.remix?'<p class="dshint">This design will carry a Remixed tag.</p>':''}`);
/* ================= init ================= */
const oI=DSX.afterInit;DSX.afterInit=()=>{X4.plixieBtn();hpill();X4.rmxTag();X4.plixieHome();X4.restoreAssets();X4.loadFonts();X4.healthSoon();if(oI)oI()};

/* keep the active dock item in view when swiping/tapping */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.dsdock button');if(b)setTimeout(()=>{const d=b.parentNode;d.scrollTo({left:b.offsetLeft-(d.clientWidth-b.offsetWidth)/2,behavior:'smooth'})},60)},true);
})();

