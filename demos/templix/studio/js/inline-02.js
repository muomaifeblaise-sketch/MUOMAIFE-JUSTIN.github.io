
/* Plixie compat: context-aware expressions for every Plixie in the prototype.
   Live rigs (svg.px, [data-plixie]) breathe, blink, look at you, wander, and react to touch. <img data-px> spots stay tiny + static. */
window.PXI=function(c,o){return Plixie.uri(c=='logo'?'happy':Plixie.pick(c),o)};
(function(){
const POOL={idle:['idle'],happy:['happy','content','proud','shy'],wink:['wink','flirty','smug'],wow:['shocked','startled','wow'],think:['think','confused','look'],oops:['oops','sad','worried','sobbing','dizzy'],cheer:['laughing','laugh','proud','love'],sleepy:['sleepy','asleep','drowsy'],hide:['hide'],peek:['peek']};
const pickMood=m=>{const p=POOL[m]||[m];const q=p.filter(x=>Plixie.MOODS[x]);return q.length?q[Math.floor(Math.random()*q.length)]:'idle'};
function sync(el){const r=el._plx;if(!r)return;const c=[...el.classList].find(x=>x.startsWith('m-')),m=c?c.slice(2):'idle';
 if(el._pm!==m){el._pm=m;const k=(m=='idle'||m=='hide'||m=='peek')?m:pickMood(m);r.setMood(Plixie.MOODS[k]?k:'idle');if(m=='cheer')r.play('cheer',{loop:true})}
 const lx=parseFloat(el.style.getPropertyValue('--lx'))||0,ly=parseFloat(el.style.getPropertyValue('--ly'))||0;r.lookAt(lx,ly*.8);
 if(el.classList.contains('shake')){el.classList.remove('shake');r.play('shake')}
 if(el.classList.contains('sq')){el.classList.remove('sq');r.play('hop',{loop:false})}}
function mount(el){if(el._plx)return;const c=[...el.classList].find(x=>x.startsWith('m-')),m=c?c.slice(2):'idle';el._plx=Plixie.mount(el,{mood:(m=='idle'?'idle':pickMood(m)),room:'tight',interactive:true,follow:true});el._pm=m;
 new MutationObserver(()=>sync(el)).observe(el,{attributes:true,attributeFilter:['class','style']});sync(el)}
/* showcase Plixie: a live rig in a box. data-ctx = context for her greeting */
function mountLive(el){if(el._plx)return;const ctx=el.dataset.ctx||'greet',r=el._plx=Plixie.mount(el,{mood:'open',room:'tight',interactive:true,follow:true,wander:true,range:58});
 setTimeout(()=>r.alive&&r.express(Plixie.pick(ctx),2200),700+Math.random()*500)}
function scan(r){if(!r.querySelectorAll)return;r.querySelectorAll('svg.px[data-plx]').forEach(mount);r.querySelectorAll('[data-plixie]').forEach(mountLive);
 if(r.matches&&r.matches('svg.px[data-plx]'))mount(r);if(r.matches&&r.matches('[data-plixie]'))mountLive(r)}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>n.nodeType==1&&scan(n)))).observe(document.body,{childList:true,subtree:true});scan(document.body);
/* tap a Plixie image: she squashes, her face changes at the bottom of the squash, then she springs back (no hard frame swap) */
function swapImg(im){if(im._busy)return;im._busy=1;im.style.transformOrigin='50% 100%';
 const an=im.animate?im.animate([{scale:'1 1'},{scale:'1.12 .82',offset:.3},{scale:'.94 1.1',offset:.62},{scale:'1 1'}],{duration:460,easing:'cubic-bezier(.3,.7,.4,1)'}):null;
 setTimeout(()=>{im.src=PXI(im.dataset.px)},130);setTimeout(()=>{im._busy=0},480)}
document.addEventListener('click',e=>{const sv=e.target.closest&&e.target.closest('svg.px');if(sv&&sv._plx){if(!sv._plx.interactive)sv._plx.express(Plixie.pick('play'),1600);return}
 const im=e.target.closest&&e.target.closest('img[data-px]');if(im)swapImg(im)},true);
/* splash: simple, like the old loader. Plixie lives in the floating logo box (breathes, blinks, looks around); a small one hops along the bar */
window.plxSplash=function(){const a=document.getElementById('spPlx'),b=document.getElementById('spRider');if(!a||!b)return;
 const big=Plixie.mount(a,{mood:'open',room:'tight',anim:'enter',wander:true,follow:true,interactive:true,range:30});
 const sm=Plixie.mount(b,{mood:'content',room:'jump',wander:false,anim:'loaderHop'});
 window.__spFin=()=>{if(!big.alive)return;big.setMood('laughing');big.hop(110,0);sm.setMood('laughing')}};})();
