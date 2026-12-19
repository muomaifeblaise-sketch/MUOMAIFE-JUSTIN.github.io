
(function(){
if(window.__dx40)return;window.__dx40=1;
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function init(w){
  w.dataset.car=1;
  const sc=w.querySelector('.nhs');if(!sc)return;
  const L=w.querySelector('.nhs-a.l'),R=w.querySelector('.nhs-a.r');
  let hold=0;const step=()=>{const c=sc.querySelector('.nc');return c?c.getBoundingClientRect().width+14:220};
  const upd=()=>{L&&L.classList.toggle('off',sc.scrollLeft<6);R&&R.classList.toggle('off',sc.scrollLeft+sc.clientWidth>=sc.scrollWidth-6)};
  sc.addEventListener('scroll',upd,{passive:true});upd();setTimeout(upd,400);
  const go=d=>{const end=sc.scrollLeft+sc.clientWidth>=sc.scrollWidth-6;
    if(d>0&&end)sc.scrollTo({left:0,behavior:'smooth'});else sc.scrollBy({left:d*step(),behavior:'smooth'})};
  w.addEventListener('click',e=>{const b=e.target.closest('[data-nhs]');if(!b)return;e.stopPropagation();e.preventDefault();hold=Date.now()+7000;go(+b.dataset.nhs)},true);
  ['pointerenter','focusin','pointerdown','touchstart','wheel'].forEach(ev=>w.addEventListener(ev,()=>{hold=Date.now()+5000},{passive:true}));
  w.addEventListener('pointerleave',()=>{hold=Date.now()+1500});
  if(reduce)return;
  const iv=setInterval(()=>{
    if(!document.body.contains(w)){clearInterval(iv);return}
    if(!w.offsetParent||Date.now()<hold||document.hidden)return;
    go(1)},3400);
}
function scan(){document.querySelectorAll('.nhsw:not([data-car])').forEach(init)}
scan();let q=0;
try{new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;scan()})}).observe(document.body,{childList:true,subtree:true})}catch(e){}
})();
