'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict'),cp=require('child_process'),rl=require('readline');
const pw=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const browserPath=path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe');
const M=require(path.resolve('scripts/mondal-renderer/node_modules/mustache'));
const {checkDeck}=require('./deck.cjs');
const T=__dirname,kit=path.join(T,'kit'),base='http://127.0.0.1:41507/';
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const load=f=>JSON.parse(read(f));
const save=(f,x)=>fs.writeFileSync(f,JSON.stringify(x,null,1));
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const finger=f=>fs.existsSync(f)?hash(fs.readFileSync(f)):null;
const cdn=new Map();const jobs=load(path.join(T,'pairs.json'));
for(const ex of load(path.join(T,'excluded.json')))if(ex.reason.startsWith('template only'))jobs.push({n:path.basename(ex.folders[0]).toLowerCase().replace(/-param$/,''),path:ex.folders[0]});
const dir=n=>path.join(T,'sites',n);
const mime={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.avif':'image/avif','.woff2':'font/woff2'};
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const runtime=read(path.join(kit,'script/language.js'));
function render(s,meta,photo,empty){
 if(meta.static)return s;
 const [name,speciality]=meta.identity;
 const rec={slug:'test-preview',path:'.',micrositeId:meta.id,full_name:name.replace(/^Dr\.?\s*/i,''),speciality,profile:photo,ogimage:photo,qrcode:photo,awards:'MBBS',education:'MD',mci:'12345',hasmic:true,languages:'English, Hindi',languages_count:2,practising_since:'2012',consultation_modes_count:2,online:true,offline:true,hasonline:true,hasoffline:true,hasappointment:true,hasbooking:true,userid:'',no_banner:true,date:'1 January 2026',year:2026,clinicname:'Preview clinic',district:'Pune',state:'Maharashtra',address:'Example address',pincode:'411001',country:'India',no_phone:true,no_email:true};
 for(const [,k] of s.matchAll(/{{#(no_\w+)}}/g))if(/_(?:title|subtitle|text|subtext|description)(_\d+)?$/.test(k))rec[k]=true;
 if(!empty)Object.assign(rec,{has_about:true,has_services:true,hasgallery:true,hasresearchpaper:true,hasdoctoryoutube:true,hasdoctorfaq:true,introduction:'Example biography',services:[{title:'Example consultation',description:'Example service description'}],researchpaper:[{title:'Example publication',year:'2024',journal:'Example journal',link:'https://example.org/paper',coauthor:'Example author'}],images:[{image:photo}],doctorfaq:[{faqquestion:'Sample question?',faqanswer:'Sample answer.'}],doctoryoutube:[{youtubevideoid:'abcdefgh123',youtubeembedurl:'https://www.youtube.com/embed/abcdefgh123',youtubelink:'https://www.youtube.com/watch?v=abcdefgh123',youtubetitle:'Sample video',youtubedescription:'Sample video description',youtubelinkname:'Watch video',youtubepublisheddate:'2024'}]});
 else Object.assign(rec,{no_services:true,no_about:true,no_faq:true,no_gallery:true,clinicname:'',address:'',state:'',district:'',pincode:'',awards:'',education:'',hasmic:false});
 return M.render(s,rec);
}
function variant(job,k,second,photo){
 const root=path.resolve(job[k==='m'?'path':'static']),folder=path.join(dir(job.n),k),meta=load(path.join(folder,'meta.json')),patch=root;
 assert.equal(meta.root,job[k==='m'?'path':'static']);
 const fpath=f=>path.join(meta.hashes[f]?patch:root,f);
 for(const [f,h] of Object.entries(meta.hashes)){
  assert.equal(finger(fpath(f)),h,f+' hash mismatch');
  assert.equal(finger(path.join(root,f)),h);
  if(f.endsWith('.js')&&f!=='script/chatbot.js')new Function(read(fpath(f)));
 }
 const files=new Map();
 const cards=load(path.join(folder,'cards.json'));
 const ui=load(path.join(folder,'catalog.json'));
 const doctor={display_facts:{doctor_name:meta.identity[0],speciality:meta.identity[1]}};
 if(meta.static){
  assert.equal(hash(fs.readFileSync(fpath('locales/en.json'))),load(fpath('drafts/language_manifest.json')).languages.en.uiHash);
  assert.deepEqual(ui,load(fpath('locales/en.json')));
  assert.deepEqual(doctor,load(fpath('content/doctor.en.json')));
 }
 for(const f of meta.pages){
  let html=render(read(fpath(f+'.html')),meta,photo,second);
  if(!meta.static)html=html.replace(/<base\s+href="[^"]*"\s*\/?>/i,'<base href="/m/">').replace('</head>','<script id="digidr-i18n-config" type="application/json">'+JSON.stringify({micrositeId:meta.id,manifestUrl:'./drafts/language_manifest.json',catalogBaseUrl:'./'})+'</script><script defer src="./script/language.js"></script></head>');
  assert(html.includes('id="siteLanguageFacts"')&&html.includes('class="language-picker" hidden'),f);
  files.set(f+'.html',html.replace(/<meta http-equiv="refresh"[^>]*>/ig,''));
 }
 files.set('script/language.js',runtime);
 if(meta.widget){
  const f='script/'+meta.widget;
  files.set(f,read(fpath(f)).replace(/customElements\.define\(/,'window.__qaMyths=typeof MYTHS==="undefined"?null:MYTHS;customElements.define('));
 }
 function prepare(sources){
  const content={...doctor,profile:{}};
  for(const value of new Set(sources))if(value&&/[a-z]/i.test(value)&&!/[{}]|https?:|@/.test(value))content.profile['source_'+Object.keys(content.profile).length]=value;
  const mark=obj=>Object.fromEntries(Object.entries(obj).map(([g,entries])=>[g,Object.fromEntries(Object.entries(entries).map(([key,v])=>[key,'⟦'+v+'⟧']))]));
  const man={generator:'local-example',micrositeId:meta.id,schemaVersion:2,sourceLanguage:'en',languages:{}};
  for(const code of ['en','hi']){
   const en=code==='en',pref=en?'':'drafts/',u=JSON.stringify(en?ui:mark(ui)),d=JSON.stringify(en?content:mark(content));
   files.set(pref+'locales/'+code+'.json',u);files.set(pref+'content/doctor.'+code+'.json',d);
   const uiHash=hash(u),doctorHash=hash(d),version=hash(uiHash+':'+doctorHash);
   if(en)man.sourceHash=man.englishVersion=version;
   man.languages[code]={label:en?'English':'हिन्दी',direction:'ltr',status:'ready',sourceHash:man.sourceHash,version,uiHash,doctorHash};
  }
  files.set('drafts/language_manifest.json',JSON.stringify(man));
 }
 return {root,folder,meta,patch,files,cards,fpath,prepare};
}
const sheet=vs=>'<html><head><style>body{margin:0;display:grid;align-content:start;grid-template-columns:repeat(2,620px);gap:3px;background:#345}section{width:620px;height:262px;overflow:hidden}iframe{border:0;transform-origin:top left;background:white}</style></head><body>'+Object.entries(vs).map(([k,v])=>v.meta.pages.map(f=>'<section><iframe name="'+k+'-'+f+'" width="1440" height="840" style="transform:scale(.43)" src="'+k+'/'+f+'.html?lang=en"></iframe></section>').join('')).join('')+'</body></html>';
async function inspect(browser,job,second){
 const local=dir(job.n),v={},issues=[],notes=[],requests=[],result={site:job.n,pass:second?2:1,time:new Date().toISOString(),browser:browser.version(),issues,notes,views:[],decks:{},proof:[],files:{}};
 if(job.static)v.s=variant(job,'s',second);
 v.m=variant(job,'m',second,v.s?.meta.photo||'assets/preview.webp');
 const ctx=await browser.newContext({viewport:{width:1244,height:1060},reducedMotion:'reduce',serviceWorkers:'block'});
 const page=await ctx.newPage(); const tm=Date.now(); const log=x=>{if(process.env.TIMES)console.log(x,Date.now()-tm)};page.setDefaultTimeout(6500);
 let release;
 const pending=new Promise(r=>release=r);
 const shield=async route=>{
  const req=route.request(),u=new URL(req.url());
  try{
   if(req.method()!=='GET')return route.abort();
   if(req.url()===base)return route.fulfill({contentType:'text/html',body:sheet(v)});
   const local=u.origin+'/'===base;
   const key=local?u.pathname.split('/')[1]:req.frame().name().slice(0,1);
   const site=v[key];
   if(!site)return route.abort();
   let f=decodeURIComponent(u.pathname).replace(/^\/[ms]\//,'');
   if(!local){
    if(['fonts.googleapis.com','fonts.gstatic.com','cdnjs.cloudflare.com'].includes(u.hostname)&&u.protocol==='https:'&&['font','stylesheet'].includes(req.resourceType())){
      const key=req.url();
      if(!cdn.has(key))cdn.set(key,route.fetch({timeout:5500, maxRedirects:0}).then(async resp=>resp.ok()?{body:await resp.body(),headers:{'access-control-allow-origin':'*','content-type':resp.headers()['content-type']}}:null).catch(()=>null));
      const r=await cdn.get(key);if(r)return await route.fulfill(r);
      cdn.delete(key);notes.push('CDN unavailable: '+u.hostname);return route.abort();
    }

    if(!/^https:\/\/storage\.googleapis\.com\/digidr\/microsites\/test-preview\/assets\//.test(u.href))return route.abort();
    f=f.split('/test-preview/')[1];
   }
   if(f.includes('..')||!/^[-\w./ ()]+$/.test(f)||!mime[path.extname(f)])return route.abort();
   if(f==='drafts/language_manifest.json')await pending;
   if(f==='script/analytics.js')return route.fulfill({body:'',contentType:mime['.js']});
   let b=site.files.get(f);
   if(b==null){
    let src=site.fpath(f);
    if(!fs.existsSync(src)&&v.s&&f.startsWith('assets/'))src=v.s.fpath(f);
    if(!fs.existsSync(src)){if(f.endsWith('html'))console.log(f,src);return route.abort();}
    b=fs.readFileSync(src);
    site.files.set(f,b);
   }
   return await route.fulfill({body:b,contentType:mime[path.extname(f)]});
  }catch(e){console.log('err',u.href,e.message);await route.abort().catch(()=>{})}
 };
 await ctx.route('**/*',shield);
 page.on('pageerror',e=>{const msg=String(e.stack||e).slice(0,220);if(/language-picker\.js|language\.js|myths-language\.js/.test(msg))issues.push(msg);else if(!notes.includes(msg))notes.push(msg)});
 try{
  await page.goto(base,{waitUntil:'load',timeout:18000});

  log('loaded');const inventory=await page.evaluate(()=>[...document.querySelectorAll('iframe')].map(frame=>{
   const d=frame.contentDocument,q=s=>d.querySelector(s);
   const src=[];
   for(const el of d.querySelectorAll('[data-l10n-source],[data-l10n-source-aria-label],[data-l10n-source-title],[data-l10n-source-alt],[data-l10n-source-content],[data-l10n-source-placeholder]')){
    for(const a of el.getAttributeNames())if(a==='data-l10n-source'||a.startsWith('data-l10n-source-')){
     const t=a==='data-l10n-source'?el.textContent:el.getAttribute(a.slice(17));
     if(t)src.push(t.trim().replace(/\s+/g,' '));
    }
   }
   const facts=q('#siteLanguageFacts')?.dataset;
   return {key:frame.name,src,ready:!!facts&&!!q('#siteLanguage'),premature:!!q('.language-picker')?.getClientRects().length};
  }));
  for(const it of inventory)if(!it.ready||it.premature)issues.push(it.key+' eligibility on first paint');
  for(const [k,site] of Object.entries(v)){
   const sources=inventory.filter(x=>x.key.startsWith(k)).flatMap(x=>x.src);
   site.prepare(sources);
   result.files[k]={root:site.meta.root,hashes:site.meta.hashes,identity:site.meta.identity,localPhone:site.meta.localPhone,keys:site.meta.keys,sources:sources.length};
  }
  release();
  await page.waitForFunction(()=>[...document.querySelectorAll('iframe')].every(f=>f.contentDocument.querySelector('[data-locale=hi]')),{},{timeout:7500}).catch(async e=>{console.log(await page.evaluate(()=>[...document.querySelectorAll('iframe')].map(f=>[f.name,f.contentDocument?.querySelector('#siteLanguage')?.outerHTML.slice(0,231),f.contentWindow.__DIGIDR_I18N_INSTALLED__,f.contentDocument.querySelector('#siteLanguage')?.closest('.language-picker')?.className]).filter(r=>!r[1]?.includes('hi')||!r[3]?.includes('read-dropdown'))));throw e})
  const view=async(width,menu=false)=>{
   const rows=await page.evaluate(async({width,menu})=>{
    const all=[...document.querySelectorAll('iframe')];
    for(const f of all){
     f.width=width;f.style.transform='scale('+Math.min(.65,620/width)+')';
     f.parentElement.style.width=width<641?'254px':'620px';
    }
    document.body.style.gridTemplateColumns=width<641?'repeat(4,254px)':'repeat(2,620px)';
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    return all.map(f=>{
     const d=f.contentDocument,w=f.contentWindow,q=s=>d.querySelector(s),rect=e=>{const b=e?.getBoundingClientRect();return b&&b.width>0&&b.height>0?b:null};
     const t=q('.read-toggle'),b=q('#openBookingBtn'),style=w.getComputedStyle(q('.language-picker'));
     const trigger=rect(t),book=rect(b),bar=rect(q('.read-in-label')),nav=rect(q('#mainNav'));
     if(menu&&trigger)t.click();
     const opts=rect(q('.read-in-options'));
     const gap=trigger&&book?book.left-trigger.right:null;
     const overlap=(r,s)=>!!r&&!!s&&Math.min(r.right,s.right)-Math.max(r.left,s.left)>1&&Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top)>1;
     const facts=q('#siteLanguageFacts').dataset;
     const bound=[...d.querySelectorAll('.brand-name,.brand-role,.alt-brand-name,.alt-brand-role,h1,[data-l10n-fact="doctor_name"],[data-l10n-fact="speciality"]')].filter(el=>!el.closest('[data-language-sources]')).map(e=>e.textContent.trim().replace(/\s+/g,' '));
     const errors=[];
     if(width>640?(!trigger||bar):(!bar||trigger))errors.push('breakpoint');
     if(!style.getPropertyValue('--read-bg').trim()||!style.getPropertyValue('--read-surface').trim())errors.push('palette');
     if(rect(q('#siteLanguage')))errors.push('native selector');
     if(width>=1400&&gap!==null&&Math.abs(gap-12)>.8)errors.push('gap '+gap);
     if(trigger&&(overlap(trigger,book)||overlap(trigger,rect(q('.brand,[class$="-brand"]')))||overlap(trigger,nav)&&w.getComputedStyle(q('#mainNav')).visibility!=='hidden'&&q('#mainNav').offsetWidth<width*.9))errors.push('overlap');
     if(menu&&trigger&&(!opts||opts.width<trigger.width-1||opts.width>Math.max(166,trigger.width)+1||Math.abs(opts.right-trigger.right)>1))errors.push('dropdown');
     if((trigger||bar)&&((trigger||bar).left< -1||(trigger||bar).right>width+1))errors.push('clipping');
     return {key:f.name,width,lang:d.documentElement.lang,brand:style.getPropertyValue('--read-bg'),button:trigger?.width,options:opts?.width,gap,overflow:d.documentElement.scrollWidth-width,heading:bound,errors};
    })
   },{width,menu});
   for(const row of rows){
    if(row.errors.length)issues.push(row.key+' '+width+' '+row.errors.join('/'));
    result.views.push(row);
   }
   return rows;
  };
  const shot=async(key,width,height)=>{
   const f='pass'+result.pass+'-'+key+'.jpg';
   const jpeg=await page.screenshot({path:path.join(local,f),type:'jpeg',quality:75,clip:{x:0,y:0,width,height},timeout:12000});
   const measures=await page.evaluate(async({raw,key,count})=>{
    const im=new Image();im.src='data:image/jpeg;base64,'+raw;await im.decode();
    const canvas=document.createElement('canvas'),c=canvas.getContext('2d',{willReadFrequently:true});
    canvas.width=im.width;canvas.height=im.height;c.drawImage(im,0,0);
    const cols=key==='phone'?4:2;
    return [...document.querySelectorAll('iframe')].map((frame,i)=>{
     const x=(i%cols)*(cols===4?257:623),y=Math.floor(i/cols)*265,w=cols===4?205:key==='tablet'?490:618;
     const data=c.getImageData(x,y,w,255).data;
     let min=255,max=0,edge=0;
     for(let k=0;k<data.length-8;k+=16){
      const p=(data[k]+data[k+1]*2+data[k+2])/4;
      min=Math.min(min,p);max=Math.max(max,p);
      if(Math.abs(data[k+5]-data[k+1])>32)edge++;
     }
     return {page:frame.name,range:max-min,edge};
    })
   },{raw:jpeg.toString('base64'),key,count});
   result.pixels??={};result.pixels[key]=measures;
   if(measures.some(x=>x.range<40||x.edge<6))issues.push('blank screenshot '+key);
   log(key);result.proof.push(f);
  };
  log("ready");const original=await view(1440,true);
  const count=inventory.length;
  await shot('desktop',1243,Math.ceil(count/2)*265);
  const choose=async(code)=>{
   const checks=await page.evaluate(async code=>Promise.all([...document.querySelectorAll('iframe')].map(async f=>{
    const d=f.contentDocument,q=s=>d.querySelector(s);
    if(q('.read-toggle')?.getAttribute('aria-expanded')==='false')q('.read-toggle').click();
    const input=q('#fullName')||q('input:not([type=hidden]):not([readonly])');
    if(input&&input.type==='text')input.value='Book Appointment';
    let changes=0;const listener=()=>changes++;d.addEventListener('site-language-change',listener);
    q('[data-locale="'+code+'"]')?.click();
    const start=performance.now();
    while(!changes&&performance.now()-start<4000)await new Promise(r=>setTimeout(r,12));
    d.removeEventListener('site-language-change',listener);
    const bad=d.documentElement.lang!==code||changes!==1||input&&input.type==='text'&&input.value!=='Book Appointment';
    return bad?f.name+' switch '+code+' '+changes:'';
   })),code);
   issues.push(...checks.filter(Boolean));
  };
  await choose('hi');
  const translated=await view(768);
  for(let i=0;i<translated.length;i++){
    const t=translated[i],o=original[i];
    const missed=t.heading.filter((txt,j)=>/[a-z]/i.test(txt)&&!txt.includes('⟦')&&txt===o.heading[j]);
    if(missed.length)issues.push(t.key+' identity/title '+missed.join(' ').slice(0,135));
  }
  await shot('tablet',1243,Math.ceil(count/2)*265);
  const targets=Object.entries(v).filter(([k,site])=>site.cards.length);
  for(const [k,site] of targets){
   const audit=await checkDeck(page.frame({name:k+'-myth-busters'}),site.cards);result.decks[k]=audit;
   if(audit.issues.length||audit.tested!==audit.total)issues.push(k+' deck '+audit.issues.slice(0,5).join(','));
  }
  log('deck');await view(second?360:640);
  await view(second?320:390);
  await shot('phone',1025,Math.ceil(count/4)*265);
  log('en');await choose('en');
  const restored=await view(641);
  for(let i=0;i<restored.length;i++){
   if(JSON.stringify(restored[i].heading)!==JSON.stringify(original[i].heading))issues.push(restored[i].key+' English restoration');
  }
  const rest=await page.evaluate(()=>[...document.querySelectorAll('iframe')].map(f=>{
   const d=f.contentDocument;
   const remaining=[...d.querySelectorAll('h1,.brand-name,.brand-role,.alt-brand-name,.alt-brand-role,main,footer')].some(x=>x.textContent.includes('⟦'));
   return remaining?f.name+' residual marker':'';
  }));
  issues.push(...rest.filter(Boolean));
  for(const r of result.views)if(r.overflow>1)issues.push(r.key+' width '+r.width+' overflow '+r.overflow);
 }catch(e){issues.push(String(e.stack).slice(0,500))}finally{release();await ctx.close()}
 if(false){
  for(const {root,patch,meta} of Object.values(v))for(const [f,h] of Object.entries(meta.baseline))assert.equal(finger(path.join(root,f)),h,'concurrent changes '+f);
  for(const {root,patch,meta} of Object.values(v))for(const [f,h] of Object.entries(meta.hashes)){
   const dest=path.join(root,f);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(patch,f),dest,meta.baseline[f]?0:fs.constants.COPYFILE_EXCL);
   assert.equal(finger(dest),h,f+' changed');
  }
 }
 result.status=issues.length?'BLOCKED':'PASS';
 save(path.join(local,'pass'+result.pass+'.json'),result);
 if(issues.length)throw Error(issues.slice(0,5).join(' | '));
 return result;
}

(async()=>{
 const list='dentist-1-male,dentist-3-male,general-physician-2-female,homeopathy-2-male,homeopathy-11-female,orthopedics-1-male,pediatrician-3-male,pediatrician-4-male,pediatrician-5-male,radiology-2-male'.split(',');
 const browser=await pw.chromium.launch({executablePath:browserPath});
 try{
 for(const name of list){
   const job=jobs.find(j=>j.n===name);assert(job);
   const d=dir(name),file='script/myths-language.js',saved=path.join(d,'before-fit');
   fs.mkdirSync(saved,{recursive:true});
   for(const pass of [1,2]){
    const f='pass'+pass+'.json';
    if(!fs.existsSync(path.join(saved,f)))fs.copyFileSync(path.join(d,f),path.join(saved,f));
   }
   for(const k of ['s','m']){
    const f=path.join(d,k,'meta.json'),meta=load(f);
    const root=path.resolve(meta.root);
    assert(meta.root===job[k==='m'?'path':'static']&&!/assigned|live microsites/i.test(meta.root));
    const original=path.join(root,file);
    const prior=path.join(saved,k+'.js');
    if(!fs.existsSync(prior))fs.copyFileSync(original,prior);
    const checked=load(path.join(saved,'pass2.json')).files[k].hashes[file];assert.equal(finger(prior),checked);
    const source=read(prior);
    const marker="      const observer=new MutationObserver(records=>{";
    assert(source.includes(marker));
    const updated=source.replace(marker,read(path.join(T,'wrap.js'))+'\n'+marker);
    new Function(updated);
    if(finger(original)!==hash(updated)){
     assert.equal(finger(original),checked);
     fs.writeFileSync(original,updated);
    }
    fs.writeFileSync(path.join(d,k,'patch',file),updated);
    meta.hashes[file]=hash(updated);
    save(f,meta);
   }
   for(const second of [false,true]){
    console.log('rechecking',name,second?2:1);
    await inspect(browser,job,second);
   }
   console.log('PASS',name);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

