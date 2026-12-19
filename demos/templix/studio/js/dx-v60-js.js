
(function(){
try{
const app=document.getElementById('app');if(!app||typeof Plixie==='undefined')return;
/* ---- mono Pixie: same drawing engine, recoloured black/white (bw = black body, white face; wb = white body, black face) ---- */
const BW={'894afd':'0d0d10','7938fd':'050507','4415c3':'2b2b31','5921de':'1c1c21','3b12ba':'000000','6422ee':'0a0a0c','fcf6f6':'ffffff','17043c':'0a0a0a','8545fe':'8c8c94','ff704d':'0a0a0a','d7f36a':'0a0a0a','a9bdff':'b4b4bc','b7c0e8':'b4b4bc','e4d8ff':'0a0a0a','1a0a2e':'000000'};
const WB={'894afd':'f7f7fa','7938fd':'e8e8ee','4415c3':'c9c9d2','5921de':'d9d9e0','3b12ba':'b8b8c2','6422ee':'cfcfd8','fcf6f6':'0b0b0d','17043c':'ffffff','8545fe':'8c8c94','ff704d':'ffffff','d7f36a':'ffffff','a9bdff':'6f6f78','b7c0e8':'6f6f78','e4d8ff':'ffffff','1a0a2e':'000000'};
const RX=/#(894afd|7938fd|4415c3|5921de|3b12ba|6422ee|fcf6f6|17043c|8545fe|ff704d|d7f36a|a9bdff|b7c0e8|e4d8ff|1a0a2e)/gi;
function mono(src,kind){const M=kind=='wb'?WB:BW;let s=src,pre='';
 if(typeof s!=='string')return s;
 if(s.indexOf('data:image/svg+xml,')==0){pre='data:image/svg+xml,';s=decodeURIComponent(s.slice(pre.length))}
 s=s.replace(RX,(m,h)=>'#'+M[h.toLowerCase()]);
 return pre?pre+encodeURIComponent(s):s}
if(!Plixie._m){const U=Plixie.uri,S=Plixie.svg;Plixie.mono=mono;
 Plixie.uri=function(x,o){const r=U.apply(this,arguments);return o&&o.mono?mono(r,o.mono===true?'bw':o.mono):r};
 Plixie.svg=function(x,o){const r=S.apply(this,arguments);return o&&o.mono?mono(r,o.mono===true?'bw':o.mono):r};Plixie._m=1}
const base=Plixie.uri('happy',{animate:false});
const rs=document.documentElement.style;
rs.setProperty('--tmk-bw','url("'+mono(base,'bw')+'")');rs.setProperty('--tmk-wb','url("'+mono(base,'wb')+'")');
/* ---- colour helpers ---- */
const cv=document.createElement('canvas');cv.width=cv.height=1;const cx=cv.getContext('2d',{willReadFrequently:true});
function rgba(c){try{cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillStyle=c;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;return[d[0],d[1],d[2],d[3]/255]}catch(e){return[255,255,255,1]}}
const lin=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};
const lum=c=>.2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2]);
function behind(el){const L=[];let n=el;while(n&&n.nodeType==1){const c=rgba(getComputedStyle(n).backgroundColor);if(c[3]>0)L.push(c);if(c[3]>=.98)break;n=n.parentElement}
 let r=255,g=255,b=255;for(let i=L.length-1;i>=0;i--){const c=L[i],a=c[3];r=c[0]*a+r*(1-a);g=c[1]*a+g*(1-a);b=c[2]*a+b*(1-a)}return[r,g,b]}
const kindFor=el=>lum(behind(el))>.18?'bw':'wb';
/* ---- passes ---- */
function cardTone(){try{const c=rgba(getComputedStyle(app).getPropertyValue('--pur').trim()||'#9464F5'),d=[44,44,50];let m=d;
 for(let t=.75;t>=0;t-=.05){m=[c[0]*t+d[0]*(1-t),c[1]*t+d[1]*(1-t),c[2]*t+d[2]*(1-t)];if(lum(m)<=.17)break}
 rs.setProperty('--v60card','rgb('+m.map(Math.round).join(',')+')')}catch(e){}}
function marks(){app.querySelectorAll('.dxsn i,.dxw.dtd .dtd-tag i,.dxw.dcv .live i').forEach(i=>{const k=kindFor(i);i.style.setProperty('background-image','var(--tmk-'+k+')','important')})}
function tinyImgs(){app.querySelectorAll('img[data-px]').forEach(im=>{const w=im.getBoundingClientRect().width,cur=im.dataset.m;
 if(w>0&&w<=30){const o=im.dataset.o||im.getAttribute('src');if(!o||o.indexOf('data:image/svg')!==0)return;const k=im.closest('.opt[data-p]')?'bw':kindFor(im.parentElement||im);if(cur!==k){im.dataset.o=o;im.dataset.m=k;im.src=mono(o,k)}}
 else if(w>30&&cur){im.src=im.dataset.o;delete im.dataset.m}})}
function rings(){const lt=app.classList.contains('lt');
 if(!lt){app.querySelectorAll('.v60r').forEach(e=>e.classList.remove('v60r'));return}
 let n=0;
 app.querySelectorAll('.s.on:not(#s-studio):not(#s-dstudio) :is(div,button,a,label,section,article,li),.sheet.on :is(div,button,a,label,section,article,li)').forEach(el=>{if(++n>2600)return;
  if(el.matches('.opt[data-p],.opt[data-p] *,.dxw.dtd,.dxw.dtd *'))return;
  const had=el.classList.contains('v60r');if(had)el.classList.remove('v60r');
  const r=el.getBoundingClientRect();if(r.width<36||r.height<24||r.width>900||r.height>420)return;
  const cs=getComputedStyle(el),bg=rgba(cs.backgroundColor);
  if(bg[3]<.9||parseFloat(cs.borderTopLeftRadius)<8)return;
  const ml=lum(bg);if(ml<.55)return;
  const pl=lum(behind(el.parentElement));
  if(Math.abs(ml-pl)>=.07)return;
  /* opaque, gentle darkening: just enough to separate from the surface behind, capped so text stays crisp */
  const tgt=pl-.08;let k=1;
  while(k>.76){k-=.02;if(lum([bg[0]*k,bg[1]*k,bg[2]*k])<=tgt)break}
  el.style.setProperty('--v60bg','rgb('+Math.round(bg[0]*k)+','+Math.round(bg[1]*k)+','+Math.round(bg[2]*k)+')');
  el.classList.add('v60r')})}
let t=0,busy=false;
function run(){if(busy)return;busy=true;mo.disconnect();try{cardTone();marks();tinyImgs();rings()}catch(e){}observe();busy=false}
function sched(){clearTimeout(t);t=setTimeout(run,140)}
const mo=new MutationObserver(sched);
function observe(){mo.observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']})}
observe();addEventListener('resize',sched);sched();setTimeout(sched,900);
/* ---- Settings in the sidebar goes to the Settings content (Account, Experience, Privacy...) on the Profile page, never to sign-in ---- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.dxn[data-go="acct"]');if(!b)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(typeof go==='function')go('profile');
 setTimeout(()=>{const h=[...document.querySelectorAll('#s-profile *')].find(x=>!x.children.length&&x.textContent.trim()==='Account');if(h)h.scrollIntoView({block:'start',behavior:'smooth'})},380)},true);
}catch(err){console.error('v60',err)}
})();
