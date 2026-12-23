const fs=require('fs'),{root,edition}=require('./build.cjs'),compose=require('./atelier.cjs'),{review,chromium}=require('./check.cjs');
(async()=>{let browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-background-timer-throttling']});
try{for(let n=+process.argv[2];n<=+(process.argv[3]||process.argv[2]);n++){
 const z=edition(n);
 if(process.env.HOME_VIEWS){
  if(process.env.HOME_A11Y)while(!fs.existsSync(__dirname+'/'+n+'/param/views.json')||JSON.parse(fs.readFileSync(__dirname+'/'+n+'/param/views.json')).results.length<2)await new Promise(r=>setTimeout(r,2000));
  while(!fs.existsSync(__dirname+'/'+n+'/param/rail.json'))await new Promise(r=>setTimeout(r,3000));
  for(let p of [false,true])require('./repairs.cjs')(z,p);
 }else if(process.env.HOME_SURVEY){
  if(process.env.RAIL)while(!fs.existsSync(__dirname+'/'+n+'/param/survey.json'))await new Promise(r=>setTimeout(r,2000));
  while(!fs.existsSync(__dirname+'/'+n+'/param/deep.json')||!fs.existsSync(__dirname+'/'+n+'/param/findings.json'))await new Promise(r=>setTimeout(r,2500));
  for(const p of [false,true])require('./repairs.cjs')(z,p);
 }else for(let p of [false,true]){compose(z,p);require('./repairs.cjs')(z,p)}
 for(const p of [false,true])await review(browser,z,p,root+z.slug+(p?'-param':''));
 if(!process.env.HOME_SURVEY)fs.writeFileSync(__dirname+'/'+n+'/rendered.log',new Date().toISOString())
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
