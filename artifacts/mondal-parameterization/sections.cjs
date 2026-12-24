const {chromium}=require('playwright'),{renderPage}=require('../../scripts/mondal-renderer'),fs=require('fs'),assert=require('node:assert/strict');
const dir='microsite-arunoday-mondal-param/',ex=JSON.parse(fs.readFileSync(dir+'profile-example.json','utf8')),cache=new Map(),failures=[],evidence=[];
const origin='https://storage.googleapis.com/digidr/microsites/'+ex.slug+'/assets/';
const data={...ex,path:'/theme',userid:'87654',micrositeId:'428',googleanalyticsid:'G-TEST1010'};
const save=()=>fs.writeFileSync(__dirname+'/sections.json',JSON.stringify({evidence,failures},null,2));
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
 if(u.host==='fixture.test'&&u.pathname.endsWith('.png'))return r.fulfill({body:await require("qrcode").toBuffer('https://digidr.app/'+record.slug,{width:620}),contentType:'image/png',headers:{'Access-Control-Allow-Origin':'*'}});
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

const checked=async(label,check)=>{try{await check();console.log(label,'passed');evidence.push({label,ok:true})}catch(e){console.log(label,e.message.slice(0,195));failures.push([label,e.stack.slice(0,480)])}};
const video=n=>Array.from({length:n},(_,i)=>({youtubevideoid:'abcdEFGHij'+i,youtubetitle:'Health talk '+i,youtubedescription:'Advice',youtubethumbnail:origin+'consult.webp'}));
for(let n of [0,1,3,4,6])await checked('optional '+n,async()=>{
record={...data,hasdoctoryoutube:true,doctoryoutube:video(n),hasyoutubechannel:n>1,youtubechannelurl:'https://www.youtube.com/@test',images:n?[{image:'  '},{image:origin+'consult.webp'}]:[],hasresearchpaper:true,researchpaper:n?[{title:''},{title:'Paper one'},{title:'Paper two'}]:[{title:' '}],hasdoctorfaq:true,doctorfaq:n?[{faqquestion:'Incomplete'},{faqquestion:'Question?',faqanswer:'Answer.'}]:[{faqanswer:'Missing question'}]};
await go();
for(const [sel,num] of [['.faq-item',n?1:0],['.research-card',n?2:0],['.gallery-item',n?1:0],['.video-widget',n],['.video-widget:visible',Math.min(n,3)],['.video-channel-link:visible',n>1?1:0],['.video-toggle:visible',n>3?1:0]]){
 assert.equal(await p.locator(sel).count(),num,sel)
}
if(n>3){await click('.video-toggle');assert.equal(await p.locator('.video-widget:visible').count(),n);await click('.video-toggle');assert.equal(await p.locator('.video-widget:visible').count(),3)}
if(n){await click('.video-poster');await p.locator('.video-widget iframe').first().waitFor({state:'attached'});assert((await p.locator('.video-widget iframe').first().getAttribute('src')).includes('/embed/abcdEFGHij0'))}
});
for(const w of [1440,768,375])await checked('long profile '+w,async()=>{
record={...data,full_name:'Ananya D’Souza Basu Chattopadhyay Mukherjee Bhattacharya',introduction:[ex.introduction,ex.introduction].join('\n\n'),practising_since:'2012-06-01'};
await p.setViewportSize({width:w,height:915});await go();
assert.equal(await p.locator('[data-practising-since]').innerText(),'2012');
assert.equal(await p.locator('[data-mondal]').count(),0);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
record={...record,full_name:ex.full_name};await go();
if(await p.locator('.myths-peek-close').isVisible())await click('.myths-peek-close');
await p.locator('.read-more-wrap').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));await wait(150);
for(let stage of ['closed','open']){
 if(stage==='open'){await click('.read-more-btn');await wait(320);assert.equal(await p.locator('.read-more-btn').getAttribute('aria-expanded'),'true')}
 await p.locator('.read-more-content').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'start'}));await p.evaluate(()=>scrollBy(0,-145));await wait(120);
 const colors=await p.locator('.read-more-content p').evaluate(el=>{
 const f=getComputedStyle(el).color;
 let bg;for(let a=el;a;a=a.parentElement){let c=getComputedStyle(a).backgroundColor;if(c.startsWith('rgb(')){bg=c;break}}
 const lum=c=>c.match(/\d+/g).slice(0,3).map(n=>+n/255).map(x=>x<.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,n,i)=>s+n*[.2126,.7152,.0722][i],0);
 return {f,bg,contrast:(lum(bg)+.05)/(lum(f)+.05)}});
 evidence.push({w,stage,colors});assert(colors.contrast>=4.5);await snap('about-'+w+'-'+stage);
}
});
for(let w of [1440,390])for(html of ['index.html','myth-busters.html'])await checked('qr '+w+' '+html,async()=>{
record={...data,qrcode:'https://fixture.test/profile.png',...(w===390?{full_name:'Test Record',slug:'test-record'}:{})};
await p.setViewportSize({width:w,height:945});await go();assert.equal(await p.locator('[data-profile-call]').getAttribute('href'),'tel:+91'+ex.phone);
await click('[data-profile-qr]');await click('.qr-download');
const downloading=p.waitForEvent('download',{timeout:7000});await click('[data-qr-format="square"]');const dl=await downloading;
const png=await require('sharp')(await dl.path()).ensureAlpha().raw().toBuffer({resolveWithObject:true});
const code=require('jsqr')(new Uint8ClampedArray(png.data),png.info.width,png.info.height);
assert.equal(code?.data,'https://digidr.app/'+record.slug);assert(dl.suggestedFilename().includes(record.slug))
});
console.log('failures',failures.length);if(failures.length)process.exitCode=1;
}finally{save();await browser.close()}}
run().catch(e=>{console.error(e);process.exitCode=1});
