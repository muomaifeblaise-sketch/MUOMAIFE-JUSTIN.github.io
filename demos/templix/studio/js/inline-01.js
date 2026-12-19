/* mascot/plixie.js (inlined) */
/* =====================================================================
   PLIXIE  -  the Templix mascot. Redrawn vector + animation rig.
   SINGLE SOURCE OF TRUTH. Read mascot/PLIXIE.md first for the rules.
   No images. Everything below is drawn from paths and driven by params.
   API:  Plixie.mount(el,{mood,anim,moments})   rig.setMood(name) rig.express(name,ms) rig.play(anim) rig.lookAt(x,y)
         Plixie.svg(pose|mood)  Plixie.uri(mood,{animate})  Plixie.icon(mood)
         Plixie.pick(context)   Plixie.frames(anim|{from,to},{fps})  Plixie.sample(anim,t)
         Plixie.MOODS  Plixie.ANIMS  Plixie.CTX
   ===================================================================== */
(function(root){
'use strict';
/* ---------- 1. GEOMETRY (canonical 1000 x 782 box, ground y=762) ---------- */
var C={
  W:1000,H:782,pivot:[500,762],
  body:"M493 20.3C393.9 27.6 300.2 78 238.9 156.6C200.5 206 178 265.4 137.6 313.6C117.9 337.1 94.6 357.5 74.6 380.8C32.9 429.4 5.1 498.6 27.5 562.1C49 623 101.8 663.9 157.5 692.3C266.7 748 384.7 764.1 505.8 760.8C675.9 756.2 924.8 673 972.8 488.1C1021.8 298.9 809.2 129.7 659.1 59.7C608.7 36.2 549.4 16.2 493 20.3Z",
  lobe:"M55.5 611.1C102 608.7 147.6 580.4 184.1 552.4C279.8 479.1 342.4 370.5 358.2 250.8C364.9 199.7 356.2 86.1 379.7 49.3C354.7 58.1 331 72.8 309.5 88.5C221.5 152.9 206.8 226.6 144.6 305.1C106.5 353.1 54.2 389.9 32.3 449.5C12.4 503.8 16.2 566.5 55.5 611.1Z",
  band:"M376.3 633.6C402.5 651 423.7 648.3 445.3 661.3C424.2 685.2 469.5 640.2 443.2 666.7C432 677.9 376.2 693 358.9 697.9C303.9 713.6 242.9 725.1 187.4 704.7C137.6 686.4 101.2 651.7 62.3 620.9C111.9 678.9 189.1 712.8 261.1 733.4C424.6 780.3 608.6 770.4 764.7 701.2C864.9 656.8 967 572.4 977.8 456.1C961.4 464.4 929.7 486.8 910.2 486C879.4 484.6 933.6 486.4 904.6 483.4C912 464.4 893.8 498 904.3 478C917 453.8 925.5 452.6 930.4 421.8C902.1 424.5 869 438.2 840 446.2C795 458.8 750.6 470.9 707 488.2C653.3 509.5 603.2 538.2 550.9 562.5C511.2 580.9 470.2 597 429.6 613C411.8 620 393 625.3 376.3 633.6Z",
  plate:"M704.1 191.9C594.7 200.4 485.7 257.2 402.2 326.1C364.5 357.2 330.2 390.2 311.9 436.5C278.9 520.1 323.2 626.7 412.9 650.9C448.5 660.5 484.2 650.4 517.2 636.9C601.9 602.1 679.4 552.1 767.6 525.4C810.8 512.4 881.4 505.6 910.9 470C938.9 436.2 936.4 388.2 925.2 348.6C898 252.1 804 184 704.1 191.9Z",
  faceO:[638.7,380.0],faceAng:-16.38,      /* face frame: origin + tilt (deg) */
  col:{base:["#894afd","#7938fd"],lobe:["#4415c3","#5921de"],band:["#3b12ba","#6422ee"],
       plate:"#fcf6f6",ink:"#17043c",tongue:"#8545fe",
       brand:{purple:"#9464F5",orange:"#FF704D",lime:"#D7F36A",ink:"#1A0A2E",cream:"#FAF8F3"}},
  eye:{x:148.8,sw:[34,32],ox:24,oy:31,oc:6,yl:26},  /* face-frame units; arcs traced from the artwork */
  eyeL:[[66.2, 26.7, 39.3, -38.5, -34.6, -31.6, -65.9, 26.0]],
  eyeR:[[-63.5, 27.4, -34.6, -28.0, 29.4, -38.1, 58.1, 24.0]],
  mouth:{y0:38.9,cm:2,hw:54,sw:16},
  mSegs:[[-17.2, 105.0, -29.5, 96.8, -29.5, 97.8, -32.6, 83.1], [-32.6, 83.1, -30.4, 81.4, -29.8, 78.8, -26.9, 77.4], [-26.9, 77.4, -17.7, 72.8, -2.7, 73.0, 6.9, 76.4], [6.9, 76.4, 22.5, 81.9, 29.1, 91.3, 18.2, 104.9], [18.2, 104.9, 26.6, 100.4, 33.1, 96.0, 38.9, 88.1], [38.9, 88.1, 46.4, 78.1, 58.1, 53.5, 45.3, 43.2], [45.3, 43.2, 34.8, 34.7, 15.8, 42.1, 3.6, 42.5], [3.6, 42.5, -8.0, 42.9, -28.8, 37.7, -38.7, 43.2], [-38.7, 43.2, -54.5, 52.0, -43.9, 79.6, -36.1, 90.1], [-36.1, 90.1, -31.1, 96.9, -24.3, 101.1, -17.2, 105.0]],
  tSegs:[[-31.3, 83.0, -30.8, 85.6, -31.9, 87.9, -30.6, 90.8], [-30.6, 90.8, -23.2, 108.2, 12.8, 118.0, 22.2, 97.4], [22.2, 97.4, 25.9, 89.2, 17.6, 83.2, 11.5, 79.7], [11.5, 79.7, 1.5, 73.9, -14.6, 73.8, -25.3, 78.0], [-25.3, 78.0, -28.3, 79.1, -29.0, 81.5, -31.3, 83.0]]
};

/* ---------- 2. POSE PARAMETERS (every number a pose can hold) ---------- */
var D={bx:0,by:0,sx:1,sy:1,rot:0,op:1,lx:0,ly:0,
  kL:1,kR:1,                       /* arc curvature: 1 = happy cap, 0 flat, <0 sleepy cup */
  aL:1,aR:1,dL:0,dR:0,cL:0,cR:0,hL:0,hR:0,sL:0,sR:0,lL:0,lR:0,wL:0,wR:0,tL:0,tR:0, /* EYE TYPE weights per side: arc dot chevron heart spiral line dome teary */
  oL:1,oR:1,es:1,gl:0,             /* dot openness (blink), eye scale, sunglasses */
  mw:1,mh:1,ms:0,tg:1,mr:0,mD:1,mV:0,mT:0,mK:0, /* mouth: width height smile tongue rotate | open-D, wavy, tongue-out, kiss */
  boL:0,boR:0,baL:0,baR:0,byL:0,byR:0,          /* brows: opacity angle yoffset */
  pSweat:0,pTear:0,pBlush:0,pHeart:0,pQ:0,pEx:0,pAnger:0,pZ:0,pSpark:0,pSpeed:0, /* props */
  fr:0,ld:0,sk:0,fx:0,fy:0};  /* ld = eyelid closure (transitions), sk = body shear, fx/fy = soft face lag */
var TYPES=['d','c','h','s','l','w','t'];
function P(o){var r={},k;for(k in D)r[k]=D[k];for(k in o)r[k]=o[k];
  ['L','R'].forEach(function(S){if(o['a'+S]===undefined&&TYPES.some(function(t){return o[t+S]}))r['a'+S]=0});return r}
/* ---------- 3. MOODS: every expression on the approved sheets (+ board 4 + derived) ---------- */
var SM={mw:.5,mh:.2,ms:.7,tg:0}, FLAT={mw:.5,mh:.04,ms:0,tg:0}, FROWN={mw:.5,mh:.1,ms:-.8,tg:0}, OMO={mw:.4,mh:.8,ms:0,tg:0}, WAIL={mw:.95,mh:1.15,ms:-.8,tg:.7};
function X(){var o={};for(var i=0;i<arguments.length;i++)for(var k in arguments[i])o[k]=arguments[i][k];return P(o)}
var MOODS={
  happy :P({}),                                                    /* board */
  open  :P({dL:1,dR:1}),                                           /* live default: open eyes + blink */
  wink  :X({cR:1,mw:.8,mh:.55,rot:-3}),                            /* board */
  wow   :X({dL:1,dR:1,es:1.14,ly:-6},OMO,{mw:.44,mh:.95}),         /* board: surprised */
  sleepy:X({kL:-.55,kR:-.55,rot:2,sy:.985},SM,{mw:.5,mh:.12}),     /* board: serene */
  content:X(SM),
  cool  :X({aL:0,aR:0,gl:1,mr:-6},SM,{mw:.55,mh:.12,ms:.6}),
  drowsy:X({wL:1,kR:-.5,rot:2,sy:.99},SM,{mw:.35,mh:.1,ms:.5}),
  weepy :X({lL:1,lR:1,pTear:1},FLAT,{mw:.55,ms:.15}),
  annoyed:X({dL:1,dR:1,es:.8,boL:1,boR:1,baL:14,baR:-14,byL:-32,byR:-32,rot:-2},FROWN,{mw:.45}),
  shocked:X({dL:1,dR:1,es:1.12,pEx:1,ly:-6},OMO,{mw:.38,mh:.75}),
  asleep:X({kL:-.55,kR:-.55,pZ:1,rot:4,sy:.985},OMO,{mw:.4,mh:.7}),
  shy   :X({pBlush:1,rot:-2},SM),
  love  :X({hL:1,hR:1,mw:.55,mh:.4,ms:.3,tg:.6}),
  confused:X({dL:1,dR:1,es:.8,oR:.7,boR:1,byR:-54,baR:-6,pQ:1,rot:4,lx:6},{mw:.3,mh:.3,ms:0,tg:0}),
  unamused:X({dL:1,dR:1,es:.55,lL:1,lR:1,ly:5},FLAT,{ms:-.05}),
  deadpan:X({lL:1,lR:1},FLAT),
  angry :X({dL:1,dR:1,es:.8,boL:1,boR:1,baL:24,baR:-24,byL:-30,byR:-30,pAnger:1,rot:-3},FROWN,{mw:.55}),
  nervous:X({pSweat:1,rot:1},{mw:.7,mh:.5,ms:0,tg:.3}),
  laughing:X({cL:1,cR:1,pEx:1},{mw:1.1,mh:1.2,tg:1}),
  laugh :X({kL:1.15,kR:1.15,sy:.99},{mw:1.18,mh:1.35}),
  dizzy :X({sL:1,sR:1},{mw:.45,mh:.3,ms:.3,tg:0}),
  silly :X({cL:1,cR:1,mT:1},{mw:.7,mh:.2,ms:.7,tg:0}),
  sad   :X({wL:1,kR:-.4,rot:3,by:4},FROWN,{mw:.45}),
  pleading:X({tL:1,tR:1,mD:0,mV:1,pTear:.4}),
  startled:X({dL:1,dR:1,es:1.1,pSpeed:1,ly:-8},OMO),
  smug  :X({wL:1,wR:1,es:.9,boL:1,boR:1,baL:8,baR:-2,byL:-34,byR:-40,mr:-10,rot:-2},{mw:.6,mh:.15,ms:.8,tg:0}),
  kiss  :X({dL:1,cR:1,es:.8,mD:0,mK:1,pHeart:1,rot:-2}),
  worried:X({dL:1,dR:1,es:.8,boL:1,boR:1,baL:-12,baR:12,byL:-36,byR:-36,mD:0,mV:1,pSweat:.7}),
  sobbing:X({cL:1,cR:1,pTear:1},WAIL),
  proud :X({dL:1,dR:1,es:.85,boL:1,baL:8,byL:-36,mr:-8,pSpark:1,rot:-3},{mw:.6,mh:.15,ms:.8,tg:0}),
  furious:X({dL:1,dR:1,es:.8,boL:1,boR:1,baL:28,baR:-28,byL:-30,byR:-30,pAnger:1,rot:-4},{mw:.8,mh:1,ms:-.6,tg:.5}),
  crying:X({cL:1,cR:1,mD:0,mV:1,pTear:1}),
  flirty:X({dL:1,cR:1,es:.85,pHeart:1,rot:-3},{mw:.7,mh:.4,ms:.3,tg:.4}),
  think :X({dL:1,dR:1,es:.92,lx:22,ly:-17,rot:-6},{mw:.5,mh:.08,ms:-.15,tg:0}),
  oops  :X({dL:1,dR:1,es:.84,oL:.8,oR:.8,lx:-14,ly:9,rot:3},{mw:.66,mh:.22,ms:-.7,tg:0}),
  look  :X({dL:1,dR:1},{mw:.55,mh:.12,ms:.25,tg:0}),
  peek  :X({by:300,dL:1,dR:1,ly:-14},{mw:.5,mh:.1,ms:.3,tg:0}),
  hide  :X({by:820,sy:.7,sx:.8,op:0},{mw:.5,mh:.1,tg:0})
};
MOODS.idle=MOODS.open; MOODS.cheer=MOODS.laugh; MOODS.surprised=MOODS.wow; MOODS.serene=MOODS.sleepy; MOODS.grin=MOODS.happy;
/* ---------- 4. EASING ---------- */
var E={lin:function(t){return t},
 out:function(t){return 1-Math.pow(1-t,3)},in:function(t){return t*t*t},
 io:function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},
 back:function(t){var c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},
 elastic:function(t){return t==0||t==1?t:Math.pow(2,-9*t)*Math.sin((t*10-.75)*(2*Math.PI/3))+1}};
/* ---------- 5. ANIMATIONS = keyframes ({t:ms, e:easing-into-this-key, ...pose}) ---------- */
function K(t,e,o){o=o||{};o.t=t;o.e=e||'io';return o}
var ANIMS={
 bounce:{ms:1500,loop:true,base:'open',phys:[{t:0,hop:[230,0,170]}],keys:[K(0),K(1500,'io',{})]},
 calmBounce:{ms:1500,loop:true,base:'open',phys:[{t:0,hop:[150,0,170]}],keys:[K(0),K(1500,'io',{})]},
 hop:{ms:900,loop:true,base:'open',phys:[{t:0,hop:[80,0,110]}],keys:[K(0),K(900,'io',{})]},
 breathe:{ms:3600,loop:true,base:'open',keys:[K(0),K(1800,'io',{sy:1.026,sx:.988,by:-3}),K(3600,'io',{})]},
 laugh:{ms:900,loop:true,base:'laughing',keys:[K(0),K(110,'io',{by:-14,rot:-3,sy:1.02}),K(220,'io',{by:2,rot:3,sy:.97}),K(330,'io',{by:-14,rot:-3,sy:1.02}),K(440,'io',{by:2,rot:3,sy:.97}),K(550,'io',{by:-10,rot:-2}),K(900,'out',{})]},
 cheer:{ms:1900,loop:true,base:'laugh',phys:[{t:0,hop:[210,0,150]},{t:850,hop:[170,0,120]}],keys:[K(0),K(1900,'io',{})]},
 lookAround:{ms:4200,loop:true,base:'look',keys:[K(0),K(500,'io',{lx:-30,ly:-6,rot:-2}),K(1500,'io',{lx:-30,ly:-6,rot:-2}),K(2000,'io',{lx:34,ly:-14,rot:3}),K(3100,'io',{lx:34,ly:-14,rot:3}),K(3600,'io',{lx:0,ly:12,rot:0}),K(4200,'io',{})]},
 nod:{ms:900,loop:false,base:'open',keys:[K(0),K(180,'io',{ly:16,sy:.95,by:4}),K(380,'out',{ly:-4,sy:1.02}),K(560,'io',{ly:14,sy:.96,by:3}),K(900,'elastic',{})]},
 no:{ms:700,loop:false,base:'oops',keys:[K(0),K(100,'io',{lx:-34,rot:-5}),K(220,'io',{lx:34,rot:5}),K(340,'io',{lx:-28,rot:-4}),K(460,'io',{lx:26,rot:4}),K(700,'elastic',{lx:-14,rot:3})]},
 wowPop:{ms:900,loop:false,base:'wow',phys:[{t:60,hop:[70,0,80]}],keys:[K(0,'io',{aL:1,aR:1,dL:0,dR:0,mw:1,mh:1,tg:1,es:1,pEx:0}),K(150,'io',{}),K(330,'out',{aL:0,aR:0,dL:1,dR:1,pEx:1}),K(900,'elastic',{})]},
 wink:{ms:1800,loop:true,base:'open',keys:[K(0),K(500,'io',{}),K(620,'out',{aL:1,dL:0,cR:1,dR:0,aR:0,mw:.8,mh:.55,rot:-3}),K(1300,'io',{aL:1,dL:0,cR:1,dR:0,aR:0,mw:.8,mh:.55,rot:-3}),K(1500,'io',{}),K(1800,'io',{})]},
 think:{ms:2800,loop:true,base:'think',keys:[K(0),K(1400,'io',{lx:30,ly:-22,sy:1.02,rot:-8}),K(2800,'io',{})]},
 sleepy:{ms:4600,loop:true,base:'sleepy',keys:[K(0),K(2300,'io',{sy:1.03,sx:.985,by:-3,rot:1}),K(4600,'io',{})]},
 oops:{ms:900,loop:false,base:'oops',keys:[K(0),K(90,'io',{lx:-26,rot:-5,sx:1.04,sy:.96}),K(200,'io',{lx:18,rot:5}),K(320,'io',{lx:-20,rot:-4}),K(900,'elastic',{})]},
 shake:{ms:520,loop:false,base:'dizzy',keys:[K(0),K(80,'io',{rot:-7,bx:-14}),K(170,'io',{rot:7,bx:14}),K(260,'io',{rot:-5,bx:-10}),K(350,'io',{rot:4,bx:8}),K(520,'elastic',{})]},
 peek:{ms:2600,loop:false,base:'peek',keys:[K(0,'io',{by:820,op:1}),K(500,'back',{by:300}),K(1100,'io',{by:300,lx:-30,ly:-12}),K(1700,'io',{by:300,lx:30,ly:-12}),K(2600,'io',{by:300,lx:0,ly:-14})]},
 enter:{ms:900,loop:false,base:'open',keys:[K(0,'io',{sx:.15,sy:.15,by:120,op:0}),K(60,'out',{op:1}),K(500,'back',{sx:1,sy:1,by:0}),K(900,'elastic',{})]},
 hideAway:{ms:420,loop:false,base:'open',keys:[K(0),K(120,'io',{sy:1.1,sx:.94,by:-20}),K(420,'in',{by:820,sy:.7,sx:.8,op:0})]},
 loaderHop:{ms:760,loop:true,base:'open',phys:[{t:0,hop:[120,0,100]}],keys:[K(0),K(760,'io',{})]}
};
/* ---------- 7. DRAWING ---------- */
var uid=0;
function f1(v){return +v.toFixed(2)}
function O(w){return Math.max(0,Math.min(1,2*w-1))}
function segPath(segs,fn,closed){var d='',i,s,j,q;for(i=0;i<segs.length;i++){s=segs[i];q=[];for(j=0;j<8;j+=2)q.push(fn(s[j],s[j+1]));
  d+=(i?'':'M'+q[0][0]+' '+q[0][1])+'C'+q[1][0]+' '+q[1][1]+' '+q[2][0]+' '+q[2][1]+' '+q[3][0]+' '+q[3][1]}return d+(closed?'Z':'')}
function eyeD(S,k,es){var yl=C.eye.yl;return segPath(C['eye'+S],function(x,y){return [f1(x*es),f1(yl*es+(y-yl)*k*es)]},false)}
function mouthFn(mw,mh,s){var y0=C.mouth.y0,hw=C.mouth.hw*mw;return function(x,y){var dx=(x-C.mouth.cm)*mw,r=Math.min(1,Math.abs(dx)/hw);
  return [f1(C.mouth.cm+dx),f1(y0+(y-y0)*mh+s*26*(1-r*r))]}}
var HEART='M0 24C-36 -2 -32 -28 -15 -28C-6 -28 0 -21 0 -15C0 -21 6 -28 15 -28C32 -28 36 -2 0 24Z';
var SPIRAL=(function(){var d='',i,th,r;for(i=0;i<=44;i++){th=i/44*4*Math.PI;r=2+th*2.1;d+=(i?'L':'M')+f1(Math.cos(th)*r)+' '+f1(Math.sin(th)*r)}return d})();
var COL={orange:'#FF704D',lime:'#D7F36A',water:'#A9BDFF',tear:'#B7C0E8'};
function compute(p){
  var px=Math.max(-50,Math.min(50,p.lx*1.6))+p.fx,py=Math.max(-34,Math.min(34,p.ly*1.4))+p.fy,ld=p.ld||0,lz=Math.max(.14,1-.86*ld),pk=function(w){return f1(.5+.5*O(w))},pv=C.pivot,v={},t=(p.t||0)/1000,e=C.eye;
  v.root={opacity:p.op};
  v.body={transform:'translate('+f1(p.bx)+' '+f1(p.by)+') translate('+pv[0]+' '+pv[1]+') rotate('+f1(p.rot)+') skewX('+f1(p.sk)+') scale('+f1(p.sx*1e3)/1e3+' '+f1(p.sy*1e3)/1e3+') translate('+(-pv[0])+' '+(-pv[1])+')'};
  v.plate={transform:'translate('+f1(px*.32)+' '+f1(py*.32)+')'};
  v.face={transform:'translate('+f1(C.faceO[0]+px)+' '+f1(C.faceO[1]+py)+') rotate('+C.faceAng+')'};
  ['L','R'].forEach(function(S){var k=p['k'+S],d=p['d'+S],wa=Math.min(p['a'+S],1-d),open=Math.max(.06,p['o'+S]*(1-.94*ld));
    var kk=k*(1-.55*ld);v['arc'+S]={d:eyeD(S,kk,p.es),opacity:O(wa)*Math.min(1,.25+Math.abs(k)*1.2)};
    v['dot'+S]={opacity:O(d),rx:f1(e.ox*p.es*(1+(1-open)*.25)),ry:f1(e.oy*p.es*open)};
    v['chv'+S]={opacity:O(p['c'+S]),transform:'scale('+p.es+' '+f1(p.es*lz)+')'};
    v['hrt'+S]={opacity:O(p['h'+S]),transform:'translate(0 8) scale('+f1(p.es*1.35*(1+.06*Math.sin(t*6)))+' '+f1(p.es*1.35*(1+.06*Math.sin(t*6))*lz)+')'};
    v['spi'+S]={opacity:O(p['s'+S]),transform:'rotate('+f1((S=='L'?1:-1)*t*260)+') scale('+f1(p.es*1.45)+' '+f1(p.es*1.45*lz)+')'};
    v['lin'+S]={opacity:O(p['l'+S]),transform:'scale('+p.es+' '+f1(p.es*lz)+')'};
    v['dom'+S]={opacity:O(p['w'+S]),transform:'scale('+p.es+' '+f1(p.es*lz)+')'};
    v['tey'+S]={opacity:O(p['t'+S]),transform:'scale('+p.es+' '+f1(p.es*lz)+')'};
    var bo=p['bo'+S],ba=p['ba'+S],by=p['by'+S];
    v['brow'+S]={opacity:O(bo),transform:'translate(0 '+f1(-42+by*.9)+') rotate('+f1(ba)+')'}});
  v.glass={opacity:O(p.gl)};
  var mw=p.mw,mh=p.mh,fn=mouthFn(mw,mh,p.ms);
  v.mouth={d:segPath(C.mSegs,fn,true),'stroke-width':f1(Math.max(0,1-mh)*C.mouth.sw)};
  v.tongue={d:segPath(C.tSegs,fn,true),opacity:(mh>.3&&p.tg>0)?Math.min(1,p.tg):0};
  v.mDg={opacity:O(p.mD)};
  v.mouthG={transform:'rotate('+f1(p.mr)+' '+C.mouth.cm+' 70)'};
  v.wav={opacity:O(p.mV)};v.kis={opacity:O(p.mK)};
  v.tou={opacity:O(p.mT),transform:'translate(0 '+f1(2*Math.sin(t*5))+')'};
  v.tears={opacity:O(p.pTear)};v.blush={opacity:O(p.pBlush)};
  v.sweat={opacity:O(p.pSweat),transform:'translate(236 '+f1(-14+((t*18)%14))+')'};
  var b=Math.sin(t*4);
  v.pHeart={opacity:O(p.pHeart),transform:'translate(858 '+f1(104-6*b)+') scale('+f1((1.5+.1*b)*pk(p.pHeart))+')'};
  v.pQ={opacity:O(p.pQ),transform:'translate(850 '+f1(100+4*b)+') rotate(12) scale('+f1(1.4*pk(p.pQ))+')'};
  v.pEx={opacity:O(p.pEx),transform:'translate(852 112) scale('+f1((1.4+.12*Math.max(0,Math.sin(t*9)))*pk(p.pEx))+')'};
  v.pAnger={opacity:O(p.pAnger),transform:'translate(852 110) scale('+f1((1.45+.16*Math.max(0,Math.sin(t*7)))*pk(p.pAnger))+')'};
  v.pZ={opacity:O(p.pZ),transform:'translate(848 '+f1(104-8*((t*.5)%1))+') scale('+f1(1.4*pk(p.pZ))+')'};
  v.pSpark={opacity:O(p.pSpark),transform:'translate(858 104) rotate('+f1(Math.sin(t*3)*14)+') scale('+f1((1.6+.2*Math.sin(t*5))*pk(p.pSpark))+')'};
  v.pSpeed={opacity:O(p.pSpeed),transform:'translate(868 100) scale('+f1(1.4*pk(p.pSpeed))+')'};
  var h=Math.max(0,-p.by),sc=Math.max(.45,1-h/520);
  v.shadow={rx:f1(215*sc*(1+(p.sx-1))),opacity:f1(.22*sc*p.op*(1+(p.sx-1)*.6)),cx:f1(C.pivot[0]-30+p.bx),cy:C.pivot[1]+22};
  var pf=p.puffs||[],q,j;for(j=0;j<12;j++){q=pf[j>>2];if(!q){v['d'+j]={opacity:0};continue}var dir=((j>>1)&1)?1:-1,part=j&1,a=q.a,ea=1-Math.pow(1-a,3),r0=(18+36*ea)*(.7+.45*q.s);v['d'+j]={cx:f1(500+q.x+dir*(380+(part?70:0)+190*ea*q.s)),cy:f1(748-(part?26:6)*(.4+ea)),r:f1(part?r0*.62:r0),opacity:f1(.85*Math.pow(1-a,1.5))}}
  return v}
function A(o){var s='',k;for(k in o)s+=' '+k+'="'+o[k]+'"';return s}
function skeleton(id,v){
  var e=C.eye,ink=C.col.ink,s='plx-s'+id;
  function N(n,tag,st,inner){return '<'+tag+' data-pn="'+n+'"'+A(st||{})+A(v[n]||{})+(inner==null?'/>':'>'+inner+'</'+tag+'>')}
  function eye(S,sx){var sw=e.sw[sx<0?0:1],chev=sx<0?'M-20 -22L20 6L-20 34':'M20 -22L-20 6L20 34';
    return '<g transform="translate('+sx*e.x+' 0)">'
    +N('arc'+S,'path',{fill:'none',stroke:ink,'stroke-width':sw,'stroke-linecap':'round'})
    +N('dot'+S,'ellipse',{cx:0,cy:e.oc,fill:ink})
    +N('chv'+S,'path',{d:chev,fill:'none',stroke:ink,'stroke-width':23,'stroke-linecap':'round','stroke-linejoin':'round'})
    +N('hrt'+S,'path',{d:HEART,fill:COL.orange})
    +N('spi'+S,'path',{d:SPIRAL,fill:'none',stroke:ink,'stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'})
    +N('lin'+S,'path',{d:'M-32 8L32 8',fill:'none',stroke:ink,'stroke-width':20,'stroke-linecap':'round'})
    +N('dom'+S,'path',{d:'M-28 2L28 2A28 28 0 0 1 -28 2Z',fill:ink,stroke:ink,'stroke-width':8,'stroke-linejoin':'round'})
    +N('tey'+S,'g',{},'<ellipse cx="0" cy="6" rx="29" ry="35" fill="'+ink+'"/><circle cx="-8" cy="-7" r="9" fill="#fcf6f6"/><circle cx="9" cy="17" r="4.5" fill="#fcf6f6"/>')
    +N('brow'+S,'path',{d:'M-30 0L30 0',fill:'none',stroke:ink,'stroke-width':18,'stroke-linecap':'round'})+'</g>'}
  var star='M0 -30C3 -9 9 -3 30 0C9 3 3 9 0 30C-3 9 -9 3 -30 0C-9 -3 -3 -9 0 -30Z';
  return '<defs><linearGradient id="'+id+'b" gradientUnits="userSpaceOnUse" x1="496" y1="16" x2="496" y2="770"><stop offset="0" stop-color="'+C.col.base[0]+'"/><stop offset="1" stop-color="'+C.col.base[1]+'"/></linearGradient>'
  +'<linearGradient id="'+id+'l" gradientUnits="userSpaceOnUse" x1="19" y1="270" x2="384" y2="270"><stop offset="0" stop-color="'+C.col.lobe[0]+'"/><stop offset="1" stop-color="'+C.col.lobe[1]+'"/></linearGradient>'
  +'<linearGradient id="'+id+'d" gradientUnits="userSpaceOnUse" x1="120" y1="676" x2="831" y2="574"><stop offset="0" stop-color="'+C.col.band[0]+'"/><stop offset="1" stop-color="'+C.col.band[1]+'"/></linearGradient>'
  +'<clipPath id="'+s+'"><path d="'+C.body+'"/></clipPath></defs>'
  +'<g data-pn="root"'+A(v.root)+'>'+N('shadow','ellipse',{ry:22,fill:'#1a0a2e'})+[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return N('d'+i,'circle',{fill:'#e4d8ff'})}).join('')
  +'<g data-pn="bw"><g data-pn="body"'+A(v.body)+'><path d="'+C.body+'" fill="url(#'+id+'b)"/><g clip-path="url(#'+s+')"><path d="'+C.lobe+'" fill="url(#'+id+'l)"/><path d="'+C.band+'" fill="url(#'+id+'d)"/></g>'
  +'<g data-pn="plate"'+A(v.plate)+'><path d="'+C.plate+'" fill="'+C.col.plate+'"/>'
  +'<g data-pn="fw"><g data-pn="face"'+A(v.face)+'>'+eye('L',-1)+eye('R',1)
  +N('glass','g',{},'<rect x="-214" y="-42" width="130" height="84" rx="30" fill="'+ink+'"/><rect x="84" y="-42" width="130" height="84" rx="30" fill="'+ink+'"/><rect x="-92" y="-14" width="184" height="12" rx="6" fill="'+ink+'"/><path d="M-190 -14L-150 -14" stroke="#fcf6f6" stroke-width="5" stroke-linecap="round" opacity=".55"/><path d="M110 -14L150 -14" stroke="#fcf6f6" stroke-width="5" stroke-linecap="round" opacity=".55"/>')
  +N('mouthG','g',{},
     N('mDg','g',{},N('mouth','path',{fill:ink,stroke:ink,'stroke-linejoin':'round','stroke-linecap':'round'})+N('tongue','path',{fill:C.col.tongue,stroke:C.col.tongue,'stroke-width':2}))
    +N('wav','path',{d:'M-34 70q9 -16 17 0t17 0t17 0t17 0',fill:'none',stroke:ink,'stroke-width':11,'stroke-linecap':'round','stroke-linejoin':'round'})
    +N('kis','path',{d:'M-2 46C20 46 20 64 4 64C22 64 22 84 -2 84',fill:'none',stroke:ink,'stroke-width':10,'stroke-linecap':'round','stroke-linejoin':'round'})
    +N('tou','path',{d:'M-14 84C-14 112 14 112 14 84Z',fill:COL.orange,stroke:COL.orange,'stroke-width':4,'stroke-linejoin':'round'}))
  +N('tears','g',{},'<rect x="-158" y="44" width="20" height="66" rx="10" fill="'+COL.tear+'" opacity=".9"/><rect x="138" y="44" width="20" height="66" rx="10" fill="'+COL.tear+'" opacity=".9"/>')
  +N('blush','g',{},'<path d="M-238 50l-9 15M-224 46l-9 15M-210 42l-9 15M214 42l-9 15M228 46l-9 15M242 50l-9 15" stroke="'+COL.orange+'" stroke-width="6" stroke-linecap="round" fill="none"/>')
  +N('sweat','path',{d:'M0 -24C13 -3 17 8 0 15C-17 8 -13 -3 0 -24Z',fill:COL.water})
  +'</g></g></g>'
  +N('pHeart','path',{d:HEART,fill:COL.orange})
  +N('pQ','path',{d:'M-14 -16C-14 -42 22 -42 22 -18C22 -4 4 -2 4 14M4 32L4 33',fill:'none',stroke:COL.lime,'stroke-width':15,'stroke-linecap':'round'})
  +N('pEx','path',{d:'M-8 -46L-28 -72M10 -50L10 -84M28 -42L52 -62',fill:'none',stroke:COL.orange,'stroke-width':13,'stroke-linecap':'round'})
  +N('pAnger','path',{d:'M-22 -10C-10 -10 -10 -22 -10 -26M10 -26C10 -14 10 -10 22 -10M22 10C10 10 10 22 10 26M-10 26C-10 14 -10 10 -22 10',fill:'none',stroke:COL.orange,'stroke-width':9,'stroke-linecap':'round'})
  +N('pZ','path',{d:'M-30 -6L-6 -6L-30 18L-6 18M8 -34L28 -34L8 -14L28 -14',fill:'none',stroke:COL.lime,'stroke-width':10,'stroke-linecap':'round','stroke-linejoin':'round'})
  +N('pSpark','g',{},'<path d="'+star+'" fill="'+COL.lime+'"/><path d="'+star+'" fill="'+COL.lime+'" transform="translate(-34 30) scale(.45)"/>')
  +N('pSpeed','path',{d:'M-22 -6L-30 -34M0 -10L0 -42M22 -6L30 -32',fill:'none',stroke:COL.orange,'stroke-width':12,'stroke-linecap':'round'})
  +'</g></g></g>'}
