if(scope==='mobile-header'){
 for(const part of ['index','myth-busters']){
  await go(part==='index'?url:base+(param?'/qa-dentist-'+num+'/myth-busters':'/myth-busters.html'));
  await record(part+': inline booking and full name at phone, tablet and desktop widths',async()=>{
   const rows=[];
   for(const width of [320,375,480,640,768,1024,1440]){
    await page.setViewportSize({width,height:950});await wait(150);
    const r=await page.evaluate(()=>{
     const box=s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,w:r.width,h:r.height,visible:!!e.getClientRects().length,text:e.innerText,clipped:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1};};
     return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,brand:box('.navbar .brand'),name:box('.navbar .brand-name'),book:box('#openBookingBtn'),menu:box('#menuToggle')};
    });
    assert(r.overflow<=1&&!r.name.clipped,JSON.stringify(r));assert(r.book.visible,JSON.stringify(r));assert(r.brand.right<=r.book.x+1,JSON.stringify(r));
    if(width<=640){assert.equal(r.book.text,'Appointment');assert(r.menu.visible);assert(r.book.right<=r.menu.x+1);assert(Math.abs((r.book.y+r.book.h/2)-(r.menu.y+r.menu.h/2))<2);assert(r.book.y<r.brand.bottom&&r.book.bottom>r.brand.y);assert(r.book.w>=44&&r.book.h>=44&&r.menu.w>=44&&r.menu.h>=44);}
    else assert.equal(r.book.text,'Book Appointment');
    if([375,1440].includes(width))await page.locator('.site-header').screenshot({path:path.join(out,part+'-header-'+width+'.jpg'),type:'jpeg',quality:90});
    rows.push(r);
   }return rows;
  });
  await record(part+': mobile booking and menu controls',async()=>{
   await page.setViewportSize({width:375,height:820});await page.locator('#openBookingBtn').click();await page.locator('#bookingModal.is-open').waitFor();await page.keyboard.press('Escape');await page.locator('#bookingModal.is-open').waitFor({state:'hidden'});
   await page.locator('#menuToggle').click();assert.equal(await page.locator('#menuToggle').getAttribute('aria-expanded'),'true');assert(await page.locator('#mainNav').isVisible());await page.locator('#menuToggle').click();return 'Appointment opens the existing dialog; hamburger opens and closes navigation';
  });
  await record(part+': long names and unavailable booking',async()=>{
   await page.locator('.navbar .brand-name').evaluate(e=>e.textContent='Dr. Alexandria Chandrasekharan Verylongunbrokendoctornametotestwrapping');
   for(const hidden of [false,true])for(const width of [320,375,640,768,1440]){
    await page.locator('#openBookingBtn').evaluate((e,value)=>e.hidden=value,hidden);await page.setViewportSize({width,height:950});await wait(120);
    const r=await page.evaluate(()=>{const n=document.querySelector('.navbar .brand-name'),b=document.querySelector('.navbar .brand').getBoundingClientRect(),a=document.querySelector('.nav-actions').getBoundingClientRect();return {overflow:document.documentElement.scrollWidth-innerWidth,clipped:n.scrollWidth>n.clientWidth+1||n.scrollHeight>n.clientHeight+1,overlap:b.right>a.x+1};});
    assert(r.overflow<=1&&!r.clipped&&!r.overlap,JSON.stringify({width,hidden,...r}));
   }return 'Full long name wraps without overlapping actions; hidden booking leaves no reserved row';
  });
 }
}
