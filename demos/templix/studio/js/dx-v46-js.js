
(function(){
if(typeof DSX=='undefined')return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const V=()=>DSX.V,D=()=>DSX.D,SEL=()=>DSX.SEL();
const isVid=l=>l&&l.t=='image'&&l.vid&&DSX.vids[l.vid];
DSX.vids=DSX.vids||{};

/* ---------- folded panel: show the icon of what is selected ---------- */
const PI={image:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',video:'M4 6h12v12H4zM16 10l5-3v10l-5-3',text:'M5 6V4h14v2M12 4v16M9 20h6',shape:'M3 3h9v9H3zM14.5 14.5a3.5 3.5 0 107 0 3.5 3.5 0 00-7 0',layers:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',design:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6'};
let pik='';
function paintPill(){const sh=$('#dssheet'),hd=sh&&$('.dshd',sh);if(!hd)return;let el=$('.dxpi',hd);if(!el){el=document.createElement('i');el.className='dxpi';hd.insertBefore(el,hd.firstChild)}
 const l=DSX.SEL()[0];const k=l?(isVid(l)?'video':l.t=='image'?'image':l.t=='text'?'text':'shape'):(DSX.V.sheet=='design'?'design':'layers');
 const lab=l?(l.nm||(l.t=='text'?'Text':l.t)):(($('#dstitle')||{}).textContent||'Design');
 if(k+lab!==pik){pik=k+lab;el.innerHTML=DSX.ico(PI[k],20);sh.title=lab;sh.setAttribute('aria-label',lab)}}
setInterval(paintPill,300);

/* ---------- video layers (an image layer that carries a playable source) ---------- */
const VP0=()=>({play:1,loop:1,mute:1,vol:1,rate:1,st:0,en:0});
const oLH=DSX.layerHTML;
DSX.layerHTML=function(l){const h=oLH.apply(this,arguments);
 if(!isVid(l))return h;const vp=Object.assign(VP0(),l.vp||{});
 return h.replace(/<img src="([^"]*)" draggable="false" alt="" style="([^"]*)">/,(m,src,st)=>`<video class="dsvid" data-v="${l.id}" src="${DSX.vids[l.vid]}" poster="${src}" draggable="false" playsinline ${vp.loop?'loop':''} ${vp.mute?'muted':''} ${vp.play?'autoplay':''} style="${st};object-fit:${l.fit}"></video>`)};
const oRL=DSX.RL;
DSX.RL=function(l){const old=l&&isVid(l)?$(`.dsl[data-l="${l.id}"] video`):null;const tm=old?old.currentTime:0;
 const r=oRL.apply(this,arguments);
 if(old){const nv=$(`.dsl[data-l="${l.id}"] video`);if(nv&&tm){const go=()=>{try{nv.currentTime=tm}catch(e){}};nv.readyState>0?go():nv.addEventListener('loadedmetadata',go,{once:true})}}
 return r};
/* apply volume / speed / trim without rebuilding the element */
setInterval(()=>{$$('video.dsvid').forEach(v=>{const l=DSX.LAY(v.dataset.v);if(!l)return;const p=Object.assign(VP0(),l.vp||{});
 const sig=[p.vol,p.rate,p.mute,p.loop,p.st,p.en,p.play].join();
 if(v.__sig!==sig){v.__sig=sig;v.volume=Math.max(0,Math.min(1,p.vol));v.muted=!!p.mute;v.playbackRate=p.rate||1;v.loop=!!p.loop&&!(p.en>0);
  if(p.play){if(v.paused)v.play().catch(()=>{})}else v.pause()}
 if(!v.__tr){v.__tr=1;v.addEventListener('timeupdate',()=>{const q=Object.assign(VP0(),(DSX.LAY(v.dataset.v)||{}).vp||{});
  const en=q.en>0?Math.min(q.en,v.duration||1e9):0;if(en&&v.currentTime>=en){if(q.loop){v.currentTime=q.st||0;v.play().catch(()=>{})}else v.pause()}
  else if(v.currentTime<(q.st||0)-.05)v.currentTime=q.st||0})}})},300);

async function posterOf(url){return new Promise((res,rej)=>{const v=document.createElement('video');v.muted=true;v.preload='auto';v.playsInline=true;v.src=url;
 v.onerror=()=>rej(new Error('bad video'));
 v.onloadeddata=()=>{v.currentTime=Math.min(.1,(v.duration||1)/2)};
 v.onseeked=()=>{const k=Math.min(1,1280/Math.max(v.videoWidth,v.videoHeight));const c=document.createElement('canvas');c.width=Math.round(v.videoWidth*k);c.height=Math.round(v.videoHeight*k);
  c.getContext('2d').drawImage(v,0,0,c.width,c.height);res({src:c.toDataURL('image/jpeg',.82),dur:v.duration||0,w:v.videoWidth,h:v.videoHeight})}})}
const rd=f=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});
async function addVideo(file,target){
 DSX.toast('Adding video…');
 try{const url=URL.createObjectURL(file),p=await posterOf(url),id='v'+Math.random().toString(36).slice(2,8);DSX.vids[id]=url;const nm=file.name.replace(/\.[^.]+$/,'');
  if(target){target.vid=id;target.vp=VP0();target.dur=p.dur;target.aid=DSX.addAsset(p.src);target.nm=target.nm||nm;DSX.RL(target);DSX.commit();DSX.refresh()}
  else{const l=await DSX.addImage(p.src,{nm,o:{fit:'cover',vid:id,vp:VP0(),dur:p.dur}});if(l){DSX.RL(l)}}
  DSX.toast('Video added')}catch(e){DSX.toast('Could not read that video')}}
/* #dsfile now accepts video; route video files here, leave pure-image picks to the original handler */
const fi=$('#dsfile');if(fi)fi.accept='image/*,.svg,video/*';
document.addEventListener('change',async e=>{const el=e.target;if(!el||el.id!='dsfile')return;const fs=[...el.files];if(!fs.some(f=>/^video\//.test(f.type)))return;
 e.stopImmediatePropagation();el.value='';const V0=V();
 for(const f of fs){if(/^video\//.test(f.type)){let tg=null;if(V0.replace){tg=DSX.LAY(V0.replace);V0.replace=null}await addVideo(f,tg)}
  else{const src=await rd(f);if(V0.replace){const l=DSX.LAY(V0.replace);V0.replace=null;if(l){l.vid=null;l.aid=DSX.addAsset(src);DSX.RL(l);DSX.commit();DSX.refresh()}}else await DSX.addImage(src,{nm:f.name.replace(/\.[^.]+$/,'')})}}},true);

/* ---------- config: image & video, in a sensible order ---------- */
const DP=DSX.DP,SH=DSX.SHEETS;
const sp=h=>h.split(/(?=<div class="dsg2">)/);const ttl=g=>(g.match(/<h5>([^<]*)<\/h5>/)||[])[1]||'';
const num=(lab,k,val,step)=>`<label class="dsn"><span>${lab}</span><input type="number" data-t="num" data-k="${k}" data-o="" step="${step}" min="0" value="${Math.round(val*100)/100}"></label>`;
const rng=(lab,k,min,max,step,val,u)=>`<label class="dsr"><span>${lab}</span><input type="range" data-t="rng" data-k="${k}" data-o="" min="${min}" max="${max}" step="${step}" value="${val}"><output>${Math.round(val*100)/100}${u||''}</output></label>`;
const tog=(lab,k,val)=>`<label class="dstg"><span>${lab}</span><input type="checkbox" data-t="chk" data-k="${k}" data-o="" ${val?'checked':''}><i></i></label>`;
const chips=(k,o,cur)=>`<div class="dscp">${o.map(a=>`<button class="${String(cur)==String(a[0])?'on':''}" data-t="chip" data-k="${k}" data-o="" data-v="${a[0]}">${a[1]}</button>`).join('')}</div>`;
const bt=(a,t,i,x='')=>`<button class="dsbt ${x}" data-vx="${a}">${i?DSX.ico(i,16):''}${t}</button>`;
const PLAY='M7 4l13 8-13 8z',PAUSE='M7 4h3v16H7zM14 4h3v16h-3z',CAM='M4 7h4l2-3h4l2 3h4v13H4zM12 10a3.5 3.5 0 100 7 3.5 3.5 0 000-7z',REST='M4 12a8 8 0 108-8v4M12 4L8 8l4 4';
const ORDER=['Video','Image','Fit & crop','Filters','Adjust','Background colour','Retouch'];
const fmt=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function videoGroups(l){const p=Object.assign(VP0(),l.vp||{});const d=l.dur||0;const poster=DSX.D.assets[l.aid]||'';
 const pl=`<div class="dsg2"><h5>Video</h5><div class="dxvt"><i style="background-image:url(${poster})"></i><div><span>${DSX.esc(l.nm||'Video')}</span><small>${d?fmt(d)+' · ':''}${p.play?'Playing':'Paused'} in editor</small></div></div>`
  +`<div class="dsbr two">${bt('vplay',p.play?'Pause':'Play',p.play?PAUSE:PLAY,'pri')}${bt('vcover','Set cover','img')}</div><div class="dsbr two">${bt('replace','Replace video','up2')}${bt('vflip','Flip','flipH')}</div></div>`;
 const pb=`<div class="dsg2"><h5>Playback</h5>${tog('Loop','vp.loop',p.loop)}${tog('Muted','vp.mute',p.mute)}${p.mute?'':rng('Volume','vp.vol',0,1,.01,p.vol)}<h6 class="dsh6">Speed</h6>${chips('vp.rate',[[.5,'0.5×'],[1,'1×'],[1.5,'1.5×'],[2,'2×']],p.rate)}</div>`;
 const tr=`<div class="dsg2"><h5>Trim</h5><div class="dsg4 w2">${num('Start (s)','vp.st',p.st,.1)}${num('End (s)','vp.en',p.en,.1)}</div><p class="dshint">End 0 plays to the last frame. Export uses the cover frame.</p></div>`;
 return [pl,pb,tr]}
const oImg=DP.Image;
DP.Image=function(l){
 if(isVid(l)){
  let g=sp(oImg.apply(this,arguments)).filter(x=>x.indexOf('<div class="dsg2">')==0);
  const keep=g.filter(x=>/^(Filters)$/.test(ttl(x)));
  const fit=g.find(x=>ttl(x)=='Image');let fg='';
  if(fit){const body=fit.replace(/<div class="dsbr">[^]*?<\/div>/,'').replace('<h5>Image</h5>','<h5>Fit & crop</h5>');fg=body}
  return videoGroups(l).join('')+fg+keep.join('')}
 /* image: Image → Filters → Adjust → Background → Retouch (retouch was first before) */
 const g=sp(oImg.apply(this,arguments));const head=g[0].indexOf('<div class="dsg2">')==0?'':g.shift();
 g.sort((a,b)=>{const ia=ORDER.indexOf(ttl(a)),ib=ORDER.indexOf(ttl(b));return (ia<0?3:ia)-(ib<0?3:ib)});
 return head+g.join('')};
const oDes=SH.design;
SH.design=function(){const h=oDes.apply(this,arguments);const l=SEL()[0];return isVid(l)?h.replace(/(data-a="Image">)Image</,'$1Video<'):h};
const oIns=SH.insert;
SH.insert=function(){const h=oIns.apply(this,arguments);return h.replace(/(<button class="dsbt " data-ds="upload">[^]*?)Upload image<\/button>/,'$1Upload image</button>'+bt('addvid','Add video','M4 6h12v12H4zM16 10l5-3v10l-5-3'))};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-vx]');if(!b)return;const a=b.dataset.vx,l=SEL()[0];
 if(a=='addvid'){V().replace=null;$('#dsfile').click();return}
 if(!l)return;
 if(a=='replace'){V().replace=l.id;$('#dsfile').click()}
 else if(a=='vplay'){l.vp=Object.assign(VP0(),l.vp||{});l.vp.play=l.vp.play?0:1;DSX.commit();DSX.refresh()}
 else if(a=='vflip'){l.fx=l.fx?0:1;DSX.RL(l);DSX.commit();DSX.moveOverlay&&DSX.moveOverlay()}
 else if(a=='vcover'){const v=$(`.dsl[data-l="${l.id}"] video`);if(!v||!v.videoWidth){DSX.toast('Let the video load first');return}
  const k=Math.min(1,1280/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=Math.round(v.videoWidth*k);c.height=Math.round(v.videoHeight*k);
  c.getContext('2d').drawImage(v,0,0,c.width,c.height);l.aid=DSX.addAsset(c.toDataURL('image/jpeg',.82));DSX.RL(l);DSX.commit();DSX.refresh();DSX.toast('Cover updated')}},true);
/* ---------- layers: frames > groups > layers, unique names, rename in place ---------- */
const TYPE_NM=l=>l.t=='image'?(isVid(l)?'Video':'Image'):l.t=='path'?'Drawing':l.t=='text'?'Text':(DSX.SHAPES&&DSX.SHAPES[l.t])||'Layer';
const TICO={text:'text',image:'img',path:'pen'};
function names(f){ /* display name for every layer / group in a frame; custom names win, defaults are unique */
 const out={},cnt={},seen={};f.gn=f.gn||{};
 f.layers.forEach(l=>{const tn=TYPE_NM(l);let n;
  if(l.t=='text'&&(!l.nm||l.nm=='Text'))n=String(l.tx||'').replace(/\s+/g,' ').trim().slice(0,28)||'Text';
  else if(l.nm&&l.nm!==tn&&l.nm!=='Layer'&&l.nm!=='Image')n=l.nm;
  else{cnt[tn]=(cnt[tn]||0)+1;n=tn+' '+cnt[tn]}
  seen[n]=(seen[n]||0)+1;out[l.id]=seen[n]>1?n+' '+seen[n]:n});
 let gi=0;const gname={};f.layers.forEach(l=>{if(l.gid&&!(l.gid in gname)){gi++;gname[l.gid]=f.gn[l.gid]||('Group '+gi)}});
 return{l:out,g:gname}}
DSX.layerName=id=>{const f=DSX.frameOf(id);return f?names(f).l[id]:''};
const LC=()=>{const v=V();v.lc=v.lc||{};return v.lc};
const closed=(id,dflt)=>{const c=LC();return id in c?c[id]:dflt};
const ic=(n,s)=>DSX.ico(n,s||16);
function rowHTML(l,nm,depth){const S=V();
 return `<div class="dslr ${S.sel.includes(l.id)?'on':''}${l.hd?' hid':''}" style="--d:${depth}" data-ds="pick" data-a="${l.id}" data-fid="${(DSX.frameOf(l.id)||{}).id}" data-gid="${l.gid||''}"><span class="ti">${ic(isVid(l)?'M4 6h12v12H4zM16 10l5-3v10l-5-3':TICO[l.t]||'shape',16)}</span><span class="nm" data-rn="l" data-id="${l.id}" title="Double-click to rename">${DSX.esc(nm)}</span><button data-ds="lvis" data-a="${l.id}" aria-label="Toggle visibility">${ic(l.hd?'eyeoff':'eye')}</button><button data-ds="llock" data-a="${l.id}" aria-label="Lock">${ic(l.lk?'lock':'unlock')}</button></div>`}
SH.layers=function(){const S=V(),D0=DSX.D,cur=DSX.F();if(!cur)return '<p class="dshint">No frames yet.</p>';
 let h=`<div class="dsbr" style="margin:6px 0 8px"><button class="dsbt" data-ds="selall">${ic('multi')}Select all</button><button class="dsbt" data-ds="sheet:frames">${ic('frame')}Frames</button></div><div class="dstree">`;
 D0.frames.forEach(f=>{const nm=names(f),shut=closed(f.id,f.id!=cur.id),n=f.layers.length;
  h+=`<div class="dsfh ${f.id==cur.id?'cur':''}" data-fid="${f.id}"><button class="dstw ${shut?'shut':''}" data-vx="ftog" data-id="${f.id}" aria-label="Collapse">${ic('down',14)}</button><span class="ti">${ic('frame',16)}</span><span class="nm" data-rn="f" data-id="${f.id}" data-vx="fgo" title="Double-click to rename">${DSX.esc(f.nm)}</span><small>${n}</small></div>`;
  if(shut)return;
  if(!n){h+='<p class="dshint" style="margin:2px 0 6px 34px">Empty frame.</p>';return}
  const done={};
  f.layers.slice().reverse().forEach(l=>{
   if(l.gid){if(done[l.gid])return;done[l.gid]=1;
    const kids=f.layers.filter(x=>x.gid==l.gid).reverse(),gshut=closed(l.gid,false),on=kids.every(k=>S.sel.includes(k.id)),hid=kids.every(k=>k.hd),lk=kids.every(k=>k.lk);
    h+=`<div class="dslr dsgrow ${on?'on':''}${hid?' hid':''}" style="--d:1" data-vx="gpick" data-id="${l.gid}" data-f="${f.id}" data-fid="${f.id}"><button class="dstw ${gshut?'shut':''}" data-vx="gtog" data-id="${l.gid}" aria-label="Collapse group">${ic('down',14)}</button><span class="ti">${ic('grp',16)}</span><span class="nm" data-rn="g" data-id="${l.gid}" data-f="${f.id}" title="Double-click to rename">${DSX.esc(nm.g[l.gid])}</span><small>${kids.length}</small><button data-vx="gvis" data-id="${l.gid}" data-f="${f.id}" aria-label="Toggle visibility">${ic(hid?'eyeoff':'eye')}</button><button data-vx="glock" data-id="${l.gid}" data-f="${f.id}" aria-label="Lock">${ic(lk?'lock':'unlock')}</button></div>`;
    if(!gshut)kids.forEach(k=>{h+=rowHTML(k,nm.l[k.id],2)})}
   else h+=rowHTML(l,nm.l[l.id],1)})});
 return h+'</div><p class="dshint" style="margin-top:10px">Drag a row to change its order, drop it on a group to add it, or between top-level rows to take it out of its group. Double-click a name to rename it.</p>'};
let lastClk={id:'',t:0};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#dsbd [data-vx]');if(!b)return;const a=b.dataset.vx,id=b.dataset.id;
 const fr=()=>DSX.D.frames.find(f=>f.id==(b.dataset.f||(DSX.frameOf(id)||{}).id));
 if(a=='ftog'||a=='gtog'){e.stopPropagation();const c=LC(),f=a=='ftog'?DSX.D.frames.find(x=>x.id==id):null;c[id]=!closed(id,f?f.id!=DSX.F().id:false);DSX.refresh()}
 else if(a=='fgo'){if(e.detail>1)return;V().cf=id;DSX.select([],1);DSX.refresh()}
 else if(a=='gpick'){if(e.target.closest('[data-rn]')&&lastClk.id==='g'+id&&performance.now()-lastClk.t<450)return;if(e.target.closest('[data-rn]'))lastClk={id:'g'+id,t:performance.now()};const f=fr();if(!f)return;DSX.select(f.layers.filter(l=>l.gid==id).map(l=>l.id));DSX.refresh()}
 else if(a=='gvis'||a=='glock'){e.stopPropagation();const f=fr();if(!f)return;const k=a=='gvis'?'hd':'lk',kids=f.layers.filter(l=>l.gid==id),v=kids.every(l=>l[k])?0:1;kids.forEach(l=>{l[k]=v;DSX.RL(l)});DSX.commit();DSX.refresh()}},true);
