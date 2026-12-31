const {chromium}=require('C:/Users/Lenovo/.codex/visualizations/2026/12/28/01a2bc05-5c41-70d1-a0f8-9c7289213e99/node_modules/playwright-core');
const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});
try{const checks=await Promise.all(['','/myth-busters'].map(async route=>{
 const p=await b.newPage({viewport:{width:1572,height:920},reducedMotion:'reduce'});
 await p.route('**/*',r=>r.request().method()==='GET'&&!/clarity\.ms|google-analytics\.com|googletagmanager\.com/.test(r.request().url())?r.continue():r.abort());
 const res=await p.goto('https://digidr.app/drraj'+route,{waitUntil:'domcontentloaded',timeout:45000});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(2100);
 const details=await p.evaluate(()=>{
 const em=q=>{const s=getComputedStyle(document.querySelector(q));return +(parseFloat(s.letterSpacing)/parseFloat(s.fontSize)).toFixed(3)};
 return {name:document.querySelector('.site-header .brand-name').textContent.trim(),role:document.querySelector('.site-header .brand-role').textContent.trim(),header:em('.site-header .brand-role'),footer:em('footer .brand-role'),css:document.querySelector('link[href*="/styles/style.css"]').href,overflow:document.documentElement.scrollWidth-innerWidth};
 });
 const result={route:route||'home',status:res.status(),...details};console.log(result);
 await p.locator('.site-header').screenshot({path:(route.slice(1)||'home')+'.png',timeout:5000});
 return result;
}));fs.writeFileSync('verified.json',JSON.stringify(checks,null,2));for(const row of checks){assert.equal(row.status,200);assert.equal(row.header,.02);assert.equal(row.footer,.08);assert.match(row.css,/3ac8eac5be/);assert.match(row.role,/emergency medicine/i)}
}finally{await b.close()}})()
