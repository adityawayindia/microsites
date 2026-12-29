const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {chromium}=require('C:/Users/Lenovo/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const base='https://digidr.app/aditya-vikram-ruia',target='https://web.digidr.app/';
const rows=[];
async function test(b,route,width){
 const mobile=width===390,name=(route?'myth-busters':'home')+'-'+width;
 const page=await b.newPage({viewport:{width,height:mobile?844:920},isMobile:mobile,hasTouch:mobile});
 const row={name,url:base+route,time:new Date().toISOString(),fonts:[]};rows.push(row);
 page.setDefaultTimeout(7500);
 page.on('response',res=>{if(res.ok()&&res.request().resourceType()==='font')row.fonts.push(new URL(res.url()).hostname)});
 try{
 const res=await page.goto(row.url,{waitUntil:'domcontentloaded',timeout:35000});
 row.status=res.status();assert.equal(row.status,200);
 await page.waitForLoadState('load',{timeout:12500}).catch(()=>{});
 await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(850);
 const menu=page.locator('#menuToggle'),login=page.locator('#mainNav a.doc-login');
 row.compact=await menu.isVisible();
 if(row.compact){if(mobile)await menu.tap();else await menu.click();await page.waitForTimeout(550)}
 row.labels=await page.locator('#mainNav a:visible').allInnerTexts();
 row.count=await login.count();
 await page.screenshot({path:path.join(__dirname,name+'.png'),clip:{x:0,y:0,width,height:row.compact?530:160}});
 assert.equal(row.count,1);
 row.info=await login.evaluate(a=>{
 const box=a.getBoundingClientRect();
 return {text:a.innerText,href:a.href,weight:+getComputedStyle(a).fontWeight,priorWeight:+getComputedStyle(a.previousElementSibling).fontWeight,
 visible:a.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}),hit:a.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2)),
 inside:box.x>=0&&box.right<=innerWidth&&box.bottom<=innerHeight&&box.y>=0,overflow:document.documentElement.scrollWidth>innerWidth,
 ga:a.dataset.gaEvent,lang:document.documentElement.lang,doctor:document.querySelector('.brand-name').innerText}
 });
 const i=row.info;
 assert.equal(i.href,target);assert.equal(i.text.trim(),'Dr Login');assert(i.weight>i.priorWeight&&i.hit&&i.visible&&i.inside&&!i.overflow);
 assert.equal(i.ga,'nav_link_click');assert.equal(row.labels.at(-1),'Dr Login');assert(!row.labels.includes('Blog'));
 assert(i.doctor.includes('Ruia'));if(mobile)assert(row.compact);
 await login.focus();assert(await login.evaluate(a=>a===document.activeElement));
 const navigation=page.waitForRequest(r=>r.isNavigationRequest()&&r.url()===target,{timeout:8500}).catch(()=>null);
 if(mobile)await login.tap({noWaitAfter:true});else await page.keyboard.press('Enter');
 const request=await navigation;row.navigation=request?.url();assert.equal(row.navigation,target);
 row.ok=true;
 }catch(e){row.error=e.message.slice(0,350);process.exitCode=1}
 finally{console.log(name,JSON.stringify(row));await page.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:'C:/Users/Lenovo/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe'});
 try{for(const width of [1440,390,768])await Promise.all(['','/myth-busters'].map(route=>test(b,route,width)))}
 finally{fs.writeFileSync(path.join(__dirname,'browser.json'),JSON.stringify(rows,null,2));await b.close()}
})();
