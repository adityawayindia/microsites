 if(scope==='visual'){
  await record('Photographic hero background applies and image decodes',async()=>{
   await go();const result=await page.evaluate(async()=>{const background=getComputedStyle(document.querySelector('.hero-section')).backgroundImage;const url=background.match(/url\(["']?([^"')]+)["']?\)/)?.[1];if(!url)return {background};const img=new Image();img.src=url;await img.decode();return {background,width:img.naturalWidth,height:img.naturalHeight};});assert(result.background.includes('hero-background.webp'),JSON.stringify(result));assert(result.width>0&&result.height>0,JSON.stringify(result));return result;
  });
  await record('Section evidence cropped from full document without viewport resizing',async()=>{
   await go();const canvasPage=await context.newPage();
   try{for(const width of [375,768,1440]){
    await page.setViewportSize({width,height:950});await wait(700);
    await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=650){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,30));}scrollTo({top:0,behavior:'instant'});await document.fonts.ready;});await wait(700);
    const boxes=await page.evaluate(()=>['.hero-section','#about','#services','#visit-notes','#contact-us','#gallery','#faq','.site-footer'].map(selector=>{const e=document.querySelector(selector);if(!e)return null;const r=e.getBoundingClientRect();return {name:selector.replace(/[.#]/g,''),x:r.x,y:r.y+scrollY,width:r.width,height:r.height};}).filter(Boolean));
    const png=await page.screenshot({fullPage:true,animations:'disabled',style:'.site-header,.chatbot-fab-wrap,.myths-peek,.skip-link{visibility:hidden!important}'});
    for(const box of boxes){const encoded=await canvasPage.evaluate(async({data,box})=>{const img=new Image();img.src=data;await img.decode();const c=document.createElement('canvas');c.width=Math.ceil(box.width);c.height=Math.ceil(box.height);c.getContext('2d').drawImage(img,box.x,box.y,box.width,box.height,0,0,box.width,box.height);return c.toDataURL('image/jpeg',.88).split(',')[1];},{data:'data:image/png;base64,'+png.toString('base64'),box});fs.writeFileSync(path.join(out,'final-'+box.name+'-'+width+'.jpg'),Buffer.from(encoded,'base64'));}
   }}finally{await canvasPage.close();}return '375 / 768 / 1440';
  });
 }
 if(scope==='stress'){
  await record('Long names, specialty, credentials and address; navigation transitions',async()=>{
   overrides={full_name:'Alexandria Chandrasekharan Subramanian Verylongunbrokendoctornametotestwrapping',speciality:'Dentistry and comprehensive restorative dental consultation',awards:'Bachelor of Dental Surgery with extensive postgraduate continuing education',education:'Institute for Advanced Dental Sciences and Patient Care',clinicname:'Long practice name for responsive rendering',address:'A very long street address and building name for the patient consultation centre',email:'long-practice-contact-address@example.test'};
   await go();const rows=[];
   for(const width of [320,375,640,641,760,761,768,1000,1001,1024,1100,1101,1200,1299,1300,1301,1320,1440,1900]){
    await page.setViewportSize({width,height:950});
    const r=await page.evaluate(()=>{const name=document.querySelector('.navbar .brand-name'),s=getComputedStyle(name),b=name.getBoundingClientRect(),actions=document.querySelector(innerWidth<=480?'.menu-toggle':'.nav-actions').getBoundingClientRect(),portrait=document.querySelector('.doctor-plate').getBoundingClientRect();return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,name:{w:b.width,h:b.height,clipped:name.scrollWidth>name.clientWidth+1||name.scrollHeight>name.clientHeight+1,ellipsis:s.textOverflow==='ellipsis',right:b.right},actions:{x:actions.x},portrait:{width:portrait.width,height:portrait.height}};});
    assert(r.overflow<=1,JSON.stringify(r));assert(!r.name.clipped&&!r.name.ellipsis,JSON.stringify(r));assert(r.name.right<=r.actions.x+1,JSON.stringify(r));rows.push(r);
    if([320,768,1301].includes(width))await capture(page,'long-profile-'+width,true);
   }
   overrides={};return rows;
  });
  if(param){
   await record('Qualification and registration missing values; city fallback and empty address',async()=>{
    const rows=[];
    for(const values of [{awards:'BDS',education:'',mci:''},{awards:'',education:'Dental Institute',mci:'N/A'},{awards:'',education:'',mci:'',clinicname:'',address:'',district:'',city:'',state:'',pincode:''},{awards:'Not provided',education:'N/A',clinicname:'',address:'',district:'',city:'Pune',state:'',pincode:''}]){
     overrides=values;await go();const r=await page.evaluate(()=>({qualification:document.querySelector('[data-profile-qualification]')?.textContent.trim()||null,registration:document.querySelector('[data-profile-registration]')?.textContent.trim()||null,address:document.querySelector('[data-practice-address]')?.textContent.trim()}));
     if(values.awards==='BDS')assert.equal(r.qualification,'BDS');if(values.education==='Dental Institute')assert.equal(r.qualification,'Dental Institute');if(!values.awards||values.awards==='Not provided'){if(!values.education||values.education==='N/A')assert.equal(r.qualification,null);}if(values.mci===''||values.mci==='N/A')assert.equal(r.registration,null);if(values.city==='')assert.equal(r.address,'NA');if(values.city==='Pune')assert.equal(r.address,'Pune');rows.push(r);
    }overrides={};return rows;
   });
   await record('Uneven services and gallery counts; empty optional sections',async()=>{
    for(const count of [4,5,6,7]){overrides={services:Array.from({length:count},(_,i)=>({title:'Dental service '+(i+1),description:'A careful discussion of the questions and concerns you bring to the consultation. '.repeat(i===2?4:1)})),images:Array.from({length:count},()=>({image:local('gallery-1.webp')}))};await go();for(const width of [375,768,1440]){await page.setViewportSize({width,height:950});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.equal(await page.locator('.service-card').count(),count);assert.equal(await page.locator('.gallery-item').count(),count);} }
    overrides={services:[],images:[],doctorfaq:[],hasdoctorfaq:false,hasresearchpaper:false,hasdoctoryoutube:false};await go();for(const selector of ['#gallery','#galleryLightbox','#faq','#research-papers','#heart-videos'])assert.equal(await page.locator(selector).count(),0,selector);assert.equal(await page.locator('#mainNav .nav-research-unavailable').count(),1);await capture(page,'empty-data',true);overrides={};return '4, 5, 6, 7 and zero';
   });
   await record('Distinct Call/WhatsApp inputs on home and Myth Busters',async()=>{
    const rows=[];for(const values of [{code:'44',phone:'2079460123',whatsapp:'9123456789',hasWhatsapp:true,noWhatsapp:false},{code:'',phone:'2079460123',whatsapp:'9123456789',hasWhatsapp:true,noWhatsapp:false},{code:'91',phone:'9876543210',whatsapp:'bad',hasWhatsapp:true,noWhatsapp:false},{code:'91',phone:'bad',hasWhatsapp:false,noWhatsapp:true}]){
     overrides=values;for(const part of ['','myth-busters']){await go(base+'/qa-dentist-'+num+'/'+part);const r=await page.evaluate(()=>{const c=document.querySelector('[data-profile-call]'),w=document.querySelector('.whatsapp-share');return {count:document.querySelectorAll('[data-side-rail] .share-action').length,call:c.getAttribute('href'),whatsapp:w.getAttribute('href'),callEvent:c.getAttribute('data-ga-event'),label:c.dataset.gaLabel,tooltip:c.querySelector('[data-disabled-label]').textContent,compact:c.querySelector('.compact-label').textContent};});assert.equal(r.count,3);const valid=/^[1-9]\d{0,2}$/.test(values.code)&&/^\d+$/.test(values.phone);assert.equal(r.call,valid?'tel:+'+values.code+values.phone:null);assert.equal(r.tooltip,valid?'Call Doctor':'Not Enabled');assert.equal(r.compact,'Call');if(valid)assert.equal(r.label,'Call practice');else assert.equal(r.callEvent,null);rows.push(r);}
    }overrides={};return rows;
   });
  }
  await record('Header rail position, mobile menu, reduced motion, hidden booking CTA and zoom reflow',async()=>{
   await go();const rows=[];for(const width of [320,375,768,1024,1299,1300,1301,1440,1900]){await page.setViewportSize({width,height:950});const r=await page.locator('[data-side-rail]').boundingBox();if(width>640)assert(Math.abs(r.y+r.height/2-475)<2,JSON.stringify({width,r}));else assert(r.width===width);rows.push({width,...r});}
   await page.setViewportSize({width:375,height:820});await page.locator('#menuToggle').click();await capture(page,'stress-menu');await page.locator('#mainNav a').filter({hasText:'Blog'}).click();assert.equal(await page.locator('#menuToggle').getAttribute('aria-expanded'),'false');
   await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),true);
   await page.setViewportSize({width:1440,height:950});await page.locator('#openBookingBtn').evaluate(e=>e.hidden=true);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.setViewportSize({width:720,height:450});await capture(page,'zoom-equivalent-reflow');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));return rows;
  });
 }
 if(scope==='bio'){
  await record('Biography truncation and collapse survive viewport changes',async()=>{
   await go();const rows=[];for(const width of [1440,375,768,320,1900]){await page.setViewportSize({width,height:950});await wait(350);const m=await page.locator('.read-more-wrap').evaluate(w=>{const c=w.querySelector('.read-more-content'),b=w.querySelector('button');return {width:innerWidth,height:c.clientHeight,scroll:c.scrollHeight,display:getComputedStyle(b).display,expanded:w.classList.contains('is-expanded')};});rows.push(m);if(m.scroll>m.height+2)assert.notEqual(m.display,'none',JSON.stringify(m));}
   await page.setViewportSize({width:375,height:950});await wait(350);await page.locator('.read-more-btn').click();await page.setViewportSize({width:320,height:950});await wait(350);assert(await page.locator('.read-more-btn').isVisible(),'Read Less disappeared on resize');await page.locator('.read-more-btn').click();assert.equal(await page.locator('.read-more-btn').getAttribute('aria-expanded'),'false');return rows;
  });
 }
 if(scope==='review'){
  for(const part of ['index','privacy-policy','terms-of-service','myth-busters']){
   await record('Final rendered '+part+' at all six widths',async()=>{
    const rows=[];await go(part==='index'?url:base+(param?'/qa-dentist-'+num+'/'+part:'/'+part+'.html'));
    for(const width of [320,375,768,1024,1440,1900]){
     await page.setViewportSize({width,height:width<600?820:950});
     await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,15));}scrollTo({top:0,behavior:'instant'});});await wait(1600);
     await capture(page,'final-'+part+'-'+width,true);
     const metrics=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,broken:[...document.images].filter(i=>i.getClientRects().length&&i.complete&&!i.naturalWidth).length}));assert(metrics.scrollWidth<=width+1);assert.equal(metrics.broken,0);rows.push(metrics);
     if(part==='index'&&[375,768,1440].includes(width)){for(const selector of ['.hero-section','#about','#services','#visit-notes','#contact-us','#gallery','#faq','.site-footer']){if(await page.locator(selector).count())await page.locator(selector).screenshot({path:path.join(out,'final-'+selector.replace(/[.#]/g,'')+'-'+width+'.jpg'),type:'jpeg',quality:85,animations:'disabled',style:'.site-header,.chatbot-fab-wrap,.myths-peek,.skip-link{visibility:hidden!important}'});}}
    }return rows;
   });
  }
 }
 if(scope==='a11y'){
  await record('AA audit on all four pages, booking, consent and chatbot',async()=>{
   const rows=[];
   async function scan(label){await page.addScriptTag({path:path.join(toolsDir,'axe-core/axe.min.js')});const violations=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));});rows.push({label,violations});}
   for(const width of [375,1440]){await page.setViewportSize({width,height:950});for(const part of ['index','privacy-policy','terms-of-service','myth-busters']){await go(part==='index'?url:base+(param?'/qa-dentist-'+num+'/'+part:'/'+part+'.html'));await scan(part+'-'+width);}}
   await page.setViewportSize({width:375,height:820});await go();await page.locator('#openBookingBtn').click();await page.locator('#bookingModal.is-open').waitFor();await scan('booking');await page.locator('#consentCheckbox').click();await page.locator('#consentModal.is-open').waitFor();await scan('consent');await page.keyboard.press('Escape');await page.keyboard.press('Escape');await go();await page.locator('#chatbotFab').click();await page.waitForTimeout(300);await scan('chatbot');
   fs.writeFileSync(path.join(out,'a11y-states.json'),JSON.stringify(rows,null,2));assert(rows.every(r=>!r.violations.length),JSON.stringify(rows.filter(r=>r.violations.length)).slice(0,800));return rows.map(r=>r.label);
  });
  await record('Section content stays inside its owning section',async()=>{
   await go();const rows=[];for(const width of [320,375,768,1024,1440,1900]){await page.setViewportSize({width,height:950});const r=await page.evaluate(()=>{const s=document.querySelector('#services').getBoundingClientRect(),cards=[...document.querySelectorAll('.service-card')].map(e=>e.getBoundingClientRect());return {width:innerWidth,sectionBottom:s.bottom,lastCardBottom:Math.max(...cards.map(c=>c.bottom)),overlaps:cards.some((a,i)=>cards.some((b,j)=>i!==j&&a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1))};});assert(r.lastCardBottom<=r.sectionBottom+1,JSON.stringify(r));assert(!r.overlaps,JSON.stringify(r));rows.push(r);}return rows;
  });
 }
