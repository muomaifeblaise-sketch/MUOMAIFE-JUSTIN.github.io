
/* Templix custom dropdown: replaces every native <select> popup */
(function(){
const host=()=>document.querySelector('#app')||document.body;
function wrap(sel){if(sel.__dd||sel.multiple||sel.size>1)return;sel.__dd=1;const w=document.createElement('span');w.className='ddw';sel.parentNode.insertBefore(w,sel);w.appendChild(sel);const b=document.createElement('button');b.type='button';b.className='ddb';b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-label',title(sel));w.appendChild(b);if(sel.disabled)w.classList.add('dis');b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open(sel)})}
function title(sel){const l=sel.closest('label');const s=l&&l.querySelector('span');return (s&&s.textContent.trim())||sel.getAttribute('aria-label')||sel.dataset.title||'Choose an option'}
let cur=null;
function close(){const m=document.getElementById('ddm');if(!m)return;m.classList.remove('on');document.removeEventListener('keydown',key,true);setTimeout(()=>m.remove(),380);cur=null}
function key(e){if(e.key=='Escape'){e.stopPropagation();close()}else if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();const o=[...document.querySelectorAll('#ddm .op')].filter(x=>!x.disabled);let i=o.indexOf(document.activeElement);i=e.key=='ArrowDown'?Math.min(o.length-1,i+1):Math.max(0,i-1);o[i]&&o[i].focus()}}
const CHECK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function open(sel){if(document.getElementById('ddm'))return;cur=sel;const m=document.createElement('div');m.id='ddm';let h='',i=0;
 [...sel.children].forEach(n=>{const add=o=>{h+=`<button type="button" class="op ${o.selected?'on':''}" data-i="${[...sel.options].indexOf(o)}" role="option" aria-selected="${o.selected}" ${o.disabled?'disabled':''}><span>${esc(o.textContent)}</span>${CHECK}</button>`};if(n.tagName=='OPTGROUP'){h+=`<div class="og">${esc(n.label)}</div>`;[...n.children].forEach(add)}else add(n)});
 m.innerHTML=`<div class="bk"></div><div class="pn" role="listbox"><div class="gr"></div><h4>${esc(title(sel))}</h4><div class="ls">${h}</div></div>`;host().appendChild(m);
 requestAnimationFrame(()=>{m.classList.add('on');const on=m.querySelector('.op.on');if(on){on.scrollIntoView({block:'center'});}});
 m.querySelector('.bk').addEventListener('click',close);
 m.querySelector('.ls').addEventListener('click',e=>{const b=e.target.closest('.op');if(!b||b.disabled)return;const idx=+b.dataset.i;sel.selectedIndex=idx;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}));b.parentNode.querySelectorAll('.op').forEach(x=>x.classList.toggle('on',x==b));setTimeout(close,140)});
 document.addEventListener('keydown',key,true)}
function scan(root){(root||document).querySelectorAll('select').forEach(wrap)}
let t=0;new MutationObserver(()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;scan()})}).observe(document.documentElement,{childList:true,subtree:true});
scan();
window.TXDD={scan,close};
})();

