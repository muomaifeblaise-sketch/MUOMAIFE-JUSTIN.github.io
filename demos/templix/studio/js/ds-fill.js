/* ===== Templix Design Studio — Fill tool + media fills + drop-to-fill ===== */
(function(){
const D=DSX.D,V=DSX.V,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const isM=f=>f&&(f.t=='image'||f.t=='video');
const canFill=l=>l&&!l.hd&&!l.lk&&l.t!='line'&&l.t!='arrow';
const nm=t=>t.k=='f'?(t.f.nm||'frame'):(t.l.nm||t.l.t);
const GR=[['#9464F5','#FF704D'],['#D7F36A','#3DC4FF'],['#FFB9D0','#9464F5'],['#FFD23F','#FF704D'],['#0A0A0A','#9464F5'],['#B9D9FF','#FAF8F3'],['#FF704D','#FFB9D0'],['#3DC4FF','#9464F5']];
const FL={paint:{mode:'solid',c:'#FF704D',g:GR[0],kind:null,aid:null,pid:''},vids:[],pend:null};
DSX.FL=FL;
/* ---- DOM render of image / video fills inside shapes ---- */
DSX.mediaFill=l=>{const f=l.fl;if(!isM(f)||l.t=='text'||l.t=='image'||l.t=='line'||l.t=='arrow'||(l.t=='path'&&l.po))return null;
 const src=D.assets[f.aid]||'',id='mc'+l.id,vb=l.t=='path'?[l.vw||24,l.vh||24]:[l.w,l.h];
 const tr=l.t=='path'?` transform="scale(${l.w/vb[0]} ${l.h/vb[1]})"`:'';
 const sty=`width:100%;height:100%;display:block;pointer-events:none;object-fit:${f.fit||'cover'};transform:translate(${f.ox||0}%,${f.oy||0}%) scale(${f.zm||1})`;
 const el=f.t=='video'?`<video src="${src}" muted loop autoplay playsinline draggable="false" style="${sty}"></video>`:`<img src="${src}" draggable="false" alt="" style="${sty}">`;
 const ol=DSX.svgStr(Object.assign({},l,{fl:{t:'solid',c:'#000000',c2:'#000000',c3:'',a:0,o:0}}));
 return `<svg width="0" height="0" style="position:absolute"><defs><clipPath id="${id}" clipPathUnits="userSpaceOnUse"><path d="${DSX.shapeD(l)}"${tr}/></clipPath></defs></svg><div class="dsmf" style="clip-path:url(#${id});opacity:${f.o==null?1:f.o}">${el}</div><div class="dsmo">${ol}</div>`};
/* frame background video */
const oFH=DSX.frameHTML;DSX.frameHTML=f=>{let h=oFH(f);if(f.bg&&f.bg.t=='video'&&f.bg.aid)h=h.replace(/(<div class="dsfb"[^>]*>)/,`$1<video class="dsbgv" src="${D.assets[f.bg.aid]||''}" muted loop autoplay playsinline style="object-fit:${f.bg.fit||'cover'}"></video>`);return h};
const oPF=DSX.paintFrame;DSX.paintFrame=async(ctx,f,s,off)=>{const b=f.bg;if(b&&b.t=='video'){f.bg=Object.assign({},b,{t:'image',aid:b.pid||b.aid});try{return await oPF(ctx,f,s,off)}finally{f.bg=b}}return oPF(ctx,f,s,off)};
/* ---- media helpers ---- */
const rd=f=>new Promise((r,j)=>{const x=new FileReader();x.onload=()=>r(x.result);x.onerror=j;x.readAsDataURL(f)});
const poster=src=>new Promise(r=>{const v=document.createElement('video');v.muted=true;v.preload='auto';v.playsInline=true;v.onloadeddata=()=>{v.currentTime=Math.min(.1,(v.duration||1)/2)};v.onseeked=()=>{try{const c=document.createElement('canvas');c.width=v.videoWidth||640;c.height=v.videoHeight||360;c.getContext('2d').drawImage(v,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.82))}catch(e){r('')}};v.onerror=()=>r('');v.src=src});
FL.load=async(file)=>{const vid=/^video\//.test(file.type),img=/^image\//.test(file.type);if(!vid&&!img){DSX.toast('Use an image or a video file');return null}
 if(vid&&file.size>40*1048576){DSX.toast('That video is over 40 MB. Try a shorter clip.');return null}
 const src=await rd(file),aid=DSX.addAsset(src);let pid='';if(vid){const p=await poster(src);if(p)pid=DSX.addAsset(p)}
 return{kind:vid?'video':'image',aid,pid,name:file.name}};
FL.pick=kind=>new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept=kind=='video'?'video/*':'image/*,.svg';i.onchange=async()=>{const f=i.files[0];res(f?await FL.load(f):null)};i.click()});
/* ---- apply a paint to a target ---- */
const mk=(old,p,text)=>{const b=Object.assign({},old||{});if(p.mode=='solid')return Object.assign(b,{t:'solid',c:p.c,stops:null});
 if(p.mode=='grad')return Object.assign(b,{t:'linear',c:p.g[0],c2:p.g[1],c3:'',a:b.a!=null?b.a:45,stops:null});
 const asImg=text&&p.kind=='video';return Object.assign(b,{t:asImg?'image':p.kind,aid:asImg?(p.pid||p.aid):p.aid,pid:p.pid||'',fit:'cover',zm:1,ox:0,oy:0,stops:null})};
