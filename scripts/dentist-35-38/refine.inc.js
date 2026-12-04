 if(scope==='header-preview'){
  await record('Sidebar-width navigation preview',async()=>{await page.setViewportSize({width:1280,height:950});await go();await page.waitForSelector('.navbar.nav-fit-wide');await capture(page,'sidebar-width-1280');return '1280 CSS pixels; full navigation visible';});
 }
 if(['refine','depth'].includes(scope)){
  await record('Balanced hero, sans-serif typography, dimensional artwork and replay',async()=>{
   await go();await page.setViewportSize({width:1440,height:950});
   const r=await page.evaluate(()=>{const container=document.querySelector('.profile-composition').getBoundingClientRect(),identity=document.querySelector('.identity-masthead').getBoundingClientRect(),portrait=document.querySelector('.portrait-composition').getBoundingClientRect();return {font:getComputedStyle(document.querySelector('.hero-section h1')).fontFamily,containerLeft:container.left,containerCenter:container.left+container.width/2,identityLeft:identity.left,portraitLeft:portrait.left,scenes:document.querySelectorAll('.visit-scene svg').length,gradients:document.querySelectorAll('.visit-scene linearGradient,.visit-scene radialGradient').length};});
   assert(!/(?<!sans-)\bserif\b|Georgia/i.test(r.font),JSON.stringify(r));assert.equal(r.scenes,3);assert(r.gradients>=24);if(num==='35'){assert(Math.abs(r.identityLeft-r.containerLeft)<2,JSON.stringify(r));assert(r.portraitLeft>r.containerCenter,JSON.stringify(r));}
   await page.locator('.visit-replay').scrollIntoViewIfNeeded();await wait(1600);await page.locator('.visit-replay').click();assert(await page.evaluate(()=>document.querySelector('#visit-notes').getAnimations({subtree:true}).some(a=>a.playState==='running')));await wait(1550);await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.querySelector('.visit-replay').disabled);assert(await page.locator('.visit-replay').isDisabled());assert.equal(await page.evaluate(()=>document.querySelector('#visit-notes').getAnimations({subtree:true}).length),0);await page.emulateMedia({reducedMotion:'no-preference'});
   const card=page.locator('.service-card').first();await card.scrollIntoViewIfNeeded();const box=await card.boundingBox();await page.mouse.move(box.x+box.width*.75,box.y+box.height*.35);await wait(300);assert.notEqual(await card.evaluate(e=>getComputedStyle(e).transform),'none');await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await card.evaluate(e=>getComputedStyle(e).transform),'none');await page.mouse.move(0,0);await page.emulateMedia({reducedMotion:'no-preference'});return r;
  });
 }
 if(scope==='refine'){
  await record('Visit explorer: selection, keyboard, finite animation and reduced motion',async()=>{
   await go();await page.setViewportSize({width:1440,height:950});
   await page.locator('.visit-controls').scrollIntoViewIfNeeded();
   assert.equal(await page.locator('.visit-step').count(),3);
   assert(Math.abs(await page.locator('.visit-step').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize))-15.39)<.02);
   const originalNotes=await page.locator('.examination-notes').textContent();
   const heights=[];
   for(let i=0;i<3;i++){
    await page.locator('.visit-step').nth(i).click();
    assert.equal(await page.locator('.visit-step[aria-pressed=true]').count(),1);
    assert.equal(await page.locator('.visit-step').nth(i).getAttribute('aria-pressed'),'true');
    assert(await page.locator('.examination-note').nth(i).evaluate(e=>e.classList.contains('is-visit-active')));
    assert.equal(await page.locator('.examination-notes').textContent(),originalNotes);
    await wait(1550);
    heights.push(await page.locator('.examination-photo').evaluate(e=>e.getBoundingClientRect().height));
    assert.equal(await page.evaluate(()=>document.querySelector('#visit-notes').getAnimations({subtree:true}).filter(a=>a.playState==='running').length),0);
    await capture(page,'visit-step-'+(i+1));
   }
   assert(Math.max(...heights)-Math.min(...heights)<2,'Scene height changed: '+heights);
   await page.locator('.visit-step').nth(0).focus();await page.keyboard.press('ArrowRight');
   assert.equal(await page.locator('.visit-step').nth(1).getAttribute('aria-pressed'),'true');
   await page.keyboard.press('End');assert.equal(await page.locator('.visit-step').nth(2).getAttribute('aria-pressed'),'true');
   await page.emulateMedia({reducedMotion:'reduce'});await page.locator('.visit-step').nth(0).click();
   assert.equal(await page.evaluate(()=>document.querySelector('#visit-notes').getAnimations({subtree:true}).length),0);
   await page.emulateMedia({reducedMotion:'no-preference'});
   return 'All three steps; original advice retained; ArrowRight/End; animation completed; reduced motion disables animation';
  });
  await record('Long header names, hidden booking CTA and no-JavaScript fallback',async()=>{
   await go();await page.locator('.navbar .brand-name').evaluate(e=>e.textContent='Dr. Alexandria Chandrasekharan Verylongunbrokendoctornametotestwrapping');
   for(const hidden of [false,true]){await page.locator('#openBookingBtn').evaluate((e,value)=>e.hidden=value,hidden);for(const width of [320,375,1400,1401,1440,1900]){await page.setViewportSize({width,height:950});await wait(100);const r=await page.evaluate(()=>{const n=document.querySelector('.navbar .brand-name'),nav=document.querySelector('#mainNav'),nr=n.getBoundingClientRect(),r=nav.getBoundingClientRect();return {overflow:document.documentElement.scrollWidth-innerWidth,clipped:n.scrollWidth>n.clientWidth+1||n.scrollHeight>n.clientHeight+1,overlap:getComputedStyle(nav).display!=='none'&&nr.right>r.x+1};});assert(!r.clipped&&!r.overlap&&r.overflow<=1,JSON.stringify({width,hidden,...r}));}}
   const fallbackContext=await browser.newContext({javaScriptEnabled:false,viewport:{width:375,height:950}});
   try{const fallback=await fallbackContext.newPage();await fallback.goto(url,{waitUntil:'load'});await fallback.locator('#visit-notes').scrollIntoViewIfNeeded();assert.equal(await fallback.locator('.examination-note').count(),3);assert(await fallback.locator('.examination-photo img').isVisible(),JSON.stringify(await fallback.locator('.examination-photo img').evaluate(e=>({src:e.src,hidden:e.hidden,display:getComputedStyle(e).display,width:e.clientWidth,height:e.clientHeight}))));assert.equal(await fallback.locator('.visit-controls').count(),0);}finally{await fallbackContext.close();}return 'Long names and CTA hidden at six widths; original content and illustration visible without JavaScript';
  });
  await record('Header spacing, responsive menu, infographic fit and faceted portrait',async()=>{
   await go();const rows=[];
   for(const width of [320,375,640,768,1024,1100,1150,1200,1280,1300,1399,1400,1401,1440,1900]){
    await page.setViewportSize({width,height:950});await wait(120);
    const r=await page.evaluate(()=>{const nav=document.querySelector('#mainNav'),header=document.querySelector('.navbar'),name=header.querySelector('.brand-name'),menu=header.querySelector('.menu-toggle');const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height};};const buttons=[...document.querySelectorAll('.visit-step')].map(rect);return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,navVisible:getComputedStyle(nav).display!=='none',gap:parseFloat(getComputedStyle(nav).gap),nav:rect(nav),name:rect(name),menuVisible:getComputedStyle(menu).display!=='none',buttons,shape:getComputedStyle(document.querySelector('.doctor-plate')).clipPath};});
    assert(r.overflow<=1,JSON.stringify(r));assert(r.buttons.every(b=>b.width>=44&&b.height>=44&&b.x>=0&&b.right<=width),JSON.stringify(r));
    if([1280,1300].includes(width))assert(r.navVisible,'Full navigation should fit with the sidebar open: '+JSON.stringify(r));
    if(r.navVisible){assert(r.gap>=8,JSON.stringify(r));assert(r.name.right<=r.nav.x+1,JSON.stringify(r));}else assert(r.menuVisible);
    if(num==='37')assert(r.shape.startsWith('polygon'),JSON.stringify(r));
    rows.push(r);
    if([375,768,1440].includes(width)){await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await capture(page,'refined-home-'+width);await page.locator('#visit-notes').scrollIntoViewIfNeeded();await capture(page,'refined-visit-'+width);}
   }
   await page.setViewportSize({width:375,height:950});await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await page.locator('#menuToggle').click();assert(await page.locator('#mainNav').isVisible());await page.locator('#mainNav a[href="#services"]').click();assert(!(await page.locator('#mainNav').isVisible()));
   return rows;
  });
  await record('Full Myth Busters wordmark stays in its column at every breakpoint',async()=>{
   await go(base+(param?'/qa-dentist-'+num+'/myth-busters':'/myth-busters.html'));await page.waitForFunction(()=>document.querySelector('digidr-dentist-myths')?.shadowRoot?.querySelector('.busters'));await page.evaluate(()=>document.fonts.ready);
   const rows=[];
   for(const width of [320,375,640,768,850,851,1024,1150,1280,1300,1400,1401,1440,1900]){
    await page.setViewportSize({width,height:950});await wait(160);
    const r=await page.evaluate(()=>{const root=document.querySelector('digidr-dentist-myths').shadowRoot;const rect=s=>{const r=root.querySelector(s).getBoundingClientRect();return {x:r.x,right:r.right,y:r.y,bottom:r.bottom,width:r.width};};return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,intro:rect('.intro'),identity:rect('.identity'),word:rect('.busters'),last:rect('.busters>span:last-child'),deck:rect('.deck'),wordSize:getComputedStyle(root.querySelector('.wordmark')).fontSize};});
    assert(r.overflow<=1,JSON.stringify(r));assert(r.last.right<=r.intro.right-4,JSON.stringify(r));assert(r.last.right<=width-4,JSON.stringify(r));if(r.deck.x>r.intro.x+10)assert(r.last.right<r.deck.x-4,JSON.stringify(r));rows.push(r);
    if([320,375,768,1024,1440,1900].includes(width))await capture(page,'refined-myths-'+width);
   }
   for(const width of [320,375,1440]){await page.setViewportSize({width,height:950});await wait(1200);await page.locator('digidr-dentist-myths').locator('.wordmark').click();for(let frame=0;frame<12;frame++){await wait(100);const r=await page.evaluate(()=>{const root=document.querySelector('digidr-dentist-myths').shadowRoot;return {edge:root.querySelector('.intro').getBoundingClientRect().right,letter:root.querySelector('.busters>span:last-child').getBoundingClientRect().right};});assert(r.letter<=r.edge,JSON.stringify({width,frame,...r}));}}
   return rows;
  });
  await record('Axe checks for home, infographic selections and Myth Busters',async()=>{
   const scans=[];
   async function scan(label){await page.addScriptTag({path:path.join(toolsDir,'axe-core/axe.min.js')});const violations=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});return r.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}));});scans.push({label,violations});}
   for(const width of [375,1440]){await page.setViewportSize({width,height:950});await go();await scan('home-'+width);for(const i of [1,2]){await page.locator('.visit-step').nth(i).click();await wait(1550);await scan('visit-'+i+'-'+width);}await go(base+(param?'/qa-dentist-'+num+'/myth-busters':'/myth-busters.html'));await wait(600);await scan('myths-'+width);}
   fs.writeFileSync(path.join(out,'refine-a11y.json'),JSON.stringify(scans,null,2));assert(scans.every(s=>!s.violations.length),JSON.stringify(scans.filter(s=>s.violations.length)));return scans;
  });
 }
