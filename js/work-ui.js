(()=>{
const MOB=document.documentElement.classList.contains('mob');
const $=s=>document.querySelector(s),stage=$('#stage'),dots=$('#dots'),view=$('#view'),screen=$('#screen'),N=WORK.length;
const img=(p,f)=>'assets/projects/'+p.id+'/'+f+'.webp';
document.documentElement.style.setProperty('--n',N);
stage.innerHTML=WORK.map((p,i)=>`<article class="wk-card" data-i="${i}">
<button class="wk-shot" data-open="${i}" aria-label="View ${p.name}"><img src="${img(p,'cover')}" alt=""><img class="wk-phone" src="${img(p,'mobile')}" alt=""></button>
<div class="wk-info"><span class="eyebrow">${p.name}</span><h2>${p.title}</h2><p>${p.text}</p><button class="wk-go" data-open="${i}" type="button">View project</button>
<dl>${p.facts.map((f,k)=>`<div><dd>${f}</dd><dt>${['Built with','Type','Field'][k]}</dt></div>`).join('')}</dl></div></article>`).join('')
+'<button class="wk-arrow l" data-step="-1" aria-label="Previous project"><svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2 2 8l6 6"/></svg></button><button class="wk-arrow r" data-step="1" aria-label="Next project"><svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg></button>';
dots.innerHTML=WORK.map((p,i)=>`<button data-go-to="${i}" aria-label="${p.name}"></button>`).join('');
$('#grid').innerHTML=WORK.map((p,i)=>`<button data-open="${i}"><img src="${img(p,'cover')}" alt="" loading="lazy"><b>${p.name}</b></button>`).join('');
const cards=[...stage.querySelectorAll('.wk-card')],ds=[...dots.children];
const span=()=>$('#track').offsetHeight-innerHeight;
let f=0,target=0,shown=-1;
const goTo=i=>{i=Math.max(0,Math.min(N-1,i));if(MOB){const c=cards[i];stage.scrollTo({left:c.offsetLeft-(stage.clientWidth-c.offsetWidth)/2,behavior:'smooth'});return}scrollTo({top:i/(N-1)*span(),behavior:'smooth'})};
const cur=()=>Math.round(target);
/* phones: the cards are a native swipe row (css/mobile.css); scroll position just picks the active dot */
function swipeIdx(){const c=cards[0],gap=parseFloat(getComputedStyle(stage).columnGap)||14;target=Math.max(0,Math.min(N-1,Math.round(stage.scrollLeft/((c.offsetWidth+gap)||1))));if(target!==shown){shown=target;ds.forEach((d,k)=>d.classList.toggle('on',k===target))}}
/* scroll position -> a continuous card position; cards glide and stack behind the focused one */
function frame(){
  const sp=span();target=sp>0?Math.max(0,Math.min(1,scrollY/sp))*(N-1):0;
  f+=(target-f)*.12;if(Math.abs(target-f)<.0005)f=target;
  const narrow=innerWidth<760,gap=narrow?.9:.93;
  cards.forEach((c,k)=>{
    const d=k-f,a=Math.abs(d),m=Math.min(a,1),sg=Math.sign(d),fr=narrow?.15:.11,sc=1-m*.4;
    c.style.transform=`translateX(${sg*(m*(.2+fr)+Math.max(0,a-1)*.5)*100}%) scale(${sc})`;
    c.style.setProperty('--g',m.toFixed(3));c.style.opacity=a<=1?1:Math.max(0,1-(a-1)*2.2);
    c.style.zIndex=100-Math.round(a*10);c.style.pointerEvents=a<.5?'auto':'none';
    a<.5?c.setAttribute('data-on',''):c.removeAttribute('data-on');
    c.querySelectorAll('button').forEach(b=>b.tabIndex=a<.5?0:-1);
  });
  const n=cur();if(n!==shown){shown=n;ds.forEach((d,k)=>d.classList.toggle('on',k===n))}
  requestAnimationFrame(frame);
}
const fit=()=>{const f=screen.querySelector('[data-fit]'),fr=screen.querySelector('iframe');if(f&&fr)fr.style.setProperty('--s',f.clientWidth/+f.dataset.fit)};
addEventListener('resize',fit);
/* one device frame, fitted to the screen, nothing to scroll */
function showDev(p,d,inner,fw){
  screen.className=d;const att=fw?` data-fit="${fw}"`:'';
  screen.innerHTML=d==='mobile'?`<div class="dv ph"><span class="nt"></span><div class="sc"${att}>${inner}</div></div>`:`<div class="dv bw"><div class="bar"><i></i><i></i><i></i><u>${p.name}</u></div><div class="sc"${att}>${inner}</div></div>`;
  const fr=screen.querySelector('iframe');
  if(fr&&window.DEMO_HTML&&DEMO_HTML[p.id])fr.srcdoc=DEMO_HTML[p.id];
  if(fr)fr.onload=()=>{try{const dd=fr.contentDocument,s=dd.createElement('style');s.textContent='html{scrollbar-width:none}::-webkit-scrollbar{display:none}';dd.head.appendChild(s)}catch(e){}};
  fit();
}
let pi=0;
function pagebar(p,on){let n=$('#pages');if(!n){n=document.createElement('div');n.id='pages';n.style.cssText='display:flex;gap:8px';$('#dev').after(n)}
  n.style.display=on&&p.pages?'flex':'none';n.innerHTML=(p.pages||[]).map((x,i)=>`<button type="button" class="pill${i===pi?' on':''}">${x[0]}</button>`).join('');
  [...n.children].forEach((b,i)=>b.onclick=()=>{pi=i;pagebar(p,true);dev(p,screen.dataset.d||(innerWidth<700?'mobile':'desktop'))})}
function tab(p,t){
  [...$('#tabs').querySelectorAll('button')].forEach(b=>b.classList.toggle('on',b.textContent===t));
  $('#dev').hidden=t!=='Live';pagebar(p,t==='Live');
  if(t==='Live')return dev(p,screen.dataset.d||(innerWidth<700?'mobile':'desktop'));
  const d=t==='Mobile'?'mobile':'desktop';
  showDev(p,d,`<img src="${img(p,d)}" alt="${p.name} ${t} view">`,0);
}
function dev(p,d){
  screen.dataset.d=d;[...$('#dev').children].forEach(b=>b.classList.toggle('on',b.dataset.d===d));
  const w=d==='mobile'?390:1440,h=d==='mobile'?844:900;
  showDev(p,d,`<iframe ${window.DEMO_HTML&&DEMO_HTML[p.id]?'':`src="${p.pages?p.pages[pi][1]:p.demo}"`} title="${p.name} live ${d}" style="width:${w}px;height:${h}px"></iframe>`,w);
}
let P;
function open(i,e){
  P=WORK[i];pi=0;$('#vn').innerHTML='<span>'+P.name+'</span><small>'+P.title+'</small>';delete screen.dataset.d;
  const t=['Desktop','Mobile',...(P.demo?['Live']:[])];
  $('#tabs').innerHTML=t.map(x=>`<button class="pill">${x}</button>`).join('')+(P.url?`<a class="pill fill" href="${P.url}" target="_blank" rel="noopener">Visit site</a>`:'');
  $('#tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>tab(P,b.textContent));
  view.style.setProperty('--ox',(e&&e.clientX||innerWidth/2)+'px');view.style.setProperty('--oy',(e&&e.clientY||innerHeight/2)+'px');
  tab(P,P.demo&&innerWidth>700?'Live':innerWidth<700?'Mobile':'Desktop');
  view.classList.add('is-open');parent.postMessage({viewer:1},'*');view.setAttribute('aria-hidden','false');requestAnimationFrame(fit);
}
function close(){parent.postMessage({viewer:0},'*');view.classList.remove('is-open');view.setAttribute('aria-hidden','true');setTimeout(()=>{if(!view.classList.contains('is-open'))screen.innerHTML=''},800)}
$('#dev').onclick=e=>{const b=e.target.closest('button');if(b)dev(P,b.dataset.d)};
$('#vx').onclick=close;
addEventListener('keydown',e=>{
  if(view.classList.contains('is-open')){if(e.key==='Escape')close();return}
  if(e.key==='ArrowRight')goTo(cur()+1);if(e.key==='ArrowLeft')goTo(cur()-1);
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.open!==undefined)open(+b.dataset.open,e);
  else if(b.dataset.step)goTo(cur()+ +b.dataset.step);
  else if(b.dataset.goTo!==undefined)goTo(+b.dataset.goTo);
});
$('#all').onclick=()=>$('#gridWrap').scrollIntoView({behavior:'smooth'});
let t;if(!MOB)addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{if(view.classList.contains('is-open'))return;const sp=span();if(scrollY>sp+2)return;if(Math.abs(target-Math.round(target))>.02)goTo(Math.round(target))},160)},{passive:true});
if(MOB){let q=0;stage.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;swipeIdx()})},{passive:true});swipeIdx()}
else requestAnimationFrame(frame);
})();
