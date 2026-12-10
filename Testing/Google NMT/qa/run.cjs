/* Offline browser regression checks. Clinical/booking/chat services are fixtures. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const workspace = path.resolve(root, '../..');
const deps = process.env.DIGIDR_QA_NODE_MODULES || path.join(process.env.TEMP, 'digidr-gmed20-tools/node_modules');
const puppeteer = require(path.join(deps, 'puppeteer-core'));
const mustache = require(path.join(deps, 'mustache'));
const site = path.join(root, 'microsite-testing-male-param');
const artifacts = path.join(__dirname, 'artifacts');
const pages = ['index.html','privacy-policy.html','terms-of-service.html','myth-busters.html'];
const read = file => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
const json = file => JSON.parse(read(file));
const writeJSON = (file,data) => { fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file,JSON.stringify(data,null,2)); };
const sample = json(path.join(site,'content/doctor.en.json'));
const serviceFields = Object.values(sample.services);
function fixture(slug, override={}) {
  const text = pages.map(p=>read(path.join(site,p))).join('\n');
  const data = {full_name:'Ananya Rao',speciality:'General Physician',education:'MD',awards:'MBBS',
    introduction:sample.about.doctor_name_is_a_general_physician_offering.replace('{{doctor_name}}','Dr. Ananya Rao'),
    languages:'English, Hindi, Kannada',languages_count:3,consultation_modes_count:2,practising_since:2008,
    mci:'QA-123456',council:'Example Council',hasmic:true,fellowship:'',hasFellowship:false,
    clinicname:'Rao Health Clinic',address:'24 Example Street',city:'Pune',district:'Pune',state:'Maharashtra',pincode:'411001',
    phone:'9876543210',code:'91',email:'clinic@example.test',slug,path:'/template',userid:'qa-doctor',micrositeId:'qa-site',
    profile:'/template/assets/doctor-7.jpg',ogimage:'/template/assets/doctor-7.jpg',date:'3 December 2026',googleanalyticsid:'G-TEST',
    has_banner:false, services:Array.from({length:6},(_,i)=>({title:serviceFields[2*i],description:serviceFields[2*i+1]})),
    images:['glucose-monitoring.jpg','medical-instruments.jpg','clinical-examination.jpg'].map(image=>({image:'/template/assets/'+image}))};
  for (const match of text.matchAll(/\{\{#((?:has|no)\w+)\}\}/g)) if (!(match[1] in data)) data[match[1]]=match[1].startsWith('no');
  return {...data,...override};
}
const fixtures={
  'qa-rao':fixture('qa-rao'),
  'qa-media':fixture('qa-media',{
    phone:'',email:'',address:'',district:'',city:'Pune',pincode:'',
    hasresearchpaper:true,
    researchpaper:[{title:'Research & clinical practice',link:'https://example.test/paper'}, {title:' '}, {title:'Title only'}],
    hasdoctoryoutube:true,
    doctoryoutube:['abcdefghij1','abcdefghij2','abcdefghij3','abcdefghij4'].map((id,i)=>({youtubevideoid:id,youtubetitle:'Test video '+(i+1)})),
    hasdoctorfaq:true,doctorfaq:[{faqquestion:'First question',faqanswer:'First answer'},{faqquestion:'Incomplete'}]
  }),
  'qa-long':fixture('qa-long',{full_name:'Alexandria Chandrasekharan Venkataraman Krishnamurthy',services:[{title:'A different clinical service',description:'A different description for this doctor.'}],
    has_about_section_title:true,no_about_section_title:false,about_section_title:'A custom profile heading',introduction:'A custom biography for this doctor.'}),
  'qa-package':fixture('qa-package',{full_name:'Meera Shah',introduction:'A custom biography for this doctor.',services:[{title:'Custom care',description:'A custom service description.'}],has_about_section_title:true,no_about_section_title:false,about_section_title:'A custom profile heading'})
};
function render(slug,page) {
  return mustache.render(read(path.join(site,page)), fixtures[slug]).replace(/data-content-base="[^"]+"/,'data-content-base="/profiles/'+slug+'/"');
}
const mime={'.html':'text/html; charset=utf-8','.json':'application/json; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'};
const results=[];
function record(name,detail={}) { results.push({name,...detail}); console.log('PASS '+name); }
async function main() {
  fs.mkdirSync(artifacts,{recursive:true});
  for (const [slug] of Object.entries(fixtures)) for (const page of pages) {
    const html=render(slug,page);
    assert.ok(!/\{\{/.test(html),'Unresolved Mustache in '+slug+'/'+page);
    const dest=path.join(artifacts,'rendered',slug,page);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,html);
  }
  record('Mustache render: '+pages.length+' pages and '+Object.keys(fixtures).length+' doctor fixtures');
  const python=path.join(workspace,'.venv/Scripts/python.exe');
  const packageDir=path.join(artifacts,'profiles/qa-package');
  const exported=spawnSync(python,['-B',path.join(root,'prepare_content.py'),'--html',...pages.map(p=>path.join(artifacts,'rendered/qa-package',p)),'--output',packageDir],{encoding:'utf8'});
  assert.equal(exported.status,0,exported.stderr);
  const input=json(path.join(packageDir,'content/doctor.en.json'));
  assert.ok(Object.values(input.doctor).includes('Custom care'));
  assert.ok(Object.values(input.doctor).includes('A custom profile heading'));
  // Synthetic translations prove per-doctor binding without making chargeable API calls.
  for (const lang of ['hi','or','bn']) writeJSON(path.join(packageDir,'drafts/content/doctor.'+lang+'.json'),{doctor:Object.fromEntries(Object.entries(input.doctor).map(([k,v])=>[k,lang+' QA '+v]))});
  writeJSON(path.join(packageDir,'drafts/review_report.json'),{languages:['hi','or','bn'],status:'TEST_FIXTURE'});
  writeJSON(path.join(packageDir,'content/doctor_display.json'),{hi:{doctor_name:'डॉ. मीरा शाह'}});
  record('Doctor export covers custom headings, biography and services');
  let blockedCatalog = null;
  const server=http.createServer((req,res)=>{
    try {
      const url=new URL(req.url,'http://localhost');let body,extension;
      if(url.pathname===blockedCatalog)throw Error('Missing catalog fixture');
      const profile=url.pathname.match(/^\/([^/]+)\/?(.*)$/);
      if (profile && fixtures[profile[1]]) { const page=profile[2] ? profile[2].replace(/\.html$/,'')+'.html' : 'index.html'; if(!pages.includes(page))throw Error();body=render(profile[1],page);extension='.html'; }
      else {
        const base=url.pathname.startsWith('/template/')?site:url.pathname.startsWith('/profiles/')?path.join(artifacts,'profiles'):null;
        if(!base)throw Error();const relative=url.pathname.replace(/^\/(template|profiles)\//,'');const file=path.resolve(base,decodeURIComponent(relative));
        if(!file.startsWith(base+path.sep))throw Error();body=fs.readFileSync(file);extension=path.extname(file);
      }
      res.writeHead(200,{'Content-Type':mime[extension]||'text/plain','Cache-Control':'no-store'});res.end(body);
    } catch {res.writeHead(404);res.end('Not found');}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-sandbox','--disable-gpu','--disable-background-networking']}).catch(error=>{server.close();throw error;});
  const errors=[],requests=[],failed=[],consoleErrors=[];
  try {
    const page=await browser.newPage();await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
    page.on('requestfailed',r=>failed.push({url:r.url(),error:r.failure()?.errorText}));page.on('console',e=>{if(e.type()==='error')consoleErrors.push(e.text())});
    await page.setRequestInterception(true);
    page.on('request',async request=>{
      const url=new URL(request.url());
      try {
        if (['www.youtube-nocookie.com','www.youtube.com'].includes(url.hostname)) return await request.respond({status:200,contentType:'text/html',body:'<title>Fixture player</title>'});
        if (url.hostname==='i.ytimg.com') return await request.respond({status:200,contentType:'image/jpeg',body:fs.readFileSync(path.join(site,'assets/doctor-7.jpg'))});
        if (/googletagmanager.com|clarity.ms|connect.facebook.net/.test(url.hostname)) return await request.respond({status:200,contentType:'text/javascript',body:''});
        if (url.hostname==='storage.googleapis.com') {
          const file=path.join(site,'assets',path.basename(url.pathname));
          if(fs.existsSync(file))return await request.respond({status:200,contentType:mime[path.extname(file)],body:fs.readFileSync(file)});
        }
        if(url.pathname.endsWith('intlTelInput.min.js'))return await request.respond({status:200,contentType:'text/javascript',body:'window.intlTelInput=(input)=>({promise:Promise.resolve(),isValidNumber:()=>true,getNumber:()=>"+919876543210",getSelectedCountryData:()=>({dialCode:"91"}),setNumber:v=>input.value=v,setSelectedCountry:()=>{}});'});
        await request.continue();
      }catch{await request.abort().catch(()=>{});}
    });
    await page.evaluateOnNewDocument(()=>{
      window.__qa={posts:[]};const original=window.fetch.bind(window);
      window.fetch=(input,options={})=>{
        const url=String(input);if(!url.includes('digidrapi.digidr.app'))return original(input,options);
        const payload=options.body instanceof FormData?Object.fromEntries(options.body):{};
        let data=[];
        if(url.includes('getappointment'))data={online:true,offline:true};
        if(url.includes('getavailabledays'))data=['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
        if(url.includes('getslots'))data=[{id:101,label:'10:00 AM - 10:30 AM'}];
        if(url.includes('patient_appointment')){window.__qa.posts.push(payload);data={success:true,data:{type:payload.Type}};}
        if(url.includes('MicrositeChat'))data={};
        if(url.includes('/visit'))data={visitorCount:25};
        return Promise.resolve(new Response(JSON.stringify(data),{status:200,headers:{'Content-Type':'application/json'}}));
      };
    });
    async function go(slug='qa-rao',suffix='') {await page.goto(origin+'/'+slug+'/'+suffix,{waitUntil:'networkidle2'});await page.waitForSelector('.language-trigger');}
    async function choose(lang) {await page.select('#siteLanguage',lang);await page.waitForFunction(lang=>document.documentElement.lang===lang,{},lang);await new Promise(r=>setTimeout(r,75));}
    for (const [slug, hasPapers] of [['qa-media',true],['qa-rao',false]]) {
      for (const route of ['', 'myth-busters']) {
        await go(slug,route);
        const nav = await page.$$eval('#mainNav > a, #mainNav > [data-publication-unavailable]', items =>
          items.filter(el=>!el.hidden).map(el=>({label:el.textContent.trim(),active:el.matches('a'),href:el.getAttribute('href')})));
        assert.deepEqual(nav.map(item=>item.label),['Services','Contact','Research','Mythbuster','Blog','Dr Login']);
        assert.equal(nav[2].active,hasPapers);
        assert.equal(nav[4].href,'#');
        assert.equal(await page.$$eval('footer a[href$="#research-papers"]',els=>els.length),hasPapers?1:0);
      }
    }
    await go('qa-media');
    assert.deepEqual(await page.$$eval('.research-card h3',els=>els.map(el=>el.textContent)),['Research & clinical practice','Title only']);
    assert.equal((await page.$$('.research-link')).length,1);
    assert.equal((await page.$$('.faq-item')).length,1);
    assert.equal((await page.$$('.video-widget:not([hidden])')).length,3);
    await choose('hi');
    await page.click('.video-toggle');
    assert.equal((await page.$$('.video-widget:not([hidden])')).length,4);
    assert.equal(await page.$eval('.video-toggle',el=>el.textContent),json(path.join(site,'drafts/locales/hi.json')).media.view_less);
    await page.keyboard.press('Enter');
    await page.waitForSelector('.video-widget:nth-child(4) iframe');
    await page.click('.video-toggle');
    assert.equal((await page.$$('.video-widget iframe')).length,0);
    await choose('en');
    record('Conditional home and secondary navigation, filtered papers and FAQs, translated video expansion, keyboard playback and collapse');
    await go('qa-media','terms-of-service');
    const contacts=await page.$eval('.legal-contact-card',el=>({text:el.innerText,links:el.querySelectorAll('a').length}));
    assert.equal(contacts.links,0);
    assert.ok(contacts.text.includes('Rao Health Clinic, Pune, Maharashtra'));
    assert.ok(contacts.text.includes('Phone: Not provided'));
    assert.ok((await page.$eval('main',el=>el.innerText)).includes('direct, indirect, incidental, or consequential'));
    await choose('hi');
    assert.equal((await page.$$('.legal-contact-card a')).length,0);
    await choose('en');
    record('Legal wording and missing-contact fallbacks survive a language round-trip');
    for(const html of ['', 'privacy-policy','terms-of-service']) {
      await go('qa-rao',html);await choose('en');
      const before=await page.evaluate(()=>({title:document.title,text:document.querySelector('main').innerText,links:[...document.querySelectorAll('a')].map(a=>a.getAttribute('href'))}));
      for(const lang of ['hi','or','bn']) {
        await choose(lang);
        const actual=await page.evaluate(()=>({name:document.querySelector('.brand-name').textContent,brandedImage:!!document.querySelector('.brand img'),text:document.querySelector('main').innerText,links:[...document.querySelectorAll('a')].map(a=>a.getAttribute('href')),placeholders:/\{\{/.test(document.documentElement.outerHTML)}));
        assert.equal(actual.name,'Dr. Ananya Rao');assert.equal(actual.brandedImage,true);assert.equal(actual.placeholders,false);assert.notEqual(actual.text,before.text);assert.deepEqual(actual.links,before.links);
      }
      await choose('en');assert.equal(await page.title(),before.title);assert.equal(await page.$eval('main',el=>el.innerText),before.text);
      record('Language round-trip and link preservation: '+(html||'home'));
    }
    await go();await choose('hi');await page.reload({waitUntil:'networkidle2'});await page.waitForFunction(()=>document.documentElement.lang==='hi');
    await page.goto(origin+'/qa-rao/privacy-policy',{waitUntil:'networkidle2'});await page.waitForFunction(()=>document.documentElement.lang==='hi');
    record('Language preference persists on reload and extensionless legal routes');
    await go('qa-long');await choose('hi');
    assert.equal(await page.$eval('.about-title',el=>el.textContent),'A custom profile heading');
    assert.equal(await page.$eval('.service-card h3',el=>el.textContent),'A different clinical service');
    assert.equal(await page.$eval('.brand-name',el=>el.textContent),'Dr. '+fixtures['qa-long'].full_name);
    record('Different doctor retains unknown text and full identity');
    for(const width of [320,375,640,641,768,1024,1200,1280,1440,1900]) {
      await page.setViewport({width,height:950});
      for(const lang of ['hi','or','bn']) {
        await choose(lang);const size=await page.evaluate(()=>({viewport:innerWidth,content:document.documentElement.scrollWidth}));
        assert.ok(size.content<=size.viewport+1,JSON.stringify(size));
        const kicker=await page.$eval('.hero-role',el=>getComputedStyle(el).fontSize);
        assert.equal(kicker,width<=640?'12.825px':'13.68px');
        const overlap=await page.evaluate(()=>{
          const elements=[document.querySelector('.site-header .brand'),document.querySelector('#openBookingBtn'),document.querySelector('.language-trigger')].filter(el=>el.getClientRects().length);
          return elements.some((el,i)=>elements.slice(i+1).some(other=>{const a=el.getBoundingClientRect(),b=other.getBoundingClientRect();return Math.min(a.right,b.right)>Math.max(a.left,b.left)+1 && Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+1;}));
        });
        assert.equal(overlap,false,'Header overlap at '+width+'px in '+lang);
      }
      if([375,768,1440].includes(width)) {
        await page.evaluate(async()=>{await Promise.all([...document.images].map(image=>{image.loading='eager';return image.decode().catch(()=>{})}));await document.fonts.ready;});
        await page.screenshot({path:path.join(artifacts,'home-'+width+'.png'),fullPage:true});
      }
    }
    record('Translated long-name layouts, hero kicker and header overlap across ten widths from 320 to 1900px');
    await page.setViewport({width:1440,height:1000});await go('qa-package');await choose('hi');
    assert.equal(await page.$eval('.brand-name',el=>el.textContent),'डॉ. मीरा शाह');
    assert.equal(await page.$eval('.service-card h3',el=>el.textContent),'hi QA Custom care');
    assert.equal(await page.$eval('.about-title',el=>el.textContent),'hi QA A custom profile heading');
    await choose('en');assert.equal(await page.$eval('.brand-name',el=>el.textContent),'Dr. Meera Shah');
    record('Per-doctor package translates custom content and restores English');
    await go();await choose('hi');await page.click('#openBookingBtn');await page.waitForSelector('#bookingModal.is-open');
    await page.$eval('#bookingForm',form=>form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
    const labels=json(path.join(site,'drafts/locales/hi.json'));
    assert.equal(await page.$eval('[data-error-for="fullName"]',el=>el.textContent),labels.booking.please_enter_your_full_name_using_letters);
    await page.click('#preferredDateText');
    const month=await page.$eval('[data-cal-title]',el=>el.textContent);assert.ok(!/January|February|March|April|May|June|July|August|September|October|November|December/.test(month));
    await page.$eval('button.booking-calendar-day:not([disabled])',el=>el.click());
    await page.waitForFunction(()=>document.querySelectorAll('#preferredTime option').length>1);
    await page.type('#fullName','Test Patient');await page.type('#email','patient@example.test');await page.type('#phone','9876543210');await page.type('#reason','A test consultation');await page.select('#preferredTime','101');
    await page.click('#consentCheckbox');await page.waitForSelector('#consentModal.is-open');
    await page.$eval('.consent-modal-dialog',el=>{el.scrollTop=el.scrollHeight;el.dispatchEvent(new Event('scroll'));});
    await page.waitForFunction(()=>!document.getElementById('consentAgreeBtn').disabled);await page.click('#consentAgreeBtn');
    await page.waitForFunction(()=>!document.getElementById('submitBtn').disabled);await page.click('#submitBtn');await page.waitForSelector('#customPopup');
    assert.ok((await page.$eval('#customPopup',el=>el.textContent)).includes('Test Patient'));
    assert.equal(await page.$eval('#popupOkBtn',el=>el.textContent),labels.booking.ok);
    assert.equal((await page.evaluate(()=>window.__qa.posts))[0].SlotId,'101');
    await page.screenshot({path:path.join(artifacts,'booking-confirmation.png')});await page.click('#popupOkBtn');
    record('Booking validation, calendar, consent and confirmation in Hindi; payload preserved');
    await page.click('#chatbotFab');await page.waitForSelector('#chatbotWindow',{visible:true});
    assert.equal(await page.$eval('#chatbotInput',el=>el.placeholder),labels.chatbot.type_your_message);
    await page.type('#chatbotInput','Hello');await page.click('#chatbotSendBtn');
    await page.waitForFunction(()=>document.querySelectorAll('.chatbot-msg.bot').length===2);
    const reply=await page.$$eval('.chatbot-msg.bot .chatbot-msg-bubble',els=>els.at(-1).textContent);assert.ok(!reply.startsWith('Thanks for your message'));
    record('Chat interface, welcome and fallback messages translate');
    await go('qa-long');await choose('en');
    await page.setViewport({width:375,height:950});await page.click('#menuToggle');
    await page.focus('.language-trigger');await page.keyboard.press('ArrowDown');await page.keyboard.press('End');await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.documentElement.lang==='bn');
    assert.equal(await page.$eval('.language-trigger',el=>el.getAttribute('aria-expanded')),'false');
    record('Mobile language picker supports keyboard selection and focus return');
    await page.setViewport({width:1440,height:1000});await go('qa-long');await choose('hi');
    blockedCatalog='/template/drafts/locales/or.json';await page.select('#siteLanguage','or');
    await page.waitForFunction(()=>document.getElementById('languageStatus').textContent.length>0);
    assert.equal(await page.$eval('html',el=>el.lang),'hi');
    assert.equal(await page.$eval('#siteLanguage',el=>el.value),'hi');
    blockedCatalog=null;await choose('or');
    record('Missing catalog keeps the current language and retry succeeds');
    await go('qa-rao');
    await page.evaluate(()=>{const select=document.getElementById('siteLanguage');for(const value of ['hi','en']){select.value=value;select.dispatchEvent(new Event('change',{bubbles:true}));}});
    await new Promise(resolve=>setTimeout(resolve,250));
    assert.equal(await page.$eval('html',el=>el.lang),'en');
    record('Rapid switching keeps the most recent language selection');
    assert.deepEqual(errors,[]);
    assert.ok(!requests.some(url=>/translation.googleapis.com|translate.googleapis.com/.test(url)));
    record('No page exceptions and no Google Translation requests');
    writeJSON(path.join(artifacts,'external-resources.json'),{failed,consoleErrors});
  } finally { await browser.close();await new Promise(resolve=>server.close(resolve));writeJSON(path.join(artifacts,'results.json'),results); }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
