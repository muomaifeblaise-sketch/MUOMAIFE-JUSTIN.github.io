/* MOBILE MODE (phones and small tablets). Loaded instead of the WebGL engines (see index.html); everything here is plain DOM + CSS scroll-snap,
   so it scrolls and swipes natively and stays light.
     - bottom bar state + which section is on screen
     - Design: a stacked card deck built from SHOW (js/data.js). Drag to move, front card + side peeks, tilt while moving, big word above, the section turns dark after card 3, like the desktop night.
     - About: the story chapters (the <article> blocks in index.html) become a swipe deck
     - Footer: headline is fitted to the screen and slides in
   Tunables: NIGHT_AT below (card index after which the section turns dark), PEEK / SIDE_SCALE / TILT_MAX / SETTLE at the top of the Design block, card size in css/mobile.css (--cw). */
(()=>{
"use strict";
const d=document,root=d.documentElement,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
if(!root.classList.contains('mob'))return;
root.classList.add('mjs');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SAVE=!!(navigator.connection&&navigator.connection.saveData);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const pad=n=>String(n).padStart(2,'0');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const smoothTo=(el,left)=>el.scrollTo({left,behavior:RM?'auto':'smooth'});
const NIGHT_AT=2;                                   /* the section turns dark from the card after this one (0 = first card) */
const work=$('#work'),about=$('#about'),contact=$('#contact'),stage=$('#stage');
const ARROW_L='<svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2 2 8l6 6"/></svg>';
const ARROW_R='<svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg>';

/* ───────── bottom bar + section spy ───────── */
const mnav=$('#mnav'),tabs=$$('#mnav a');
let tabId='';
function tab(id){
  if(id===tabId)return;tabId=id;
  tabs.forEach(a=>a.setAttribute('aria-current',(a.dataset.go||a.dataset.page)===id?'true':'false'));
}
window.MOBILE={tab};
mnav.addEventListener('click',e=>{
  const a=e.target.closest('[data-page]');if(!a)return;
  e.preventDefault();const id=a.dataset.page;if(location.hash!=='#'+id)location.hash=id;
});
let spyQ=0;
function spy(){
  spyQ=0;
  const b=d.body;
  if(/^#(skills|projects)$/.test(location.hash)){b.classList.remove('onyellow','onnight');return}
  const mid=innerHeight*.5,top=e=>e.getBoundingClientRect().top;
  let id='home';
  if(top(contact)<=mid)id='contact';else if(top(about)<=mid)id='about';else if(top(work)<=mid)id='work';
  const dark=work.classList.contains('m-dark');
  b.classList.toggle('onyellow',id==='work'&&!dark);
  b.classList.toggle('onnight',(id==='work'&&dark)||id==='about');
  if(id!==tabId){
    if(window.__m)__m.setNav(id);
    else{b.dataset.nav=(id==='home'||id==='contact')?'blue':'paper';tab(id)}
  }
}
const askSpy=()=>{if(!spyQ)spyQ=requestAnimationFrame(spy)};
addEventListener('scroll',askSpy,{passive:true});
addEventListener('resize',askSpy);
addEventListener('hashchange',()=>setTimeout(spy,40));
addEventListener('load',()=>setTimeout(spy,300));

/* ───────── generic swipe-track helper: current index from scroll position ───────── */
function track(el,n,onIdx){
  let cw=0,gap=0,raf=0,i=-1;
  const measure=()=>{const c=el.children[0];if(!c)return;cw=c.offsetWidth;gap=parseFloat(getComputedStyle(el).columnGap)||0};
  const cur=()=>clamp(Math.round(el.scrollLeft/((cw+gap)||1)),0,n-1);
  el.addEventListener('scroll',()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const k=cur();if(k!==i){i=k;onIdx(k)}})},{passive:true});
  const api={measure,cur,
    go(k,instant){measure();el.scrollTo({left:clamp(k,0,n-1)*(cw+gap),behavior:instant||RM?'auto':'smooth'})},
    keep(){measure();el.scrollLeft=(i<0?0:i)*(cw+gap)}};
  measure();let rz=0;
  addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(api.keep,120)});
  d.fonts&&d.fonts.ready.then(measure);
  return api;
}

