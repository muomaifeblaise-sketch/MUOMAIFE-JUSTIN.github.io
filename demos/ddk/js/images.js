// ONE PLACE TO CONNECT YOUR IMAGES.
// Put your files in assets/images/ then type each real filename (with extension) on the right.
window.IMG={
 'logo':'logo.png',
 'logo-alpha':'logo-alpha.png',
 'avatar':'avatar.png',
 'hero-banner':'hero-banner.jpg',
 'product-varsity-jacket':'product-varsity-jacket.jpg',
 'product-oversized-tee':'product-oversized-tee.jpg',
 'product-tech-jacket':'product-tech-jacket.jpg',
 'product-hoodie':'product-hoodie.jpg',
 'promo-cap':'promo-cap.png',
 'upgrade-bg':'upgrade-bg.png',
 'order-1':'order-1.jpg','order-2':'order-2.jpg','order-3':'order-3.jpg',
 'landing-hero':'landing-hero.png',
 'product-pink-hoodie':'product-pink-hoodie.jpg',
 'product-lounge-set':'product-lounge-set.jpg',
 'product-wake-up-tee':'product-wake-up-tee.jpg'
};
(function(){const base='assets/images/';
const set=el=>{const k=el.dataset.slot.replace(/\.\w+$/,'');if(el.dataset.k===k)return;el.dataset.k=k;el.src=base+encodeURI(IMG[k]||k+'.png')};
const scan=r=>{(r.matches&&r.matches('[data-slot]')?[r]:[]).concat([...(r.querySelectorAll?r.querySelectorAll('[data-slot]'):[])]).forEach(set)};
new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>n.nodeType==1&&scan(n)))).observe(document,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',()=>scan(document));})();
