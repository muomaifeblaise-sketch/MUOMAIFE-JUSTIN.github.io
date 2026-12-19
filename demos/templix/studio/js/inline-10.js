
(()=>{
const Z=window.NS,N=Z.N,Z2=Z.x={src:null,who:'plixie',msgs:[],re:0,sup:0,sw:0};
P.dl='M12 4v11M7 10l5 5 5-5M5 20h14';
const REV=['news','ndet','explore','comm','search','tplhub','tplnew'];
const ttl=s=>s.t=='q'?window.qT(s.id).t:s.t=='s'?T[s.id].t:N[s.id].t.replace(/[“”]/g,'');

/* hero engine */
let HT;const hv=()=>$('#s-'+S.name+' .nhero');
const loop=()=>{clearTimeout(HT);HT=setTimeout(()=>{const nh=hv();if(nh&&nh.offsetParent!==null&&!nh.dataset.h&&!document.hidden)show((+nh.dataset.k||0)+1);else loop()},4000)};
function show(k){const nh=hv();if(!nh)return;const sl=$$('.nslide',nh),bs=$$('.nbar i',nh),n=sl.length;k=(k+n)%n;
 sl.forEach((s,j)=>{const was=s.classList.contains('on');s.classList.remove('on','out');if(was&&j!=k){void s.offsetWidth;s.classList.add('out');setTimeout(()=>s.classList.remove('out'),520)}});
 void sl[k].offsetWidth;sl[k].classList.add('on');
 bs.forEach((b,j)=>{b.className=j<k?'d':'';if(j==k){void b.offsetWidth;b.className='on'}});nh.dataset.k=k;loop()}
document.addEventListener('pointerdown',e=>{const nh=e.target.closest&&e.target.closest('.nhero');if(nh){nh.dataset.h=1;nh.dataset.x=e.clientX;clearTimeout(HT)}},true);
document.addEventListener('pointerup',e=>{const nh=hv();if(!nh||!nh.dataset.h)return;const dx=e.clientX-(+nh.dataset.x||e.clientX);delete nh.dataset.h;if(Math.abs(dx)>40){Z2.sw=Date.now();show((+nh.dataset.k||0)+(dx<0?1:-1))}else loop()},true);

/* card options */
function build(h){const cx=h.dataset.cx,sv=cx[0]=='s'&&S.saved.has(+cx.slice(2));
 h.insertAdjacentHTML('beforeend',`<span class="cmt" aria-label="Card options">${ic('more')}</span><div class="cm"><div class="cmi"><span class="cmv ${sv?'on':''}" data-ca="save" style="--i:0">${ic('bm')}<span class="cml">${sv?'Saved':'Save'}</span></span><div class="cmg">${[['insight','msg','Insight','#B9D9FF'],['scan','scan','Search','#FFE94A'],['dl','dl','Download','#FF704D'],['share','share','Share','#FFB9D0'],['ask',0,'Templix','#fff']].map((a,k)=>`<span class="cmb" data-ca="${a[0]}" style="--c:${a[3]};--i:${k+1}"><i>${a[1]?ic(a[1]):`<img src="${MC.mark}" alt="">`}</i><span>${a[2]}</span></span>`).join('')}</div></div></div>`)}
function inject(el){
 /* Options (Save / Insight / Search / Download / Share / Templix) only appear on posted work that can actually be downloaded:
    Sparks and templates (Explore, Library, Community, Search, profiles; not the Home preview row) and Insight cards.
    Plugin, release, challenge, creator and other announcement cards stay plain. */
 $$('.tp[data-open]',el).forEach(tp=>{if(tp.dataset.cmx||el.id=='s-home')return;const t=T[+tp.dataset.open];if(!t||!IM[t.im])return;tp.dataset.cmx=1;const im=tp.querySelector('.im');if(!im)return;const w=document.createElement('div');w.className='cmw cmh';w.dataset.cx='s:'+tp.dataset.open;im.replaceWith(w);w.appendChild(im);build(w)});
 $$('.ni[data-n]',el).forEach(c=>{if(c.dataset.cmx)return;const n=N[+c.dataset.n];if(!n||n.k!='ins'||n.w==null||!T[n.w])return;c.dataset.cmx=1;c.classList.add('cmh');c.dataset.cx='n:'+c.dataset.n;build(c)})}
const closeAll=()=>$$('.cmh.cmon').forEach(h=>h.classList.remove('cmon'));
function act(a,h){const cx=h.dataset.cx;if(cx[0]=='q'){Z2.src={t:'q',id:cx.slice(2)};return window.qAct(a,h,cx.slice(2))}const sp=cx[0]=='s',id=+cx.slice(2);Z2.src={t:cx[0],id};
 if(a=='save'){if(sp){S.saved.has(id)?S.saved.delete(id):S.saved.add(id);const on=S.saved.has(id);h.querySelector('.cmv').classList.toggle('on',on);h.querySelector('.cml').textContent=on?'Saved':'Save';const bm=h.closest('.tp');bm&&bm.querySelector('.bm')&&bm.querySelector('.bm').classList.toggle('on',on);toast(on?'Saved to your Library.':'Removed from your Library.')}else toast('Saved to your Library.');setTimeout(closeAll,650);return}
 closeAll();
 if(a=='insight')openIns(sp?'p:'+id:'p:'+N[id].w);
 else if(a=='ask'){Z2.who='templix';Z2.msgs=[];go('askx')}
 else if(a=='scan'){S.q=ttl(Z2.src);go('search')}
 else if(a=='dl'){const W=sp?T[id]:(N[id]&&N[id].w!=null?T[N[id].w]:null);if(W&&IM[W.im]){const l=document.createElement('a');l.href=IM[W.im];l.download=W.t.replace(/\s+/g,'-').toLowerCase()+'.jpg';document.body.appendChild(l);l.click();l.remove()}toast('Downloading “'+(W?W.t:ttl(Z2.src))+'”')}
 else if(a=='share'){try{navigator.clipboard.writeText(location.href).catch(()=>{})}catch(e){}toast('Link copied')}}
window.addEventListener('click',ev=>{const t=ev.target,g=s=>t.closest&&t.closest(s);let e,h=1;
 if(g('[data-nc]'))Z2.re=1;
 if(g('.nhero')&&Date.now()-Z2.sw<500){h=2}
 else if(Date.now()-Z2.sup<600&&g('.cmh')){h=2}
 else if(e=g('.cmv,.cmb')){act(e.dataset.ca,e.closest('.cmh'))}
 else if(e=g('.cmt')){const x=e.closest('.cmh'),was=x.classList.contains('cmon');closeAll();if(!was)x.classList.add('cmon')}
 else if($('.cmh.cmon')){closeAll()}
 else if(e=g('[data-axw]')){Z2.who=e.dataset.axw;Z2.msgs=[];go('askx',true)}
 else if(e=g('[data-ax]')){send(e.dataset.ax)}
 else if(g('[data-axs]')){send($('#axi').value)}
 else h=0;
 if(h){ev.stopPropagation();ev.preventDefault()}},true);
let lt,lx,ly;
document.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse')return;const h=e.target.closest&&e.target.closest('.cmh');if(!h||e.target.closest('.cm'))return;lx=e.clientX;ly=e.clientY;clearTimeout(lt);lt=setTimeout(()=>{closeAll();h.classList.add('cmon');Z2.sup=Date.now();navigator.vibrate&&navigator.vibrate(15)},420)},true);
document.addEventListener('pointermove',e=>{if(lt&&(Math.abs(e.clientX-lx)>10||Math.abs(e.clientY-ly)>10)){clearTimeout(lt);lt=0}},true);
['pointerup','pointercancel'].forEach(k=>document.addEventListener(k,()=>{clearTimeout(lt);lt=0},true));
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.cmh'))e.preventDefault()});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='axi'){e.preventDefault();send(e.target.value)}if(e.key=='Escape')closeAll()});

/* ask templix and plixie */
const PR={plixie:['What works here?','Make a similar palette','How do I remix this?'],templix:['Find a template like this','Suggest a plugin','Give me an Insight']};
const rep=(q,w,t)=>{const l=q.toLowerCase();
 if(/colou?r|palette/.test(l))return{t:'Here’s a palette in the same mood as “'+t+'”.',sw:['#FF704D','#FAF8F3','#9464F5','#D7F36A']};
 if(/template|similar|like this/.test(l))return{t:'These are close to “'+t+'”. Open one and make it yours.',ch:[['Browse templates','tplhub'],['Open Design Studio','studio']]};
 if(/remix/.test(l))return{t:'Open the Spark and tap Remix. Credit to the original creator is added for you and stays visible on every export.',ch:[['Open Design Studio','studio']]};
 if(/plugin/.test(l))return{t:'Try Palette Pulse for colour or Iconify Pro for icons. Both work inside Design Studio.',ch:[['Browse plugins','tplhub']]};
 if(w=='plixie')return{t:'What works in “'+t+'”: a clear focal point and a tight palette. Next, make one element a lot bigger and cut one detail. Want a colour idea?'};
 return{t:'Insight from the Templix team on “'+t+'”: check contrast at thumbnail size, keep to two typefaces and leave room around the main element.',ch:[['Find similar templates','tplhub']]}};
const bub=m=>m.r=='u'?`<div class="axm u"><div class="bb">${m.t}</div></div>`:`<div class="axm"><span class="av2"><img src="${Z2.who=='plixie'?PXI('chat'):MC.mark}" alt=""></span><div class="bb">${m.t}${m.sw?`<div class="axsw">${m.sw.map(c=>`<i style="background:${c}"></i>`).join('')}</div>`:''}${m.ch?`<div class="axch">${m.ch.map(c=>`<button class="chip on" data-go="${c[1]}" style="--c:var(--lime)">${c[0]}</button>`).join('')}</div>`:''}</div></div>`;
function send(q){q=(q||'').trim();const L=$('#axl');if(!q||!L)return;const w=Z2.who,t=ttl(Z2.src);Z2.msgs.push({r:'u',t:q});L.insertAdjacentHTML('beforeend',bub({r:'u',t:q}));const i=$('#axi');if(i)i.value='';
 L.insertAdjacentHTML('beforeend','<div class="axm" id="axt"><span class="av2"><img src="'+(w=='plixie'?PXI('chat'):MC.mark)+'" alt=""></span><div class="bb"><i class="axd"><u></u><u></u><u></u></i></div></div>');const sc=$('#s-askx .sc');sc.scrollTop=sc.scrollHeight;
 setTimeout(()=>{const r=rep(q,w,t),m={r:'a',...r};Z2.msgs.push(m);const x=$('#axt');if(x)x.outerHTML=bub(m);sc.scrollTop=sc.scrollHeight},850)}
NOTAB.push('askx');
R.askx=()=>{const s=Z2.src||{t:'n',id:0},sp=s.t=='s'||s.t=='q',o=s.t=='q'?window.qO(s.id):sp?T[s.id]:N[s.id],w=Z2.who,t=ttl(s);
 const g={r:'a',t:w=='plixie'?'Hey, I’m Plixie. Ask me anything about “'+t+'”, or tap a prompt.':'This is the Templix team. I can suggest templates, plugins and Insights for “'+t+'”.'};
 return hd('Ask Templix')+`<div class="sc" style="padding-top:0;padding-bottom:6px"><div class="card ph" style="padding:10px;gap:12px"><div style="width:52px;height:64px;border-radius:12px;overflow:hidden;flex:none;background:${sp?'var(--s2)':o.bg};position:relative">${sp?(s.t=='q'?o.html:art(o)):`<img src="${MC[o.m]}" style="position:absolute;width:64px;right:-8px;bottom:-6px;rotate:-8deg" alt="">`}</div><div style="min-width:0"><b class="h3" style="font-size:14px;display:block">${t}</b><span class="xs">${sp?'by '+o.by:o.c+' on Templix'}</span></div></div>
 <div class="chips" style="margin-top:12px;padding-bottom:4px">${[['plixie','Plixie'],['templix','Templix team']].map(a=>`<button class="chip ${w==a[0]?'on':''}" style="--c:var(--lime)" data-axw="${a[0]}">${a[1]}</button>`).join('')}</div>
 <div id="axl">${[g].concat(Z2.msgs).map(bub).join('')}</div><div class="chips" style="margin:6px 0 0;padding-bottom:0">${PR[w].map(p=>`<button class="chip t" style="--c:var(--blue)" data-ax="${p}">${p}</button>`).join('')}</div>
 <div class="axin"><div class="field">${ic('spark')}<input id="axi" placeholder="Ask about this…" autocomplete="off"></div><button class="ib" data-axs aria-label="Send">${ic('arr')}</button></div></div>`};

/* prep after every render */
function prep(n,anim){const el=$('#s-'+n);if(!el)return;inject(el);if(n=='home'||n=='tplhub')show(0);
 const sc=el.querySelector('.sc');if(!anim||!REV.includes(n)||!sc||!('IntersectionObserver' in window))return;
 const items=$$('.nc,.tp,.ni,.nst button,.nsec,.npt,.nrp,.ndh,.tpt,.pgi,.tx-row,.tph',sc);items.forEach(e=>e.classList.add('rvh'));
 const io=new IntersectionObserver(es=>{es.filter(x=>x.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach((x,k)=>{const e=x.target;io.unobserve(e);e.style.setProperty('--rd',Math.min(k,7)*.07+'s');e.classList.remove('rvh');e.classList.add('rvi');const f=ev=>{if(ev.target!==e)return;e.classList.remove('rvi');e.style.removeProperty('--rd');e.removeEventListener('animationend',f)};e.addEventListener('animationend',f)})},{root:sc,threshold:.06});
 items.forEach(e=>io.observe(e))}
const g0=window.go;window.go=function(n,re){const prev=S.name,r=g0.apply(this,arguments);try{prep(n,prev!==n||Z2.re)}catch(e){console.error(e)}Z2.re=0;return r};
})();
