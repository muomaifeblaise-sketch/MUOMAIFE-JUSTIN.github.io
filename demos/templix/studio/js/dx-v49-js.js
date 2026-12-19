
(function(){
 try{
  const mk=typeof Plixie!=='undefined'?Plixie.uri('happy',{animate:false}):'';
  if(mk)document.documentElement.style.setProperty('--tmk','url("'+mk+'")');
 }catch(e){}
 /* swap Plixie twinkle sparkles for logo marks (size + colour preserved) */
 function swap(root){
  root.querySelectorAll('.pf-tw:not([data-v49])').forEach(t=>{
   t.dataset.v49=1;const s=t.querySelector('svg');if(!s)return;
   const w=s.style.width||'14px',c=s.style.color||'#B6F03C';
   t.insertAdjacentHTML('beforeend','<i class="tmk" style="width:'+w+';height:'+w+';color:'+c+'"></i>');
  });
 }
 const h=document.getElementById('pfx');
 if(h){swap(h);try{new MutationObserver(()=>swap(h)).observe(h,{childList:true,subtree:true})}catch(e){}}
})();