FL.apply=(t,p,quiet)=>{p=p||FL.paint;if(p.mode!='solid'&&p.mode!='grad'&&!p.aid)return false;
 if(t.k=='f'){const f=t.f;f.bg=mk(f.bg,p);if(f.bg.t=='solid'||f.bg.t=='linear')f.bg.aid='';DSX.RF(f)}
 else{const l=t.l;if(l.t=='image'){if(p.mode=='solid'||p.mode=='grad')l.ibg=mk(l.ibg,p);else if(p.kind=='image'){l.aid=p.aid;l.fit='cover'}else{DSX.toast('Videos fill shapes and frames. Drop a photo to replace this one.');return false}DSX.RL(l)}
  else if(l.t=='line'||l.t=='arrow'){if(p.mode!='solid'){DSX.toast('Lines take a solid colour');return false}l.st.c=p.c;if(!l.st.w)l.st.w=4;DSX.RL(l)}
  else{l.fl=mk(l.fl,p,l.t=='text');DSX.RL(l)}}
 DSX.moveOverlay();if(!quiet){DSX.commit();DSX.refresh();DSX.toast('Filled '+nm(t))}return true};
FL.applySel=()=>{const L=DSX.SEL().filter(l=>!l.lk);if(!L.length)return 0;let n=0;L.forEach(l=>{if(FL.apply({k:'l',l,f:DSX.frameOf(l.id)},FL.paint,1))n++});if(n){DSX.commit();DSX.refresh();DSX.toast('Filled '+n+(n>1?' layers':' layer'))}return n};
/* ---- hit testing ---- */
const vr=()=>$('#dsview').getBoundingClientRect();
FL.hit=(cx,cy,skip)=>{const r=vr(),wx=(cx-r.left-V.px)/V.z,wy=(cy-r.top-V.py)/V.z,f=DSX.frameAt(wx,wy);if(!f)return null;const x=wx-f.x,y=wy-f.y;
 for(let i=f.layers.length-1;i>=0;i--){const l=f.layers[i];if(l.hd||l.lk||l.id==skip)continue;const a=-(l.rot||0)*Math.PI/180,dx=x-(l.x+l.w/2),dy=y-(l.y+l.h/2),rx=dx*Math.cos(a)-dy*Math.sin(a),ry=dx*Math.sin(a)+dy*Math.cos(a);
  if(Math.abs(rx)>l.w/2||Math.abs(ry)>l.h/2)continue;if(l.t=='ellipse'&&rx*rx/(l.w*l.w/4)+ry*ry/(l.h*l.h/4)>1)continue;return{k:'l',l,f}}
 return{k:'f',f}};
