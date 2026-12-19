(()=>{
const $=s=>document.querySelector(s);
$('#plist').innerHTML=PROJECTS.map(p=>'<article class="pr rv"><div class="pi"><img alt="'+p.name+' preview" src="'+ART[p.art]+'"></div><div class="pt"><span class="eyebrow">'+p.tag+'</span><h2>'+p.name+'</h2><p class="role">'+p.role+'</p><p class="t">'+p.text+'</p><div class="tags">'+p.stack.map(s=>'<span>'+s+'</span>').join('')+'</div>'+(p.link?'<div class="go"><a class="pill fill" href="'+p.link+'" target="_blank" rel="noopener">View live site</a></div>':'')+'</div></article>').join('');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(n=>io.observe(n));
const ind=$('.ind'),cur=$('nav [aria-current]');
const place=()=>{ind.style.width=cur.offsetWidth+'px';ind.style.transform='translateX('+cur.offsetLeft+'px)'};
place();addEventListener('resize',place);document.fonts&&document.fonts.ready.then(place);
})();
