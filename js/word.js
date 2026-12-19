/* WORD · "Join me" builds itself: a drop of liquid appears for each letter, swells, and its outline
   reshapes into the glyph (outlines taken from Bagel Fat One). Counters open last. Scrubbed by scroll. */
(()=>{
"use strict";
const G={"J":[582,["M293 7Q219 7 156.0 -19.5Q93 -46 55.5 -101.5Q18 -157 18 -243Q18 -302 46.5 -333.0Q75 -364 124 -364Q174 -364 201.5 -337.5Q229 -311 229 -258Q229 -210 246.5 -192.5Q264 -175 289 -175Q314 -175 330.0 -192.5Q346 -210 346 -258V-327Q346 -378 359.5 -411.0Q373 -444 391.0 -462.5Q409 -481 423 -487L418 -506H167Q119 -506 90.5 -534.5Q62 -563 60 -614Q59 -664 89.0 -695.0Q119 -726 167 -726H455Q502 -726 526.5 -694.5Q551 -663 551 -613V-243Q551 -157 517.5 -101.5Q484 -46 425.5 -19.5Q367 7 293 7Z"]],"o":[558,["M279 2Q162 2 92.5 -67.5Q23 -137 23 -264Q23 -342 55.0 -401.0Q87 -460 144.5 -493.5Q202 -527 279 -527Q365 -527 422.0 -493.5Q479 -460 507.5 -401.0Q536 -342 536 -264Q536 -137 472.5 -67.5Q409 2 279 2Z","M142 -281Q142 -250 173.0 -237.5Q204 -225 279 -225Q354 -225 385.0 -237.5Q416 -250 416 -281Q416 -311 385.0 -323.0Q354 -335 279 -335Q204 -335 173.0 -323.0Q142 -311 142 -281Z"]],"i":[245,["M23 -639Q23 -682 49.5 -708.5Q76 -735 123 -735Q173 -735 197.5 -709.0Q222 -683 222 -640Q222 -598 197.5 -572.5Q173 -547 123 -547Q74 -547 48.5 -572.5Q23 -598 23 -639Z","M123 0Q76 0 53.0 -26.0Q30 -52 30 -91V-433Q30 -476 53.0 -501.0Q76 -526 123 -526Q170 -526 193.5 -501.0Q217 -476 217 -435V-91Q217 -52 192.5 -26.0Q168 0 123 0Z"]],"n":[547,["M124 0Q80 0 53.5 -26.5Q27 -53 27 -92V-423Q27 -465 52.0 -494.0Q77 -523 124 -523Q170 -523 194.0 -494.0Q218 -465 218 -421V-371H236Q236 -428 256.5 -461.0Q277 -494 309.0 -508.5Q341 -523 373 -523Q450 -523 486.0 -467.5Q522 -412 522 -310V-92Q522 -53 496.0 -26.5Q470 0 426 0Q381 0 354.5 -26.5Q328 -53 328 -92V-269Q328 -305 314.5 -325.0Q301 -345 275 -345Q245 -345 231.5 -323.0Q218 -301 218 -267V-92Q218 -53 193.0 -26.5Q168 0 124 0Z"]],"m":[804,["M121 0Q76 0 49.5 -26.5Q23 -53 23 -92V-423Q23 -465 48.5 -494.0Q74 -523 121 -523Q167 -523 190.0 -494.0Q213 -465 213 -421V-371H231Q231 -456 267.0 -489.5Q303 -523 356 -523Q424 -523 456.0 -481.0Q488 -439 488 -371H506Q506 -428 525.0 -461.0Q544 -494 573.5 -508.5Q603 -523 635 -523Q700 -523 730.5 -492.0Q761 -461 770.0 -409.0Q779 -357 779 -292V-92Q779 -53 752.5 -26.5Q726 0 682 0Q638 0 611.0 -26.5Q584 -53 584 -92V-269Q584 -305 575.0 -325.0Q566 -345 539 -345Q510 -345 501.5 -323.0Q493 -301 493 -267V-92Q493 -53 468.0 -26.5Q443 0 399 0Q354 0 327.5 -26.5Q301 -53 301 -92V-269Q301 -305 292.0 -325.0Q283 -345 257 -345Q228 -345 220.5 -323.0Q213 -301 213 -267V-92Q213 -53 189.0 -26.5Q165 0 121 0Z"]],"e":[526,["M23 -260Q23 -339 54.5 -399.0Q86 -459 144.5 -493.0Q203 -527 284 -527Q347 -527 397.5 -504.0Q448 -481 477.0 -442.5Q506 -404 506 -358Q506 -310 478.0 -290.0Q450 -270 395 -270H185Q185 -244 205.5 -227.0Q226 -210 275 -210Q300 -210 321.5 -215.0Q343 -220 365.5 -224.5Q388 -229 416 -229Q456 -229 482.0 -200.5Q508 -172 508 -122Q508 -63 447.5 -30.0Q387 3 289 3Q220 3 159.5 -24.0Q99 -51 61.0 -109.5Q23 -168 23 -260Z","M347 -303Q362 -303 357 -317Q353 -331 333.0 -346.0Q313 -361 275 -361Q231 -361 209.5 -342.0Q188 -323 188 -303Z"]]},EM=1000,NS='http://www.w3.org/2000/svg';
const cl=v=>Math.min(1,Math.max(0,v)),sm=t=>t*t*(3-2*t);
const el=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
/* Each contour is sampled evenly; point i starts on a wobbly drop (same turning direction, same start angle)
   and travels to point i of the glyph, so the shape can never twist or fold over itself on the way. */
const N=140;
function morpher(d,x,y,r,amp,seed){
  const t=el('path',{d});svg.append(t);const len=t.getTotalLength();
  const to=Array.from({length:N},(_,i)=>t.getPointAtLength(len*i/N));t.remove();
  let area=0;to.forEach((p,i)=>{const q=to[(i+1)%N];area+=p.x*q.y-q.x*p.y});
  const dir=Math.sign(area)||1;let sx=0,sy=0;
  to.forEach((p,i)=>{const a=Math.atan2(p.y-y,p.x-x)-dir*i/N*Math.PI*2;sx+=Math.cos(a);sy+=Math.sin(a)});
  const a0=Math.atan2(sy,sx);
  const from=to.map((_,i)=>{const a=a0+dir*i/N*Math.PI*2,R=r*(1+amp*Math.sin(a*3+seed));return[x+R*Math.cos(a),y+R*Math.sin(a)]});
  return k=>k>=1?d:'M'+from.map((f,i)=>`${(f[0]+(to[i].x-f[0])*k).toFixed(1)},${(f[1]+(to[i].y-f[1])*k).toFixed(1)}`).join('L')+'Z';
}
let svg,letters=[],mode='';
function layout(){
  const tall=innerWidth<innerHeight,m=tall?'tall':'wide';if(m===mode)return;mode=m;
  const lines=tall?['Join','me']:['Join me'],adv=c=>c===' '?EM*.3:G[c][0];
  const width=l=>[...l].reduce((a,c)=>a+adv(c),0),W=Math.max(...lines.map(width)),LH=EM*.98;
  svg.setAttribute('viewBox',`${-EM*.06} ${-EM*.9} ${W+EM*.12} ${LH*(lines.length-1)+EM*1.18}`);
  svg.style.width=tall?'78vw':'min(76vw,118vh)';
  svg.querySelectorAll('g').forEach(g=>g.remove());letters=[];
  lines.forEach((line,row)=>{
    let x=(W-width(line))/2;
    for(const ch of line){
      if(ch===' '){x+=adv(ch);continue}
      const g=el('g',{transform:`translate(${x},${row*LH})`}),path=el('path',{fill:'url(#joinInk)','fill-rule':'evenodd'});
      g.append(path);svg.append(g);
      const tmp=G[ch][1].map(d=>{const t=el('path',{d});svg.append(t);const b=t.getBBox();t.remove();return{d,b,area:b.width*b.height}});
      const big=Math.max(...tmp.map(t=>t.area));
      const parts=tmp.map((t,i)=>{
        const cx=t.b.x+t.b.width/2,cy=t.b.y+t.b.height/2,r=Math.min(t.b.width,t.b.height)/2;
        const hole=t.area<big&&tmp.some(o=>o!==t&&o.b.x<t.b.x&&o.b.y<t.b.y&&o.b.x+o.b.width>t.b.x+t.b.width&&o.b.y+o.b.height>t.b.y+t.b.height);
        return{at:morpher(t.d,cx,cy,hole?2:r*.72,hole?0:.14,letters.length+i),hole,cx,cy};
      });
      letters.push({g,path,parts,x,y:row*LH});
      x+=adv(ch);
    }
  });
}
window.WORD={
  init(host){
    host.textContent='';
    svg=el('svg',{'aria-hidden':'true',overflow:'visible'});
    svg.innerHTML='<defs><linearGradient id="joinInk" x1="0" y1="0" x2=".07" y2="1"><stop offset=".06" stop-color="#fff"/><stop offset=".36" stop-color="#d4f58f"/><stop offset=".68" stop-color="#52d9b3"/><stop offset="1" stop-color="#2d8cff"/></linearGradient></defs>';
    host.append(svg);
  },
  draw(p){
    if(!svg)return;layout();
    letters.forEach((l,i)=>{
      const q=cl(p*1.7-i*.13);
      l.path.style.visibility=q>0?'visible':'hidden';
      if(q<=0)return;
      const born=sm(cl(q/.28)),shape=sm(cl((q-.24)/.62)),open=sm(cl((q-.55)/.45));
      l.path.setAttribute('d',l.parts.map(o=>{return o.hole&&open<=0?'':o.at(o.hole?open:shape)}).join(''));
      /* jelly settle: squash and stretch that dies away */
      const wob=Math.sin(q*Math.PI*3)*(1-q)*.14,b=l.parts[0],s=.15+.85*born;
      l.g.setAttribute('transform',`translate(${l.x+b.cx},${l.y+(1-born)*260}) scale(${s*(1-wob)},${s*(1+wob)}) translate(${-b.cx},0)`);
    });
  }
};
})();
