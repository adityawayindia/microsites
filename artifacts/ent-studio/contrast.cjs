const fs=require('fs');
function lum([r,g,b]){return [r,g,b].reduce((v,x,i)=>{x/=255;return v+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},.05)}
module.exports=async({withPage,ready,size,check,capture,par,wait,z,assert,sharp,dir,out,url,modules,ctx,bookings,results,errors,submits})=>{
 const events=[],samples=[],payload=[];
 await ctx.exposeBinding('reportAction',(_,record)=>events.push(record));
 await ctx.addInitScript(()=>{
 window.addEventListener('DOMContentLoaded',()=>{
 for(let name of ['gtag','clarity']){
 const fn=window[name];window[name]=function(...a){
 if(a[0]==='event')window.reportAction([name,location.pathname,a[1],a[2]||null]);
 return fn?.(...a)
 }}
 document.addEventListener('click',e=>{if(location.search.includes("contrast")&&e.composedPath().some(x=>x instanceof HTMLAnchorElement))e.preventDefault()},true);
 });
 });
 async function survey(page){
 await ready(page,'index','book');await page.keyboard.press('Escape');
 if(process.env.RAIL){
 await page.waitForSelector('.qr-intro',{timeout:4500});
 const rail=[];
 for(const [w,h] of [[1440,930],[1024,900],[768,930],[375,812],[320,568],[1900,950]]){
 await size(page,w,h);await wait(75);
 rail.push(await page.evaluate(()=>{
 const b=document.querySelector('[data-profile-qr]'), invite=b.querySelector('.qr-invite'),r=invite.getBoundingClientRect(),on=getComputedStyle(invite).visibility==='visible';
 const conflicts=[...document.querySelectorAll('#home a,#home button,#openBookingBtn,#home .profile-heading,#home .hero-stat-box,#home .hero-portrait,#home .profile-facts')].filter(e=>{let v=e.getBoundingClientRect();return on&&v.width&&v.left<r.right&&v.right>r.left&&v.top<r.bottom&&v.bottom>r.top}).map(e=>e.className);
 return [innerWidth,b.classList.contains('qr-intro'),on,conflicts]
 }));
 }
 await page.keyboard.press('Escape');
 const b=page.locator('[data-profile-qr]'),i=b.locator('.qr-invite');
 const stopped=await b.evaluate(e=>!e.classList.contains('qr-intro'));
 let focus=[];
 for(let w of [768,375,1440]){
 await size(page,w);await b.focus();await wait(100);
 focus.push(await i.evaluate(e=>{const r=e.getBoundingClientRect();return [innerWidth,getComputedStyle(e).visibility==='visible',r.left>=-1&&r.right<=innerWidth+1&&r.bottom<innerHeight,![...document.querySelectorAll('.hero-book,#openBookingBtn')].some(t=>{let v=t.getBoundingClientRect();return v.width&&v.left<r.right&&v.right>r.left&&v.top<r.bottom&&v.bottom>r.top})]}));
 await page.keyboard.press('Escape');await b.blur()
 }
 await b.hover();await wait(85);
 let hover=await i.isVisible();await page.keyboard.press('Escape');await page.mouse.move(0,0);
 fs.writeFileSync(out+'/rail.json',JSON.stringify({rail,stopped,focus,hover,pass:stopped&&hover&&rail.every(x=>x[1]&&!x[3].length)&&focus.every(x=>x.slice(1).every(Boolean))},null,1));
 }
 const cd=await ctx.newCDPSession(page);
 await page.evaluate(()=>{
 const intro=document.querySelector('.read-more-content');
 const div=document.createElement('div');div.innerHTML='Bring your previous reports. <div>Discuss the <span>details you wish to share</span> and ask for an <strong>explanation</strong>.</div><ul><li>Note the <em>date</em> of each report.</li><li>Keep the original reports with you.</li></ul><p>Read about the <a href="#services">available services</a>.</p>';
 intro.append(div);document.querySelector('.read-more-btn').click();
 const style=document.createElement('style');style.id='flat-background';style.textContent='.myths-peek,#chatbotFabWrap,.profile-side-rail,.profile-side-rail *{visibility:hidden!important} body *{-webkit-text-fill-color:transparent!important;text-shadow:none!important}';document.head.append(style)
 });
 for(const w of [375,768,1440]){
 await size(page,w);
 await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));await wait(280);
 let data=await page.evaluate(async()=>{
 await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 let walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,colors=[];
 while(n=walker.nextNode()){
 let e=n.parentElement;
 if(!n.textContent.trim()||!e.closest('main,footer,header')||!e.getClientRects().length||e.closest('script,style,.profile-side-rail,.sr-only,.visually-hidden,.video-poster,[hidden]'))continue;
 let style=getComputedStyle(e);if(style.visibility!=='visible')continue;
 let a=e.closest('section,footer,header');if(!a)continue;
 let r=document.createRange();r.selectNodeContents(n);
 let boxes=Array.from(r.getClientRects()).filter(b=>b.width>2&&b.height>6&&b.top>=0&&b.x>=0&&b.right<innerWidth+1).map(b=>[b.x,b.y,b.width,b.height]);
 if(!boxes.length)continue;
 colors.push({panel:a.id||a.className,key:e.id||e.className||e.tagName,text:n.textContent.trim().slice(0,36),fg:style.color.match(/[.\d]+/g).map(Number),boxes});
 }
 return {colors,height:document.documentElement.scrollHeight,expanded:document.querySelector('.read-more-wrap').classList.contains('is-expanded')}
 });
 await page.bringToFront();const raw=await page.screenshot({type:'png',fullPage:true,animations:'disabled',timeout:30000});
 const {data:img,info}=await sharp(raw).toColourspace('srgb').removeAlpha().raw().toBuffer({resolveWithObject:true});
 if(z.n===24){console.log(info.width,info.height,info.channels,w,data.height);fs.writeFileSync(out+'/trace'+w+'.json',JSON.stringify(data.colors));await sharp(raw).resize(280).jpeg().toFile(out+'/trace'+w+'.jpg')}
 
 const readings=[];
 if(process.env.RECHECK){
  const path=out+'/background-'+w+'.png';
  const region=await page.evaluate(()=>{const b=document.querySelector('#home').getBoundingClientRect();return {left:0,top:0,width:innerWidth,height:Math.round(b.bottom+5)}});
  await sharp(Buffer.from(shot.data,'base64')).extract(region).png().toFile(path);
  fs.writeFileSync(out+'/nodes-'+w+'.json',JSON.stringify(data.colors,null,1));
  await page.evaluate(()=>{document.getElementById('flat-background').disabled=true});
  await capture(page,'rich-'+w,true);
  await page.evaluate(()=>{document.getElementById('flat-background').disabled=false})
 }
 for(let {panel,key,text,fg,boxes} of data.colors){
 let min=100,bg;
 for(let [x,y,width,height] of boxes)for(let at of [.07,.3,.5,.77,.92]){
 const p=info.channels*(Math.floor((y+height*.52)*info.height/data.height)*info.width+Math.floor((x+width*at)*info.width/w)),v=[...img.subarray(p,p+3)];if(v.length!==3)continue;
 const a=lum(v),b=lum(fg.slice(0,3).map((f,i)=>v[i]+(f-v[i])*(fg[3]??1))),ratio=Math.max(a,b)/Math.min(a,b);
 if(ratio<min){bg=v;min=ratio}
 }
 if(min!==100)readings.push({panel,key,text,fg,bg,ratio:+min.toFixed(3)})
 }
 readings.sort((a,b)=>a.ratio-b.ratio);samples.push({w,expanded:data.expanded,readings})
 }
 await page.evaluate(()=>{document.getElementById('flat-background').remove();document.querySelector('.read-more-btn').click()});
 await check('Extended biography and sampled contrast',async()=>{
 let bad=samples.flatMap(s=>s.readings.filter(x=>x.ratio<4.5).map(t=>[s.w,t.key,t.text,t.ratio]));
 assert(samples.every(x=>x.expanded),'expanded');assert(!bad.length,JSON.stringify(bad));return samples.map(s=>[s.w,s.readings.length,s.readings[0].ratio])
 });
 if(process.env.RAIL)return;
 await check('Navigation, social, CTA and footer analytics',async()=>{
 return await page.evaluate(()=>{
 let events=[];
 for(let el of document.querySelectorAll('a[data-ga-event],.booking-upload-btn')){
 if(el.closest('[hidden]')||el.matches('[data-ga-event=book_appointment_click],.booking-upload-btn,.video-poster'))continue;
 el.addEventListener("click",e=>e.preventDefault(),{once:true});el.click();events.push(el.dataset.gaEvent)
 }
 return events
 })});
 await ready(page,'index','book');
 await check('Myth invitation position, keyboard and dismiss',async()=>{
 await page.evaluate(()=>document.querySelector('#services').scrollIntoView({behavior:'instant'}));await page.waitForSelector('.myths-peek:visible',{timeout:4500});
 let box=await page.locator('.myths-peek').boundingBox();await page.locator('.myths-peek-link').evaluate(e=>e.addEventListener('click',ev=>ev.preventDefault(),{once:true}));await page.locator('.myths-peek-link').press('Enter');await page.locator('.myths-peek-close').click();assert(!await page.isVisible('.myths-peek'));return box});
 await ready(page,"index","book");await page.click('#openBookingBtn');await page.click('#onlineConsultTab');await page.click('#clinicVisitTab');
 await page.locator('.booking-upload-btn').evaluate(e=>{e.addEventListener('click',e=>e.preventDefault(),{once:true});e.click()});
 await page.setInputFiles('#report',{name:'visit.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF')});
 await page.click('#consentCheckbox');await page.waitForSelector('#consentModal.is-open');await page.keyboard.press('Escape');
 await page.click('#consentCheckbox');await page.waitForSelector('#consentModal.is-open');await page.locator('.consent-modal-dialog').evaluate(e=>{e.scrollTop=e.scrollHeight;e.dispatchEvent(new Event('scroll'));e.dispatchEvent(new Event('scroll'))});await page.click('#consentAgreeBtn');await page.click('#consentCheckbox');assert(!await page.isChecked('#consentCheckbox'));assert(await page.isDisabled('#submitBtn'));await page.keyboard.press('Escape');
 await ready(page,'myth-busters');await page.evaluate(()=>document.addEventListener("click",e=>{if(e.composedPath().some(x=>x.tagName==="A"))e.preventDefault()},true));
 await check('Myth vote, removal, evidence and saved question',async()=>page.evaluate(async()=>{
 let d=document.querySelector('digidr-ent-myths'),q=s=>d.shadowRoot.querySelector(s),act=k=>q('[data-action="'+k+'"]')?.click();
 let settle=()=>new Promise(r=>setTimeout(r,100));
 act('vote');await settle();act('vote');await settle();act('reveal');await settle();q('.answer-panel a[href^="https://"]')?.click();act('next');await settle();
 act('add');let form=q('.myth-form');if(form?.dataset.delivery==='local'){form.elements.claim.value='How can I find sources for this claim?';form.requestSubmit();await settle()}return true
 }));
 }
 try{
 await withPage(async p=>{p.setDefaultTimeout(5800);await survey(p)});if(process.env.RAIL)return;await wait(120);
 for(let key of ['booking_submitted','consent_checkbox_click','consent_scrolled_to_bottom','consent_agreed','consent_dismissed','report_uploaded','myth_busters_card_click','myth_busters_vote','myth_busters_source_click','myth_busters_submission']){
 let list=events.filter(e=>e[2]===key);payload.push([key,list.filter(x=>x[0]==='gtag').length,list.filter(x=>x[0]==='clarity').length])
 }
 }finally{
 const data=process.env.RAIL?JSON.parse(fs.readFileSync(out+'/survey.json')):{events,samples,payload,results,submits,errors:[...errors]};
 if(process.env.RAIL){
 if(samples.length!==3||errors.size)throw Error(JSON.stringify([...errors]));
 data.samples=samples;data.results=data.results.map(x=>results.find(y=>y.label===x.label)||x);
 }
 fs.writeFileSync(out+'/survey.json',JSON.stringify(data,null,1))}
}
