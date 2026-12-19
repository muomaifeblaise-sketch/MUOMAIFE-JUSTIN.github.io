
(function(){
if(window.__dx37)return;window.__dx37=1;
const o=window.openIns;
if(typeof o==='function')window.openIns=function(){const r=o.apply(this,arguments);
  setTimeout(()=>{const i=document.getElementById('ixi');if(i&&innerWidth>500&&document.querySelector('#ixs.on'))i.focus()},380);return r};
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const b=document.querySelector('#ixs.on [data-ix=close]');if(b){e.preventDefault();b.click()}});
document.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('#ixs .ixtb button');if(b&&!b.title){const s=b.querySelector('span');if(s)b.title=s.textContent}},{passive:true});
})();