/* ───────── DESIGN: stacked card deck (drag-driven) ─────────
   One card in front, neighbours tucked behind with a side peek. Cards tilt and soften while they move, like the reference clip.
   Tunables:  PEEK (how far side cards stick out, as a share of card width) · SIDE_SCALE · TILT_MAX · SETTLE (ms, bigger = slower glide) */
(function design(){
  const N=SHOW.length,PEEK=.56,SIDE_SCALE=.86,TILT_MAX=6,SETTLE=125,BLUR_MAX=2.4;
  const car=d.createElement('div');car.className='mcar';
  car.innerHTML='<div class="mcar-top"><span class="eyebrow">What I do</span><span class="cnt" id="mcnt"><b>01</b> / '+pad(N)+'</span></div>'
   +'<h2 class="mcar-ttl" aria-live="polite"><span id="mttl">'+esc(SHOW[0].word)+'</span></h2>'
   +'<div class="mcar-track" id="mtrack" role="region" aria-roledescription="carousel" aria-label="Design, animation and front-end work. Swipe sideways to browse." tabindex="0"></div>'
   +'<div class="mcar-dots" aria-hidden="true"><div class="mcar-strip" id="mdots"></div></div>'
   +'<div class="mcar-ctrl"><button class="rb" id="mprev" type="button" aria-label="Previous">'+ARROW_L+'</button><a class="open" href="projects.html">See my projects</a><button class="rb" id="mnext" type="button" aria-label="Next">'+ARROW_R+'</button></div>'
   +'<p class="mcar-hint" id="mhint" aria-hidden="true"><i></i>Swipe</p>';
  stage.appendChild(car);
  const tr=$('#mtrack'),cnt=$('#mcnt'),ttl=$('#mttl'),strip=$('#mdots'),hint=$('#mhint');
  strip.innerHTML=SHOW.map(()=>'<i></i>').join('');
  const dots=[...strip.children];
  const poster=s=>s.type==='video'?s.src.replace(/\.mp4$/,'-poster.jpg'):s.src;
  const PLUS='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 2.5v11M2.5 8h11"/></svg>';
  const cards=SHOW.map((s,i)=>{
    const f=d.createElement('figure');f.className='mcar-card';f.setAttribute('role','group');f.setAttribute('aria-label',(i+1)+' of '+N+': '+s.word);
    f.innerHTML='<i class="bd"></i><img alt="'+esc(s.word+', '+s.tag)+'" src="'+poster(s)+'"'+(i>2?' loading="lazy"':'')+' decoding="async" draggable="false"><i class="gl"></i><i class="vl"></i>'
      +'<span class="mcar-pill">'+esc(s.tag)+'</span><a class="mcar-plus" href="projects.html" aria-label="See my projects" tabindex="-1">'+PLUS+'</a>';
    const im=f.querySelector('img'),wide=()=>{if(im.naturalHeight&&im.naturalWidth/im.naturalHeight>=.76){f.classList.add('wide');f.querySelector('.bd').style.backgroundImage='url('+poster(s)+')'}};
    im.complete?wide():im.addEventListener('load',wide,{once:true});
    tr.appendChild(f);return f;
  });
  const veils=cards.map(c=>c.querySelector('.vl')),shown=cards.map(()=>true);
  /* videos: only the active card and its neighbours get a <video>; only the active one plays */
  const vids=new Map();
  function media(i){
    SHOW.forEach((s,k)=>{
      if(s.type!=='video')return;
      let v=vids.get(k);const near=Math.abs(k-i)<=1&&!SAVE;
      if(near&&!v){
        v=d.createElement('video');v.className='mcar-vid';v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='metadata';v.poster=poster(s);v.src=s.src;
        cards[k].insertBefore(v,cards[k].querySelector('.gl'));vids.set(k,v);
      }
      if(!near&&v){v.pause();v.removeAttribute('src');v.load();v.remove();vids.delete(k)}
      if(v){if(k===i&&!RM)v.play().catch(()=>{});else v.pause()}
    });
  }
  let wt=0,idx=-1;
  function word(w,first){
    if(first||RM){ttl.textContent=w;return}
    ttl.className='o';clearTimeout(wt);
    wt=setTimeout(()=>{ttl.textContent=w;ttl.className='pre';void ttl.offsetWidth;ttl.className=''},150);
  }
  function setIdx(i){
    const first=idx<0;if(i===idx)return;idx=i;
    cards.forEach((c,k)=>{c.classList.toggle('on',k===i);c.querySelector('.mcar-plus').tabIndex=k===i?0:-1});
    cnt.innerHTML='<b>'+pad(i+1)+'</b> / '+pad(N);
    dots.forEach((x,k)=>x.className=k===i?'on':(Math.abs(k-i)===1?'nr':''));
    strip.style.transform='translateX('+(41-(i*14+9))+'px)';   /* keeps the active dot centred in the 82px window */
    word(SHOW[i].word,first);
    const dark=i>NIGHT_AT;
    if(work.classList.contains('m-dark')!==dark){work.classList.toggle('m-dark',dark);askSpy()}
    media(i);
    if(!first)hint.classList.add('off');
  }

  /* ── deck engine: pos is a float (1.0 = card 2 in front). Everything is derived from it every frame. ── */
  let cw=0,pos=0,target=0,prev=0,tilt=0,raf=0,last=0,drag=null,hold=false;
  const measure=()=>{cw=cards[0].offsetWidth||cw||240};
  function render(sp){
    const step=cw*PEEK;
    const tl=RM?0:clamp(-sp*55,-TILT_MAX,TILT_MAX);tilt+=(tl-tilt)*.28;if(Math.abs(tilt)<.02)tilt=0;
    const bl=RM?0:Math.min(BLUR_MAX,Math.abs(sp)*24);
    for(let i=0;i<N;i++){
      const c=cards[i],dd=i-pos,ad=Math.abs(dd);
      if(ad>2.3){if(shown[i]){c.style.visibility='hidden';shown[i]=false}continue}
      if(!shown[i]){c.style.visibility='';shown[i]=true}
      const sg=dd<0?-1:1,a1=Math.min(ad,1),a2=Math.min(Math.max(ad-1,0),1.3);
      const x=sg*(a1*step+a2*step*.4),sc=1-(1-SIDE_SCALE)*a1-.09*a2;
      c.style.transform='translate3d('+x.toFixed(1)+'px,0,0) scale('+sc.toFixed(4)+') rotate('+(tilt*(1-a1*.35)).toFixed(2)+'deg)';
      c.style.opacity=ad<=1?1:Math.max(0,1-(ad-1)*1.1).toFixed(3);
      c.style.zIndex=1000-Math.round(ad*100);
      c.style.filter=bl>.08?'blur('+bl.toFixed(2)+'px)':'';
      veils[i].style.opacity=(a1*.34+a2*.2).toFixed(3);
    }
    setIdx(clamp(Math.round(pos),0,N-1));
  }
  function tick(t){
    raf=0;const dt=Math.min(40,(t-last)||16);last=t;
    if(!drag){pos+=(target-pos)*(RM?1:1-Math.exp(-dt/SETTLE))}
    const sp=(pos-prev)/dt*16;prev=pos;
    const moving=!!drag||Math.abs(target-pos)>.0006;
    if(!moving)pos=target;
    render(moving?sp:0);
    if(moving||Math.abs(tilt)>.02)kick();
  }
  function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
  const go=(k,instant)=>{target=clamp(k,0,N-1);if(instant||RM){pos=target}kick()};
  measure();setIdx(0);render(0);
  d.fonts&&d.fonts.ready.then(()=>{measure();render(0)});
  let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{measure();render(0)},120)});

  /* drag */
  const DRAG_PX=()=>cw*.72;                    /* finger distance for one full card */
  tr.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,pos0:pos,i0:clamp(Math.round(pos),0,N-1),lock:false,lx:e.clientX,lt:e.timeStamp,v:0};
  });
  tr.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x;
    if(!drag.lock){if(Math.abs(dx)<7)return;drag.lock=true;hold=true;try{tr.setPointerCapture(e.pointerId)}catch(_){}hint.classList.add('off')}
    const dtm=Math.max(1,e.timeStamp-drag.lt);drag.v=drag.v*.6+((drag.lx-e.clientX)/DRAG_PX()/dtm)*.4;drag.lx=e.clientX;drag.lt=e.timeStamp;
    let p=drag.pos0-dx/DRAG_PX();
    if(p<0)p*=.35;else if(p>N-1)p=N-1+(p-(N-1))*.35;      /* rubber band at the ends */
    pos=p;kick();
  });
  /* where a released swipe lands: a quick flick or a drag of about a fifth of a card moves exactly one card, anything less springs back */
  function settle(g,cancel){
    const i0=g.i0,dl=pos-i0;if(cancel)return clamp(Math.round(pos),0,N-1);
    const dir=Math.abs(g.v)>.0008?(g.v>0?1:-1):(Math.abs(dl)>.2?(dl>0?1:-1):0);
    return clamp(i0+(dir&&(dir*dl>-.5)?dir:0),0,N-1);
  }
  function release(e,cancel){
    if(!drag||(e&&e.pointerId!==drag.id))return;
    const g=drag;drag=null;
    if(!g.lock)return;
    setTimeout(()=>{hold=false},60);
    target=settle(g,cancel);kick();
  }
  tr.addEventListener('pointerup',e=>release(e,false));
  tr.addEventListener('pointercancel',e=>release(e,true));
  tr.addEventListener('lostpointercapture',e=>{if(e.target===tr)release(e,false)});   /* ignore the implicit capture handing over from the pressed image (touch) */
  /* a drag must never count as a tap */
  tr.addEventListener('click',e=>{if(hold){e.preventDefault();e.stopPropagation()}},true);
  cards.forEach((c,k)=>c.addEventListener('click',e=>{if(hold)return;if(k!==idx){e.preventDefault();go(k)}}));
  /* only the front card's + is a live link; on a side card the tap just brings it forward */
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(target+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(target-1)}});
  $('#mnext').onclick=()=>{if(target>=N-1)window.__m&&__m.go('about');else go(target+1)};
  $('#mprev').onclick=()=>{if(target<=0)window.__m&&__m.go('home');else go(target-1)};

  /* first time it scrolls into view the deck glides in from the side; videos pause when the section is off screen */
  let intro=false;
  new IntersectionObserver(([en])=>{
    const v=vids.get(idx);if(v){if(en.isIntersecting&&!RM)v.play().catch(()=>{});else v.pause()}
    if(en.isIntersecting&&!intro){intro=true;if(!RM&&!drag&&target===0&&Math.abs(pos)<.01){pos=-.9;kick()}}
  },{threshold:.35}).observe(stage);
})();

