const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));


const base='https://digidr.app/drraj/';
async function run(engine,width){
 const b=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 
 try{
 const p=await b.newPage({viewport:{width,height:850}});

 const preview=process.argv[2]==='preview',label=engine.name()+width;
 const css='https://storage.googleapis.com/digidr/microsites/drraj/styles/language-picker.css';
 if(preview) await p.route(css,r=>r.fulfill({path:path.join(__dirname,'after.css'),contentType:'text/css'}));
 const routes=width===1440 && !preview?['','myth-busters','privacy-policy','terms-of-service']:[''];
 p.setDefaultTimeout(9000);
 for(const slug of routes){
  const got=p.waitForResponse(css,{timeout:20000});
  await p.goto(base+slug,{waitUntil:'domcontentloaded',timeout:25000});
  const response=await got;
  assert.ok((await response.body()).equals(fs.readFileSync(path.join(__dirname,'after.css'))),'CSS bytes');
  const t=p.locator('.read-toggle'),m=p.locator('.read-in-options');
  if(width<=640){await m.waitFor({state:'visible'});assert.equal(await t.isVisible(),false);console.log(label,'mobile bar',await m.innerText());continue}
  await t.waitFor({state:'visible'});
  const measure=()=>t.evaluate(el=>{
   const s=getComputedStyle(el), glow=getComputedStyle(el,'::before'),menu=document.querySelector('.read-in-options');
   const rgb=c=>{const canvas=document.createElement('canvas').getContext('2d');canvas.fillStyle=c;canvas.fillRect(0,0,1,1);return [...canvas.getImageData(0,0,1,1).data].slice(0,3)};
   const lum=c=>rgb(c).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],.05);
   const theme=v=>s.getPropertyValue(v).trim();
   return {ink:rgb(s.color),bg:rgb(s.backgroundColor),arrow:rgb(getComputedStyle(el,'::after').color),icon:rgb(getComputedStyle(el.querySelector('svg')).color),glow:glow.animationName,edge:glow.borderColor,halo:glow.boxShadow,shadow:getComputedStyle(menu).boxShadow,contrast:+(lum(s.backgroundColor)/lum(s.color)).toFixed(2),brand:rgb(theme('--iv-deep')),overflow:document.documentElement.scrollWidth>innerWidth}
  });
  const rest=await measure();
  console.log(label,slug||'home',slug?rest.bg:JSON.stringify(rest));
  assert.deepEqual(rest.ink,rest.brand);assert.deepEqual(rest.arrow,rest.ink);assert.deepEqual(rest.icon,rest.ink);assert(rest.contrast>=4.5&&!rest.overflow);
  await t.click();await m.waitFor({state:'visible'});await p.waitForTimeout(350);const opened=await measure();
  assert(opened.contrast>=4.5);assert.notDeepEqual(rest.bg,opened.bg);
  console.log(label,slug,'open',opened.bg,opened.contrast,(await m.innerText()).replace(/\s+/g,' '));
  if(!slug){
   await p.screenshot({path:path.join(__dirname,label+process.argv[2]+'.png'),clip:{x:0,y:0,width,height:294}});
   if(preview){
    await p.evaluate(()=>{const s=document.documentElement.style;s.setProperty('--iv-deep','#123852')});
    await p.waitForTimeout(300);const alt=await measure();assert.notDeepEqual(alt.bg,opened.bg);assert.notDeepEqual(alt.shadow,opened.shadow);assert.deepEqual(alt.ink,[18,56,82]);console.log(label,'palette override passed')
   }
  }
  await p.keyboard.press('Escape');await m.waitFor({state:'hidden'});
 }
 }finally{await b.close()}
}
Promise.allSettled([run(chromium,1440),run(webkit,820),run(webkit,390)]).then(a=>a.forEach(v=>{if(v.reason){console.error(v.reason);process.exitCode=1}}));

