const {chromium}=require('playwright'),{renderPage}=require('../../scripts/mondal-renderer'),fs=require('fs'),assert=require('node:assert/strict');
const dir='microsite-arunoday-mondal-param/',ex=JSON.parse(fs.readFileSync(dir+'profile-example.json','utf8')),cache=new Map(),failures=[],evidence=[];
const origin='https://storage.googleapis.com/digidr/microsites/'+ex.slug+'/assets/';
const data={...ex,path:'/theme',userid:'87654',micrositeId:'428',googleanalyticsid:'G-TEST1010'};
const save=()=>fs.writeFileSync(__dirname+'/flows.json',JSON.stringify({evidence,failures},null,2));
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function run(){
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});try{
const p=await browser.newPage({reducedMotion:'reduce',timezoneId:'Asia/Kolkata',viewport:{width:1440,height:960}});
p.setDefaultTimeout(5500);
let record=data,html='index.html',settings={online:false,offline:true},calls=[],posted=[],days=['Monday','Thursday'],raw;
p.on('pageerror',e=>failures.push('script '+e.message));
await p.route('**/*',async r=>{
 const req=r.request(),url=req.url(),u=new URL(url),fp=u.pathname.slice(7);
 if(u.host==='localhost'&&req.resourceType()==='document')return r.fulfill({body:renderPage(html,record),contentType:'text/html; charset=utf-8'});
 if(u.host==='localhost'&&u.pathname.startsWith('/theme/')&&/^(styles|script)\/[\w.-]+\.(js|css)$/.test(fp))return r.fulfill({path:dir+fp});
 if(u.host==='digidrapi.digidr.app'){
  calls.push(u.pathname+u.search);
  if(u.pathname.endsWith('/patient_appointment')){
    const params=await new Response(req.postDataBuffer(),{headers:{'Content-Type':req.headers()['content-type']}}).formData();
    let payload=Object.fromEntries(params);posted.push(payload);return r.fulfill({json:{data:{type:payload.Type}}});
  }
  const json=u.pathname.endsWith('/getappointment')?settings:u.pathname.endsWith('/getavailabledays')?days:u.pathname.endsWith('/getslots')?[{id:321,label:'10:00 AM'}]:u.pathname.endsWith('/visit')?{visitorCount:101}:[];
  return r.fulfill({json});
 }
 if(req.method()==='GET'&&(url.startsWith(origin)||['fonts.googleapis.com','fonts.gstatic.com','cdnjs.cloudflare.com','cdn.jsdelivr.net'].includes(u.host))){
  try{
   if(!cache.has(url))cache.set(url,r.fetch({timeout:14000}).then(async a=>{if(!a.ok())throw Error('HTTP '+a.status());return {body:await a.body(),contentType:a.headers()['content-type'],headers:{'Access-Control-Allow-Origin':'*'}}}));
   return await r.fulfill(await cache.get(url));
  }catch(e){failures.push(u.hostname+u.pathname+' '+e.message.slice(0,60));return r.abort().catch(()=>{})}
 }
 return r.abort()
});
const go=async()=>{calls=[];posted=[];await p.goto('http://localhost/'+html,{waitUntil:'load',timeout:48000});await p.evaluate(()=>document.fonts.ready);await wait(300)};
const snap=async name=>p.screenshot({path:__dirname+'/'+name+'.jpg',quality:88,animations:'disabled'});
const click=s=>p.locator(s).first().click();
await go();
const result=await p.evaluate(()=>({fonts:[...new Set([...document.fonts].filter(x=>x.status==='loaded').map(x=>x.family))],portrait:document.querySelector('.hero-image').naturalWidth,meta:JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent).image,phone:!!window.intlTelInput}));
evidence.push(result);console.log(result);
for(const w of [1440,768,390]){
 await p.setViewportSize({width:w,height:w===390?865:950});await p.evaluate(()=>scrollTo(0,0));await wait(200);
 await snap('hero-'+w);
 const bg=await p.evaluate(()=>innerWidth<=740?getComputedStyle(document.querySelector('.portrait'),'::before').backgroundImage:getComputedStyle(document.querySelector('.hero-stage')).backgroundImage);
 assert(bg.includes(origin+'clinical-waves.svg'));assert.equal(result.meta,ex.profile);assert(result.portrait>0);
}
await p.setViewportSize({width:1440,height:960});
const check=async mode=>{
 settings={online:['online','both'].includes(mode),offline:['offline','both'].includes(mode)};
 await go();const log={mode};evidence.push(log);
 const available=calls.some(s=>s.includes('getappointment?userid=87654'));assert(available);
 log.ctas=await p.locator('.cta-btn:visible').count();log.stat=await p.locator('.consultation-stat').innerText();
 if(mode==='disabled'){assert.equal(log.ctas,0);assert(log.stat.includes('Not Enabled'));return}
 assert(log.ctas>0);if(mode==='both'){assert(log.stat.includes('Online')&&log.stat.includes('Offline'));return}
 await click('#openBookingBtn');await p.locator('#bookingModal.is-open').waitFor();
 assert(calls.some(s=>s.includes('getavailabledays?userid=87654')));
 assert(await p.locator('#submitBtn').isDisabled());assert.equal(await p.locator('#preferredTime option').count(),1);
 await p.fill('#fullName','Test Patient');await p.fill('#phone','9876543210');await p.fill('#email','qa@example.invalid');await p.fill('#reason','Local verification only');
 await click('#preferredDateText');await wait(240);
 const grid=()=>p.evaluate(()=>Array.from(document.querySelectorAll('button.booking-calendar-day:enabled'),el=>{
 const d=new Date(document.querySelector('[data-cal-title]').innerText);d.setDate(Number(el.innerText));const today=new Date();today.setHours(0,0,0,0);
 return [d.toLocaleDateString('en-US',{weekday:'long'}),d>=today]}));
 let enabled=await grid();if(!enabled.length){await click('[data-cal-next]');await wait(150);enabled=await grid()}
 log.calendar=enabled;assert(enabled.length&&enabled.every(([d,valid])=>days.includes(d)&&valid));
 await click('button.booking-calendar-day:enabled');await p.waitForFunction(()=>document.querySelector('#preferredTime option[value="321"]'));
 assert(calls.some(s=>s.endsWith('/getslots')));await p.selectOption('#preferredTime','321');
 if(mode==='offline')await p.setInputFiles('#report',{name:'qa.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4\n%%EOF')});
 await wait(300);assert.equal(posted.length,0);assert(await p.locator('#submitBtn').isDisabled());
 await click('#consentCheckbox');await p.locator('#consentModal.is-open').waitFor();
 await p.locator('.consent-modal-dialog').evaluate(e=>e.scrollTop=e.scrollHeight);await wait(400);await click('#consentAgreeBtn');await wait(220);
 await click('#submitBtn');await p.locator('#customPopup').waitFor();log.confirmation=await p.locator('#customPopup').innerText();
 assert.equal(posted.length,1);const body=posted[0];log.fields=Object.keys(body);
 for(let k of 'DoctorId FullName Phone Email Date Type Day SlotId Time Reason'.split(' '))assert(body[k],k);
 assert.equal(body.Type,mode);assert.equal(body.DoctorId,'87654');assert.equal(body.SlotId,'321');assert(days.includes(body.Day));
 if(mode==='offline'){assert(body.Upload);assert(log.confirmation.includes(ex.clinicname))}else assert(log.confirmation.toLowerCase().includes('online'));
};
for(const mode of ['offline','online','both','disabled']){try{await check(mode);console.log(mode,'passed')}catch(e){console.log(mode,e.message.slice(0,250),calls.slice(-7));failures.push([mode,e.stack.slice(0,600)]);await snap('failure-'+mode)}}
console.log('errors',failures.length);if(failures.length)process.exitCode=1;
}finally{save();await browser.close()}}
run().catch(e=>{console.error(e);process.exitCode=1});
