const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),crypto=require('crypto');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const d=__dirname,stage=path.join(d,'release'),src=path.join(d,'preview');
const read=(root,file)=>fs.readFileSync(path.join(root,file),'utf8');
const slug='arunoday-mondal',base='https://digidr.app/'+slug+'/',bucket='https://storage.googleapis.com/digidr/microsites/'+slug+'/';
const live=process.argv.includes('--live');
const artifacts=['script/header-fit.js','script/language-picker.js','styles/language-picker.css','script/myths-language.js','assets/google-translate-attribution.svg'];
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const manifest=JSON.parse(read(src,'drafts/language_manifest.json'));
manifest.micrositeId=289;
const ui=JSON.parse(read(stage,'locales/en.json'));
const terms={'Book':'बुक','Appointment':'अपॉइंटमेंट','Book Appointment':'अपॉइंटमेंट बुक करें','Privacy Policy':'गोपनीयता नीति','Terms of Service':'सेवा की शर्तें','← Back to profile':'← प्रोफ़ाइल पर वापस जाएँ','Read in:':'भाषा:','Services':'सेवाएँ','General Physician':'सामान्य चिकित्सक','Languages':'भाषाएँ'};
const matched=new Map(Object.entries(terms));
for(const [k,v] of Object.entries(ui.myths))if(!matched.has(v))matched.set(v,'परीक्षण '+v);
manifest.languages.hi={...manifest.languages.en,label:'हिन्दी'};
const jsons={};
for(const lang of ['en','hi']){
 const localized=Object.fromEntries(Object.entries(ui).map(([g,v])=>[g,Object.fromEntries(Object.entries(v).map(([k,t])=>[k,lang==='en'?t:matched.get(t)||t]))]));
 jsons[lang+'.json']=JSON.stringify(localized);jsons['doctor.'+lang+'.json']='{}';
 manifest.languages[lang].uiHash=sha(jsons[lang+'.json']);manifest.languages[lang].doctorHash=sha('{}')
}
const root=path.resolve('microsite-arunoday-mondal'),home='http://127.0.0.1:4187/';
manifest.micrositeId=900289;
async function run(engine){
 const b=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 async function test(mode,width){
 const p=await b.newPage({viewport:{width,height:860}});
 p.setDefaultTimeout(8500);
 try{
 await p.route('**/*',async r=>{
   const url=new URL(r.request().url());if(url.origin!==home.slice(0,-1)){
    if(/^(fonts\.g(oogleapis|static)\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)$/.test(url.hostname))return r.continue();return r.abort()
   }
   const file=url.pathname.slice(1);
   if(file.endsWith('language_manifest.json')){
    await new Promise(done=>setTimeout(done,550));
    if(mode==='pending'){const m=structuredClone(manifest);m.languages.hi.status='pending';return r.fulfill({json:m})}
    if(mode==='ready')return r.fulfill({json:manifest})
   }
   if(mode==='ready'&&jsons[path.basename(file)])return r.fulfill({body:jsons[path.basename(file)],contentType:'application/json'});
   if(fs.existsSync(path.join(root,file)))return r.fulfill({path:path.join(root,file)});
   return r.fulfill({status:404,body:''})
 });
 await p.addInitScript(()=>{window.flashes=0;window.events=[];for(const type of ['animationstart','animationcancel','animationend'])document.addEventListener(type,e=>{if(e.animationName==='read-border-glow')events.push(type)});function sample(){if(document.querySelector('.language-picker')?.getClientRects().length&&!document.querySelector('#siteLanguage option[value=hi]:enabled'))flashes++;requestAnimationFrame(sample)}requestAnimationFrame(sample)});
 await p.goto(home+'index.html',{waitUntil:'domcontentloaded',timeout:25000});
 await p.waitForFunction(()=>document.querySelector('#siteLanguage')?.options.length);
 if(mode==='ready'){
  const t=p.locator('.read-toggle');
  await p.waitForFunction(()=>events.length);
  await p.keyboard.press('Shift');await p.mouse.wheel(0,4);await t.click();await p.locator('[data-locale=hi]').click();
  await p.waitForFunction(()=>document.documentElement.lang==='hi');await p.waitForFunction(()=>events.length>=2);
  assert.deepEqual(await p.evaluate(()=>events),['animationstart','animationend']);
  for(const next of [1440,1250,1175,1100,1060,1024,980,930,870,800,768,641,640,390,375,320,641]){
   await p.setViewportSize({width:next,height:860});await p.waitForTimeout(105);
   const result=await p.evaluate(()=>{const b=s=>document.querySelector(s)?.getBoundingClientRect();const right=b('.read-toggle'),nav=b('#mainNav a:last-of-type'),bar=b('.navbar');return [document.documentElement.scrollWidth-innerWidth,!!right?.width,!!(right?.width&&nav?.width&&nav.right>right.x+1),!!(right?.width&&right.right>bar.right+1)]});
   assert.deepEqual(result,[0,next>640,false,false],next+'px '+JSON.stringify(result));
  }
  await p.reload({waitUntil:'domcontentloaded',timeout:25000});await p.waitForFunction(()=>document.documentElement.lang==='hi');
  await t.click();await p.locator('[data-locale=en]').click();await p.waitForFunction(()=>document.documentElement.lang==='en');
 }else{
  await p.waitForTimeout(260);
  assert.equal(await p.locator('.language-picker:visible').count(),0)
 }
 assert.equal(await p.evaluate(()=>flashes),0);
 console.log(engine.name(),mode,width,'passed');
 }catch(e){console.error(engine.name(),mode,width,e.message.slice(0,250));process.exitCode=1}finally{await p.close()}
 }
 try{await Promise.all([test('english',1440),test('pending',375),test('ready',1280)])}finally{await b.close()}
}
Promise.all([run(chromium),run(webkit)]).catch(e=>{console.error(e.message);process.exitCode=1})
