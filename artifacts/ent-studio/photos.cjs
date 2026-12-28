const fs=require('fs'),sharp=require('C:/Users/Lenovo/AppData/Local/Temp/hp-review/node_modules/sharp'),hash=require('crypto'),seen=new Set,images=[];
(async()=>{for(let base of ['ENT (22)','Homeopathy (27)'])for(let f of fs.readdirSync(base).filter(f=>/-(?:fe)?male$/.test(f)).sort((a,b)=>parseInt(a.split('-')[2])-parseInt(b.split('-')[2]))){
let dir=base+'/'+f+'/assets/';
if(!fs.existsSync(dir))continue;
for(let file of fs.readdirSync(dir).filter(x=>/^(doctor[-\d]|hero-ent|about-ent|about-study|service-study|philosophy-ent|photo-\d)/.test(x)&&/\.(webp|jpg|png)$/.test(x)&&(!base.startsWith('H')||x.startsWith('doctor')))){
let p=dir+file,k=hash.createHash('sha256').update(fs.readFileSync(p)).digest('hex');if(seen.has(k))continue;seen.add(k);
let credits=fs.existsSync(dir+'PHOTO-CREDITS.md')?fs.readFileSync(dir+'PHOTO-CREDITS.md','utf8').split('\n').find(x=>x.includes(file)):'';
images.push({p,credits})}}
fs.writeFileSync(__dirname+'/inventory.json',JSON.stringify(images,null,1));
let comps=[];for(let [i,{p}] of images.entries()){let top=Math.floor(i/12)*85,left=i%12*92;comps.push({input:await sharp(p).resize(91,68,{fit:'contain'}).toBuffer(),top,left},{input:Buffer.from('<svg width="92" height="17"><text x="1" y="14" font-size="14">'+i+' '+(p.includes('-female/')?'F':'M')+'</text></svg>'),top:top+68,left})}
await sharp({create:{width:1104,height:85*Math.ceil(images.length/12),channels:3,background:'#fff'}}).composite(comps).jpeg().toFile(__dirname+'/inv.jpg')})();
