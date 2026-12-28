const fs=require('fs'),proof=require('./driver.cjs'),{edition,root,modules}=require('./build.cjs'),sharp=require(modules+'sharp');
let alt=fs.readFileSync(__dirname+'/optical.cjs','utf8').replace(/for\(let w of \[320,[\s\S]*?await ready\(p,'index','book'\);/,"await ready(p,'index','book');").replace('await size(p,w,11500);await p.evaluate(()=>document.fonts.ready);await wait(135);',`await size(p,w,10800);
 await p.evaluate(async()=>{for(let pic of document.images)if(pic.src)pic.loading='eager';await Promise.all([...document.images].filter(t=>t.src).map(t=>t.decode().catch(()=>{})));await document.fonts.ready;scrollTo(0,0)});await wait(850);`).replace("let old=extra?.samples?.find(x=>x.w===w);","let old=json('optical').samples.find(x=>x.w===w);")
.replace("&&!fs.existsSync(__dirname+'/'+z.n+'/patch.css')","").replace("let img=await sharp(shot).removeAlpha().raw().toBuffer(),readings=[];","let {data:img,info}=await sharp(shot).removeAlpha().raw().toBuffer({resolveWithObject:true}),readings=[];if(info.width!==w||info.height!==data.height||info.channels!==3)throw Error(JSON.stringify(info));").replace("if(readings[0]?.ratio<4.5){","if(readings[0]?.ratio<4.5){fs.writeFileSync(out+'/debug'+w+'.png',shot);")
fs.writeFileSync(__dirname+'/retry.cjs',alt);
const code=fs.readFileSync(__dirname+'/check.cjs','utf8').replace("require('./survey.cjs')","require('./closing.cjs')").replace("if(process.env.HOME_SURVEY)for","if(false)for");
fs.writeFileSync(__dirname+'/closing-context.cjs',code);
const {review,chromium}=require('./closing-context.cjs');
process.env.HOME_SURVEY='1';
async function board(k){
let c=[];for(let j=0;j<5;j++)for(let [i,v]of ['source','param'].entries())for(let [t,w]of [320,375].entries()){
 let left=i*509+(t?235:0),top=j*116;
 c.push({input:await sharp(__dirname+'/'+(k+j)+'/'+v+'/actions-'+w+'.jpg').resize({width:t?271:231}).toBuffer(),top,left})}
await sharp({create:{width:1018,height:580,channels:3,background:'white'}}).composite(c).jpeg({quality:85}).toFile(__dirname+'/phone-'+k+'.jpg')}
(async()=>{let browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu','--disable-background-networking','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
try{for(let n of process.argv.slice(2).flatMap(s=>{let [a,b]=s.split('-').map(Number);return Array.from({length:(b||a)-a+1},(_,i)=>a+i)})){
let z=edition(n),here=__dirname+'/'+n+'/';
while(!fs.existsSync(here+'param/optical.json'))await new Promise(r=>setTimeout(r,1500));
for(let par of [false,true]){
try{await review(browser,z,par,root+z.slug+(par?'-param':''))}catch(e){console.log('Review error',n,par,e.message.slice(0,200))}
}
await proof(n).catch(e=>console.log(n,e.message));
if(n%5===3)await board(n-4).catch(e=>console.log('board',n,e.message));
}}finally{await browser.close()}})()