/* ---- drop signifier: outlines the target and offers two clearly labelled zones ---- */
const DZ={t:null};
const box=t=>{const f=t.f,l=t.l,z=V.z;return t.k=='f'?{x:f.x*z+V.px,y:f.y*z+V.py,w:f.w*z,h:f.h*z,r:0}:{x:(f.x+l.x)*z+V.px,y:(f.y+l.y)*z+V.py,w:l.w*z,h:l.h*z,r:l.rot||0}};
DZ.show=(t,pills,label)=>{const v=$('#dsview');if(!v||!t)return DZ.hide();let e=$('#dsdz');if(!e){e=document.createElement('div');e.id='dsdz';e.className='dsdz dsctrl';v.appendChild(e)}DZ.t=t;const b=box(t),vw=v.clientWidth;
 let h=`<i class="dsdzb${t.k=='f'?' fr':''}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;transform:rotate(${b.r}deg)"></i>`;
 if(pills){const isF=t.k=='f',isI=t.l&&t.l.t=='image',n=nm(t);const a=isF?'Fill background':isI?'Replace image':'Fill '+n,c=isF?'Add as image':'Place on top';
  const pw=300,px=Math.max(8,Math.min(vw-pw-8,b.x+b.w/2-pw/2)),py=(b.h>150&&b.w>pw+20)?b.y+b.h/2-24:Math.max(8,b.y-58);
  h+=`<div class="dsdzp" style="left:${px}px;top:${py}px"><b id="dszf" class="dsdzz fill"><svg viewBox="0 0 24 24"><path d="M19 11l-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11zM5 11h12M21 15s2 2.2 2 3.5a2 2 0 0 1-4 0C19 17.2 21 15 21 15z"/></svg>${a}</b><b id="dszp" class="dsdzz"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>${c}</b></div>`}
 else if(label)h+=`<span class="dsdzl" style="left:${b.x}px;top:${Math.max(4,b.y-26)}px">${label}</span>`;
 e.innerHTML=h;e.style.display='block'};
DZ.hide=()=>{DZ.t=null;const e=$('#dsdz');if(e){e.style.display='none';e.innerHTML=''}};
DZ.zone=(cx,cy)=>{let z=null;[['fill','#dszf'],['place','#dszp']].forEach(a=>{const el=$(a[1]);if(!el)return;const r=el.getBoundingClientRect(),on=cx>=r.left-6&&cx<=r.right+6&&cy>=r.top-10&&cy<=r.bottom+10;el.classList.toggle('on',on);if(on)z=a[0]});return z};
FL.DZ=DZ;
/* ---- drag sources: files, asset thumbnails, stock photos ---- */
const dtOK=e=>{const t=e.dataTransfer&&[...e.dataTransfer.types]||[];return t.includes('Files')||t.includes('text/x-txasset')};
const resolve=async(dt)=>{const raw=dt.getData('text/x-txasset');if(raw){const o=JSON.parse(raw);if(o.ds=='useasset')return{kind:'image',aid:o.a};try{const b=await(await fetch(`https://picsum.photos/seed/tx${o.a}/900/1200`)).blob();return{kind:'image',aid:DSX.addAsset(await rd(b))}}catch(e){DSX.toast('Couldn’t load the photo. Check your connection.');return null}}
 const f=[...(dt.files||[])][0];return f?FL.load(f):null};
const placeNew=async(m,t,cx,cy)=>{const r=vr(),wx=(cx-r.left-V.px)/V.z,wy=(cy-r.top-V.py)/V.z,f=t?t.f:DSX.frameAt(wx,wy)||DSX.F();if(!f)return;V.cf=f.id;if(m.kind=='video'){DSX.toast('Videos can fill a shape or frame. Drop it on a Fill zone.');return}
 const src=D.assets[m.aid],im=new Image();await new Promise(z=>{im.onload=z;im.onerror=z;im.src=src});const k=Math.min(f.w*.6/(im.naturalWidth||600),f.h*.6/(im.naturalHeight||600),1.6),w=Math.round((im.naturalWidth||600)*k),h=Math.round((im.naturalHeight||600)*k);
 const l=DSX.newImage(m.aid,w,h,{nm:'Image',fit:'fill'});l.x=Math.round(wx-f.x-w/2);l.y=Math.round(wy-f.y-h/2);FL.mute=1;DSX.addLayer(l,{keepPos:1});FL.mute=0};