const oRf=DSX.refresh;DSX.refresh=function(){if(!window.__rnForce&&document.querySelector('#dsbd .dsrn'))return;return oRf.apply(this,arguments)};
/* rename in place (double-click or Enter on a selected row's name) */
function rename(sp){if(!sp||sp.querySelector('input'))return;const kind=sp.dataset.rn,id=sp.dataset.id;const old=sp.textContent;
 const inp=document.createElement('input');inp.className='dsrn';inp.value=old;inp.setAttribute('aria-label','Rename');sp.textContent='';sp.appendChild(inp);inp.focus();inp.select();
 let done=0;const fin=ok=>{if(done)return;done=1;const v=inp.value.trim();
  if(ok&&v&&v!==old){
   if(kind=='f'){const f=DSX.D.frames.find(x=>x.id==id);if(f)f.nm=v}
   else if(kind=='g'){const f=DSX.D.frames.find(x=>x.id==sp.dataset.f);if(f){f.gn=f.gn||{};f.gn[id]=v}}
   else{const l=DSX.LAY(id);if(l)l.nm=v}
   DSX.commit()}
  else if(ok&&!v&&kind=='l'){const l=DSX.LAY(id);if(l&&l.nm){l.nm='';DSX.commit()}}  /* empty = back to automatic name */
  window.__rnForce=1;try{DSX.refresh()}finally{window.__rnForce=0}};
 inp.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key=='Enter')fin(1);else if(ev.key=='Escape')fin(0)});
 inp.addEventListener('blur',()=>fin(1));['click','dblclick','pointerdown'].forEach(t=>inp.addEventListener(t,ev=>ev.stopPropagation()))}
