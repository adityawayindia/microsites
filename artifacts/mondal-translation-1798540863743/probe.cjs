const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const base='https://digidr.app/arunoday-mondal/',d=__dirname;
async function run(engine){
 const browser=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 const p=await browser.newPage({viewport:{width:1410,height:906}});p.setDefaultTimeout(10000);try{
 p.on('requestfailed',r=>{if(/language|doctor\.|locales|arunoday-mondal\/$/.test(r.url()))console.log(engine.name(),'failed',r.url().split('?')[0],r.failure())});
 async function show(phase){await p.waitForTimeout(900);console.log(engine.name(),phase,await p.evaluate(()=>[location.pathname,document.documentElement.lang,!!document.getElementById('digidr-i18n-config'),!!document.querySelector('#siteLanguageFacts'),document.querySelector('#siteLanguage')?.outerHTML.slice(0,88),!!document.querySelector('.read-toggle'),document.querySelector('#languageStatus')?.textContent,document.querySelector('.hero-title')?.textContent,document.querySelector('.myths-back')?.href]))}
 await p.goto(base,{waitUntil:'domcontentloaded',timeout:25000});await show('home');
 const set=async l=>{await p.locator('.read-toggle').click();await p.locator('[data-locale='+l+']').click();await p.waitForFunction(lang=>document.documentElement.lang===lang,l)};
 for(const l of ['hi','bn']){
 await set(l);await p.reload({waitUntil:'domcontentloaded',timeout:25000});await show('reload');
 await p.locator('a[href$="/myth-busters"]:visible').first().click();await p.waitForURL(/\/myth-busters$/);await show('myths');
 await p.locator('.myths-back').click();await p.waitForURL(base);await show('back');
 await set('en');}
 }catch(e){console.log(e.message.slice(0,145));await p.screenshot({path:path.join(d,'fail-'+engine.name()+'.png')});}finally{await browser.close()}
}
Promise.all([run(chromium),run(webkit)]).catch(e=>{console.error(e.message);process.exitCode=1})
