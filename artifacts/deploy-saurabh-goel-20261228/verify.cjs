const {chromium}=require('C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/playwright-core');
const fs=require('node:fs');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
const base='https://digidr.app/saurabh-goel';
const context=await browser.newContext();
const rows=[];
try{
await Promise.all(['','/myth-busters','/privacy-policy','/terms-of-service'].map(async route=>{
 const page=await context.newPage(), fonts=new Set(), errors=[];
 const availability=[];
 page.on('response',async r=>{
 if(r.url().includes('/Patient_Appointment/getappointment?')){
 const data=await r.json().catch(()=>({}));
 availability.push({status:r.status(),online:data.online,offline:data.offline});
 }
 });
 page.setDefaultTimeout(6000);
 page.on('pageerror',err=>errors.push(err.message.slice(0,125)));
 page.on('response',r=>{if(r.ok()&&r.request().resourceType()==='font')fonts.add(new URL(r.url()).hostname);if(r.status()>=400&&r.url().includes('saurabh-goel'))errors.push([new URL(r.url()).pathname,r.status()])});
 const response=await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:60000});
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(5500);
 const row={route:route||'home',status:response.status(),errors,widths:[]};
 for(const width of [1440,768,390]){
 await page.setViewportSize({width,height:900});await page.waitForTimeout(420);
 row.widths.push(await page.evaluate(()=>({width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,release:document.body.dataset.slug==="saurabh-goel" && /Saurabh\s+Goel/i.test(document.title) && document.body.dataset.micrositeid==="296" && !!document.querySelector('link[href*="saurabh-goel/styles/style.css"]'),visibleTokens:document.body.innerText.includes('{{'),booking:!!document.querySelector('#openBookingBtn')?.getClientRects().length,qr:!!document.querySelector('[data-profile-qr]')?.getClientRects().length})));
 if(route===''||width===390)await page.screenshot({path:__dirname+'/'+(route.slice(1)||'home')+'-'+width+'.png',timeout:15000});
 }
 row.practisingSince=await page.locator('[data-practising-since]').allTextContents(); row.title=await page.title();row.fonts=[...fonts];row.faces=await page.evaluate(()=>[...new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family))]);
 if(!route||route==='/myth-busters'){
 row.availability=availability;
 row.bookingState=await page.evaluate(()=>({hasDoctor:!!document.querySelector('#bookingForm')?.dataset.userid,hidden:document.querySelector('#openBookingBtn')?.hidden,display:document.querySelector('#openBookingBtn')?.style.display}));
 row.call=await page.evaluate(()=>({enabled:!!document.querySelector('[data-profile-call]')?.href,agrees:!document.querySelector('[data-contact-phone]')||document.querySelector('[data-contact-phone]').href===document.querySelector('[data-profile-call]')?.href}));
 if(await page.locator('[data-profile-qr]').isVisible()){
 await page.locator('[data-profile-qr]').click();
 row.qrOpened=await page.locator('#profile-qr[open]').isVisible();
 row.qrLoaded=await page.locator('#profile-qr img[alt*="QR"]').evaluate(img=>img.complete&&img.naturalWidth>0||new Promise(r=>{img.onload=()=>r(true);setTimeout(()=>r(false),4500)}));
 await page.keyboard.press('Escape');await page.waitForTimeout(400);
 }
 if(!route&&await page.locator('#openBookingBtn').isVisible()){
 await page.locator('#openBookingBtn').click();await page.waitForTimeout(650);
 row.bookingOpened=await page.locator('#bookingModal').isVisible();await page.keyboard.press('Escape');
 }
 }
 if(!route||route==='/myth-busters'){
 await page.reload({waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForTimeout(1600);
 row.warmReload=await page.evaluate(()=>({qr:!!document.querySelector('[data-profile-qr]'),share:!!document.querySelector('[data-profile-share]'),release:document.body.dataset.slug==="saurabh-goel" && /Saurabh\s+Goel/i.test(document.title) && document.body.dataset.micrositeid==="296" && !!document.querySelector('link[href*="saurabh-goel/styles/style.css"]')}));
 }
 rows.push(row);console.log(JSON.stringify(row));
}));
}finally{fs.writeFileSync(__dirname+'/browser.json',JSON.stringify(rows,null,2));await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
