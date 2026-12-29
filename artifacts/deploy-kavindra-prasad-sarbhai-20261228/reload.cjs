const {chromium}=require('C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/playwright-core');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const base='https://digidr.app/kavindra-prasad-sarbhai';
 const results=[];
 try {
  for(const width of [390,1440]){
   const page=await browser.newPage({viewport:{width,height:900}});
   for(const route of ['',null,'?v=601ea480a8','',null]){
    const res=await (route===null?page.reload({waitUntil:'domcontentloaded'}):page.goto(base+route,{waitUntil:'domcontentloaded'}));
    await page.waitForTimeout(900);
    const state=await page.evaluate(()=>({id:document.body.dataset.micrositeid,css:document.querySelector('link[href*="pediatrics.css"]')?.href.split('?')[1]||'previous',qr:!!document.querySelector('[data-profile-qr]'),hero:!!document.querySelector('.play-image img')?.naturalWidth}));
    const result={width,route:route===null?'reload':route||'profile',status:res.status(),...state};
    results.push(result);console.log(JSON.stringify(result));
   }
   await page.close();
  }
 }finally{fs.writeFileSync(__dirname+'/reload-'+Date.now()+'.json',JSON.stringify(results,null,2));await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
