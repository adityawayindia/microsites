const fs=require('fs'),{edition,root,modules}=require('./build.cjs'),sharp=require(modules+'sharp'),assert=require('assert/strict');
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f)),files=__dirname+'/';
let titles=[];
const check=async(n)=>{
 const z=edition(n),site=root+z.slug,dir=files+n+'/',art=require('./heroes.cjs').direction(z).name,summary=[];
 if(!fs.existsSync(dir+'param/compact.jpg'))return;
 assert(!/headphones/i.test(art));
 assert(fs.readFileSync(site+'/assets/ent-instrument.webp').equals(fs.readFileSync(site+'-param/assets/ent-instrument.webp')));
 const shots=[],results=[];
 for(const [i,key] of ['source','param'].entries()){
 const d=dir+key+'/',qa=json(d+'heroes.json'),short=qa.results.find(x=>x.label.startsWith('Compact desktop'));
 if(!short)return;
 const profile=short.evidence?.['.ent-profile'],stats=short.evidence?.['.ent-strip'];
 if(!short.pass||!profile||!stats)console.log(n,key,short.error);
 const info={n,key,art,profile:profile?.[1],bottom:stats?.[2],phone:json(d+'index-375.json').sections.find(x=>x[0]==='home')[1][3],desktop:json(d+'index-1440.json').sections.find(x=>x[0]==='home')[1][3]};
 results.push(info);summary.push('['+info.profile+' / '+info.bottom+']('+n+'/'+key+'/compact.jpg)');
 for(const [w,x,width] of [['compact',0,542],['portrait-768',544,271],['portrait-375',817,88]]){
 shots.push({left:x,top:i*263,input:await sharp(d+w+'.jpg').resize(width,260,{fit:'contain',position:'top',background:'#e9eef3'}).jpeg({quality:90}).toBuffer()})
 }
 }
 await sharp({create:{width:905,height:524,channels:3,background:'#dde4ed'}}).composite(shots).jpeg({quality:90}).toFile(dir+'compact-pair.jpg');
 titles.push('| '+n+' · '+z.name+' | '+art+' | '+summary.join(' | ')+' | [Screens]('+n+'/compact-pair.jpg) |');
 return results
};
(async()=>{
 if(process.argv[2]==='media'){
 const tiles=[];
 for(let n=24;n<=53;n++){
 const d=root+edition(n).slug+'/assets/';
 for(let [i,f] of ['soundscape.webp','practice-introduction.webp'].entries()){
 tiles.push({left:((n-24)%5*2+i)*120,top:Math.floor((n-24)/5)*90,input:await sharp(d+f).resize(118,86,{fit:'contain'}).jpeg().toBuffer()})
 }}
 await sharp({create:{width:1200,height:540,channels:3,background:'#eee'}}).composite(tiles).jpeg().toFile(files+'supporting-media.jpg');return
 }
 const rows=[];
 for(const n of process.argv[2]?process.argv.slice(2).map(Number):Array.from({length:30},(_,i)=>24+i)){
 let result=await check(n);if(result)rows.push(...result)
 }
 for(let key of ['profile','bottom','phone','desktop'])console.log(key,Math.min(...rows.map(x=>x[key])),Math.max(...rows.map(x=>x[key])));
 if(rows.length===60){
 fs.writeFileSync(files+'compact.json',JSON.stringify(rows,null,1));
 fs.writeFileSync(files+'compact.md','# Compact ENT profiles\n\n[Open the gallery](index.html) · [Artwork and generation prompts](artwork.md) · [Verification](heroes.md)\n\nThe values show the profile panel height and the bottom edge of the statistics row in CSS pixels at a 1520 × 728 viewport. The standard example records fit in the first screen. Longer records can extend the layout. The comparison shows the standalone page above the template on a short desktop, tablet and phone.\n\n| Practice | Illustration | Source | Template | Comparison |\n|---|---|---|---|---|\n'+titles.join('\n')+'\n')
 }
})().catch(e=>{console.error(e);process.exitCode=1})
