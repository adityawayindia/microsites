const fs=require('fs'),{root,edition}=require('./build.cjs'),{direction}=require('./heroes.cjs'),path=require('path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),save=(f,s)=>fs.writeFileSync(path.join(__dirname,f),s);
function update(){
let r=read('report.cjs');
if(!r.includes('const design=direction')){
r=r.slice(0,r.indexOf('const fixes='))+"const {direction}=require('./heroes.cjs');\nconst fixes={};\n"+r.slice(r.indexOf('let summary='));
r=r.replace("let evidence='',hero=read(base+'design.md');",`const design=direction(z);
 fixes[n]='The '+design.name+' illustration has a separate area beside the clinical information. The portrait remains clear of ornaments.';
 let evidence='',hero=read(base+'design.md');
 hero+='\\n## Revised profile\\n\\n'+link('Desktop, tablet and phone comparison','hero.jpg')+' · '+link('Artwork and prompts','../artwork.md')+'\\n\\nThe revised profile follows the supplied Dr. Anil Banerjee composition. The profile checks below cover the current design. Earlier navigation, dialog, secondary page, accessibility and colour records describe the initial build.\\n';`)
.replace("z.areas+' with a distinct portrait silhouette'","design.frame+' with a '+design.share+'% portrait column'")
.replace("'param/empty-375.jpg'","'param/hero-empty-375.jpg'").replace("'param/long-320.jpg'","'param/hero-long-375.jpg'")
.replace("const all=[...r.results,...(deep?.results||[])]","const panel=load(dir+'heroes.json');\n if(panel)record(pre+'Updated hero',panel.results.every(x=>x.pass)&&!panel.errors.length,link('New measurements',part+'/heroes.json')+' · '+link('Three sizes','hero.jpg'),'Portrait sizing, illustration clearance and consultation label contrast');\n const all=[...r.results,...(deep?.results||[]),...(panel?.results||[])]")
.replace('This is a local visual and functional review.', 'The [profile revision](heroes.md) covers the current hero layout. Other checks and their counts include earlier local test runs.');
save('report.cjs',r);
}
let c=read('catalog.cjs');
if(!c.includes('value="hero"')){
c=c.replace('<option value="proof">','<option value="source/portrait-768">Tablet source</option><option value="source/portrait-375">Phone source</option><option value="hero">Hero comparison</option><option value="proof">')
.replace('src="${n}/proof.jpg" alt="Side-by-side design and state previews"','src="${n}/hero.jpg" alt="Source above the rendered profile on desktop, tablet and phone"')
.replace('href="${n}/proof.jpg"','href="${n}/hero.jpg"')
.replace('<nav><a href="${n}/verification.md"', '<nav><a href="${n}/proof.jpg" target="_blank">Whole site</a><a href="${n}/verification.md"')
.replace('${z.guide}</p>','${z.guide} · ${require("./heroes.cjs").direction(z).name}</p>')
.replace('</style>', '.preview img[src$="hero.jpg"]{aspect-ratio:958/610;object-fit:contain}.preview img[src$="portrait-375.jpg"]{object-fit:contain;aspect-ratio:375/1350}</style>');
save('catalog.cjs',c);
}
}
update();
let report='# ENT hero revisions\n\nThe supplied Dr. Anil Banerjee screenshot sets the order of the portrait, profile details, actions, statistics and social links. Each illustration appears beside the text. The standalone appointment action follows the original availability rules. The populated examples use local data and synthetic booking IDs.\n\n[Gallery](index.html) · [Artwork and prompts](artwork.md)\n\nLocal Chrome checks include six full page widths from 320 to 1900 pixels, intermediate layout checks, portrait sizing, CDN font loading, action sizes, appointment opening and the services link. Templates also use empty and long records. Each comparison places the source above its template at 1440, 768 and 375 pixels. Production services and physical devices were outside this review.\n\n| Site | Composition | Artwork | Standalone | Template | Comparison |\n|---|---|---|---|---|---|\n';
let count=0,errors=[],sites=0,sampled=0,minimum=Infinity,wraps=[],tiles=[];
for(let n=24;n<=53;n++){
 let z=edition(n),d=direction(z),results=[],complete=true;
 for(let part of ['source','param']){
 let f=n+'/'+part+'/heroes.json';
 if(!fs.existsSync(path.join(__dirname,f))){complete=false;break}
 let log=JSON.parse(read(f)),why=log.results.filter(x=>!x.pass).map(x=>x.error).concat(log.errors);
 let col=n+'/'+part+'/hero-contrast.json',tile=n+'/'+part+'/tiles.json';
 if(fs.existsSync(path.join(__dirname,tile)))tiles.push([n,part,read(tile)]);
 if(fs.existsSync(path.join(__dirname,col))){
 let stat=JSON.parse(read(col));sampled++;
 if(stat.wraps.length)wraps.push([n,part,stat.wraps]);
 why.push(...stat.issues,...stat.errors);
 minimum=Math.min(minimum,...stat.samples.flatMap(x=>x.rows.map(y=>y.ratio)))
 }
 for(let w of [320,375,768,1024,1440,1900]){
 let m=JSON.parse(read(n+'/'+part+'/index-'+w+'.json'));
 for(let [el,box]of m.boxes)if(el==='hero-portrait'&&(box[3]<225||box[2]<170))why.push('missing portrait '+w)
 }
 if(why.length)errors.push([n,part,...why]);
 count+=log.results.length;
 results.push('['+(why.length?'Review':'Pass')+']('+f+')')
 }
 if(!complete)continue;
 sites++;
 const brief=read(n+'/design.md').replace(/^T title, P portrait,.*$/m,'See [verification.md](verification.md) for measurements and [the revised profile](hero.jpg) for the source and rendered layouts.');
 save(n+'/design.md',brief);
 report+=`| ${n} · ${z.name} | ${d.frame} | ${d.name} | ${results.join(' | ')} | [Review](${n}/hero.jpg) |\n`;
}
console.log(sites,count,errors.length,JSON.stringify(errors).slice(0,650),{sampled,minimum,wraps,tiles});
report+='\n'+count+' automated checks across '+sites+' pairs. Profile text contrast was sampled in '+sampled+' versions, with a minimum ratio of '+minimum+' to 1. Per-site reports link to the measurements.\n';
if(sites===30){save('heroes.md',report);require('./catalog.cjs');require('./report.cjs')}
