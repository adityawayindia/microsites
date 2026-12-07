const parameterizedFolder = require('./parameterized-folder.cjs');
const fs=require("node:fs"), path=require("node:path"), os=require("node:os"), http=require("node:http"), assert=require("node:assert/strict");
const toolsDir=path.join(os.tmpdir(),"digidr-gmed20-tools/node_modules");
const Mustache=require(path.join(toolsDir,"mustache"));
const {chromium}=require("C:/Users/Lenovo/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core");
const [num,kind,scope="all"]=process.argv.slice(2);
if(!["35","36","37","38"].includes(num)||!["base","param"].includes(kind)) throw Error("Use 35, 36, 37 or 38; base or param");
const param=kind==="param", name="microsite-dentist-"+num+"-"+(Number(num)<37?"male":"female"), source=path.resolve("Dentist",name), folder=param ? parameterizedFolder(source) : source;
if(!fs.existsSync(path.join(folder,"index.html"))) throw Error("Site HTML not available");
const fontRequests=[];const out=path.resolve("artifacts/dentist-35-38-v4",num+"-"+kind),results=[],errors=[],failed=[],statusErrors=[],requests=[],payloads=[],screenshots=[];
fs.mkdirSync(out,{recursive:true});
const mime={".html":"text/html; charset=utf-8",".css":"text/css",".js":"application/javascript",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".svg":"image/svg+xml",".png":"image/png",".woff2":"font/woff2",".gif":"image/gif"};
const homeTemplate=fs.readFileSync(path.join(folder,"index.html"),"utf8"), homeSource=fs.readFileSync(path.join(source,"index.html"),"utf8");
const hc=(homeSource.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)||[])[1]||"", docName=hc.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim().replace(/^Dr\.?\s*/i,"");
const images=fs.readdirSync(path.join(source,"assets")).filter(f=>/\.(?:avif|png|jpe?g|webp)$/i.test(f));
const img=(name,backup)=>images.includes(name)?name:images.find(f=>backup.test(f))||images[0];
const portrait=img("doctor.jpg",/doctor|portrait/i), hero=img("about.jpg",/about/i);
const local=f=>"/media/"+encodeURIComponent(f);
let overrides={},modes={online:true,offline:true},feed=[],reject=false;
function fixture(){
 const d={full_name:docName,speciality:"Dentist",awards:"BDS",education:"Continuing dental education",introduction:"At your first Dentist consultation we discuss your health history, your current medicines and your questions. Bring previous reports and a list of medicines or supplements. ".repeat(4),profile:local(portrait),ogimage:local(hero),languages:"English, Hindi, Urdu",languages_count:3,practising_since:"2012",consultation_modes_count:2,mci:"QA-DENTAL",council:"Fixture Council",fellowship:"",hasFellowship:false,hasmic:true,clinicname:"Orchid Dentist",address:"42 Sample Road",city:"Lucknow",district:"Lucknow",state:"Uttar Pradesh",pincode:"226001",email:"clinic@example.test",phone:"9876543210",code:"91",whatsapp:"8765432109",hasWhatsapp:true,noWhatsapp:false,slug:"qa-dentist-"+num,path:"/static",userid:"qa-dentist-"+num,micrositeId:"qa-dentist-"+num,googleanalyticsid:"G-QADENTAL",date:"4 December 2026",has_banner:false,banner_src:local(hero),banner_src_mobile:local(hero),banner_alt:"Clinic hours",banner_start:"2020-01-01",banner_end:"2099-12-31",services:["Consultation","Review of records","Dental assessment","Follow-up"].map(title=>({title,description:"Review the questions you want to discuss with the dentist."})),images:images.filter(f=>/^gallery/i.test(f)).slice(0,3).map(f=>({image:local(f)})),hasdoctorfaq:true,doctorfaq:[{faqquestion:"What should I bring?",faqanswer:"Bring relevant records and your medicine list."},{faqquestion:"How do I arrange follow-up?",faqanswer:"Ask the clinic during the appointment."}],hasresearchpaper:false,hasdoctoryoutube:false};
 for(const m of homeTemplate.matchAll(/\{\{#((?:has|no)[A-Za-z_0-9]+)\}\}/g)) if(!(m[1] in d))d[m[1]]=m[1].startsWith("no");
 return {...d,...overrides};
}
const server=http.createServer((req,res)=>{try{let p=decodeURIComponent(new URL(req.url,"http://localhost").pathname),content,ext;
if(p.startsWith("/media/")){let f=path.join(source,"assets",path.basename(p));content=fs.readFileSync(f);ext=path.extname(f)}
else {let rel=p.replace(/^\/(qa-dentist-(?:35|36|37|38)|static)\/?/,"").replace(/^\//,"")||"index.html";
if(["privacy-policy","terms-of-service","myth-busters","index"].includes(rel))rel+=".html";
const f=path.resolve(folder,rel);if(!f.startsWith(folder+path.sep))throw Error("path");
ext=path.extname(f);content=fs.readFileSync(f);if(param&&ext===".html")content=Mustache.render(content.toString(),fixture());if(!param&&["all","interactions"].includes(scope)&&ext===".html")content=content.toString().replace(/data-userid=""/g,'data-userid="qa-source-doctor"');}
res.writeHead(200,{"Content-Type":mime[ext]||"application/octet-stream","Cache-Control":"no-store"}).end(content);
}catch{res.writeHead(404).end("Missing")}});
const capture=async(p,label,full=false)=>{const file=label+".jpg";await p.screenshot({path:path.join(out,file),type:"jpeg",quality:78,fullPage:full,animations:"disabled",timeout:20000});screenshots.push(file);};
const record=async(label,fn)=>{try{const evidence=await fn();results.push({check:label,status:"PASS",evidence}); console.log("PASS",label)}catch(e){results.push({check:label,status:"FAIL",detail:e.message.slice(0,900)});console.log("FAIL",label,e.message.slice(0,350));}};
let base,url;
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function report(){fs.writeFileSync(path.join(out,"browser-"+scope+".json"),JSON.stringify({date:new Date().toISOString().slice(0,10),variant:kind,browser:"Google Chrome headless via Playwright",fixture:"Synthetic Mustache fields and a source-only synthetic doctor ID in the interaction run; API reads/writes, chat and Facebook SDK intercepted. No bookings sent to a practice. Third-party font/style libraries loaded normally.",screenshots,results,fontRequests,consoleErrors:errors,failedRequests:failed,badResponses:statusErrors,apiRequests:requests,submittedPayloads:payloads},null,2));}
async function run(){
 await new Promise((ok,fail)=>{server.on("error",fail);server.listen(0,"127.0.0.1",ok)});base="http://127.0.0.1:"+server.address().port;url=base+(param?"/qa-dentist-"+num+"/":"/index.html");
 const browser=await chromium.launch({channel:"chrome",headless:true,args:["--no-sandbox","--disable-background-networking","--disable-gpu","--no-first-run"]});
 try{const context=await browser.newContext({viewport:{width:1440,height:900},ignoreHTTPSErrors:true});
 const page=await context.newPage();page.setDefaultTimeout(9000);
 page.on("pageerror",e=>errors.push(String(e)));page.on("console",m=>{if(m.type()==="error")errors.push(m.text()+" "+m.location().url)});page.on("requestfailed",r=>{if(r.failure()?.errorText!=="net::ERR_ABORTED")failed.push({url:r.url(),error:r.failure()?.errorText})});page.on("response",r=>{if(r.request().resourceType()==="font")fontRequests.push({url:r.url(),status:r.status()});if(r.status()>=400)statusErrors.push({code:r.status(),url:r.url()})});
 await context.route("**/*",async route=>{const r=route.request(),u=new URL(r.url()),h=u.hostname;
 if(h==="127.0.0.1")return route.continue();
 if(/googletagmanager|google-analytics|clarity\.ms/.test(h))return route.fulfill({status:200,contentType:"application/javascript",body:""});
 if(h==="storage.googleapis.com"){const asset=path.basename(u.pathname);const cand=[path.join(source,"assets",asset),path.join(folder,"assets",asset)];const f=cand.find(fs.existsSync);if(f)return route.fulfill({path:f,contentType:mime[path.extname(f)]});}
 if(h==="connect.facebook.net")return route.fulfill({status:200,contentType:"application/javascript",body:"window.FB={init(){},Event:{subscribe(){}},XFBML:{parse(root){root.querySelectorAll('.fb-post').forEach(el=>{const frame=document.createElement('iframe');frame.title='Facebook SDK fixture';frame.srcdoc='<p>Sample practice post</p>';el.append(frame);});}}};window.fbAsyncInit?.();"});
 if(h==="digidrapi.digidr.app"||/\/api\//i.test(u.pathname)&&h.includes("digidr")){
 let data={},status=200;const key=u.pathname.toLowerCase();requests.push({method:r.method(),path:u.pathname});
 if(key.includes("getappointment"))data=modes;else if(key.includes("getavailabledays"))data=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];else if(key.includes("getslots"))data=[{id:101,label:"10:00 AM - 10:30 AM"},{id:102,label:"11:00 AM - 11:30 AM"}];else if(key.includes("patient_appointment")){const payload=r.postData()||"";payloads.push(payload);data={success:!reject,data:{type:payload.includes("online")?"online":"offline",meetLink:"https://meet.example.test/fixture"}};status=reject?503:200;}else if(key.includes("micrositechat")) data={reply:"Your Dentist appointment question has been received."};else if(key.includes("/visit"))data={visitorCount:271};else if(key.includes("micrositesocialfeed"))data=feed;
 return route.fulfill({status,headers:{"Access-Control-Allow-Origin":"*","Content-Type":"application/json"},body:JSON.stringify(data)});}
 return route.continue();});
 async function go(route=url){await page.goto(route,{waitUntil:"domcontentloaded",timeout:35000});await page.evaluate(async()=>{await Promise.race([document.fonts.ready,new Promise(x=>setTimeout(x,3500))]);await Promise.all([...document.images].filter(img=>img.currentSrc||img.src).map(async img=>{if(img.loading==="lazy")img.loading="eager";await Promise.race([img.decode().catch(()=>{}),new Promise(x=>setTimeout(x,2500))])}));});await wait(250);}
 const widths=[320,375,768,1024,1440,1900];
 if(scope==="all"||scope==="layout"){for(const part of ["index","privacy-policy","terms-of-service","myth-busters"]){const dest=part==="index"?url:base+(param?"/qa-dentist-"+num+"/"+part:"/"+part+".html");
 await go(dest);
 for(const w of widths){await page.setViewportSize({width:w,height:w<600?820:950});if(part==="index"){const counters=page.locator("[data-counter]");if(await counters.count()){await counters.first().scrollIntoViewIfNeeded();await wait(1520);await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));}}await wait(110);
 await record(part+" layout "+w,async()=>{await capture(page,part+"-"+w,true);
 if(part==="index"&&[375,768,1440].includes(w)){await page.evaluate(()=>document.querySelector(".myths-peek-close")?.click());for(const selector of [".hero-section","#about","#services","#visit-notes","#contact-us","#gallery","#faq",".site-footer"]){if(await page.locator(selector).count()){await page.locator(selector).screenshot({path:path.join(out,selector.replace(/[.#]/g,"")+"-"+w+".jpg"),type:"jpeg",quality:82,animations:"disabled"});}}await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));}
 const metrics=await page.evaluate(()=>({width:innerWidth,doc:document.documentElement.scrollWidth,h1:(document.querySelector("h1") || document.querySelector("digidr-dentist-myths")?.shadowRoot?.querySelector("h1"))?.textContent,placeholders:/\{\{/.test(document.body.innerText),broken:[...document.images].filter(i=>i.getClientRects().length&&(i.currentSrc||i.getAttribute("src"))&&i.complete&&!i.naturalWidth).map(i=>i.currentSrc||i.src),portrait:[...document.querySelectorAll("main img")].filter(i=>/doctor|portrait/.test((i.className||"")+" "+i.src)).slice(0,1).map(i=>({w:i.clientWidth,h:i.clientHeight})),sections:[...document.querySelectorAll("main section")].filter(x=>x.getClientRects().length).map(x=>x.id)}));
 assert(metrics.doc<=w+1,JSON.stringify(metrics));assert(!metrics.broken.length,JSON.stringify(metrics.broken));assert(!metrics.placeholders);assert(metrics.h1);return metrics;
 });}
 }
 await go();await page.setViewportSize({width:1440,height:900});
 await record("axe WCAG 2A and AA homepage",async()=>{await page.addScriptTag({path:path.join(toolsDir,"axe-core/axe.min.js")});const res=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa"]}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({locator:n.target,summary:n.failureSummary}))}))}});fs.writeFileSync(path.join(out,"axe-home.json"),JSON.stringify(res,null,2));assert.equal(res.violations.length,0,res.violations.map(v=>v.id).join(", "));return res.passes;});
 }
 if(scope==="all"||scope==="interactions"){await go();
 function loc(s){return page.locator(s).first();}
 async function click(s){await loc(s).click();}
 async function openBook(){await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));await click("#openBookingBtn");await page.waitForSelector("#bookingModal.is-open");}
 for(const type of ["offline","online"]){await record(type+" validation, consent, submit and confirmation",async()=>{
 await page.setViewportSize({width:type==="online"?375:1440,height:type==="online"?820:950});await go();await openBook();if(type==="online")await click("#onlineConsultTab");
 await capture(page,"booking-"+type);
 const baseline=payloads.length;await page.locator("#bookingForm").evaluate(f=>f.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true})));await wait(80);assert.equal(payloads.length,baseline);
 const invalid=await page.locator(".booking-error").evaluateAll(a=>a.filter(x=>x.textContent.trim()).length);assert(invalid>0,"No field validation errors");
 await loc("#fullName").fill("Sample Patient");await loc("#phone").fill("9876543210");await loc("#email").fill("patient@example.test");await loc("#reason").fill("Dentist consultation fixture.");
 await click("#preferredDateText");await page.locator("button.booking-calendar-day:not([disabled])").first().click();
 await page.waitForFunction(()=>document.querySelectorAll("#preferredTime option").length>1);await loc("#preferredTime").selectOption(type==="online"?"102":"101");
 await click("#consentCheckbox");await page.waitForSelector("#consentModal.is-open");
 const initiallyDisabled=await loc("#consentAgreeBtn").isDisabled();assert(initiallyDisabled,"Consent gate starts enabled");await capture(page,"consent-"+type);
 await loc(".consent-modal-dialog").evaluate(e=>{e.scrollTop=e.scrollHeight;e.dispatchEvent(new Event("scroll"))});await page.waitForFunction(()=>!document.getElementById("consentAgreeBtn").disabled);await click("#consentAgreeBtn");
 await click("#submitBtn");const confirm=loc("#customPopup");await confirm.waitFor({state:"visible"});await capture(page,"confirmation-"+type);
 assert.equal(payloads.length,baseline+1);assert(payloads.at(-1).includes(type),"Wrong mode in payload");const text=await confirm.innerText();await click("#popupOkBtn");return {invalidFields:invalid,consentInitiallyDisabled:initiallyDisabled,confirmation:text};});}
 await record("FAQ, Gallery, social, navigation and profile rail",async()=>{await page.setViewportSize({width:375,height:820});await go();assert(await loc("#faq").count());await page.locator(".faq-question").nth(1).click();assert.equal(await page.locator(".faq-question").nth(1).getAttribute("aria-expanded"),"true");await page.locator(".gallery-item").first().click();await page.waitForSelector("#galleryLightbox.is-open");const photo=loc("#galleryLightbox img");const initial=await photo.getAttribute("src");await page.keyboard.press("ArrowRight");await wait(160);assert.notEqual(await photo.getAttribute("src"),initial);await capture(page,"gallery-lightbox");await page.keyboard.press("ArrowLeft");await wait(160);assert.equal(await photo.getAttribute("src"),initial);await page.keyboard.press("Escape");await page.waitForFunction(()=>!document.querySelector("#galleryLightbox")?.classList.contains("is-open"));await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));await click("#menuToggle");await capture(page,"mobile-menu");await page.locator("#mainNav a[href$='#contact-us']").first().click();assert(!new URL(page.url()).hash);assert(await page.locator("[data-side-rail] .share-action").count()===3);return {faq:await page.locator(".faq-question").count(),images:await page.locator(".gallery-item").count()};});
 await record("Chat panel, phone landscape and chat reply",async()=>{await go();await page.setViewportSize({width:375,height:820});await click("#chatbotFab");await page.waitForSelector("#chatbotFabWrap.is-open");await wait(320);await loc("#chatbotInput").fill("How can I book?");await click("#chatbotSendBtn");await page.waitForFunction(()=>document.querySelector("#chatbotMessages")?.textContent.includes("Dentist appointment question"));await capture(page,"chatbot-mobile");await page.setViewportSize({width:844,height:390});await wait(150);await capture(page,"chatbot-landscape");const b=await loc("#chatbotWindow").boundingBox();assert(b&&b.x>=0&&b.y>=0&&b.x+b.width<=845&&b.y+b.height<=391,JSON.stringify(b));return b;});
 await record("GA4 and Clarity callbacks on booking and consent",async()=>{await page.setViewportSize({width:1440,height:950});await go();await page.evaluate(()=>{window.qaAnalytics=[];window.gtag=(...args)=>window.qaAnalytics.push(["ga",...args]);window.clarity=(...args)=>window.qaAnalytics.push(["clarity",...args]);});await openBook();await click("#consentCheckbox");const analytics=await page.evaluate(()=>window.qaAnalytics);for(const channel of ["ga","clarity"])assert(analytics.some(entry=>entry[0]===channel&&entry[1]==="event"&&entry[2]==="book_appointment_click"),channel+" booking event missing");return analytics.filter(e=>e[1]==="event");});
 await record("Footer consistency, contacts, legal Back",async()=>{const footers=[];for(const part of ["index","privacy-policy","terms-of-service"]){await go(part==="index"?url:base+(param?"/qa-dentist-"+num+"/"+part:"/"+part+".html"));const current=await loc("footer.site-footer").evaluate(e=>({text:e.innerText.replace(/\s+/g," ").trim(),aria:[...e.querySelectorAll("a")].map(a=>a.getAttribute("aria-label")||a.textContent.trim()),disclaimer:getComputedStyle(e.querySelector(".footer-disclaimer")).fontSize}));assert(Math.abs(parseFloat(current.disclaimer)-11.97)<0.01,"Incorrect disclaimer size "+current.disclaimer);footers.push(current);if(part!=="index")assert(await loc(".blog-detail-back-link").isVisible());}assert.deepEqual(footers[1],footers[0]);assert.deepEqual(footers[2],footers[0]);return {links:footers[0].aria};});
 if(param){
 await record("Articles, video lists, escaped FAQs and optional titles",async()=>{overrides={hasresearchpaper:true,researchpaper:[{title:"Dentist consultation & history",journal:"A fixture journal",year:"2026",link:"https://example.test/paper"},{title:"Title only"},{title:""}],hasdoctoryoutube:true,doctoryoutube:Array.from({length:6},(_,i)=>({youtubevideoid:"M7lc1UVf-VE",youtubetitle:"QA clinic video "+(i+1),youtubedescription:"Information supplied by the practice",youtubethumbnail:"https://storage.googleapis.com/digidr/microsites/qa-dentist-"+num+"/assets/"+hero})),doctorfaq:[{faqquestion:"Question & <literal text>?",faqanswer:"An answer <plain>."},{faqquestion:"",faqanswer:"Incomplete"}]};await go();assert.equal(await page.locator(".research-item").count(),2);assert.equal(await loc(".faq-question span").innerText(),"Question & <literal text>?");assert.equal(await page.locator(".faq-item").count(),1);assert.equal(await page.locator(".video-widget:not([hidden])").count(),3);await click(".video-toggle");assert.equal(await page.locator(".video-widget:not([hidden])").count(),6);await click(".video-toggle");assert.equal(await page.locator(".video-widget:not([hidden])").count(),3);overrides={};});
 }

 if(param){
 await record("Disabled flag, active, expired and future banner",async()=>{overrides={has_banner:false};await go();assert.equal(await page.locator("#digidrBannerModule").count(),0,"False campaign flag still renders a configured banner");overrides={has_banner:true};await go();assert(await loc("#digidrBannerModule").isVisible(),"Active campaign hidden");await capture(page,"banner-active");overrides.banner_end="2020-01-01";await go();assert(!await loc("#digidrBannerModule").isVisible());overrides={has_banner:true,banner_start:"2099-01-01",banner_end:"2099-12-31"};await go();assert(!await loc("#digidrBannerModule").isVisible());overrides={};});
 await record("Inactive, populated Facebook feed and responsive controls",async()=>{overrides={};feed=[];await page.setViewportSize({width:375,height:820});await go();assert(!await loc("#social-media").isVisible());feed={success:true,feeds:[{platform:"facebook",accountName:"QA Practice",posts:Array.from({length:5},(_,i)=>({permalink:"https://www.facebook.com/permalink.php?story_fbid="+i+"&id=123",createdAt:new Date().toISOString(),message:"Dentist practice notice #DigiDr"}))}]};await go();await page.waitForSelector(".social-post-card:not(.is-placeholder)");assert.equal(await page.locator(".social-post-card:not(.is-placeholder)").count(),5);await loc(".social-carousel-next").click();await capture(page,"facebook-populated");feed=[];});
 await record("Mode combinations and missing sections",async()=>{feed=[];for(const [online,offline] of [[true,true],[true,false],[false,true],[false,false]]){modes={online,offline};await go();assert.equal(await loc('[data-consultation-mode="online"]').isVisible(),online);assert.equal(await loc('[data-consultation-mode="offline"]').isVisible(),offline);}modes={online:true,offline:true};overrides={images:[],doctorfaq:[],hasdoctorfaq:false};await go();assert.equal(await page.locator("#gallery,#faq").count(),0);overrides={};});
 await record("Long doctor profile reflows",async()=>{overrides={full_name:"ChandrasekharanVenkataramanSubramanian Narayanaswamy Krishnamurthy",speciality:"Dentist and Comprehensive Follow-up Consultation",email:"longcontactaddresswithmanycharacters@clinic.example.test"};await go();for(const w of [320,375,768,1024,1200,1210,1440]){await page.setViewportSize({width:w,height:850});await wait(60);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1 && [...document.querySelectorAll(".brand-name")].every(x=>getComputedStyle(x).textOverflow!=="ellipsis"&&x.scrollWidth<=x.clientWidth+1)),"Long name at "+w);}overrides={};});
 }
 }
 if(scope==="extras"){
 await page.setViewportSize({width:320,height:820});await go();await wait(1900);await capture(page,"index-320",true);
 await record("Delayed appearance, visual evidence for action states",async()=>{for(const width of [320,375,768,1024,1440,1900]){await page.setViewportSize({width,height:width<600?820:950});await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));await wait(100);await capture(page,"hero-"+width);}return "Captured settled hero counters, doctor portrait and top controls.";});
 await record("Contact and rail destinations sync; share clipboard fallback",async()=>{await page.setViewportSize({width:375,height:820});await go();const call=page.locator("[data-profile-call]"),wa=page.locator("[data-side-rail] .whatsapp-share");assert(await call.count());assert(await wa.count());const sr=page.locator("[data-profile-share-status]");const isHiddenStatus=()=>sr.evaluate(el=>el.matches(":empty")&&getComputedStyle(el).clipPath!=="none");assert(await isHiddenStatus(),"Empty status pill visible before copying");if(param){assert((await call.getAttribute("href")).includes("9876543210"));assert((await wa.getAttribute("href")).includes("8765432109"));}
 await page.evaluate(()=>{Object.defineProperty(navigator,"share",{value:undefined,configurable:true});Object.defineProperty(navigator,"clipboard",{value:{writeText:async t=>{window.__sharedUrl=t}},configurable:true});});await page.locator("[data-profile-share]").click();await page.waitForFunction(()=>!!window.__sharedUrl);const shared=await page.evaluate(()=>window.__sharedUrl);assert(new URL(shared).protocol.startsWith("http"));if(param)assert.equal(shared,"https://digidr.app/qa-dentist-"+num);const button=page.locator("[data-profile-share]"),status=page.locator("[data-profile-share-status]");assert((await button.getAttribute("class")).includes("is-copied"));assert.equal(await status.textContent(),"Profile link copied.");assert.equal(await status.evaluate(el=>getComputedStyle(el).clipPath),"none");await capture(page,"share-copied-mobile");await page.waitForFunction(()=>!document.querySelector("[data-profile-share]").classList.contains("is-copied")&&!document.querySelector("[data-profile-share-status]").textContent,{timeout:3500});assert(await isHiddenStatus(),"Cleared status still visible");return {dial:await call.getAttribute("href"),chat:await wa.getAttribute("href"),beforeCopy:"visually hidden",copy:"message and clipboard check visible",afterReset:"visually hidden"};});
 await record("Upload handling, consent dismissal, desktop info and reduced viewport",async()=>{await page.setViewportSize({width:1440,height:950});await go();await page.locator("#openBookingBtn").click();await page.waitForSelector("#bookingModal.is-open");await page.locator("#onlineConsultTab").click();await page.locator("#clinicVisitTab").focus();await page.locator("#onlineConsultTab").focus();await wait(100);assert(await page.locator(".booking-tab-tip").isVisible(),"Online info tooltip hidden on focus");await page.locator("#fullName").fill("Sample Patient");const input=page.locator("#report"),uploadError=page.locator("[data-error-for=report]");for(const [fileName,mimeType,size,expect] of [["sample.txt","text/plain",12,"PDF"],["large.pdf","application/pdf",5*1024*1024+1,"5 MB"]]){await input.setInputFiles({name:fileName,mimeType,buffer:Buffer.alloc(size)});await page.waitForFunction(([expect])=>document.querySelector("[data-error-for=report]").textContent.includes(expect),[expect]);assert.equal(await input.evaluate(e=>e.files.length),0);}await page.locator("#report").setInputFiles({name:"sample-report.pdf",mimeType:"application/pdf",buffer:Buffer.from("%PDF-1.4\nPDF test report\n%%EOF")});await page.waitForFunction(()=>document.querySelector("#filePreview")?.textContent.includes("sample-report.pdf"));await page.locator("#consentCheckbox").click();await page.locator("#consentModalClose").click();assert.equal(await page.locator("#fullName").inputValue(),"Sample Patient");assert.equal(await page.locator("#consentCheckbox").isChecked(),false);await page.setViewportSize({width:375,height:460});await page.locator("#reason").focus();await capture(page,"booking-reduced-viewport");await page.keyboard.press("Escape");await page.waitForFunction(()=>!document.querySelector("#bookingModal").classList.contains("is-open"));await wait(260);await page.locator("#chatbotFab").click();await page.locator("#chatbotInput").focus();await wait(300);await capture(page,"chat-reduced-viewport");return "Chromium simulated reduced phone viewport with focused text field. Native phone keyboard not emulated.";});
 if(param){await record("Missing social numbers and fellowship remove only missing content",async()=>{overrides={phone:"",code:"",hasWhatsapp:false,noWhatsapp:true,whatsapp:"",hasFellowship:false,fellowship:"",hasmic:false,mci:"",email:""};await go();assert.equal(await page.locator("[data-profile-call]").getAttribute("href"),null);assert.equal(await page.locator("[data-side-rail] .whatsapp-share").getAttribute("href"),null);assert.equal(await page.locator("[data-hero-fellowship]:visible").count(),0);assert.equal(await page.locator("#bookingForm").count(),1);overrides={};});}
 }


 if(scope==="typography"){
  const cases=[],missing=[],mismatches=[],binding={};const small=640,scale=.855,clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));const indicator=w=>w<=480?16:w<=1200?17:18;
  const roles=[
   ["home","hero name",".hero-section h1",w=>clamp(32+.03*w,44,72)],["home","doctor specialty",".hero-role",w=>clamp(w*.025,30,40)],
   ["home","header name",".navbar .brand-name",indicator],["home","header role",".navbar .brand-role",w=>w<=480?14:w<=1200?15:18],["home","header CTA","#openBookingBtn",w=>w<=480?13:w<=1200?15:18],
   ["home","nav link","#mainNav a",()=>18],["home","profile detail",".hero-credentials",()=>18],["home","hero CTA",".hero-actions .cta-btn",()=>18],["home","stat number","[data-practising-since]",w=>w<=640?30:36],["home","mode name","[data-consultation-mode] strong",w=>clamp(w*.02,22,26)],["home","stat label",".hero-stat-box>span",()=>18],
   ["home","section kicker",".section-kicker",()=>18],["home","section title","#about h2, #services h2",w=>w<=640?31:38],["home","about introduction",".about-lede",w=>w<=640?22:24],["home","body text",".service-card p",()=>18],["home","service name",".service-card h3",w=>w<=640?23:24],
   ["home","feature heading",".principle h3,.feature-row h3,.feature-list h3,.contact-box h3,.contact-card h3",w=>w<=640?22:23],["home","FAQ question",".faq-question",w=>w<=640?21:23],
   ["home","footer heading","footer h4",()=>20],["home","footer disclaimer",".footer-disclaimer",()=>14],["home","chat input","#chatbotInput",()=>16],["home","chat footer",".chatbot-footer,.chatbot-footnote",w=>w>=769?14:16],
   ["home","booking field","#fullName",()=>16],["home","booking label",".booking-field label",()=>16],["home","booking error",".booking-error",()=>16],["home","booking tab","#clinicVisitTab",()=>16],["home","upload",".booking-upload-btn",()=>18],["home","submit","#submitBtn",()=>18],["home","consent title",".consent-modal-dialog h2,.consent-modal-dialog h3",w=>w<=640?22:26],["home","consent paragraph",".consent-modal-dialog p",()=>18],["home","consent agreement","#consentAgreeBtn",()=>18],
   ["home","confirmation heading","#customPopup h2,#customPopup h3",()=>22],["home","confirmation action","#popupOkBtn",()=>16],["home","publication title",".research-item .research-title,.research-item h3",w=>w<=640?21:22],["home","video title",".video-widget h3,.video-widget h4,.video-title",w=>clamp(.0155*w,18,22)/scale],
   ["legal","legal heading",".legal-article h1,main h1",()=>36],["legal","legal subheading",".legal-article h2",w=>w<=768?19:22],["legal","legal text",".legal-article p",()=>18],["legal","bottom disclaimer",".footer-disclaimer",()=>14]
  ];
  if(param)overrides={hasresearchpaper:true,researchpaper:[{title:"Fixture title",journal:"Sample",year:"2026",link:"https://example.test/research"}],hasdoctoryoutube:true,doctoryoutube:[{youtubevideoid:"M7lc1UVf-VE",youtubetitle:"Dentist information",youtubedescription:"Patient information",youtubethumbnail:"https://storage.googleapis.com/digidr/microsites/qa-dentist-"+num+"/assets/"+hero}]};
  for(const [pagename,uri] of [["home",url],["legal",base+(param?"/qa-dentist-"+num+"/privacy-policy":"/privacy-policy.html")]]){
   await go(uri);
   for(const width of [320,375,479,480,481,639,640,641,767,768,769,1024,1199,1200,1201,1440,1900]){
    await page.setViewportSize({width,height:width<600?820:950});
    const applicable=roles.filter(r=>r[0]===pagename);
    const computed=await page.evaluate(rows=>rows.map(selector=>{const e=document.querySelector(selector);return e?parseFloat(getComputedStyle(e).fontSize):null}),applicable.map(r=>r[2]));
    for(let i=0;i<applicable.length;i++){const [pageName,role,selector,expectedFn]=applicable[i],actual=computed[i],expected=+(expectedFn(width)*scale).toFixed(5);if(actual===null){if(!missing.includes(role))missing.push(role);continue;}const pass=Math.abs(actual-expected)<=.011;const row={page:pageName,width,role,selector,expected,actual,pass};cases.push(row);if(!pass)mismatches.push(row);}
   }
  }
  fs.writeFileSync(path.join(out,"font-sizes.json"),JSON.stringify({fixture:"Standard responsive type scale from current AGENTS �0.2; hidden modal elements use computed CSS. Optional missing selectors listed separately.",cases,missing,mismatches},null,2));
  await record("Standard computed font sizes at audit widths and breakpoint neighbors",async()=>{assert.equal(mismatches.length,0,[...new Set(mismatches.map(m=>m.role+" "+m.width+"px "+m.actual+"/"+m.expected))].slice(0,7).join(", "));return {count:cases.length,optionalMissing:missing};});
 }
 if(scope==="config"){
  if(param){
   await record("Service records in order at four counts and three widths",async()=>{for(const count of [4,5,6,7]){overrides={services:Array.from({length:count},(_,i)=>({title:"Assessment "+(i+1),description:i===count-1?"Discuss changes in symptoms, previous investigations and treatment with your doctor. ".repeat(5):"Discuss your symptoms at the appointment."}))};await go();for(const width of [320,768,1440]){await page.setViewportSize({width,height:900});const cards=await page.locator(".service-card h3").allTextContents();assert.equal(cards.length,count);assert.equal(cards.at(-1).trim(),"Assessment "+count);const narrowest=await page.locator(".service-card h3").evaluateAll(items=>Math.min(...items.map(e=>e.getBoundingClientRect().width)));assert(narrowest>=110,"Text column "+narrowest+"px wide at "+width+"px, "+count+" services");assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));}}overrides={};});
   await record("Enabled and disabled rail contacts remain independent",async()=>{for(const [phone,wa] of [[true,false],[false,true],[false,false],[true,true]]){overrides={code:phone?"44":"",phone:phone?"2079460123":"",hasWhatsapp:wa,noWhatsapp:!wa,whatsapp:wa?"9123456789":""};await go();const call=page.locator("[data-profile-call]"),whatsapp=page.locator("[data-side-rail] .whatsapp-share");assert.equal(await call.getAttribute("href"),phone?"tel:+442079460123":null);assert.equal(await whatsapp.getAttribute("href"),wa?"https://wa.me/919123456789":null);if(!phone)assert.equal(await call.getAttribute("aria-disabled"),"true");if(!wa)assert.equal(await whatsapp.getAttribute("aria-disabled"),"true");}overrides={};});
  }
  await record("Gallery opens every image in supplied order with pointer and keyboard",async()=>{await page.setViewportSize({width:375,height:820});await go();const items=page.locator(".gallery-item"),count=await items.count();assert.equal(count,3);for(let i=0;i<count;i++){const item=items.nth(i);await item.scrollIntoViewIfNeeded();const expected=await item.locator("img").evaluate(el=>el.currentSrc||el.src);await item.locator("img").focus();await page.keyboard.press("Enter");await page.waitForSelector("#galleryLightbox.is-open");assert.equal(await page.locator("#galleryLightboxImage").evaluate(el=>el.currentSrc||el.src),expected);if(i===1)await capture(page,"gallery-lightbox");await page.keyboard.press("Escape");}return count;});
  for(const [part,uri] of [["home",url],["privacy",base+(param?"/qa-dentist-"+num+"/privacy-policy":"/privacy-policy.html")],["terms",base+(param?"/qa-dentist-"+num+"/terms-of-service":"/terms-of-service.html")]]){await go(uri);await page.setViewportSize({width:375,height:820});await record(part+" mobile WCAG 2.1 A/AA accessibility scan",async()=>{await page.addScriptTag({path:path.join(toolsDir,"axe-core/axe.min.js")});const result=await page.evaluate(async()=>{const scan=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}});return {passes:scan.passes.length,violations:scan.violations.map(r=>({id:r.id,nodes:r.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))};});fs.writeFileSync(path.join(out,"axe-mobile-"+part+".json"),JSON.stringify(result,null,2));assert.equal(result.violations.length,0,result.violations.map(r=>r.id).join(","));return result.passes;});}
  await record("Quarter turn and reduced-motion page remain operable",async()=>{await page.emulateMedia({reducedMotion:"reduce"});await page.setViewportSize({width:844,height:390});await go();await capture(page,"home-phone-landscape");await page.locator("#openBookingBtn").click();await page.waitForSelector("#bookingModal.is-open");await capture(page,"booking-phone-landscape");const box=await page.locator("#bookingModal .booking-modal-dialog").boundingBox();assert(box.y>=0&&box.y+box.height<=393);return box;});
 } if(scope==="polish"){
  const metrics=[];
  await record("Eight hero social controls fit in two rows of four on phones",async()=>{for(const [width,height] of [[320,820],[375,820],[450,850]]){await page.setViewportSize({width,height});await go();const icons=page.locator(".hero-section .social-links .social");const rows=await icons.evaluateAll(list=>{const groups={};for(const el of list){const row=Math.round(el.getBoundingClientRect().top);groups[row]=(groups[row]||0)+1;}return Object.values(groups);});assert.deepEqual(rows,[4,4],width+"px social rows: "+rows);metrics.push({width,rows});if(width===450)continue;const ctr=page.locator("[data-counter]").first();await ctr.scrollIntoViewIfNeeded();await wait(1550);await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));await wait(100);await capture(page,"index-"+width,true);await capture(page,"hero-"+width);await icons.first().scrollIntoViewIfNeeded();await wait(180);await capture(page,"socials-"+width);}for(const w of [320,375,768,1024,1440,1900]){await page.setViewportSize({width:w,height:w<600?820:950});const y=await page.locator("[data-consultation-mode]").evaluateAll(items=>items.map(e=>e.getBoundingClientRect().y));assert(y[1]>y[0]+5,"Offline needs the next line at "+w);metrics.push({width:w,onlineY:y[0],offlineY:y[1]});await page.locator("[data-counter]").first().scrollIntoViewIfNeeded();await wait(1650);await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));await wait(120);await capture(page,"hero-"+w);if(w>=768)await capture(page,"index-"+w,true);}return metrics;});
 }


 if(scope==="myths"){
  await page.setViewportSize({width:1440,height:950});await go();
  await record("Bottom invitation reveal, attached hover edge and dismissal",async()=>{
   assert(await page.locator('.myths-peek').evaluate(e=>e.hidden));await page.evaluate(()=>scrollTo({top:document.querySelector('.hero-section').offsetTop+document.querySelector('.hero-section').offsetHeight,behavior:'instant'}));await wait(900);
   const card=page.locator('.myths-peek');assert(await card.isVisible());await capture(page,'myths-invitation-desktop');
   for(const hovered of [false,true]){if(hovered)await card.hover();await wait(300);const box=await card.boundingBox();assert(box.y+box.height>=949);}
   await page.locator('.myths-peek-close').click();assert(!await card.isVisible());await page.setViewportSize({width:1024,height:900});await wait(100);assert(!await card.isVisible());
   await page.setViewportSize({width:375,height:820});await go();await page.evaluate(()=>scrollTo({top:document.querySelector('.hero-section').offsetTop+document.querySelector('.hero-section').offsetHeight,behavior:'instant'}));await wait(800);await capture(page,'myths-invitation-mobile');
   await page.locator('.myths-peek-link').click();await page.waitForURL(/myth-busters/);return 'Rest and hover stay attached; dismissal survives header resize; mobile CTA opens page';
  });
  const dest=base+(param?'/qa-dentist-'+num+'/myth-busters':'/myth-busters.html');
  for(const w of widths){await page.setViewportSize({width:w,height:w<600?820:950});await go(dest);await page.waitForFunction(()=>!!document.querySelector('digidr-dentist-myths')?.shadowRoot?.querySelector('.myth-card'));await record('Myth Busters layout '+w,async()=>{assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await capture(page,'myths-page-'+w,true);return {width:w};});}
  await record('All eleven myth answers, evidence, voting and saved questions',async()=>{
   await page.setViewportSize({width:1440,height:950});await go(dest);const widget=page.locator('digidr-dentist-myths');
   const first=await widget.locator('.myth-card').innerText();const sources=[];
   for(let i=0;i<11;i++){
    await widget.locator('[data-action="reveal"]').click();await wait(650);
    const links=await widget.locator('.answer-panel a[href^="https://"]').evaluateAll(els=>els.map(e=>e.href));assert(links.length>0,'Missing evidence '+i);sources.push(links);
    if(i<10)await widget.locator('.nav-control[data-action="next"]').click();await wait(650);
   }
   await widget.locator('[data-action="vote"]').click();assert.equal(await widget.locator('.vote').getAttribute('aria-pressed'),'true');
   await widget.locator('[data-action="add"]').first().click();await widget.locator('textarea').fill('What should I bring to my next clinic appointment?');await widget.locator('.myth-form button[type="submit"]').click();await wait(200);await page.reload();
   await widget.locator('#tab-mine').click();assert((await widget.locator('#panel-mine').innerText()).includes('What should I bring'));return {answers:sources.length,evidence:sources};
  });
 }



 if(scope==="final"){
  await record("All four pages resolve local navigation and section anchors",async()=>{
   let checked=0;await go();const homeIds=await page.evaluate(()=>Array.from(document.querySelectorAll('[id]'),e=>e.id));
   for(const part of ["index","privacy-policy","terms-of-service","myth-busters"]){
    await go(part==="index"?url:base+(param?"/qa-dentist-"+num+"/"+part:"/"+part+".html"));
    const bad=await page.evaluate(async({homeIds,homeUrl})=>{
     const failures=[],cache=new Map();
     for(const a of document.querySelectorAll('a[href]')){
      const href=a.getAttribute('href');if(!href||href==='#')continue;
      const u=new URL(href,location.href);if(u.origin!==location.origin)continue;
      const key=u.origin+u.pathname;if(!cache.has(key)){const r=await fetch(key);cache.set(key,{status:r.status,html:await r.text()});}
      const r=cache.get(key);if(r.status!==200){failures.push(href+' status '+r.status);continue;}
      if(u.hash&&!(u.pathname===new URL(homeUrl).pathname&&homeIds.includes(decodeURIComponent(u.hash.slice(1))))&&!new DOMParser().parseFromString(r.html,'text/html').getElementById(decodeURIComponent(u.hash.slice(1))))failures.push(href+' missing anchor');
     }return failures;
    },{homeIds,homeUrl:url});assert.deepEqual(bad,[]);checked++;
   }return {pages:checked};
  });
  await record("Dentist chatbot greeting and reply at phone and landscape widths",async()=>{
   await page.setViewportSize({width:375,height:820});await go();await page.locator('#chatbotFab').click();await page.waitForSelector('#chatbotFabWrap.is-open');await wait(350);
   assert((await page.locator('#chatbotMessages').innerText()).includes('dentist consultations'));
   assert(!(await page.locator('#chatbotMessages').innerText()).includes('gastroenterology'));
   await page.locator('#chatbotInput').fill('How can I book?');await page.locator('#chatbotSendBtn').click();await page.waitForFunction(()=>document.querySelector('#chatbotMessages')?.textContent.includes('Dentist appointment question'));
   await capture(page,'chatbot-mobile');await page.setViewportSize({width:844,height:390});await wait(150);await capture(page,'chatbot-landscape');return 'Localized greeting; shared request/reply behavior retained';
  });
  await record("Final full home captures after footer correction",async()=>{
   for(const w of [320,375,768,1024,1440,1900]){await page.setViewportSize({width:w,height:w<600?820:950});await go();await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,35));}scrollTo(0,0);});await wait(1700);await capture(page,'index-'+w,true);}
   return 'Six viewports; final home/footer content';
  });
 }


 if(scope==="secondary"){
  for(const part of ['privacy-policy','terms-of-service','myth-busters']){
   await record('Final '+part+' appearance at six widths',async()=>{
    for(const w of [320,375,768,1024,1440,1900]){await page.setViewportSize({width:w,height:w<600?820:950});await go(base+(param?'/qa-dentist-'+num+'/'+part:'/'+part+'.html'));await capture(page,(part==='myth-busters'?'myths-page':part)+'-'+w,true);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));}
    return 'Final footer, dates and six-width page captures';
   });
  }
 }


 if(scope==="confirmation"){
  await record('Rendered confirmation typography at six widths',async()=>{
   await go();await page.locator('#openBookingBtn').click();await page.locator('#fullName').fill('Sample Patient');await page.locator('#phone').fill('9876543210');await page.locator('#email').fill('patient@example.test');await page.locator('#reason').fill('Dentist consultation fixture.');
   await page.locator('#preferredDateText').click();await page.locator('button.booking-calendar-day:not([disabled])').first().click();await page.waitForFunction(()=>document.querySelectorAll('#preferredTime option').length>1);await page.locator('#preferredTime').selectOption('101');
   await page.locator('#consentCheckbox').click();await page.locator('.consent-modal-dialog').evaluate(e=>{e.scrollTop=e.scrollHeight;e.dispatchEvent(new Event('scroll'));});await page.waitForFunction(()=>!document.querySelector('#consentAgreeBtn').disabled);await page.locator('#consentAgreeBtn').click();await page.locator('#submitBtn').click();await page.locator('#customPopup').waitFor({state:'visible'});
   const rows=[];
   for(const width of [320,375,768,1024,1440,1900]){await page.setViewportSize({width,height:width<600?820:950});for(const [role,selector,expected] of [['confirmation heading','#customPopup h2',18.81],['confirmation body','#customPopup p',13.68],['confirmation action','#popupOkBtn',13.68]]){const actual=await page.locator(selector).evaluate(e=>parseFloat(getComputedStyle(e).fontSize));const pass=Math.abs(actual-expected)<.011;rows.push({page:'confirmation',width,role,selector,expected,actual,pass});assert(pass,role+' '+actual+' expected '+expected);}await capture(page,'confirmation-final-'+width);}
   const f=path.join(out,'font-sizes.json'),data=JSON.parse(fs.readFileSync(f,'utf8'));data.cases=data.cases.filter(r=>!r.role.startsWith('confirmation')).concat(rows);data.missing=data.missing.filter(r=>!r.startsWith('confirmation'));fs.writeFileSync(f,JSON.stringify(data,null,2));return rows;
  });
 }

 if(scope==='faq-visual'){
  for(const width of [375,768,1440]){
   await page.setViewportSize({width,height:950});await go();await page.evaluate(()=>document.querySelector('.myths-peek-close')?.click());
   await record('FAQ design and interactions at '+width,async()=>{
    assert(await page.locator('#faq .faq-heading').isVisible());
    await page.locator('.faq-question').last().click();assert.equal(await page.locator('.faq-question').last().getAttribute('aria-expanded'),'true');
    const file='faq-'+width+'.jpg';await page.locator('#faq').screenshot({path:path.join(out,file),type:'jpeg',quality:75});screenshots.push(file);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   });
  }
 }
 if(['content-visual','review'].includes(scope) && param){
  overrides={hasresearchpaper:true,researchpaper:[{title:'Dental consultation and patient questions',journal:'Example publication supplied for QA',year:'2026',coauthor:'Sample contributor',link:'https://example.test/paper'},{title:'A second sample article'}],hasdoctoryoutube:true,doctoryoutube:Array.from({length:6},(_,i)=>({youtubevideoid:'M7lc1UVf-VE',youtubetitle:'Preparing for a dental consultation '+(i+1),youtubedescription:'Illustrative video record for layout verification.',youtubethumbnail:"https://storage.googleapis.com/digidr/microsites/qa-dentist-"+num+"/assets/"+hero}))};
  for(const width of [375,768,1440]){
   await page.setViewportSize({width,height:950});await go();
   await record('Populated research and video layouts at '+width,async()=>{
    assert(await page.locator('#research-papers').isVisible());assert(await page.locator('#heart-videos').isVisible());await page.evaluate(()=>document.querySelector('.myths-peek-close')?.click());
    for(const [id,label] of [['research-papers','research'],['heart-videos','videos']]){const file=label+'-'+width+'.jpg';await page.locator('#'+id).screenshot({path:path.join(out,file),type:'jpeg',quality:70});screenshots.push(file);}
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));return 'Two publication records; three initial videos; configured metadata and fallbacks';
   });
  }overrides={};
 }
 if(scope==='assets'){
  await record('Actual CDN font faces and icon glyphs load on all four pages',async()=>{
   const rows=[],css=fs.readFileSync(path.join(source,'styles/style.css'),'utf8'),design={heading:css.match(/--font-heading:([^;]+)/)[1],body:css.match(/--font-body:([^;]+)/)[1]};
   const families=[design.heading.split(',')[0].replaceAll("'",''),design.body.split(',')[0].replaceAll("'",'')];
   for(const part of ['index','privacy-policy','terms-of-service','myth-busters']){
    await go(part==='index'?url:base+(param?'/qa-dentist-'+num+'/'+part:'/'+part+'.html'));
    const data=await page.evaluate(async families=>{
     const faces=[];for(const [family,weight] of [[families[0],families[0]==='DM Serif Display'?400:700],[families[1],450],['Font Awesome 6 Free',900],['Font Awesome 6 Brands',400]]){const loaded=await document.fonts.load(weight+' 16px "'+family+'"');faces.push({family,weight,count:loaded.length,loaded:loaded.every(f=>f.status==='loaded')});}
     const icons=[...document.querySelectorAll('i.fa-solid,i.fa-brands')].filter(e=>e.getClientRects().length).map(e=>{const s=getComputedStyle(e,'::before');return {family:s.fontFamily,content:s.content};});
     return {faces,icons:icons.length,badIcons:icons.filter(i=>!i.family.includes('Font Awesome')||!i.content||i.content==='none'),resources:performance.getEntriesByType('resource').filter(r=>/\.(woff2?|ttf)(\?|$)/.test(r.name)).map(r=>r.name),bodyWeight:getComputedStyle(document.body).fontWeight};
    },families);
    assert(data.faces.every(f=>f.count>0&&f.loaded),JSON.stringify(data.faces));assert(data.icons>0&&!data.badIcons.length,JSON.stringify(data.badIcons));assert.equal(data.bodyWeight,'450');assert(fontRequests.some(r=>r.url.includes('fonts.gstatic.com')&&r.status===200),JSON.stringify(fontRequests));assert(fontRequests.some(r=>r.url.includes('cdnjs.cloudflare.com')&&r.status===200));assert(fontRequests.every(r=>/^https:\/\/(fonts.gstatic.com|cdnjs.cloudflare.com)\//.test(r.url)),JSON.stringify(fontRequests));rows.push({page:part,...data});
   }return rows;
  });
  await record('Phone hero booking action remains clear of the chat launcher',async()=>{
   const rows=[];for(const width of [320,375,640]){await page.setViewportSize({width,height:820});await go();await wait(350);const row=await page.evaluate(()=>{const button=document.querySelector('.hero-actions .cta-btn'),r=button.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;const chat=document.querySelector("#chatbotFabWrap").getBoundingClientRect(),overlap=r.left<chat.right&&r.right>chat.left&&r.top<chat.bottom&&r.bottom>chat.top;return {width:innerWidth,buttonY:y,visible:y<innerHeight,clear:!overlap&&(y>=innerHeight||button.contains(document.elementFromPoint(x,y)))};});assert(row.clear,JSON.stringify(row));rows.push(row);}return rows;
  });
 }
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
 if(['stress','review'].includes(scope)){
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
 if(['a11y','review'].includes(scope)){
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

 await record("No browser errors, missing files or failed requests",()=>{assert(!errors.length,JSON.stringify(errors.slice(0,5)));assert(!failed.length,JSON.stringify(failed.slice(0,5)));assert(!statusErrors.length,JSON.stringify(statusErrors.slice(0,5)));return {errors:0,failed:0,badResponses:0};});
 }finally{report();await browser.close();server.close();}
}
run().catch(e=>{console.error(e);report();server.close();process.exitCode=1;});
