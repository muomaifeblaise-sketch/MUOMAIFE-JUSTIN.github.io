/* Icons: Phosphor Bold (rest) + Phosphor Fill (hover). The icon morphs, never the button. */
const ic=n=>{const d=PHI[n]||PHI.star;return `<span class="pi n-${n}"><svg class="pb" viewBox="0 0 256 256" aria-hidden="true">${d.bold}</svg><svg class="pf" viewBox="0 0 256 256" aria-hidden="true">${d.fill}</svg></span>`};
const NAV=[['dashboard','Dashboard'],['shop','Shop'],['orders','Orders'],['collections','Collections'],['analytics','Analytics'],['customers','Customers'],['settings','Settings'],['help','Help & Support']];
const PR=[['DDK Varsity Jacket',79.99,'product-varsity-jacket.jpg',99.99,2,236,'linear-gradient(90deg,#b3b3b3,#a1a1a3)'],['DDK Oversized Tee',34.99,'product-oversized-tee.jpg',0,255,227,'#f4f4f4'],['DDK Tech Jacket',89.99,'product-tech-jacket.jpg',104.99,499,219,'#d1d1d1'],['DDK Hoodie',59.99,'product-hoodie.jpg',0,734,190]];
const PRALL=PR.concat([['DDK Lounge Set',64.99,'product-lounge-set.jpg',0,0,0],['DDK Wake Up Tee',29.99,'product-wake-up-tee.jpg',0,0,0]]);
const TINT=['#d5e8a6','#cbbff0','#f0b896','#f0c8d6','#a7e0d2','#f2dc9b'];
const pcard=(p,abs=1,k=0)=>`<div class="pcard" style="--c:${TINT[k%TINT.length]};${abs?`left:${p[4]}px;width:${p[5]}px`:''}"><div class="im" style="background:${p[6]||'#d0d0d0'}"><img data-slot="${p[2]}" alt=""><button class="h ic" data-i="heart" aria-label="Save"></button></div><div class="inf">${p[0]}<div class="pr">$${p[1]}${p[3]?`<s>$${p[3]}</s>`:''}</div><button class="ic cart" data-i="cart" aria-label="Add to cart"></button></div></div>`;
const OR=[['#DDK-7824','Dec 8, 2025 · 2:14 PM','Delivered','',79.99,'1'],['#DDK-7823','Dec 6, 2025 · 5:30 PM','Shipped','s',59.99,'2'],['#DDK-7822','Dec 4, 2025 · 11:20 AM','Processing','p',34.99,'3']];
const tbl=()=>`<table><tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th></tr>${OR.map(o=>`<tr><td>${o[0]}</td><td class="mu">${o[1]}</td><td>${o[2]}</td><td>$${o[4]}</td></tr>`).join('')}</table>`;
const tile=(i,v,l,x,y,h,c)=>`<div class="tile ${c}" style="left:${x}px;top:${y}px;${h?'height:'+h+'px':''}"><span class="ic chip" data-i="${i}"></span><div><b>${v}</b><span>${l}</span></div></div>`;
const SL=['journey','street','studio','picante','loud','rain','trench','busstop'];
const AVN=['Nova','Orbit','Echo','Pixel','Ember','Haze','Onyx','Lumen','Drift','Zephyr','Mirage','Quartz','Vapor','Ripple','Solstice','Cipher','Aurora','Velvet','Static','Comet','Atlas'];
const AV=i=>{const f='assets/avatars/p'+String(i+1).padStart(2,'0')+'.jpg';return window.A?A[f]:f};
let PF={a:0,name:'Justin Muomaife',email:'justin@ddk.store',bio:'',store:'DDK Clothing',cur:'USD',t:{n:1,m:0,x:0}};
try{Object.assign(PF,window.PROFILE||JSON.parse(localStorage.getItem('ddk_pf')||'null')||{})}catch(e){}
PF.t=Object.assign({n:1,m:0,x:0},PF.t||{});
const persist=()=>{try{localStorage.setItem('ddk_pf',JSON.stringify(PF))}catch(e){}fetch('api/profile.php',{method:'POST',body:JSON.stringify(PF)}).catch(()=>{})};
const applyAvatar=()=>{document.querySelectorAll('.myav').forEach(i=>i.src=AV(PF.a));const n=document.getElementById('myname');if(n)n.textContent=PF.name};
function toast(m){let t=document.querySelector('.toast')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'toast'}));t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)}
const V={dashboard:()=>`<div class="mw"><div class="card main hero2"><div class="slides">${SL.map((n,i)=>`<div class="sl${i?'':' on'}" style="--u:url('${new URL('assets/slides/'+n+'.jpg',location.href).href}')"></div>`).join('')}</div><div class="hb"><div><div class="eb"><b>/</b>DDK CLOTHING</div><h1>BUILT FOR THE<span>STREETS</span></h1><p>Wear the culture. Live the brand.</p><a class="btn" href="#shop">Shop Now <i data-i="arrow"></i></a></div><div class="ctl"><div class="sw"><em>LOOKBOOK</em><b id="swn">01</b><small>/ 0${SL.length}</small></div><div class="dots">${SL.map((_,i)=>`<button data-k="${i}" class="${i?'':'on'}" aria-label="Slide ${i+1}"><u></u></button>`).join('')}</div><div class="arr"><button class="ic" id="prev" data-i="left" aria-label="Previous"></button><button class="ic" id="next" data-i="right" aria-label="Next"></button></div></div></div></div><button class="hdl ic" id="hdl" data-i="right" aria-label="Expand menu"></button></div>
<div class="deck">${[['box','1.2K','Total Orders','+8.1%','#cbbff0'],['users','8.9K','New Customers','+15.6%','#f0b896'],['star','$12.5K','Revenue','+9.3%','#f0c8d6'],['bag','12.5K','Total Sales','+12.4%','#d5e8a6']].map((t,i)=>`<div class="dk" data-p="${i}" style="--p:${i};--c:${t[4]}"><div class="hd"><span class="ic c2" data-i="${t[0]}"></span><b>${t[1]}</b><span>${t[2]}</span></div><div class="bars2">${[40,62,48,75,58,90,70,84,66,95].map(h=>`<i style="height:${h}%"></i>`).join('')}</div><small>${t[3]} vs last month</small></div>`).join('')}</div>
<div class="low"><div class="pp"><div class="ph"><h2>Featured Products</h2><a class="va" href="#shop">View All <i data-i="arrow"></i></a></div><div class="pg4">${PR.map((p,k)=>pcard(p,0,k)).join('')}</div></div>
<div class="card ord"><div class="ph"><h2>Recent Orders</h2><a class="va" href="#orders">View All <i data-i="arrow"></i></a></div><div class="rows">${OR.map(o=>`<a class="row" href="#orders"><img data-slot="order-${o[5]}" alt=""><b>${o[0]}</b><span class="d">${o[1].split(' · ')[0]}</span><span class="pill ${o[3]}">${o[2]}</span><span class="amt">$${o[4]}</span><i data-i="right"></i></a>`).join('')}</div><div class="chips">${[['bag','Shop','shop'],['box','Track','orders'],['head','Support','help'],['settings','Account','settings']].map(q=>`<a href="#${q[2]}"><i data-i="${q[0]}"></i>${q[1]}</a>`).join('')}</div></div></div>
<div class="card promo"><span class="lt"><u></u>LIMITED TIME</span><button class="cp ic" data-i="copy" title="Copy code DDK15" onclick="try{navigator.clipboard.writeText('DDK15')}catch(e){}this.classList.add('ok');setTimeout(()=>this.classList.remove('ok'),1600)"></button><h2>Get <em>15%</em><br>Off Your<br>Next Order</h2><p class="cd">Use code <b>DDK15</b></p><a class="btn" href="#shop">Shop Now <i data-i="arrow"></i></a><div class="fan"><img data-slot="product-hoodie" alt=""><img data-slot="product-tech-jacket" alt=""><img data-slot="product-varsity-jacket" alt=""></div></div>`,
shop:()=>`<div class="card pg"><h1>Shop</h1><div class="prods">${PRALL.map(p=>pcard(p,0)).join('')}</div></div>`,
orders:()=>`<div class="card pg"><h1>Orders</h1>${tbl()}</div>`,
collections:()=>`<div class="card pg"><h1>Collections</h1><div class="prods">${PRALL.map(p=>pcard(p,0)).join('')}</div></div>`,
analytics:()=>`<div class="card s3 stat"><b>12.5K</b><span class="mu">Sales</span></div><div class="card s3 stat"><b>1.2K</b><span class="mu">Orders</span></div><div class="card s3 stat"><b>8.9K</b><span class="mu">Customers</span></div><div class="card s3 stat"><b>$12.5K</b><span class="mu">Revenue</span></div><div class="card pg"><h1>Monthly revenue</h1><div class="bars">${[40,65,50,80,60,92,70,85,55,75,95,68].map(h=>`<i style="--h:${h}%"></i>`).join('')}</div></div>`,
customers:()=>`<div class="card pg"><h1>Customers</h1><table><tr><th>Name</th><th>Orders</th><th>Spent</th></tr><tr><td>Amaka O.</td><td>6</td><td>$310</td></tr><tr><td>Tunde A.</td><td>4</td><td>$212</td></tr><tr><td>Zainab K.</td><td>9</td><td>$540</td></tr></table></div>`,
settings:()=>`<div class="card s6 pg"><h1>Account Settings</h1><div class="form"><input value="Justin Muomaife"><input value="DDK Clothing"><button class="btn">Save</button></div></div>`,
help:()=>`<div class="card s6 pg"><h1>Help & Support</h1><div class="form"><input placeholder="Subject"><textarea rows="5" placeholder="How can we help?"></textarea><button class="btn">Send</button></div></div>`};
const paint0=0;
const nav=document.getElementById('nav');
nav.innerHTML=NAV.map(n=>`<a href="#${n[0]}" data-k="${n[0]}" title="${n[1]}"><span class="ico">${ic(n[0])}</span><span class="lb">${n[1]}</span></a>`).join('');
const paint=r=>r.querySelectorAll('[data-i]').forEach(b=>{b.innerHTML=ic(b.dataset.i)+(b.classList.contains('ql')?'':'')});
let HS=null,HOVER=false;
function startShow(){
 clearInterval(HS);const h=document.querySelector('.hero2');if(!h)return;
 const im=[...h.querySelectorAll('.sl')],dt=[...h.querySelectorAll('.dots button')],n=im.length,lab=h.querySelector('#swn');let i=0;
 const show=k=>{i=(k+n)%n;im.forEach((x,j)=>x.classList.toggle('on',j==i));dt.forEach((x,j)=>{x.classList.remove('on');if(j==i){void x.offsetWidth;x.classList.add('on')}});lab.textContent=String(i+1).padStart(2,'0')};
 const reset=()=>{clearInterval(HS);HS=setInterval(()=>{if(!HOVER)show(i+1)},4800)};
 h.querySelector('#next').onclick=()=>{show(i+1);reset()};h.querySelector('#prev').onclick=()=>{show(i-1);reset()};
 dt.forEach(d=>d.onclick=()=>{show(+d.dataset.k);reset()});
 h.onmouseenter=()=>HOVER=true;h.onmouseleave=()=>HOVER=false;reset();
}
let CUR=null;
function render(k){const v=document.getElementById('view');v.className=k=='dashboard'?'dash':'flow';v.innerHTML=V[k]();[...v.children].forEach((c,i)=>c.style.setProperty('--i',i));paint(document);applyAvatar();if(k=='dashboard')startShow();else clearInterval(HS);if(MOUNTS[k])MOUNTS[k]();v.scrollTop=0}
function go(){const k=location.hash.slice(1)in V?location.hash.slice(1):'dashboard',v=document.getElementById('view');
nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.k==k));document.body.classList.toggle('flow',k!='dashboard');fit();
if(CUR===null){CUR=k;render(k);return}CUR=k;v.classList.add('leave');setTimeout(()=>render(CUR),230)}
document.addEventListener('click',e=>{const h=e.target.closest('.pcard .h');if(h){e.preventDefault();h.classList.toggle('liked')}});
function fit(){document.documentElement.style.setProperty('--z',innerWidth>=1181?Math.min(1,innerHeight/800):1)}
Object.assign(V,PAGES({pcard,PRALL,OR,toast,PF,AV,AVN,persist,applyAvatar,paint,TINT}));
addEventListener('resize',fit);addEventListener('hashchange',go);fit();go();

document.addEventListener('click',e=>{const d=e.target.closest('.dk');if(d){const p=+d.style.getPropertyValue('--p');d.parentNode.querySelectorAll('.dk').forEach(x=>{let q=+x.style.getPropertyValue('--p');q=x===d?3:q>p?q-1:q;x.style.setProperty('--p',q);x.dataset.p=q})}});
document.addEventListener('click',e=>{const h=e.target.closest('#hdl');if(h){document.getElementById('rail').classList.toggle('open');h.classList.toggle('open')}});