function apply(svg,v){
  var c=svg._c;if(!c){c=svg._c={};svg.querySelectorAll('[data-pn]').forEach(function(n){c[n.getAttribute('data-pn')]=n})}
  for(var n in v){var node=c[n];if(!node)continue;var o=v[n],l=node._l||(node._l={});for(var a in o){if(l[a]!==o[a]){l[a]=o[a];node.setAttribute(a,o[a])}}}}
function pose(x){return typeof x=='string'?(MOODS[x]||MOODS.happy):P(x||{})}
function VB(o){return o.room=='jump'?'-90 -300 1180 1130':o.room=='tight'?'-50 -40 1100 880':(o.shadow===false?'0 0 1000 782':'0 0 1000 830')}
function svg(x,o){o=o||{};var id='plx'+(++uid),p=pose(x);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+VB(o)+'"'+(o.attrs?' '+o.attrs:'')+'>'+skeleton(id,compute(p))+'</svg>'}
/* ---------- 8. IMAGE-SAFE OUTPUT (<img> contexts): self-animating SVG data URI, generated from the same drawing ---------- */
function uri(x,o){o=o||{};var p=pose(x),id='plxu'+(++uid),v=compute(p),sh=o.shadow===true;
 var k=o.animate===false?'':'<style>@keyframes b{0%,100%{transform:scale(1,1)}50%{transform:scale(.988,1.026)}}@keyframes l{0%,40%,100%{transform:translate(0,0)}55%,70%{transform:translate(18px,-8px)}85%{transform:translate(-16px,4px)}}@keyframes f{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}'
 +'[data-pn=bw]{transform-box:view-box;transform-origin:500px 762px;animation:b 3.6s ease-in-out infinite}[data-pn=fw]{animation:l 6s ease-in-out infinite}@keyframes k{0%,91%,100%{transform:scaleY(1)}94%{transform:scaleY(.07)}97%{transform:scaleY(1)}}[data-pn^=dot]{transform-box:fill-box;transform-origin:50% 50%;animation:k 4.7s ease-in-out infinite;animation-delay:'+(-(Math.random()*4.7)).toFixed(2)+'s}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>';
 var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(o.pad?'-30 -40 1080 '+(sh?'870':'822'):'0 0 1000 '+(sh?'830':'782'))+'">'+k+skeleton(id,v)+'</svg>';
 return 'data:image/svg+xml,'+encodeURIComponent(s)}
