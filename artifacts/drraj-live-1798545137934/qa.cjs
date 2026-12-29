const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));


const base='https://digidr.app/drraj/';
async function run(engine,width){
 const b=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 
 try{
 const p=await b.newPage({viewport:{width,height:850}});
 const errors=[];p.on("pageerror",e=>errors.push(e.message.slice(0,115)));
 await p.addInitScript(()=>{
  window.pickerSeen=false;
  function frame(){if([...document.querySelectorAll('.language-picker,#siteLanguage,.read-toggle,.read-in-bar')].some(el=>el.getClientRects().length && getComputedStyle(el).visibility==='visible'))window.pickerSeen=true;requestAnimationFrame(frame)}
  requestAnimationFrame(frame)
 });
 for(const slug of ['','myth-busters','privacy-policy','terms-of-service','reload']){
  const opt={waitUntil:'domcontentloaded',timeout:28000};
  const r=slug==='reload'?await p.goto(base,opt).then(()=>p.reload(opt)):await p.goto(base+slug,opt);
  await p.waitForTimeout(750);
  const status=await p.evaluate(()=>{
   const get=s=>document.querySelector(s),text=s=>get(s)?.innerText.trim().replace(/\s+/g,' ').slice(0,60);
   return {updated:!!get('#siteLanguageFacts'),enabled:!!get('#digidr-i18n-config'),seen:window.pickerSeen,lang:document.documentElement.lang,name:text('.brand-name'),spec:text('.brand-role'),heading:text('h1'),assets:performance.getEntriesByType('resource').filter(e=>e.name.includes('/language-picker.')).map(e=>e.responseStatus),overflow:document.documentElement.scrollWidth>innerWidth+1}
  });
  console.log(engine.name(),width,slug||'home',r.status(),JSON.stringify(status));
  if(!r.ok()||(!status.enabled && status.seen)||!status.updated)process.exitCode=1;
 }
 console.log(engine.name(),'errors',errors.slice(0,4))
 }finally{await b.close()}
}
Promise.allSettled([run(chromium,1440),run(webkit,390)]).then(a=>a.forEach(v=>{if(v.reason){console.error(v.reason);process.exitCode=1}}));

