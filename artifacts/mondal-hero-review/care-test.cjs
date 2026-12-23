const {chromium}=require('playwright'),m=require('mustache'),fs=require('fs'),sharp=require('sharp');
const src='microsite-arunoday-mondal',sample=JSON.parse(fs.readFileSync(src+'-param/profile-example.json')),out=__dirname+'/care-',live=process.argv.includes('cdn'),root='https://storage.googleapis.com/digidr/microsites/arunoday-mondal/assets/';
let data={...sample,path:'',micrositeId:42,userid:'test',googleanalyticsid:'G-TESTID',qrcode:'http://localhost/assets/profile-qr.png',images:['portrait.webp','consultation.webp','checkup.jpg'].map(x=>({image:root+x})),hasresearchpaper:true,researchpaper:[{title:'In the press · A free medical centre in the Sundarbans',journal:'The Better India',year:'2024',link:'https://thebetterindia.com/336663/padma-shri-doctor-arunoday-mondal-sujan-free-medical-centre-sundarbans-west-bengal/'}]}
const bin='C:/Users/Lenovo/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe'
;(async()=>{const b=await chromium.launch({executablePath:bin});try{
const results=[],errors=[];
async function review(variant){
let param=variant==='param',dir=src+(param?'-param':''),over={},modes={online:false,offline:true};
const cdn=new Map();let p=await b.newPage({reducedMotion:'reduce'});p.setDefaultTimeout(15000)
p.on('pageerror',e=>errors.push([variant,e.message]))
await p.route('**/*',async r=>{let u=new URL(r.request().url()),f=u.pathname;
if(u.host==='digidrapi.digidr.app')return r.fulfill({json:f.includes('getappointment')?modes:f.endsWith('/visit')?{visitorCount:203}:[]});
if(u.href.startsWith(root)) f='/assets/'+u.href.slice(root.length);
else if(u.host!=='localhost'){
 if(live&&['fonts.googleapis.com','fonts.gstatic.com','cdnjs.cloudflare.com','cdn.jsdelivr.net'].includes(u.host)&&r.request().method()==='GET'){
 try{if(!cdn.has(u.href))cdn.set(u.href,r.fetch({timeout:12000}).then(async res=>({contentType:res.headers()['content-type'],body:await res.body(),headers:{'Access-Control-Allow-Origin':'*'}})));let response=await cdn.get(u.href);return r.fulfill(response).catch(()=>{})}catch(e){errors.push(['cdn',u.href]);return r.abort()}}
 return r.abort()}
let file=dir+f;if(f==='/assets/profile-qr.png')file=src+f;
if(!fs.existsSync(file)||!fs.statSync(file).isFile()){errors.push(['file',file]);return r.abort()}
if(param&&f.endsWith('.html'))return r.fulfill({contentType:'text/html; charset=utf-8',body:m.render(fs.readFileSync(file,'utf8'),{...data,...over})});
return r.fulfill({path:file, headers:{'Access-Control-Allow-Origin':'*'}})})
const wait=ms=>p.waitForTimeout(ms),size=async(w,h=900)=>{await p.setViewportSize({width:w,height:h});await wait(90)},go=async(f='index')=>{await p.goto('http://localhost/'+f+'.html',{waitUntil:'domcontentloaded'});await p.evaluate(()=>document.fonts.ready);await wait(380)},snap=async(name)=>{await p.screenshot({path:out+variant+'-'+name+'.jpg',quality:92,animations:'disabled'})},click=async s=>p.locator(s).first().click(),top=async()=>{await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await wait(90)}
await size(1440);await go();console.log(variant,await p.evaluate(()=>[...document.fonts].filter(x=>x.status==='loaded').map(x=>x.family)));await p.keyboard.press('Escape');
for(const w of [1893,1514,1440,375,768,320,1024,1240,1920,741,860,390,430,640,1100,1280,1366,836,900,980,1150,1239,1536,1600,740,2560,880,920,940,960,1001,1050,1080,1160]){
 await size(w,w===1893?905:w===1514?724:w===375?812:950);await top();await snap('hero'+w);if(w===1440){await p.locator('.expert-badge').hover();await snap('highlight');await p.locator('.locations').hover();await wait(250);await snap('hover');console.log(variant,await p.evaluate(()=>[...document.querySelectorAll('.cta-btn,.cta-btn span,.locations i,.chatbot-fab-text,.specialty')].map(n=>[n.className,getComputedStyle(n).color,getComputedStyle(n).backgroundImage.includes('gradient')])));await p.mouse.move(2,2)}

 const r=await p.evaluate(()=>{
 const el=s=>document.querySelector(s),rect=s=>el(s).getBoundingClientRect(),badge=el('.expert-badge'),b=rect('.expert-badge'),ct=el('#contact-us').textContent;
 let scope=rect('.portrait-stethoscope'),photo=rect('.portrait-frame'),stage=rect('.hero-stage'),obstructed=[...document.querySelectorAll('.hero-tools>*:not([hidden]),.profile-facts p,.hero-stat-box,.social-links .social')].filter(n=>{let r=n.getBoundingClientRect();return r.width&&scope.right>r.left&&scope.left<r.right&&scope.bottom>r.top&&scope.top<r.bottom}).map(n=>n.className);
const fits=scope.left>=0 && scope.bottom<stage.bottom&&scope.top>photo.top+photo.height*.47&&el('.portrait-stethoscope').naturalWidth===490&&el('.portrait-stethoscope').naturalHeight===565&&getComputedStyle(el('.portrait-stethoscope')).animationName==='none'&&!obstructed.length;
return {fits,obstructed,left:Math.round(scope.left),width:b.width,height:b.height,text:badge.innerText, font:getComputedStyle(badge).fontSize,ok:!!(fits&&badge.scrollWidth<=badge.clientWidth+1&&b.height<=50&&b.bottom<=rect('h1').top&&b.left>=0&&b.right<innerWidth&&b.height>=44&&!el('.language,.portrait-award')&&!el('.hero-tools .cta-btn,#contact-us .directions')&&!ct.includes('Get directions')&&el('.locations').hash==='#contact-us'&&el('.languages')&&document.documentElement.scrollWidth<=innerWidth&&!/9 am|10 am|By prior appointment only/.test(ct)&&el('.hero-image').naturalWidth&&el('.hero-backdrop').naturalWidth)}
 });results.push({variant,w,...r});if(!r.ok)console.log(variant,w,r)
}
await size(1440);await top();await p.locator('.expert-badge').focus();await p.keyboard.press('Enter');await wait(300);
if(await p.locator('#padma-shri').evaluate(el=>el.getBoundingClientRect().top>300))errors.push('award link');
if(await p.locator('.myths-peek-close').isVisible())await click('.myths-peek-close');
for(const w of [1440,375,768,320,1001,1024,1280,1920,2560,430]){
await size(w,1050);
let s=p.locator('#sujan');await s.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await p.locator('#sujan>img').evaluate(img=>img.decode());await wait(120);
await s.screenshot({path:out+variant+'-community'+w+'.jpg',quality:92,animations:'disabled'});
if(!await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#sujan>img').naturalWidth===1774))errors.push('community '+w)
}
await size(1440);await top();await click('.locations');await wait(700);if(!await p.locator('#contact-us').evaluate(el=>el.getBoundingClientRect().top<innerHeight))errors.push('contact link');
await click('.contact-cta-btn');await p.locator('.booking-modal:visible').first().waitFor({timeout:3000});await p.keyboard.press('Escape');
for(let [key,selector] of [['award','#padma-shri'],['about','#about'],['services','#services'],['contact','#contact-us'],['research','#research-papers'],['faq','#faq'],['footer','.site-footer']]){
 const section=p.locator(selector);if(!await section.isVisible())continue;
 await section.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await wait(270);
 await snap(key)
}
await top();await click('#openBookingBtn');await p.locator('.booking-modal:visible').first().waitFor({timeout:3000});await wait(300);await snap('booking');await p.keyboard.press('Escape');
await top();await p.emulateMedia({reducedMotion:'no-preference'});await wait(250);let a=await p.locator('.portrait-stethoscope').evaluate(el=>getComputedStyle(el).animationName);if(a!=='stethoscope-float')errors.push(a);
await p.emulateMedia({reducedMotion:'reduce'});
for(const name of ['myth-busters','privacy-policy','terms-of-service']){await go(name);await wait(200);await snap(name);await size(375,812);await snap(name+'375');await size(1440)}
if(param){over={full_name:'Alternate Record',profile:root+'portrait.webp'};await go();if(await p.locator('.expert-badge').count())errors.push('unexpected badge')}
console.log(variant,'complete');await p.close()}
await Promise.all(['source','param'].map(review));fs.writeFileSync(out+'results.json',JSON.stringify({results,errors},null,2));console.log(errors.slice(0,5),results[0])
}finally{await b.close()}})()


