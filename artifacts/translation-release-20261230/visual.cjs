const fs=require('node:fs'),path=require('node:path'),readline=require('node:readline');
const pw=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const base=__dirname;
const load=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const out=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2));
const browserPath=path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe');
async function check(browser,n){
 if(!/^[a-z0-9-]+$/.test(n))throw Error('invalid practice');
 const dir=path.join(base,n),plan=load(path.join(dir,'plan.json'));
 const url='https://digidr.app/'+plan.slug+'/';
 const state={site:n,url,at:new Date().toISOString(),views:[],issues:[],errors:[],assets:[],fonts:[],languages:[]};
 const ctx=await browser.newContext({viewport:{width:1440,height:870},serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(7000);
 p.on('pageerror',e=>{if(state.errors.length<6)state.errors.push(e.message.slice(0,100))});
 p.on('response',r=>{
  const u=new URL(r.url());
  if(/\/(language(-picker)?\.(js|css)|language_manifest\.json|myths-language\.js)$/.test(u.pathname))state.assets.push([u.pathname,r.status()]);
  if(r.ok()&&r.request().resourceType()==='font'&&!state.fonts.includes(u.hostname))state.fonts.push(u.hostname);
 });
 await ctx.route('**/*',route=>{
  const req=route.request();const u=new URL(req.url());
  if(!['GET','HEAD'].includes(req.method())||/clarity\.ms|googletagmanager|google-analytics|facebook\.net|doubleclick\.net|\/visit($|\/)|\/track($|\/)/i.test(u.hostname+u.pathname)||['media','eventsource'].includes(req.resourceType()))return route.abort();
  if(req.resourceType()==='document'&&req.frame()!==p.mainFrame())return route.abort();
  if(['image','font','stylesheet','script'].includes(req.resourceType())&&u.protocol==='https:'&&u.hostname!=='digidr.app'&&!/language-picker|myths-language|header-fit/.test(u.pathname)){
   const key=req.url();
   const cacheable=['font','stylesheet'].includes(req.resourceType())||/cdnjs\.cloudflare|cdn\.jsdelivr|fonts\.|unpkg\.com/.test(u.hostname);
   if(cacheable){
    if(!cache.has(key))cache.set(key,route.fetch({timeout:8500}).then(async r=>r.ok()?{body:await r.body(),headers:{'access-control-allow-origin':'*','content-type':r.headers()['content-type']||'application/octet-stream'},status:r.status()}:null).catch(()=>null));
    return cache.get(key).then(x=>{if(!x)cache.delete(key);return x?route.fulfill(x):route.continue()}).catch(()=>{});
   }
  }
  return route.continue().catch(()=>{});
 });
 async function shot(screen,width,height,save=true){
  await p.setViewportSize({width,height:870});
  await p.waitForTimeout(210);
  await p.evaluate(async()=>{await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2700))]);await new Promise(d=>requestAnimationFrame(()=>requestAnimationFrame(d)))});
  const v=await p.evaluate(()=>{
   const q=s=>document.querySelector(s),rect=s=>{const el=q(s);if(!el||!el.getClientRects().length)return null;const r=el.getBoundingClientRect();return [r.left,r.right,r.top,r.bottom]};
   const trigger=rect('.read-toggle'),book=rect('#openBookingBtn'),brand=rect('.navbar .brand'),options=rect('.read-in-options'),nav=rect('.nav-links');
   const clash=(a,b)=>!!(a&&b&&Math.min(a[1],b[1])-Math.max(a[0],b[0])>1&&Math.min(a[3],b[3])-Math.max(a[2],b[2])>1);
   const a=q('.avatar img,.brand img,img.avatar');
   return {width:innerWidth,language:document.documentElement.lang,name:q('.brand-name')?.textContent.trim(),specialty:q('.brand-role')?.textContent.trim(),h1:q('h1')?.textContent.trim().slice(0,100),overflow:document.documentElement.scrollWidth-innerWidth,picker:!!trigger,bar:!!rect('.read-in-label'),dropdown:!!options&&!!trigger,native:!!rect('#siteLanguage'),gap:trigger&&book?Math.round(book[0]-trigger[1]):null,overlap:[book,brand,nav].some(x=>clash(x,trigger)),avatar:a?.naturalWidth,heading:q('title')?.textContent.slice(0,90),widget:!!q('[data-i18n-myths]')?.shadowRoot?.querySelector('.myth-card')};
  });
  v.screen=screen;state.views.push(v);
  if(v.overflow>1||v.overlap||v.native)state.issues.push(screen+' layout');
  if(width===1440&&v.gap!==null&&v.gap!==12)state.issues.push(screen+' gap '+v.gap);
  if(screen==='desktop'||screen==='phone'||screen==='tablet'){
   const ready=state.languages.includes('en')&&state.languages.some(l=>!/^en(-|$)/i.test(l));
   if(v.picker!==(width>640&&ready)||v.bar!==(width<=640&&ready))state.issues.push(screen+' eligibility');
   if(!v.name||!v.specialty||!v.h1)state.issues.push(screen+' profile');
  }
  if(save)await p.screenshot({path:path.join(dir,screen+'.jpg'),quality:83,clip:{x:0,y:0,width,height},timeout:13000});
  return v;
 }
 try{
  let res=await p.goto(url,{waitUntil:'domcontentloaded',timeout:32000});
  if(!(await res.text()).includes('siteLanguageFacts')){
    state.initialCache=true;
    await p.setExtraHTTPHeaders({'Cache-Control':'no-cache','Pragma':'no-cache'});
    res=await p.goto(url,{waitUntil:'domcontentloaded',timeout:32000});
    if(!(await res.text()).includes('siteLanguageFacts')){
      state.freshQuery=true;
      res=await p.goto(url+'?v='+Date.now(),{waitUntil:'domcontentloaded',timeout:32000});
    }
  }
  state.status=res.status();state.url=p.url();
  if(state.status!==200)throw Error('status '+state.status);
  const src=await res.text();
  state.config=src.includes('digidr-i18n-config');
  state.hooks=src.includes('siteLanguageFacts')&&src.includes('/'+plan.folder+'/script/language-picker.js')&&src.includes('/styles/language-picker.css');
  if(!state.hooks)state.issues.push('home cache');
  if(state.config)await p.waitForFunction(()=>document.querySelector('#siteLanguage')?.options.length>0,undefined,{timeout:12500}).catch(()=>state.issues.push('runtime'));
  else await p.waitForFunction(()=>!document.querySelector('#siteLanguage'),undefined,{timeout:2000}).catch(()=>state.issues.push('inert picker'));
  state.languages=await p.evaluate(()=>Array.from(document.querySelectorAll('#siteLanguage option:not([disabled])'),o=>o.value));
  await p.evaluate(async()=>{const images=[...document.images].filter(i=>i.getBoundingClientRect().top<850&&i.getBoundingClientRect().width>0);await Promise.race([Promise.allSettled(images.map(i=>i.decode())),new Promise(r=>setTimeout(r,3700))])});
  const desk=await shot('desktop',1440,808);
  if(!state.assets.some(([u,c])=>u.endsWith('language-picker.js')&&c===200)||!state.assets.some(([u,c])=>u.endsWith('language-picker.css')&&c===200))state.issues.push('picker asset');
  if(desk.picker){
   await p.locator('.read-toggle').click();await shot('menu',1440,335);
   await p.keyboard.press('Escape');
   for(const code of state.languages.filter(x=>x!=='en'&&/^[a-zA-Z0-9-]+$/.test(x))){
    await p.locator('.read-toggle').click();await p.locator('.read-in-options button[data-locale="'+code+'"]').click();await p.waitForFunction(c=>document.documentElement.lang===c,code,{timeout:15000});
    const t=await shot('translated-'+code,1440,590);if(t.name===desk.name||t.specialty===desk.specialty)state.issues.push(code+' profile unchanged');
   }
  }
  await shot('tablet',768,742);const phone=await shot('phone',390,840);
  if(phone.bar&&phone.language!=='en'){
   await p.locator('.read-in-options button[data-locale="en"]').click();await p.waitForFunction(()=>document.documentElement.lang==='en');
  }
  if(plan.files['myth-busters.html']){
   const r=await p.goto(url+'myth-busters',{waitUntil:'domcontentloaded',timeout:26000});
   state.mythStatus=r.status();const source=await r.text();
   if(!source.includes('siteLanguageFacts')||r.status()!==200)state.issues.push('myths cache');
   if(plan.files['script/myths-language.js']!==undefined){
    await p.waitForFunction(()=>document.querySelector('[data-i18n-myths]')?.shadowRoot?.querySelector('.myth-card'),undefined,{timeout:4200}).catch(()=>state.issues.push('widget'));
   }
   await shot('myths',390,790);
  }
 }catch(e){state.issues.push(e.message.slice(0,165))}
 finally{await ctx.close();out(path.join(dir,'visual.json'),state)}
 return {n,issues:state.issues,languages:state.languages,fonts:state.fonts,photos:state.views.length};
}
const cache=new Map();
(async()=>{
 const browser=await pw.chromium.launch({executablePath:browserPath});
 try{
 const input=process.argv.length>2?process.argv.slice(2):readline.createInterface({input:process.stdin,terminal:false});
 for await(const n of input){
 if(n==='stop')break;
 try{console.log(JSON.stringify(await check(browser,n)))}catch(e){console.log(JSON.stringify({n,issues:[String(e).slice(0,115)]}))}
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
