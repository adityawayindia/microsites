const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const modules='C:/Users/Lenovo/AppData/Local/Temp/hp-review/node_modules/',sharp=require(modules+'sharp'),qr=require(modules+'qrcode');
const edition=require('./editions.cjs'),{theme,guide,structural,services,contact,rgb,mix}=require('./design.cjs'),inv=require('./inventory.json'),photos=require('./sources.json');
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r',''),write=(f,t)=>fs.writeFileSync(f,t);
const root='Homeopathy (27)/',reference='microsite-homeopathy-34-female',seed=root+reference;
function globules(z){
 const {brand,pop,i}=z,rad=48+i%5*4;
 const beads=Array.from({length:3+i%6},(_,j)=>{
 let angle=(j*2*Math.PI/(3+i%6))+i*.54, x=125+Math.cos(angle)*78,y=125+Math.sin(angle)*78,r=10+(j*13+i)%23;
 return `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#drop)" stroke="#ffffffc9" stroke-width="1.3"/>`}).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 250"><defs>
 <radialGradient id="drop" cx="40%" cy="33%" r="70%"><stop stop-color="white" stop-opacity=".92"/><stop offset=".19" stop-color="${pop}" stop-opacity=".73"/><stop offset=".45" stop-color="${brand}" stop-opacity=".49"/><stop offset=".66" stop-color="${brand}" stop-opacity=".94"/><stop offset=".82" stop-color="${pop}"/><stop offset=".91" stop-color="white"/><stop offset="1" stop-color="${brand}"/></radialGradient>
 <linearGradient id="rim" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset=".43" stop-color="white" stop-opacity=".15"/><stop offset="1" stop-color="${pop}"/></linearGradient></defs>
 <g transform="rotate(${i*37} 125 125)"><ellipse cx="125" cy="125" rx="105" ry="${72+i%5*6}" stroke="url(#rim)" fill="none" stroke-width="4"/>
 ${beads}</g><circle cx="125" cy="125" r="${rad}" fill="url(#drop)" stroke="url(#rim)" stroke-width="2"/>
 <path d="M${125-rad*.77} 119 Q${125-rad*.58} ${125-rad*.20} 121 ${125-rad*.77}" stroke="white" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="110" cy="105" rx="7" ry="4" fill="white" transform="rotate(-30 110 105)"/></svg>`}
const qname='Testing/testing-norma-2';
function brief(z){
let dir=path.join(__dirname,''+z.n);fs.mkdirSync(dir,{recursive:true});
const other=z.n===35?null:edition(z.n-1);
write(dir+'/design.md',`# ${z.n} · ${z.label} · Dr. ${z.name}

This fictional Homeopathy practice helps patients prepare for a visit. The focus is “${z.guide}”. The photograph at [Unsplash](${photos[z.photo].link}) provides a quiet backdrop. ${z.title} distinguishes the name from the profile details in ${z.body}. The ink colour is derived from ${z.brand}. ${z.pop} softens the reading surfaces and ${z.accent} picks out actions. A glass frame and a pointer-responsive study of globules give the portrait depth. On phones, the ${z.i%3===1?'portrait leads into the name':'name leads into the portrait'}, the facts and actions stack, and the modes have their own row.

Viewed 23 December 2026, desktop and phone. [Stripe Press](https://stripe.press/) informed the separation of large titles from compact data. [Apple](https://www.apple.com/os/ios/) informed the layered objects and generous negative space. [Aman](https://www.aman.com/) informed the persistent reservation action. The captures are in ../ref-{0,1,2}-{1440,375}.jpg.

## Composition compared with Homeopathy ${z.n-1}

T denotes title, P portrait, I facts, B booking, S statistics, L social. Spaces separate rows. The frame uses ${z.frame}.

| Area | Previous | This practice |
|---|---|---|
| Hero | ${other?.areas||'TP IP BP SP LP'} | ${z.areas} |
| Biography | ${other?structural[other.about].join(' / '):'photograph beside stacked text'} | ${structural[z.about].join(' / ')} |
| Services | ${other?services[other.service]:'blue split with paired tiles'} | ${services[z.service]} |
| Contact | ${other?contact[other.contact]:'heading beside booking above details'} | ${contact[z.contact]} |

These are the design decisions. See the browser evidence for the rendered result.
`);
}
function font(z){const family=(name,w)=>name.replaceAll(' ','+')+(w?':wght@'+w:'');return 'https://fonts.googleapis.com/css2?family='+family(z.title,['DM Serif Display','Prata','Marcellus'].includes(z.title)?'':'400;700')+'&amp;family='+family(z.body,z.body==='Hind Siliguri'?'400;500;600;700':'400;500;600;700;800')+'&amp;display=swap'}
function page(z,f,par){
 let dir=seed+(par?'-param':''),h=read(dir+'/'+f),slug=z.slug,b=par?'{{path}}':'.',st=par?'https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/':'assets/';
 h=h.replaceAll(reference,slug).replaceAll('hm34-1','hm'+z.n).replace(/https:\/\/fonts.googleapis.com\/css2\?[^"]+/g,font(z))
 .replaceAll('Swati Kale',z.name).replaceAll('swati.kale',z.name.toLowerCase().replace(' ','.')).replaceAll('Kale Consultation Rooms',z.name.split(' ')[1]+' Consultation Rooms')
 .replaceAll('assets/hero.webp','assets/botanical.webp').replaceAll('assets/practice-ambient.webp','assets/botanical.webp').replaceAll('assets/hero-specialty.webp','assets/botanical.webp').replaceAll('assets/practice-banner.webp','assets/botanical.webp').replaceAll('assets/research-backdrop.jpg','assets/botanical.webp').replaceAll('assets/glass.webp','assets/globules.svg')
 .replaceAll('Practising since</span>','Practising Since</span>').replaceAll('Consultation modes</span>','Consultation Modes</span>')
 .replaceAll('fa-clipboard-list','fa-mortar-pestle').replaceAll('fa-user-check','fa-language').replaceAll('fa-star"','fa-comments"')
 .replace('data-side-rail data-with-whatsapp','data-side-rail data-qrcode="'+(par?'{{qrcode}}':'./assets/profile-qr.webp')+'" data-with-whatsapp')
 .replace(/(<script src="[^"]*profile-share\.js[^"]*"><\/script>)/,'$1\n<script src="'+b+'/script/profile-qr.js?v=kyd-motion-9"></script>');
 if(h.includes('data-side-rail'))h=h.replace('</head>','  <link rel="stylesheet" href="'+b+'/styles/profile-qr.css?v=kyd-motion-8">\n</head>');
 if(f==='index.html'){
 h=h.replace(/--practice-print:.*?;/, '--landscape: url("'+(par?st:'../assets/')+'botanical.webp");').replace(/<img class="specialty-backdrop".*?>/,'<img class="specialty-backdrop" src="'+st+'botanical.webp" alt="" width="1280" height="850" decoding="async">')
 .replace(/(<section class="services-section" id="services")[^>]*>/,'$1>').replace(/<div class="service-cover-art".*?<\/div>/,'')
 .replace(/<div class="hero-float hero-float--bottom">[\s\S]*?<\/div>/,'')
 .replace(/alt="A small shelf[^"]*"/,'alt="Homeopathy consultation materials"')
 .replace(/<section class="philosophy-section"[\s\S]*?<\/section>/,'').replace(/<section class="process-section"[\s\S]*?<\/section>/,guide(z))
 .replace(/<!-- =+ (CARE PHILOSOPHY|CONSULTATION JOURNEY|ABOUT|SERVICES).*?-->/g,'');
 const about=h.match(/<section class="about-section"[\s\S]*?<\/section>/)[0];
 h=h.replace(about,'').replace('<section class="services-section"',about+'\n\n  <section class="services-section"');
 if(!par){
 h=h.replace(/<button type="button" class="gallery-item" aria-label="Enlarge photograph [345]:[\s\S]*?<\/button>/g,'')
 .replace('Enlarge photograph 6:','Enlarge photograph 3:').replace('Practice gallery</h2>','Inside the practice</h2>')
 .replace('>Publications</span>','>Independent reading</span>').replace('North Bristol NHS Trust','North Bristol NHS · patient education')
 .replace('Homeopathy\n        </p>','Homeopathy · Example profile\n        </p>').replace('She listens',z.gender==='male'?'He listens':'She listens')
 .replace('>2003</strong>','>'+(2001+z.i%15)+'</strong>').replace('>0</strong>','>0</strong>');
 }else h=h.replace(/(<p class="expert-badge">[\s\S]*?<\/i>\s*)Homeopathy/,'$1{{speciality}}');
 }
 return h.replaceAll('data-image="assets/gallery-3.webp"','data-image="assets/gallery-6.webp"').replace(/[ \t]+\n/g,'\n').replace(/\n{4,}/g,'\n\n');
}
async function build(n,par){
 const z=edition(n),sfx=par?'-param':'',dir=root+z.slug+sfx,base=seed+sfx,assets=dir+'/assets/',from=seed+'/assets/';
 if(!par)brief(z);
 if(fs.existsSync(dir)&&!fs.existsSync(__dirname+'/'+n+'/owned'+sfx))throw Error('Existing destination '+dir);
 if(par)assert(fs.existsSync(__dirname+'/'+n+'/source/results.json'),'run source checks first');
 for(let d of ['assets','styles','script'])fs.mkdirSync(dir+'/'+d,{recursive:true});write(__dirname+'/'+n+'/owned'+sfx,dir);
 for(let f of ['index.html','privacy-policy.html','terms-of-service.html','myth-busters.html','sitemap.xml','robots.txt','llms.txt'])write(dir+'/'+f,page(z,f,par));
 for(let d of ['styles','script'])for(let f of fs.readdirSync(base+'/'+d)){
 let rel=d+'/'+f,t=read(base+'/'+rel);
 if(f==='practice.css')t=theme(z,read(seed+'/styles/practice.css'));
 if(f.endsWith('.css'))t=t.replaceAll('../assets/research-backdrop.jpg','../assets/botanical.webp').replaceAll('#083f48',z.brand).replaceAll('#913b28',z.accent).replaceAll('#0b323b',mix(z.brand,'#0e141b',.37)).replaceAll('#e6eced',mix(z.pop,'#ffffff',.59));
 write(dir+'/'+rel,t)}
 for(let f of ['styles/profile-qr.css','script/profile-qr.js'])fs.copyFileSync(qname+sfx+'/'+f,dir+'/'+f);
 for(let f of ['assistant.svg','favicon.svg','youtube-play.svg'])write(assets+f,read(from+f).replaceAll('#143cba',z.brand).replace('rotate(150','rotate('+z.i*13));
 write(assets+'globules.svg',globules(z));
 fs.copyFileSync(modules+'../hp-'+z.photo+'.webp',assets+'botanical.webp');
 await sharp(inv[z.room]).webp({quality:85}).toFile(assets+'practice-introduction.webp');
 let credits=`# Photography and artwork

[Photograph by ${photos[z.photo].author||'Unsplash contributor'}](${photos[z.photo].link}) · [Unsplash License](https://unsplash.com/license) · botanical.webp

Practice detail from the DigiDr Homeopathy project library, originally generated with OpenAI ImageGen, ${inv[z.room]}.

Original vector glass study for ${z.label}. The assistant, favicon and YouTube symbol use the shared project icon artwork.
`;
 if(!par){
 assert(inv[z.doc].includes('-'+z.gender+'/assets/doctor'));
 fs.copyFileSync(inv[z.doc],assets+'doctor-portrait.jpg');
 for(let j of [1,2,6])fs.copyFileSync(from+'gallery-'+j+'.webp',assets+'gallery-'+j+'.webp');
 const png=await qr.toBuffer('https://digidr.app/'+z.slug,{width:640,margin:4,errorCorrectionLevel:'M'});
 await sharp(png).webp({lossless:true}).toFile(assets+'profile-qr.webp');
 let imgs={};for(let f of ['doctor-portrait.jpg','profile-qr.webp'])imgs[f]='data:image/'+(f.includes('jpg')?'jpeg':'webp')+';base64,'+fs.readFileSync(assets+f).toString('base64');
 write(dir+'/script/profile-qr-local.js','// Local file export only.\\nwindow.qrPreviewImages = '.replace('\\n','\n')+JSON.stringify(imgs)+';\n');
 credits+=`
Fictional portrait from ${inv[z.doc]}. Illustrative gallery photographs from Homeopathy 34, files 1, 2 and 6. See the source folders for individual project credits. Names, dates and profile details are examples. The QR encodes the proposed public profile URL.
`}
 write(assets+'IMAGE-CREDITS.md',credits);
 return dir;
}
module.exports={build,edition,modules,root,font};
if(require.main===module)build(+process.argv[2],process.argv[3]==='param').then(console.log)
