const fs=require('node:fs'), path=require('node:path');
const {chromium}=require('C:/Users/Lenovo/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const urls=require('./urls.json');
async function audit(browser,{url,folder},route){
 const page=await browser.newPage({viewport:{width:1440,height:940},reducedMotion:'reduce',serviceWorkers:'block'});
 const row={url:url+route,folder,time:new Date().toISOString()};
 const failed=[];
 page.setDefaultTimeout(3000);
 await page.route('**/*',r=>{
   const req=r.request(), u=new URL(req.url());
   if(req.method()!=='GET'||!['document','script','stylesheet','font'].includes(req.resourceType())|| (req.resourceType()==='document'&&req.frame()!==page.mainFrame()) || /analytics|googletagmanager|clarity\.ms|facebook|youtube/.test(u.hostname))return r.abort();
   return r.continue();
 });
 page.on('response',r=>{if(r.status()>=400 && ['stylesheet','script'].includes(r.request().resourceType()))failed.push(new URL(r.url()).pathname)});
 try{
   const response=await page.goto(row.url,{waitUntil:'domcontentloaded',timeout:33000});
   row.status=response.status();row.final=page.url();row.title=await page.title();
   row.header=await page.evaluate(()=>document.querySelector('header')?.innerText.slice(0,300));
   row.nav=await page.locator('header nav,header .nav-links').count();
   if(response.ok()&&row.nav){
     await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2000))]));
     for(const width of [1440,390]){
       if(width===390)await page.setViewportSize({width,height:844});
       await page.waitForTimeout(250);
       const toggle=page.locator('header #menuToggle,header .menu-toggle,header .hamburger').first();
       if(await toggle.isVisible()&&await toggle.getAttribute('aria-expanded')!=='true'){
         await toggle.click({timeout:2000}).catch(e=>row.toggleError=e.message.slice(0,120));
         await page.waitForTimeout(500);
       }
       row[width]=await page.evaluate(()=>{
         const nav=document.querySelector('header nav,header .nav-links');
         return [...nav.querySelectorAll('a')].map(a=>{
           const box=a.getBoundingClientRect(),s=getComputedStyle(a);
           const hit=document.elementFromPoint(box.x+box.width/2,box.y+box.height/2);
           return {label:a.textContent.trim().replace(/\s+/g,' '),href:a.href,visible:a.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&box.width>0&&box.height>0,hit:a.contains(hit),weight:s.fontWeight}
         });
       });
     }
   }
 }catch(e){row.error=e.message.slice(0,180)}
 finally{await page.close();row.failed=failed}
 const state=w=>row[w]?.some(a=>a.label==='Dr Login'&&a.href==='https://web.digidr.app/'&&a.visible&&a.hit)?'ok':row[w]?.map(a=>a.label).join('/')||'-';
 console.log(row.url,row.status||row.error,state(1440),state(390),row.nav?'':row.title);
 fs.appendFileSync(path.join(__dirname,'checks.jsonl'),JSON.stringify(row)+'\n');
}
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Users/Lenovo/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe'});
 try{
 const jobs=['','/myth-busters'].flatMap(route=>urls.map(entry=>[entry,route])).filter(([e,r])=>!process.argv[2]||new RegExp(process.argv[2]).test(e.url+r));
 await Promise.all(Array.from({length:4},async()=>{while(jobs.length)await audit(browser,...jobs.shift())}));
 }finally{await browser.close()}
})();
