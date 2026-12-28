const fs=require('fs'),{root,edition,modules}=require('./build.cjs'),{plans}=require('./variations.cjs'),sharp=require(modules+'sharp');
const assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f)),keys=new Set();
(async()=>{
const rows=[],issues=[];
for(const [n,frame,profile,lower,note] of plans){
 const z=edition(n),base=__dirname+'/'+n+'/',pair=root+z.slug,parts=['source','param'];
 if(n<+process.argv[2]||n>+process.argv[3])continue;
 const one=read(pair+'/styles/practice.css'),two=read(pair+'-param/styles/practice.css');
 assert.equal(one,two);const css=one.split('/* Profile arrangement */')[1];
 assert(css&&!keys.has(css),z.name+' reused composition');keys.add(css);
 const pictures=[],checks=[],current=fs.existsSync(base+'widths.jpg')&&fs.statSync(base+'widths.jpg').mtimeMs>fs.statSync(base+'hero.jpg').mtimeMs;
 for(let [i,part] of parts.entries()){
 let dir=base+part+'/';
 const tests=json(dir+'heroes.json'),tones=json(dir+'hero-contrast.json');
 if(!tests.results.every(x=>x.pass)||tests.errors.length||tones.errors.length||tones.issues.length||tones.wraps.length)issues.push([n,part,tests.results.filter(x=>!x.pass),tones.issues,tones.wraps]);
 let view=[];
 for(const w of [320,375,768,1024,1440,1900]){
 const file=dir+'index-'+w,x=json(file+'.json');
 let h=x.sections.find(s=>s[0]==='home')[1],boxes=x.boxes;
 let rect=k=>boxes.find(([key])=>key===k)?.[1],photo=rect('hero-portrait'),panel=rect('ent-profile'),social=rect('social-links');
 if(photo[2]<186||photo[3]<245||x.doc>w+1||x.broken.length||x.leftovers||!panel||!social)issues.push([n,part,w,'dimensions']);
 for(let [k,b]of boxes.filter(b=>['hero-stat-box','social-links','hero-tools','hero-portrait','ent-profile'].includes(b[0])))if(b[0]<-1||b[0]+b[2]>w+1)issues.push([n,part,w,k]);
 const stats=boxes.filter(b=>b[0]==='hero-stat-box').map(b=>b[1]).concat([social]);
 stats.forEach(([x,y,width,height],k)=>stats.slice(k+1).forEach(([a,b,c,d])=>{if(Math.min(x+width,a+c)-Math.max(x,a)>2&&Math.min(y+height,b+d)-Math.max(y,b)>2)issues.push([n,part,w,'intersecting figures'])}));
 view.push({w,photo,panel,stats,actions:rect('hero-tools'),screenshot:'index-'+w+'.jpg'});
 }
 checks.push({edition:part,date:tests.date,browser:tests.browser,view});
 if(!current)for(let [w,x,a] of [[1900,0,417],[1024,420,305],[320,728,76]]){
 const h=json(dir+'index-'+w+'.json').sections.find(s=>s[0]==='home')[1];
 const input=await sharp(fs.readFileSync(dir+'index-'+w+'.jpg')).extract({left:0,top:0,width:w,height:h[1]+h[3]}).resize(a,262,{fit:'contain',position:'top',background:'#edf1f4'}).jpeg({quality:91}).toBuffer();
 pictures.push({input,top:i*264,left:x})
 }
 }
 if(!current)await sharp({create:{width:804,height:526,channels:3,background:'#dde2e5'}}).composite(pictures).jpeg({quality:92}).toFile(base+'widths.jpg');
 fs.writeFileSync(base+'arrangement.json',JSON.stringify({name:z.name,n,note,checks},null,1));
 rows.push(' | '+n+' | '+note+' | [Desktop, tablet and phone]('+n+'/hero.jpg) · [Wide, compact and narrow]('+n+'/widths.jpg) · [Measurements]('+n+'/arrangement.json) |')
}
console.log(rows.length,'distinct arrangements',JSON.stringify(issues).slice(0,1100));
if(rows.length===30)fs.writeFileSync(__dirname+'/arrangements.md','# ENT profile variations\n\n[Browse the collection](index.html) · [Verification](heroes.md)\n\nThe portrait and profile keep their original order. Each comparison shows the standalone page above the template with example data. The first sheet uses 1440, 768 and 375 CSS pixels. The second uses 1900, 1024 and 320.\\n\\n| Site | Detail | Comparison |\\n|---|---|---|\\n'.replaceAll('\\n','\n')+rows.join('\n')+'\n')
})().catch(e=>{console.error(e);process.exitCode=1})
