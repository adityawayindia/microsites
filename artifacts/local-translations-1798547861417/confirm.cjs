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
  const localAsset=url.pathname.match(/^\/digidr\/microsites\/[^/]+\/(assets\/[\w.\/-]+)$/);
  if(localAsset && !localAsset[1].includes('..')&&fs.existsSync(path.join(root,localAsset[1]))){
    return await route.fulfill({path:path.join(root,localAsset[1])})
  }
  if(url.href!==meta.photo&&url.hostname==='storage.googleapis.com')return await route.abort();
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
 if(options.original&&fs.existsSync(path.join(stage,'baseline',f)))file=path.join(stage,'baseline',f);
 if(options.allCards&&options.probe[f])return await route.fulfill({body:options.probe[f],contentType:'application/json'});
 if(f==='script/analytics.js')return await route.fulfill({contentType:'application/javascript',body:''});
 if(f==='assets/test-profile.svg'&&meta.n==='sameeran-sinha'&&fs.existsSync(path.join(docs[meta.n].static,'assets/doctor-18.jpg')))return await route.fulfill({path:path.join(docs[meta.n].static,'assets/doctor-18.jpg')});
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

function sha(buffer){return crypto.createHash('sha256').update(buffer).digest('hex')}
function setProbe(dir){
 const base=path.join(dir,'qa');
 const en=load(path.join(base,'locales/en.json')),target=load(path.join(base,'drafts/locales/hi.json'));
 const cardText=JSON.stringify(load(path.join(dir,'cards.json')));
 const manifest=load(path.join(base,'drafts/language_manifest.json'));
 for(const [g,group] of Object.entries(en))for(const [key,s] of Object.entries(group)){
  if(g==='myths'||g==='myth_busters'||cardText.includes(JSON.stringify(s)))target[g][key]='⟦'+s+'⟧';
 }
 const out=Buffer.from(JSON.stringify(target)),hi=manifest.languages.hi;
 hi.uiHash=sha(out);hi.version=sha(hi.uiHash+':'+hi.doctorHash);
 return {'drafts/locales/hi.json':out,'drafts/language_manifest.json':Buffer.from(JSON.stringify(manifest))};
}
async function audit(browser,stage){
 const meta=load(path.join(stage,'meta.json'));
 const qa=path.join(stage,'qa');
 const prior=load(path.join(stage,'check.json'));
 const opt={enabled:true,errors:[],allCards:false,stage,probe:setProbe(stage)};
 const p=await browser.newPage({viewport:{width:1440,height:890},reducedMotion:'reduce'});
 const report={errors:[],notes:[],cards:[]},flags=report.notes;
 let before=false;const errors=[],baseline=[];
 p.on('pageerror',e=>{(before?baseline:errors).push((e.stack||e.message).split('\n').slice(0,3).join(' ').slice(0,320))});
 p.setDefaultTimeout(6500);
 await p.route('**/*',routeHandler(stage,meta,opt));
 const go=async page=>{const r=await p.goto(origin+page+'.html',{timeout:16000,waitUntil:'domcontentloaded'});assert(r.ok());await pause(p)};
 const change=async lang=>{
  await p.waitForFunction(()=>document.querySelector('#siteLanguage option[value=hi]:enabled'));
  await p.evaluate(code=>window.micrositeLanguage.selectLanguage(code),lang);
  await p.waitForFunction(l=>document.documentElement.lang===l,lang);await pause(p);
 };
 const screen=async (name,h)=>{await p.screenshot({path:path.join(stage,name+'.jpg'),quality:82,clip:{x:0,y:0,width:p.viewportSize().width,height:h}})};
 const profile=async lang=>{
  const expected=lang==='en'?[meta.name,meta.role]:[meta.hiName,meta.hiRole];
  const texts=await p.evaluate(()=>{
   const txt=el=>el.textContent.trim().replace(/\s+/gu,' ');
   return {head:[...document.querySelectorAll('.brand-name')].map(txt),roles:[...document.querySelectorAll('.brand-role')].map(txt),hero:txt(document.querySelector('h1')),swatch:getComputedStyle(document.querySelector('.language-picker')).color};
  });
  if([texts.hero,...texts.head].some(s=>s!==expected[0].replace(/\s+/gu,' ')))flags.push('name '+lang);
  const footerRole=meta.n==='samiran-das'?(lang==='en'?'Prosthodontist & Dentist':'कृत्रिम दंत विशेषज्ञ एवं दंत चिकित्सक'):expected[1];
  if(texts.roles.some((s,i)=>s!==(i===0?expected[1]:footerRole)))flags.push('role '+lang);
  if(lang==='hi')report.profile=texts;
 };
 try{
  if(prior.errors.length||prior.failure){
   before=opt.original=true;opt.enabled=false;
   for(const f of meta.pages)await go(f);
   before=opt.original=false;opt.enabled=true;
  }
  await go('index');await p.locator('.read-toggle').waitFor();
  await p.evaluate(()=>document.fonts.ready.then(()=>true));
  report.english=await metrics(p);
  await profile('en');
  if(report.english.full&&report.english.gap!=null&&Math.abs(report.english.gap-12)>.5)flags.push('gap');
  await change('hi');await profile('hi');
  await screen('hindi',440);
  if(report.english.overlap||report.english.outside)flags.push('header');
  for(const w of [768,390]){
   await p.setViewportSize({width:w,height:870});await pause(p);
   const v=await metrics(p);if(v.overlap||v.outside||v.overflow>1||!v.bar)flags.push('layout '+w);
   await screen(w===768?'tablet':'phone',850);
  }
  await change('en');await profile('en');
  await p.setViewportSize({width:1440,height:890});await pause(p);
  if(meta.count){
   opt.allCards=true;
   await go('myth-busters');await change('hi');
   await p.waitForFunction(()=>document.querySelector('[data-i18n-myths]')?.shadowRoot?.querySelector('.myth-card'));
   const cards=load(path.join(stage,'cards.json'));
   report.cards=await p.evaluate(async items=>{
    const host=document.querySelector('[data-i18n-myths]'),r=host.shadowRoot,results=[];
    const tick=()=>new Promise(done=>setTimeout(done,0));
    for(const [index,m] of items.entries()){
     host.index=index;host.face='myth';host.renderCard();await tick();
     const text=r.querySelector('.question,#active-question')?.textContent;
     host.face='fact';host.renderAnswer();await tick();
     const title=r.querySelector('.fact-title')?.textContent;
     const marked=value=>r.textContent.replace(/\s+/gu,' ').includes('⟦'+value.trim().replace(/\s+/gu,' ')+'⟧');
     results.push({id:m.id,question:text?.includes('⟦'),answer:title?.includes('⟦'),explanation:marked(m.factExplanation),takeaway:!m.takeaway||marked(m.takeaway)||!r.textContent.includes(m.takeaway)});
    }
    return results;
   },cards);
   if(report.cards.some(item=>!item.question||!item.answer||!item.explanation||!item.takeaway))flags.push('myths');
   await change('en');
   const restored=await p.evaluate(()=>!document.querySelector('[data-i18n-myths]').shadowRoot.textContent.includes('⟦'));
   if(!restored)flags.push('restore');
  }
  if(prior.errors.length||prior.failure)for(const f of meta.pages.slice(1))await go(f);
 }catch(e){flags.push(friendly(e))}
 report.baseline=baseline;report.errors=errors;
 const exc=errors.filter(err=>!baseline.some(b=>b.split('    at')[0]===err.split('    at')[0]));
 if(exc.length)flags.push('new error');
 if(prior.issues.find(s=>!s.includes('gap')&&!s.includes('identity')&&!s.includes('card binding')))flags.push('original issues');
 await p.close();save(path.join(stage,'audit.json'),report);
 console.log(meta.n,meta.static?'static':'template',flags.join('; ')||'pass',report.cards.filter(x=>x.question&&x.answer&&x.explanation).length);
 return !flags.length;
}

