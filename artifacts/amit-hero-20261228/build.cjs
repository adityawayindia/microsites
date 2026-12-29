const fs=require('fs'),path=require('path'),crypto=require('crypto');
const site=path.resolve('LIVE MICROSITES/amit-kumar');
for(const preview of [true,false]){
const base=preview?'https://storage.googleapis.com/digidr/microsites/amit-kumar':'{{path}}';
const url=file=>base+'/'+file+'?v='+crypto.createHash('sha256').update(fs.readFileSync(path.join(site,file))).digest('hex').slice(0,10);
let h=fs.readFileSync(__dirname+'/before/'+(preview?'rendered':'index')+'.html','utf8');
const start=h.indexOf('<div class="suite-layout">'),end=h.indexOf('</section>',start);
const old=h.slice(start,end);
const cut=(a,b)=>{if(old.indexOf(a)<0||old.indexOf(a)>=old.indexOf(b))throw Error(a);return old.slice(old.indexOf(a),old.indexOf(b)).trim()};
const name=cut('<div class="suite-name">','<figure class="suite-image">').replace('suite-name','ak-heading');
const img=old.match(/<figure class="suite-image">(<img[^>]+>)/)[1]; 
const data=cut('<div class="suite-data">','<div class="suite-facts">').replace('suite-data','ak-data');
const stats=cut('<div class="suite-facts">','<div class="suite-links">').replace('<div class="suite-facts"><div class="suite-fact-row">','<div class="ak-numbers">').slice(0,-6);
const btn=cut('<button type="button" class="cta-btn"', '<div class="social-links"');
const social=cut('<div class="social-links"','<div class="suite-art"').slice(0,-6);
const hero=`<div class="ak-stage">
  <div class="ak-scene" aria-hidden="true"><img src="${url('assets/surgical-detail.webp')}" alt="" width="1200" height="800" decoding="async"></div>
  <div class="ak-light" aria-hidden="true"></div>
  <div class="ak-grid">
    ${name}
    <figure class="ak-portrait">
      <div class="ak-glass">${img}</div>
      <div class="ak-seal" aria-hidden="true"><img src="${url('assets/cortex.svg')}" width="160" height="160" alt=""></div>
    </figure>
    ${data}
    <div class="ak-actions">
      ${btn}
      <a class="ak-contact" href="#contact-us" data-ga-event="nav_link_click" data-ga-label="Contact">Contact clinic <i class="fa-solid fa-arrow-down" aria-hidden="true"></i></a>
      <a href="#services" data-ga-event="nav_link_click" data-ga-label="Services">View services <i class="fa-solid fa-arrow-down" aria-hidden="true"></i></a>
    </div>
    <div class="ak-dock">
      ${stats}
      ${social}
    </div>
  </div>
</div>
`;
if((hero.match(/<div/g)||[]).length!==hero.match(/<\/div>/g).length)throw Error('unbalanced');
h=(h.slice(0,start)+hero+h.slice(end)).replace(/  <img class="practice-backdrop"[^>]+>\r?\n/,'').replace('</head>',`  <link rel="stylesheet" href="${url('styles/portrait.css')}">
  <script defer src="${url('script/portrait.js')}"></script>
</head>`);
fs.writeFileSync(preview?__dirname+'/preview.html':site+'/index.html',h);
}
