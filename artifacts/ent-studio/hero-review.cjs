module.exports=async({withPage,ready,size,check,capture,par,wait,z,assert,sharp,dir,out})=>withPage(async p=>{
 p.setDefaultTimeout(3500);
 const scan=async(w)=>{
 await size(p,w);
 return p.evaluate(async()=>{
 await document.fonts.ready;await new Promise(r=>requestAnimationFrame(r));
 const box=s=>document.querySelector(s).getBoundingClientRect(),issues=[];
 if(document.documentElement.scrollWidth>innerWidth+1)issues.push('overflow');
 const art=box('.glass-art'),chat=box('#chatbotFab');
 for(let x of document.querySelectorAll('#home h1,#home .expert-badge,#home .profile-facts p,#home .hero-tools>*,#home .hero-stat-box,#home .social')){
 if(!x.getClientRects().length)continue;
 let b=x.getBoundingClientRect();
 if((!x.matches('.social')&&x.scrollWidth>x.clientWidth+2)||b.left<0||b.right>innerWidth+1)issues.push(x.className+' spills '+(x.scrollWidth-x.clientWidth));
 if(x.matches('button,a,.social')&&(b.height<43.9||b.width<43.9))issues.push(x.className+' small');
 if(x.closest('.hero-tools')&&innerWidth<=480&&b.right>chat.left+1)issues.push('chat');
 if(x.matches('h1,.expert-badge,.profile-facts p')&&Math.min(b.right,art.right)-Math.max(b.left,art.left)>3&&Math.min(b.bottom,art.bottom)-Math.max(b.top,art.top)>3)issues.push('art/title '+x.className)
 }
 if(document.querySelectorAll('#home .social').length!==8)issues.push('social count');
 if(box('.hero-image').height<245||box('.hero-image').width<186)issues.push('portrait');
 return issues.length?[innerWidth,...issues]:null
 })};
 await check('Profile and actions',async()=>{
 await size(p,375);await ready(p,'index','book');await p.keyboard.press('Escape');
 let problems=[];for(let w of [320,350,375,390,425,426,480,481,640,760,761,768,900,1020,1021,1120,1121,1250,1251,1440,1900]){
 let v=await scan(w);if(v)problems.push(v)}
 await size(p,375);await capture(p,'hero-actions');
 await p.click('.hero-book');await p.waitForSelector('#bookingModal.is-open');await p.keyboard.press('Escape');
 await p.click('.visit-link');await wait(120);
 assert.equal(await p.locator('.visit-link').getAttribute('href'),'#services');
 assert(!problems.length,JSON.stringify(problems));return '21 widths and booking open with local fixture, Services click'
 });
 if(par)for(let state of ['long','empty'])await check(state,async()=>{
 await ready(p,'index',state);let problems=[];for(let w of [320,375,768,1021,1440]){
 let v=await scan(w);if(v)problems.push(v);
 if(w===375||w===1440)await capture(p,'hero-'+state+'-'+w)
 }assert(!problems.length,JSON.stringify(problems));return '5 widths'
 });
});
if(require.main===module)(async()=>{
 process.env.ENT_PANEL='1';process.env.HOME_FINAL='1';
 const {chromium,review}=require('./check.cjs'),{edition,modules}=require('./build.cjs'),heroes=require('./heroes.cjs'),proof=require('./driver.cjs'),sharp=require(modules+'sharp');
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu','--disable-background-networking','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
 const order=process.argv[2]==='compact'?[24,34,48,53,51,...Array.from({length:30},(_,i)=>24+i).filter(n=>![24,34,48,51,53].includes(n))]:Array.from({length:+(process.argv[3]||process.argv[2])-Number(process.argv[2])+1},(_,i)=>i+Number(process.argv[2]));
 try{for(let n of order){
 if(process.argv[4]&&!process.argv[4].split(',').includes(String(n)))continue;
 let tiles=[],dir=__dirname+'/'+n+'/';
 if(process.argv[5]==='after'){
 const fs=require('fs');
 const floor=fs.statSync(__dirname+'/24/hero.jpg').mtimeMs;
 for(let t=0;fs.statSync(dir+'hero.jpg').mtimeMs<floor;t++){
 if(t>=110)throw Error('Still awaiting the previous profile comparison for '+n);
 await new Promise(r=>setTimeout(r,2200))
 }
 await new Promise(r=>setTimeout(r,1500));
 }
 for(let par of [false,true]){
 const site=require('./variations.cjs')(n,par);await review(browser,edition(n),par,site);
 for(let [w,x,y,a,b] of [[1440,0,0,546,303],[768,548,0,305,303],[375,855,0,102,303]]){
 tiles.push({left:x,top:y+305*Number(par),input:await sharp(dir+(par?'param':'source')+'/portrait-'+w+'.jpg').resize(a,b,{fit:'contain',position:'top',background:'#eee'}).jpeg({quality:88}).toBuffer()})}
 }
 await sharp({create:{width:958,height:610,channels:3,background:'#ddd'}}).composite(tiles).jpeg({quality:90}).toFile(dir+'hero.jpg');
 await proof(n);
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
