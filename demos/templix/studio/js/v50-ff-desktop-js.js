/* ===== v50: Flyer Flash desktop flow ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wide=()=>innerWidth>=1024,CK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const STEPS=[['Brief','Your event','studio'],['Style','Pick a look','sstyle'],['Designs','Review and pick','sresults']];
function stepper(sc){$$('.ffexit',sc).forEach(e=>e.remove());const p=$('.sx-prog',sc);if(!p||$('.ffstep',sc))return;const cur=+((p.textContent.match(/(\d)\s*of/)||[])[1]);if(!cur)return;
 const has=S.sx&&S.sx.sets&&S.sx.sets.length;let h='<nav class="ffstep" aria-label="Progress">';
 STEPS.forEach((s,i)=>{const n=i+1,t=n<cur?'done':n==cur?'on':'',b=n!=cur&&n<=cur&&(n<3||has);
  h+=(i?'<u class="'+(n<=cur?'fill':'')+'"></u>':'')+(b?'<button type="button" data-go="'+s[2]+'"':'<div')+' class="ffd '+t+'"'+(n==cur?' aria-current="step"':'')+'><i>'+(n<cur?CK:n)+'</i><span><b>'+s[0]+'</b><small>'+s[1]+'</small></span></'+(b?'button':'div')+'>'});
 const top=$('.sx-top',sc);if(top){const ex=$('.sx-av',top);const t=document.createElement('div');t.innerHTML=h+'</nav>';top.insertBefore(t.firstChild,ex||null)}else p.insertAdjacentHTML('afterend',h+'</nav>')}
function wrap(sc,isMain){if($('.ffmain',sc))return;const kids=[...sc.children],m=document.createElement('div'),s=document.createElement('div');m.className='ffmain';s.className='ffside';
 sc.insertBefore(s,kids[0]);sc.insertBefore(m,kids[0]);kids.forEach(k=>(isMain(k)?m:s).appendChild(k))}
const PC={Party:'#FFB9D0',Business:'#B9D9FF',Campus:'#D7F36A',Music:'#C9A7FF',Other:'#FF704D'};
function pv(){const el=$('#ffpvc');if(!el||!S.sx)return;const b=S.sx.brief||{},r=(S.sx.ratio||'3/4').split('/').map(Number);
 const d=b.date?new Date(b.date+'T00:00:00').toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'}):'';
 const t=b.time?(()=>{const q=b.time.split(':');return(+q[0]%12||12)+':'+q[1]+(+q[0]<12?' AM':' PM')})():'';
 el.style.setProperty('--pc',PC[b.type]||'#D7F36A');el.parentNode.style.setProperty('--pc',PC[b.type]||'#D7F36A');el.style.width='min(calc(100% - 44px),'+Math.round(210*r[0]/r[1])+'px)';const rl=$('#ffpvr');if(rl)rl.textContent=r[0]+':'+r[1]+' flyer';el.style.aspectRatio=r[0]+' / '+r[1];
 el.innerHTML='<small>'+esc(b.tag||b.type||'Your event')+'</small><h3>'+esc(b.name||'Your event name')+'</h3>'+(b.sub?'<p>'+esc(b.sub)+'</p>':'')+'<div class="m">'+esc([d,t].filter(Boolean).join(' \u00B7 ')||'Date and time')+'</div><div class="m">'+esc(b.place||'Venue')+'</div><b>'+esc(b.cta||'Learn more')+'</b>'+(b.hash?'<em>'+esc(b.hash)+'</em>':'');
 const f=[b.name,b.type,b.date||b.time,b.place];$$('#ffpvl li').forEach((li,i)=>li.classList.toggle('done',!!f[i]))}
function brief(sc){const x=$('.sx-sc',sc);if(!x||$('.ffpv',x)||!$('.sx-lab',x))return;
 x.insertAdjacentHTML('beforeend','<aside class="ffpv"><div class="pvh"><b>Live preview</b><span class="lv"><i></i>Updates as you type</span></div><div class="pvst" id="ffpvst"><i class="bd b1"></i><i class="bd b2"></i><div id="ffpvc"></div><span class="fl" id="ffpvr"></span>'+(typeof CAT!=='undefined'?'<img class="mx" data-px="think" src="'+PXI('think')+'" alt="">':'')+'</div><ul class="pvl" id="ffpvl"><li><i></i>Event name</li><li><i></i>Event type</li><li><i></i>Date and time</li><li><i></i>Venue</li></ul></aside>');pv()}
function results(sc){const x=$('.sx-sc',sc);if(!x)return;wrap(x,k=>k.matches('.sx-h,p.sm,.sx-sets,.sx-tb,.sx-grid'));const s=$('.ffside',x);if(!s||$('.ffrs',s))return;
 const sets=S.sx.sets||[],cur=sets[S.sx.view]||sets[0]||[],fav=cur.filter(d=>S.sx.fav&&S.sx.fav[d.id]).length;
 s.insertAdjacentHTML('afterbegin','<div class="ffrs"><div><b>'+cur.length+'</b><span>Designs</span></div><div><b>'+fav+'</b><span>Favourites</span></div><div><b>'+sets.length+'</b><span>Sets</span></div></div>')}
function flow(){if(!wide()||!S.sx)return;const n=S.name,sc=$('#s-'+n);if(!sc||!$('.sx-sc',sc))return;stepper(sc);const ft=$('.sx-foot',sc),sx=$('.sx-sc',sc);if(ft&&sx&&ft.parentNode!==sx)sx.appendChild(ft);
 if(n=='studio')brief(sc);else if(n=='sstyle')wrap($('.sx-sc',sc),k=>k.matches('.sx-vsec,#sx-nores'));else if(n=='sresults'||n=='smore')results(sc)}
const g1=window.go;window.go=go=function(){const r=g1.apply(this,arguments);try{flow()}catch(e){console.error(e)}return r};
['input','change'].forEach(t=>document.addEventListener(t,e=>{if(e.target.closest&&e.target.closest('[data-sxb]'))pv()}));
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-sx]'))requestAnimationFrame(pv)});
addEventListener('resize',()=>{try{flow()}catch(e){}});try{flow()}catch(e){}
})();
