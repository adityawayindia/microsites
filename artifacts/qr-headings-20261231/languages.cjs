const fs=require('fs'),assert=require('assert/strict'),{chromium}=require('C:/Users/Lenovo/AppData/Local/Temp/digidr-qr-1798432921832/node_modules/playwright-core')
const executablePath='C:/Users/Lenovo/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe'
const d='microsite-aditya-ruia/'
async function run(){
const browser=await chromium.launch({executablePath})
try{
for(const file of ['index.html','myth-busters.html']){
 const p=await browser.newPage({viewport:{width:375,height:812},reducedMotion:'reduce'})
 p.setDefaultTimeout(6500)
 await p.route('**/*',r=>{
 const url=new URL(r.request().url()),key=url.pathname.slice(1)
 if(url.hostname!=='qr.test'||key.includes('..'))return r.abort()
 if(key===file)return r.fulfill({contentType:'text/html',body:fs.readFileSync(d+file,'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,t=>/digidr-i18n-config|script\/(profile-qr|language)\.js/.test(t)?t:'')})
 if(/^(styles\/[\w.-]+\.css|script\/(profile-qr|language)\.js|(?:drafts\/)?(?:content\/|locales\/)?[\w.-]+\.json|assets\/qr-demo\.png)$/.test(key)&&fs.existsSync(d+key))return r.fulfill({path:d+key})
 return r.abort()
 })
 await p.goto('https://qr.test/'+file+'?lang=hi')
 await p.waitForFunction(()=>document.documentElement.lang==='hi')
 await p.evaluate(()=>document.querySelector('[data-profile-qr]').click())
 for(const lang of ['hi','en','hi','en']){
 await p.evaluate(code=>{const el=document.getElementById('siteLanguage');el.value=code;el.dispatchEvent(new Event('change'))},lang)
 await p.waitForFunction(code=>document.documentElement.lang===code,lang)
 const result=await p.locator('#qr-title span, #qr-subtitle').allTextContents()
 console.log(file,lang,result)
 assert.deepEqual(result,lang==='hi'?['अपने डॉक्टर को जानें','क्यूआर कोड','KYD-QR Studio']:['Know Your Doctor','QR Code','KYD-QR Studio'])
 if(lang==='hi')await p.locator('#profile-qr').screenshot({path:__dirname+'/hi-'+file+'.png'})
 }
 await p.close()
}
}finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})