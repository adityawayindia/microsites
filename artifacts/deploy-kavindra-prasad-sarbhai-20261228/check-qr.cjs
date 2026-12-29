const {chromium}=require('C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/playwright-core');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:390,height:850},acceptDownloads:true});
  page.setDefaultTimeout(13000);
  const base='https://digidr.app/kavindra-prasad-sarbhai';
  await page.goto(base+'/myth-busters',{waitUntil:'domcontentloaded',timeout:30000});
  await page.locator('[data-profile-qr]').click();
  await page.locator('#profile-qr .qr-download').click();
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-qr-format=square]').click()]);
  const png=fs.readFileSync(await download.path());
  console.log({isPNG:png.toString('ascii',1,4)==='PNG',width:png.readUInt32BE(16),height:png.readUInt32BE(20)});
  await page.keyboard.press('Escape');
  await page.goto(base,{waitUntil:'domcontentloaded',timeout:30000});
  console.log(await page.evaluate(()=>({id:document.body.dataset.micrositeid,updated:!!document.querySelector('.play-layout'),qr:!!document.querySelector('[data-profile-qr]')})));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
