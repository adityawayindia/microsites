const {chromium}=require('C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/playwright-core');
const fs=require('node:fs'), crypto=require('node:crypto');
const site='https://digidr.app/amit-roy';
const folder='../../LIVE MICROSITES/amit-roy/';
const digest=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});
const rows=[];
try{
 const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 await ctx.route('**/*',r=>{
  let req=r.request();
  if(!['GET','HEAD'].includes(req.method())||/clarity\.ms|google-analytics\.com|googletagmanager\.com/.test(req.url()))return r.abort();
  return r.continue();
 });
 await Promise.all(['','/privacy-policy','/terms-of-service'].map(async route=>{
 const p=await ctx.newPage(), name=route.slice(1)||'home',fonts=new Set(),errors=[],assets=[],pending=[];
 p.setDefaultTimeout(7000);
 p.on('pageerror',error=>errors.push(error.message.slice(0,120)));
 p.on('response',r=>{
 const u=new URL(r.url());
 if(r.ok()&&r.request().resourceType()==='font')fonts.add(u.host);
 if(r.status()>=400&&u.pathname.includes('amit-roy'))errors.push([u.pathname,r.status()]);
 if(u.pathname.includes('/microsites/amit-roy/')&&/nephrology-edition\.css$|script\/index\.js$|practice-ambient\.webp$/.test(u.pathname)){
 const f=u.pathname.split('/amit-roy/')[1];pending.push(r.body().then(data=>assets.push({file:f,version:u.search,status:r.status(),match:digest(data)===digest(fs.readFileSync(folder+f))})).catch(e=>errors.push(e.message.slice(0,100))))}
 });
 const res=await p.goto(site+route,{waitUntil:'domcontentloaded',timeout:45000});
 await p.evaluate(async()=>{await document.fonts.ready;for(const i of document.querySelectorAll('main img'))i.loading='eager'});
 await p.waitForTimeout(3700);
 const row={name,status:res.status(),url:p.url(),title:await p.title(),assets,errors,widths:[]};
 for(let width of [1440,768,375,320]){
 await p.setViewportSize({width,height:width>700?900:812});await p.waitForTimeout(230);
 const info=await p.evaluate(()=>{
 const visible=el=>el&&el.getClientRects().length>0;
 let labels=[...document.querySelectorAll('.hero-role,[class$="-kicker"],.legal-meta')].filter(visible);
 const pills=labels.filter(e=>{let s=getComputedStyle(e);return parseFloat(s.borderRadius)>100&&s.backgroundColor!=='rgba(0, 0, 0, 0)'});
 return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,labels:labels.length,pills:pills.length,about:document.querySelector('.about-kicker')?.innerText,booking:visible(document.querySelector('#openBookingBtn')),missingImages:[...document.querySelectorAll('main img')].filter(e=>visible(e)&&!e.naturalWidth).length,tokens:document.body.innerText.includes('{{'),fonts:[...new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family))]};
 });
 row.widths.push(info);
 if(!route||width===375)await p.screenshot({path:name+'-'+width+'.jpg',type:'jpeg',quality:90,animations:'disabled',timeout:15000});
 if(!route&&[1440,375].includes(width)){
 await p.screenshot({path:'full-'+width+'.jpg',type:'jpeg',fullPage:true,quality:88,animations:'disabled',timeout:15000});
 if(info.booking){
 await p.locator('#openBookingBtn').click();
 info.dialog=await p.locator('#bookingModal').isVisible();
 await p.locator('#bookingModalClose').click();
 }
 }
 }
 await Promise.all(pending);
 row.fonts=[...fonts];
 rows.push(row);
 console.log(name,row.status,row.title,assets,row.fonts,errors,row.widths.map(w=>[w.width,w.overflow,w.labels,w.pills,w.missingImages,w.dialog,w.about]));
 }));
}finally{fs.writeFileSync('live-checks.json',JSON.stringify(rows,null,2));await b.close()}
})().catch(err=>{console.error(err.message);process.exitCode=1})
