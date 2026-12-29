const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const base='https://digidr.app/aditya-vikram-ruia/',d=__dirname;
const read=p=>fs.readFileSync(path.join(d,p),'utf8'),obj=p=>JSON.parse(read('live/'+p+'.json'));
const widget=read('before/digidr-heart-myths.js'),cards=JSON.parse(widget.match(/const MYTHS=(.*);/)[1]);
const dict=lang=>Object.fromEntries(['','doctor.'].flatMap(pref=>{const translated=obj(pref+lang);return Object.entries(obj(pref+'en')).flatMap(([g,fields])=>Object.entries(fields).map(([k,s])=>[s,translated[g]?.[k]]))}));
const stage=process.argv.includes('--stage'),full=process.argv.includes('--full'),local=process.argv.includes('--local');
const prefix=stage?'replay':'public';
async function run(engine,width){
 const browser=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{}),tag=[prefix,engine.name(),width].join('-');
 const page=await browser.newPage({viewport:{width,height:930},reducedMotion:'reduce'});page.setDefaultTimeout(13000);
 const host=page.locator('digidr-heart-myths'),el=sel=>host.locator(sel).first();
 const errs=[];page.on('pageerror',e=>{if(!/clarity|analytics|google|facebook/i.test(e.message))errs.push(e.message.slice(0,80))});
 try{
 if(local){
  await page.route('**/*',r=>{
   const url=new URL(r.request().url());if(url.host!=='127.0.0.1')return r.abort();
   const file=url.pathname.slice(1);
   const f=path.join(process.cwd(),'microsite-aditya-ruia',file);
   return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
  })
 }else if(stage){

 await page.route(/\/(language_manifest|(?:doctor\.)?(en|hi|bn))\.json(?:\?|$)/,r=>{const file=path.basename(new URL(r.request().url()).pathname);return r.fulfill({path:path.join(d,'live',file==='language_manifest.json'?'current.json':file)})});
 }
 await page.goto(local?'http://127.0.0.1/myth-busters.html':base+'myth-busters',{waitUntil:'domcontentloaded',timeout:32000});
 const busy=()=>page.waitForFunction(()=>{const host=document.querySelector('digidr-heart-myths');return host?.myths?.length && !host.busy});
 await busy();await page.waitForFunction(()=>document.querySelector('#siteLanguage')?.options.length);
 if(!stage && !await page.locator('[data-locale=hi]').count()){
  await page.waitForTimeout(500);
  console.log(tag, 'server state', await page.locator('#siteLanguage').evaluate(el=>[...el.options].map(o=>[o.value,o.disabled])),'controls visible',await page.locator('.language-picker').isVisible());
  if(!await page.locator('[data-locale=hi]').count()){
   assert.equal(await el('.question').textContent(),'“'+cards[0].question+'”');
   await el('[data-action=reveal]').click();await busy();assert.equal(await el('.fact-title').textContent(),cards[0].factTitle);
   console.log(tag,'English functional, translation pending');return;
  }
 }
 await page.locator('[data-locale=hi]').waitFor({state:'attached'});
 const start=await el('.question').textContent();
 const switchTo=async code=>{
  if(width>640)await page.locator('.read-toggle').click();
  await page.locator('[data-locale='+code+']').click();
  await page.waitForFunction(lang=>document.documentElement.lang===lang,code);
  await page.waitForTimeout(75);
 };
 const normal=await host.evaluate(w=>w.myths);
 assert.equal(normal.length,4);
 const decks=full?[normal,cards.slice(4,8),cards.slice(7)]:[normal];
 for(const lang of local?['hi']:['hi','bn']){
 const script=lang==='hi'?/[\u0900-\u097f]/:/[\u0980-\u09ff]/;
 const map=local?null:dict(lang);
 await switchTo(lang);
 const counted=new Set(),misses=new Set();
 const check=async(selector,source)=>{
  let txt=(await el(selector).textContent()).trim().replace(/^“|”$/g,'');
  if(map&&source)assert.equal(txt,map[source],selector+' '+txt.slice(0,55)+' should be '+map[source]?.slice(0,50));
  else assert.match(txt,script,selector+' '+txt.slice(0,55))
 };
 const survey=async()=>{
  const found=await host.evaluate(w=>{const root=w.shadowRoot,walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const out=[];
  while(walk.nextNode()){const n=walk.currentNode;if(n.parentElement&&!n.parentElement.closest('style,script,svg,.saved-item h3,textarea')&&n.parentElement.getClientRects().length)out.push(n.textContent.trim())}
  return out.filter(s=>/[A-Za-z]{2}/.test(s)&&!/[\u0900-\u09ff]/.test(s))});
  for(const s of found)misses.add(s.slice(0,55))
 };
 for (const [n,deck] of decks.entries()){
  if(n||lang==='bn'&&full)await host.evaluate((w,deck)=>{w.myths=deck;w.index=0;w.face='myth';w.renderCard()},deck);
  for(const [i,c] of deck.entries()){
   if(i)await el('.rail [data-index="'+i+'"]').click();
   await busy();await check('.question',c.question);await check('.teaser-title',c.hook);await check('.scene-caption-title');await check('.scene-caption-detail');
   if(!i&&!n){
    await survey();
    const title=await el('.wordmark').textContent();
    console.log(tag,lang,'title',title,'question',(await el('.question').textContent()).slice(0,33));
    assert.match(title,script);assert(!title.includes('BUSTERS'));
    await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(200);
    await page.screenshot({path:path.join(d,tag+'-'+lang+'.png')});
   }
   await el('[data-action=reveal]').click();await busy();
   for(const [sel,source] of [['.fact-title',c.factTitle],['.fact-explanation',c.factExplanation],['.answer-details p',c.takeaway]])await check(sel,source);
   if(['ecg','stress','pain'].includes(c.id))await check('.emergency-note','If you suspect a heart attack, call your local emergency number now.');
   assert.equal(await el('.source-row a').getAttribute('href'),c.source.url);
   assert.match(await el('.myth-card').getAttribute('aria-label'),script);
   assert.match(await el('[data-live]').textContent(),script);
   if(!local)assert.match(await el('.illustration svg title').textContent(),script);
   await survey();counted.add(c.id);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow');
   if(!i&&!n){
    await switchTo('en');assert.equal(await el('.fact-title').textContent(),c.factTitle);assert.equal(await el('.busters').textContent(),'BUSTERS');
    await switchTo(lang);await check('.fact-title',c.factTitle);
   }
  }
 }
 assert.equal(counted.size,full?11:4);
 for(const action of ['browse','about','add']){
  await el('[data-action='+action+']').click();await check('#modal-title');await survey();
  if(action==='add'){
   const field=el('textarea[name=claim]');await field.fill('Cholesterol');
   if(!local)assert.match(await field.getAttribute('placeholder'),script);
   await host.evaluate(w=>document.dispatchEvent(new Event('site-language-change')));
   assert.equal(await field.inputValue(),'Cholesterol');
  }
  await el('[data-action=close]').click();
 }
 console.log(tag,lang,'cards',counted.size,'English candidates',JSON.stringify([...misses].slice(0,15)));
 await page.reload({waitUntil:'domcontentloaded',timeout:32000});await busy();await page.waitForFunction(l=>document.documentElement.lang===l,lang);await check('.question');
 await switchTo('en');
 if(!local)assert.equal(await el('.question').textContent(),start);
 }
 console.log(tag,'done',errs.slice(0,3));
 }catch(e){console.error(tag,e.message.slice(0,380),errs.slice(0,4));await page.screenshot({path:path.join(d,tag+'-fail.png'),timeout:2400}).catch(()=>{});process.exitCode=1}
 finally{await browser.close()}
}
(async()=>{await run(chromium,768); if(!process.argv.includes('--fast'))await run(webkit,320)})();