function icon(x,o){o=o||{};var id='plxi'+(++uid),v=compute(pose(x||'happy')),
 s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="'+id+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A682FA"/><stop offset="1" stop-color="#7C4DF0"/></linearGradient></defs><rect width="512" height="512" rx="'+(o.round||116)+'" fill="url(#'+id+'g)"/><svg x="44" y="'+(o.y||78)+'" width="424" height="352" viewBox="0 0 1000 830">'+skeleton(id,v).replace(/<ellipse data-pn="shadow"[^>]*\/>/,'')+'</svg></svg>';
 return 'data:image/svg+xml,'+encodeURIComponent(s)}
/* ---------- 9. CONTEXT ENGINE: expression chosen by what is happening, never the same one twice in a row ---------- */
var CTX={
 greet:['happy','wink','content','laughing','flirty'],      welcome:['happy','wink','content','shy','proud'],
 loading:['think','look','content','cool','confused'],       wait:['look','think','drowsy','deadpan','content'],
 success:['laughing','proud','love','cool','laugh','happy'], done:['proud','laughing','wink','cool','love'],
 error:['oops','sad','worried','sobbing','dizzy','nervous'],  fail:['sad','crying','oops','worried','dizzy'],
 warn:['shocked','startled','nervous','worried'],             danger:['angry','furious','worried','shocked'],
 think:['think','confused','look','smug'],                    ai:['think','proud','wink','cool','smug','content'],
 empty:['sleepy','drowsy','asleep','deadpan','unamused'],     idle:['content','look','drowsy','serene','happy'],
 love:['love','shy','flirty','kiss','happy'],                 like:['love','wink','kiss','shy','flirty'],
 tip:['wink','content','proud','smug','happy'],               create:['happy','cool','wink','proud','content'],
 cool:['cool','smug','proud','wink'],                          premium:['cool','proud','smug','sparkle'],
 search:['look','think','confused','content'],                notify:['startled','shocked','happy','wink'],
 settings:['deadpan','content','unamused','think'],           offline:['sad','crying','drowsy','weepy'],
 tired:['drowsy','asleep','sleepy','weepy'],                  play:['silly','wink','laughing','flirty','happy'],
 share:['happy','wink','kiss','proud','love'],                profile:['content','happy','wink','cool','shy'],
 chat:['content','wink','happy','think','laughing'],          default:['happy','content','wink','cool','shy','proud','laughing','silly','love','smug']};
