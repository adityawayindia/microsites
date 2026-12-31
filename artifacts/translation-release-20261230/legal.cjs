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

 try {
  for(const [page,f] of [['privacy-policy','privacy'],['terms-of-service','terms']]){
    await p.setViewportSize({width:390,height:795});
    const r=await p.goto(url+page,{waitUntil:'domcontentloaded',timeout:25000});
    const html=await r.text();
    await p.evaluate(async()=>{await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2700))])});
    const v=await p.evaluate(()=>({title:document.title,heading:document.querySelector('h1')?.innerText,overflow:document.documentElement.scrollWidth-innerWidth, exposed:[...document.querySelectorAll('#siteLanguage,.language-picker,.read-toggle,.read-in-label')].some(el=>el.getClientRects().length>0),fields:document.querySelectorAll('[data-l10n],[data-l10n-fact]').length}));
    v.page=f;v.status=r.status();v.config=html.includes('digidr-i18n-config');v.active=html.includes('siteLanguageFacts')&&html.includes('script/language-picker.js');state.views.push(v);
    if(!v.active||v.status!==200||!v.heading||v.exposed||v.overflow>1||!v.fields)state.issues.push(f);
    await p.screenshot({path:path.join(dir,f+'.jpg'),quality:79,clip:{x:0,y:0,width:390,height:660},timeout:9500});
  }
 }catch(e){state.issues.push(e.message.slice(0,130))}
 finally{await ctx.close();out(path.join(dir,'legal.json'),state)}
 return {n,issues:state.issues,photos:state.views.length};
}
const cache=new Map();
(async()=>{
 const browser=await pw.chromium.launch({executablePath:browserPath});
 try{
 const docs=load(path.resolve(base,'..','local-translations-1798547861417','docs.json'));
 const names=process.argv.length>2?process.argv.slice(2):Object.keys(docs);
 for(const n of names){
  if(!fs.existsSync(path.join(base,n,'verified.json')))continue;
  const r=await check(browser,n);if(r.issues.length)console.log(JSON.stringify(r));
 }
 console.log('Done',names.length)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
