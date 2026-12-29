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
const matchConfig=/<script id="digidr-i18n-config".*?<\/script>\s*<script [^>]*?language\.js[^>]*><\/script>/;
const hiddenStyle=/<style>\.language-picker,#siteLanguage[^]*?<\/style>/;
async function run(engine){
 const b=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 async function check(name,width,simulate){
 const p=await b.newPage({viewport:{width,height:900}});
 p.setDefaultTimeout(9000);
 const id=engine.name()+' '+name+' '+width+' '+(simulate?'simulated':'actual');
 const errors=[];p.on('pageerror',e=>errors.push(e.message.slice(0,100)));
 const url=base+(name==='index'?'':name);
 try{
 await p.route('**/*',async r=>{
  const urlObj=new URL(r.request().url()),href=urlObj.origin+urlObj.pathname,file=path.basename(urlObj.pathname);
  if(r.request().method()!=='GET')return r.abort();
  if(href===url){
   if(live&&!simulate)return r.continue();
   let body=live?await (await r.fetch()).text():read(path.join(d,'live'),name+'.html');
   if(!live){
    const record={...JSON.parse(read('microsite-arunoday-mondal-param','profile-example.json')),path:bucket.slice(0,-1),slug,micrositeId:289};
    const {render}=require(path.resolve('scripts/mondal-renderer/render.cjs'));
    body=render(read(stage,name+'.html'),record)
   }
   if(simulate)body=body.replace(hiddenStyle,'').replace(matchConfig,'').replace('</head>','<script id="digidr-i18n-config" type="application/json">'+JSON.stringify({micrositeId:289,manifestUrl:base+'drafts/language_manifest.json',catalogBaseUrl:base})+'</script><script defer src="'+base+'script/language.js"></script></head>');
   return r.fulfill({contentType:'text/html',body});
  }
  if(simulate&&href.startsWith(base)){
   if(file==='language.js')return r.fulfill({path:path.join(src,'script/language.js')});
   if(file==='language_manifest.json'){await new Promise(done=>setTimeout(done,380));return r.fulfill({json:manifest})}
   if(jsons[file])return r.fulfill({contentType:'application/json',body:jsons[file]});
  }
  if(!live&&href.startsWith(bucket)){
   const rel=href.slice(bucket.length);
   if(artifacts.includes(rel))return r.fulfill({path:path.join(stage,rel)});
   if(fs.existsSync(path.join(d,'before',rel)))return r.fulfill({path:path.join(d,'before',rel)});
  }
  if(href.startsWith(base)||href.startsWith(bucket)||/^(fonts\.g(oogleapis|static)\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)$/.test(urlObj.hostname))return r.continue();
  return r.abort()
 });
 await p.addInitScript(()=>{window.bad=0;function sample(){if(document.querySelector('.read-in-bar')?.getClientRects().length&&!document.querySelector('#siteLanguage option:not([value="en"]):enabled'))window.bad++;requestAnimationFrame(sample)}requestAnimationFrame(sample)});
 const res=await p.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
 const markup=await res.text();
 assert(markup.includes('data-micrositeid="289"'));assert(markup.includes('id="siteLanguage"'));assert(!markup.includes('Aarav Mehta'));
 if(live){
  assert(markup.includes('data-l10n'));assert(markup.includes('id="siteLanguageFacts"'));
  const prior=read(path.join(d,'live'),name+'.html');
  const significant=s=>[...s.matchAll(/(?:data-ga-(?:label|event)|href|action|src)="([^"]*)"/g)].map(m=>m[0]).filter(x=>!/(language|translate|clarity|google-analytics)/.test(x));
  assert.deepEqual(significant(markup.replaceAll('header-fit.js?v=language-width-1','header-fit.js')),significant(prior));
 }
 if(simulate){
  await p.locator('[data-locale=hi]').waitFor({state:'attached'});
  await p.evaluate(()=>document.fonts.ready);
  for(const lang of ['hi','en']){
   if(width>640){const t=p.locator('.read-toggle');await t.click();const a=await t.boundingBox(),c=await p.locator('.read-in-options').boundingBox();assert(Math.abs(a.width-c.width)<1);const nav=await p.evaluate(()=>document.querySelector('.nav-links a:last-of-type')?.getBoundingClientRect().toJSON());if(nav?.width)assert(nav.x+nav.width<=a.x+1)}
   await p.locator('[data-locale='+lang+']').click();await p.waitForFunction(l=>document.documentElement.lang===l,lang);
   if(name==='myth-busters'&&lang==='hi')assert.match(await p.locator('digidr-general-medicine-myths .question').textContent(),/[\u0900-\u097f]/)
   if(lang==='hi'){await p.waitForTimeout(300);await p.screenshot({path:path.join(d,(live?'live-':'test-')+engine.name()+'-'+name+'-'+width+'.png'),clip:{x:0,y:0,width,height:240}})}
   if(lang==='hi')assert.match(await p.locator(name==='index'?'#openBookingBtn':name==='myth-busters'?'.myths-back':'.legal-title').first().textContent(),/[\u0900-\u097f]/);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow');
  }
 }else{
  await p.waitForTimeout(600);
  if(!markup.includes('id="digidr-i18n-config"'))assert.equal(await p.locator('.language-picker').count(),0)
 }
 assert.equal(await p.evaluate(()=>bad),0);
 console.log(id,markup.includes('id="digidr-i18n-config"')?'runtime':'disabled','passed',errors.slice(0,2));
 }catch(e){console.error(id,e.message.slice(0,210),errors.slice(0,2));process.exitCode=1}finally{await p.close()}
 }
 try{
 for(const simulate of [false,true])await Promise.all([check('index',1440,simulate),check('index',640,simulate),check('myth-busters',768,simulate),check('privacy-policy',641,simulate),check('terms-of-service',375,simulate)]);
 }finally{await b.close()}
}
Promise.all([run(chromium),run(webkit)]).catch(e=>{console.error(e.message);process.exitCode=1})
