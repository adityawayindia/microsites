const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));



const mode=process.argv[2],preview=mode==='preview',sites=process.argv[3]?[process.argv[3]]:['dhara-sharma','aditya-vikram-ruia','arunoday-mondal'];
async function run(engine){
 const b=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 

 async function check(site){
  const dir=path.join(__dirname,site),token=site==='dhara-sharma'?'--sky-dark':'--brand-dark',css='https://storage.googleapis.com/digidr/microsites/'+site+'/styles/language-picker.css';
  const tablet=engine===webkit,width=tablet?820:1440;
  const p=await b.newPage({viewport:{width,height:870}});
  p.setDefaultTimeout(11000);
  if(preview)await p.route(css,r=>r.fulfill({path:path.join(dir,'after.css'),contentType:'text/css'}));
  const routes=tablet?['']:['','myth-busters','privacy-policy','terms-of-service'];
  for(const route of routes){
   const label=[site,engine.name(),route||'home'].join(' ');
   try{
    await p.mouse.move(1,1);
    const [response,res]=await Promise.all([p.waitForResponse(css,{timeout:18000}),p.goto('https://digidr.app/'+site+'/'+route,{waitUntil:'domcontentloaded',timeout:24000})]);
    assert.equal(res.status(),200);
    assert.ok((await response.body()).equals(fs.readFileSync(path.join(dir,'after.css'))),'CSS bytes');
    const t=p.locator('.read-toggle'),m=p.locator('.read-in-options');
    await t.waitFor({state:'visible'});
    const measure=()=>t.evaluate((el,token)=>{
   const s=getComputedStyle(el), glow=getComputedStyle(el,'::before'),menu=document.querySelector('.read-in-options');
   const rgb=c=>{const canvas=document.createElement('canvas').getContext('2d');canvas.fillStyle=c;canvas.fillRect(0,0,1,1);return [...canvas.getImageData(0,0,1,1).data].slice(0,3)};
   const lum=c=>rgb(c).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],.05);
   const theme=v=>s.getPropertyValue(v).trim();
   return {ink:rgb(s.color),bg:rgb(s.backgroundColor),arrow:rgb(getComputedStyle(el,'::after').color),icon:rgb(getComputedStyle(el.querySelector('svg')).color),glow:glow.animationName,edge:rgb(glow.borderTopColor),glyph:rgb(getComputedStyle(el.querySelector('svg text')).fill),surface:rgb(getComputedStyle(menu).backgroundColor),option:rgb(getComputedStyle(menu.querySelector('[aria-pressed=true]')).backgroundColor),halo:glow.boxShadow,shadow:getComputedStyle(menu).boxShadow,contrast:+(lum(s.backgroundColor)/lum(s.color)).toFixed(2),brand:rgb(theme(token)),overflow:document.documentElement.scrollWidth>innerWidth}
  },token);

    const rest=await measure();
    assert.deepEqual(rest.ink,rest.brand);assert.deepEqual(rest.arrow,rest.ink);assert.deepEqual(rest.icon,rest.ink);assert(rest.contrast>=4.5);assert.notEqual(rest.shadow,'none');
    if(!route){
     if(rest.glow==='read-border-glow'){assert.deepEqual(rest.edge,rest.ink);assert.notEqual(rest.halo,'none')}
     await p.evaluate(()=>document.fonts.ready.then(()=>true));
     await t.hover();
     await p.waitForFunction(()=>document.querySelector('.read-toggle').matches(':hover'));
     await p.waitForTimeout(410);
     const hovered=await measure();console.log(label,'hover',rest.bg.join(','),'->',hovered.bg.join(','));assert.notDeepEqual(hovered.bg,rest.bg);assert(hovered.contrast>=4.5);
    }
    await t.click();await m.waitFor({state:'visible'});await p.waitForTimeout(290);
    const open=await measure();
    assert(open.contrast>=4.5);assert.notDeepEqual(rest.bg,open.bg);assert.deepEqual(open.glyph,open.surface);
    if(!route){
     await p.screenshot({path:path.join(dir,engine.name()+mode+'.png'),clip:{x:0,y:0,width,height:300}});
     if(preview){
      const tag=await p.addStyleTag({content:':root{'+token+':#123852!important;--surface:#fff6e9!important}'});
      await p.waitForTimeout(295);
      const alt=await measure();assert.deepEqual(alt.ink,[18,56,82]);assert.deepEqual(alt.glyph,[255,246,233]);assert.deepEqual(alt.surface,alt.glyph);
      for(const key of ['bg','shadow','arrow','option','icon'])assert.notDeepEqual(alt[key],open[key],key);
      await tag.evaluate(el=>el.remove());
     }
    }
    await p.keyboard.press('Escape');await m.waitFor({state:'hidden'});
    if(tablet){
     await p.setViewportSize({width:390,height:850});await m.waitFor({state:'visible'});assert.equal(await t.isVisible(),false);
    }
    console.log(label,rest.ink.join(','),rest.contrast,open.contrast,route?'':rest.glow,rest.overflow?'overflow':'');
   }catch(e){console.error(label,e.message.slice(0,225));process.exitCode=1}
  }
  await p.close();
 }
 try{await Promise.all(sites.map(check))}finally{await b.close()}
}
(async()=>{await run(chromium);await run(webkit)})().catch(e=>{console.error(e);process.exitCode=1});

