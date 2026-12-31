const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('C:/Users/Lenovo/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core');
(async()=>{
 const output=path.resolve(process.argv[2]||__dirname);fs.mkdirSync(output,{recursive:true});
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({ignoreHTTPSErrors:true});const evidence=[];
 for(const [name,url] of [['aman','https://www.aman.com/resorts/amangiri'],['modern-house','https://themodernhouse.com/'],['stripe-press','https://stripe.press/']]){
  try{await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
   for(const width of [1440,375]){await page.setViewportSize({width,height:900});await page.waitForTimeout(1300);const file=`reference-${name}-${width}.jpg`;await page.screenshot({path:path.join(output,file),quality:72,type:'jpeg'});evidence.push({url,width,file,title:await page.title(),date:'2026-12-03'});}
   console.log('Captured',name);
  }catch(e){evidence.push({url,error:e.message});console.log('Unavailable',name);}
 }
 fs.writeFileSync(path.join(output,'design-reference-evidence.json'),JSON.stringify(evidence,null,2));await browser.close();
})();
