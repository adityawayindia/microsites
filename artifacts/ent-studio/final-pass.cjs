const fs=require('fs'),proof=require('./driver.cjs'),{edition,root}=require('./build.cjs');
const code=fs.readFileSync(__dirname+'/check.cjs','utf8').replace("require('./survey.cjs')","require('./optical.cjs')").replace("if(process.env.HOME_SURVEY)for","if(false)for");
fs.writeFileSync(__dirname+'/final-context.cjs',code);
const {review,chromium}=require('./final-context.cjs');
process.env.HOME_SURVEY='1';
(async()=>{let browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu','--disable-background-networking','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
try{for(let n of process.argv.slice(2).flatMap(s=>{let [a,b]=s.split('-').map(Number);return Array.from({length:(b||a)-a+1},(_,i)=>a+i)})){
let z=edition(n),here=__dirname+'/'+n+'/';
while(!fs.existsSync(here+'reviewed.log'))await new Promise(r=>setTimeout(r,3500));
for(let par of [false,true]){
try{await review(browser,z,par,root+z.slug+(par?'-param':''))}catch(e){console.log('Review error',n,par,e.message.slice(0,200))}
}
await proof(n).catch(e=>console.log(n,e.message));
}}finally{await browser.close()}})()
