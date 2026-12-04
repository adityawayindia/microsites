if(scope==='media'){
 await go();
 await record('Research and video layout at six viewport widths',async()=>{
  const rows=[];
  for(const width of [320,375,768,1024,1440,1900]){
   await page.setViewportSize({width,height:950});await wait(150);
   const row=await page.evaluate(()=>{
    const research=document.querySelector('#research-papers'),videos=document.querySelector('#heart-videos');
    return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,papers:research.querySelectorAll('.research-item').length,videos:videos.querySelectorAll('.video-widget').length,visible:!videos.hidden,sections:[...document.querySelectorAll('main section[id]')].map(s=>s.id),thumbnails:[...videos.querySelectorAll('.video-thumbnail')].map(i=>({loaded:i.complete&&i.naturalWidth>0,src:i.src})),overflow:[...document.querySelectorAll('.research-card,.video-widget')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className)};
   });
   assert(row.documentWidth<=width+1,JSON.stringify(row));assert.equal(row.papers,2);assert.equal(row.videos,3);assert(row.visible);assert(row.thumbnails.every(i=>i.loaded),'Thumbnails failed');assert(!row.overflow.length,JSON.stringify(row));
   const order=['contact-us','research-papers','heart-videos','gallery'].map(id=>row.sections.indexOf(id));assert(order.every((n,i)=>n>=0&&(!i||n>order[i-1])),JSON.stringify(row.sections));
   if([375,1440].includes(width))for(const selector of ['#research-papers','#heart-videos'])await page.locator(selector).screenshot({path:path.join(out,selector.slice(1)+'-'+width+'.jpg'),type:'jpeg',quality:85,animations:'disabled'});
   rows.push(row);
  }
  return rows;
 });
 await record('Research links on home, Myth Busters and legal footers',async()=>{
  for(const part of ['index','myth-busters','privacy-policy','terms-of-service']){
   await go(base+'/'+part+'.html');const destination=(part==='index'?'':'index.html')+'#research-papers';
   assert.equal(await page.locator('footer a[data-ga-label="Research"]').getAttribute('href'),destination);
   if(['index','myth-busters'].includes(part))assert.equal(await page.locator('#mainNav a[data-ga-label="Research"]').getAttribute('href'),destination);
  }
  return 'All four pages link to the owning home section';
 });
 await go();
 await record('Media WCAG AA at desktop and phone widths',async()=>{
  const rows=[];for(const width of [375,1440]){
   await page.setViewportSize({width,height:950});await page.addScriptTag({path:path.join(toolsDir,'axe-core/axe.min.js')});
   const violations=await page.evaluate(async()=>{const r=await axe.run({include:['#research-papers','#heart-videos']},{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));});
   assert(!violations.length,JSON.stringify(violations));rows.push({width,violations});
  }return rows;
 });
 await record('Lazy player mount, keyboard activation and single active video',async()=>{
  // Isolate the component behavior from third-party playback policies.
  await context.route('https://www.youtube-nocookie.com/embed/**',route=>route.fulfill({contentType:'text/html',body:'<p>Player fixture</p>'}));
  assert.equal(await page.locator('.video-screen iframe').count(),0);
  const first=page.locator('.video-poster').first();await first.focus();await page.keyboard.press('Enter');
  assert.equal(await page.locator('.video-screen iframe').count(),1);
  assert((await page.locator('.video-screen iframe').getAttribute('src')).includes('xm9c5HAUBpY'));
  await page.locator('.video-poster').nth(0).click();assert.equal(await page.locator('.video-screen iframe').count(),1);
  assert((await page.locator('.video-screen iframe').getAttribute('src')).includes('HhdoPXNKNm4'));
  return 'Only the selected player mounts; previous poster is restored. Playback itself depends on YouTube.';
 });
 await record('Local file preview retains visible sections and YouTube watch links',async()=>{
  await go('file:///'+path.join(source,'index.html').replaceAll('\\','/'));
  assert(await page.locator('#heart-videos').isVisible());assert(await page.locator('#research-papers').isVisible());
  assert.equal(await page.locator('.video-poster').count(),3);assert.equal(await page.locator('.video-screen iframe').count(),0);
  return await page.locator('.video-poster').evaluateAll(a=>a.map(e=>({href:e.href,target:e.target})));
 });
}
