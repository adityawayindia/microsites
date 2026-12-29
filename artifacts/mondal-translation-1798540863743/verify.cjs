const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const base='https://digidr.app/arunoday-mondal/',d=__dirname;
async function run(engine){
 const browser=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 try{
 async function check(slug,width){
 const page=await browser.newPage({viewport:{width,height:920}}),logs=[];
 const name=[engine.name(),slug||'home',width].join('-');
 page.on('pageerror',e=>logs.push(e.message.slice(0,130)));
 page.on('response',r=>{if(r.status()>=400&&/language|drafts|locales|content\/doctor/.test(r.url()))logs.push(r.url().split('?')[0]+' '+r.status())});
 page.setDefaultTimeout(12500);
 try{
 if(process.argv.includes('--stage')) await page.route('**/script/language-picker.js*',r=>r.fulfill({path:path.join(d,'release/script/language-picker.js')}));
 async function visit(){
 for(let i=0;i<8;i++){
 await page.goto(base+slug,{waitUntil:'domcontentloaded',timeout:30000});
 if(await page.locator('#siteLanguageFacts').count())return;
 console.log(name,'old page',i);
 }
 throw Error('Earlier cached version persisted')
 }
 await visit();
 await page.waitForFunction(()=>document.querySelector('#siteLanguage')?.options.length && document.querySelector('.read-in-bar'));
 const languages=await page.locator('#siteLanguage option:enabled').evaluateAll(os=>os.map(o=>o.value).filter(v=>v!=='en'));
 const desktop=width>640,t=page.locator('.read-toggle'),selector=slug==='myth-busters'?'.myths-back':slug?'.legal-title':'#openBookingBtn';
 if(!languages.length){console.log(name,'still pending');return}
 const baseline=await page.locator(selector).first().innerText();
 const toggle=async code=>{
 if(desktop)await t.click();
 await page.locator('[data-locale='+code+']').click();
 await page.waitForFunction(code=>document.documentElement.lang===code,code);
 await page.waitForTimeout(220);
 assert.equal(await page.locator('.read-in-options [aria-pressed="true"]').getAttribute('data-locale'),code);
 assert.equal(await page.locator('#siteLanguage').inputValue(),code);
 };
 for(const lang of languages){
 await toggle(lang);
 const sample=await page.evaluate(({selector,lang})=>{
 const script=lang==='hi'?/[\u0900-\u097F]/:/[\u0980-\u09FF]/;
 const content=(el)=>el?.innerText?.trim().replace(/\s+/g,' ')||'';
 const shadow=document.querySelector('digidr-general-medicine-myths')?.shadowRoot,txt=content(document.querySelector(selector));
 const fields=[...document.querySelectorAll('main [data-l10n],main [data-l10n-source],.nav-links a,.footer-disclaimer, .booking-field label')].filter(el=>el.getClientRects().length&&content(el)&&/[A-Za-z\u0900-\u09FF]/.test(content(el)));
 const misses=fields.filter(el=>!script.test(content(el))).map(el=>content(el).slice(0,55));
 const nav=document.querySelector('.nav-links a:last-of-type')?.getBoundingClientRect(),btn=document.querySelector('.read-toggle')?.getBoundingClientRect();
 return {primary:txt,script:script.test(txt),profile:content(document.querySelector('.hero-title')),question:content(shadow?.querySelector('.question')).slice(0,72),overlap:nav?.width>0&&btn?.left<nav.right-1,overflow:document.documentElement.scrollWidth>innerWidth+1,credit:!!document.querySelector('.read-in-credit'),status:content(document.querySelector('#languageStatus')),misses,bar:content(document.querySelector('.read-in-label')),selected:content(document.querySelector('.read-toggle')),title:document.title}
 },{selector,lang});
 fs.writeFileSync(path.join(d,name+'-'+lang+'.json'),JSON.stringify(sample,null,2));
 console.log(name,lang,sample.primary.slice(0,38),'overflow',sample.overflow,'nav overlap',sample.overlap,'untranslated candidates',sample.misses.length,sample.question.slice(0,26),sample.profile,sample.bar);
 assert.ok(sample.script && !sample.overflow && !sample.overlap);
 if(!slug){assert.doesNotMatch(sample.profile,/Arunoday/);assert.doesNotMatch(sample.primary,/किताब|বই/)}
 assert.ok(!sample.bar.includes("Read in:"));
 await page.screenshot({path:path.join(d,name+'-'+lang+'.png'),clip:{x:0,y:0,width,height:420}});
 if(!slug && process.argv.includes('--reload')){
  await page.reload({waitUntil:'domcontentloaded'});if(!await page.locator('#siteLanguageFacts').count()){console.log(name,'old page on reload');await visit()}await page.waitForFunction(l=>document.documentElement.lang===l,lang);
  const link=page.locator('a[href$="/myth-busters"]:visible').first();
  if(await link.count()){await link.click();await page.waitForURL(/\/myth-busters$/);await page.waitForFunction(l=>document.documentElement.lang===l,lang);await page.locator('.myths-back').first().click();await page.waitForURL(u=>u.pathname.replace(/\/$/,'')==='/arunoday-mondal',{timeout:8000});if(!await page.locator('#siteLanguageFacts').count()){console.log(name,'old page on return');await visit()}await page.waitForFunction(l=>document.documentElement.lang===l,lang)}
 }
 await toggle('en');
 assert.equal(await page.locator(selector).first().innerText(),baseline);if(!slug)assert.equal(await page.locator('.hero-title').textContent(),'Dr. Arunoday Mondal')
 }
 console.log(name,'switch back passed',logs)
 }catch(e){console.error(name,e.message.slice(0,180),logs,await page.locator('#languageStatus').textContent({timeout:500}).catch(()=>''));process.exitCode=1}finally{await page.close()}
 }
 await Promise.all([check('',1440),check('myth-busters',768),check('privacy-policy',641),check('terms-of-service',375),check('',640)]);
 }finally{await browser.close()}
}
run(chromium).then(()=>run(webkit)).catch(e=>{console.error(e.message);process.exitCode=1})
