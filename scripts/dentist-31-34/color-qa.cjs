const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {root,deps}=require('./preview.cjs'),{setup,sleep}=require('./qa.cjs');
const palettes=require('./palettes.cjs'),results=[];
const luminance=h=>h.replace('#','').match(/../g).map(s=>parseInt(s,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((a,c,i)=>a+c*[.2126,.7152,.0722][i],0);
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
async function scan(page,label,r){const data=await page.evaluate(async()=>{const a=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});return a.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));});r.states.push({label,violations:data});}
(async()=>{
 const browser=await require(path.join(deps,'puppeteer-core')).launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 try{for(const n of [31,32,33,34])for(const variant of ['base','param']){
  const p=palettes[n],r={site:n,variant,palette:p.palette,contrasts:[],states:[],errors:[]};results.push(r);
  for(const [foreground,background] of [[p.text,p.bg],[p.muted,p.bg],[p.brand,p.bg],[p.dark,p.light],['#ffffff',p.accent],['#ffffff',p.accentDark],['#ffffff',p.dark]]){const ratio=contrast(foreground,background);r.contrasts.push({foreground,background,ratio});assert.ok(ratio>=4.5,'Palette contrast '+n+' '+foreground+' '+background);}
  const {page,errors}=await setup(browser,n,variant);await page.addScriptTag({path:path.join(deps,'axe-core/axe.min.js')});
  await page.evaluate(async()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{});})));await sleep(300);
  for(const width of [1440,768,375]){
   await page.setViewport({width,height:1000});await sleep(100);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No overflow '+n+' '+width);
   assert.equal(await page.$$eval('img',a=>a.filter(i=>i.getClientRects().length&&(!i.complete||!i.naturalWidth)).length),0,'No broken visible images');
   if(width!==768)await scan(page,'home-'+width,r);
  }
  await page.click('#openBookingBtn');await page.waitForSelector('#bookingModal.is-open');await sleep(200);await scan(page,'booking-clinic-mobile',r);
  await page.click('#onlineConsultTab');await scan(page,'booking-online-mobile',r);
  await page.keyboard.press('Escape');await sleep(350);await page.click('#chatbotFab');await page.waitForSelector('#chatbotFabWrap.is-open');await sleep(350);await scan(page,'chat-mobile',r);await page.click('#chatbotCloseBtn');
  for(const legal of ['privacy-policy','terms-of-service']){
   await page.goto('http://127.0.0.1:4194/'+(variant==='base'?`${n}/base/${legal}.html`:`qa-dentist-${n}/${legal}`),{waitUntil:'networkidle2'});
   await page.addScriptTag({path:path.join(deps,'axe-core/axe.min.js')});await scan(page,legal,r);
   assert.equal(await page.$eval('.footer-disclaimer',e=>getComputedStyle(e).fontSize),'14px');
  }
  r.errors=errors;await page.close();console.log(n,variant,r.states.some(s=>s.violations.length)||errors.length?'REVIEW':'PASS');
 }}catch(e){results.push({error:e.stack});console.error(e);process.exitCode=1;}finally{fs.writeFileSync(path.join(root,'screenshots/dentist-31-34/color-checks.json'),JSON.stringify(results,null,2));await browser.close();}
 if(results.some(r=>r.error||r.errors?.length||r.states?.some(s=>s.violations.length)))process.exitCode=1;
})();
