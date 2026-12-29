const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const base='https://digidr.app/arunoday-mondal/',d=__dirname;
async function run(engine){
 const browser=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 try{

 const name=engine.name(),page=await browser.newPage({viewport:{width:1536,height:870}});
 page.setDefaultTimeout(16000);
 const selector=page.locator('.read-toggle');
 const result=[];
 for (let i=0;i<3;i++){
   const response= i===1?await page.reload({waitUntil:'domcontentloaded'}):await page.goto(base,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>document.querySelector('#siteLanguage')?.options.length>1);
   if(i>0)await page.waitForFunction(lang=>document.documentElement.lang===lang,['en','hi','bn'][i],{timeout:16000});
   const state=await page.evaluate(()=>({markup:!!document.querySelector('#siteLanguageFacts'), custom:!!document.querySelector('.read-toggle')?.getClientRects().length, fallback:!!document.querySelector('#siteLanguage')?.getClientRects().length, lang:document.documentElement.lang}));
   console.log(name,i,response.status(),JSON.stringify(state));
   result.push(state);
   if(!state.custom){await page.screenshot({path:path.join(d,name+'-missing.png'),clip:{x:0,y:0,width:1536,height:135}});continue}
   await page.evaluate(()=>document.fonts.ready);
   await selector.click();
   const options=page.locator('.read-in-options:visible');
   const locales=await options.locator('button:enabled').evaluateAll(els=>els.map(el=>el.lang));
   const btn=await selector.boundingBox(),box=await options.boundingBox();
   console.log(name,'lang',locales,'width',btn.width,box.width,'deltaRight',Math.abs(btn.x+btn.width-box.x-box.width));
   assert.equal(state.fallback,false);assert.ok(Math.abs(btn.x+btn.width-box.x-box.width)<1.5);assert.ok(box.width>=btn.width-1 && box.width<=Math.max(166,btn.width)+1);
   if(i===0||state.lang==='en')await page.screenshot({path:path.join(d,name+'-checked-header.png'),clip:{x:0,y:0,width:1536,height:264}});
   const target=['hi','bn','en'][i];
   if(state.lang!==target)await options.locator('[data-locale='+target+']').click();else await selector.click();
   await page.waitForFunction(l=>document.documentElement.lang===l&&document.querySelector('.read-toggle')?.getAttribute('aria-expanded')==='false',target);
   console.log(name,'selected',target,await page.locator('.hero-title').textContent());
 }
 if(result.some(s=>!s.custom||s.fallback)||result[1].lang!=='hi'||result[2].lang!=='bn')process.exitCode=1;
 }finally{await browser.close()}
}
(async()=>{for(const engine of [webkit,chromium])await run(engine).catch(e=>{console.error(e.message.slice(0,260));process.exitCode=1})})();
