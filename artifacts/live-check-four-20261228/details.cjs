const {chromium}=require('C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/playwright-core');
const fs=require('fs'),path=require('path');
const slugs=['amit-kumar','deonis-xess','priti-gupta','awinash-kumar'];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
async function inspect(slug){
 const dir=path.join(__dirname,slug),base='https://digidr.app/'+slug;
 const p=await browser.newPage({viewport:{width:1440,height:920}});
 p.setDefaultTimeout(8000);
 const row={slug,sections:[]};
 try{
 if(slug==='amit-kumar'||slug==='deonis-xess'){
 const retryPage=await browser.newPage();
 try{const r=await retryPage.goto(base+'/myth-busters',{timeout:16000,waitUntil:'domcontentloaded'});row.mythRetry=r.status()}catch(e){row.mythRetry=e.message.split('\n')[0]}finally{await retryPage.close()}
 }
 await p.goto(base,{waitUntil:'domcontentloaded',timeout:40000});
 await p.evaluate(()=>document.fonts.ready);
 await wait(1600);
 row.rail=await p.evaluate(()=>({whatsapp:document.querySelector('.whatsapp-share')?.getAttribute('aria-label'),myth:!!document.querySelector('#mainNav a[href*="myth-busters"]'),research:!!document.querySelector('#research-papers'),placeholder:!!document.querySelector('.nav-research-unavailable')?.getClientRects().length,nav:[...document.querySelectorAll('header nav a,header #mainNav a')].filter(a=>a.getClientRects().length).map(a=>a.innerText.trim()),brokenFragments:[...new Set([...document.querySelectorAll('a[href*="#"]')].filter(a=>a.getClientRects().length&&a.hash.length>1&&a.hostname===location.hostname&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash))]}));
 for(const id of ['process','services','philosophy','contact-us','faq']){
 const section=p.locator('#'+id);
 if(!await section.isVisible())continue;
 await section.evaluate(e=>e.scrollIntoView({behavior:'instant',block:'start'}));await wait(450);
 const result=await section.evaluate(e=>{
 const k=e.querySelector('[class*="kicker"]'),s=k&&getComputedStyle(k);return {id:e.id,heading:e.querySelector('h2')?.innerText,style:s&&[s.borderRadius,s.backgroundColor,s.padding],imgs:[...e.querySelectorAll('img')].filter(i=>i.getClientRects().length&&i.getBoundingClientRect().top<innerHeight).map(i=>[i.className,i.naturalWidth])}});
 row.sections.push(result);
 if(slug==='amit-kumar')await p.screenshot({path:path.join(dir,id+'.png')});
 }
 row.faq=await p.evaluate(()=>{const q=document.querySelector('#faq button[aria-expanded],#faq summary');if(!q)return null;return q.tagName});
 if(row.faq){
  const q=p.locator('#faq button[aria-expanded],#faq summary').first();
  const state=()=>q.evaluate(e=>e.getAttribute('aria-expanded')??e.parentElement.open);
  const a=await state();await q.click({timeout:3000});await wait(420);const b=await state();await q.click({timeout:3000});await wait(400);row.faq=[a,b,await state()];
 }
 if(slug==='amit-kumar'){
 const css=fs.readFileSync(path.join(dir,'preview-only.css'),'utf8');
 await p.addStyleTag({content:css});row.preview=[];
 for(const w of [1440,1024,861,768,390,320]){
  await p.setViewportSize({width:w,height:940});await wait(280);
  const about=p.locator('#about');await about.evaluate(e=>e.scrollIntoView({behavior:'instant',block:'start'}));await wait(360);
  if([1440,390].includes(w)) await p.screenshot({path:path.join(dir,'preview-'+w+'.png')});
  const btn=about.locator('.read-more-btn');await btn.click();await wait(580);
  row.preview.push(await p.evaluate(()=>{
   const rect=s=>document.querySelector(s).getBoundingClientRect();
   const b=rect('#about .read-more-wrap'),i=rect('#about .about-aside'),l=rect('#about .about-description');
   return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,biographyTouchesImage:b.left<i.right&&b.right>i.left&&b.top<i.bottom&&b.bottom>i.top,leadingGap:Math.round(b.top-l.bottom),expanded:document.querySelector('#about button.read-more-btn').ariaExpanded,kickers:[...document.querySelectorAll('main [class*="kicker"]')].filter(e=>e.getClientRects().length).map(e=>[e.className,getComputedStyle(e).borderRadius,getComputedStyle(e).padding])}
  }));
  await btn.click();await wait(460);
 }
 }
 }catch(e){row.error=e.message.slice(0,310)}
 finally{fs.writeFileSync(path.join(dir,'details.json'),JSON.stringify(row,null,2));console.log(slug,JSON.stringify({...row,sections:row.sections.map(s=>s.id),preview:row.preview?.map(({kickers,...rest})=>rest)}));await p.close()}
}
try{await Promise.all(slugs.slice(0,2).map(inspect))}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
