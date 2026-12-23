const fs=require('fs');
module.exports=async({withPage,ready,size,check,capture,par,wait,z,assert,sharp,dir,out,url,modules,ctx})=>{
const audit={},jsqr=fs.readFileSync(modules+'jsqr/dist/jsQR.js','utf8');
ctx.setDefaultTimeout(14000);
await ctx.addInitScript(()=>{
 window.calls=[];window.links=[];window.files=[];window.copies=[];
 const record=(...a)=>{window.calls.push(a)};
 Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async u=>{if(window.deny)throw Error('denied');window.copies.push(u)}}});
 Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>!window.fallback});
 Object.defineProperty(navigator,'share',{configurable:true,value:async o=>{if(o.files)window.files.push(o.files[0]);else window.links.push(o);if(window.cancel)throw new DOMException('cancelled','AbortError')}});
 const original=URL.createObjectURL;
 URL.createObjectURL=function(f){if(f?.type==='image/png')window.files.push(f);return original.call(this,f)};
 document.addEventListener('click',ev=>{if(ev.target.closest('a[download],a[href^="tel:"],a[href*="wa.me/"]'))ev.preventDefault()},true);
 window.addEventListener('DOMContentLoaded',()=>{let old=window.trackEvent;window.trackEvent=(...a)=>{record(...a);old?.(...a)}})
});
async function rail(p,part){
 let info=await p.evaluate(async()=>{
 let q=s=>document.querySelector(s),s=q('[data-profile-share]'),btn=q('[data-profile-qr]'),call=q('[data-profile-call]'),wa=q('[data-profile-whatsapp]'),copy=q('[data-profile-copy] input');
 const tick=()=>new Promise(r=>setTimeout(r,0));
 window.cancel=true;s.click();s.click();await tick();window.cancel=false;
 window.fallback=true;s.click();await tick();let ok=q('[data-profile-share-status]').textContent;
 window.deny=true;s.click();await tick();let selected=document.activeElement===copy&&copy.selectionEnd===copy.value.length;copy.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));
 let focus=document.activeElement===s;window.fallback=window.deny=false;
 call?.click();wa?.click();
 return {ok,selected,focus,copies,links,calls:calls.filter(x=>x[0].startsWith('profile_share')||x[0].includes('phone_number')||x[0].includes('whatsapp_contact')),actions:[...q('[data-side-rail]').querySelectorAll(':scope > .share-action')].map(x=>[x.getAttribute('aria-label'),x.offsetWidth,x.offsetHeight]),call:call?.getAttribute('href'),whatsapp:wa?.getAttribute('href'),qr:!!btn};
 });
 audit[part]=info;
 assert(info.selected&&info.focus&&info.copies.length===1&&info.links.length===1&&info.links[0].url===info.copies[0]&&info.ok.includes('copied'),JSON.stringify(info).slice(0,430));
 assert(info.calls.filter(x=>x[0]==='profile_share_click').length===4,JSON.stringify(info.calls));
 assert.equal(info.actions.length,4);assert.equal(!!info.call,par);
 return info
}
async function matrix(p,second=false){
 await p.addScriptTag({content:jsqr});await p.locator('[data-profile-qr]').click();await p.waitForSelector('#profile-qr[open] .qr-share:enabled');
 const data=await p.evaluate(async second=>{
 const q=s=>document.querySelector(s),sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const result=[];
 const formats={square:[1080,1080],portrait:[1080,1350],story:[1080,1920],pin:[1080,1620],wide:[1200,628]};
 for(let kind of second?['share']:['share','download'])for(let format of second?['square']:Object.keys(formats)){
 let start=performance.now(),prev=files.length;q('.qr-'+kind).click();q('[data-qr-format="'+format+'"]').click();
 for(let i=0;i<140&&files.length===prev;i++)await sleep(60);
 if(files.length===prev)throw Error(kind+' '+format+' export failed '+q('#profile-qr').innerText.slice(-125));
 const rendered=performance.now();const img=await createImageBitmap(files.at(-1)),c=document.createElement('canvas');
 const side=({square:554,portrait:640,story:680,pin:720,wide:500})[format],left=format==='wide'?646:(img.width-side)/2,top=format==='wide'?64:Math.round((img.height-side)/2)+50;
 c.width=280;c.height=280;let cx=c.getContext("2d",{willReadFrequently:true});cx.drawImage(img,left,top,side,side,0,0,280,280);
 let decoded=jsQR(cx.getImageData(0,0,c.width,c.height).data,c.width,c.height,{inversionAttempts:'dontInvert'})?.data;
 result.push({encode:rendered-start,decode:performance.now()-rendered,kind,format,size:[img.width,img.height],ok:img.width===formats[format][0]&&img.height===formats[format][1],decoded});img.close()
 }
 q('.qr-close').click();return {result,events:calls.filter(x=>x[0].includes('profile_qr')).map(x=>x[0])}
 },second);
 audit[second?'qrSecond':'qr']=data;assert(data.result.every(x=>x.ok&&x.decoded),JSON.stringify(data.result.filter(x=>!x.decoded||!x.ok)));
 assert.equal(new Set(data.result.map(x=>x.decoded)).size,1);if(par)assert.equal(data.result[0].decoded,'https://digidr.app/'+(second?'alternate-':'check-')+z.n);
 assert.equal(data.events.length,second?2:11);return data
}
async function visual(p,part){
 let issues=[],measure=[];
 for(let w of [320,375,768,1024,1440,1900]){
 await size(p,w);
 const item=await p.evaluate(async()=>{
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const all=s=>[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
 let tiny=all('a[href],button,[role=button]').filter(e=>{let r=e.getBoundingClientRect();return r.width>.1&&r.height>.1&&(r.width<43.9||r.height<43.9)}).map(e=>[e.className||e.tagName,e.offsetWidth,e.offsetHeight]);
 let spill=all('p,h1,h2,h3,h4,.service-card,.gallery-grid,.guide-layout,.faq-question,.legal-list,.contact-item,.navbar,.brand-name,.footer-inner').filter(e=>e.clientWidth&&e.scrollWidth-e.clientWidth>2).map(e=>[e.className,e.scrollWidth-e.clientWidth]);
 let icons=all('.service-card .service-icon').map(e=>{let c=getComputedStyle(e);return [c.color,c.backgroundImage!=='none'?c.backgroundImage:c.backgroundColor,getComputedStyle(e.firstElementChild,'::before').content]});
 let over=all('.service-card').filter(e=>{let h=e.querySelector('h3'),r=e.getBoundingClientRect(),hr=h.getBoundingClientRect(),st=getComputedStyle(e,'::after');let t=parseFloat(st.top);let text=document.createRange();text.selectNodeContents(h);return [...text.getClientRects()].some(b=>b.top<r.top+t+22&&b.bottom>r.top+t&&b.right>r.right-parseFloat(st.right)-25)}).length;
 let sizes=all('#about .practice-photograph,#visit-guide .guide-intro,#faq .faq-header,.hero-portrait,.contact-grid,.gallery-grid,.legal-article,.footer-inner').map(e=>[e.className,e.clientWidth,e.clientHeight]);
 return {w:innerWidth,scroll:document.documentElement.scrollWidth,tiny,spill,over,icons,sizes}
 });
 measure.push(item);if(item.tiny.length||item.spill.length||item.w<item.scroll-1||item.over||item.icons.some(x=>x[0]===x[1]||!x[2]||x[2]==='none'))issues.push([w,item.tiny,item.spill,item.over])
 }
 audit[part+'-fit']=measure;assert(!issues.length,JSON.stringify(issues));return '6 sizes, no small controls, spills, missing service icons or overlapping numbers'
}
async function access(p,part){
 await p.addScriptTag({path:modules+'axe-core/axe.min.js'});
 let items=await p.evaluate(async()=>{let r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']},resultTypes:['violations']});return r.violations.map(x=>[x.id,x.nodes.length,...x.nodes.slice(0,4).map(y=>[y.target,y.failureSummary?.slice(0,240)])])});
 audit[part+'-axe']=items;return items.map(x=>x.slice(0,2))
}
async function home(){await withPage(async p=>{
 await ready(p,'index','book');
 await check('Home geometry and targets',()=>visual(p,'index'));
 await size(p,1440);await check('Home accessibility scan',()=>access(p,'index'));
 await check('Home share, cancel, copy, focus, event counts',()=>rail(p,'home'));
 await check('QR ten PNG exports and analytics',()=>matrix(p));
 await check('Booking and chat resize, upload, tooltip, validation',async()=>{
 for(let w of [1440,768,375]){
 await size(p,w);await p.evaluate(()=>{document.querySelector('.myths-peek-close')?.click();document.querySelector('#openBookingBtn').click()});
 await p.waitForSelector('#bookingModal.is-open');await wait(210);await p.focus('#fullName');await p.focus('#onlineConsultTab');await p.waitForSelector('#onlineConsultTip:not([hidden])',{timeout:3000}).catch(async()=>{throw Error('Tooltip '+w+' '+await p.evaluate(()=>[document.activeElement.id,document.querySelector('#onlineConsultTip').hidden,document.querySelector('#onlineConsultTab').disabled]))});await capture(p,'tip-'+w);
 await p.fill('#fullName',"Mary 9O'Brian-!?");assert.equal(await p.inputValue('#fullName'),"Mary O'Brian-");
 if(w===768){let messages=await p.evaluate(()=>{
 const q=s=>document.querySelector(s),input=q('#report');
 function set(file){const t=new DataTransfer();if(file)t.items.add(file);input.files=t.files;input.dispatchEvent(new Event('change',{bubbles:true}));return q('[data-error-for=report]').textContent}
 return [set(new File(['text'],'test.txt',{type:'text/plain'})),set(new File([new Uint8Array(5242881)],'large.pdf',{type:'application/pdf'})),set(new File(['%PDF-1.5'],'record.pdf',{type:'application/pdf'})),set(null)]
 });assert(messages[0].includes('5 MB')&&messages[1].includes('5 MB')&&!messages[2]&&!messages[3],JSON.stringify(messages))}
 if(w===375){await size(p,375,430);await p.focus('#reason');await p.locator('#reason').scrollIntoViewIfNeeded();await capture(p,'form-resized')}
 await p.keyboard.press('Escape');await p.waitForSelector('#bookingModal.is-open',{state:'hidden',timeout:1800});
 await size(p,w);await p.evaluate(()=>document.querySelector('#chatbotFab').click());await p.waitForSelector('#chatbotFabWrap.is-open');
 await p.fill('#chatbotInput','How do I arrange a visit?');await capture(p,'chat-open-'+w);
 if(w===375){await size(p,375,430);await wait(130);await capture(p,'chat-resized')}
 await p.locator('#chatbotCloseBtn').evaluate(e=>e.click());await p.waitForSelector('#chatbotFabWrap.is-open',{state:'hidden',timeout:3000})
 }return '3 widths, reduced viewport and rejected files'
 });
 await check('Keyboard menu and anchor',async()=>{await size(p,375);await ready(p);await p.press('#menuToggle','Enter');await p.waitForSelector('#mainNav.open');await capture(p,'menu');await p.locator('#mainNav a[href$="#services"]').press('Enter');await wait(720);const r=await p.evaluate(()=>[location.hash,document.querySelector('#mainNav').classList.contains('open'),document.querySelector('#services h2').getBoundingClientRect().top,document.querySelector('header').getBoundingClientRect().bottom]);assert(!r[0]&&!r[1]&&r[2]>r[3]-2&&r[2]<innerLimit(),JSON.stringify(r));function innerLimit(){return 800}return r});
 if(par)await check('Contact variants and second profile',async()=>{
 let arr=[];for(const [state,call,wa,qr] of [['blank',false,false,false],['bad',false,false,true],['call',true,false,true],['wa',false,true,false],['second',true,true,true]]){
 await ready(p,'index',state);let r=await p.evaluate(()=>{let q=s=>document.querySelector(s);return [q('[data-profile-call]')?.getAttribute('href')||null,q('[data-profile-whatsapp]')?.getAttribute('href')||null,!!q('[data-profile-qr]'),q('[data-contact-phone]')?.getAttribute('href'),q('[data-profile-share]')?.dataset.profileUrl]});arr.push([state,r]);assert.deepEqual(r.slice(0,3).map(Boolean),[call,wa,qr],state+JSON.stringify(r));if(call)assert.equal(r[0],r[3]);if(state==='blank')assert.equal(await p.locator('#gallery:visible,#faq:visible,#research-papers:visible,#heart-videos:visible').count(),0)}
 await matrix(p,true);return arr});
})}
async function myths(){await withPage(async p=>{
 await ready(p,'myth-busters');
 await check('Myths geometry and targets',()=>visual(p,'myths'));
 await size(p,375);await check('Myth page share and fallback',()=>rail(p,'myths'));
 await check('Myths navigation and private question',async()=>{
 const r=await p.evaluate(async()=>{
 let d=document.querySelector('digidr-homeopathy-myths'),root=d.shadowRoot,q=s=>root.querySelector(s),act=a=>q('[data-action="'+a+'"]')?.click();
 const settle=async()=>{for(let i=0;i<80;i++){await new Promise(r=>setTimeout(r,12));if(!d.busy)return}throw Error('motion')};
 let cards=[];for(let j=0;j<4;j++){
 act('reveal');await settle();cards.push([d.index,d.face,root.querySelectorAll('.answer-panel a[href^="https:"]').length]);act('back');await settle();act('next');await settle()}
 let local=!d._transport,open=[];for(let kind of ['about','browse','add']){act(kind);open.push(q('.modal').open);q('.modal')?.close()}
 act('add');let form=q('.myth-form');let saved=false,deleted=false,invalid=!form.checkValidity();
 if(local){form.elements.claim.value='How can I check the sources for a claim?';form.requestSubmit();await settle();saved=d.local.suggestions.length===1;q('.modal').close();q('#tab-mine').click();await settle();act('delete');deleted=!d.local.suggestions.length}
 q('.modal')?.close();return {cards,open,local,saved,deleted,invalid}
 });audit.mythsActions=r;assert(r.cards.every(([i,f,a],j)=>i===j&&f==='fact'&&a>0)&&r.invalid&&r.open.every(Boolean)&&(!r.local||r.saved&&r.deleted),JSON.stringify(r));return r});
})}
async function legal(){await withPage(async p=>{for(let page of ['privacy-policy','terms-of-service']){
 await ready(p,page);await check(page+' geometry and targets',()=>visual(p,page));if(z.n===35)await check(page+' accessibility scan',()=>access(p,page))
}})}
await withPage(async p=>{await ready(p);console.log((await matrix(p)).result)})
}
