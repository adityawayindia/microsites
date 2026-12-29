const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));

const D=__dirname,root=path.join(D,'preview'),base='http://127.0.0.1:43128/',read=f=>fs.readFileSync(path.join(root,f),'utf8');
const id='900028',manifest=JSON.parse(read('drafts/language_manifest.json'));
const assertHi=t=>assert.match(t,/[\u0900-\u097f]/);
async function run(engine){
 const b=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 async function check(page,width,mode='ready'){
 const p=await b.newPage({viewport:{width,height:910},reducedMotion:mode==='glow'?'no-preference':'reduce'});
 const name=['param',engine.name(),page,width,mode].join('-'),err=[];p.setDefaultTimeout(9500);
 p.on('pageerror',e=>err.push(e.message.slice(0,100)));
 try{
 await p.addInitScript(()=>{window.glows=[];window.flashes=0;for(const t of ['animationstart','animationcancel','animationend'])document.addEventListener(t,e=>{if(e.animationName==='read-border-glow')glows.push(e.type)});
 function sample(){if(document.querySelector('.language-picker')?.getClientRects().length&&!document.querySelector('#siteLanguage option[value=hi]:enabled'))flashes++;requestAnimationFrame(sample)}requestAnimationFrame(sample)});
 await p.route('**/*',async r=>{
 const u=new URL(r.request().url());
 if(r.request().method()!=='GET')return r.abort();
 if(u.origin!==base.slice(0,-1)){
 if(/^(?:fonts\.g(?:oogleapis|static)\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(u.hostname)||u.href.includes('storage.googleapis.com/digidr/uploads/profile/'))return r.continue();
 return r.abort()
 }
 const f=decodeURIComponent(u.pathname).slice(1),dest=path.join(root,f);
 if(f.endsWith('.html')){
 let html=fs.readFileSync(path.join(D,'rendered',f),'utf8');
 if(mode!=='disabled')html=html.replace('</head>','<script id="digidr-i18n-config" type="application/json">{"micrositeId":28,"manifestUrl":"./drafts/language_manifest.json","catalogBaseUrl":"./"}</script><script src="./script/language.js" defer></script></head>');
 return r.fulfill({body:html,contentType:'text/html; charset=utf-8'});
 }
 if(f.endsWith('language-picker.js'))return r.fulfill({path:path.join(D,'param/script/language-picker.js')});
 if(f.endsWith('language_manifest.json')){
 const m=structuredClone(manifest);m.micrositeId=28;
 if(mode==='single')delete m.languages.hi;
 if(mode==='pending')m.languages.hi.status='pending';
 await new Promise(done=>setTimeout(done,220));return r.fulfill({json:m})}
 if(mode==='disabled'&&f.endsWith('.html'))return r.fulfill({body:read(f).replace(/<script id="digidr-i18n-config".*?<\/script>\s*<script defer src="\.\/script\/language.js"><\/script>/,''),contentType:'text/html'});
 return fs.existsSync(dest)&&fs.statSync(dest).isFile()?r.fulfill({path:dest}):r.fulfill({status:404,body:''});
 });
 await p.goto(base+page+'.html',{waitUntil:'domcontentloaded',timeout:27000});
 if(['disabled','single','pending'].includes(mode)){
 await p.waitForTimeout(800);assert.equal(await p.locator('.language-picker:visible').count(),0);assert.equal(await p.evaluate(()=>flashes),0);console.log(name,'hidden');return
 }
 await p.waitForSelector('[data-locale=hi]',{state:'attached'});
 const lang=async code=>{
 if(p.viewportSize().width>640){
 const trigger=p.locator('.read-toggle');await trigger.click();const menu=await p.locator('.read-in-options').boundingBox(),t=await trigger.boundingBox();assert(menu&&t);assert(Math.abs(menu.x+menu.width-t.x-t.width)<1.5&&menu.width>=t.width-1&&menu.width<=Math.max(166,t.width)+1);
 }
 await p.locator('[data-locale='+code+']').click();await p.waitForFunction(code=>document.documentElement.lang===code,code);
 await p.waitForTimeout(130);
 };
 const layout=async()=>{
 const result=await p.evaluate(()=>{
 const vis=sel=>[...document.querySelectorAll(sel)].filter(el=>el.getClientRects().length);
 const box=el=>el.getBoundingClientRect();
 const bits=vis('.site-header .brand,.site-header .nav-links:not(.open),.site-header .read-toggle,.site-header #headerBookBtn,.site-header #menuToggle').map(el=>[el.className,box(el).left,box(el).right]).sort((a,b)=>a[1]-b[1]);
 const issues=[];
 if(bits.some((r,i)=>i>0&&r[1]<bits[i-1][2]-1))issues.push('overlap');
 if(bits.some(r=>r[1]<-1||r[2]>innerWidth+1))issues.push('header-overflow');
 if(vis('.read-toggle').length!==(innerWidth>640?1:0)||vis('.read-in-options').length!==(innerWidth>640?0:1))issues.push('picker');
 if(vis('.site-header .brand-role,.site-header .brand-name').some(e=>e.clientHeight>0&&(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1)))issues.push('clipped');
 if(document.documentElement.scrollWidth>innerWidth+1)issues.push('scroll-'+document.documentElement.scrollWidth);
 return {issues,bits,width:innerWidth};
 });
 if(result.issues.length)throw Error(JSON.stringify(result))
 };
 const title=await p.title();
 if(mode==='glow'){await p.waitForFunction(()=>glows.length);await p.keyboard.press('Shift');await p.mouse.wheel(0,10);await p.locator('main, .iv-hero-title').first().dispatchEvent('click')}
 await layout();await lang('hi');
 if(mode==='glow'){
 await p.waitForFunction(()=>glows.length>=2);
 assert.deepEqual(await p.evaluate(()=>glows),['animationstart','animationend']);}
 await p.evaluate(()=>document.fonts.ready);await layout();
 for(const sel of ['.brand-name','.brand-role','.iv-hero-title .locale-fragment','.iv-hero-title-sub','#myths-title','.myths-status p','.legal-title','.faq-title','.faq-subtitle','.faq-item .faq-question span','.faq-item .faq-answer p','.legal-effective-date'])for(const t of await p.locator(sel).allTextContents())assertHi(t);
 assertHi(await p.title());
 await p.screenshot({path:path.join(D,name+'.png'),clip:{x:0,y:0,width,height:490}});
 const missed=await p.evaluate(()=>{const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let out=new Set();while(walker.nextNode()){const n=walker.currentNode,v=n.nodeValue.trim();if(n.parentElement?.getClientRects().length&&!n.parentElement.closest('script,style,svg,select,.language-picker,textarea,template,[data-language-sources]')&&/[a-zA-Z]{3,}/.test(v)&&!/[\u0900-\u097f]/.test(v))out.add(v.slice(0,70))}return [...out]});
 const untranslated=missed.filter(s=>!s.includes('@')&&!['WBMC 85771','WhatsApp','digidr.app','Preview'].includes(s));assert.deepEqual(untranslated,[]);
 if(mode==='glow')for(const next of [1366,1201,1160,1100,1060,1035,1025,1024,850,768,641,640,390,375,320,641,1440]){
 await p.setViewportSize({width:next,height:910});await p.waitForTimeout(110);await layout()
 }
 await p.reload({waitUntil:'domcontentloaded',timeout:26000});await p.waitForFunction(()=>document.documentElement.lang==='hi');
 await lang('en');assert.equal(await p.title(),title);assert.equal(await p.locator('.brand-name').first().textContent(),'Dr. Kumar Raj');assert.equal(await p.locator('.brand-role').first().textContent(),'Emergency Medicine');
 assert.equal(await p.evaluate(()=>flashes),0);
 assert.deepEqual(err,[]);console.log(name,'passed')
 }catch(e){console.error(name,e.message.slice(0,310),err.slice(0,2));process.exitCode=1;await p.screenshot({path:path.join(D,name+'-fail.png'),timeout:2200}).catch(()=>{})}finally{await p.close()}
 }
 try{
 await Promise.all([check('index',1440,'glow'),check('myth-busters',768),check('privacy-policy',641),check('terms-of-service',375)]);
 await Promise.all([check('index',375),check('index',1025),check('myth-busters',640),check('privacy-policy',1440)]);
 await Promise.all([check('index',1280,'single'),check('myth-busters',390,'pending'),check('terms-of-service',800,'disabled')])
 }finally{await b.close()}
}
run(chromium).then(()=>run(webkit)).catch(e=>{console.error(e);process.exitCode=1})

