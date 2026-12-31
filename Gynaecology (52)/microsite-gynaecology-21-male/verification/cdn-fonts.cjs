const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {chromium}=require('C:/Users/Lenovo/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core');
const Mustache=require(path.join(os.tmpdir(),'digidr-gmed20-tools/node_modules/mustache'));
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});const results=[];
 try{for(const [n,gender,heading,body]of [[21,'male','Plus Jakarta Sans','DM Sans'],[22,'male','Outfit','Manrope']])for(const param of [false,true]){
  const folder=path.resolve('Gynaecology',`microsite-gynaecology-${n}-${gender}${param?'-param':''}`),source=folder.replace(/-param$/,'');
  const context=await browser.newContext();const page=await context.newPage();let fontFailures=[],fontRequests=[];
  page.on('requestfailed',r=>{if(/fonts\.|cdnjs|woff|ttf/.test(r.url()))fontFailures.push({url:r.url(),error:r.failure()})});
  page.on('response',r=>{if(r.request().resourceType()==='font'){fontRequests.push(r.url());if(r.status()!==200)fontFailures.push({url:r.url(),status:r.status()})}});
  await context.route('**/*',async route=>{const u=new URL(route.request().url());
   if(['fonts.googleapis.com','fonts.gstatic.com','cdnjs.cloudflare.com'].includes(u.hostname)||u.href==='https://storage.googleapis.com/digidr/chatbot-icon.svg')return route.continue();
   if(u.hostname==='font-check.example'||u.hostname==='storage.googleapis.com'){
    let rel=u.hostname==='storage.googleapis.com'?'assets/'+path.basename(u.pathname):u.pathname.slice(1)||'index.html';
    const f=path.join(folder,rel);if(fs.existsSync(f)&&fs.statSync(f).isFile()){
     let buffer=fs.readFileSync(f);if(param&&rel.endsWith('.html'))buffer=Buffer.from(Mustache.render(buffer.toString(),{full_name:'Sample Doctor',speciality:'Gastroenterologist',path:'https://font-check.example',slug:'fixture',profile:'https://font-check.example/assets/doctor.jpg',introduction:'Consultation information.',practising_since:'2014',languages_count:3,clinicname:'Sample Clinic',address:'Sample Road',district:'Mumbai',state:'Maharashtra',pincode:'400001',phone:'9876543210',code:'91',email:'clinic@example.test'}));
     const ext=path.extname(f);return route.fulfill({status:200,body:buffer,contentType:({'.html':'text/html','.css':'text/css','.js':'application/javascript','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'})[ext]||'application/octet-stream'});
    }return route.fulfill({status:204,body:''});
   }
   if(route.request().resourceType()==='image')return route.continue();
   return route.fulfill({status:200,contentType:/\/api\//i.test(u.pathname)?'application/json':'application/javascript',body:/\/api\//i.test(u.pathname)?'{}':''});
  });
  for(const file of ['index.html','myth-busters.html','privacy-policy.html','terms-of-service.html']){
   await page.goto('https://font-check.example/'+file,{waitUntil:'domcontentloaded'});
   const fonts=await page.evaluate(async({heading,body,myths})=>{const specs=[`600 18px "${heading}"`,`400 18px "${body}"`,'900 18px "Font Awesome 6 Free"','400 18px "Font Awesome 6 Brands"',...(myths?['600 18px "Inter"']:[])];return Promise.all(specs.map(async spec=>{const faces=await document.fonts.load(spec);return {spec,count:faces.length,loaded:faces.every(f=>f.status==='loaded')}}))},{heading,body,myths:file==='myth-busters.html'});
   assert(fonts.every(f=>f.count>0&&f.loaded),JSON.stringify(fonts));assert.equal(fontFailures.length,0,JSON.stringify(fontFailures));assert(fontRequests.every(u=>/fonts.gstatic.com|cdnjs.cloudflare.com/.test(u)));
   assert.equal(await page.locator('script[src*="language.js"],#digidr-i18n-config').count(),0);
   if(file==='index.html'){await page.locator('[data-counter]').first().scrollIntoViewIfNeeded();await page.waitForTimeout(1500);await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));}
   for(const width of [320,375,768,1024,1440,1900]){await page.setViewportSize({width,height:950});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow '+folder+' '+file+' '+width);if([375,1440].includes(width)&&(file==='index.html'||file==='myth-busters.html'))await page.screenshot({path:path.join(folder,'verification',`cdn-${file.replace('.html','')}-${width}.jpg`),type:'jpeg',quality:70});}
   results.push({site:path.basename(folder),page:file,status:'PASS',fonts,fontRequests:[...new Set(fontRequests)],translation:'absent'});console.log('PASS',path.basename(folder),file);
  }await context.close();
 }}finally{fs.writeFileSync(path.join(__dirname,'cdn-fonts-results.json'),JSON.stringify({date:'2026-12-03',method:'Chromium; rendered source and Mustache pages on a separate HTTPS origin; real CDN font requests; other external integrations intercepted.',results},null,2));await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
