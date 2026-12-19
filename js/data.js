/* Carousel cards. Drop a file in assets/showcase/ and add one line here.
   type: 'image' or 'video'. word = the big word in the middle. tag = small label on the card. */
const SHOW=[
  {src:'assets/showcase/nail-studio.jpg',type:'image',word:'Delight',tag:'UI / UX'},
  {src:'assets/showcase/mascot-icons.jpg',type:'image',word:'Character',tag:'Illustration'},
  {src:'assets/showcase/motion-reel-1.mp4',type:'video',word:'Motion',tag:'Animation'},
  {src:'assets/showcase/cinema-app.jpg',type:'image',word:'Cinematic',tag:'UI / UX'},
  {src:'assets/showcase/forma-studio.jpg',type:'image',word:'Bold',tag:'Web design'},
  {src:'assets/showcase/meditation-app.jpg',type:'image',word:'Calm',tag:'UI / UX'},
  {src:'assets/showcase/mobile-motion.jpg',type:'image',word:'Rhythm',tag:'Animation'},
  {src:'assets/showcase/nebula-music.jpg',type:'image',word:'Immersive',tag:'UI / UX'},
  {src:'assets/showcase/motion-reel-2.mp4',type:'video',word:'Alive',tag:'Animation'},
  {src:'assets/showcase/smart-home.jpg',type:'image',word:'Interactive',tag:'Front-end'},
  {src:'assets/showcase/techwear-app.jpg',type:'image',word:'Futuristic',tag:'UI / UX'},
  {src:'assets/showcase/banking-app.jpg',type:'image',word:'Clarity',tag:'UI / UX'},
  {src:'assets/showcase/shop-concept.jpg',type:'image',word:'Depth',tag:'Front-end'},
  {src:'assets/showcase/fitness-app.jpg',type:'image',word:'Energy',tag:'UI / UX'},
  {src:'assets/showcase/social-profile.jpg',type:'image',word:'Magnetic',tag:'UI / UX'},
  {src:'assets/showcase/nft-card.jpg',type:'image',word:'Spark',tag:'Components'},
  {src:'assets/showcase/education-app.jpg',type:'image',word:'Curious',tag:'UI / UX'}
];

/* Projects page + skills overlay. Covers live in assets/projects/<id>/cover.webp */
const ART={
 "templix": "assets/projects/templix/cover.webp",
 "picme": "assets/projects/picme/cover.webp",
 "vibe": "assets/projects/vibe/cover.webp",
 "studio": "assets/projects/studio/cover.webp",
 "ddk": "assets/projects/ddk/cover.webp",
 "kingstech": "assets/projects/kingstech/cover.webp",
 "plixie": "assets/projects/plixie/cover.webp",
 "lube": "assets/projects/lube/cover.webp"
};
const PROJECTS=[
 {name:'Templix',tag:'In development',role:'Co-founder & lead front-end developer',stack:['React', 'Vite', 'Laravel API'],text:'A creative space for making and remixing designs, with a landing page and a full dashboard.',art:'templix'},
 {name:'PicMe',tag:'Landing page',role:'Front-end developer',stack:['React', 'Vite', 'Vercel'],text:'The marketplace for visual creatives: clients hire talent and creatives show their work.',art:'picme',link:'https://picme-neon.vercel.app'},
 {name:'Vibe District',tag:'Media website',role:'Front-end developer',stack:['React', 'Motion'],text:'An editorial site for the stories of the day, with a moving cover stack.',art:'vibe'},
 {name:'Showcase Studio',tag:'Web tool',role:'Designer & developer',stack:['JavaScript'],text:'A browser video editor that turns screen recordings into promo videos, with device frames, captions and a timeline.',art:'studio'},
 {name:'DDK',tag:'Client project',role:'Fashion store dashboard and landing page',stack:['HTML', 'CSS', 'JavaScript'],text:'A streetwear brand dashboard for orders, products and sales, with live orders and charts.',art:'ddk'},
 {name:'Kingstech',tag:'Portfolio website',role:'Front-end developer',stack:['JavaScript'],text:'A personal site for a software engineer that walks through work, expertise and approach.',art:'kingstech'},
 {name:'Plixie',tag:'Animation',role:'Designer & developer',stack:['JavaScript', 'Animation'],text:'A mascot with moods you can play with: expressions, turns and props.',art:'plixie'},
 {name:'Lube',tag:'Animation',role:'Designer & developer',stack:['JavaScript', 'Physics'],text:'A jelly character with spring physics. Drag, poke and spin it.',art:'lube'}
];
