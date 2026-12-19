
(function(){
'use strict';
const hs=el=>{for(;el&&el!==document.documentElement;el=el.parentElement){const o=getComputedStyle(el).overflowX;if((o=='auto'||o=='scroll')&&el.scrollWidth>el.clientWidth+1)return el}return null};
const skip=t=>t.closest&&t.closest('input,textarea,select,[contenteditable=true],[contenteditable=""],.cp-sv,.cp-hue,canvas');
let D=null,swallow=false;
document.addEventListener('pointerover',e=>{if(e.pointerType!='mouse')return;const s=hs(e.target);if(s&&!s.hasAttribute('data-txg'))s.setAttribute('data-txg','')},true);
document.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'||e.button!==0||skip(e.target))return;const s=hs(e.target);if(!s)return;D={s,x:e.clientX,l:s.scrollLeft,on:false,lx:e.clientX,lt:performance.now(),v:0,snap:s.style.scrollSnapType,beh:s.style.scrollBehavior}},true);
document.addEventListener('pointermove',e=>{if(!D)return;const dx=e.clientX-D.x;if(!D.on){if(Math.abs(dx)<5)return;D.on=true;D.s.style.scrollSnapType='none';D.s.style.scrollBehavior='auto';document.body.classList.add('txdrag')}
 D.s.scrollLeft=D.l-dx;const n=performance.now(),dt=n-D.lt;if(dt>0){D.v=(D.lx-e.clientX)/dt;D.lx=e.clientX;D.lt=n}e.preventDefault()},true);
function end(){if(!D)return;const d=D;D=null;if(!d.on)return;document.body.classList.remove('txdrag');swallow=true;setTimeout(()=>swallow=false,0);
 let v=d.v*16;const s=d.s,step=()=>{if(Math.abs(v)<.4){s.style.scrollSnapType=d.snap;s.style.scrollBehavior=d.beh;return}s.scrollLeft+=v;v*=.93;requestAnimationFrame(step)};step()}
document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
document.addEventListener('click',e=>{if(swallow){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('dragstart',e=>{if(D&&D.on)e.preventDefault()},true);
document.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const s=hs(e.target);if(!s||s.scrollHeight>s.clientHeight+1)return;if(e.target.closest&&e.target.closest('#dsview'))return;const max=s.scrollWidth-s.clientWidth;if((e.deltaY<0&&s.scrollLeft<=0)||(e.deltaY>0&&s.scrollLeft>=max-1))return;s.scrollLeft+=e.deltaY;e.preventDefault()},{passive:false,capture:true});
})();
