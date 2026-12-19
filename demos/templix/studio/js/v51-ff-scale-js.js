/* ===== v51: scale helpers for Flyer Flash desktop ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const wide=()=>innerWidth>=1024;
const arOf=el=>{const m=String((el&&el.style&&el.style.aspectRatio)||'').match(/([\d.]+)\s*\/\s*([\d.]+)/);return m?(+m[1])/(+m[2]):null};
const kind=a=>a>1.2?'ls':a>.95?'sq':a<.7?'st':'pt';
let ro=null;
function fitPv(){const el=$('#ffpvc'),st=$('#ffpvst');if(!el||!st||!st.clientWidth||typeof S==='undefined'||!S.sx)return;
 const r=String(S.sx.ratio||'3/4').split('/').map(Number),ar=(r[0]||3)/(r[1]||4);
 const W=Math.max(80,st.clientWidth-44),H=Math.max(80,st.clientHeight-44);
 const w=Math.min(W,H*ar),h=w/ar;
 el.style.width=w.toFixed(1)+'px';el.style.height=h.toFixed(1)+'px';el.style.aspectRatio=r[0]+' / '+r[1];
 el.classList.toggle('ls',ar>1.2);el.classList.toggle('tall',ar<.7);
 let u=Math.max(.8,Math.min(w,h*1.25)/100*1.05);
 for(let i=0;i<18;i++){el.style.setProperty('--u',u.toFixed(3)+'px');if(el.scrollHeight<=el.clientHeight+1&&el.scrollWidth<=el.clientWidth+1)break;u*=.94}
 if(!st.__ro&&window.ResizeObserver){st.__ro=new ResizeObserver(()=>fitPv());st.__ro.observe(st)}}
function glyphs(){$$('.chip[data-sx$="ratio"]').forEach(c=>{if(c.querySelector('.rg'))return;const a=String(c.dataset.a||'').split('/').map(Number);if(!a[0]||!a[1])return;const i=document.createElement('i');i.className='rg';i.style.setProperty('--ra',a[0]+' / '+a[1]);c.insertBefore(i,c.firstChild)})}
function grids(){$$('.sx-grid').forEach(g=>{const p=$('.pw',g),a=arOf(p);if(a)g.dataset.fr=kind(a)});
 document.documentElement.style.setProperty('--fh',Math.max(260,innerHeight-230)+'px');
 [['#s-sdetail','#sx-big .pw'],['#s-sedit','.sx-sc>.pw'],['#s-sexport','.sx-sc>.pw']].forEach(([sc,sel])=>{const root=$(sc);if(!root)return;const p=$(sel,root),a=arOf(p);if(!a)return;p.style.setProperty('--ar',a);const x=$('.sx-sc',root);if(x)x.dataset.fr=kind(a)})}

/* flyers can be wider than 400px internally (landscape): keep every preview scaled to its real width */
function rebase(){document.querySelectorAll('.pw[data-o]').forEach(p=>{const t=p.querySelector('.pst');if(!t)return;const w=parseFloat(t.style.width)||400;if(+p.dataset.base!==w){p.dataset.base=w;const c=p.clientWidth;if(c)p.style.setProperty('--k',c/w)}})}
new MutationObserver(rebase).observe(document.getElementById('screens')||document.body,{childList:true,subtree:true});rebase();
let q=0;function tick(){if(q)return;q=requestAnimationFrame(()=>{q=0;if(!document.body.classList.contains('dx-sx'))return;try{glyphs();if(wide()){grids();fitPv()}}catch(e){console.error(e)}})}
new MutationObserver(tick).observe(document.body,{childList:true,subtree:true});
addEventListener('resize',tick);document.addEventListener('click',()=>setTimeout(tick,30));document.addEventListener('input',()=>setTimeout(tick,0));
tick();
})();
