const fs=require('fs'),{edition,root}=require('./build.cjs'),finish=require('./finish.cjs'),{review,chromium}=require('./check.cjs');
process.env.HOME_FINAL='true';
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-background-timer-throttling']});try{
for(let n=+process.argv[2];n<=+process.argv[3];n++){
 const z=edition(n);
 while(!fs.existsSync(__dirname+'/'+n+'/param/results.json'))await new Promise(r=>setTimeout(r,3000));
 for(let par of [false,true]){finish(z,par);await review(browser,z,par,root+z.slug+(par?'-param':''))}
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
