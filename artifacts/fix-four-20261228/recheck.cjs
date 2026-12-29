const {chromium}=require('C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/playwright-core');
const fs=require('fs'), path=require('path');
const doctors={'amit-kumar':300,'awinash-kumar':298,'deonis-xess':299,'priti-gupta':301};
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const write=(file,data)=>fs.writeFileSync(file,JSON.stringify(data,null,2));
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
async function check(slug,route){
const folder=path.join(__dirname,slug), base='https://digidr.app/'+slug, label=route.slice(1)||'home', out=path.join(folder,label+'.json');
fs.mkdirSync(folder,{recursive:true});const page=await browser.newPage({viewport:{width:1440,height:940},deviceScaleFactor:1});
page.setDefaultTimeout(8500);
const row={slug,route:label,errors:[],failed:[],fonts:[],availability:[],widths:[],css:[]};
const pending=[];
page.on('pageerror',e=>row.errors.push(e.message.slice(0,140)));
page.on('response',r=>{
 const url=new URL(r.url()),t=r.request().resourceType();
 if(t==='font'&&r.ok())row.fonts.push(url.hostname);
 if(r.status()>=400&&(['font','stylesheet','script','image'].includes(t)||url.pathname.includes(slug)))row.failed.push([r.status(),url.hostname,url.pathname.split('/').pop().slice(-60)]);
 if(url.pathname.includes('/Patient_Appointment/getappointment'))pending.push(r.json().then(x=>row.availability.push([r.status(),x.online,x.offline])).catch(()=>{}));
 if(!route&&url.pathname.includes('/microsites/'+slug+'/styles/')&&t==='stylesheet'&&r.ok()){
 const file=path.basename(url.pathname);row.css.push(file+url.search);
 if(/^[\w.-]+\.css$/.test(file))pending.push(r.body().then(b=>fs.writeFileSync(path.join(folder,file),b)).catch(()=>{}));
 }
});
try{
 const res=await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:50000});row.status=res.status();
 if(!route&&!await page.evaluate(()=>[...document.styleSheets].some(s=>s.href&&/8f2c4ae2fb|814a68134d|e56cd6e722|584214e308/.test(s.href))))await page.reload({waitUntil:'domcontentloaded'});await page.evaluate(()=>document.fonts.ready); await delay(750);
 row.meta=await page.evaluate(()=>({research:document.querySelectorAll('[class*="research-unavailable"]').length,version:[...document.styleSheets].map(s=>s.href).filter(h=>h&&/8f2c4ae2fb|814a68134d|e56cd6e722|584214e308/.test(h)).length,fellowship:document.querySelector('[data-hero-fellowship]')?.innerText,id:document.body.dataset.micrositeid,slug:document.body.dataset.slug,title:document.title,canonical:document.querySelector('link[rel=canonical]')?.href,h1:document.querySelector('h1')?.innerText,role:document.querySelector('.brand-role')?.innerText,fonts:[...new Set([...document.fonts].filter(x=>x.status==='loaded').map(x=>x.family))],tokens:document.body.innerText.includes('{{'),demo:document.body.innerText.match(/Dr\.\s+Dr\.?\s+\w+|\bOpthalmologist\b/gi),profile:document.querySelector('header img')?.naturalWidth,images:[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.getClientRects().length).map(i=>i.className),year:document.querySelector('[data-practising-since]')?.innerText}));
 for(const w of (route?[1440,768,390,320]:[1440,1201,1024,768,390,320])){
 await page.setViewportSize({width:w,height:940}); await delay(260);
 const geo=await page.evaluate(()=>{
 const rect=e=>{if(!e)return null;const b=e.getBoundingClientRect();return [b.x,b.y+scrollY,b.width,b.height].map(Math.round)};
 const q=s=>document.querySelector(s), box=s=>rect(q(s));
 const visible=e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
 const kickers=[...document.querySelectorAll('main [class*="kicker"], main .hero-role')].filter(visible).map(e=>{const s=getComputedStyle(e);return [e.closest('section')?.id,e.className,e.innerText.trim().slice(0,38),s.borderRadius,s.backgroundColor,s.display,s.padding,rect(e)]});
 const ab={};for(const n of ['#about','.about-layout','.about-content','.about-aside','.about-photo img','.about-heading','.about-title','.about-description','.read-more-wrap','.read-more-content','.read-more-btn'])ab[n]=box(n);
 const a=q('#about .about-content');
 return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,nav:!!visible(q('#menuToggle')),name:box('header .brand-name'),qr:!!visible(q('[data-profile-qr]')),booking:!!visible(q('#openBookingBtn')),about:ab,grid:a?[getComputedStyle(a).display,getComputedStyle(a).gridTemplateColumns,getComputedStyle(a).gridTemplateRows,getComputedStyle(a).gridTemplateAreas]:null,kickers};
 });row.widths.push(geo);
 if(!route&&[1440,768,390].includes(w)){
 await page.screenshot({path:path.join(folder,'hero-'+w+'.png'),timeout:14000});
 const about=page.locator('#about');
 if(await about.isVisible()){
 await about.evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await delay(550);
 await page.screenshot({path:path.join(folder,'about-'+w+'.png'),timeout:13000});
 const btn=about.locator('.read-more-btn').first();
 if(w!==768&&await btn.isVisible()){
 const measure=()=>about.evaluate(e=>{const b=e.querySelector('.read-more-btn'),c=e.querySelector('.read-more-content');return [b.getAttribute('aria-expanded'),Math.round(c.getBoundingClientRect().height),c.scrollHeight,Math.round(e.getBoundingClientRect().height)]});
 geo.before=await measure();
 try{await btn.click({timeout:3000}); await delay(600);geo.open=await measure();if(w===390||slug==='amit-kumar'&&w===1440){await about.evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await page.screenshot({path:path.join(folder,'expanded-'+w+'.png')})}
 await btn.click({timeout:3000});await delay(550);geo.closed=await measure()}catch(e){geo.toggleError=e.message.slice(0,140)}
 }
 await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await delay(300);
 }
 }else if(route&&w===390)await page.screenshot({path:path.join(folder,label+'.png')});
 }
 if(!route||route==='/myth-busters'){
 await page.setViewportSize({width:390,height:850});await delay(350);
 row.call=await page.evaluate(()=>{const l=document.querySelector('[data-profile-call]'),c=document.querySelector('[data-contact-phone]');return {enabled:!!l?.href,contact:c?c.href===l?.href:null,whatsapp:!!document.querySelector('[data-profile-whatsapp]')?.href,qrSource:!!document.querySelector('[data-side-rail]')?.dataset.qrcode}});
 const menu=page.locator('#menuToggle');
 if(await menu.isVisible()){await menu.click();await delay(300);row.menu=await page.locator('#mainNav a:visible').allTextContents();await menu.click();await delay(350)}
 if(await page.locator('[data-profile-qr]').isVisible()){
 await page.locator('[data-profile-qr]').click();await delay(500);row.qrOpen=await page.locator('#profile-qr[open]').isVisible();
 row.qrLoaded=await page.locator('#profile-qr img[alt*="QR"]').evaluate(img=>img.complete&&img.naturalWidth>0||new Promise(r=>{img.onload=()=>r(true);setTimeout(()=>r(false),3500)}));await page.keyboard.press('Escape');await delay(400);
 }
 if(!route&&await page.locator('#openBookingBtn').isVisible()){await page.locator('#openBookingBtn').click();await delay(450);row.bookingOpened=await page.locator('#bookingModal').isVisible();await page.keyboard.press('Escape')}
 const re=await page.reload({waitUntil:'domcontentloaded',timeout:45000});await delay(1200);
 row.reload=[re.status(),await page.evaluate(()=>[...document.styleSheets].some(s=>s.href&&/8f2c4ae2fb|814a68134d|e56cd6e722|584214e308/.test(s.href))),await page.locator('body').getAttribute('data-micrositeid'),await page.locator('[data-profile-qr]').isVisible()];
 }
} catch(e){row.failure=e.message.slice(0,360)}
finally{
 await Promise.allSettled(pending);row.fonts=[...new Set(row.fonts)];write(out,row);
 console.log(JSON.stringify([slug,label,row.status,row.meta?.id,row.meta?.title,row.meta?.version,row.meta?.role,row.widths[0]?.kickers?.filter(k=>k[4]==="rgba(0, 0, 0, 0)"||k[6]==="0px").map(k=>k[1]),row.widths.map(x=>x.overflow),row.availability[0],row.qrLoaded,row.reload,row.errors,row.failed,row.failure]));await page.close()
}
}
try{
for(const route of ['','/myth-busters','/privacy-policy','/terms-of-service'])await Promise.all(Object.keys(doctors).filter(s=>!route||s==='awinash-kumar').map(slug=>check(slug,route)))
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

