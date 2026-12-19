// Finds your images whatever the extension (png, jpg, jpeg, webp). Missing ones show a labelled empty slot.
const EXT=['png','jpg','jpeg','webp'];
document.addEventListener('error',e=>{const im=e.target;if(im.tagName!=='IMG'||im.dataset.done)return;
const m=im.getAttribute('src').match(/^(.*\/)([^\/]+)\.(\w+)$/);if(!m)return;
const n=(+im.dataset.n||0)+1;
if(n<EXT.length+1){const cur=EXT.indexOf(m[3].toLowerCase());let next=EXT[(cur+n)%EXT.length];im.dataset.n=n;im.src=m[1]+m[2]+'.'+next;return}
im.dataset.done=1;if(im.dataset.slot==='avatar'){const a=document.createElement('span');a.className=im.className+' av';a.textContent='JM';im.replaceWith(a);return}im.alt=m[2];im.classList.add('missing');im.removeAttribute('src')},true);
