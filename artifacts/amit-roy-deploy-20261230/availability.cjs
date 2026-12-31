const {chromium}=require('C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/playwright-core');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
 const p=await browser.newPage({viewport:{width:375,height:812},reducedMotion:'reduce'});
 await p.route('**/*',r=>r.request().method()==='GET'&&!/clarity\.ms|google-analytics\.com|googletagmanager\.com/.test(r.request().url())?r.continue():r.abort());
 const response=p.waitForResponse(r=>r.url().includes('/Patient_Appointment/getappointment?'),{timeout:18000}).catch(()=>null);
 await p.goto('https://digidr.app/amit-roy',{waitUntil:'domcontentloaded',timeout:25000});
 const r=await response,body=r?await r.json():{};await p.waitForTimeout(700);
 const result={status:r?.status(),online:body.online,offline:body.offline,booking:await p.locator('#openBookingBtn').isVisible(),services:await p.locator('.suite-services').isVisible()};
 if(result.services){await p.locator('.suite-services').click({timeout:5000});await p.waitForTimeout(650);result.destination=new URL(p.url()).hash;result.servicesVisible=await p.locator('#services').evaluate(el=>el.getBoundingClientRect().top<innerHeight&&el.getBoundingClientRect().bottom>0)}
 console.log(result);fs.writeFileSync('availability-check.json',JSON.stringify(result,null,2));
 }finally{await browser.close()}
})()
