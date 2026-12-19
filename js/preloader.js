/* Preloader: a counting pill (same drop-and-rise number motion as the reference), driven by REAL loading.
   It counts up as fonts, every image and the page itself finish. Nothing reveals until all of it is ready,
   then the grey sheet lifts away and the hero opens.
   Tweak: MIN_MS (shortest time the count may take), STEP_MS (ms per number), HOLD (pause on 100), the IMGS list (what to wait for). */
(()=>{
const root=document.documentElement,pl=document.getElementById('pl');
if(!pl)return;
if(window.self!==window.top){pl.remove();root.classList.remove('pl-on','pl-lock');return}
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MIN_MS=window.matchMedia('(max-width:820px)').matches?1100:1800,STEP_MS=34,HOLD=240,FAILSAFE=14000;
const IMGS=["assets/frames/hero/01.webp", "assets/frames/hero/02.webp", "assets/frames/hero/03.webp", "assets/frames/hero/04.webp", "assets/frames/hero/05.webp", "assets/frames/hero/06.webp", "assets/frames/hero/07.webp", "assets/frames/hero/08.webp", "assets/frames/hero/09.webp", "assets/frames/hero/10.webp", "assets/frames/hero/11.webp", "assets/frames/hero/12.webp", "assets/frames/hero/13.webp", "assets/frames/hero/14.webp", "assets/frames/hero/15.webp", "assets/frames/hero/16.webp", "assets/frames/hero/17.webp", "assets/frames/hero/18.webp", "assets/frames/hero/19.webp", "assets/frames/hero/20.webp", "assets/frames/crew-skateboard-trick-loop/01.webp", "assets/frames/crew-skateboard-trick-loop/02.webp", "assets/frames/crew-skateboard-trick-loop/03.webp", "assets/frames/crew-skateboard-trick-loop/04.webp", "assets/frames/crew-skateboard-trick-loop/05.webp", "assets/frames/crew-skateboard-trick-loop/06.webp", "assets/frames/crew-skateboard-trick-loop/07.webp", "assets/frames/crew-skateboard-trick-loop/08.webp", "assets/frames/crew-skateboard-trick-loop/09.webp", "assets/frames/crew-skateboard-trick-loop/10.webp", "assets/frames/crew-skateboard-trick-loop/11.webp", "assets/frames/crew-skateboard-trick-loop/12.webp", "assets/frames/crew-skateboard-trick-loop/13.webp", "assets/frames/crew-skateboard-trick-loop/14.webp", "assets/frames/crew-sneaker-selfie/01.webp", "assets/frames/crew-sneaker-selfie/02.webp", "assets/frames/crew-sneaker-selfie/03.webp", "assets/frames/crew-sneaker-selfie/04.webp", "assets/frames/crew-sneaker-selfie/05.webp", "assets/frames/crew-sneaker-selfie/06.webp", "assets/frames/crew-sneaker-selfie/07.webp", "assets/frames/crew-sneaker-selfie/08.webp", "assets/frames/crew-sneaker-selfie/09.webp", "assets/frames/crew-sneaker-selfie/10.webp", "assets/frames/crew-sneaker-selfie/11.webp", "assets/frames/crew-sneaker-selfie/12.webp", "assets/frames/crew-sneaker-selfie/13.webp", "assets/frames/crew-sneaker-selfie/14.webp", "assets/frames/crew-sneaker-selfie/15.webp", "assets/frames/crew-sneaker-selfie/16.webp", "assets/showcase/banking-app.jpg", "assets/showcase/cinema-app.jpg", "assets/showcase/education-app.jpg", "assets/showcase/fitness-app.jpg", "assets/showcase/forma-studio.jpg", "assets/showcase/mascot-icons.jpg", "assets/showcase/meditation-app.jpg", "assets/showcase/mobile-motion.jpg", "assets/showcase/motion-reel-1-poster.jpg", "assets/showcase/motion-reel-2-poster.jpg", "assets/showcase/nail-studio.jpg", "assets/showcase/nebula-music.jpg", "assets/showcase/nft-card.jpg", "assets/showcase/shop-concept.jpg", "assets/showcase/smart-home.jpg", "assets/showcase/social-profile.jpg", "assets/showcase/techwear-app.jpg", "assets/img/about-1.jpg", "assets/img/about-2.jpg", "assets/img/about-3.jpg", "assets/projects/couture.jpg", "assets/projects/peace.jpg", "assets/projects/picme.jpg", "assets/projects/templix.jpg", "assets/me.jpg"];
/* phones wait for the hero frames only; everything else loads lazily as it scrolls into view */
const MOBILE_MODE=root.classList.contains('mob');
const WAIT=MOBILE_MODE?IMGS.filter(s=>s.indexOf('frames/hero/')>-1):IMGS;
const pill=pl.querySelector('.pl-pill');
const t0=performance.now();
let loaded=0,fontsOk=false,pageOk=false,forced=false;
WAIT.forEach(src=>{const i=new Image();const d=()=>{loaded++};i.onload=d;i.onerror=d;i.src=src;(i.decode?i.decode().catch(()=>{}):Promise.resolve())});
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{fontsOk=true});
if(document.readyState==='complete')pageOk=true;else addEventListener('load',()=>{pageOk=true});
setTimeout(()=>{forced=true},FAILSAFE);
const ready=()=>forced||(fontsOk&&pageOk&&loaded>=WAIT.length);
const real=()=>ready()?1:Math.min(.99,.9*loaded/WAIT.length+(fontsOk?.04:0)+(pageOk?.05:0));
const floorT=()=>Math.min(1,(performance.now()-t0)/MIN_MS);
const target=()=>{const p=Math.min(real(),floorT());return ready()&&floorT()>=1?100:Math.min(99,Math.floor(p*100))};

/* ---- the number motion, read off the reference frame by frame ----
   old number winds up (dips a hair), shoots up and out tilting left; a short empty beat;
   the new number rises from below, overshoots, leans, and settles. */
/* The main number stays in the middle, solid. Each tick, a faint copy of the previous number slides up and away,
   while the main one gives a small drop-in click. */
const GHOST=[{transform:'translateY(-8%) rotate(-1deg)',opacity:.26,offset:0,easing:'cubic-bezier(.1,.6,.3,1)'},
             {transform:'translateY(-75%) rotate(-5deg)',opacity:.1,offset:.35,easing:'linear'},
             {transform:'translateY(-150%) rotate(-8deg)',opacity:0,offset:1}];
const CLICK=[{transform:'translateY(9%) rotate(1deg)',offset:0,easing:'cubic-bezier(.2,.8,.3,1)'},
             {transform:'translateY(0) rotate(0deg)',offset:1}];
let shown=0;
const main=pill.querySelector('.pl-n.live');
function tick(to){
  if(!RM){
    const g=document.createElement('span');g.className='pl-n ghost';g.textContent=main.textContent;pill.insertBefore(g,main);
    const gs=pill.querySelectorAll('.ghost');if(gs.length>4)gs[0].remove();const k=()=>g.remove();g.animate(GHOST,{duration:170,fill:'forwards'}).finished.then(k,k);
    main.getAnimations().forEach(a=>a.cancel());
    main.textContent=to;
    main.animate(CLICK,{duration:100});
  }else main.textContent=to;
  shown=to;
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function run(){
  while(shown<100){
    const t=target();
    if(t>shown){tick(shown+1);await wait(t-shown>10?16:STEP_MS)}else await wait(40);
  }
  await wait(RM?0:160+HOLD);
  reveal();
}

/* ---- the opening: pill folds away, the sheet lifts on a curved edge, hero settles in ---- */
function reveal(){
  const E='cubic-bezier(.76,0,.18,1)',S='cubic-bezier(.16,1,.3,1)';
  const hbg=document.getElementById('hbg');
  const parts=[['.navrow',{translate:'0 -36px'},0],['.mnav',{translate:'0 40px'},0],['.hmark',{translate:'0 -18px'},120],['.hl',{translate:'0 46px'},220],['.scene',{translate:'0 90px',scale:'.92'},260],['.hacc',{translate:'0 40px'},420]];
  const done=()=>{pl.remove();root.classList.remove('pl-on','pl-lock');dispatchEvent(new Event('pl:done'))};
  if(RM){root.classList.remove('pl-on');pl.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).finished.then(done);return}
  setTimeout(()=>root.classList.remove('pl-on'),520);   /* releases the paused headline letters just as the sheet clears */
  pill.animate([{transform:'scale(1)',opacity:1},{transform:'scale(.2)',opacity:0}],{duration:420,easing:E,fill:'forwards'});
  const sheet=pl.animate([{transform:'translateY(0)'},{transform:'translateY(-112%)'}],{duration:1150,delay:260,easing:E,fill:'forwards'});
  if(hbg)hbg.animate([{scale:'1.22',filter:'blur(14px)'},{scale:'1',filter:'blur(0px)'}],{duration:1700,delay:260,easing:S,fill:'backwards'});
  parts.forEach(([sel,from,dl])=>document.querySelectorAll(sel).forEach(el=>{
    el.animate([{opacity:0,filter:'blur(10px)',...from},{opacity:1,filter:'blur(0px)',translate:'0 0',scale:'1'}],{duration:1100,delay:520+dl,easing:S,fill:'backwards'});
  }));
  sheet.finished.then(done);
}
run();
})();