CTX.sparkle=CTX.premium;
var RECENT=[];
function pick(ctx,o){o=o||{};var pool=(CTX[ctx]||CTX.default).filter(function(m){return MOODS[m]}),n=Math.min(5,pool.length-1),i,cand;
  cand=pool.filter(function(m){return RECENT.indexOf(m)<0});if(!cand.length)cand=pool;
  var m=cand[Math.floor(Math.random()*cand.length)];RECENT.push(m);while(RECENT.length>Math.max(3,n))RECENT.shift();return m}
/* ---------- 6. SAMPLER + BLEND ---------- */
function clamp(x,a,b){return x<a?a:x>b?b:x}
function mix(a,b,t){return a+(b-a)*t}
function win(u,a,b,e){return (e||E.io)(clamp((u-a)/(b-a),0,1))}
var EYE_T=['a','d','c','h','s','l','w','t'], MOUTH_T=['mD','mV','mT','mK'];
function tdiff(a,b,S){var d=0,i;for(i=0;i<EYE_T.length;i++)d+=Math.abs(a[EYE_T[i]+S]-b[EYE_T[i]+S]);return Math.min(1,d/2)+Math.abs((a.gl||0)-(b.gl||0))*.6}
function mdiff(a,b){var d=0,i;for(i=0;i<MOUTH_T.length;i++)d+=Math.abs(a[MOUTH_T[i]]-b[MOUTH_T[i]]);return Math.min(1,d/2)}
/* how far apart two faces are (0..~1.6): drives transition duration */
function dist(a,b){var e=Math.max(tdiff(a,b,'L'),tdiff(a,b,'R')),m=.5*mdiff(a,b)+.4*(Math.abs(a.mh-b.mh)+Math.abs(a.mw-b.mw)+.5*Math.abs(a.ms-b.ms)),p=0;
  ['pSweat','pTear','pBlush','pHeart','pQ','pEx','pAnger','pZ','pSpark','pSpeed'].forEach(function(k){p+=Math.abs(a[k]-b[k])});return Math.min(1.6,e+m+.25*Math.min(1,p))}