let over=0;
document.addEventListener('dragover',e=>{const v=$('#dsview');if(!v||!v.contains(e.target)||!dtOK(e))return;e.preventDefault();e.dataTransfer.dropEffect='copy';over=1;const t=FL.hit(e.clientX,e.clientY);if(t&&!(t.k=='f'&&!t.f.layers.length&&0)){DZ.show(t,1);DZ.zone(e.clientX,e.clientY)}else DZ.hide()});
document.addEventListener('dragleave',e=>{if(over&&(!e.relatedTarget||!$('#dsview').contains(e.relatedTarget))){over=0;DZ.hide()}});
document.addEventListener('drop',async e=>{const v=$('#dsview');if(!v||!v.contains(e.target)||!dtOK(e))return;e.preventDefault();over=0;const z=DZ.zone(e.clientX,e.clientY),t=DZ.t;DZ.hide();
 if(t&&!z){DSX.toast('Drop on “Fill” or “Place on top” to choose');return}
 const m=await resolve(e.dataTransfer);if(!m)return;
 if(t&&z=='fill')FL.apply(t,Object.assign({mode:'media'},m));else await placeNew(m,t,e.clientX,e.clientY)});
document.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('[data-ds=useasset],[data-ds=photo]');if(b&&!b.draggable)b.draggable=true});
document.addEventListener('dragstart',e=>{const b=e.target.closest&&e.target.closest('[data-ds=useasset],[data-ds=photo]');if(!b)return;e.dataTransfer.setData('text/x-txasset',JSON.stringify({a:b.dataset.a,ds:b.dataset.ds}));e.dataTransfer.effectAllowed='copy'});
/* ---- drag an image layer on the canvas onto a shape ---- */
let PD=null;
document.addEventListener('pointerdown',e=>{const v=$('#dsview');PD=null;if(!v||V.tool!='select'||!v.contains(e.target)||e.target.closest('.dsctrl'))return;const el=e.target.closest('.dsl-image');if(!el)return;const l=DSX.LAY(el.dataset.l);if(l&&!l.lk)PD={id:l.id,sx:e.clientX,sy:e.clientY,x:l.x,y:l.y,go:0,z:null}},true);
document.addEventListener('pointermove',e=>{if(V.tool=='fill'&&!e.buttons){const v=$('#dsview');if(!v||!v.contains(e.target)||e.target.closest('.dsctrl'))return DZ.hide();const t=FL.hit(e.clientX,e.clientY);t?DZ.show(t,0,'Fill '+nm(t)):DZ.hide();return}
 if(!PD)return;if(!PD.go&&Math.hypot(e.clientX-PD.sx,e.clientY-PD.sy)<8)return;PD.go=1;const t=FL.hit(e.clientX,e.clientY,PD.id);if(t&&t.k=='l'&&canFill(t.l)){DZ.show(t,1);PD.z=DZ.zone(e.clientX,e.clientY)}else{DZ.hide();PD.z=null}},true);
document.addEventListener('pointerup',e=>{const p=PD;PD=null;if(!p||!p.go)return;const t=DZ.t,z=p.z||DZ.zone(e.clientX,e.clientY);DZ.hide();if(!t||z!='fill')return;
 setTimeout(()=>{const src=DSX.LAY(p.id);if(!src)return;const m={mode:'media',kind:'image',aid:src.aid,pid:''};src.x=p.x;src.y=p.y;const sf=DSX.frameOf(src.id);if(FL.apply(t,m,1)){const i=sf.layers.indexOf(src);sf.layers.splice(i,1);DSX.RF(sf);if(t.k=='l')DSX.select([t.l.id]);DSX.commit();DSX.toast('Filled '+nm(t)+'. Undo to get the image back')}},0)},true);
/* ---- offer after "add image" while a shape is selected ---- */
const oAL=DSX.addLayer;DSX.addLayer=function(l,o){const prev=FL.mute?[]:DSX.SEL().filter(x=>canFill(x)&&x.t!='image');const r=oAL.apply(this,arguments);if(l&&l.t=='image'&&prev.length&&!FL.mute)FL.offer(l,prev);return r};
FL.offer=(img,prev)=>{let c=$('#dsoffer');if(!c){c=document.createElement('div');c.id='dsoffer';c.className='dsoffer dsctrl';($('#ds')||document.body).appendChild(c)}
 const n=prev.length>1?prev.length+' shapes':'“'+(prev[0].nm||prev[0].t)+'”';c.innerHTML=`<span>Use this image to fill ${n}?</span><button data-fx="offerfill">Fill ${prev.length>1?'them':'shape'}</button><button data-fx="offerkeep">Keep as image</button>`;c.style.display='flex';c._img=img.id;c._prev=prev.map(x=>x.id);clearTimeout(c._t);c._t=setTimeout(()=>c.style.display='none',9000)};
