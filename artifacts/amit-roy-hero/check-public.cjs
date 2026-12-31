const fs=require('fs'),path=require('path'),lib='C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/';
const {chromium}=require(lib+'playwright-core'),sharp=require(lib+'sharp'),url='https://digidr.app/amit-roy',src='../../Nephrology (30)/microsite-nephrology-21-male';
const read=f=>fs.readFileSync(f,'utf8'),prod=process.argv.includes('live'),test=process.argv.includes('test'),rows=[];
function adapt(html){
 const next=read('preview.html');
 return html.replace(/family=DM\+Sans[^"]+/,next.match(/family=DM\+Sans[^"]+/)[0])
 .replace(/nephrology-edition.css\?v=\w+/,next.match(/nephrology-edition.css\?v=\w+/)[0])
 .replace(/(<figure class="suite-image">[^\n]*?)<\/figure>/,'$1\n'+read('mark.svg').trim()+'\n</figure>')
 .replace(/<div class="suite-art" aria-hidden="true">.*?<\/div>/,read('sweep.html').trim());
}
async function run(b,variant){
 const p=await b.newPage({viewport:{width:1440,height:950},reducedMotion:'reduce'});
 const source=variant==='source',target=source?require('url').pathToFileURL(path.resolve(src,'index.html')).href:url;
 const errors=[],fonts=new Set(),asset=[];
 p.on('pageerror',e=>errors.push(e.message.slice(0,120)));
 p.on('response',r=>{if(r.ok()&&r.request().resourceType()==='font')fonts.add(new URL(r.url()).hostname);if(r.url().includes('nephrology-edition.css'))asset.push([r.url(),r.status()])});
 await p.route('**/*',async r=>{
 const req=r.request(),u=new URL(req.url());
 if(!['GET','HEAD'].includes(req.method())||/clarity\.ms|google-analytics\.com|googletagmanager\.com/.test(req.url()))return r.abort();
 if(!prod){
 if(req.url()===target){
 if(source)return r.fulfill({body:read('sample.html'),contentType:'text/html'});
 let body=adapt(await (await r.fetch()).text());
 if(variant==='long')body=body.replaceAll('Amit Roy','SampleDoctorWithExtraLongFamilyNameAcrossSmallScreens Example');
 return r.fulfill({body,contentType:'text/html'});
 }
 if(u.pathname.endsWith('nephrology-edition.css'))return r.fulfill({body:read('preview.css'),contentType:'text/css'});
 if(['book','long'].includes(variant)&&u.pathname.endsWith('/getappointment'))return r.fulfill({json:{online:true,offline:true},headers:{'access-control-allow-origin':'*'}});
 }
 return r.continue();
 });
 const res=await p.goto(target,{waitUntil:'domcontentloaded',timeout:45000});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1850);
 if(!source)await p.mouse.wheel(0,4);await p.waitForTimeout(230);
 const sizes=test?[1440,375,320,360,390,480,640,641,768,800,801,820,900,930,931,1024,1100,1101,1200,1201,1280,1536,1900,667]:[1440,375,768,1024,320];
 for(const width of sizes){
 await p.setViewportSize({width,height:width===667?375:width<641?812:950});await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(120);
 const data=await p.evaluate(()=>{
 const $=s=>document.querySelector(s),rect=s=>$(s).getBoundingClientRect(),style=s=>getComputedStyle($(s));
 const photo=rect('.suite-image'),title=rect('.hero-title'),stage=rect('#home'),links=rect('.suite-links .social-links'),data=rect('.suite-data'),mark=rect('.renal-mark');
 const visible=s=>!!$(s)?.getClientRects().length;
 const overlap=(a,b)=>a.right>b.left+1&&b.right>a.left+1&&a.bottom>b.top+1&&b.bottom>a.top+1;
 return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,stage:Math.round(stage.height),name:style('.hero-title').fontSize,role:style('.hero-role').fontSize,details:style('.hero-credentials span').fontWeight,action:visible('.suite-services')?'Services':visible('.suite-actions button')?'Book':'absent',photo:Math.round(photo.width),collisions:[['photo/title',photo,title],['data/photo',data,photo],['data/mark',data,mark],['data/links',data,links]].filter(([n,a,b])=>overlap(a,b)).map(x=>x[0]),bleed:[...document.querySelectorAll('.suite-layout :is(p,button,a,span,strong,h1,figure,.hero-stat-box,.social-links)')].filter(e=>e.getClientRects().length&&(e.getBoundingClientRect().left< -1||e.getBoundingClientRect().right>innerWidth+1||e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')).map(e=>e.className),fonts:[...new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family))]};
 });
 rows.push({variant,...data});
 if([1440,375].includes(width)||data.overflow||data.collisions.length||data.bleed.length) console.log(variant,width,data.overflow,data.action,data.stage,data.collisions,data.bleed,data.fonts.includes('DM Serif Display'));
 if(!test||[1440,375,320,768,801,931,1024,1101,1900,640,667].includes(width)){
 const file=variant+width;
 const shot=await p.screenshot({type:'jpeg',quality:92,animations:'disabled'});fs.writeFileSync(file+'.jpg',shot);if(width>1024)await sharp(shot).resize(1050).toFile(file+'-view.jpg');
 }
 if(width===375&&variant==='book'&&data.action==='Book'){
 await p.locator('.suite-actions button').click({timeout:4000});console.log('Booking dialog',await p.locator('#bookingModal').isVisible());await p.locator('#bookingModalClose').click();
 }
 }
 if(prod){await p.setViewportSize({width:375,height:812});await p.locator('.suite-services').click({timeout:4000});await p.waitForTimeout(800);console.log('Services in view',await p.locator('#services').evaluate(e=>e.getBoundingClientRect().top<innerHeight&&e.getBoundingClientRect().bottom>0));} console.log(variant,res.status(),asset,errors,[...fonts]);await p.close();
}
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{await Promise.all((prod?['live']:test?['roy','source','book','long']:['roy','source']).map(v=>run(b,v)))}finally{await b.close();fs.writeFileSync(prod?'live.json':'measurements.json',JSON.stringify(rows,null,2))}})()

