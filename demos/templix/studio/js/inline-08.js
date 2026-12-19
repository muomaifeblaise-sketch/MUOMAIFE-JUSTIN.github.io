
(()=>{
const KS='tx_stacks',E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SXo=()=>(window.TXSX&&TXSX.SX)||{lib:[]};
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return`hsl(${h} 70% 78%)`};
const pn=d=>d.pname||(d.content&&d.content.heading)||'Project',proj=id=>SXo().lib.find(d=>d.lid==id);
const valid=i=>i.k=='t'?!!T[i.id]:!!proj(i.id);
const norm=st=>{if(!st.items)st.items=(st.ids||[]).map(i=>({k:'t',id:i}));return st};
S.stacks.forEach(norm);
try{const j=JSON.parse(localStorage.getItem(KS)||'null');if(Array.isArray(j))S.stacks.splice(0,S.stacks.length,...j.map(norm))}catch(e){}
const save=()=>{S.stacks.forEach(st=>st.ids=st.items.filter(i=>i.k=='t').map(i=>i.id));try{localStorage.setItem(KS,JSON.stringify(S.stacks))}catch(e){}};
let cur=0;
const pv=d=>{const[x,y]=String(d.ratio||'1/1').split('/').map(Number),r=(x||1)/(y||1),w=r>=1?100:Math.round(r*1000)/10;return`<div class="pw" data-pw style="aspect-ratio:${x||1} / ${y||1};width:${w}%"><div class="pw-in">${TXSX.posterHTML(d)}</div></div>`};
const tv=t=>`<div class="pw pw-t" data-pw data-base="170" style="aspect-ratio:3 / 4;width:75%"><div class="pw-in" style="width:170px;height:227px">${art(t)}</div></div>`;
const cell=i=>`<div class="stc">${i.k=='t'?(T[i.id]?tv(T[i.id]):''):(proj(i.id)?pv(proj(i.id)):'')}</div>`;
const ro=new ResizeObserver(es=>es.forEach(e=>{const w=e.target.clientWidth;if(w)e.target.style.setProperty('--k',w/(+e.target.dataset.base||400))}));
const fit=()=>document.querySelectorAll('.pw:not([data-o])').forEach(p=>{p.dataset.o=1;ro.observe(p);const w=p.clientWidth;if(w)p.style.setProperty('--k',w/(+p.dataset.base||400))});
new MutationObserver(()=>requestAnimationFrame(fit)).observe(document.body,{childList:true,subtree:true});
const nm=i=>i.k=='t'?T[i.id].t:pn(proj(i.id));
const live=st=>(norm(st).items=st.items.filter(valid));
const oL=R.library;R.library=()=>{const h=oL();if(S.lib!='Stacks')return h;const k=h.indexOf('</div>',h.indexOf('<div class="chips">'))+6;
return h.slice(0,k)+`<div class="grid">${S.stacks.map((st,i)=>{const L=live(st);return`<div class="tp" data-stk="${i}"><div class="stk">${[0,1,2,3].map(k=>L[k]?cell(L[k]):'<div class="stc"></div>').join('')}</div><b>${E(st.n)}</b><span class="xs">${L.length} item${L.length==1?'':'s'}</span></div>`}).join('')}<button class="stn" data-newstack>${ic('plus')}<b class="h3" style="font-size:13px">Create a Stack</b></button></div></div>`};
R.stackview=()=>{const st=S.stacks[cur];if(!st)return hd('Stack')+'<div class="sc"></div>';const L=live(st);
return hd(st.n)+`<div class="sc stv" style="padding-top:0"><div class="chips" style="margin-bottom:16px"><button class="chip on" data-stadd>${ic('plus')} Add items</button><button class="chip" data-stren>${ic('pen')} Rename</button><button class="chip" data-stdel>${ic('trash')} Delete</button></div>${L.length?`<p class="xs" style="margin:0 0 14px;line-height:1.4">The first four spots form the cover. Tap an item to move it to a different spot.</p><div class="grid">${L.map((it,i)=>`<div class="tp" data-stit="${i}"><div style="position:relative">${cell(it)}<span class="stnum">${i+1}</span></div><b>${E(nm(it))}</b><span class="xs">${it.k=='t'?'Template':'Project'}</span></div>`).join('')}</div>`:`<div class="empty"><img data-px="empty" src="${PXI('empty')}" alt=""><p class="h3">This stack is empty</p><p class="sm" style="margin:6px 0 16px">Add your projects or saved templates to fill it.</p><button class="btn" data-stadd style="width:auto;padding:0 22px;margin:auto">Add items</button></div>`}</div>`};
const sh=h=>{let e=$('#stsh');if(!e){e=document.createElement('div');e.id='stsh';e.className='sx-sheet';$('#app').appendChild(e)}e.innerHTML=`<div class="bd" data-xs="stsh"></div><div class="pn"><div>${h}</div></div>`;requestAnimationFrame(()=>e.classList.add('on'))};
const cl=()=>{const e=$('#stsh');e&&e.classList.remove('on')};
const nameH=(t,v,a)=>`<h3 class="h3" style="margin-bottom:10px">${t}</h3><input class="fld2" id="stin" maxlength="40" placeholder="Stack name" value="${E(v)}" style="margin-bottom:14px;width:100%"><button class="btn" ${a}>Save</button>`;
const pickH=()=>{const st=S.stacks[cur],has=(k,id)=>st.items.some(x=>x.k==k&&x.id==id);
const row=(k,id,t,sub,th)=>`<button class="pkr ${has(k,id)?'on':''}" data-stpk="${k}:${id}"><span class="th">${th}</span><span style="min-width:0;flex:1"><b>${E(t)}</b><span class="xs">${sub}</span></span><span class="ck">${has(k,id)?'✓':''}</span></button>`;
const ps=SXo().lib,ts=T.map((t,i)=>[t,i]).filter(([t])=>S.saved.has(t.id)||S.liked.has(t.id));
return`<h3 class="h3" style="margin-bottom:4px">Add to “${E(st.n)}”</h3><p class="sm" style="margin-bottom:12px">Tap to add or remove. You can reorder them afterwards.</p>${ps.length?`<div class="sec">Your projects</div>${ps.map(d=>row('p',d.lid,pn(d),'Project',`<div class="stc">${pv(d)}</div>`)).join('')}`:''}${ts.length?`<div class="sec">Saved & liked templates</div>${ts.map(([t,i])=>row('t',i,t.t,'Template',`<div class="stc">${art(t)}</div>`)).join('')}`:''}${!ps.length&&!ts.length?'<p class="sm" style="padding:16px 0">Nothing to add yet. Finish and save a design, or save a template, then come back.</p>':''}<button class="btn" data-xs="stsh" data-stdone style="margin-top:10px">Done</button>`};
const placeH=i=>{const st=S.stacks[cur],it=st.items[i];return`<h3 class="h3" style="margin-bottom:4px">${E(nm(it))}</h3><p class="sm" style="margin-bottom:12px">Now in spot ${i+1}. Choose where it should sit.</p><div class="chips" style="flex-wrap:wrap;margin-bottom:14px">${st.items.slice(0,9).map((_,k)=>`<button class="chip ${k==i?'on':''}" data-stmv="${i}:${k}">Spot ${k+1}</button>`).join('')}</div>${it.k=='p'?`<button class="btn g" data-stopen="${it.id}" style="margin-bottom:8px">Open project</button>`:''}<button class="btn g" data-strm="${i}">Remove from stack</button>`};
document.addEventListener('click',ev=>{const t=ev.target,g=s=>t.closest(s);let e,h=1;
if(g('[data-newstack]'))sh(nameH('Name your stack','','data-stmk'));
else if(g('[data-stmk]')){const v=($('#stin').value||'').trim()||'New Stack '+(S.stacks.length+1);S.stacks.push({n:v,ids:[],items:[]});cur=S.stacks.length-1;save();cl();go('stackview');setTimeout(()=>sh(pickH()),260)}
else if(e=g('[data-stk]')){cur=+e.dataset.stk;go('stackview')}
else if(g('[data-stadd]'))sh(pickH());
else if(e=g('[data-stpk]')){const[k,id]=e.dataset.stpk.split(':'),st=S.stacks[cur],v=k=='t'?+id:id,ix=st.items.findIndex(x=>x.k==k&&x.id==v);ix>=0?st.items.splice(ix,1):st.items.push({k,id:v});save();const on=ix<0;e.classList.toggle('on',on);const ck=e.querySelector('.ck');if(ck)ck.textContent=on?'✓':''}
else if(g('[data-stdone]')){cl();go('stackview',true)}
else if(e=g('[data-stit]'))sh(placeH(+e.dataset.stit));
else if(e=g('[data-stmv]')){const[i,k]=e.dataset.stmv.split(':').map(Number),st=S.stacks[cur],it=st.items.splice(i,1)[0];st.items.splice(k,0,it);save();cl();go('stackview',true);toast('Moved to spot '+(k+1))}
else if(e=g('[data-strm]')){S.stacks[cur].items.splice(+e.dataset.strm,1);save();cl();go('stackview',true);toast('Removed from stack')}
else if(e=g('[data-stopen]')){const d=proj(e.dataset.stopen);if(d){cl();SXo().cur=d;go('sdetail')}}
else if(g('[data-stren]'))sh(nameH('Rename stack',S.stacks[cur].n,'data-strn'));
else if(g('[data-strn]')){const v=($('#stin').value||'').trim();if(v)S.stacks[cur].n=v;save();cl();go('stackview',true)}
else if(g('[data-stdel]'))sh(`<h3 class="h3" style="margin-bottom:6px">Delete this stack?</h3><p class="sm" style="margin-bottom:14px">Your projects and templates stay in your library. Only the stack is removed.</p><button class="btn" data-stdel2>Delete stack</button>`);
else if(g('[data-stdel2]')){S.stacks.splice(cur,1);save();cl();go('library');toast('Stack deleted')}
else h=0;
if(h){ev.stopPropagation();ev.preventDefault()}},true);
})();
