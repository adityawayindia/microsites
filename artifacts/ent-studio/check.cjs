const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{build,edition,modules,root}=require('./build.cjs'),sharp=require(modules+'sharp'),Mustache=require(modules+'mustache');
const {chromium}=require('C:/Users/Lenovo/AppData/Local/Temp/digidr-demo-check/node_modules/playwright-core');
const {performance}=require('perf_hooks');
const widths=[1440,375,768,320,1024,1900],pages=['index','privacy-policy','terms-of-service','myth-busters'];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),read=f=>fs.readFileSync(f,'utf8'),cache=new Map(),base='http://127.0.0.1:47183/';
function records(z,profile,html){
 const name='check-'+z.n,active=profile!=='empty',long=profile==='long',qr='/media/profile-qr.webp';
 const data={slug:name,path:'/static',micrositeId:'review',userid:active?'test-doctor':'',googleanalyticsid:'G-TESTONLY',full_name:long?'ChandrasekharanVenkataramanSubramanian Narayanan Ramanathan':active?z.name:'A. Sen',speciality:long?'ENT and a very long professional description for a test record':'ENT Specialist',profile:'/media/doctor-portrait.jpg',ogimage:'/media/soundscape.webp',qrcode:active?qr:'',awards:active?'MBBS, MS (ENT)':'',education:'',practising_since:active?'2009':'',hasmic:active,mci:active?'QA-123':'',hasFellowship:long,fellowship:'Sample fellowship',languages:'English, Hindi, Marathi',languages_count:'3',consultation_modes_count:active?2:0,introduction:active?'Bring any reports, prescriptions and a short description of your concerns. During a first consultation, we will review what has changed and discuss any questions you have about your records. '.repeat(long?14:4):'A short introduction.',clinicname:'Example consultation rooms',address:'Medical Centre, Consultation suite',city:'Pune',district:'Pune',state:'Maharashtra',pincode:'411001',email:active?'clinic@example.test':'',phone:active?'9876543210':'',code:'91',whatsapp:active?'8765432109':'',hasWhatsapp:active,noWhatsapp:!active,date:'23 December 2026',
 has_banner:profile==='feed',banner_src:'/media/soundscape.webp',banner_src_mobile:'/media/soundscape.webp',banner_alt:'Practice campaign',banner_start:'2020-01-01',banner_end:'2099-01-01',
 services:require('./content.cjs')(z).items.map(([title,description])=>({title,description})),
 images:active?[1,2,6].map(i=>({image:'/media/gallery-'+i+'.webp'})):[],hasdoctorfaq:active,doctorfaq:active?require('./content.cjs')(z).faq.map(([faqquestion,faqanswer])=>({faqquestion,faqanswer})):[],hasresearchpaper:active,researchpaper:active?[{title:'Hearing aids for mild to moderate hearing loss in adults',journal:'Cochrane',link:'https://pubmed.ncbi.nlm.nih.gov/42644645/'}]:[],hasdoctoryoutube:active,doctoryoutube:active?[{youtubevideoid:'s7ve1hywIYg',youtubeembedurl:'https://www.youtube.com/embed/s7ve1hywIYg',youtubetitle:'Hearing health',youtubelink:'https://www.youtube.com/watch?v=s7ve1hywIYg',youtubethumbnail:'https://i.ytimg.com/vi/s7ve1hywIYg/mqdefault.jpg',youtubedescription:'Patient education'}]:[]};
 if(long){data.doctorfaq.push({faqquestion:' ',faqanswer:'omit'});data.researchpaper.push({title:'  '});data.images.push({image:''});data.doctoryoutube=Array(6).fill(data.doctoryoutube[0])}
 for(const m of html.matchAll(/{{#((?:has|no)\w+)}}/g))if(!(m[1] in data))data[m[1]]=m[1].startsWith('no');
 if(process.env.HOME_SURVEY)for(const label of ['Facebook','FacebookPage','Instagram','Twitter','Linkedin','Website','Youtube']){
 data['has'+label]=true;data['no'+label]=false;data[label.toLowerCase()]='https://example.test/'+label;
 }
 if(process.env.HOME_DEEP){
   if(profile==='second'){Object.assign(data,{full_name:'Asha Rao',slug:'alternate-'+z.n,code:'1',phone:'2025550149',whatsapp:'9999999991',qrcode:'/fixture/alternate-'+z.n+'.png'})}
   else if(active)data.qrcode='/fixture/'+name+'.png';
   if(profile==='blank'){Object.assign(data,{code:'',phone:'1234567890',hasWhatsapp:false,noWhatsapp:true,qrcode:'',researchpaper:[{title:' '}],images:[{image:' '}],doctorfaq:[{faqquestion:' ',faqanswer:' '}],doctoryoutube:[{}]})}
   if(profile==='bad')Object.assign(data,{phone:'xx',whatsapp:'abc'});
   if(profile==='call')Object.assign(data,{hasWhatsapp:false,noWhatsapp:true});
   if(profile==='wa')Object.assign(data,{code:'',qrcode:''});
 }
 if(process.env.ENT_VIDEO_TEST && profile.startsWith('videos-')){
   const sample=data.doctoryoutube[0];
   data.doctoryoutube=Array.from({length:Number(profile.slice(7))},(_,i)=>({...sample,youtubetitle:'What to expect in your adults hearing test',youtubedescription:'Sandwell & West Birmingham NHS Trust',youtubethumbnail:sample.youtubethumbnail.replace('mqdefault','hqdefault')}));
 }
 return data;
}
async function review(browser,z,par,dir){
 const out=__dirname+'/'+z.n+'/'+(par?'param':'source');fs.mkdirSync(out,{recursive:true});
 const started=performance.now(),results=[],errors=new Set(),fonts=new Set(),submits=[],screens=[],source=root+z.slug,requestLog=new Set();
 const html=pages.map(f=>read(dir+'/'+f+'.html')).join('\n'),ctx=await browser.newContext({viewport:{width:1440,height:920},ignoreHTTPSErrors:true,reducedMotion:'reduce',acceptDownloads:true});
 const raw=Object.fromEntries(pages.map(f=>[f,read(dir+'/'+f+'.html')]));
 const report=()=>fs.writeFileSync(out+(process.env.HOME_VIEWS?'/views.json':process.env.HOME_DEEP?'/deep.json':process.env.HOME_FINAL?'/final.json':'/results.json'),JSON.stringify({date:new Date(),browser:'Chrome '+browser.version(),variant:par?'Mustache template with local profile':'Source (synthetic ID in booking tests only)',seconds:Math.round((performance.now()-started)/1000),results,errors:[...errors],fonts:[...fonts],submits,screens,requestLog:[...requestLog]},null,1));
 const check=async(label,fn)=>{const t=performance.now();try{let evidence=await fn();results.push({label,pass:true,evidence,ms:Math.round(performance.now()-t)})}catch(e){console.log('FAIL',z.n,par,label,e.message.slice(0,240));results.push({label,pass:false,error:e.message.slice(0,500)})}};
 const url=(part='index',state='normal')=>base+(par?'check-'+z.n+'/'+(part==='index'?'':part):part+'.html')+'?view='+state;
 const capture=async(p,name,full=false)=>{let shot=await p.screenshot({path:out+'/'+name+'.jpg',fullPage:full,animations:'disabled',type:'jpeg',quality:79,timeout:18000});screens.push(name);return shot};
 ctx.setDefaultTimeout(14000);
 ctx.on('page',p=>{p.on('pageerror',e=>errors.add(e.message));p.on('console',m=>{if(m.type()==='error')errors.add(m.text()+' '+m.location().url)})});
 ctx.on('response',r=>{if(r.request().resourceType()==='font')fonts.add(r.status()+' '+r.url());if(r.status()>=400)errors.add(r.status()+' '+r.url())});
 ctx.on('requestfailed',r=>{if(!r.failure()?.errorText.includes('ABORTED'))errors.add(r.url()+' '+r.failure()?.errorText)});
 await ctx.route('**/*',async route=>{try{
 const req=route.request(),u=new URL(req.url()),host=u.hostname,part=decodeURIComponent(u.pathname),state=u.searchParams.get('view')||'normal';
 if(host==='127.0.0.1'||host==='storage.googleapis.com'){
 if(host==='storage.googleapis.com')return route.fulfill({path:dir+'/assets/'+path.basename(part),headers:{'Access-Control-Allow-Origin':'*'}});
 if(part.startsWith('/fixture/'))return route.fulfill({contentType:'image/png',body:await require(modules+'qrcode').toBuffer('https://digidr.app/'+path.basename(part,'.png'),{width:520})});
 if(part.startsWith('/media/'))return route.fulfill({path:source+'/assets/'+path.basename(part)});
 const rel=part.replace(/^\/(static|check-\d+)\//,'').replace(/^\//,'').replace(/\.html$/,'')||'index';
 if(pages.includes(rel)){let content=raw[rel];if(par)content=Mustache.render(content,records(z,state,html));else if(state==='book')content=content.replace('data-userid=""','data-userid="test-doctor"');
 return route.fulfill({contentType:'text/html; charset=utf-8',body:content})}
 if(!/^(assets|script|styles)\/[\w.-]+$/.test(rel)||!fs.existsSync(dir+'/'+rel))return route.fulfill({status:404,body:'Missing '+rel});
 return route.fulfill({path:dir+'/'+rel})}
 if(/googletagmanager|google-analytics|clarity\.ms/.test(host))return route.fulfill({contentType:'application/javascript',body:''});
 if(host==='connect.facebook.net')return route.fulfill({contentType:'application/javascript',body:"window.FB={init(){},Event:{subscribe(){}},XFBML:{parse(root){root.querySelectorAll('.fb-post').forEach(el=>{const frame=document.createElement('iframe');frame.title='Facebook SDK fixture';frame.srcdoc='<p>Sample practice post</p>';el.append(frame);});}}};window.fbAsyncInit?.();"});
 if(host.includes('digidr')){
 let result={},k=part.toLowerCase(),view=req.frame().url();requestLog.add(req.method()+' '+part);
 if(k.includes('getappointment'))result={online:true,offline:true};
 else if(k.includes('getavailabledays'))result=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
 else if(k.includes('getslots'))result=[{id:101,label:'10:00 AM - 10:30 AM'},{id:102,label:'11:00 AM - 11:30 AM'}];
 else if(k.endsWith('patient_appointment')){let type=req.postData()?.includes('online')?'online':'offline';submits.push(type);result={success:true,data:{type,meetLink:'https://meet.example.test/fixture'}}}
 else if(k.includes('micrositechat'))result={reply:'Example practice reply'};
 else if(k.includes('/visit'))result={visitorCount:271};
 else if(k.includes('micrositesocialfeed'))result=view.endsWith('=feed')?{success:true,feeds:[{platform:'facebook',accountName:'QA Practice',posts:Array.from({length:5},(_,i)=>({permalink:'https://www.facebook.com/permalink.php?story_fbid='+i+'&id=123',createdAt:new Date().toISOString(),message:'Example notice #DigiDr'}))}]}:[];
 return route.fulfill({headers:{'Access-Control-Allow-Origin':'*'},json:result})}
 if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|i\.ytimg\.com)$/.test(host)){
 const key=req.url();if(!cache.has(key))cache.set(key,(async()=>{let r=await route.fetch({timeout:18000,maxRetries:2});let headers=r.headers();return {status:r.status(),body:await r.body(),contentType:headers['content-type'],headers:{'Access-Control-Allow-Origin':'*'}}})());
 return await route.fulfill(await cache.get(key))}
 if(host.includes('youtube'))return route.fulfill({contentType:'text/html',body:'Video iframe test'});
 errors.add('Unrecognised request '+req.url());return route.abort()
 }catch(e){errors.add(e.message.slice(0,250));await route.abort().catch(()=>{})}});
 const size=(p,w,h=w<600?812:930)=>p.setViewportSize({width:w,height:h});
 const ready=async(p,part='index',state='normal')=>{await p.goto(url(part,state),{waitUntil:'domcontentloaded',timeout:40000});await p.evaluate(async()=>{await Promise.all([...document.images].filter(x=>x.getAttribute('src')).map(x=>{x.loading='eager';return x.decode().catch(()=>{})}));await document.fonts.ready});await wait(110)};
 async function layout(part){
 const p=await ctx.newPage();try{await ready(p,part);
 if(process.env.ENT_PANEL&&part==='index')await check('Compact desktop at 1520 by 728',async()=>{
 await size(p,1520,728);await p.evaluate(()=>document.fonts.ready);await wait(125);await p.keyboard.press('Escape');
 const boxes=await p.evaluate(()=>Object.fromEntries(['.hero-portrait','.ent-profile','.ent-strip','#home'].map(s=>{let r=document.querySelector(s).getBoundingClientRect();return [s,[r.top,r.height,r.bottom].map(Math.round)]})));
 await capture(p,'compact');assert(boxes['.ent-strip'][2]<=728,JSON.stringify(boxes));return boxes
 });
 if(part==='index'&&!process.env.HOME_FINAL)await wait(1260);
 for(const w of widths){
 await check(part+' '+w,async()=>{
 await size(p,w);
 await p.evaluate(async()=>{for(const a of document.querySelectorAll('main section,footer'))a.scrollIntoView({behavior:'instant'});scrollTo({top:0,behavior:'instant'});await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
 let shot=await capture(p,part+'-'+w,true);
 if(process.env.ENT_PANEL)for(let t=0;t<4&&await require('./hero-proof.cjs').repeated(shot,w);t++){
 await wait(150);shot=await capture(p,part+'-'+w,true);
 if(t===3)assert(!await require('./hero-proof.cjs').repeated(shot,w),'Capture repeated')
 }
 const m=await p.evaluate(()=>{
 let q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],show=x=>!!x?.getClientRects().length,box=x=>{let r=x.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)},font=s=>q(s)?parseFloat(getComputedStyle(q(s)).fontSize):null;
 return {doc:document.documentElement.scrollWidth,h1:q('h1')?.textContent.trim()||q('digidr-ent-myths')?.shadowRoot?.querySelector('h1')?.textContent,sections:all('main section,footer').filter(show).map(x=>[x.id||x.className,box(x)]),faces:Array.from(new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family))),broken:[...document.images].filter(x=>show(x)&&x.getAttribute('src')&&!x.naturalWidth).map(x=>x.src),leftovers:/{{/.test(document.body.innerText),nav:show(q('#menuToggle'))?'menu':'wide',links:all('footer a').filter(show).map(a=>a.textContent.trim()).filter(Boolean),type:Object.fromEntries(['.hero-title','.expert-badge','.hero-credentials','.brand-name','#services h2','.service-card h3','.service-card p','.faq-question','.about-description','.footer-disclaimer','.video-caption h3','.legal-article h1','.legal-article h2','.legal-article p','.contact-item h3'].map(s=>[s,font(s)]).filter(x=>x[1])),boxes:all('.hero-content>*,.hero-tools,.social-links,.hero-portrait,.hero-stat-box,.service-card,.contact-item,.profile-side-rail,.brand-name,.nav-actions').filter(show).map(x=>[x.className,box(x),x.clientWidth?x.scrollWidth-x.clientWidth:0])}
 });
 Object.assign(m,await p.evaluate(()=>{
 const show=x=>x.getClientRects().length&&getComputedStyle(x).visibility==='visible';
 const describe=e=>[e.id||e.className||e.tagName,Math.round(e.getBoundingClientRect().width),Math.round(e.getBoundingClientRect().height),e.scrollWidth-e.clientWidth];
 const all=s=>Array.from(document.querySelectorAll(s)).filter(show);
 const outside=all('h1,h2,h3,p,li,.service-card,.contact-item,.guide-intro,.faq-header,.faq-question,.navbar,.gallery-grid,.contact-grid,.brand-name,.brand-role,.legal-article,.footer-inner').filter(e=>e.clientWidth>0&&e.scrollWidth-e.clientWidth>3).map(describe);
 const small=all('button,a[href],[role=button]').filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&(r.width<43.95||r.height<43.95)}).map(describe);
 const overlaps=[];for(const grid of all('.services-grid,.guide-layout,.guide-list,.contact-grid,.gallery-grid,.faq-list,.about-content,.navbar,.footer-inner,.profile-side-rail')){
 const children=Array.from(grid.children).filter(show).map(e=>e.getBoundingClientRect());children.forEach((a,i)=>children.slice(i+1).forEach((b,j)=>{if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)overlaps.push([grid.className,i,j+i+1])}))}
 return {outside,small,overlaps,viewport:[innerWidth,innerHeight],observations:all('main section,.legal-article,.site-footer').map(e=>[e.id||e.className,e.clientHeight,getComputedStyle(e.querySelector('h1,h2,h3,h4')||e).fontSize])}
 }));
 fs.writeFileSync(out+'/'+part+'-'+w+'.json',JSON.stringify(m,null,1));
 if(part==='index'&&[375,768,1440].includes(w)){
 const h=m.sections.find(x=>x[0]==='home')[1];await sharp(shot).extract({left:0,top:0,width:w,height:h[1]+h[3]}).resize({width:Math.min(w,1050)}).jpeg({quality:89}).toFile(out+'/portrait-'+w+'.jpg')}
 assert(m.doc<=w+1,'overflow '+m.doc);assert(m.h1);assert(!m.leftovers);assert(!m.broken.length,m.broken.join(' '));assert(m.faces.includes(z.body)&&m.faces.includes(z.title)&&m.faces.some(s=>s.includes('Font Awesome')),m.faces.join(','));
 if(part==='index'){for(let id of ['about','services','visit-guide','contact-us','research-papers','heart-videos','gallery','faq'])assert(m.sections.some(x=>x[0]===id),'missing '+id);
 let expected={'.hero-title':Math.min(72,Math.max(44,32+w*.03))*.855,'.expert-badge':(w<=640?15:16)*.855,'.hero-credentials':15.39,'#services h2':(w<=640?31:38)*.855,'.service-card p':15.39,'.service-card h3':(w<=640?23:24)*.855,'.about-description':(w<=640?22:24)*.855,'.footer-disclaimer':11.97,'.faq-question':(w<=640?21:23)*.855};
 for(let [key,v] of Object.entries(expected))assert(Math.abs(m.type[key]-v)<.02,key+' '+m.type[key]+' vs '+v)}
 return {width:w,nav:m.nav,details:part+'-'+w+'.json'}});
 }
 if(process.env.ENT_PANEL)await require('./hero-proof.cjs')({withPage:fn=>fn(p),ready,size,par,wait,z,sharp,dir,out,errors});
 if(part==='myth-busters')await check('Myth reveal and evidence',async()=>{const d=p.locator('digidr-ent-myths');await d.locator('[data-action="reveal"]').click();await d.locator('.answer-panel a[href^="https://"]').first().waitFor({state:'visible'});await capture(p,'myth-revealed');await d.locator('.nav-control[data-action="next"]').click();return 'answer and next'});
 }finally{await p.close()}}
 async function withPage(fn){let p=await ctx.newPage();try{await fn(p)}finally{await p.close()}}
 async function bookings(){await withPage(async p=>{
 for(let mode of ['offline','online'])await check(mode+' validation, consent, appointment and confirmation',async()=>{
 await size(p,mode==='offline'?1440:375);await ready(p,'index','book');await p.click('#openBookingBtn');await p.waitForSelector('#bookingModal.is-open');if(mode==='online')await p.click('#onlineConsultTab');
 await capture(p,'booking-'+mode);let count=submits.length;await p.evaluate(()=>document.querySelector('#bookingForm').requestSubmit());await wait(70);let invalid=await p.locator('.booking-error').evaluateAll(a=>a.filter(x=>x.textContent.trim()).length);assert(invalid&&submits.length===count,'empty form');
 for(let [id,v] of Object.entries({fullName:'Example Patient',phone:'9876543210',email:'patient@example.test',reason:'Review appointment'}))await p.fill('#'+id,v);
 await p.click('#preferredDateText');await p.locator('button.booking-calendar-day:not([disabled])').first().click();await p.selectOption('#preferredTime',mode==='online'?'102':'101');
 await p.click('#consentCheckbox');await p.waitForSelector('#consentModal.is-open');assert(await p.isDisabled('#consentAgreeBtn'));await capture(p,'consent-'+mode);
 await p.locator('.consent-modal-dialog').evaluate(e=>{e.scrollTop=e.scrollHeight;e.dispatchEvent(new Event('scroll'))});await p.click('#consentAgreeBtn');await p.click('#submitBtn');await p.waitForSelector('#customPopup');await wait(120);await capture(p,'confirmation-'+mode);let text=await p.innerText('#customPopup');await p.click('#popupOkBtn');assert.equal(submits.at(-1),mode);assert.equal(submits.length,count+1);assert(!/undefined|unsuccessful|failed/i.test(text));return {invalid,text};
 })})}
 async function functions(){await withPage(async p=>{
 await size(p,375);await ready(p);
 await check('Menu',async()=>{await p.click('#menuToggle');await p.waitForSelector('#mainNav.open');await capture(p,'menu');await p.click('#menuToggle');return p.locator('#mainNav a').allTextContents()});
 await check('QR Studio',async()=>{await p.click('[data-profile-qr]');await p.waitForSelector('#profile-qr[open]');await wait(330);await capture(p,'qr');await p.click('.qr-download');assert.equal(await p.locator('[data-qr-format]').count(),5);await capture(p,'formats');await p.keyboard.press('Escape');await p.keyboard.press('Escape');return '5 sizes'});
 await check('FAQ, gallery keyboard, Read More and video',async()=>{await p.evaluate(()=>document.querySelector('.myths-peek-close')?.click());let more=p.locator('.read-more-btn');if(await more.isVisible()){await more.click();assert.equal(await more.getAttribute('aria-expanded'),'true');await more.click()}
 let faq=p.locator('.faq-question').nth(1);await faq.press('Enter');assert.equal(await faq.getAttribute('aria-expanded'),'true');await p.locator('.gallery-item').first().press('Enter');await p.waitForSelector('#galleryLightbox.is-open');await p.keyboard.press('ArrowRight');await capture(p,'lightbox');await p.keyboard.press('Escape');await p.locator('.video-poster').first().click();await p.waitForSelector('.video-screen iframe');return 'opened'});
 await check('Chat and landscape',async()=>{await p.click('#chatbotFab');await p.waitForSelector('#chatbotFabWrap.is-open');await p.fill('#chatbotInput','How do I book?');await p.click('#chatbotSendBtn');await p.getByText('Example practice reply').first().waitFor();await capture(p,'chat');await size(p,844,390);await capture(p,'chat-landscape');return p.locator('#chatbotWindow').boundingBox()});
 }) }
 async function states(){await withPage(async p=>{
 if(par){
 await check('No optional records or QR',async()=>{await ready(p,'index','empty');for(let w of [375,768,1440]){await size(p,w);await wait(80);await capture(p,'empty-'+w,true)}
 const visible=await p.evaluate(()=>[...document.querySelectorAll('#faq,#gallery,#research-papers,#heart-videos,[data-profile-qr],#openBookingBtn,[href*="#research-papers"],[href*="#faq"],[href*="#gallery"]')].filter(x=>x.getClientRects().length).map(x=>x.outerHTML.slice(0,70)));assert.equal(visible.length,0,visible.join(' '));return 'no orphan links'});
 await check('Long name and uneven records',async()=>{await ready(p,'index','long');for(let w of [320,640,641,760,761,900,901,1050,1051,1200,1201,1440]){await size(p,w);await wait(52);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow at '+w);if([320,1051].includes(w))await capture(p,'long-'+w)}await p.click('.video-toggle');assert.equal(await p.locator('.video-widget:visible').count(),6);return '12 widths and 6 videos'})}
 await check('Facebook and banner fixture',async()=>{await size(p,768);await ready(p,'index','feed');if(par){assert(await p.isVisible('#digidrBannerModule'));await capture(p,'campaign')}await p.waitForSelector('.social-post-card:not(.is-placeholder)');assert.equal(await p.locator('.social-post-card:not(.is-placeholder)').count(),5);await p.locator('.social-carousel-next').click();await capture(p,'facebook');return '5 posts'})
 })}
 try{if(process.env.ENT_LABEL_TEST){
 await require('./labels-check.cjs').inspect({withPage,par,z,ready,size,out,errors,wait});
 }else if(process.env.ENT_VIDEO_TEST){
 await withPage(p=>require('./videos.cjs').test({p,par,z,ready,size,out,errors}));
 }else if(process.env.ENT_SOUND_CARD){
 await withPage(async p=>{
 // Pin the four-card draw in this fixture to the first four entries.
 await p.addInitScript(()=>{Math.random=()=>0});
 await size(p,par?375:1440);await ready(p,'myth-busters');await p.keyboard.press('Escape');
 const deck=p.locator('digidr-ent-myths');
 for(let i=0;i<2;i++){
 await deck.locator('.nav-control[data-action="next"]').click();await wait(550)
 }
 await deck.locator('svg g[transform*="157 166"]').first().waitFor({state:'visible'});
 const figure=deck.locator('figure.visual-side').first();
 await figure.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await wait(240);
 await figure.screenshot({path:out+'/speaker.jpg',type:'jpeg',quality:91});
 await deck.locator('[data-action="reveal"]').click();await deck.locator('.answer-panel a[href^="https://"]').first().waitFor({state:'visible'});
 assert(!errors.size,[...errors].join(' '))
 });
 }else if(process.env.ENT_RENEW){
 await require('./hero-proof.cjs')({withPage,ready,size,par,wait,z,sharp,dir,out,errors});
 }else if(process.env.ENT_PANEL){
 await Promise.all([layout('index'),require('./hero-review.cjs')({withPage,ready,size,check,capture,par,wait,z,assert,sharp,dir,out})]);
 fs.writeFileSync(out+'/heroes.json',JSON.stringify({date:new Date(),browser:browser.version(),results,errors:[...errors],fonts:[...fonts],submits},null,2));
 }else if(process.env.HOME_SURVEY){
 await require('./survey.cjs')({withPage,ready,size,check,capture,par,wait,z,assert,sharp,dir,out,url,modules,ctx,bookings,results,errors,submits});
 }else if(process.env.HOME_DEEP){await require('./fast.cjs')({withPage,ready,size,check,capture,par,wait,z,assert,sharp,dir,out,url,modules,ctx})}
 else if(process.env.HOME_FINAL){await Promise.all([layout('index'),additional()])}else{await readyWarm();await Promise.all([layout('index'),layout('privacy-policy').then(()=>layout('terms-of-service')),layout('myth-busters'),bookings(),functions(),states(),additional()])}}finally{await ctx.close();if(!process.env.HOME_SURVEY&&!process.env.HOME_A11Y&&!process.env.ENT_PANEL&&!process.env.ENT_RENEW)report()}
 async function additional(){await require('./extra.cjs')({withPage,ready,size,check,capture,par,wait,z,assert,sharp,dir,out,url})}
 async function readyWarm(){await withPage(async p=>{await ready(p)})}
 console.log(z.n,par?'param':'source',Math.round((performance.now()-started)/1000)+'s',results.filter(x=>!x.pass).length,'failed',Array.from(errors).slice(0,3));
}
module.exports={review,chromium};
if(require.main===module)(async()=>{let browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-background-timer-throttling']});try{
for(let n=+process.argv[2];n<=+(process.argv[3]||process.argv[2]);n++){for(let par of [false,true]){const dir=await build(n,par);await review(browser,edition(n),par,dir)}}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})



