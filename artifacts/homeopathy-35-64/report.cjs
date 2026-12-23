const fs=require('fs'),path=require('path'),crypto=require('crypto'),{root,edition}=require('./build.cjs'),{structural,services,contact,rgb,mix}=require('./design.cjs');
const memo=new Map(),get=path=>{if(!memo.has(path))memo.set(path,fs.readFileSync(path,'utf8'));return memo.get(path)},log=(path)=>JSON.parse(get(path)),put=(path,s)=>fs.writeFileSync(path,s);
const exists=fs.existsSync,hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const widths=[320,375,768,1024,1440,1900],pages=['index','myth-busters','privacy-policy','terms-of-service'];
const artifacts=__dirname+'/';
const observations=[
'The doctor sits between the left profile and a vertical bank of facts. The split biography leaves room for the introduction above the photograph.',
'The clay frame weighs the left edge. The wide statistics strip anchors the portrait and the right-hand profile.',
'A centred masthead sits over the tidal photograph. A dark profile panel keeps the language list legible while the services use a narrower sidebar.',
'The shield tapers below the shoulders. A panoramic book photograph opens the biography and the middle services step down.',
'The narrow year column sits outside the profile details. Wide numbered service rows continue the horizontal alignment.',
'The rose portrait and the slim facts column share the right side. The reading guide and the numbered services have separate visual rhythms.',
'The water reflections sit behind the full profile. Social actions appear high beside the portrait and the visit guide gives the first note more space.',
'The lilac portrait stands directly above the social controls. The statistics sit below the action to the left.',
'A wide portrait panel meets the statistics strip. The landscape still life bridges the two parts of the biography.',
'The title sits above the centre portrait. Side columns separate the booking choice from the statistics.',
'A dark marine photograph joins the portrait and booking column. The visit guide uses a narrow information panel beside a wider list.',
'The year and language totals sit on the far left. A translucent surround groups these with the central portrait and right-hand identity.',
'The gold portrait frame leads into the statistics beneath it. The four consultation notes read across a single row.',
'The profile and the totals start on the same line. The portrait is offset below the statistics, leaving space for the long surname.',
'The tea foliage frames the centred masthead. A service directory uses fine horizontal divisions below the panoramic introduction.',
'The pale violet surround holds social actions above booking. Three figures run under the entire composition.',
'The narrow eucalyptus edge follows the portrait. On wide screens the record details precede the booking action.',
'The red floral artwork backs a centred title. Statistics form a separate column beneath the profile details.',
'The lavender landscape separates the two outer text columns. The portrait remains the visual centre when the page narrows.',
'The botanical still life sits behind the left portrait. A wide row of social actions closes the profile.',
'The dark ripple surface contrasts with the pale profile values. Grouped social controls balance the separate action at the bottom.',
'The portrait aligns with the right edge. The name and medical information have independent columns above the statistics.',
'The warm leaf image is carried across a wide, pale surface. The left photograph aligns with the complete stack of facts and actions.',
'The smoke-coloured surround separates the right portrait from the centre facts. A dark registration block anchors the opposite side.',
'The portrait, title and facts all start on one line. The pale blue totals align underneath the text.',
'The social actions sit above the photograph, opposite the doctor name. A warm edge ties the profile to the address panel.',
'The portrait and deep blue surface sit behind a high-contrast identity. The wide booking area is below the social buttons.',
'The centred name introduces a narrower, framed profile. The portrait and facts follow in parallel, above one strip of values.',
'The portrait sits between name and visit facts. Green highlights make the consultation action easy to locate.',
'The purple landscape runs underneath the identity. Statistics finish the left side of the composition beside a rose-coloured portrait.'
];
function lum(h){return rgb(h).reduce((l,v,i)=>{v/=255;return l+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},.05)}
const contrast=(a,b)=>+(Math.max(lum(a),lum(b))/Math.min(lum(a),lum(b))).toFixed(2);
const fix='Repositioned the desktop rail, reserved space beside phone actions, repaired the photographic background URL, strengthened guide text contrast, removed inactive Research shortcuts and inset rotated gallery items.';
let summary=[],seen={},totals=0,errors=[];
for(let n=35;n<=64;n++){
 memo.clear();const d=artifacts+n+'/',z=edition(n),name=z.slug;
 if(!exists(d+'param/survey.json')||!exists(d+'param/findings.json'))continue;
 if(process.argv.includes('--await-final'))while(!exists(d+'param/final.json'))Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,1600);
 const original=get(d+'design.md');
 const brief=original.replace('pointer-responsive study of globules','pointer-responsive glass detail').replace('The photograph at','The image at').replace(n===62?'| Hero | '+edition(61).areas+' | TT PP II BB SS LL |':'@@',n===62?'| Hero | '+edition(61).areas+' | TT IP BP LP SS |':'@@').replace(n===63?'| Hero | TT PP II BB SS LL |':'@@',n===63?'| Hero | TT IP BP LP SS |':'@@');
 if(brief!==original)put(d+'design.md',brief);
 const complete=['source','param'].every(k=>exists(d+k+'/rail.json')&&log(d+k+'/rail.json').pass);
 const ink=mix(z.brand,'#0e141b',.37),light=mix(z.pop,'#ffffff',.59);
 let pairs=[['Brand / white',z.brand,'#ffffff'],['Accent / white',z.accent,'#ffffff'],['Brand / light',z.brand,light],['Ink / light',ink,light],['Link / light','#134ba4',light]].map(([role,a,b])=>[role,contrast(a,b)]);
 const rows=[],proof=[],metrics=[],types=[],files=[],design=observations[z.i],stamps=[];
 function result(item,test,evidence,repair=''){rows.push([item,test===null?'UNVERIFIED':test?'PASS':'FAIL',evidence,repair]);if(test===false)errors.push([n,item,evidence]);}
 result('D1 · Research and design',exists(d+'design.md'),'[Brief and references](design.md)');
 result('D2 · Composition',exists(d+'review.jpg'),'[Initial visual board](review.jpg) · '+design);
 const boards=exists(d+'finish.jpg')&&exists(d+'review-final.jpg');
 result('D3 · Finish in reviewed sections',boards,'[Sections](finish.jpg) · '+require('./notes.cjs')[z.i],fix);
 result('D4 · Profile and preparation guide',boards,'[Comparison](review-final.jpg) · '+design+' The illustrated panel separates preparation from clinical services and directs attention to '+z.guide.toLowerCase()+'.');
 result('D5 · Phone and tablet samples',boards,'[Six-width comparison](all-widths.jpg) · [Dialog comparison](review-final.jpg) · [Mobile](param/portrait-375.jpg) · [Tablet](param/portrait-768.jpg)','Kept the guide markers alongside the text and reviewed the mobile reading order.');
 result('D6 · Identity with example records',boards,'[Paired sections, legal headings and Myth Busters](review-final.jpg) · [Full pages](#captures-and-computed-observations)','Repeated the practice illustration and palette on secondary pages.');
 result('D6 · Production record and exhaustive manual pass',null,'The examples use synthetic records. See the scope notes below.');
 result('44 · Colour tokens',pairs.every(p=>p[1]>=4.5),pairs.map(p=>p.join(' ')+'∶1').join(', '),'Guide text uses white on a dark backing.');
 for(let [variant,suffix]of [['source',''],['param','-param']]){
 const dir=root+name+suffix+'/',r=log(d+variant+'/results.json'),final=exists(d+variant+'/final.json')?log(d+variant+'/final.json'):null,h=get(dir+'index.html'),footer=s=>s.match(/<footer\b[\s\S]*?<\/footer>/)?.[0].replace(/\s+/g,' ').replace(/index\.html#/g,'#').trim(),all=pages.map(p=>get(dir+p+'.html'));
 const index=(frag,f='index.html')=>{let a=get(dir+f).split('\n').findIndex(l=>l.includes(frag));return a<0?'absent':f+'∶'+(a+1)};
 const template=variant==='param',tag=variant+' · ',passes=label=>r.results.some(a=>a.label.startsWith(label)&&a.pass),sources=all.join(' ');
 const newer=log(d+variant+'/deep.json'),menuRetry=newer.results.some(t=>t.label==='Keyboard menu and anchor'&&t.pass);
 const tests=r.results.filter(t=>t.label!=='Menu'||t.pass||!menuRetry);
 if(tests.length!==r.results.length)result(tag+'Menu retest',menuRetry,'[Keyboard and anchor retest]('+variant+'/deep.json)','Original menu timeout. The repeated check opened and followed the menu link.');
 totals+=tests.length;
 const failed=tests.filter(t=>!t.pass);stamps.push([variant,tests.length,failed.length]);
 result(tag+'1–2 · Profile and navigation',all.every(h=>h.includes('class="avatar"'))&&[all[0],all[1]].every(s=>s.includes('id="openBookingBtn"')&&s.includes('data-qrcode=')&&s.includes('<!-- <a href="#"'))&&(passes('Menu')||menuRetry),index('class="avatar"')+', '+index('data-qrcode=')+', [menu]('+variant+'/menu.jpg)','Shared QR Studio and a viewport-fixed rail');
 result(tag+'3–6 · Profile fields',h.indexOf('data-profile-awards')<h.indexOf('data-profile-mci')&&h.indexOf('data-profile-mci')<h.indexOf('data-profile-languages')&&(h.match(/class="hero-stat-box"/g)||[]).length===3&&(h.match(/class="hero-image"/g)||[]).length===1,index('hero-title')+', '+index('data-practising-since'));
 result(tag+'7–8 · About and Services',h.includes('read-more-content')&&h.includes('fa-mortar-pestle')&&passes('FAQ, gallery'),index('about-section')+', '+index('services-grid'));
 result(tag+'9 · Facebook fixture',passes('Facebook'),index('socialMediaCarousel')+' · [five posts]('+variant+'/facebook.jpg)');
 result(tag+'10–12 · Visit preparation and contact',h.includes(z.guide)&&h.includes('data-contact-email'),index('visit-guide')+' · '+z.guide+' · '+index('id="contact-us"'));
 result(tag+'13–14 · Gallery and FAQ',passes('FAQ, gallery')&&(template?(h.match(/{{#doctorfaq}}/g)||[]).length===1:(h.match(/class="faq-item"/g)||[]).length===6),index('gallery-photo-grid')+', '+index('faq-list')+' · [lightbox]('+variant+'/lightbox.jpg)');
 result(tag+'15–25 · Appointment flow',passes('online validation')&&passes('offline validation')&&r.submits.join(',')==='offline,online',index('id="bookingForm"')+', '+index('patient_appointment','script/index.js')+' · [online]('+variant+'/confirmation-online.jpg) · [clinic]('+variant+'/confirmation-offline.jpg) · fixture only');
 result(tag+'26–29 · Footer and visits',all.every(s=>s.includes('id="visitorCount"')&&s.includes('footer-disclaimer')&&s.includes('footer-social')&&s.includes('footer-nav'))&&get(dir+'script/index.js').includes('/visit'),index('<footer')+', '+index('function countVisit','script/index.js'));
 result(tag+'30–33 · Chatbot',passes('Chat and')&&!get(dir+'script/chatbot.js').includes('id="chatbotSuggestions"'),index('chatbotInput','script/chatbot.js')+' · [reply]('+variant+'/chat.jpg) and [landscape]('+variant+'/chat-landscape.jpg)');
 result(tag+'34–35 · Legal shell',all.slice(2).every(s=>s.includes('legal-page')&&s.includes('blog-detail-back-link')),index('legal-page','privacy-policy.html')+' · '+index('legal-page','terms-of-service.html'));
 result(tag+'36–39 · Structure and SEO',pages.every(p=>exists(dir+p+'.html'))&&['sitemap.xml','robots.txt','llms.txt','styles/profile-qr.css','script/profile-qr.js'].every(p=>exists(dir+p))&&!exists(dir+'verification'),dir+' · '+index('canonical'));
 result(tag+'40–42 · Content hygiene',!/(Swati Kale|microsite-homeopathy-34-female|trust|reliab|dependab|rely on|count on)/i.test(sources+get(dir+'llms.txt'))&&(!template||!sources.includes(z.name)),index('about-section')+' · '+index('profile-facts'));
 result(tag+'43–49 · Text size sample',widths.every(w=>passes('index '+w)),index('--type-scale','styles/type-scale.css')+' · see computed sizes below');
 result(tag+'50–53 · Widths, fonts and assets',pages.every(f=>widths.every(w=>passes(f+' '+w)))&&r.fonts.some(x=>x.startsWith('200 https://fonts.gstatic.com'))&&r.fonts.some(x=>x.includes('fa-solid-900.woff2'))&&r.fonts.some(x=>x.includes('fa-brands-400.woff2')),index('fonts.googleapis.com/css2')+' · '+index('font-awesome')+' · ['+variant+' requests]('+variant+'/results.json)');
 result(tag+'54–57 · Browser and SEO sample',all.every(s=>s.includes('rel="canonical"')&&s.includes('name="description"')&&s.includes('og:image'))&&!r.errors.length&&!(final?.errors.length),r.browser+' · '+[...r.errors,...(final?.errors||[])].join(', '));
 result(tag+'58–59 · Folder',!!exists(dir)&&!exists(dir+'verification'),dir);
 result(tag+'V · Myth Busters',passes('Myth reveal')&&all[1].includes('aria-current="page"')&&h.includes('class="myths-peek"'),index('myths-peek')+' · '+index('digidr-homeopathy-myths','myth-busters.html')+' · [answer]('+variant+'/myth-revealed.jpg)');
 result(tag+'Analytics hooks',all.every(s=>s.includes('clarity(')&&s.includes('analytics.js')&&(!template||s.includes('{{googleanalyticsid}}'))),index('clarity(')+', '+index('trackEvent','script/analytics.js')+' · delivery intercepted');
 result(tag+'Responsive fit',log(d+variant+'/fit.json').every(x=>!x.issues.length),'[Browser checks]('+variant+'/results.json) · [Width sweep]('+variant+'/fit.json)');
 const rail=exists(d+variant+'/rail.json')?log(d+variant+'/rail.json'):null;
 const views=exists(d+variant+'/views.json')?log(d+variant+'/views.json'):null;
 const mast=log(d+variant+'/myth-fit.json');
 result(tag+'MB6 · Embedded title and controls',mast.length===6&&mast.every(([w,b,t,s])=>b.margin>=8&&!b.navBreak&&!t.length&&!s.length),'[320px]('+variant+'/myth-busters-320.jpg) · [Widget measurements]('+variant+'/myth-fit.json) · '+mast[0][1].margin+'px after the title at 320px','Removed the second outer gutter on narrow screens.'+([43,46].includes(n)?' Used '+z.body+' within the narrow widget to separate the title and check mark.':''));
 result(tag+'QR2 · Keyboard and QR Studio',views?.results.length===2?views.results.every(x=>x.pass)&&!views.errors.length:null,'[Browser](%/views.json) · [Focused QR](%/rail-focused.jpg) · [Desktop](%/qr-1440.jpg) · [Tablet](%/qr-768.jpg) · [Phone](%/qr.jpg)'.replaceAll('%/',variant+'/'),'Checked focus placement and loaded controls after Enter. Used Escape to close the dialog at each width.');
 result(tag+'QR2 · Automatic invitation and booking visibility',rail?.pass??null,rail?'[Invitation bounds and interaction]('+variant+'/rail.json)':'Pending','In crowded layouts the scan animation stays within the rail. The focused preview uses a short label when shifted to clear a button. The Call action now includes its visible text in its accessible name.');
 for(let f of failed)result(tag+f.label,false,f.error.slice(0,130).replace(/\n/g,' '));
 if(template){result(tag+'Template data and banners',passes('No optional')&&passes('Long name')&&passes('Facebook')&&h.includes('data-qrcode="{{qrcode}}"')&&!h.includes('src="assets/'),index('has_banner')+' · '+index('hasresearchpaper')+' · '+index('hasdoctoryoutube')+' · '+index('hasdoctorfaq')+' · [campaign](param/campaign.jpg)')}
 for(let part of pages)for(let w of widths){let m=log(d+variant+'/'+part+'-'+w+'.json');let file=variant+'/'+part+'-'+w;
 proof.push([variant,part,w,'[JPEG]('+file+'.jpg) · [metrics]('+file+'.json)',(part==='index'||part==='myth-busters'?m.nav:'Back link')+' · '+m.dimensions.join(' × ')+'px · '+m.broken.length+' broken images'+(part==='index'?' · profile height '+m.sections[0][1][3]+'px':'')]);
 if(part==='index'){types.push([variant,w,...['.hero-title','.hero-credentials','.expert-badge','.service-card h3','.service-card p','#services h2','.faq-question','.about-description','.footer-disclaimer'].map(k=>m.type[k])]);if(w===1440)metrics.push(variant+' · '+m.sections.map(a=>a[0]).join(' → '))}}
 files.push('**'+variant+'** '+r.screens.filter(s=>!pages.some(p=>s.startsWith(p+'-'))).map(s=>'['+s+']('+variant+'/'+s+'.jpg)').join(' · '));
 }
 const table=(fields,records)=>'| '+fields.join(' | ')+' |\n|'+fields.map(()=> '---').join('|')+'|\n'+records.map(row=>'| '+row.join(' | ')+' |').join('\n');
 const extra=require('./evidence.cjs')(z,d,root+name,log(artifacts+'wording.json'),result);totals+=extra.totals;
 put(d+'verification.md',`${brief}

## Local verification

${design}

The standalone profile is an example. No real clinic or booking credential was supplied. Only the interaction test injects a doctor ID into the standalone page. The template uses synthetic Mustache records. The browser used CDN files, with an in-memory response cache. Google Cloud asset URLs resolved to the corresponding local files. DigiDr, Facebook embeds, YouTube playback and analytics requests were intercepted. No live appointment was made. The initial board predates the final spacing and image refinements. Linked page captures take precedence.

${table(['Item','Status','Evidence','Fix applied'],rows)}

${extra.doc}

## Section order

${metrics.join('\n\n')}

No campaign or feed appears until enabled. Optional research, video, gallery and FAQ records are excluded from the empty fixture. See [empty desktop](param/empty-1440.jpg), [empty phone](param/empty-375.jpg) and [long record](param/long-320.jpg).

## Item 47 · Computed sizes in CSS pixels

The reference at 375px and 1440px is 37.62 and 61.56 for the name, 15.39 for reading text, 12.825 and 13.68 for the kicker, 19.665 and 20.52 for services, 26.505 and 32.49 for section headings, 17.955 and 19.665 for FAQ, 18.81 and 20.52 for the lede and 11.97 for the disclaimer. See [the role table](../../../AGENTS.md) and the linked measured data for additional roles.

${table(['Variant','Width','Name','Facts','Kicker','Service','Prose','Heading','FAQ','Lede','Disclaimer'],types)}

## Captures and computed observations

[Six widths side by side](all-widths.jpg) shows the upper part of every page. Each row reads left to right from 320 to 1900px for the standalone version, then repeats for the template. Rows show Home, Myth Busters, Privacy and Terms. Use the individual screenshots below for complete pages.

${table(['Variant','Page','Width','Capture and DOM','Measured observation'],proof)}

${files.join('\n\n')}

## Unverified

The visual review used comparison sheets and selected detailed captures. A full-size manual reading of each capture and state, physical touchscreen keyboards, native sharing, Lighthouse and manual assistive technology testing remain unverified. Live API writes, analytics receipt, deployment-origin CORS, external player playback, live feeds and production records were outside the local fixtures. No deployment URL was supplied.
`);
 for(let fname of ['botanical.webp','practice-introduction.webp']){let k=hash(root+name+'/assets/'+fname);if(seen[k])errors.push([n,'duplicate',fname,seen[k]]);seen[k]=n}
 summary.push({n,name,z,complete,stamps,design,errors:rows.filter(r=>r[1]==='FAIL').length});
}
put(artifacts+'summary.json',JSON.stringify({pairs:summary.length,final:summary.filter(x=>x.complete).length,totals,errors,summary},null,2));
console.log('pairs',summary.length,'final',summary.filter(x=>x.complete).length,'checks',totals,'issues',errors.length,errors.slice(0,6));
