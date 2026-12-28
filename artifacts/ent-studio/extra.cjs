module.exports=async({withPage,ready,size,check,capture,par,wait,z,assert,sharp,dir,out,url})=>withPage(async p=>{
 await ready(p);
 await check('Final hero and header fit',async()=>{
 let views=[];
 for(let w of [320,375,480,640,641,760,761,768,900,901,1024,1050,1051,1200,1201,1440,1900]){
 await size(p,w);let m=await p.evaluate(async()=>{
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const q=s=>document.querySelector(s),rect=s=>q(s)?.getBoundingClientRect(),photo=rect('.hero-portrait'),rail=rect('.profile-side-rail'),actions=rect('.nav-actions'),brand=rect('.brand-name'),book=rect('.hero-book'),second=rect('.visit-link'),chat=rect('#chatbotFab');
 const issues=[];
 if(document.documentElement.scrollWidth>innerWidth+1)issues.push('page wider than viewport');
 if(photo.width<184||photo.x<0||photo.right>innerWidth||photo.height<170)issues.push('portrait size');
 if(brand.right>actions.left+1)issues.push('header name');
 if(book.width&&innerWidth<=480&&chat&&Math.max(book.right,second.right)>chat.left+1)issues.push('floating control lane');
 if(innerWidth>640&&rail.top<0)issues.push('rail');
 let list=[...document.querySelectorAll('.hero-content .profile-heading,.hero-portrait,.hero-stat-box,.hero-tools,.profile-facts,.social-links')].map(x=>x.getBoundingClientRect());
 for(let [i,a] of list.entries())for(let [j,b]of list.entries())if(i<j&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>1)issues.push('intersection '+i+'/'+j);
 return {w:innerWidth,issues,portrait:Math.round(photo.width),compact:!!rect('#menuToggle').width}
 });views.push(m)}
 const issues=views.filter(x=>x.issues.length);require('fs').writeFileSync(out+'/fit.json',JSON.stringify(views,null,1));assert(!issues.length,JSON.stringify(issues));return '17 widths'});
 await check('Four to seven services and photographs',async()=>{
 const checks=[];for(let w of [1440,768,375]){await size(p,w);checks.push(await p.evaluate(()=>{
 let problems=[];for(const s of ['.services-grid','.gallery-grid']){let grid=document.querySelector(s),orig=[...grid.children];for(let count of [4,5,6,7]){grid.replaceChildren(...Array.from({length:count},(_,i)=>orig[i%orig.length].cloneNode(true)));if(grid.scrollWidth>grid.clientWidth+2)problems.push(s+' '+count)}grid.replaceChildren(...orig)}return problems
 }))}assert(!checks.flat().length,checks.flat().join(', '));return '4,5,6,7 at 375,768,1440'});
 await check('QR download',async()=>{await p.click('[data-profile-qr]');await p.waitForSelector('#profile-qr[open]');await p.waitForTimeout(380);await p.click('.qr-download');await p.waitForTimeout(750);await p.evaluate(()=>{const original=URL.createObjectURL;URL.createObjectURL=function(f){if(f.type==='image/png')window.exportedPng=f;return original.call(this,f)}});await p.click('[data-qr-format="square"]');await p.waitForFunction(()=>window.exportedPng,{},{timeout:12500}).catch(async()=>{await capture(p,'export-error'); throw Error((await p.locator('#profile-qr').innerText()).slice(-240))});const file=await p.evaluate(async()=>{let bitmap=await createImageBitmap(window.exportedPng);return {width:bitmap.width,height:bitmap.height,name:window.exportedPng.name}});let meta=file;assert(meta.width===1080&&meta.height===1080);return [file.name,meta.width,meta.height]});
 if(par)await check('No empty Research, gallery or FAQ shortcuts',async()=>{
 for(let part of ['index','privacy-policy','terms-of-service','myth-busters']){
 await ready(p,part,'empty');assert.equal(await p.locator('nav a').filter({hasText:/^(Research|Gallery|FAQ)$/}).count(),0,part);
 if(part==='index')await capture(p,'empty-375',true)}return 'all four pages'});
})

