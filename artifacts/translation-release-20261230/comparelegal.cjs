const fs=require('node:fs'),path=require('node:path'),readline=require('node:readline');
const pw=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const base=__dirname;
const load=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const out=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2));
const browserPath=path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe');

const cache=new Map();
(async()=>{
 const browser=await pw.chromium.launch({executablePath:browserPath});
 try{
 for(const n of process.argv.slice(2)){
 const dir=path.join(base,n),plan=load(path.join(dir,'plan.json'));
 const url='https://digidr.app/'+plan.slug+'/';
 const checks=[];
 const ctx=await browser.newContext({viewport:{width:390,height:870},serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();
 let before=false,src='';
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
  if(before&&req.resourceType()==='document'&&req.frame()===p.mainFrame())return route.fulfill({body:src,contentType:'text/html; charset=utf-8'});
  return route.continue().catch(()=>{});
 });

 for(const page of ['privacy-policy','terms-of-service']){
  const errors=[];p.removeAllListeners('pageerror');p.on('pageerror',e=>errors.push(e.stack.slice(0,340)));
  const unpatch=html=>html.replace(/<link [^>]*\/styles\/language-picker\.css">\s*|<script [^>]*\/(?:language-picker|myths-language)\.js"><\/script>\s*/g,'').replace(/<link rel="stylesheet" href="[^"]*\/styles\/language-picker.css">\r?\n(?:<script[^\n]+<\/script>\r?\n)+(?=<\/head>)/g,'').replace(/\r?\n<div id="siteLanguageFacts" hidden [^>]*><\/div>\r?\n/,'').replace(/\r?\n<div class="language-picker" hidden>[\s\S]*?<\/div>\r?\n/,'').replace(/<div hidden inert data-language-sources>[\s\S]*?<\/div>\r?\n/g,'').replace(/<span class="locale-fragment" data-l10n[^>]*>([^<]*)<\/span>/g,'$1').replace(/ data-(?:l10n|i18n-myths)[\w-]*(?:="[^"]*")?/g,'');
  const fname=page?page+'.html':'index.html';
  if(unpatch(fs.readFileSync(path.join(dir,'out',fname),'utf8'))!==fs.readFileSync(path.join(dir,'before',fname),'utf8'))throw Error('Baseline mismatch');
  for(before of [false,true]){
   errors.length=0;
   const r=await p.goto(url+page,{waitUntil:'domcontentloaded',timeout:30000});
   if(!before){src=unpatch(await r.text());if(/language-picker\.(css|js)|siteLanguageFacts|myths-language\.js|class="language-picker"/.test(src))throw Error('unexpected markup '+src.match(/.{0,55}(?:language-picker|siteLanguageFacts|myths-language\.js).{0,55}/g).slice(0,6).join(' '))}
   await p.evaluate(async()=>{await document.fonts.ready});await p.waitForTimeout(450);
   let result=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,header:document.querySelector('header')?.offsetHeight,offscreen:[...document.body.querySelectorAll('*')].filter(x=>x.getBoundingClientRect().right>innerWidth+1).slice(0,6).map(x=>[x.tagName,x.className?.toString().slice(0,38),x.getBoundingClientRect().right])}));
   checks.push({page:page||'home',before,...result,errors:errors.slice()});
  }
 }
 out(path.join(dir,'comparelegal.json'),checks);console.log(n,checks.map(x=>x.errors.length),checks[0].errors[0]);
 await ctx.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
