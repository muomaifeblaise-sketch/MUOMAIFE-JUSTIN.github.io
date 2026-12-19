
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const inDS=()=>{try{return !!$('#ds')&&(typeof S=='undefined'||S.name=='dstudio')}catch(e){return !!$('#ds')}};
const MAC=/Mac|iPhone|iPad/.test(navigator.platform||'');
const kf=k=>MAC?k.replace('Ctrl+','⌘').replace('Shift+','⇧').replace('Alt+','⌥'):k;
const toast=m=>window.DSX&&DSX.toast?DSX.toast(m):0;
function fire(attr,val,a){const ds=$('#ds');if(!ds)return;const b=document.createElement('button');b.setAttribute(attr,val);if(a!=null)b.dataset.a=a;b.style.display='none';ds.appendChild(b);b.click();b.remove()}
const slug=s=>String(s||'design').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase()||'design';

/* ================= 1 · Templix colour picker (replaces the system one) ================= */
const cp={el:null,t:null,h:0,s:1,v:1};
const h2r=h=>{h=h.replace('#','');if(h.length==3)h=h.replace(/./g,c=>c+c);const n=parseInt(h,16)||0;return[n>>16&255,n>>8&255,n&255]};
const r2h=(r,g,b)=>'#'+[r,g,b].map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0')).join('');
function r2v(r,g,b){r/=255;g/=255;b/=255;const m=Math.max(r,g,b),n=Math.min(r,g,b),d=m-n;let h=0;if(d){h=m==r?((g-b)/d)%6:m==g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,m?d/m:0,m]}
function v2r(h,s,v){const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return[f(5)*255,f(3)*255,f(1)*255]}
const EYE='<svg viewBox="0 0 24 24"><path d="M14.5 5.5l4 4M3 21l1-4 9.5-9.5 3 3L7 20l-4 1zM16 4l1.5-1.5a2.1 2.1 0 013 3L19 7"/></svg>';
const PRE=['#FFFFFF','#D9D6CF','#8A8A8A','#2A2A2E','#0A0A0A','#FF704D','#FFB347','#FFE94A','#D7F36A','#16C79A','#4FA3EE','#2D6BFF','#9464F5','#FF3CAC','#FFB9D0','#B9D9FF'];
function cpBuild(){const e=document.createElement('div');e.id='txcp';e.setAttribute('role','dialog');e.setAttribute('aria-label','Colour');
 e.innerHTML=`<div class="cp-sv"><i class="cp-k"></i></div><div class="cp-row">${window.EyeDropper?`<button type="button" class="cp-eye" aria-label="Pick from screen">${EYE}</button>`:''}<i class="cp-cur"></i><div class="cp-hue"><i class="cp-hk"></i></div></div><div class="cp-in"><label><input class="cp-x" maxlength="7" spellcheck="false" autocomplete="off">HEX</label><label><input class="cp-r" type="number" min="0" max="255">R</label><label><input class="cp-g" type="number" min="0" max="255">G</label><label><input class="cp-b" type="number" min="0" max="255">B</label></div><div class="cp-pal"></div><div class="cp-ft"><button type="button" class="cp-done">Done</button></div>`;
 document.body.appendChild(e);
 const drag=(el,fn)=>{el.addEventListener('pointerdown',ev=>{ev.preventDefault();el.setPointerCapture(ev.pointerId);fn(ev);const mv=m=>fn(m),up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);cpFire(1)};el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up)})};
 drag($('.cp-sv',e),ev=>{const r=ev.currentTarget.getBoundingClientRect();cp.s=Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width));cp.v=1-Math.max(0,Math.min(1,(ev.clientY-r.top)/r.height));cpApply()});
 drag($('.cp-hue',e),ev=>{const r=ev.currentTarget.getBoundingClientRect();cp.h=Math.max(0,Math.min(359.9,(ev.clientX-r.left)/r.width*360));cpApply()});
 const hx=$('.cp-x',e);hx.addEventListener('input',()=>{let v=hx.value.trim();if(v&&v[0]!='#')v='#'+v;if(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i.test(v)){cpSet(v);cpFire(0)}});hx.addEventListener('change',()=>cpFire(1));
 ['r','g','b'].forEach((k,i)=>{const n=$('.cp-'+k,e);n.addEventListener('input',()=>{const c=[$('.cp-r',e).value,$('.cp-g',e).value,$('.cp-b',e).value].map(x=>Math.max(0,Math.min(255,+x||0)));cpSet(r2h(...c),1);cpFire(0)});n.addEventListener('change',()=>cpFire(1))});
 $('.cp-eye',e)&&$('.cp-eye',e).addEventListener('click',async()=>{try{const r=await new EyeDropper().open();cpSet(r.sRGBHex);cpFire(1)}catch(x){}});
 $('.cp-done',e).addEventListener('click',cpClose);
 $('.cp-pal',e).addEventListener('click',ev=>{const b=ev.target.closest('button[data-c]');if(b){cpSet(b.dataset.c);cpFire(1)}});
 e.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key=='Enter'||ev.key=='Escape')cpClose()});
 return e}