function durFor(a,b){return Math.round(clamp(320+300*dist(a,b),340,820))}
var MOUTH_EASE=function(t){var c=1.25;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
var EYE_GRP={},MOU_GRP={},BROW_GRP={},PROP_GRP={},BODY_GRP={bx:1,by:1,rot:1,lx:1,ly:1,sx:1,sy:1,sk:1,fx:1,fy:1};
EYE_T.forEach(function(t){EYE_GRP[t+'L']=1;EYE_GRP[t+'R']=1});EYE_GRP.gl=1;
MOUTH_T.forEach(function(t){MOU_GRP[t]=1});
['bo','ba','by'].forEach(function(t){BROW_GRP[t+'L']=1;BROW_GRP[t+'R']=1});
['pSweat','pTear','pBlush','pHeart','pQ','pEx','pAnger','pZ','pSpark','pSpeed'].forEach(function(t){PROP_GRP[t]=1});
/* Mood -> mood. A real change of expression, not a frame swap:
   brows lead, the lids close (a blink carries the eye shape change so two shapes are never seen together),
   the mouth morphs with a soft overshoot, props pop in last, the body gives a small synchronized squash. */
function blend(a,b,u){var r={},k;u=clamp(u,0,1);
  var eD=Math.max(tdiff(a,b,'L'),tdiff(a,b,'R')),
      wBrow=win(u,0,.62,E.out),wEye=win(u,.08,.82,E.io),wSwap=win(u,.44,.56,E.lin),wMou=win(u,.14,.94,MOUTH_EASE),
      wMsw=win(u,.44,.56,E.lin),wProp=win(u,.34,1,E.out),wLook=win(u,0,.72,E.out),wBody=win(u,0,.95,E.back),wBod2=win(u,0,.9,E.io);
  for(k in D){var A=a[k],B=b[k];if(typeof A!='number'){r[k]=B;continue}
    var w;
    if(k=='op')w=E.out(u);else if(EYE_GRP[k])w=wSwap;else if(MOU_GRP[k])w=wMsw;else if(BROW_GRP[k])w=wBrow;
    else if(PROP_GRP[k])w=wProp;else if(k=='lx'||k=='ly')w=wLook;else if(k=='rot'||k=='bx'||k=='by')w=wBody;
    else if(k=='sx'||k=='sy')w=wBod2;else if(k=='mw'||k=='mh'||k=='ms'||k=='tg'||k=='mr')w=wMou;
    else if(k=='es'||k=='kL'||k=='kR'||k=='oL'||k=='oR')w=wEye;else w=E.io(u);
    r[k]=mix(A,B,w)}
  var lid=eD>.02?Math.pow(Math.sin(Math.PI*win(u,.1,.9,E.lin)),.6)*Math.min(1,eD*1.3)*.96:0;
  r.ld=Math.max(lid,(a.ld||0)*(1-win(u,0,.3,E.out)));
  var pop=Math.sin(Math.PI*u);r.sy-=.06*pop*Math.max(.4,Math.min(1,dist(a,b)));r.sx+=.032*pop*Math.max(.4,Math.min(1,dist(a,b)));
  return r}
function mixPose(a,b,u){return blend(P(a),P(b),u)}
var BODYP={bx:1,by:1,sx:1,sy:1,rot:1,lx:1,ly:1};
/* ---------- 6b. SOFT-BODY PHYSICS (shared by live rigs and frame export) ----------
   World units = canvas units (ground y=0, up is +). Gravity makes real parabolas; the body is a jelly:
   squash spring (volume kept), lean + shear springs driven by acceleration, and a soft face that lags the body. */
function Body(o){o=o||{};var me=this;me.g=o.g||5200;me.y=me.vy=me.x=me.vx=0;me.s=me.vs=0;me.r=me.vr=0;me.k=me.vk=0;me.fx=me.vfx=me.fy=me.vfy=0;
  me.cmd=null;me.q=[];me.wait=0;me.hold=0;me.rBias=0;me.xr=o.xr==null?60:o.xr;me.land=0;me.onLand=null;me.onLaunch=null;me.air=false;me.sBias=0}
Body.prototype.hop=function(H,dx,tc){this.q.push({H:H||120,dx:dx||0,tc:(tc||150)/1000,t:0,ph:'crouch'});return this};
Body.prototype.now=function(H,dx,tc){this.cmd={H:H||120,dx:dx||0,tc:(tc||150)/1000,t:0,ph:'crouch'};return this};
Body.prototype.shuffle=function(dx){var n=Math.max(1,Math.round(Math.abs(dx)/24)),i;for(i=0;i<n;i++)this.hop(26+Math.random()*16,dx/n,90);return this};
Body.prototype.press=function(nx,depth){this.hold=-(depth==null?.2:depth);this.rBias=-(nx||0)*3.2;return this};
Body.prototype.release=function(){if(this.hold){this.vs+=3.2;this.hold=0;this.rBias=0}return this};
Body.prototype.poke=function(nx,ny,f){f=f==null?1:f;nx=nx||0;ny=ny||0;var dvx=-nx*190*f;
  this.vs-=(3.2+1.6*Math.max(0,-ny))*f;this.vx+=dvx;this.vk+=dvx*.32;this.vfx+=-dvx*.55;this.vr+=-nx*34*f;this.vfy+=60*f;return this};
Body.prototype.nudgeRot=function(d){this.vr+=d;return this};
Body.prototype.step=function(dt){dt=Math.min(.05,dt);var n=Math.max(1,Math.ceil(dt*240)),h=dt/n,i;for(i=0;i<n;i++)this._s(h)};
Body.prototype._s=function(h){var me=this,g=me.g,c=me.cmd,sT=me.hold+me.sBias,vx0=me.vx,vy0=me.vy,air=me.y>0||me.vy>0,gw=0;
  if(!c&&!air&&me.q.length){me.wait-=h;if(me.wait<=0)c=me.cmd=me.q.shift()}
  if(c&&c.ph=='crouch'){sT=Math.min(sT,-(.08+Math.min(.14,c.H*.00045)));c.t+=h;
    if(c.t>=c.tc){var v0=Math.sqrt(2*g*c.H),tf=2*v0/g;me.vy=v0;me.vx+=c.dx/tf;me.vs+=1.2*Math.min(1,.5+c.H/260);me.cmd=null;air=true;me.air=true;if(me.onLaunch)me.onLaunch(v0)}}
  if(air){me.vy-=g*h;gw=g*h;me.y+=me.vy*h;me.x+=me.vx*h;me.vx*=Math.exp(-.5*h);
    var sp=Math.min(1,Math.abs(me.vy)/1300);sT=Math.max(sT,.13*sp-.03*(1-sp));
    if(me.y<=0&&me.vy<0){var imp=-me.vy;me.y=0;me.vy=0;me.vs-=7*Math.min(1.1,imp/1300);me.vx*=.6;me.air=false;me.land=imp;me.wait=.1;if(me.onLand)me.onLand(imp)}}
  else{me.y=0;me.vy=0;me.x+=me.vx*h;me.vx*=Math.exp(-9*h);if(Math.abs(me.vx)<.4)me.vx=0}
  if(Math.abs(me.x)>me.xr){me.vx-=(me.x-Math.sign(me.x)*me.xr)*40*h}
  var W=16.5,Cs=9.9;me.vs+=(-W*W*(me.s-sT)-Cs*me.vs)*h;me.s+=me.vs*h;me.s=clamp(me.s,-.45,.32);
  var dvx=me.vx-vx0,dvy=me.vy-vy0+gw;
  me.vk+=dvx*.32;me.vfx+=-dvx*.55;me.vfy+=dvy*.2;
  var Wr=11.4,rT=clamp(me.vx*.01,-6,6)+me.rBias;me.vr+=(-Wr*Wr*(me.r-rT)-2*.5*Wr*me.vr)*h;me.r+=me.vr*h;
  var Wk=19.6;me.vk+=(-Wk*Wk*me.k-2*.35*Wk*me.vk)*h;me.k+=me.vk*h;me.k=clamp(me.k,-9,9);
  var Wf=22;me.vfx+=(-Wf*Wf*me.fx-2*.38*Wf*me.vfx)*h;me.fx+=me.vfx*h;me.vfy+=(-Wf*Wf*me.fy-2*.38*Wf*me.vfy)*h;me.fy+=me.vfy*h;
  me.fx=clamp(me.fx,-22,22);me.fy=clamp(me.fy,-14,18)};
Body.prototype.out=function(){var me=this;return{by:-me.y,bx:me.x,sx:Math.exp(-me.s),sy:Math.exp(me.s),rot:me.r,sk:me.k,fx:me.fx,fy:me.fy}};
function addBody(p,b){p.by+=b.by;p.bx+=b.bx;p.sx*=b.sx;p.sy*=b.sy;p.rot+=b.rot;p.sk+=b.sk;p.fx+=b.fx;p.fy+=b.fy;return p}
/* ---------- 5b. physics-driven animations: scripted commands on a Body, sampled deterministically ---------- */
var TRAJ={};
function runScript(A){var b=new Body(),h=1/120,n=Math.round(A.ms/1000/h),out=[],cy,i,ci,cmds=A.phys,cyc=A.loop?2:1;
  for(cy=0;cy<cyc;cy++){ci=0;for(i=0;i<n;i++){var t=i*h*1000;while(ci<cmds.length&&cmds[ci].t<=t){var m=cmds[ci++].hop;b.now(m[0],m[1],m[2])}b.step(h);if(cy==cyc-1)out.push(b.out())}}return out}
function trajOf(name,A){return TRAJ[name]||(TRAJ[name]=runScript(A))}
function sample(anim,t){
  var nm=typeof anim=='string'?anim:null,A=nm?ANIMS[nm]:anim,base=MOODS[A.base||'open'],ks=A.keys;
  if(A.loop)t=((t%A.ms)+A.ms)%A.ms;else t=Math.min(Math.max(t,0),A.ms);
  var i=0;while(i<ks.length-2&&t>ks[i+1].t)i++;
  var k0=ks[i],k1=ks[i+1]||ks[i],span=Math.max(1,k1.t-k0.t),u=Math.min(1,Math.max(0,(t-k0.t)/span)),f=(E[k1.e]||E.io)(u),r={},p;
  for(p in base){var a=k0[p]!==undefined?k0[p]:base[p],b=k1[p]!==undefined?k1[p]:base[p];
    if(i>0&&k0[p]===undefined){for(var j=i-1;j>=0;j--)if(ks[j][p]!==undefined){a=ks[j][p];break}}
    r[p]=mix(a,b,f)}
  if(A.phys){var tr=trajOf(nm||'_',A),q=t/1000*120,i0=Math.min(tr.length-1,Math.floor(q)),i1=Math.min(tr.length-1,i0+1),fr=q-i0,o0=tr[i0],o1=tr[i1],o={},kk;
    for(kk in o0)o[kk]=mix(o0[kk],o1[kk],fr);addBody(r,o)}
  return r}
/* ---------- 10. RUNTIME: one shared rAF loop, every rig is alive (breath, blink, gaze, autonomy, physics, touch) ---------- */
var JUMPY={bounce:1,hop:1,cheer:1,wowPop:1,loaderHop:1,enter:1,hideAway:1,laugh:1,shake:1};
var IDLEISH={open:1,idle:1,content:1,happy:1,look:1,sleepy:1,serene:1,cool:1,grin:1};
/* tap escalation: 1st poke startles, then she gets playful, then dizzy/annoyed */
var REACT=[['startled','shocked','wow'],['laughing','laugh','silly'],['wink','shy','flirty','silly'],['dizzy','annoyed','oops']];
var RIGS=[],RAF=0,PTR={x:0,y:0,t:-1e9,on:false},IO=null;
function rnd(a,b){return a+Math.random()*(b-a)}
function wantIO(){if(IO||typeof IntersectionObserver=='undefined')return;
  IO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.target._rig)e.target._rig.vis=e.isIntersecting})},{rootMargin:'120px'})}
