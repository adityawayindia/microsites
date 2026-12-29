const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));


const base='https://digidr.app/drraj/';
async function run(engine,width){
 const b=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 
 try{
 const p=await b.newPage({viewport:{width,height:850}});

 const mode=process.argv[2],name=engine.name(),t=p.locator('.read-toggle');
 const css='https://storage.googleapis.com/digidr/microsites/drraj/styles/language-picker.css';
 if(mode==='preview')await p.route(css,r=>r.fulfill({path:path.join(__dirname,'after.css'),contentType:'text/css'}));
 p.setDefaultTimeout(9500);
 for(const slug of ['', 'myth-busters']){
  const got=p.waitForResponse(css,{timeout:20000});
  await p.goto(base+slug,{waitUntil:'domcontentloaded',timeout:25000});
  assert.ok((await (await got).body()).equals(fs.readFileSync(path.join(__dirname,'after.css'))),'CSS bytes');
  await t.waitFor({state:'visible'});
  for(const lang of ['en','hi']){
   if(await p.locator('html').getAttribute('lang')!==lang){
    await t.click();await p.locator('.read-in-options [data-locale='+lang+']').click();
    await p.waitForFunction(l=>document.documentElement.lang===l,lang);
   }
   await p.evaluate(()=>document.fonts.ready);
   const results=[];
   for(const w of [1516,1440,1201,1200,1025,1024,768,641,640,390]){
    await p.setViewportSize({width:w,height:850});
    await t.waitFor({state:w>640?'visible':'hidden'});
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
    const info=await p.evaluate(()=>{
     const rect=s=>document.querySelector(s)?.getBoundingClientRect();
     const btn=rect('.read-toggle'),book=rect('.navbar .cta-btn'),nav=rect('.nav-links'),brand=rect('.navbar .brand');
     return {gap:btn?book.left-btn.right:null,book:book.width,overflow:document.documentElement.scrollWidth>innerWidth+1,
      clash:btn && (btn.left<brand.right-1 || nav.width && (btn.left<nav.right-1||nav.left<brand.right-1))};
    });
    results.push(w+'='+info.gap);
    if((w>1024&&Math.abs(info.gap-12)>.5)||(w>640&&info.gap<7)||info.clash||!info.book||info.overflow){
     throw Error(JSON.stringify({name,slug,w,lang,info}))
    }
    if(w===1516&&!slug)await p.screenshot({path:path.join(__dirname,name+'-'+mode+lang+'.png'),clip:{x:0,y:0,width:w,height:95}});
   }
   await p.setViewportSize({width,height:850});await t.waitFor({state:'visible'});
   console.log(name,slug||'home',lang,results.join(' '));
  }
 }
 }finally{await b.close()}
}
Promise.allSettled([run(chromium,1440),run(webkit,1440)]).then(a=>a.forEach(v=>{if(v.reason){console.error(v.reason);process.exitCode=1}}));