/* ───────── ABOUT: story chapters as a swipe deck ─────────
   Same card design as before and the same swipe feel as the Design deck: drag follows the finger, release settles on one card,
   cards tilt and soften a little while they move. Progress is the same dot / pill indicator as the Design deck.
   Tunables:  GAP (px between cards) · SETTLE (ms, bigger = slower glide) · TILT_MAX · BLUR_MAX */
(function story(){
  const sty=$('#styStage'),arts=$$('#about .sty-text article');if(!sty||!arts.length)return;
  const N=arts.length,txt=$('#about .sty-text');txt&&txt.setAttribute('aria-hidden','true');
  const GAP=14,SETTLE=125,TILT_MAX=6,BLUR_MAX=2.4;
  const deck=d.createElement('div');deck.className='mst';
  const cardsHtml=arts.map((a,i)=>{
    const me=i===N-1&&a.dataset.photo,h=a.querySelector('h3').textContent,p=a.querySelector('p').textContent;
    return '<article class="mst-card'+(me?' me':'')+'" data-n="'+pad(i+1)+'" style="--bg:'+esc(a.dataset.bg)+';--ink:'+esc(a.dataset.ink)+'" role="group" aria-label="Chapter '+(i+1)+' of '+N+': '+esc(a.dataset.label)+'">'
      +'<span class="mst-n"><b>'+pad(i+1)+'</b><i>'+esc(a.dataset.label)+'</i></span>'
      +(me?'<img class="mst-img" src="'+esc(a.dataset.photo)+'" alt="Justin Muomaife" loading="lazy" decoding="async" draggable="false"><img class="mst-img-b" src="'+esc(a.dataset.photo.replace(/\.jpg$/,'-blur.jpg'))+'" alt="" aria-hidden="true" decoding="async" draggable="false"><i class="mst-glass"></i>':'')
      +'<div class="mst-t"><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p>'
      +(me?'<div class="mst-btns"><a class="b fill" href="#contact" data-go="contact">Let’s talk</a><a class="b" href="projects.html">See my projects</a></div>':'')+'</div></article>';
  }).join('');
  deck.innerHTML='<div class="mst-head"><span class="eyebrow">My story</span><span class="cnt" id="scnt"><b>01</b> / '+pad(N)+'</span></div>'
    +'<div class="mst-track" id="strack" role="region" aria-roledescription="carousel" aria-label="My story, one chapter per card. Swipe sideways." tabindex="0">'+cardsHtml+'</div>'
    +'<div class="mst-dots" aria-hidden="true"><div class="mst-strip" id="sdots">'+arts.map(()=>'<i></i>').join('')+'</div></div>';
  sty.appendChild(deck);
  const tr=$('#strack'),cnt=$('#scnt'),strip=$('#sdots'),cs=[...tr.children],dots=[...strip.children];
  const shown=cs.map(()=>true);
  let idx=-1;
  function setIdx(i){
    if(i===idx)return;idx=i;
    cnt.innerHTML='<b>'+pad(i+1)+'</b> / '+pad(N);
    cs.forEach((c,k)=>c.classList.toggle('on',k===i));
    dots.forEach((x,k)=>x.className=k===i?'on':(Math.abs(k-i)===1?'nr':''));
    strip.style.transform='translateX('+(41-(i*14+9))+'px)';   /* keeps the active dot centred in the 82px window */
  }

  /* ── engine: pos is a float (2.0 = chapter 3 in front); it eases to target, the finger drives it while dragging ── */
  let cw=0,pos=0,target=0,prev=0,tilt=0,raf=0,last=0,drag=null,hold=false;
  const measure=()=>{cw=cs[0].offsetWidth||cw||300};
  function render(sp){
    const pitch=cw+GAP;
    const tl=RM?0:clamp(-sp*55,-TILT_MAX,TILT_MAX);tilt+=(tl-tilt)*.28;if(Math.abs(tilt)<.02)tilt=0;
    const bl=RM?0:Math.min(BLUR_MAX,Math.abs(sp)*24);
    for(let i=0;i<N;i++){
      const c=cs[i],dd=i-pos,ad=Math.abs(dd);
      if(ad>2.2){if(shown[i]){c.style.visibility='hidden';shown[i]=false}continue}
      if(!shown[i]){c.style.visibility='';shown[i]=true}
      const a1=Math.min(ad,1),sc=1-.06*a1;
      c.style.transform='translate3d('+(dd*pitch).toFixed(1)+'px,0,0) rotate('+tilt.toFixed(2)+'deg) scale('+sc.toFixed(4)+')';
      c.style.opacity=(ad<=1?1-.28*ad:Math.max(0,.72-(ad-1)*.7)).toFixed(3);
      c.style.zIndex=100-Math.round(ad*10);
      c.style.filter=bl>.08?'blur('+bl.toFixed(2)+'px)':'';
    }
    setIdx(clamp(Math.round(pos),0,N-1));
  }
  function tick(t){
    raf=0;const dt=Math.min(40,(t-last)||16);last=t;
    if(!drag)pos+=(target-pos)*(RM?1:1-Math.exp(-dt/SETTLE));
    const sp=(pos-prev)/dt*16;prev=pos;
    const moving=!!drag||Math.abs(target-pos)>.0006;
    if(!moving)pos=target;
    render(moving?sp:0);
    if(moving||Math.abs(tilt)>.02)kick();
  }
  function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
  const go=k=>{target=clamp(k,0,N-1);kick()};
  measure();setIdx(0);render(0);
  d.fonts&&d.fonts.ready.then(()=>{measure();render(0)});
  let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{measure();render(0)},120)});

  /* drag: the card follows the finger one-to-one; a flick or a drag past the middle moves exactly one card */
  const DRAG_PX=()=>cw+GAP;
  tr.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,pos0:pos,i0:clamp(Math.round(pos),0,N-1),lock:false,lx:e.clientX,lt:e.timeStamp,v:0};
  });
  tr.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x;
    if(!drag.lock){if(Math.abs(dx)<7)return;drag.lock=true;hold=true;try{tr.setPointerCapture(e.pointerId)}catch(_){}}
    const dtm=Math.max(1,e.timeStamp-drag.lt);drag.v=drag.v*.6+((drag.lx-e.clientX)/DRAG_PX()/dtm)*.4;drag.lx=e.clientX;drag.lt=e.timeStamp;
    let p=drag.pos0-dx/DRAG_PX();
    if(p<0)p*=.35;else if(p>N-1)p=N-1+(p-(N-1))*.35;      /* rubber band at the ends */
    pos=p;kick();
  });
  /* where a released swipe lands: a quick flick or a drag of about a fifth of a card moves exactly one card, anything less springs back */
  function settle(g,cancel){
    const i0=g.i0,dl=pos-i0;if(cancel)return clamp(Math.round(pos),0,N-1);
    const dir=Math.abs(g.v)>.0008?(g.v>0?1:-1):(Math.abs(dl)>.2?(dl>0?1:-1):0);
    return clamp(i0+(dir&&(dir*dl>-.5)?dir:0),0,N-1);
  }
  function release(e,cancel){
    if(!drag||(e&&e.pointerId!==drag.id))return;
    const g=drag;drag=null;
    if(!g.lock)return;
    setTimeout(()=>{hold=false},60);
    target=settle(g,cancel);kick();
  }
  tr.addEventListener('pointerup',e=>release(e,false));
  tr.addEventListener('pointercancel',e=>release(e,true));
  tr.addEventListener('lostpointercapture',e=>{if(e.target===tr)release(e,false)});   /* ignore the implicit capture handing over from the pressed image (touch) */
  tr.addEventListener('click',e=>{if(hold){e.preventDefault();e.stopPropagation()}},true);
  cs.forEach((c,k)=>c.addEventListener('click',e=>{if(e.target.closest('a')||hold)return;if(k!==idx)go(k)}));
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(target+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(target-1)}});
})();

/* ───────── FOOTER: headline fitted to the screen, soft slide-in ───────── */
(function footer(){
  const bn=$('#bn');if(!bn)return;
  bn.setAttribute('aria-label',bn.textContent.replace(/\s+/g,' ').trim());
  bn.querySelectorAll('.ln').forEach(l=>{l.setAttribute('aria-hidden','true');if(RM)l.classList.add('mrv')});   /* with motion on, js/bounce.js performs the headline entrance */
  const fit=()=>{
    const box=bn.parentElement.clientWidth;if(!box)return;
    bn.style.fontSize='100px';
    let w=1;bn.querySelectorAll('.ln').forEach(l=>{const r=d.createRange();r.selectNodeContents(l);w=Math.max(w,r.getBoundingClientRect().width)});
    bn.style.fontSize=clamp(100*box/w*.985,34,150).toFixed(1)+'px';
  };
  fit();d.fonts&&d.fonts.ready.then(fit);let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(fit,150)});
  $$('#contact .say,#contact .links,#contact .foot').forEach(e=>e.classList.add('mrv'));
  if(RM)$$('#bn .ln').forEach((l,i)=>l.style.setProperty('--d',i*120+'ms'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
  $$('.mrv').forEach(e=>io.observe(e));
})();
})();