/* ---- the Fill tool bar ---- */
const SW=()=>D.colors.concat(['#FFFFFF','#0A0A0A']).slice(0,10);
const thumbsH=()=>Object.keys(D.assets).filter(a=>/^data:image|^blob:|^http/.test(D.assets[a]||'')).slice(-7).map(a=>`<button data-fx="usea" data-a="${a}" class="${FL.paint.aid==a?'on':''}"><img src="${D.assets[a]}" alt=""></button>`).join('');
FL.render=()=>{const b=$('#dsfbar');if(!b)return;const p=FL.paint,n=DSX.SEL().filter(l=>!l.lk).length;
 const tabs=[['solid','Solid'],['grad','Gradient'],['image','Image'],['video','Video']].map(a=>`<button class="${(p.mode==a[0]||(p.mode=='media'&&p.kind==a[0]))?'on':''}" data-fx="mode" data-v="${a[0]}">${a[1]}</button>`).join('');
 const body=p.mode=='solid'?`<div class="fbsw">${SW().map(c=>`<button data-fx="col" data-v="${c}" class="${p.c==c?'on':''}" style="background:${c}"></button>`).join('')}<label class="fbcu" title="Custom colour"><input type="color" value="${p.c}" data-fx="cust"></label></div>`
 :p.mode=='grad'?`<div class="fbsw">${GR.map((g,i)=>`<button data-fx="grad" data-v="${i}" class="${p.g==g?'on':''}" style="background:linear-gradient(135deg,${g[0]},${g[1]})"></button>`).join('')}</div>`
 :(p.kind=='video'?`<div class="fbmd"><button class="fbch" data-fx="choose" data-kind="video">Choose a video…</button>${FL.vids.map((v,i)=>`<button data-fx="usev" data-i="${i}" class="${p.aid==v.aid?'on':''}"><img src="${D.assets[v.pid]||''}" alt=""></button>`).join('')}</div>`:`<div class="fbmd"><button class="fbch" data-fx="choose" data-kind="image">Choose an image…</button>${thumbsH()}</div>`);
 b.innerHTML=`<div class="fbt">${tabs}</div>${body}<div class="fbf"><span>${n?'Picking a fill applies it to your '+n+' selected. ':''}Tap any frame, shape or text to fill it.</span><button data-fx="close">Done</button></div>`};
FL.bar=on=>{let b=$('#dsfbar');if(!on){if(b)b.style.display='none';DZ.hide();return}if(!b){b=document.createElement('div');b.id='dsfbar';b.className='dsfbar dsctrl';($('#ds')||document.body).appendChild(b)}b.style.display='block';FL.render()};
const setP=(o,auto)=>{Object.assign(FL.paint,o);FL.render();if(auto&&DSX.SEL().length)FL.applySel()};
FL.tap=(e,wx,wy)=>{const t=FL.hit(e.clientX,e.clientY);if(!t)return;const p=FL.paint;
 if((p.mode=='image'||p.mode=='video'||p.mode=='media')&&!p.aid){FL.pend=t;FL.pick(p.kind||p.mode).then(m=>{if(m){m.mode='media';setP(m);if(m.kind=='video')FL.vids.push(m);FL.apply(FL.pend,FL.paint)}FL.pend=null});return}
 if(t.k=='l'&&V.sel.includes(t.l.id)&&V.sel.length>1){FL.applySel();return}DSX.select(t.k=='l'?[t.l.id]:[]);FL.apply(t,p)};
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-fx]');if(!b)return;const a=b.dataset.fx,p=FL.paint;
 if(a=='mode'){const v=b.dataset.v;if(v=='image'||v=='video')setP({mode:'media',kind:v,aid:null,pid:''});else setP({mode:v,kind:null})}
 else if(a=='col')setP({mode:'solid',c:b.dataset.v},1);
 else if(a=='grad')setP({mode:'grad',g:GR[+b.dataset.v]},1);
 else if(a=='choose'){const m=await FL.pick(b.dataset.kind);if(m){if(m.kind=='video')FL.vids.push(m);setP(Object.assign({mode:'media'},m),1)}}
 else if(a=='usea')setP({mode:'media',kind:'image',aid:b.dataset.a,pid:''},1);
 else if(a=='usev'){const v=FL.vids[+b.dataset.i];setP(Object.assign({mode:'media'},v),1)}
 else if(a=='close'){DSX.setTool('select')}
 else if(a=='offerfill'||a=='offerkeep'){const c=$('#dsoffer');c.style.display='none';if(a=='offerfill'){const img=DSX.LAY(c._img);if(!img)return;let n=0;c._prev.forEach(id=>{const l=DSX.LAY(id);if(l&&FL.apply({k:'l',l,f:DSX.frameOf(l.id)},{mode:'media',kind:'image',aid:img.aid,pid:''},1))n++});if(n){const f=DSX.frameOf(img.id);f.layers.splice(f.layers.indexOf(img),1);DSX.RF(f);DSX.select(c._prev);DSX.commit();DSX.toast('Filled. Undo to get the image back')}}}
 else if(a=='mpick'||a=='mfit'||a=='mrem'){const t=b.dataset.k=='bg'?[DSX.F()]:DSX.SEL();const get=x=>b.dataset.k=='bg'?x.bg:x.fl;
  if(a=='mpick'){const m=await FL.pick(b.dataset.kind);if(m)t.forEach(x=>{const fl=get(x);Object.assign(fl,{t:m.kind,aid:m.aid,pid:m.pid||''});b.dataset.k=='bg'?DSX.RF(x):DSX.RL(x)})}
  if(a=='mfit')t.forEach(x=>{get(x).fit=b.dataset.v;b.dataset.k=='bg'?DSX.RF(x):DSX.RL(x)});
  if(a=='mrem')t.forEach(x=>{const fl=get(x);fl.t='solid';fl.aid=b.dataset.k=='bg'?'':fl.aid;b.dataset.k=='bg'?DSX.RF(x):DSX.RL(x)});
  DSX.moveOverlay();DSX.commit();DSX.refresh()}});
