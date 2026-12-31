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
 const root=path.resolve(meta.root),patch=root,qa=path.join(stage,'qa');
 return async route=>{
 const req=route.request(),url=new URL(req.url()),local=url.origin+'/'===origin;
 try{
 if(req.method()!=='GET')return await route.abort();
 if(!local){
  if(!['font','stylesheet'].includes(req.resourceType()))return await route.abort();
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
 if(f==='drafts/language_manifest.json'){
 options.requests++;
 if(options.onlyEnglish){
 const obj=load(path.join(qa,f));delete obj.languages.hi;
 await new Promise(r=>setTimeout(r,95));
 return route.fulfill({json:obj})}}
 if(options.enabled&&(/^(?:drafts|locales|content)\//.test(f)||f==='script/language.js'))file=path.join(f.startsWith('script/')?path.join(D,'kit'):qa,f);
 if(!file||!fs.existsSync(file))return await route.fulfill({status:404,body:''});
 const ext=path.extname(f);let body=fs.readFileSync(file);
 if(process.argv.includes('candidate')&&f==='styles/language-picker.css')body=Buffer.from(body.toString()+'\n'+"/* Keep the mobile picker below the verification strip when both share the sticky header. */\n.rays-topbar > .rays-top-strip:not([hidden]) ~ .site-header.read-active.read-away {top:auto}\n");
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


function argsFolder(){return process.argv.includes('candidate')?'test':'rays'}
const checkDir=path.join(D,'recheck',argsFolder());fs.mkdirSync(checkDir,{recursive:true});
async function verify(){
 const browser=await pw.chromium.launch({executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')});
 let k=0; const args=process.argv.slice(2);
 try{
 for(const [n,d] of Object.entries(docs)){
 if(!d.static)continue;
 if(args.includes('adjust'))cp.execFileSync(path.resolve('.venv/Scripts/python.exe'),[path.join(D,'adjust.py'),n,'--save']);
 if(args.includes('repeat')&&!args.includes(n))continue;
 for(const v of d.static?['managed','static']:['managed']){
 if(args.includes('candidate')&&n!=='alapan-mukherjee')continue;
 const stage=path.join(D,'sites',n,v),meta=load(path.join(stage,'meta.json')),opt={enabled:true,visual:false,requests:0,errors:[]};
 const p=await browser.newPage({viewport:{width:1366,height:855},serviceWorkers:'block'});
 const id=n+'-'+v, out={id,issues:[],pages:[],mode:'start'};
 const test=(yes,msg)=>{if(!yes)out.issues.push(out.mode+' '+msg)};
 p.setDefaultTimeout(4200);
 await p.route('**/*',routeHandler(stage,meta,opt));
 await p.addInitScript(()=>{
 window.exposed=false;
 window.addEventListener('animationend',e=>{if(e.animationName==='read-border-glow'&&e.elapsedTime>=2.39)window.glowDone=true},true);
 function probe(){
 if(document.querySelector('.language-picker:not([hidden])')?.getClientRects().length || document.querySelector('select#siteLanguage')?.getClientRects().length)window.exposed=true;
 if(!window.exposed)requestAnimationFrame(probe);
 }
 requestAnimationFrame(probe);
 });
 const go=async page=>{out.mode=page;opt.requests=0;await p.goto(origin+page+'.html',{waitUntil:'domcontentloaded',timeout:20000})};
 const resize=async width=>{await p.setViewportSize({width,height:855});await pause(p)};
 const click=async lang=>{await p.locator('.read-in-options button[data-locale="'+lang+'"]').click();await p.waitForFunction(l=>document.documentElement.lang===l,lang)};
 const t=p.locator('.read-toggle'),bar=p.locator('.read-in-options');
 try{
 await go('index');await t.waitFor();await p.evaluate(()=>{const strip=document.querySelector('.rays-top-strip');if(strip)strip.hidden=false});await p.evaluate(()=>document.fonts.ready.then(()=>true));await pause(p);
 const state=await metrics(p);out.desktop=state;
 test(state.picker&&state.gap===12&&!state.overlap&&!state.outside,'desktop position');
 test(opt.requests===1,'manifest '+opt.requests);
 const glow=()=>t.evaluate(el=>getComputedStyle(el,'::before').animationName);
 out.glow=await glow();
 await t.click();
 await bar.waitFor();
 const a=await t.boundingBox(), b=await bar.boundingBox();
 out.menu=[a.width,b.width];test(b.width>=a.width-1&&b.width<=Math.max(a.width,166)+1,'menu width');
 test(b.x>=0&&b.x+b.width<=1367,'menu position');
 await p.keyboard.press('Escape');test(!(await bar.isVisible()),'Escape');
 test(await glow()==='read-border-glow'||await p.evaluate(()=>window.glowDone),'glow on keydown');
 await t.click(); await click('hi');await pause(p);
 test((await metrics(p)).name===meta.hiName,'Hindi name');
 test(await glow()==='read-border-glow'||await p.evaluate(()=>window.glowDone),'glow on change');
 const c=await t.boundingBox();
 await p.screenshot({path:path.join(checkDir,id+'-d.jpg'),quality:87,clip:{x:Math.max(0,Math.min(1366-430,Math.floor(c.x)-30)),y:0,width:430,height:92}});
 for(const width of [641,640,360,320]){
 await resize(width);if(width===360){
 await p.evaluate(()=>window.scrollTo({top:350,behavior:'instant'}));await p.waitForTimeout(500);
 out.offsets=await p.evaluate(()=>({strip:document.querySelector('.rays-top-strip')?.getBoundingClientRect().bottom,langBar:document.querySelector('.read-in-bar').getBoundingClientRect().top,y:scrollY}));
 test(out.offsets.langBar>=out.offsets.strip-1,'strip overlap');
 }
 const m=await metrics(p);out[width]=m;
 test(!m.overlap&&!m.outside,'header position '+width);
 test(width===641?m.picker&&!(await bar.isVisible()):!m.picker&&await bar.isVisible(),'bar '+width);
 if(width===360)await p.screenshot({path:path.join(checkDir,id+'-m.jpg'),quality:88,clip:{x:0,y:0,width:360,height:238}});
 }
 await click('en');test((await metrics(p)).name===state.name,'mobile restore');
 await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await resize(1024);
 for(const f of meta.pages.slice(1)){
 await go(f);await t.waitFor();await t.click();await click('hi');await pause(p);
 const s=await metrics(p);out.pages.push([f,s.name,s.role,s.overflow]);
 if(s.name)test(s.name===meta.hiName,'name');
 if(s.role)test(s.role===meta.hiRole,'role');
 test(!s.outside&&!s.overlap,'header position');
 await t.click();await click('en');
 }
 opt.onlyEnglish=true;
 await go('index');out.mode='English only';await p.waitForTimeout(190);await pause(p);
 test(opt.requests===1,'manifest '+opt.requests);
 test(!await p.evaluate(()=>window.exposed),'visible');
 await resize(390);test(!await p.evaluate(()=>window.exposed),'mobile visible');
 opt.enabled=false;opt.onlyEnglish=false;
 await go('index');out.mode='disabled';await pause(p);
 test(!await p.evaluate(()=>window.exposed),'visible');
 await resize(1366);test(!await p.evaluate(()=>window.exposed),'desktop visible');
 out.finished=true;
 }catch(e){out.issues.push(out.mode+' '+friendly(e))}
 finally{await p.close();out.errors=opt.errors;save(path.join(checkDir,id+'.json'),out);if(out.issues.length)console.log(id,out.issues.join(' '));if(++k%8===0)console.log(k,'checked')}
 }
 }
 }finally{await browser.close()}
 console.log(k,'finished');
}
verify().catch(e=>{console.error(e);process.exitCode=1});
