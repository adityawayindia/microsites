const {chromium}=require('playwright'),m=require('mustache'),fs=require('fs'),sharp=require('sharp');
const src='microsite-arunoday-mondal',sample=JSON.parse(fs.readFileSync(src+'-param/profile-example.json')),out=__dirname+'/framed-',live=process.argv.includes('cdn'),root='https://storage.googleapis.com/digidr/microsites/arunoday-mondal/assets/';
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
const check=async name=>{
const res=await p.evaluate(()=>{
const one=s=>document.querySelector(s),rect=s=>one(s).getBoundingClientRect(),size=s=>getComputedStyle(one(s)).fontSize;
let r=rect('.portrait'),rail=rect('.profile-side-rail');let distance=innerWidth>=741?rail.left-r.right:null;return {distance,frame:Math.round(rect(".portrait-frame").width),width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,photo:one('.hero-image').naturalWidth,room:one('.hero-backdrop').naturalWidth,name:one('h1').textContent,title:size('.hero-title'),facts:size('.profile-facts p'),modes:one('.consultation-stat').innerText,fonts:[...new Set([...document.fonts].filter(x=>x.status==='loaded').map(x=>x.family))],small:[...document.querySelectorAll('.hero-stage :is(button,a,.social)')].filter(x=>x.offsetWidth&&Math.min(x.offsetWidth,x.offsetHeight)<44).map(x=>x.className),bottom:Math.round(rect('.hero-stage').bottom),clipped:[...document.querySelectorAll('.hero-stage :is(h1,h2,.profile-facts p,.hero-stat-box,.hero-tools)')].filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>x.className)}
});results.push({variant,state:name,...res});if(res.overflow||res.clipped.length||res.small.length||!res.room||!res.photo)console.log(name,res)}
await size(1440);await go();await p.keyboard.press('Escape');
for(let w of [1440,375,768,320,1024,1920,1280,1100,860,390,430,741,1240,1366,1180]){await size(w,w<=430?(w===375?812:900):920);await top();await snap('hero'+w);await check('hero'+w)}
await click('.language');await wait(400);for(let w of [375,1440]){await size(w,w===375?1120:920);await snap('bn'+w);await check('bn'+w)}
await click('.language');await wait(150);await check('english');
await click('.hero-book');await wait(220);await snap('booking');await p.locator('.booking-modal:visible').first().waitFor({timeout:2500}).catch(()=>console.log('inspect booking'));await p.keyboard.press('Escape')
if(param){over={hasFellowship:true,fellowship:'Advanced training in general practice and family medicine',full_name:'Verylongdoctornameforlayouttestingthatwrapsacrosslines Sharma',speciality:'General Physician and Family Medicine',profile:root+'portrait.webp'};modes={online:true,offline:true};await go();for(let w of [1440,768,320]){await size(w,1300);await check('long'+w);await snap('long'+w)}
over={hasmic:false,education:'',languages:'',languages_count:'',practising_since:'',mci:''};modes={online:false,offline:false};await size(1440);await go();for(let w of [1440,320]){await size(w,1040);await check('empty'+w);await snap('empty'+w)}}
console.log(variant,'complete');await p.close()}
await Promise.all(['source','param'].map(review));fs.writeFileSync(out+'results.json',JSON.stringify({results,errors},null,2));console.log(errors.slice(0,5),results[0])
}finally{await b.close()}})()