function pump(now){RAF=0;var i,r,keep=[];for(i=0;i<RIGS.length;i++){r=RIGS[i];if(!r.alive)continue;if(!r.svg.isConnected){r.alive=false;continue}keep.push(r);if(r.vis!==false)r.tick(now)}
  RIGS=keep;if(RIGS.length)RAF=requestAnimationFrame(pump)}
function kick(){if(!RAF&&RIGS.length)RAF=requestAnimationFrame(pump)}
if(typeof document!='undefined'){
  var pm=function(e){var t=e.touches&&e.touches[0]||e;PTR.x=t.clientX;PTR.y=t.clientY;PTR.t=performance.now()};
  document.addEventListener('pointermove',pm,{passive:true});document.addEventListener('touchstart',pm,{passive:true});document.addEventListener('touchmove',pm,{passive:true})}
function Rig(el,o){o=o||{};var me=this;me.o=o;me.el=el;me.id='plx'+(++uid);me.mood=o.mood||'idle';me.base=pose(me.mood);me.cur=P(me.base);me.curF=P(me.base);
  var room=o.room||(JUMPY[o.anim]||o.jump?'jump':'tight');
  var holder=el;if(el.namespaceURI!='http://www.w3.org/2000/svg'){el.innerHTML=svg(me.cur,{room:room,attrs:'class="plixie" role="img" aria-label="Plixie" style="overflow:visible;touch-action:manipulation"'});holder=el.firstChild}
  else{holder.setAttribute('viewBox',VB({room:room}));holder.innerHTML=skeleton(me.id,compute(me.cur))}
  me.svg=holder;holder._rig=me;holder._plx=me;me.anim=null;me.animName=null;me.t0=0;me.animT=0;me.idle=o.idle!==false;me.moments=o.moments;
  me.wander=o.wander!==false;me.follow=!!o.follow;me.interactive=!!o.interactive;me.moveRoom=o.move==null?true:!!o.move;
  me.look0={x:0,y:0};me.lookT={x:0,y:0};me.look={x:0,y:0};me.lean=0;me.gaze=null;me.seed=Math.random()*100;me.alive=true;me.tween=null;me.vis=true;
  me.last=performance.now();me.nextBlink=me.last+rnd(1400,3200);me.blinkT=-1;me.blinkLen=1;me.nextAct=me.last+rnd(2500,5200);me.busy=0;me.deep=0;me.nextSac=me.last+rnd(500,1600);me.sac={x:0,y:0};
  me.taps=0;me.tapT=0;me.pressT=0;me.pressed=false;me._rv=0;me.rect=null;me.rectT=0;
  me.body=new Body({xr:o.range||(room=='jump'?90:56)});me.puffs=[];
  me.body.onLand=function(imp){if(imp>380)me.puff(imp);if(me.onLand)me.onLand(imp,me)};me.body.onLaunch=function(v){if(v>500)me.puff(v*.5);if(me.onLaunch)me.onLaunch(v,me)};
  me.reduced=root.matchMedia&&root.matchMedia('(prefers-reduced-motion:reduce)').matches;
  apply(me.svg,compute(me.cur));
  if(o.anim)me.play(o.anim,{loop:o.loop});
  if(me.interactive)me._bind();
  if(!me.reduced){wantIO();if(IO)IO.observe(me.svg);RIGS.push(me);kick()}}
