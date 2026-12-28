const fs=require('fs'),proof=require('./driver.cjs'),{edition,root}=require('./build.cjs'),finish=require('./finish.cjs');
const {review,chromium}=require('./quality-check.cjs');
process.env.HOME_DEEP='1';
(async()=>{let browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
try{for(let n of process.argv.slice(2).flatMap(s=>{let [a,b]=s.split('-').map(Number);return Array.from({length:(b||a)-a+1},(_,i)=>a+i)})){
let z=edition(n),here=__dirname+'/'+n+'/';
while(!fs.existsSync(here+'proof.jpg'))await new Promise(r=>setTimeout(r,2000));
if(n<=30)finish(n);
let patch=here+'patch.css';
if(fs.existsSync(patch))for(let file of [here+'adjust.css',...[false,true].map(p=>root+z.slug+(p?'-param':'')+'/styles/practice.css')])fs.writeFileSync(file,fs.readFileSync(file,'utf8').split('/* Optical corrections */')[0].trimEnd()+'\n/* Optical corrections */\n'+fs.readFileSync(patch,'utf8'));
for(let par of [false,true]){
try{await review(browser,z,par,root+z.slug+(par?'-param':''))}catch(e){console.log('Review error',n,par,e.message.slice(0,200))}
}
await proof(n).catch(e=>console.log(n,e.message));fs.writeFileSync(here+'reviewed.log',new Date().toISOString());
}}finally{await browser.close()}})()
