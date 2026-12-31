const path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require('C:/Users/Lenovo/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core');
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});const page=await browser.newPage();
 await page.route('**/*',r=>/digidr\.app|clarity\.ms|googletagmanager|google-analytics/.test(r.request().url())?r.fulfill({status:200,contentType:'application/json',body:'{}'}):r.continue());
 await page.goto(pathToFileURL(path.resolve('Gynaecology/microsite-gynaecology-14-male/index.html')).href,{waitUntil:'load'});
 for(const width of [1440,375]){await page.setViewportSize({width,height:900});await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(1600);await page.screenshot({path:path.join(__dirname,`comparison-gynaecology-14-${width}.jpg`),type:'jpeg',quality:75,fullPage:true});}
 await browser.close();console.log('Captured existing Gynaecology 14 comparison');})();
