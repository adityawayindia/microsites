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
  if(!options.visual && !['font','stylesheet'].includes(req.resourceType()))return await route.abort();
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

async function verifyWebKit(){
 const browser=await pw.webkit.launch();
 const args=process.argv.slice(2);
 let k=0,ok=0;
 try{
 for(const [n,d] of Object.entries(docs)){
  if(args.length&&!args.includes(n))continue;
  for(const v of d.static?['managed','static']:['managed']){
   const stage=path.join(D,'sites',n,v),meta=load(path.join(stage,'meta.json'));
   const opt={enabled:true,visual:['himadri-paul','nirav-rada','sameeran-sinha','apurva-anand-mukherjee','chandrasekhar-patro','anurag-choudhury','samir-shah','samiran-das','deepak-dabkara','dr-ashok-s-gowda'].includes(n),errors:[]};
   const p=await browser.newPage({viewport:{width:1440,height:890},reducedMotion:'reduce'});
   p.setDefaultTimeout(6500);
   await p.route('**/*',routeHandler(stage,meta,opt));
   const result={site:n,variant:v};
   try{
    const r=await p.goto(origin+'index.html',{waitUntil:'domcontentloaded',timeout:20000});
    const t=p.locator('.read-toggle');
    await t.waitFor();
    const check=await metrics(p);
    if(opt.visual){
     await p.evaluate(()=>document.fonts.ready.then(()=>true));await pause(p);
     await p.screenshot({path:path.join(stage,'desktop.jpg'),quality:82,clip:{x:0,y:0,width:1440,height:740}});
    }
    await t.click();await p.waitForTimeout(70);
    if(opt.visual)await p.screenshot({path:path.join(stage,'dropdown.jpg'),quality:82,clip:{x:0,y:0,width:1440,height:300}});
    await p.locator('.read-in-options button[data-locale="hi"]').click();
    await p.waitForFunction(()=>document.documentElement.lang==='hi');
    const hi=await p.evaluate(()=>({header:document.querySelector('.brand-name').textContent.trim(),hero:document.querySelector('h1').textContent.trim(),role:document.querySelector('.brand-role').textContent.trim(),label:document.querySelector('.read-toggle span').textContent,active:document.querySelector('.read-in-options button[aria-pressed=true]').lang}));
    assert.equal(hi.header,meta.hiName);assert.equal(hi.hero,meta.hiName);assert.equal(hi.role,meta.hiRole);assert.equal(hi.active,'hi');assert.equal(hi.label,'हिन्दी');
    const menu=await p.locator('.read-in-options').isVisible();
    assert(!menu);
    await t.click();await p.locator('.read-in-options button[data-locale="en"]').click();
    await p.waitForFunction(()=>document.documentElement.lang==='en');
    const h=await p.locator('h1').innerText();assert.equal(h.replace(/\s+/g,' ').toLowerCase(),meta.name.toLowerCase().replace(/\s+/g,' '));
    if(opt.visual){
     await p.evaluate(()=>window.micrositeLanguage.selectLanguage('hi'));
     for(const width of [768,390]){
      await p.setViewportSize({width,height:880});await p.waitForTimeout(500);await pause(p);
      await p.screenshot({path:path.join(stage,(width===768?'tablet':'phone')+'.jpg'),quality:85,clip:{x:0,y:0,width,height:850}});
     }
    }
    result.ok=true;result.hi=hi;ok++;
   }catch(e){result.error=friendly(e);console.log('WebKit issue',n,v,result.error.slice(0,150))}
   await p.close();save(path.join(stage,'webkit.json'),result);k++;
  }
  if(k%10===0)console.log(k,'WebKit tests');
 }
 }finally{await browser.close()}
 console.log('WebKit passed',ok,'of',k)
}
verifyWebKit().catch(e=>{console.error(e);process.exitCode=1})