Rig.prototype.puff=function(f){if(this.puffs.length<3)this.puffs.push({t:performance.now(),s:clamp(f/1300,.4,1.1)})};
Rig.prototype.setMood=function(m,ms){var me=this,to=typeof m=='string'?pose(m):P(m);if(typeof m=='string')me.mood=m;me.anim=null;clearTimeout(me._rv);
  var d=ms==null?durFor(me.curF,to):ms;me.tween={from:P(me.curF),to:to,t0:performance.now(),ms:d};me.base=to;
  if(me.reduced){me.cur=P(to);me.curF=P(to);apply(me.svg,compute(me.cur))}return d};
/* one-off reaction: show an expression for `hold` ms, then glide back to the current mood */
Rig.prototype.express=function(m,hold){var me=this,back=me.mood,to=pose(m);if(me.anim&&!me.anim.phys)return;
  var d=durFor(me.curF,to);me.tween={from:P(me.curF),to:to,t0:performance.now(),ms:d};me.base=to;me.busy=performance.now()+d+(hold||1700)+500;
  clearTimeout(me._rv);me._rv=setTimeout(function(){if(!me.alive)return;var b=pose(back);me.tween={from:P(me.curF),to:b,t0:performance.now(),ms:durFor(me.curF,b)+80};me.base=b},(hold||1700)+d*.6);return d};
Rig.prototype.play=function(name,op){var A=ANIMS[name];if(!A)return;op=op||{};this.anim=op.loop!=null?Object.assign({},A,{loop:op.loop}):A;this.animName=name;this.kf=A.phys?Object.assign({},this.anim,{phys:null}):null;this.t0=performance.now();this.animT=-1;this.tween=null;this.base=MOODS[A.base||'open']};
Rig.prototype.stop=function(){this.anim=null;this.setMood(this.mood)};
Rig.prototype.lookAt=function(x,y){this.look0={x:x,y:y}};
Rig.prototype.blink=function(slow){this.blinkT=performance.now();this.blinkLen=slow?1.7:1};
Rig.prototype.hop=function(h,dx){this.body.now(h||90,dx||0,110);return this};
Rig.prototype.destroy=function(){this.alive=false;clearTimeout(this._rv)};
/* touch: press squashes her under your finger, release pops her back; taps escalate (startled > giggle > playful > dizzy) */
Rig.prototype.poke=function(nx,ny){var me=this,now=performance.now();me.taps=(now-me.tapT<2600)?me.taps+1:1;me.tapT=now;
  var tier=REACT[Math.min(REACT.length-1,me.taps-1)],m=tier[Math.floor(Math.random()*tier.length)];
  me.body.poke(nx,ny,.9+Math.min(.6,me.taps*.12));me.blink();me.gaze={x:clamp(nx*22,-24,24),y:clamp(ny*10,-12,10),until:now+1400};
  var hold=[780,1000,1100,1500][Math.min(3,me.taps-1)];me.express(m,hold);
  if(me.taps>=2)me.body.now(36+Math.min(3,me.taps)*12,0,80);me.nextAct=now+hold+2200;me.busy=now+hold+1200;
  if(me.onPoke)me.onPoke(m,me.taps);return m};