function cpSet(hex,keepHue){const[r,g,b]=h2r(hex);const[h,s,v]=r2v(r,g,b);if(!keepHue||s>0)cp.h=s>0&&v>0?h:cp.h;cp.s=s;cp.v=v;cpPaint(true)}
function cpApply(){cpPaint(false);cpFire(0)}
function cpHex(){const[r,g,b]=v2r(cp.h,cp.s,cp.v);return r2h(r,g,b)}
function cpPaint(fromInputs){const e=cp.el;if(!e)return;const hex=cpHex(),[r,g,b]=h2r(hex);const sv=$('.cp-sv',e);sv.style.background=`linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(${cp.h},100%,50%))`;const k=$('.cp-k',e);k.style.left=cp.s*100+'%';k.style.top=(1-cp.v)*100+'%';k.style.background=hex;$('.cp-hk',e).style.left=cp.h/360*100+'%';$('.cp-hk',e).style.background=`hsl(${cp.h},100%,50%)`;$('.cp-cur',e).style.background=hex;
 const a=document.activeElement;if(a!==$('.cp-x',e))$('.cp-x',e).value=hex.toUpperCase();if(a!==$('.cp-r',e))$('.cp-r',e).value=r;if(a!==$('.cp-g',e))$('.cp-g',e).value=g;if(a!==$('.cp-b',e))$('.cp-b',e).value=b}