async function main(){
 const browser=await pw.chromium.launch({executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')});
 const requested=process.argv.slice(2).filter(n=>docs[n]);
 try{for(const n of requested.length?requested:Object.keys(docs)){
  const dir=path.join(D,'sites',n),variants=docs[n].static?['managed','static']:['managed'],dirs=variants.map(v=>path.join(dir,v));
  if(!requested.length&&fs.existsSync(path.join(dir,'confirmed.json')))continue;
  try{
   const targetFiles=[];
   for(const stage of dirs){
    const meta=load(path.join(stage,'meta.json'));
    for(const [f,h] of Object.entries(load(path.join(stage,'files.json')))){
     const target=path.resolve(meta.root,f),patch=path.join(stage,'patch',f);
     if(!target.startsWith(path.resolve('LIVE MICROSITES')+path.sep))throw Error(target);
     if(checksum(target)!==h&&checksum(target)!==checksum(patch)&&checksum(target)!==checksum(path.join(stage,'original-patch',f)))throw Error('Unrelated edit '+target);
     targetFiles.push([target,patch,checksum(target)]);
    }
   }
   cp.execFileSync(path.resolve('.venv/Scripts/python.exe'),[path.join(D,'revise.py'),n],{windowsHide:true,stdio:['ignore','ignore','pipe']});
   const checks=[];
   for(const stage of dirs)checks.push(await audit(browser,stage));
   if(checks.every(Boolean)){
    for(const [target,patch,was] of targetFiles)assert.equal(checksum(target),was,'local edit '+target);
    for(const [target,patch,was] of targetFiles)if(checksum(patch)!==was){
     fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(patch,target);
     assert.equal(checksum(target),checksum(patch));
    }
    save(path.join(dir,'confirmed.json'),{checked:Date.now()});
   }
  }catch(e){console.log('FAILED',n,e.message.slice(-200));fs.writeFileSync(path.join(dir,'audit-fail.log'),String(e.stack))}
 }}finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});

