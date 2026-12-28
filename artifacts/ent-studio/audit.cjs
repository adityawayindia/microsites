const fs=require('fs'),{root,edition,modules}=require('./build.cjs'),cheerio=require(modules+'cheerio'),Mustache=require(modules+'mustache'),read=f=>fs.readFileSync(f,'utf8').replaceAll('\r',''),write=(f,t)=>fs.writeFileSync(f,t),crypto=require('crypto');
const max=+(process.argv[2]||53),rows=[],seen=new Map();
const faqScript=read('scripts/audit-faqs.cjs').replace("path.resolve(__dirname, '..')","path.resolve(__dirname, '../..')").replace('22_Specialities','25_Specialities').replace('Object.keys(bank).length,22','Object.keys(bank).length,25').replace("mapping[category]","mapping[category.split(' (')[0]]").replace("process.argv.includes('--write')","false").replace('walk(root);',`for(let n=24;n<=${max};n++)audit(path.join(root,'ENT (22)',require('./editions.cjs')(n).slug,'index.html'));`).replace('extractedSpecialties:22, extractedSets:132, extractedFaqs:792','extractedSpecialties:25, extractedSets:150, extractedFaqs:900').replace("path.join(root,'faq-audit.json')","path.join(__dirname,'faq-audit.json')");
write(__dirname+'/ent-faq-audit.cjs',faqScript);require('./ent-faq-audit.cjs');
const faq=require('./faq-audit.json').rows;
const pages=['index','myth-busters','privacy-policy','terms-of-service'],errors=[];
for(let n=24;n<=max;n++)for(let par of [false,true]){
 let z=edition(n),dir=root+z.slug+(par?'-param':'')+'/',tag=n+(par?'-param':''),record={tag,checks:[],issues:[]},check=(ok,line)=>{if(ok)record.checks.push(line);else{record.issues.push(line);errors.push(tag+' '+line)}};
 let files=pages.map(f=>read(dir+f+'.html')),html=files.join('\n');
 check(!/homeopath|BHMS|botanical\.webp|globules|nikhil[. ]joshi|NCCIH|herbal medicine|mortar-pestle/i.test(html),'ENT content');
 check(['robots.txt','sitemap.xml','llms.txt','assets/IMAGE-CREDITS.md','script/profile-qr.js','script/specialty-myths.js','styles/chatbot.css'].every(f=>fs.existsSync(dir+f)),'Inventory');
 check(files.every(h=>h.includes("clarity(")&&h.includes('analytics.js')&&h.includes('fonts.googleapis.com')&&h.includes('font-awesome/')&&h.includes('rel="canonical"')&&h.includes('property="og:image"')),'SEO, Clarity, analytics and CDNs');
 check(new Set(files.map(h=>h.match(/<title>(.*?)<\/title>/)?.[1])).size===4,'Distinct page titles');
 check(files.slice(0,2).every(h=>h.includes('data-profile-share')&&h.includes('data-profile-call')&&h.includes(par?'data-profile-whatsapp':'whatsapp-share is-disabled')&&h.includes('data-qrcode')&&h.includes('openBookingBtn')&&h.includes('consentCheckbox')),'Rail and booking');
 check(files.slice(2).every(h=>h.includes('blog-detail-back-link')&&h.includes('legal-page')&&h.includes(par?'{{date}}':'[Insert Date]')),'Legal header and dates');
 check(files.every(h=>h.includes('footer-disclaimer')&&h.includes('visitorCount')&&h.includes('footer-social')),'Footer');
 check(files.every(h=>![...h.replace(/<!--[\s\S]*?-->/g,'').matchAll(/<img\b[^>]*>/g)].some(x=>!/\balt=/.test(x[0]))),'Image alternatives');
 let baseline=par?'Homeopathy (27)/microsite-homeopathy-35-male-param/':'Homeopathy (27)/microsite-homeopathy-35-male/';
 const prose=h=>cheerio.load(h)('main').text().replace(/\s+/g,' ').trim();
 check(pages.slice(2).every((p,i)=>prose(read(baseline+p+'.html')).replaceAll('Nikhil Joshi',z.name).replaceAll('nikhil.joshi',z.name.toLowerCase().replace(' ','.')).replaceAll('BHMS','MBBS, MS (ENT)').replaceAll('Joshi Consultation Rooms',z.name.split(' ')[1]+' Consultation Rooms').replaceAll('Homeopathic Physician','ENT Specialist')===prose(files[i+2])),'Legal prose matches shared copy');
 if(par){
 files.forEach(h=>Mustache.parse(h));
 check(['images','doctorfaq','services','researchpaper','doctoryoutube'].every(k=>files[0].split('{{#'+k+'}}').length===(k==='researchpaper'?4:2)),'Single content loops and two research navigation checks');
 check(!/src="(?:\.\/)?assets\/|href="(?:\.\/)?assets\//.test(html),'Hosted template assets')
 }else{
 let row=faq[n-24];check(row.status==='matches-pdf'&&row.set===(n-1)%6+1&&!row.commentedOut,'PDF set '+row.set);
 for(let file of ['soundscape.webp','practice-introduction.webp','doctor-portrait.jpg','ent-instrument.webp','engraving.svg']){
 let digest=crypto.createHash('sha256').update(fs.readFileSync(dir+'assets/'+file)).digest('hex');
 check(!seen.has(digest),'Unique '+file);seen.set(digest,file)}
 check(['soundscape.webp','practice-introduction.webp','ent-instrument.webp','engraving.svg'].every(f=>fs.readFileSync(dir+'assets/'+f).equals(fs.readFileSync(root+z.slug+'-param/assets/'+f))),'Paired artwork');
 check(read(dir+'styles/practice.css')===read(root+z.slug+'-param/styles/practice.css'),'Paired design rules');
 }
 rows.push(record)
}
write(__dirname+'/static.json',JSON.stringify(rows,null,1));console.log(rows.length,'versions',errors.length,'issues',errors.slice(0,12));