Rig.prototype._bind=function(){var me=this,s=me.svg;s.style.cursor='pointer';s.style.touchAction='manipulation';
  var pos=function(e){var r=s.getBoundingClientRect(),w=r.width||1,h=r.height||1;return{nx:clamp(((e.clientX-r.left)/w-.5)*2.2,-1,1),ny:clamp(((e.clientY-r.top)/h-.55)*2.2,-1,1)}};
  s.addEventListener('pointerdown',function(e){var q=pos(e);me.pressed=true;me.pressT=performance.now();me.pq=q;me.body.press(q.nx,.2);me.blink();me.gaze={x:clamp(q.nx*14,-20,20),y:8,until:performance.now()+1500}});
  var up=function(e){if(!me.pressed)return;me.pressed=false;var held=performance.now()-me.pressT,q=me.pq||{nx:0,ny:0};me.body.release();
    if(held<380)me.poke(q.nx,q.ny);else{me.body.now(120,0,60);me.express(Plixie.pick('play'),1300)}};
  s.addEventListener('pointerup',up);s.addEventListener('pointercancel',function(){me.pressed=false;me.body.release()});
  s.addEventListener('pointerleave',function(){if(me.pressed){me.pressed=false;me.body.release()}});
  s.addEventListener('pointerenter',function(e){if(e.pointerType=='mouse'&&!me.anim){me.blink();me.nextAct=Math.max(me.nextAct,performance.now()+1500)}})};
Rig.prototype.tick=function(now){var me=this,dt=Math.min(.05,Math.max(.001,(now-me.last)/1000)),F,t,s=now/1000+me.seed;me.last=now;
  /* 1. face layer: keyframe anim, mood tween or resting mood */
  if(me.anim){t=now-me.t0;
    if(me.anim.phys){var cs=me.anim.phys,T=me.anim.loop?t%me.anim.ms:t,pT=me.animT;if(me.anim.loop&&T<pT)pT=-1;
      cs.forEach(function(c){if(c.t>pT&&c.t<=T)me.body.now(c.hop[0],c.hop[1],c.hop[2])});me.animT=T;
      F=sample(me.kf,t)}
    else F=sample(me.anim,t);
    if(!me.anim.loop&&t>=me.anim.ms){me.anim=null;me.base=pose(me.mood);me.tween={from:P(F),to:me.base,t0:now,ms:380};F=P(F)}}
  else if(me.tween){var u=(now-me.tween.t0)/me.tween.ms;F=blend(me.tween.from,me.tween.to,u);if(u>=1){me.tween=null;F=P(me.base)}}
  else F=P(me.base);
  me.curF=P(F);var p=P(F);
  if(me.idle){
    /* 2. life: breath (weight shift), micro sway */
    var br=Math.sin(s*2*Math.PI/3.6),amp=1+(me.deep>now?1.8:0);
    if(!me.anim||!me.anim.phys){p.sy*=1+.017*br*amp;p.sx*=1-.009*br*amp;p.by-=1.4*br*amp;p.fy-=.7*br*amp}
    p.rot+=.55*Math.sin(s*.43)*Math.sin(s*.17+1);
    /* 3. gaze: pointer follow, scripted glances, fixational micro-saccades; eyes snap fast, head/body lean follows slowly */
    var g=null;
    if(me.follow&&now-PTR.t<4500){if(now-me.rectT>250){me.rect=me.svg.getBoundingClientRect();me.rectT=now}var R=me.rect;
      if(R&&R.width){var dx=PTR.x-(R.left+R.width*.55),dy=PTR.y-(R.top+R.height*.45),sc=Math.max(140,R.width*1.6);g={x:clamp(dx/sc*34,-30,30),y:clamp(dy/sc*24,-20,16)}}}
    if(!g&&me.gaze&&now<me.gaze.until)g=me.gaze;
    if(g){if(Math.abs(g.x-me.lookT.x)+Math.abs(g.y-me.lookT.y)>16&&Math.random()<.02)me.blink();me.lookT=g}else me.lookT=me.look0;
    if(now>me.nextSac){me.sac={x:rnd(-3.5,3.5),y:rnd(-2,2)};me.nextSac=now+rnd(450,1900)}
    var k=1-Math.exp(-dt*16),k2=1-Math.exp(-dt*3.2);me.look.x+=(me.lookT.x-me.look.x)*k;me.look.y+=(me.lookT.y-me.look.y)*k;me.lean+=(me.look.x-me.lean)*k2;
    p.lx+=me.look.x+me.sac.x;p.ly+=me.look.y+me.sac.y;p.rot+=me.lean*.12;
    /* 4. blink: fast close, slower open, sometimes double or slow. Only open eyes blink; smiling arcs stay */
    if(now>me.nextBlink){me.blinkT=now;me.blinkLen=Math.random()<.12?1.7:1;me.nextBlink=now+rnd(2000,5200);if(Math.random()<.22)me.nextBlink=now+rnd(240,330)}
    var bt=(now-me.blinkT)/me.blinkLen;if(bt>=0&&bt<200){var b=bt<70?Math.sin(bt/70*Math.PI/2):Math.cos((bt-70)/130*Math.PI/2);p.oL=Math.min(p.oL,1-b*.94);p.oR=Math.min(p.oR,1-b*.94);p.kL-=b*.5*p.kL;p.kR-=b*.5*p.kR;p.ld=Math.max(p.ld,b*.55*(p.lL+p.lR+p.cL+p.cR+p.wL+p.wR+p.tL+p.tR>0?1:0))}
    /* 5. autonomy: she moves and reacts when she wants to */
    if(me.wander&&!me.anim&&!me.pressed&&now>me.nextAct&&now>me.busy)me._act(now)}
  /* 6. soft-body physics on top of everything */
  me.body.step(dt);addBody(p,me.body.out());
  /* 7. environment: dust puffs kicked up by landings */
  var pf=[],i,pu;for(i=me.puffs.length-1;i>=0;i--){pu=me.puffs[i];var a=(now-pu.t)/620;if(a>=1){me.puffs.splice(i,1);continue}pf.push({a:a,s:pu.s,x:p.bx})}
  p.puffs=pf;p.t=now;me.cur=p;apply(me.svg,compute(p))};
Rig.prototype._act=function(now){var me=this,r=Math.random(),ish=!!IDLEISH[me.mood]&&!me.tween;me.nextAct=now+rnd(2600,7000);
  if(r<.30){me.gaze={x:rnd(-28,28),y:rnd(-14,10),until:now+rnd(900,1900)};if(Math.random()<.5)me.nextAct=now+rnd(700,1300)}
  else if(r<.46&&ish){var m=Plixie.pick('idle');me.express(m,rnd(1500,3000))}
  else if(r<.58&&me.moveRoom){var dx=(Math.random()<.5?-1:1)*rnd(26,50);if(Math.abs(me.body.x+dx)>me.body.xr)dx=-dx;me.body.shuffle(dx)}
  else if(r<.70){me.body.hop(rnd(28,64),0,95)}
  else if(r<.80){me.body.nudgeRot((Math.random()<.5?-1:1)*rnd(16,30));me.gaze={x:rnd(-22,22),y:rnd(-10,-2),until:now+1300}}
  else if(r<.88){me.deep=now+2400;me.body.sBias=.07;setTimeout(function(){me.body.sBias=0},700);if(ish)me.express('drowsy',1100)}
  else me.blink(true)};
function mount(el,o){return new Rig(el,o)}
/* ---------- 11. FRAME EXPORT (each frame redrawn from the rig) ---------- */
function frames(spec,o){o=o||{};var fps=o.fps||30,out=[],i,n;
  if(typeof spec=='object'&&spec.from){var a=pose(spec.from),b=pose(spec.to),ms=o.ms||spec.ms||durFor(a,b);n=Math.round(ms/1000*fps);for(i=0;i<=n;i++){var q=blend(a,b,i/n);q.t=i*1000/fps;out.push(svg(q,o))}return out}
  var A=ANIMS[spec];n=Math.round((o.ms||A.ms)/1000*fps);for(i=0;i<n;i++){var s=sample(spec,i*1000/fps);s.t=i*1000/fps;out.push(svg(s,o))}return out}
root.Plixie={icon:icon,C:C,D:D,MOODS:MOODS,ANIMS:ANIMS,CTX:CTX,REACT:REACT,EASE:E,sample:sample,blend:blend,dist:dist,dur:durFor,compute:compute,svg:svg,uri:uri,mount:mount,frames:frames,pick:pick,Rig:Rig,Body:Body,pose:pose};
if(typeof module!='undefined')module.exports=root.Plixie;
})(typeof window!='undefined'?window:globalThis);