function cpFire(final){const t=cp.t;if(!t)return;const hex=cpHex();if(t.value.toLowerCase()!==hex){t.value=hex;t.dispatchEvent(new Event('input',{bubbles:true}))}if(final)t.dispatchEvent(new Event('change',{bubbles:true}))}
function cpOpen(inp){const e=cp.el||(cp.el=cpBuild());cp.t=inp;const proj=(window.DSX&&DSX.D&&DSX.D.colors||[]).slice(0,10);
 $('.cp-pal',e).innerHTML=[...proj,...PRE].filter((c,i,a)=>a.findIndex(x=>x.toLowerCase()==c.toLowerCase())==i).slice(0,24).map(c=>`<button type="button" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('');
 cpSet(/^#[0-9a-f]{6}$/i.test(inp.value)?inp.value:'#9464F5');
 const a=(inp.offsetWidth?inp:inp.closest('label')||inp.parentNode).getBoundingClientRect();e.classList.add('on');const W=248,H=e.offsetHeight||380;let left=Math.max(8,Math.min(a.left,innerWidth-W-8)),top=a.bottom+8;if(top+H>innerHeight-8)top=Math.max(8,a.top-H-8);e.style.left=left+'px';e.style.top=top+'px'}
function cpClose(){if(!cp.el)return;cpFire(1);cp.el.classList.remove('on');cp.t=null}
document.addEventListener('click',e=>{const i=e.target.closest&&e.target.closest('input[type=color]');if(!i)return;e.preventDefault();e.stopPropagation();cp.el&&cp.el.classList.contains('on')&&cp.t===i?cpClose():cpOpen(i)},true);
document.addEventListener('pointerdown',e=>{if(cp.el&&cp.el.classList.contains('on')&&!e.target.closest('#txcp')&&!e.target.closest('input[type=color],label:has(input[type=color])'))cpClose()},true);
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&cp.el&&cp.el.classList.contains('on')){e.stopPropagation();cpClose()}},true);

/* ================= 2 · Video export ================= */
const VF={mp4:['MP4','mp4'],webm:['WebM','webm'],gif:['GIF','gif']},isV=f=>!!VF[f];
const RES={xs:360,sm:480,hd:720,fhd:1080,orig:0},X=()=>DSX.EX,gv=(k,d)=>{const v=X()[k];return v==null?d:v};
function vset(){const E=X(),gif=E.fmt=='gif';let fps=gv('vfps',gif?15:30);const ok=gif?[10,15,20]:[24,30,60];if(!ok.includes(+fps))fps=gif?15:30;let res=gv('vres',gif?'sm':'hd');if(gif&&!['xs','sm','hd'].includes(res))res='sm';if(!gif&&res=='xs')res='sm';return{len:+gv('vlen',0),res,mo:gv('vmo','none'),fps:+fps,br:+gv('vbr',0),lp:gif?1:+gv('vlp',1),hold:+gv('vhold',0),ez:gv('vez','smooth')}}
const ev2=n=>Math.max(2,Math.round(n/2)*2);
function dims(f,res){let s=res=='orig'||!RES[res]?1:RES[res]/Math.min(f.w,f.h);const mx=Math.max(f.w,f.h)*s;if(mx>4096)s*=4096/mx;return{s,W:ev2(f.w*s),H:ev2(f.h*s)}}
SHEETS_PATCH();
function SHEETS_PATCH(){const go=()=>{if(!window.DSX||!DSX.SHEETS||!DSX.ui||!DSX.SHEETS.export)return setTimeout(go,200);if(DSX.SHEETS.export.__v53)return;const old=DSX.SHEETS.export,U=DSX.ui;
 DSX.SHEETS.export=function(){const E=X();if(isV(E.fmt)&&(E.scope=='sel'||E.scope=='canvas'))E.scope='frame';let h=old.apply(this,arguments);
  h=h.replace(/(<h5>Format<\/h5><div class="dscp">)([\s\S]*?)(<\/div>)/,(m,a,b,c)=>a+b+Object.keys(VF).map(k=>`<button class="${E.fmt==k?'on':''}" data-t="chip" data-k="fmt" data-o="e" data-v="${k}">${VF[k][0]}</button>`).join('')+c);
  if(!isV(E.fmt))return h;
  h=h.replace(/<button[^>]*data-k="scope"[^>]*data-v="(sel|canvas)"[^>]*>[^<]*<\/button>/g,'');
  h=h.replace(/<div class="dsg2"><h5>Size<\/h5>[\s\S]*?<\/div>(<p class="dshint">[\s\S]*?<\/p>)?<\/div>/,'');
  const s=vset(),gif=E.fmt=='gif',f=DSX.F&&DSX.F(),d=f?dims(f,s.res):null;
  const resO=gif?[['xs','360p'],['sm','480p'],['hd','720p']]:[['sm','480p'],['hd','720p'],['fhd','1080p'],['orig','Original']];
  let p=U.grp('Length',U.chips('vlen',[[0,'Auto'],[3,'3 s'],[5,'5 s'],[10,'10 s'],[15,'15 s']],s.len,'e')+'<p class="dshint">Auto follows your longest video clip, or 5 s when the frame has none.</p>')
   +U.grp('Resolution',U.chips('vres',resO,s.res,'e')+(d?`<p class="dshint">${d.W} × ${d.H} px</p>`:''))
   +U.grp('Motion',U.chips('vmo',[['none','None'],['fade','Fade in'],['slide','Slide up'],['zoom','Slow zoom'],['pop','Pop']],s.mo,'e'))
   +`<details class="dsdet" data-vx ${E.vadv?'open':''}><summary>Advanced rendering</summary>`
   +U.grp('Frame rate',U.chips('vfps',gif?[[10,'10 fps'],[15,'15 fps'],[20,'20 fps']]:[[24,'24 fps'],[30,'30 fps'],[60,'60 fps']],s.fps,'e'))
   +(gif?'':U.grp('Quality',U.chips('vbr',[[0,'Auto'],[4,'4 Mbps'],[8,'8 Mbps'],[16,'16 Mbps']],s.br,'e'))+U.grp('Repeat',U.chips('vlp',[[1,'Once'],[2,'Twice'],[3,'3 times']],s.lp,'e')))
   +U.grp('Easing',U.chips('vez',[['smooth','Smooth'],['linear','Linear']],s.ez,'e'))
   +U.grp('Hold last frame',U.chips('vhold',[[0,'None'],[1,'1 s'],[2,'2 s']],s.hold,'e'))+'</details>'
   +`<div class="dsbr big">${U.btn('vxrender','Render '+VF[E.fmt][0],'dl','lm')}${U.btn('vxshare','Share','share')}</div><p class="dshint">${gif?'GIFs use 256 colours and no sound.':'Video clips are recorded as they play, so a 10 s export takes about 10 s. Sound is not included.'}</p>`;
  return h.replace(/<div class="dsbr big">[\s\S]*?<\/div>/,p)};
 DSX.SHEETS.export.__v53=1};go()}
document.addEventListener('toggle',e=>{if(e.target.matches&&e.target.matches('details[data-vx]'))X().vadv=e.target.open},true);
let busy=false,MAP=new Map();
function patchCtx(on){const P=CanvasRenderingContext2D.prototype;if(on){if(P.__o)return;P.__o={d:P.drawImage,p:P.createPattern};const o=P.__o;P.drawImage=function(im,...a){const m=MAP.get(im);return o.d.call(this,m?m.c:im,...a)};P.createPattern=function(im,r){const m=MAP.get(im);return o.p.call(this,m?m.c:im,r)}}else if(P.__o){P.drawImage=P.__o.d;P.createPattern=P.__o.p;delete P.__o}}
async function loadVids(f){const D=DSX.D,L=[],add=(url,pid,vp)=>{if(url&&pid)L.push({url,pid,vp:Object.assign({play:1,rate:1,st:0,en:0},vp||{})})};
 (f.layers||[]).forEach(l=>{if(l.hd)return;if(l.t=='image'&&l.vid&&DSX.vids&&DSX.vids[l.vid])add(DSX.vids[l.vid],l.aid,l.vp);if(l.fl&&l.fl.t=='video'&&l.fl.aid)add(D.assets[l.fl.aid],l.fl.pid||l.fl.aid)});
 if(f.bg&&f.bg.t=='video'&&f.bg.aid)add(D.assets[f.bg.aid],f.bg.pid||f.bg.aid);
 const out=[];for(const q of L){const im=await DSX.imgCache(q.pid);if(!im||!im.naturalWidth)continue;const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.loop=true;v.src=q.url;
  const ok=await new Promise(r=>{v.onloadedmetadata=()=>r(1);v.onerror=()=>r(0);setTimeout(()=>r(0),5000)});if(!ok)continue;
  const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const cx=c.getContext('2d');const dur=v.duration||1,st=Math.max(0,+q.vp.st||0),en=+q.vp.en>0?Math.min(+q.vp.en,dur):dur;
  const e={v,c,cx,st,en:+q.vp.en>0?en:0,span:Math.max(.1,en-st),rate:Math.max(.0625,Math.min(16,+q.vp.rate||1)),play:q.vp.play!==0};MAP.set(im,e);out.push(e)}
 return out}
const drawV=e=>{try{e.cx.drawImage(e.v,0,0,e.c.width,e.c.height)}catch(x){}};
async function startVids(E){await Promise.all(E.map(async e=>{e.v.currentTime=e.st;e.v.playbackRate=e.rate;if(e.v.readyState<2)await new Promise(r=>{e.v.onloadeddata=r;setTimeout(r,2500)});if(e.play)await e.v.play().catch(()=>{});drawV(e)}))}
function syncVids(E){E.forEach(e=>{const v=e.v;if(e.en>0&&v.currentTime>=e.en)v.currentTime=e.st;else if(v.currentTime<e.st-.05)v.currentTime=e.st;drawV(e)})}
const seek=(v,t)=>new Promise(r=>{let d=0;const fin=()=>{if(!d){d=1;r()}};v.onseeked=fin;try{v.currentTime=Math.max(0,Math.min(t,(v.duration||t)-.01))}catch(x){fin()}setTimeout(fin,900)});
async function seekVids(E,u){for(const e of E){const tt=e.st+((e.play?u*e.rate:0)%e.span);await seek(e.v,tt);drawV(e)}}
function mkMotion(set,base){const ez=set.ez=='linear'?x=>x:x=>1-Math.pow(1-x,3);return u=>{switch(set.mo){case'fade':return{a:ez(Math.min(1,u/.8)),s:1,y:0};case'slide':{const p=ez(Math.min(1,u/.9));return{a:p,s:1,y:(1-p)*.07}}case'zoom':return{a:1,s:1+.12*Math.min(1,u/base),y:0};case'pop':{const p=Math.min(1,u/.7),e=1-Math.pow(1-p,3);return{a:Math.min(1,p*3),s:p<1?.82+.18*e+Math.sin(p*Math.PI)*.05:1,y:0}}default:return{a:1,s:1,y:0}}}}
function overlay(title,sub){const o=document.createElement('div');o.id='txv';o.innerHTML=`<div class="vc"><h4>${title}</h4><p>${sub}</p><div class="vb"><i></i></div><div class="vp"><span class="vt">Preparing…</span><span class="vn">0%</span></div><button type="button">Cancel</button></div>`;document.body.appendChild(o);const u={cancel:false,set(p,t){$('.vb i',o).style.width=Math.round(p*100)+'%';$('.vn',o).textContent=Math.round(p*100)+'%';if(t)$('.vt',o).textContent=t},close(){o.remove()}};$('button',o).onclick=()=>{u.cancel=true;$('.vt',o).textContent='Cancelling…'};return u}
/* GIF writer: fixed 256-colour palette with ordered dithering */
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function quant(d,W,H){const o=new Uint8Array(W*H);let p=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++,p++){const q=(B4[(y&3)*4+(x&3)]-7.5)*4,i=p*4;let r=d[i]+q,g=d[i+1]+q,b=d[i+2]+q*2;r=r<0?0:r>255?255:r;g=g<0?0:g>255?255:g;b=b<0?0:b>255?255:b;o[p]=((r|0)>>5)<<5|((g|0)>>5)<<2|((b|0)>>6)}return o}
function lzw(ix){const out=[];let cur=0,nb=0,cs=9,next=258;const dict=new Map();const emit=c=>{cur|=c<<nb;nb+=cs;while(nb>=8){out.push(cur&255);cur>>>=8;nb-=8}};emit(256);let pre=ix[0];for(let i=1;i<ix.length;i++){const k=ix[i],key=pre*256+k,f=dict.get(key);if(f!==undefined)pre=f;else{emit(pre);if(next===4096){emit(256);dict.clear();next=258;cs=9}else{if(next>=(1<<cs))cs++;dict.set(key,next++)}pre=k}}emit(pre);emit(257);if(nb>0)out.push(cur&255);return out}
function Gif(W,H){const P=[],w16=(a,v)=>a.push(v&255,v>>8&255);const h=[71,73,70,56,57,97];w16(h,W);w16(h,H);h.push(0xF7,0,0);for(let i=0;i<256;i++)h.push(Math.round(((i>>5)&7)*255/7),Math.round(((i>>2)&7)*255/7),Math.round((i&3)*255/3));h.push(0x21,0xFF,0x0B,...'NETSCAPE2.0'.split('').map(c=>c.charCodeAt(0)),3,1,0,0,0);P.push(new Uint8Array(h));
 return{add(ix,cs){const g=[0x21,0xF9,4,0x04];w16(g,cs);g.push(0,0,0x2C);w16(g,0);w16(g,0);w16(g,W);w16(g,H);g.push(0,8);P.push(new Uint8Array(g));const d=lzw(ix),n=Math.ceil(d.length/255),b=new Uint8Array(d.length+n+1);let o=0;for(let i=0;i<d.length;i+=255){const l=Math.min(255,d.length-i);b[o++]=l;b.set(d.slice(i,i+l),o);o+=l}b[o]=0;P.push(b)},blob(){P.push(new Uint8Array([0x3B]));return new Blob(P,{type:'image/gif'})}}}
function pickMime(fmt){if(typeof MediaRecorder=='undefined')return null;const L=fmt=='mp4'?['video/mp4;codecs=avc1.42E01E','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm']:['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];return L.find(m=>MediaRecorder.isTypeSupported(m))||null}
async function renderOne(f,set,fmt,ui){const{s,W,H}=dims(f,set.res);const ents=await loadVids(f);try{
 let base=set.len||(ents.length?Math.max(...ents.map(e=>e.span/e.rate)):5);base=Math.min(60,Math.max(1,base));const total=base*set.lp+set.hold,mot=mkMotion(set,base);
 const rc=document.createElement('canvas');rc.width=W;rc.height=H;const x=rc.getContext('2d',{willReadFrequently:fmt=='gif'});let bg='#ffffff';
 const paint=(b,u)=>{const m=mot(u);x.save();x.fillStyle=bg;x.fillRect(0,0,W,H);x.globalAlpha=m.a;x.translate(W/2,H/2+m.y*H);x.scale(m.s,m.s);x.drawImage(b,-W/2,-H/2,W,H);x.restore()};
 let bc=await DSX.frameCanvas(f,s);try{const px=bc.getContext('2d').getImageData(1,1,1,1).data;if(px[3]>200)bg=r2h(px[0],px[1],px[2])}catch(e){}
 if(fmt=='gif'){const n=Math.max(1,Math.round(total*set.fps)),g=new Gif(W,H);for(let i=0;i<n&&!ui.cancel;i++){const t=i/set.fps,u=t<base*set.lp?t%base:base;if(ents.length){await seekVids(ents,u);bc=await DSX.frameCanvas(f,s)}paint(bc,u);g.add(quant(x.getImageData(0,0,W,H).data,W,H),Math.max(2,Math.round(100/set.fps)));ui.set((i+1)/n,'Frame '+(i+1)+' of '+n);await sleep(0)}return ui.cancel?null:{blob:g.blob(),ext:'gif'}}
 const mime=pickMime(fmt);if(!mime){toast('Video recording isn’t supported in this browser. Try GIF.');return null}
 const ext=mime.startsWith('video/mp4')?'mp4':'webm';if(fmt=='mp4'&&ext!='mp4')toast('MP4 isn’t supported in this browser, so this is a WebM.');
 const bps=set.br?set.br*1e6:Math.max(2e6,Math.min(20e6,W*H*set.fps*.1)),rec=new MediaRecorder(rc.captureStream(set.fps),{mimeType:mime,videoBitsPerSecond:bps}),chunks=[];rec.ondataavailable=e=>e.data&&e.data.size&&chunks.push(e.data);const done=new Promise(r=>rec.onstop=r);
 paint(bc,0);await startVids(ents);rec.start(500);const t0=performance.now();
 while(!ui.cancel){const ts=performance.now(),t=(ts-t0)/1000;if(t>=total)break;const u=t<base*set.lp?t%base:base;if(ents.length){syncVids(ents);bc=await DSX.frameCanvas(f,s)}paint(bc,u);ui.set(Math.min(.99,t/total),'Recording '+t.toFixed(1)+' / '+total.toFixed(1)+' s');await sleep(Math.max(0,1000/set.fps-(performance.now()-ts)))}
 paint(bc,base);await sleep(220);rec.stop();await done;return ui.cancel?null:{blob:new Blob(chunks,{type:mime.split(';')[0]}),ext}
 }finally{ents.forEach(e=>{e.v.pause();e.v.removeAttribute('src');e.v.load()});MAP.clear()}}
async function exportVideo(share){if(busy)return;const E=X(),D=DSX.D,fmt=E.fmt;if(!isV(fmt))return;const frames=E.scope=='all'?D.frames.slice():[DSX.F()].filter(Boolean);if(!frames.length){toast('Add a frame first');return}
 busy=true;patchCtx(true);const set=vset();const ui=overlay('Rendering '+VF[fmt][0],fmt=='gif'?'Building the animation frame by frame.':'Keep this tab open while the video is recorded.');
 try{let n=0;for(const f of frames){if(ui.cancel)break;const r=await renderOne(f,set,fmt,ui);if(!r)break;const name=slug(D.name)+(frames.length>1?'-'+slug(f.nm):'')+'.'+r.ext;n++;
   if(share&&navigator.canShare){const file=new File([r.blob],name,{type:r.blob.type});if(navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:D.name})}catch(e){}continue}}
   const a=document.createElement('a');a.href=URL.createObjectURL(r.blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6000)}
  toast(ui.cancel?'Export cancelled':n?'Exported '+n+' '+VF[fmt][0]+' file'+(n>1?'s':''):'Export failed')}
 catch(e){console.error(e);toast('Video export failed. Try a smaller resolution.')}
 finally{patchCtx(false);MAP.clear();ui.close();busy=false}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ds="vxrender"],[data-ds="vxshare"],[data-ds="doexport"]');if(!b)return;if(b.dataset.ds=='doexport'&&!(window.DSX&&isV(X().fmt)))return;e.stopPropagation();e.preventDefault();exportVideo(b.dataset.ds=='vxshare')},true);

/* ================= 3 · Figma-style main menu on the ··· button ================= */
const CHK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',CHV='<svg class="tm-v" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',BAK='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
const V=()=>DSX.V,sheet=n=>()=>DSX.openSheet(n),act=a=>()=>fire('data-ds',a),dock=a=>()=>{const b=$('#ds .dsdock [data-a="'+a+'"]');b&&b.click()};
function tgl(k){const c=document.createElement('input');c.type='checkbox';c.dataset.t='chk';c.dataset.k=k;c.dataset.o='v';c.checked=!V()[k];c.style.display='none';$('#ds').appendChild(c);c.dispatchEvent(new Event('change',{bubbles:true}));c.remove()}
function zoom100(){const r=$('#dsview').getBoundingClientRect();DSX.zoomAt(r.left+r.width/2,r.top+r.height/2,1)}
let FORCE=false;
function doClear(){const oc=window.confirm;window.confirm=()=>true;FORCE=true;try{fire('data-ds','clearall')}finally{FORCE=false;window.confirm=oc}}
function newProject(){const D=DSX.D;if(!D||!D.frames||!D.frames.length){doClear();return}
 $('#txns')&&$('#txns').remove();const o=document.createElement('div');o.id='txns';o.innerHTML=`<div class="nc" role="dialog" aria-label="Save before starting a new project"><h4>Save this project first?</h4><p>Starting a new project clears “${String(D.name||'Untitled design').replace(/[<&]/g,'')}” from the canvas.</p><button type="button" class="pri" data-n="save">Save and continue</button><button type="button" data-n="skip">Don’t save</button><button type="button" data-n="cancel">Cancel</button></div>`;document.body.appendChild(o);
 const end=()=>{o.remove();document.removeEventListener('keydown',esc,true)},esc=e=>{if(e.key=='Escape'){e.stopPropagation();end()}};document.addEventListener('keydown',esc,true);
 o.addEventListener('click',e=>{if(e.target===o){end();return}const b=e.target.closest('[data-n]');if(!b)return;const a=b.dataset.n;end();if(a=='save'){fire('data-ds','saveproj');setTimeout(doClear,400)}else if(a=='skip')doClear()});setTimeout(()=>$('.pri',o).focus(),30)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ds="clearall"]');if(!b||FORCE)return;e.preventDefault();e.stopPropagation();newProject()},true);
function showKeys(){const rows=[['New project','Ctrl+N'],['Actions','Ctrl+K'],['Save project file','Ctrl+S'],['Export','Ctrl+Shift+E'],['Undo','Ctrl+Z'],['Redo','Ctrl+Shift+Z'],['Duplicate','Ctrl+D'],['Select all','Ctrl+A'],['Move tool','V'],['Text','T'],['Rectangle','R'],['Ellipse','O'],['Frame','F'],['Draw','P'],['Delete','Del'],['Nudge','Arrows'],['Zoom','Ctrl + wheel']];const k=document.createElement('div');k.id='txks';k.innerHTML=`<div class="kc"><h4>Keyboard shortcuts</h4>${rows.map(r=>`<div class="kr"><span>${r[0]}</span><span>${kf(r[1])}</span></div>`).join('')}</div>`;k.onclick=e=>{if(e.target===k)k.remove()};document.body.appendChild(k);const esc=e=>{if(e.key=='Escape'){k.remove();document.removeEventListener('keydown',esc,true)}};document.addEventListener('keydown',esc,true)}
const MENU=[
 {l:'Back to files',run:act('exit')},'-',
 {l:'Actions…',k:'Ctrl+K',actions:1},'-',
 {l:'File',sub:[{l:'New project',k:'Ctrl+N',run:newProject},{l:'New page',run:sheet('frames')},{l:'Open project file…',run:act('importproj')},{l:'Save project file',k:'Ctrl+S',run:act('saveproj')},'-',{l:'Place image…',run:()=>$('#dsfile')&&$('#dsfile').click()},'-',{l:'Export…',k:'Ctrl+Shift+E',run:sheet('export')},{l:'Export as video…',run:()=>{X().fmt='mp4';DSX.openSheet('export')}}]},
 {l:'Edit',sub:[{l:'Undo',k:'Ctrl+Z',run:act('undo')},{l:'Redo',k:'Ctrl+Shift+Z',run:act('redo')},'-',{l:'Copy',k:'Ctrl+C',n:1,run:act('copy')},{l:'Paste',k:'Ctrl+V',run:act('paste')},{l:'Duplicate',k:'Ctrl+D',n:1,run:act('dup')},{l:'Delete',k:'Del',n:1,run:act('del')},'-',{l:'Select all',k:'Ctrl+A',run:act('selall')}]},
 {l:'View',sub:[{l:'Zoom in',run:act('zin')},{l:'Zoom out',run:act('zout')},{l:'Zoom to fit all',run:act('fitall')},{l:'Zoom to frame',run:act('fitcur')},{l:'Zoom to 100%',run:zoom100},'-',{l:'Snap to guides',chk:()=>!!V().snap,run:()=>tgl('snap')},{l:'Dot grid',chk:()=>!!V().grid,run:()=>tgl('grid')},'-',{l:'Canvas colour…',run:()=>{const b=$('#dxcv');b?b.click():DSX.openSheet('more')}},{l:'Layers',run:sheet('layers')},{l:'Preview prototype',run:act('play')}]},
 {l:'Object',sub:[{l:'Group',n:2,run:act('group')},{l:'Ungroup',n:1,run:act('ungroup')},'-',{l:'Lock / unlock',n:1,run:act('lockt')},{l:'Flip horizontal',n:1,run:act('flipH')},{l:'Flip vertical',n:1,run:act('flipV')}]},
 {l:'Text',sub:[{l:'Add text box',k:'T',run:()=>DSX.setTool('text')},{l:'Browse fonts…',run:sheet('fonts')},{l:'Font packs…',run:sheet('fpack')},{l:'Upload a font…',run:()=>$('#dsfont')&&$('#dsfont').click()}]},
 {l:'Arrange',sub:[{l:'Bring to front',n:1,run:act('front')},{l:'Send to back',n:1,run:act('back')},'-',{l:'Align left',n:1,run:()=>fire('data-ds','align','l')},{l:'Align centre',n:1,run:()=>fire('data-ds','align','ch')},{l:'Align right',n:1,run:()=>fire('data-ds','align','r')}]},
 {l:'Vector',sub:[{l:'Pen / draw',k:'P',run:()=>DSX.setTool('draw')},{l:'Rectangle',k:'R',run:()=>{V().shape='rect';DSX.setTool('shape')}},{l:'Ellipse',k:'O',run:()=>{V().shape='ellipse';DSX.setTool('shape')}},{l:'Frame',k:'F',run:()=>DSX.setTool('frame')},{l:'Brush',run:dock('brush')}]},'-',
 {l:'Plugins',sub:[{l:'Marketplace',run:dock('market')},{l:'Assets & plugins',run:sheet('res')},{l:'Plixie',run:sheet('plixie')}]},
 {l:'Widgets',sub:[{l:'Add elements…',run:sheet('insert')},{l:'Draw…',run:sheet('draw')}]},
 {l:'Preferences',sub:[{l:'Snap to guides',chk:()=>!!V().snap,run:()=>tgl('snap')},{l:'Dot grid',chk:()=>!!V().grid,run:()=>tgl('grid')},{l:'Canvas & project settings…',run:sheet('more')}]},
 {l:'Libraries',sub:[{l:'Colour palettes',run:sheet('color')},{l:'Font packs',run:sheet('fpack')},{l:'Assets',run:sheet('res')},{l:'Design health',run:sheet('health')}]},'-',
 {l:'Help and account',sub:[{l:'Keyboard shortcuts',run:showKeys},{l:'About Templix',run:()=>toast('Templix Design Studio')}]}];
const get=p=>p.split('.').reduce((a,i)=>a?(a.sub||a)[+i]:a,MENU);
const narrow=()=>innerWidth<640;
function items(list,pre,isSub){return list.map((it,i)=>{if(it==='-')return'<div class="tm-sep"></div>';const p=pre+i,dis=it.n&&V().sel.length<it.n;return`<button type="button" class="tm-i${dis?' dis':''}" data-p="${p}">${isSub?`<span class="tm-c">${it.chk&&it.chk()?CHK:''}</span>`:''}<span class="tm-l">${it.l}</span>${it.k?`<kbd>${kf(it.k)}</kbd>`:''}${it.sub?CHV:''}</button>`}).join('')}
let M=null,SUB=null,rootHTML='';
function place(el,ax,ay,w){el.style.left=Math.max(8,Math.min(ax,innerWidth-(el.offsetWidth||w)-8))+'px';const h=el.offsetHeight;let top=ay;if(top+h>innerHeight-8)top=Math.max(8,innerHeight-8-h);el.style.top=top+'px';el.style.maxHeight=innerHeight-top-8+'px'}
function openMenu(actions){closeMenu();const btn=$('.dszc [data-a="more"]')||$('#dszoom');const r=btn?btn.getBoundingClientRect():{left:20,bottom:70,top:60};
 M=document.createElement('div');M.id='txm';const root=document.createElement('div');root.className='tm-p tm-r';rootHTML=items(MENU,'',false);root.innerHTML=rootHTML;M.appendChild(root);document.body.appendChild(M);
 const below=r.bottom+10;place(root,r.left,below,232);requestAnimationFrame(()=>root.classList.add('on'));
 M.addEventListener('pointerdown',e=>{if(e.target===M)closeMenu()});M.addEventListener('click',onClick);M.addEventListener('pointerover',onHover);
 if(actions)showActions()}
function closeMenu(){if(M){M.remove();M=null;SUB=null}}
function showSub(el){const it=get(el.dataset.p),root=$('.tm-r',M);if(!it||!it.sub)return;$$('.tm-i',root).forEach(x=>x.classList.toggle('hot',x===el));SUB&&SUB.remove();
 if(narrow()){root.innerHTML=`<button type="button" class="tm-back">${BAK}${it.l}</button>`+items(it.sub,el.dataset.p+'.',true);root.scrollTop=0;return}
 SUB=document.createElement('div');SUB.className='tm-p tm-s';SUB.innerHTML=items(it.sub,el.dataset.p+'.',true);M.appendChild(SUB);const pr=root.getBoundingClientRect(),r=el.getBoundingClientRect();let left=pr.right+6;if(left+SUB.offsetWidth>innerWidth-8)left=pr.left-SUB.offsetWidth-6;place(SUB,left,r.top-6,232);SUB.style.left=Math.max(8,left)+'px';requestAnimationFrame(()=>SUB.classList.add('on'))}
function showActions(){const root=$('.tm-r',M);SUB&&SUB.remove();const flat=[];const walk=(l,par)=>l.forEach(it=>{if(it==='-'||it.actions||it.l=='Back to files')return;it.sub?walk(it.sub,it.l):flat.push({it,par})});walk(MENU,'');
 root.innerHTML=`<button type="button" class="tm-back">${BAK}Actions</button><div class="tm-search"><input placeholder="Search actions" aria-label="Search actions" autocomplete="off"></div><div class="tm-ls"></div>`;const inp=$('input',root),ls=$('.tm-ls',root);
 const draw=()=>{const q=inp.value.trim().toLowerCase(),L=flat.filter(x=>!q||(x.it.l+' '+x.par).toLowerCase().includes(q)).slice(0,14);ls.innerHTML=L.length?L.map((x,i)=>`<button type="button" class="tm-i${x.it.n&&V().sel.length<x.it.n?' dis':''}" data-a="${flat.indexOf(x)}"><span class="tm-l">${x.it.l}<span class="tm-par">${x.par}</span></span>${x.it.k?`<kbd>${kf(x.it.k)}</kbd>`:''}</button>`).join(''):'<p style="padding:10px;font-size:12px;opacity:.6">No matching actions</p>'};
 inp.addEventListener('input',draw);inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Enter'){const b=$('.tm-i:not(.dis)',ls);b&&b.click()}else if(e.key=='Escape')closeMenu()});M._flat=flat;draw();setTimeout(()=>inp.focus(),30)}
function onHover(e){if(narrow()||e.pointerType=='touch')return;const el=e.target.closest('.tm-r .tm-i');if(!el)return;const it=get(el.dataset.p);if(it&&it.sub)showSub(el);else if(SUB){SUB.remove();SUB=null;$$('.tm-r .tm-i',M).forEach(x=>x.classList.remove('hot'))}}
function onClick(e){const back=e.target.closest('.tm-back');if(back){const root=$('.tm-r',M);root.innerHTML=rootHTML;return}
 const b=e.target.closest('.tm-i');if(!b||b.classList.contains('dis'))return;
 if(b.dataset.a!=null){const x=M._flat[+b.dataset.a];closeMenu();x.it.run&&setTimeout(x.it.run,20);return}
 const it=get(b.dataset.p);if(!it)return;if(it.sub){showSub(b);return}if(it.actions){showActions();return}closeMenu();it.run&&setTimeout(it.run,20)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.dszc [data-a="more"]');if(!b)return;e.preventDefault();e.stopPropagation();M?closeMenu():openMenu()},true);
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&M){e.stopPropagation();closeMenu();return}if(!inDS())return;const m=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
 if(m&&k=='k'){e.preventDefault();openMenu(true)}else if(m&&k=='n'){e.preventDefault();newProject()}else if(m&&k=='s'){e.preventDefault();fire('data-ds','saveproj')}else if(m&&e.shiftKey&&k=='e'){e.preventDefault();DSX.openSheet('export')}},true);
addEventListener('resize',closeMenu);
})();
