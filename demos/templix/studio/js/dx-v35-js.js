
(function(){
const nav=document.getElementById('dxnav');if(!nav||typeof S==='undefined')return;
document.querySelectorAll('.dxmin').forEach(e=>e.remove());
const logo=nav.querySelector('.dxlogo'),ind=nav.querySelector('.dxind');if(!logo)return;
const hd=document.createElement('div');hd.className='dxhd';logo.before(hd);hd.append(logo);
const tg=document.createElement('button');tg.type='button';tg.className='dxtg';
tg.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="4.5"/><path d="M9.5 4.5v15"/></svg>';
hd.append(tg);
let raf=0;
function track(){const t0=performance.now();nav.classList.add('dxnt');cancelAnimationFrame(raf);
(function f(t){const on=nav.querySelector('.dxn.on');if(on&&ind)ind.style.transform='translateY('+on.offsetTop+'px)';
if(t-t0<720)raf=requestAnimationFrame(f);else nav.classList.remove('dxnt')})(t0)}
function set(v,save,anim){const b=document.body;b.classList.toggle('dx-min',v);
tg.setAttribute('aria-label',v?'Show sidebar':'Hide sidebar');tg.title=v?'Show sidebar':'Hide sidebar';tg.setAttribute('aria-expanded',String(!v));
nav.querySelectorAll('.dxn').forEach(x=>{if(v)x.title=x.getAttribute('aria-label')||'';else x.removeAttribute('title')});
if(save){try{localStorage.setItem('dxmin',v?'1':'0')}catch(e){}}if(anim)track()}
let m=false;try{m=localStorage.getItem('dxmin')=='1'}catch(e){}
set(m,false,false);
tg.addEventListener('click',e=>{e.stopPropagation();set(!document.body.classList.contains('dx-min'),true,true)});
})();
