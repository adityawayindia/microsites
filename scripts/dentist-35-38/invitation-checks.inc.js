if(scope==='invitation'){
 await go();const card=page.locator('.myths-peek');
 async function show(){await wait(200);await page.locator('#contact-us').evaluate(e=>e.scrollIntoView({behavior:'instant',block:'start'}));await card.waitFor({state:'visible'});await wait(650);}
 await record('Compact card, 9px bottom buffer and attachment at rest, hover and focus',async()=>{
  const rows=[];
  for(const width of [320,375,768,1440]){
   await page.setViewportSize({width,height:950});await show();await page.mouse.move(width-1,200);await wait(230);
   for(const state of ['rest','hover','focus']){
    if(state==='hover')await card.hover();if(state==='focus')await card.locator('a').focus();await wait(250);
    const r=await card.evaluate(e=>{const c=e.getBoundingClientRect(),a=e.querySelector('a').getBoundingClientRect(),b=e.querySelector('button').getBoundingClientRect();return {viewport:innerHeight,width:c.width,height:c.height,bottom:c.bottom,linkBottom:a.bottom,linkHeight:a.height,closeWidth:b.width,closeHeight:b.height,closeBottom:b.bottom,overflow:document.documentElement.scrollWidth-innerWidth,bottomPadding:getComputedStyle(e).paddingBottom};});
    assert(r.bottom>=949&&r.bottom<=959,JSON.stringify(r));assert(r.linkBottom<=941&&r.closeBottom<=941,JSON.stringify(r));assert(r.height<=140&&r.width<=281,JSON.stringify(r));assert(r.linkHeight>=44&&r.closeWidth>=44&&r.closeHeight>=44);assert(r.overflow<=1);
    if(state!=='rest')assert(Math.abs(r.bottom-950)<1,JSON.stringify(r));rows.push({width,state,...r});
   }
   if([375,1440].includes(width))await page.screenshot({path:path.join(out,'invitation-'+width+'.jpg'),type:'jpeg',quality:90,clip:{x:0,y:730,width,height:220}});
   await page.locator('.myths-peek-link').evaluate(e=>e.blur());
  }return rows;
 });
 await record('Dismiss target, overlay visibility and destination',async()=>{
  await page.setViewportSize({width:375,height:950});await page.locator('#chatbotFab').click();await wait(350);assert(!await card.isVisible());await page.locator('#chatbotCloseBtn').click();await wait(350);
  await card.locator('button').click();assert(!await card.isVisible());await page.setViewportSize({width:768,height:950});assert(!await card.isVisible());
  await go();await show();await card.locator('a').click();await page.waitForURL(/myth-busters/);assert.equal(await page.locator('digidr-dentist-myths .rail button').count(),4);return 'Chat hides invitation; dismiss survives resize; invitation opens the same doctor’s four myths';
 });
 await record('Reduced motion and AA invitation check',async()=>{
  await page.emulateMedia({reducedMotion:'reduce'});await go();await show();assert.equal(await card.evaluate(e=>e.getAnimations({subtree:true}).length),0);
  await page.addScriptTag({path:path.join(toolsDir,'axe-core/axe.min.js')});const violations=await page.evaluate(async()=>{const r=await axe.run({include:['.myths-peek']},{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}));});assert(!violations.length,JSON.stringify(violations));return {violations};
 });
}