document.addEventListener('input',e=>{const i=e.target;if(!i.dataset)return;if(i.dataset.fx=='cust')setP({mode:'solid',c:i.value.toUpperCase()},1);
 if(i.dataset.fx=='mzoom'){const bg=i.dataset.k=='bg',t=bg?[DSX.F()]:DSX.SEL();t.forEach(x=>{(bg?x.bg:x.fl).zm=+i.value;bg?DSX.RF(x):DSX.RL(x)});DSX.moveOverlay()}});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.fx=='mzoom')DSX.commit()});
/* ---- Fill editor in the Design sheet: media controls + entry points ---- */
const oFE=DSX.fillEd2;DSX.fillEd2=function(path,fl,o,label){const k=path=='bg'?'bg':'sel';
 if(isM(fl))return `<div class="dsg2"><h5>${label||'Fill'}</h5><div class="fbmed">${D.assets[fl.pid||fl.aid]?`<img src="${D.assets[fl.pid||fl.aid]}" alt="">`:''}<span>${fl.t=='video'?'Video':'Image'} fill</span></div><div class="dsbr"><button class="dsbt" data-fx="mpick" data-k="${k}" data-kind="${fl.t}">Replace</button><button class="dsbt" data-fx="mrem" data-k="${k}">Back to colour</button></div><div class="dscp">${[['cover','Fill'],['contain','Fit'],['fill','Stretch']].map(a=>`<button class="${(fl.fit||'cover')==a[0]?'on':''}" data-fx="mfit" data-k="${k}" data-v="${a[0]}">${a[1]}</button>`).join('')}</div><label class="dsr"><span>Zoom</span><input type="range" min="1" max="4" step=".01" value="${fl.zm||1}" data-fx="mzoom" data-k="${k}"></label></div>`;
 return oFE.apply(this,arguments)+`<div class="dsbr" style="margin:-4px 0 10px"><button class="dsbt" data-fx="mpick" data-k="${k}" data-kind="image">Image fill…</button><button class="dsbt" data-fx="mpick" data-k="${k}" data-kind="video">Video fill…</button></div>`};
/* ---- wire tool state ---- */
const oST=DSX.setTool;DSX.setTool=t=>{const r=oST(t);FL.bar(t=='fill');if(t!='fill'&&!PD)DZ.hide();return r};
const oSel=DSX.select;DSX.select=function(){const r=oSel.apply(this,arguments);if(V.tool=='fill')FL.render();return r};
})();
