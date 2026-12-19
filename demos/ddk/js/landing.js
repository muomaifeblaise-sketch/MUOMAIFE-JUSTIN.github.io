const P=[['Varsity Jacket',79.99,'product-varsity-jacket'],['Oversized Tee',34.99,'product-oversized-tee'],['Tech Jacket',89.99,'product-tech-jacket'],['Hoodie',59.99,'product-pink-hoodie'],['Lounge Set',64.99,'product-lounge-set'],['Wake Up Tee',29.99,'product-wake-up-tee']];
const g=document.getElementById('grid');
g.innerHTML=P.map(p=>`<div class="pc"><img data-slot="${p[2]}" alt="${p[0]}"><div class="t glass"><span>${p[0]}</span><em>$${p[1]}</em></div></div>`).join('');
const io=new IntersectionObserver(e=>e.forEach((x,i)=>{if(x.isIntersecting){setTimeout(()=>x.target.classList.add('in'),i*90);io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.pc').forEach(c=>io.observe(c));
