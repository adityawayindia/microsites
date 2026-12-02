const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {root,deps}=require('./preview.cjs'),{setup,sleep}=require('./qa.cjs');
const results=[];
async function inspect(page){return page.evaluate(()=>{
 const intro=document.querySelector('.about-intro').getBoundingClientRect(),story=document.querySelector('.about-content .read-more-wrap').getBoundingClientRect(),panel=document.querySelector('.about-content').getBoundingClientRect(),portrait=document.querySelector('.hero-33 .portrait-window').getBoundingClientRect();
 return {separated:intro.right<=story.left||story.right<=intro.left||intro.bottom<=story.top||story.bottom<=intro.top,contained:intro.left>=panel.left&&story.left>=panel.left&&intro.right<=panel.right+1&&story.right<=panel.right+1&&intro.bottom<=panel.bottom+1&&story.bottom<=panel.bottom+1,noOverflow:document.documentElement.scrollWidth<=innerWidth,portrait:{width:portrait.width,height:portrait.height,left:portrait.left,right:portrait.right},bioHeight:document.querySelector('.read-more-content').getBoundingClientRect().height};
});}
(async()=>{
 const browser=await require(path.join(deps,'puppeteer-core')).launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 try{for(const variant of ['base','param']){
  const {page,errors}=await setup(browser,33,variant),r={variant,widths:[],errors};results.push(r);
  for(const width of [320,375,640,768,1024,1100,1200,1440,1900]){
   await page.setViewport({width,height:1100});await sleep(300);
   const collapsed=await inspect(page);assert.ok(collapsed.separated&&collapsed.contained&&collapsed.noOverflow,'About content must not overlap or overflow at '+variant+' '+width);
   assert.ok(collapsed.portrait.left>=0&&collapsed.portrait.right<=width,'Portrait stays inside viewport');
   await page.click('.read-more-btn');await sleep(150);
   assert.equal(await page.$eval('.read-more-btn',e=>e.getAttribute('aria-expanded')),'true');
   const expanded=await inspect(page);assert.ok(expanded.separated&&expanded.contained&&expanded.noOverflow,'Expanded About stays separate and contained');assert.ok(expanded.bioHeight>collapsed.bioHeight,'Read More reveals additional biography');
   await page.setViewport({width,height:1101});await sleep(300);
   assert.ok(await page.$eval('.read-more-btn',e=>e.getClientRects().length>0),'Read Less stays visible after resizing while expanded');
   await page.click('.read-more-btn');await sleep(150);
   assert.equal(await page.$eval('.read-more-btn',e=>e.getAttribute('aria-expanded')),'false');
   r.widths.push({width,collapsed,expanded});
   if([375,768,1440].includes(width)){
    await page.$eval('#about',e=>scrollTo({top:e.offsetTop-140,behavior:'instant'}));await sleep(150);
    await (await page.$('#about')).screenshot({path:path.join(root,`screenshots/dentist-31-34/33/${variant}/about-fixed-${width}.png`)});
   }
  }
  assert.deepEqual(errors,[]);await page.close();console.log('33',variant,'About layout and portrait PASS');
 }}catch(e){results.push({error:e.stack});console.error(e);process.exitCode=1;}finally{fs.writeFileSync(path.join(root,'screenshots/dentist-31-34/33/about-fix-checks.json'),JSON.stringify(results,null,2));await browser.close();}
})();