document.addEventListener('click',e=>{const sp=e.target.closest&&e.target.closest('#dsbd [data-rn]');if(!sp||sp.querySelector('input'))return;const id=sp.dataset.rn+sp.dataset.id,t=performance.now();
 if(lastClk.id==id&&t-lastClk.t<450){lastClk={id:'',t:0};e.preventDefault();e.stopPropagation();rename(sp)}else lastClk={id,t}},true);
document.addEventListener('dblclick',e=>{const sp=e.target.closest&&e.target.closest('#dsbd [data-rn]');if(sp){e.preventDefault();e.stopPropagation();rename(sp)}},true);
document.addEventListener('keydown',e=>{if(e.key!='F2')return;const sp=document.querySelector('#dsbd .dslr.on [data-rn]');if(sp&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName)){e.preventDefault();rename(sp)}},true);
/* ---------- layers: drag rows to reorder, regroup, pull out of groups, move between frames ---------- */
{const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
 const ROW='#dsbd .dstree > .dsfh, #dsbd .dstree > .dslr',desk=()=>document.body.classList.contains('dx-ds');
 const fOf=id=>DSX.D.frames.find(f=>f.id==id),rowsNow=()=>$$(ROW).filter(r=>r.offsetParent);
 const GAP=3,FHX=6,IND=14;
 let dg=null,raf=0,lastE=null,supp=0,busy=0;
 document.addEventListener('pointerdown',e=>{
  if(e.button||busy||!desk()||V().proto)return;
  const row=e.target.closest&&e.target.closest(ROW);if(!row||e.target.closest('button,input,textarea'))return;
  const fid=row.dataset.fid;if(!fid)return;
  const kind=row.classList.contains('dsfh')?'f':row.classList.contains('dsgrow')?'g':'l';
  dg={row,kind,fid,gid:kind=='g'?row.dataset.id:'',id:row.dataset.a||'',sx:e.clientX,sy:e.clientY,on:0,ids:[],t:null}},true);
 function start(){
  const f=fOf(dg.fid),bd=$('#dsbd'),tree=$('#dsbd .dstree');if(!f||!bd||!tree){dg=null;return}
  let ids=[];
  if(dg.kind=='g')ids=f.layers.filter(l=>l.gid==dg.gid).map(l=>l.id);
  else if(dg.kind=='l'){const S=V().sel,multi=S.includes(dg.id)&&S.length>1&&S.every(i=>f.layers.some(l=>l.id==i));ids=multi?f.layers.filter(l=>S.includes(l.id)).map(l=>l.id):[dg.id]}
  dg.ids=ids;dg.on=1;
  if(dg.kind!='f'&&ids.length){const S=V().sel;if(ids.length!=S.length||ids.some(i=>!S.includes(i)))DSX.select(ids,1)}
  document.body.classList.add('dsdragging');tree.classList.add('dsdrag');if(dg.kind=='f')tree.classList.add('dsfdrag');
  const b0=bd.getBoundingClientRect().top,sc=bd.scrollTop;
  const R=rowsNow().map(el=>{const r=el.getBoundingClientRect();return{el,top:r.top-b0+sc,h:r.height,fh:el.classList.contains('dsfh'),g:el.classList.contains('dsgrow'),gid:el.dataset.gid||'',a:el.dataset.a||'',id:el.dataset.id||'',fid:el.dataset.fid}});
  dg.R=R;
  const inBlk=r=>dg.kind=='f'?(r.fh&&r.fid==dg.fid):dg.kind=='g'?((r.g&&r.id==dg.gid)||(!r.g&&!r.fh&&r.gid==dg.gid)):(!r.fh&&!r.g&&ids.includes(r.a));
  dg.blk=R.filter(inBlk);dg.lead=R.find(r=>r.el===dg.row)||dg.blk[0];
  if(!dg.blk.length||!dg.lead){cleanup();dg=null;return}
  let o=0;dg.blk.forEach(r=>{r.so=o;o+=r.h+GAP});dg.bh=o-GAP;dg.bfh=dg.blk[0].fh;
  dg.Rf=R.filter(r=>!dg.blk.includes(r));dg.top0=R[0].top;
  dg.orig=R.slice(0,R.indexOf(dg.lead)).filter(r=>!dg.blk.includes(r)).length;
  dg.grab=dg.kind=='f'?dg.lead.h/2:(dg.sy-b0+sc)-dg.lead.top;
  dg.dep=r=>r.fh?1:r.g?1:(r.gid?2:1);dg.curDep=dg.dep(dg.lead);
  dg.blk.forEach(r=>{r.el.classList.add('dsdgblk','on')});
  try{getSelection().removeAllRanges()}catch(_){}
  dg.slot=-1;dg.depth=dg.curDep}
 /* where would the row land, and what would that do to the data? */
 function target(e,y){
  const f2c=dg.kind=='f'?null:null;
  const R=dg.kind=='f'?dg.R.filter(r=>r.fh):dg.R,Rf=dg.Rf,moved=new Set(dg.ids);
  const out={slot:dg.orig,depth:dg.curDep,t:null,hl:null};
  const bd=$('#dsbd'),br=bd.getBoundingClientRect();
  if(e.clientX<br.left-30||e.clientX>br.right+30||e.clientY<br.top-10||e.clientY>br.bottom+10)return out;
  if(!R.length)return out;
  const hit=R.find(r=>y<r.top+r.h+2)||R[R.length-1],top=y<hit.top+hit.h/2,idx=r=>Rf.indexOf(r);
  if(dg.kind=='f'){if(dg.blk.includes(hit))return out;out.t={k:'f',to:hit.fid,before:top};out.slot=top?idx(hit):idx(hit)+1;out.depth=1;return out}
  const f2=fOf(hit.fid);if(!f2)return out;
  const head=g=>R.find(r=>r.g&&r.id==g),kids=g=>R.filter(r=>!r.g&&!r.fh&&r.gid==g&&!dg.blk.includes(r));
  const outside=(g,above)=>{const mem=f2.layers.filter(l=>l.gid==g&&!moved.has(l.id));if(!mem.length)return false;
   if(above){const h=head(g);if(!h||dg.blk.includes(h))return false;out.slot=idx(h);out.t={f:f2.id,anchor:mem[mem.length-1].id,side:'above',gid:''}}
   else{const k=kids(g),last=k.length?k[k.length-1]:head(g);if(!last||dg.blk.includes(last))return false;out.slot=idx(last)+1;out.t={f:f2.id,anchor:mem[0].id,side:'below',gid:''}}
   out.depth=1;return true};
  const none=()=>{out.slot=dg.orig;out.depth=dg.curDep;out.t=null;return out};
  if(hit.fh){out.t={f:f2.id,front:1,gid:''};out.slot=idx(hit)+1;out.depth=1;out.hl=hit.el;return out}
  if(hit.g){const g=hit.id,mem=f2.layers.filter(l=>l.gid==g&&!moved.has(l.id));if(!mem.length)return none();
   if(dg.kind=='g'||top)return outside(g,top||false)?out:none();
   out.t={f:f2.id,anchor:mem[mem.length-1].id,side:'above',gid:g};out.slot=idx(hit)+1;out.depth=2;out.hl=hit.el;return out}
  const a=hit.a,g=hit.gid;
  if(g){
   if(dg.kind=='g')return moved.has(a)?none():outside(g,top)?out:none();
   const kr=R.filter(r=>!r.g&&!r.fh&&r.gid==g),lastKid=kr[kr.length-1]===hit,firstKid=kr[0]===hit,gut=e.clientX<br.left+62;
   if(!top&&lastKid&&gut)return outside(g,false)?out:none();      /* pull out below the group */
   if(top&&firstKid&&gut)return outside(g,true)?out:none();       /* pull out above the group */
   if(moved.has(a))return none();
   out.t={f:f2.id,anchor:a,side:top?'above':'below',gid:g};out.slot=top?idx(hit):idx(hit)+1;out.depth=2;return out}
  if(moved.has(a))return none();
  out.t={f:f2.id,anchor:a,side:top?'above':'below',gid:''};out.slot=top?idx(hit):idx(hit)+1;out.depth=1;return out}
 /* positions every row would have if the dragged block sat in `slot` */
 function layout(slot){const Rf=dg.Rf,res=new Map();let pos=dg.top0,first=1;
  const put=(h,fh)=>{if(!first)pos+=GAP+(fh?FHX:0);first=0;const t=pos;pos+=h;return t};
  for(let i=0;i<=Rf.length;i++){if(i==slot)dg.slotTop=put(dg.bh,dg.bfh);if(i<Rf.length){const r=Rf[i];res.set(r,put(r.h,r.fh)-r.top)}}
  if(slot>Rf.length)dg.slotTop=put(dg.bh,dg.bfh);
  return res}
 const tf=(x,y)=>`translate(${x}px,${y}px)`;
 function paint(o,y,settle){
  if(o.slot!==dg.slot){dg.slot=o.slot;dg.lay=layout(o.slot);dg.lay.forEach((dy,r)=>{r.el.style.transform=dy?tf(0,dy):''})}
  $$('#dsbd .dsdt').forEach(r=>{if(r!==o.hl)r.classList.remove('dsdt')});if(o.hl)o.hl.classList.add('dsdt');
  dg.depth=o.depth;
  const stackTop=settle?dg.slotTop:y-dg.grab-dg.lead.so;
  dg.blk.forEach(r=>{const dx=dg.kind=='l'?(o.depth-dg.dep(r))*IND:0;r.el.style.transform=tf(dx,stackTop+r.so-r.top)})}
 function upd(e){const bd=$('#dsbd');if(!bd||!e)return;const br=bd.getBoundingClientRect(),y=e.clientY-br.top+bd.scrollTop;
  const o=target(e,y);dg.t=o.t;paint(o,y,0)}
 function auto(e){cancelAnimationFrame(raf);const bd=$('#dsbd');if(!bd)return;const r=bd.getBoundingClientRect();let v=0;
  if(e.clientY<r.top+40)v=-Math.min(18,Math.ceil((r.top+40-e.clientY)/3));else if(e.clientY>r.bottom-40)v=Math.min(18,Math.ceil((e.clientY-(r.bottom-40))/3));
  if(!v)return;const step=()=>{if(!dg||!dg.on)return;bd.scrollTop+=v;upd(lastE);raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
 function cleanup(){cancelAnimationFrame(raf);document.body.classList.remove('dsdragging');
  $$('#dsbd .dstree .dsfh,#dsbd .dstree .dslr').forEach(r=>{r.style.transform='';r.classList.remove('dsdt','dsdgblk','settle')});
  const t=$('#dsbd .dstree');t&&t.classList.remove('dsdrag','dsfdrag')}
 window.addEventListener('pointermove',e=>{
  if(!dg)return;
  if(!dg.on){if(Math.hypot(e.clientX-dg.sx,e.clientY-dg.sy)<5)return;start();if(!dg)return}
  e.preventDefault();lastE=e;upd(e);auto(e)},true);
 const end=ok=>{if(!dg)return;const d=dg;dg=null;cancelAnimationFrame(raf);if(!d.on)return;supp=1;setTimeout(()=>supp=0,120);busy=1;
  d.blk.forEach(r=>r.el.classList.add('settle'));
  if(ok&&d.t){dg=d;const bd=$('#dsbd');paint({slot:d.slot,depth:d.depth,hl:null},0,1);dg=null;
   setTimeout(()=>{busy=0;cleanup();apply(d,d.t)},200)}
  else{d.R.forEach(r=>r.el.style.transform='');
   setTimeout(()=>{busy=0;cleanup();DSX.refresh()},220)}};
 window.addEventListener('pointerup',()=>end(1),true);
 window.addEventListener('pointercancel',()=>end(0),true);
 window.addEventListener('blur',()=>end(0));
 window.addEventListener('keydown',e=>{if(e.key=='Escape'&&dg&&dg.on){e.stopPropagation();e.preventDefault();end(0)}},true);
 window.addEventListener('click',e=>{if(supp){supp=0;e.stopPropagation();e.preventDefault()}},true);
 const oRf2=DSX.refresh;DSX.refresh=function(){if(dg&&dg.on)return;return oRf2.apply(this,arguments)};
 function apply(d,t){const D0=DSX.D;
  if(t.k=='f'){const i=D0.frames.findIndex(f=>f.id==d.fid);if(i<0)return;const [fr]=D0.frames.splice(i,1);let j=D0.frames.findIndex(f=>f.id==t.to);if(j<0){D0.frames.splice(i,0,fr);return}if(!t.before)j++;D0.frames.splice(j,0,fr);
   DSX.RA();DSX.commit();DSX.refresh();DSX.toast('Frame moved');return}
  const src=fOf(d.fid),dst=fOf(t.f);if(!src||!dst)return;
  const mv=new Set(d.ids),moved=src.layers.filter(l=>mv.has(l.id));if(!moved.length)return;
  const was=moved.map(l=>l.gid||''),keep=new Set();
  new Set(was.filter(Boolean)).forEach(g=>{if(src.layers.filter(l=>l.gid==g).every(l=>mv.has(l.id)))keep.add(g)});
  src.layers=src.layers.filter(l=>!mv.has(l.id));
  const cross=src!==dst;
  moved.forEach(l=>{
   if(cross){l.x=Math.round(l.x+src.x-dst.x);l.y=Math.round(l.y+src.y-dst.y)}
   if(t.gid)l.gid=t.gid;else if(l.gid&&!keep.has(l.gid))l.gid='';
   if(cross&&l.gid&&src.gn&&src.gn[l.gid]){dst.gn=dst.gn||{};dst.gn[l.gid]=src.gn[l.gid]}});
  if(t.front)dst.layers.push(...moved);
  else{const i=dst.layers.findIndex(l=>l.id==t.anchor);if(i<0)dst.layers.push(...moved);else dst.layers.splice(t.side=='above'?i+1:i,0,...moved)}
  const lc=V().lc=V().lc||{};if(t.gid)lc[t.gid]=false;if(cross){lc[dst.id]=false;V().cf=dst.id}
  cross?DSX.RA():DSX.RF(src);DSX.commit();DSX.refresh();
  const msg=cross?'Moved to '+dst.nm:t.gid&&was.some(g=>g!=t.gid)?'Added to group':!t.gid&&was.some((g,i)=>g&&!keep.has(g))?'Taken out of the group':d.ids.length>1?'Layers moved':'Layer moved';DSX.toast(msg)}
}
})();
