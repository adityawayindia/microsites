const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const pw=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const Mustache=require(path.resolve('scripts/mondal-renderer/node_modules/mustache'));
const D=__dirname,docs=load(path.join(D,'docs.json')),origin='http://127.0.0.1:4179/',assets=new Map();
function load(f){return JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))}
function save(f,data){fs.writeFileSync(f,JSON.stringify(data,null,1))}
function checksum(f){return fs.existsSync(f)?crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'):null}
const mime={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.avif':'image/avif'};
function render(s,meta){
 if(meta.static)return s;
 const record={full_name:meta.name.replace(/^Dr\.?\s+/,'').trim(),slug:meta.slug,speciality:meta.role,profile:meta.photo||'assets/test-profile.svg',path:'.',micrositeId:meta.id,userid:String(meta.id),
 awards:'MBBS',education:'MD',mci:'12345',hasmic:true,languages:'English, Hindi',languages_count:2,practising_since:'2010',consultation_modes_count:2,online:true,offline:true,hasonline:true,hasoffline:true,hasappointment:true,hasbooking:true,
 no_about:true,no_banner:true,no_services:true,no_faq:true,no_gallery:true,date:'1 January 2026',year:'2026',phone:'',email:'',city:'',experience:'16',country:'India'};
 if(s.includes('data-doctor_name="{{full_name}}"'))record.full_name=meta.name;
 return Mustache.render(s,record);
}
function routeHandler(stage,meta,options){
 const root=path.resolve(meta.root),patch=path.join(stage,'patch'),qa=path.join(stage,'qa');
 return async route=>{
 const req=route.request(),url=new URL(req.url()),local=url.origin+'/'===origin;
 try{
 if(req.method()!=='GET')return await route.abort();
 if(!local){
  const allowed=(url.protocol==='https:' && (['fonts.gstatic.com','fonts.googleapis.com','cdnjs.cloudflare.com','cdn.jsdelivr.net','unpkg.com','use.fontawesome.com','kit.fontawesome.com'].includes(url.hostname) || url.hostname==='storage.googleapis.com' && req.resourceType()==='image' && url.pathname.startsWith('/digidr/')));
  if(!allowed)return await route.abort();
  if(req.resourceType()==='image' && url.href!==meta.photo && !req.url().includes('/microsites/'))return await route.abort();
  const key=req.url();
  if(!assets.has(key))assets.set(key,route.fetch({timeout:5500,maxRedirects:1}).then(async r=>({status:r.status(),contentType:r.headers()['content-type'],body:await r.body(),headers:{'access-control-allow-origin':'*'}})).catch(()=>({status:404,body:''})));
  return await route.fulfill(await assets.get(key));
 }
 let f=decodeURIComponent(url.pathname.slice(1))||'index.html';
 if(f.startsWith(meta.slug+'/'))f=f.slice(meta.slug.length+1)||'index.html';
 if(!/^[\w./ -]+$/.test(f)||f.includes('..'))return await route.abort();
 let file=[patch,root].map(base=>path.join(base,f)).find(v=>fs.existsSync(v)&&fs.statSync(v).isFile());
 if(f==='script/analytics.js')return await route.fulfill({contentType:'application/javascript',body:''});
 if(f==='assets/test-profile.svg')return await route.fulfill({contentType:mime['.svg'],body:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#eee" d="M0 0h200v200H0z"/><circle cx="100" cy="70" r="40" fill="#888"/><circle cx="100" cy="190" r="75" fill="#888"/></svg>'});
 if(options.enabled&&(/^(?:drafts|locales|content)\//.test(f)||f==='script/language.js'))file=path.join(f.startsWith('script/')?path.join(D,'kit'):qa,f);
 if(!file||!fs.existsSync(file))return await route.fulfill({status:404,body:''});
 const ext=path.extname(f);let body=fs.readFileSync(file);
 if(ext==='.html'){
  let text=render(body.toString(),meta);
  if(options.enabled&&!meta.static)text=text.replace('</head>',meta.runtime+'</head>');
  if(!options.enabled&&!meta.static)text=text.replace('</head>','<script>window.micrositeLanguage={message:(g,s)=>s,setMessage:(e,g,s)=>e.textContent=s}</script></head>');
  body=Buffer.from(text);
 }
 if(options.allCards&&ext==='.js'&&f.endsWith(docs[meta.n].widget)&&meta.count)body=Buffer.from(body.toString().replace(/selectMyths\(CATALOGUE,\s*4\)/,'CATALOGUE'));
 return await route.fulfill({body,contentType:(mime[ext]||'application/octet-stream')+(['.html','.js','.css','.json'].includes(ext)?'; charset=utf-8':'')});
 }catch(e){options.errors.push(friendly(e));await route.abort().catch(()=>{})}
 };
}
function friendly(e){return String(e.message||e).slice(0,220)}
const pause=p=>p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
async function metrics(p){
 return p.evaluate(()=>{
  const q=s=>document.querySelector(s);
  const rect=s=>{const el=q(s);if(!el||!el.getClientRects().length)return;const r=el.getBoundingClientRect();return [r.left,r.right,r.top,r.bottom]};
  const t=rect('.read-toggle'),b=rect('.site-header .cta-btn'),nav=rect('.navbar .nav-links'),brand=rect('.navbar .brand'),menu=rect('.navbar .menu-toggle'),bar=rect('.read-in-bar');
  const clashes=(a,b)=>!!(a&&b&&Math.min(a[1],b[1])-Math.max(a[0],b[0])>1&&Math.min(a[3],b[3])-Math.max(a[2],b[2])>1);
  const styles=t&&getComputedStyle(q('.read-toggle'));
  return {width:innerWidth,lang:document.documentElement.lang,name:q('.brand-name')?.textContent.trim(),role:q('.brand-role')?.textContent.trim(),gap:b&&t?b[0]-t[1]:null,full:!!nav&&!menu,overflow:document.documentElement.scrollWidth-innerWidth,overlap:[b,nav,brand,menu].some(item=>clashes(item,t))||clashes(nav,brand)||clashes(nav,b)||clashes(b,brand),outside:[t,brand,b,menu].some(r=>r&&(r[0]<-1||r[1]>innerWidth+1)),picker:!!t,bar:!!bar,header:q('.site-header')?.offsetHeight,ink:styles?.color,fill:styles?.backgroundColor,portrait:q('.avatar img')?.naturalWidth};
 });
}
async function mythProbe(p){
 return p.evaluate(async rows=>{
  const host=document.querySelector('[data-i18n-myths]'),root=host.shadowRoot;
  const api=window.micrositeLanguage,orig=api.message;
  const norm=t=>String(t).replace(/\s+/g,' ').trim();
  const seen=new Set(),nodes=[];
  const selector='.myth-card,.answer-inner,.scene-caption-title,.scene-caption-detail';
  const tick=()=>new Promise(done=>setTimeout(done,0));
  const translate=(g,s)=>{if(g!=='myths')return orig(g,s);seen.add(norm(s));return /[a-z]/i.test(s)&&!/^“|^\d|^Myth \d/.test(s)?'⟦'+s+'⟧':s};
  api.message=translate;
  const results=[];
  for(const [i,row] of rows.entries()){
   seen.clear();if(i===0)root.querySelector('.card-face')?.removeAttribute('data-myth-id');host.index=i;host.face='myth';host.renderCard();await tick();
   const question=!!root.querySelector('.question,#active-question')?.textContent.includes('⟦');
   host.face='fact';host.renderAnswer();await tick();
   const answer=root.querySelector('.fact-title')?.textContent||'';
   const ok=seen.has(norm(row.factExplanation))&&seen.has(norm(row.factTitle));
   results.push({id:row.id,question,answer:!!answer.includes('⟦'),explanation:ok,story:[row.mythClaim,row.myth,row.question,row.headline].some(s=>s&&seen.has(norm(s)))});
  }
  api.message=orig;host.index=0;host.face='myth';host.renderCard();
  document.dispatchEvent(new Event('site-language-change'));await tick();
  return results;
 },load(path.join(p.qaStage,'cards.json')))
}

async function verify(browser,stage,webkit=false){
 const meta=load(path.join(stage,'meta.json')),report={site:meta.n,variant:meta.static?'static':'managed',errors:[],issues:[],views:[],secondary:[],cards:[]};
 const opt={enabled:false,allCards:false,errors:report.errors};
 const p=await browser.newPage({viewport:{width:1440,height:890},reducedMotion:'no-preference',locale:'en-IN'});
 p.qaStage=stage;
 p.setDefaultTimeout(6200);
 p.on('pageerror',e=>report.errors.push(friendly(e)));
 await p.route('**/*',routeHandler(stage,meta,opt));
 const shot=async(file,h=740)=>{if(!webkit)await p.screenshot({path:path.join(stage,file+'.jpg'),quality:82,clip:{x:0,y:0,width:p.viewportSize().width,height:Math.min(h,p.viewportSize().height)}})};
 const t=p.locator('.read-toggle'),m=p.locator('.read-in-options');
 const goto=async page=>{
  const r=await p.goto(origin+page+'.html',{waitUntil:'domcontentloaded',timeout:15000});
  if(!r.ok())throw Error('local HTTP '+r.status()+' '+report.errors.slice(-2));
  if(opt.enabled)await t.waitFor({state:'visible'});
 };
 const check=async(label)=>{
  await pause(p);const x=await metrics(p);report.views.push({...x,label});
  if(x.overlap||x.outside||x.overflow>1||x.picker!==(x.width>640)||!x.bar)report.issues.push(label+' layout');
  if(x.full&&x.picker&&x.gap!==null&&Math.abs(x.gap-12)>.7&&x.width>1024)report.issues.push(label+' gap '+x.gap);
  if(x.name!==(x.lang==='hi'?meta.hiName:meta.name)||x.role!==(x.lang==='hi'?meta.hiRole:meta.role))report.issues.push(label+' identity');
 };
 const select=async lang=>{
  if(await t.isVisible())await t.click();
  await m.locator('[data-locale="'+lang+'"]').click();
  await p.waitForFunction(lang=>document.documentElement.lang===lang,lang);
  await pause(p)
 };
 try{
  await p.addInitScript(()=>{window.flashed=false;const poll=()=>{if([...document.querySelectorAll('.read-in-bar,.language-picker,#siteLanguage')].some(el=>el.getClientRects().length))window.flashed=true;else requestAnimationFrame(poll)};requestAnimationFrame(poll)});
  await goto('index');await pause(p);report.disabled=await metrics(p);
  assert(!await p.evaluate(()=>window.flashed),'Disabled picker flash');
  opt.enabled=true;await goto('index');await pause(p);
  report.glow=await t.evaluate(el=>getComputedStyle(el,'::before').animationName);
  await p.evaluate(()=>Promise.race([document.fonts.ready.then(()=>true),new Promise(r=>setTimeout(r,1800))]));
  await check('wide');await shot('desktop');
  await t.click();await m.waitFor({state:'visible'});await p.waitForTimeout(215);
  await shot('dropdown',300);
  const mb=await m.boundingBox(),tb=await t.boundingBox();
  if(Math.abs(mb.x+mb.width-tb.x-tb.width)>.75||mb.width+.5<tb.width)report.issues.push('menu alignment');
  await m.locator('[data-locale="hi"]').click();await p.waitForFunction(()=>document.documentElement.lang==='hi');
  await check('wide-hi');await shot('hindi',325);
  for(const width of [1201,1025,768,641,640,390]){
   await p.setViewportSize({width,height:870});await t.waitFor({state:width<=640?'hidden':'visible'});await pause(p);await check('hi'+width);
   if(width===768||width===390)await shot(width===768?'tablet':'phone',850);
  }
  await select('en');await check('phone-en');
  await p.setViewportSize({width:1440,height:890});await t.waitFor({state:'visible'});
  await select('hi');await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.documentElement.lang==='hi');await check('reload');
  await select('en');await check('restore');
  for(const page of meta.pages.slice(1)){
   opt.allCards=page==='myth-busters'&&!!meta.count;
   await goto(page);await pause(p);const view=await metrics(p);report.secondary.push({page,...view});
   await shot(page,610);
   if(view.outside||view.overlap)report.issues.push(page+' layout');
   await p.evaluate(()=>window.micrositeLanguage.selectLanguage('hi'));await pause(p);
   if(opt.allCards){
    await p.waitForFunction(()=>document.querySelector('[data-i18n-myths]')?.shadowRoot?.querySelector('.myth-card'));
    report.cards=await mythProbe(p);
    if(report.cards.some(r=>!r.answer||!r.question||!r.explanation||!r.story))report.issues.push('card binding');
   }
   if(page==='myth-busters'){const x=await metrics(p);if(x.name!==meta.hiName||x.role!==meta.hiRole)report.issues.push('myth identity')}
   await p.evaluate(()=>window.micrositeLanguage.selectLanguage('en'));await pause(p);
  }
 }catch(e){report.failure=friendly(e);report.at=p.url();await shot('failed').catch(()=>{})}
 finally{save(path.join(stage,webkit?'webkit.json':'check.json'),report);await p.close()}
 const brief=[report.site,report.variant,report.failure||'tested',report.issues.join(' '),report.errors.slice(0,2).join(' ')].join(' ');
 console.log(brief);return report;
}
function commit(stages){
 for(const stage of stages){
  const meta=load(path.join(stage,'meta.json'));
  for(const [file,hash] of Object.entries(load(path.join(stage,'files.json')))){
   const dest=path.resolve(meta.root,file);
   if(!dest.startsWith(path.resolve('LIVE MICROSITES')+path.sep)||checksum(dest)!==hash)throw Error('existing file changed '+dest);
  }
 }
 for(const stage of stages){
  const meta=load(path.join(stage,'meta.json'));
  for(const file of Object.keys(load(path.join(stage,'files.json')))){
   const dest=path.resolve(meta.root,file);fs.mkdirSync(path.dirname(dest),{recursive:true});
   fs.copyFileSync(path.join(stage,'patch',file),dest);
   assert.equal(checksum(dest),checksum(path.join(stage,'patch',file)));
  }
 }
}
async function main(){
 const webkit=process.argv.includes('--webkit');
 const browser=webkit?await pw.webkit.launch():await pw.chromium.launch({executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')});
 try{
 const wanted=process.argv.slice(2).filter(x=>docs[x]);
 for(const n of wanted.length?wanted:Object.keys(docs)){
  const folder=path.join(D,'sites',n);
  if(fs.existsSync(path.join(folder,'applied.json'))&&!process.argv.includes('--retest'))continue;
  try{
   if(!process.argv.includes('--retest'))cp.execFileSync(path.resolve('.venv/Scripts/python.exe'),[path.join(D,'build.py'),n],{windowsHide:true,stdio:['ignore','ignore','pipe']});
   const stages=docs[n].static?['managed','static']:['managed'];
   const dirs=stages.map(s=>path.join(folder,s));const results=[];
   for(const stage of dirs)results.push(await verify(browser,stage,webkit));
   if(process.argv.includes('--apply')&&results.every(r=>!r.failure&&!r.issues.length&&!r.errors.length)){
    commit(dirs);save(path.join(folder,'applied.json'),{checked:Date.now()});
   }
  }catch(e){fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,'failure.log'),String(e.stack));console.log(n,'FAILED',e.message.slice(-260))}
 }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});

