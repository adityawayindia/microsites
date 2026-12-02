const path=require('node:path'),assert=require('node:assert/strict');
const {root,deps}=require('./preview.cjs'),{setup,sleep}=require('./qa.cjs');
(async()=>{
 const browser=await require(path.join(deps,'puppeteer-core')).launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 try {
  for(const [n,selectors] of [[31,['.examination-section']],[32,['.services-section','.restoration-section']],[33,['.services-section','.comfort-section']],[34,['.diagnostic-section']]]) {
   const {page,errors}=await setup(browser,n);
   await page.evaluate(async()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{});}))); await sleep(400);
   for(const selector of selectors)await (await page.$(selector)).screenshot({path:path.join(root,`screenshots/dentist-31-34/${n}/${selector.slice(1)}-v3.png`)});
   if(n===32){
    await page.$eval('.services-section',e=>e.scrollIntoView());
    const positions=await page.evaluate(()=>{const a=document.querySelector('.services-controls').getBoundingClientRect(),b=document.querySelector('.services-grid').getBoundingClientRect();return{controlsBottom:a.bottom,cardsTop:b.top};});
    assert.ok(positions.controlsBottom<=positions.cardsTop,'Carousel controls must stay above cards');
    assert.ok(await page.$eval('.services-grid',e=>Math.abs(e.firstElementChild.getBoundingClientRect().left-e.getBoundingClientRect().left)<2),'First service must be fully reachable at the beginning');
    await page.click('.service-next');await sleep(900);
    assert.ok(await page.$eval('.services-grid',e=>e.scrollLeft>100),'Next control advances service collection');
    await page.$eval('.services-grid',e=>e.scrollTo({left:e.scrollWidth,behavior:'instant'}));await sleep(100);
    assert.ok(await page.$eval('.services-grid',e=>e.lastElementChild.getBoundingClientRect().right<=e.getBoundingClientRect().right+2),'Last service must be fully reachable at the end');
   }
   assert.deepEqual(errors,[]);await page.close();console.log(n,'section visual capture complete');
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
