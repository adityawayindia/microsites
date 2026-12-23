const {chromium}=require('playwright'),m=require('mustache'),fs=require('fs'),sharp=require('sharp');
const src='microsite-arunoday-mondal',sample=JSON.parse(fs.readFileSync(src+'-param/profile-example.json')),out=__dirname+'/gold-',live=process.argv.includes('cdn'),root='https://storage.googleapis.com/digidr/microsites/arunoday-mondal/assets/';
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
await size(1440);await go();await p.keyboard.press('Escape');
for(const w of [1440,375,768,320,1024,1240,1920,741,860,390,430,640,1100,1280,1366,'bn375','bn1440']){
 if(w==='bn375'){await click('.language');await wait(200)}
 const width=Number(String(w).replace('bn',''));
 await size(width,width===375?812:950);await top();await p.mouse.move(2,3);await snap('hero'+w);
 const r=await p.evaluate(()=>{
 const el=s=>document.querySelector(s),rect=s=>el(s).getBoundingClientRect(),badge=el('.portrait-award'),b=rect('.portrait-award'),fr=rect('.portrait-frame'),la=rect('.language'),sp=rect('.specialty'),ct=el('#contact-us').textContent;
 return {topGap:b.top-fr.bottom,clearance:innerWidth<=740?rect('.profile-facts').top-b.bottom:b.left-rect('.profile-facts').right,width:b.width,height:b.height,toggleWrap:la.top>sp.bottom, text:badge.innerText, font:getComputedStyle(badge).fontSize,ok:!!(b.top>=fr.bottom&&b.left>=0&&b.right<innerWidth&&b.height>=44&&document.documentElement.scrollWidth<=innerWidth&&!/9 am|10 am|By prior appointment only|আগে থেকে সময় নেওয়া/.test(ct)&&el('.hero-image').naturalWidth&&el('.hero-backdrop').naturalWidth)}
 });results.push({variant,w,...r});if(!r.ok||r.toggleWrap)console.log(variant,w,r)
 if(w===1440||w===375||w==='bn375'||w===768){
 await click('.portrait-award');await wait(250);
 if(await p.locator('.myths-peek-close').isVisible())await click('.myths-peek-close');await p.mouse.move(2,3);
 const top=await p.locator('#padma-shri').evaluate(el=>el.getBoundingClientRect().top);
 if(top<0||top>300)errors.push([w,'award anchor',top]);
 for(let [part,selector] of [['contact','#contact-us'],['award','#padma-shri']]){
 const section=p.locator(selector);await size(width,Math.max(1050,width===375?1170:1020));await section.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await wait(220);await section.screenshot({path:out+variant+'-'+part+w+'.jpg',quality:90,animations:'disabled'})}
 }}
await top();await p.emulateMedia({reducedMotion:'no-preference'});await wait(250);await p.locator('.portrait-award').focus();await p.keyboard.press('Enter');await wait(1100);
if(await p.locator('#padma-shri').evaluate(el=>el.getBoundingClientRect().top>350))errors.push('keyboard');
if(param){over={full_name:'Alternate Record',profile:root+'portrait.webp'};await go();if(await p.locator('.portrait-award').count())errors.push('unexpected badge')}
console.log(variant,'complete');await p.close()}
await Promise.all(['source','param'].map(review));fs.writeFileSync(out+'results.json',JSON.stringify({results,errors},null,2));console.log(errors.slice(0,5),results[0])
}finally{await b.close()}})()
