const {chromium}=require('C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/playwright-core');
const path=require('path'),fs=require('fs'),assert=require('assert');
const live=process.argv.includes('--live'),mode=live?'live':'preview',site=path.resolve('LIVE MICROSITES/amit-kumar'),host='https://storage.googleapis.com/digidr/microsites/amit-kumar/',url='https://digidr.app/amit-kumar';
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
const p=await b.newPage({viewport:{width:1440,height:900}});
const fonts=[],responses={},results=[];
p.on('pageerror',e=>console.log('page error',e.message.slice(0,100)));
p.on('response',r=>{if(r.request().resourceType()==='font')fonts.push([new URL(r.url()).host,r.status()]);if(/portrait\.(js|css)|cortex.svg|surgical-detail.webp/.test(r.url()))responses[r.url()]=r.status()});
if(!live){
await p.route(url+'*',r=>r.fulfill({path:__dirname+'/preview.html',contentType:'text/html'}));
await p.route(host+'**',r=>{const rel=r.request().url().split('?')[0].slice(host.length);return ['assets/cortex.svg','assets/surgical-detail.webp','styles/portrait.css','script/portrait.js'].includes(rel)?r.fulfill({path:path.join(site,rel),headers:{'access-control-allow-origin':'*'}}):r.continue()});
}
const response=await p.goto(url,{waitUntil:'domcontentloaded',timeout:40000});
console.log(response.status(),p.url());await p.waitForSelector('.ak-stage',{timeout:10000});
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(5450);
console.log(fonts,responses);
for(const width of [1440,390,768,320,1024,1201,820,375,960,1280]){
await p.setViewportSize({width,height:900});await p.waitForTimeout(260);
const info=await p.evaluate(()=>{
const q=s=>document.querySelector(s),style=s=>getComputedStyle(q(s)),rect=s=>q(s).getBoundingClientRect();
return {title:q('h1').innerText,width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,images:Array.from(q('.ak-stage').querySelectorAll('img'),i=>i.naturalWidth),contact:rect('.ak-contact').width,book:rect('.ak-actions button').width,stats:q('.ak-numbers').innerText,anchors:['#services','#contact-us'].every(s=>!!q(s)),sizes:['.hero-title','.hero-role','.ak-data p','.ak-numbers strong'].map(s=>style(s).fontSize),clipped:[...q('.ak-stage').querySelectorAll('.ak-data p,.hero-title,.hero-stat-box,.ak-actions,.ak-dock')].filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>n.className),myth:!!q('a[href*="myth-busters"]')};
});results.push(info);console.log(width,info.overflow,info.clipped,info.contact,info.book,...info.sizes);
if([1440,390,768,320,1024,820,1201].includes(width))await p.screenshot({path:__dirname+'/'+mode+width+'.jpg',quality:86,clip:{x:0,y:0,width,height:Math.ceil(await p.locator('#home').evaluate(n=>n.getBoundingClientRect().bottom))},fullPage:true,timeout:10000});
}
console.log(results[0]);
await p.mouse.move(1000,320);await p.waitForTimeout(580);const turn=()=>p.locator('.ak-stage').evaluate(n=>n.style.getPropertyValue('--turn'));
const motion=await turn();await p.emulateMedia({reducedMotion:'reduce'});await p.mouse.move(300,300);await p.waitForTimeout(180);
const reduced=await turn();console.log({motion,reduced});
fs.writeFileSync(__dirname+'/'+mode+'.json',JSON.stringify({results,responses,fonts,motion,reduced},null,2));
assert(results.every(i=>i.title==='Dr. Amit Kumar'&&!i.overflow&&!i.clipped.length&&i.images.every(Boolean)&&i.anchors&&!i.myth&&(!!i.contact!==!!i.book)));
assert(motion&&motion!=='0deg'&&reduced==='0deg');
assert(Object.keys(responses).length===4&&Object.values(responses).every(s=>s===200));
for(const anchor of ['#contact-us','#services']){
  await p.locator('.ak-actions a[href="'+anchor+'"]').click({timeout:4500});
  await p.waitForTimeout(1150);
  const y=await p.locator(anchor).evaluate(el=>el.getBoundingClientRect().top);
  console.log('destination',anchor,y);
  assert(y>-10&&y<innerHeightForTest());
  await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await p.waitForTimeout(220);
}
function innerHeightForTest(){return p.viewportSize().height}
const toggle=await p.evaluate(()=>{
const btn=document.querySelector('.ak-actions button');
btn.hidden=false;btn.style.display='';
return [btn.offsetWidth,document.querySelector('.ak-contact').offsetWidth];
});
console.log('simulated booking button and contact fallback widths',toggle);
assert(toggle[0]>0&&toggle[1]===0);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
