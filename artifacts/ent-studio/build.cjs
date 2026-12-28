const fs=require('fs'),assert=require('assert/strict'),{modules,font}=require('../homeopathy-35-64/build.cjs'),{style,object}=require('./identity.cjs'),edition=require('./editions.cjs'),inv=require('./inventory.json'),content=require('./content.cjs'),sharp=require(modules+'sharp'),qr=require(modules+'qrcode'),{structural,services,contact,mix}=require('./design.cjs'),refs=require('./references.json');
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r',''),write=(f,t)=>fs.writeFileSync(f,t),root='ENT (22)/',seed='Homeopathy (27)/microsite-homeopathy-35-male',ent=root+'microsite-ent-23-female/',ex=read(ent+'index.html'),esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function brief(z){
const {n,i}=z,o=n>24?edition(n-1):null;
write(__dirname+'/'+n+'/design.md',`# Dr. ${z.name} · ${z.label}

A fictional ENT profile for patients preparing to talk about ${z.guide.toLowerCase()}. The prompt “${z.question}” makes it easier to bring a concrete observation to the visit. ${z.title} sets the name against quieter ${z.body} profile details. ${z.brand} anchors headings and panels, ${z.pop} shapes the light through the glass and ${z.accent} identifies primary actions. An asymmetric listening study with ${8+i%6} layered ${['loops','bars','petals','rings','frames'][i%5]} sits at the portrait edge. The frame uses ${z.frame}. The phone layout separates the name and portrait from the facts and gives the mode labels room to wrap.

Viewed 28 December 2026. [Awwwards health collection](${refs[4]}) informed the change of pace from the hero to the service index. [Otiva](${refs[6]}) informed the early introduction of an ear care image. [Behance family clinic concept](${refs[5]}) informed the visible clinician and simple list of concerns, based on its project description. ${['[AirPods]('+refs[7]+') inspired the translucent foreground object and separation from its backdrop.','[Stripe Press]('+refs[11]+') inspired the split between a prominent title and compact data.','[Sonova]('+refs[10]+') informed the broad colour field and delicate sound imagery.'][i%3]} Reference captures at 1440 and 375 in the parent folder include Ruia, Dr. Arunoday Mondal, ENT 23 and Homeopathy 35. The latter supplies the interaction shell. Behance blocked the screenshot.

| Area | ENT ${n-1} | ENT ${n} |
|---|---|---|
| Profile rows | ${o?.areas||'portrait beside heading and facts, stats below'} | ${z.areas} at ${z.tracks} |
| About | ${o?structural[o.about].join(' / '):'side-by-side introduction'} | ${structural[z.about].join(' / ')} |
| Services | ${o?services[o.service]:'image study beside services'} | ${services[z.service]} |
| Contact | ${o?contact[o.contact]:'contact information and action'} | ${contact[z.contact]} |

T title, P portrait, I information, S statistics, L social, B booking. Spaces separate rows. See verification.md for observed results.
`)}
const gallery=['Sunlight in a clinic waiting area','Wooden tongue depressors','A doctor examining a patient’s throat'];
function page(z,f,par){
const {name,slug,n,question,guide,i}=z,{lead,intro,items,steps,faq}=content(z);
let h=read(seed+(par?'-param':'')+'/'+f);
if(!par){
for(const id of ['research-papers','heart-videos']){let re=new RegExp('<section [^>]*id="'+id+'"[^>]*>[\\s\\S]*?</section>');h=h.replace(re,()=>ex.match(re)[0])}
let q=0,a=0,t=0,g=0;
h=h.replace(/(<div class="read-more-content">\s*<p>)[\s\S]*?<\/p>/,'$1'+intro+'</p>')
.replace(/(<article class="service-card">[\s\S]*?<h3>).*?<\/h3>\s*<p>.*?<\/p>/g,(_,p)=>p+items[t][0]+'</h3>\n          <p>'+items[t++][1]+'</p>')
.replace(/(class="faq-question">\s*<span>).*?<\/span>/g,(_,p)=>p+esc(faq[q++][0])+'</span>')
.replace(/(class="faq-answer-inner"><p>).*?<\/p>/g,(_,p)=>p+esc(faq[a++][1])+'</p>')
.replace(/(<i data-question="[^"]*" data-answer="[^"]*"><\/i>)+/g,()=>faq.map(([q,a])=>'<i data-question="'+esc(q)+'" data-answer="'+esc(a)+'"></i>').join(''))
.replace(/<button type="button" class="gallery-item"[\s\S]*?<\/button>/g,p=>{let alt=gallery[g++];return p.replace(/(Enlarge photograph \d: )[^"]+/,'$1'+alt).replace(/alt="[^"]+"/,'alt="'+alt+'"')})
.replace('>2001</strong>','>'+(1998+(i*7)%17)+'</strong>');
if(f==='index.html')assert.deepEqual([q,a,t,g],[6,6,6,3])}
h=h.replaceAll('microsite-homeopathy-35-male',slug).replaceAll('Nikhil Joshi',name).replaceAll('nikhil.joshi',name.toLowerCase().replace(' ','.')).replaceAll('Joshi Consultation Rooms',name.split(' ')[1]+' Consultation Rooms')
.replaceAll('Homeopathy: What You Need To Know','Hearing aids for mild to moderate hearing loss in adults')
.replaceAll('Homeopathy consultations with time to listen, ask questions and review your history.',lead)
.replaceAll('Homeopathy is just another name for herbal medicine.','Cotton buds are the safest way to remove earwax.')
.replaceAll('Homeopathy consultation materials',z.room===8?'A clinician examining an ear':'')
.replaceAll('Homeopathic Physician','ENT Specialist').replaceAll('homeopathic physician','ENT specialist').replaceAll('Homeopathy','ENT').replaceAll('homeopathy','ent').replaceAll('BHMS','MBBS, MS (ENT)').replaceAll('fa-mortar-pestle','fa-ear-listen')
.replaceAll('globules.svg','resonance.svg').replaceAll('botanical.webp','soundscape.webp').replaceAll('hm35-6','ent'+n+'-1').replace(/https:\/\/fonts.googleapis.com\/css2\?[^"]+/g,font(z))
.replace(/<h2 id="guide-title">[\s\S]*?<\/ol>/,()=>'<h2 id="guide-title">'+guide+'</h2><p>'+question+'</p></div>\n      <ol class="guide-list">\n'+steps.map(([a,b])=>'        <li><h3>'+a+'</h3><p>'+b+'</p></li>').join('\n')+'\n      </ol>');

if(f==='index.html')h=h.replace('</body>','<script defer src="'+(par?'{{path}}':'.')+'/script/depth.js"></script></body>');
return f==='index.html'?require('./kickers.cjs').home(h):h}
async function build(n,par){
let z=edition(n),s=par?'-param':'',dir=root+z.slug+s,base=seed+s,art=__dirname+'/'+n,assets=dir+'/assets/';
fs.mkdirSync(art,{recursive:true});if(!par)brief(z);
if(fs.existsSync(dir)&&!fs.existsSync(art+'/owned'+s))throw Error('Existing site '+dir);
if(par)assert(fs.existsSync(art+'/source/results.json'));
write(art+'/owned'+s,dir);
for(let d of ['script','styles','assets'])fs.mkdirSync(dir+'/'+d,{recursive:true});
for(let f of ['index.html','privacy-policy.html','terms-of-service.html','myth-busters.html','sitemap.xml','robots.txt','llms.txt'])write(dir+'/'+f,page(z,f,par));
for(let d of ['script','styles'])for(let f of fs.readdirSync(base+'/'+d)){
if(f==='profile-qr-local.js')continue;
let t=f==='practice.css'?style(z):f==='specialty-myths.js'?require('./speaker.cjs')(read(ent+'script/digidr-ent-myths.js')):read(base+'/'+d+'/'+f);
if(f==='practice.css')t=require('./kickers.cjs').theme(t,n);
if(f==='specialty-myths.js')t=require('./kickers.cjs').myths(t);
if(f!=='practice.css'&&d==='styles')t=t.replaceAll('#10514b',z.brand).replaceAll('#b23f27',z.accent).replaceAll('#c2ede3',z.pop).replaceAll('#0e2b2d',mix(z.brand,'#0e141b',.37));
write(dir+'/'+d+'/'+f,t.replaceAll('botanical.webp','soundscape.webp').replaceAll('homeopathy','ent'))}
write(dir+'/script/depth.js',`(() => {
  const frame = document.querySelector('.hero-visual');
  if (!frame) return;
  const allowed = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
  frame.addEventListener('pointermove', e => {
    if (!allowed.matches) return;
    const r = frame.getBoundingClientRect();
    frame.style.setProperty('--tilt', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg');
    frame.style.setProperty('--rise', (.5 - (e.clientY - r.top) / r.height) * 7 + 'deg');
  });
  frame.addEventListener('pointerleave', () => {
    frame.style.removeProperty('--tilt');
    frame.style.removeProperty('--rise');
  });
})();
`);
for(let f of ['assistant.svg','favicon.svg','youtube-play.svg'])write(assets+f,read(seed+'/assets/'+f).replaceAll('#10514b',z.brand).replaceAll('#143cba',z.brand).replace('<svg ','<svg aria-label="'+z.label+'" '));
write(assets+'resonance.svg',object(z));write(assets+'engraving.svg',object(z,true));
let credits='# '+z.label+'\n\nOriginal vector sound study. Profile and media controls use the shared DigiDr symbols. Clinical still lifes are project illustrations from the ENT image library. See each original IMAGE-SOURCES.txt for provenance.\n\n';
for(let [k,file] of [[z.photo,'soundscape.webp'],[z.room,'practice-introduction.webp']]){await sharp(inv[k].p).webp({quality:87}).toFile(assets+file);credits+=file+' from '+inv[k].p+' '+(inv[k].credits||'')+'\n\n'}
if(!par){
assert(inv[z.doc].p.includes('-'+z.gender+'/'));
await sharp(inv[z.doc].p).jpeg({quality:91}).toFile(assets+'doctor-portrait.jpg');
credits+='Example doctor from '+inv[z.doc].p+'. Names, dates and clinical profiles are fictional. QR encodes the proposed profile address.\n\n[Gallery photography under the Pexels licence](https://www.pexels.com/license/)\n\n';
[1,2,6].forEach((j,i)=>{fs.copyFileSync(ent+'assets/photo-'+(i+1)+'.webp',assets+'gallery-'+j+'.webp');credits+=read(ent+'assets/PHOTO-CREDITS.md').split('\n').find(x=>x.includes('photo-'+(i+1)+'.webp')).replace('photo-'+(i+1),'gallery-'+j)+'\n'});
await sharp(await qr.toBuffer('https://digidr.app/'+z.slug,{width:640,margin:4,errorCorrectionLevel:'M'})).webp({lossless:true}).toFile(assets+'profile-qr.webp');
let imgs={};for(let f of ['doctor-portrait.jpg','profile-qr.webp'])imgs[f]='data:image/'+(f.includes('jpg')?'jpeg':'webp')+';base64,'+fs.readFileSync(assets+f).toString('base64');
write(dir+'/script/profile-qr-local.js','// Local file export only.\nwindow.qrPreviewImages = '+JSON.stringify(imgs)+';\n')}
write(assets+'IMAGE-CREDITS.md',credits);await require('./heroes.cjs')(n,par);return dir}
module.exports={build,edition,root,modules,font};
