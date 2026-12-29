const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const d=__dirname,src=path.resolve('microsite-aditya-ruia'),preview=path.join(d,'preview');
const read=x=>fs.readFileSync(x,'utf8'),html=(folder,page)=>read(path.join(folder,page+'.html'));
const base='http://127.0.0.1:4186/';
async function test(engine){
 const b=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 try{
 async function check(page,width,mode='ready'){
 const p=await b.newPage({viewport:{width,height:900}});
 const id=[engine.name(),page,width,mode].join('-'),errors=[];
 p.on('pageerror',e=>errors.push(e.message.slice(0,110)));p.setDefaultTimeout(7500);
 await p.route('**/*',async r=>{
  const url=new URL(r.request().url());
  if(url.origin!==base.slice(0,-1)){
   if(/^(fonts\.g(oogleapis|static)\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)$/.test(url.hostname))return r.continue();
   return r.abort();
  }
  let rel=url.pathname.slice(1);
  const file=[path.join(preview,rel),path.join(src,rel)].find(f=>fs.existsSync(f));
  if(!file)return r.fulfill({status:404,body:''});
  if(rel.endsWith('manifest.json')){
    await new Promise(done=>setTimeout(done,250));const json=JSON.parse(read(file));
    if(mode==='english')delete json.languages.hi;
    if(mode==='pending')json.languages.hi.status='pending';
    return r.fulfill({json});
  }
  if(mode==='disabled' && rel.endsWith('.html'))return r.fulfill({contentType:'text/html',body:read(file).replace(/<script id="digidr-i18n-config".*?<\/script>\s*<script defer src="\.\/script\/language.js"><\/script>/,'')});
  return r.fulfill({path:file});
 });
 try{
 await p.addInitScript(()=>{window.bad=0;window.glow=[];for(const type of ['animationstart','animationend','animationcancel'])document.addEventListener(type,e=>{if(e.animationName==='read-border-glow')glow.push(type)});
 function sample(){if(document.querySelector('.read-in-bar')?.getClientRects().length&&!document.querySelector('#siteLanguage option[value=hi]:enabled'))window.bad++;requestAnimationFrame(sample)}requestAnimationFrame(sample)});
 await p.goto(base+page+'.html',{waitUntil:'domcontentloaded',timeout:28000});
 if(mode!=='ready'){
 await p.waitForTimeout(900);assert.equal(await p.evaluate(()=>bad),0);assert.equal(await p.locator('.language-picker:visible').count(),0);console.log(id,'no flash');return;
 }
 const menu=p.locator('.read-toggle'),opts=p.locator('.read-in-options');
 await p.locator('[data-locale=hi]').waitFor({state:'attached'});
 await p.evaluate(()=>document.fonts.ready);
 const desktop=width>640;
 assert.equal(await menu.isVisible(),desktop);
 async function choose(code){
  if(desktop){await menu.click();const t=await menu.boundingBox(),m=await opts.boundingBox();assert(Math.abs(t.width-m.width)<1,JSON.stringify({t,m}))}
  await p.locator('[data-locale='+code+']').click();await p.waitForFunction(code=>document.documentElement.lang===code,code);
  assert.equal(await p.locator('.read-in-options [aria-pressed=true]').getAttribute('data-locale'),code)
 }
 async function measure(){
  return p.evaluate(()=>{const q=s=>document.querySelector(s)?.getBoundingClientRect();const last=q('.nav-links a:last-of-type'),btn=q('.read-toggle'); if(last?.width&&btn&&last.right>btn.left+1)throw Error('nav collision '+(last.right-btn.left));return [document.documentElement.scrollWidth-innerWidth,Math.round(q('.brand-name')?.width||0),Math.round(q('.navbar')?.height||0),Math.round((q('.nav-actions')?.right||0)-innerWidth)]})
 }
 const before=await measure();const initial=await p.title();
 await choose('hi');await p.waitForTimeout(175);
 const after=await measure();
 assert.match(await p.title(),/[\u0900-\u097f]/);
 assert.equal(await p.evaluate(()=>bad),0);
 if(page==='myth-busters'){
  const q=p.locator('digidr-heart-myths .question');
  assert.match(await q.textContent(),/[\u0900-\u097f]/);
  await p.locator('digidr-heart-myths [data-action=reveal]').first().click();
  await p.waitForFunction(()=>/[\u0900-\u097f]/.test(document.querySelector('digidr-heart-myths').shadowRoot.querySelector('.fact-title')?.textContent))
 }
 if(page==='index'){
  const input=p.locator('#fullName');if(await input.count())await input.evaluate(el=>el.value='Services');
  if(width===1440){await p.locator('#openBookingBtn').click();await p.waitForTimeout(250);await p.keyboard.press('Escape');}
 }
 const leftovers=await p.evaluate(()=>{const arr=[];for(const root of [document.body,document.querySelector('digidr-heart-myths')?.shadowRoot].filter(Boolean)){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(w.nextNode()){const e=w.currentNode;if(!e.parentElement||e.parentElement.closest('script,style,svg,noscript,template')||!/[a-z]{2}/i.test(e.data)||/[\u0900-\u097f]/.test(e.data))continue;arr.push(e.data.trim())}}return [...new Set(arr)]});
 fs.writeFileSync(path.join(d,id+'.json'),JSON.stringify(leftovers,null,2));
 await p.screenshot({path:path.join(d,id+'.png'),clip:{x:0,y:0,width,height:Math.min(300,after[2]+130)}});
 if(width===1440&&page==='index')await p.waitForTimeout(2500);
 await choose('en');assert.equal(await p.title(),initial);
 const glow=await p.evaluate(()=>glow);
 if(page==='index'&&width===1440 && await p.locator('#fullName').count())assert.equal(await p.locator('#fullName').first().evaluate(e=>e.value),'Services');
 console.log(id,'en/hi',before,after,glow,errors.slice(0,2));
 }catch(e){console.error(id,e.message.slice(0,320),errors.slice(0,2));process.exitCode=1}finally{await p.close()}
 }
 await Promise.all([check('index',1440),check('myth-busters',768),check('privacy-policy',641),check('terms-of-service',375)]);
 await Promise.all([check('index',1201),check('index',1361),check('index',640),check('index',375),check('index',1024,'disabled'),check('index',1440,'english'),check('index',375,'pending')]);
 }finally{await b.close()}
}
(async()=>{for(const engine of (process.argv.includes('--both')?[chromium,webkit]:[chromium]))await test(engine)})().catch(e=>{console.error(e.message);process.exitCode=1})
