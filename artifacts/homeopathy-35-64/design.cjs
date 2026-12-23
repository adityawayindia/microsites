const structural=[
 ['heading lead','room story'],
 ['heading room','lead room','story room'],
 ['heading heading','lead room','story room'],
 ['room room','heading story','lead story'],
 ['room heading','room lead','story story'],
 ['heading lead','story room']
];
const services=['wide index with horizontal entries','alternating featured columns','editorial spread with a narrow title block','paired rows with inset icons','stepped three-column notes','central title and broad opening entry'];
const contact=['a narrow introduction and two inset panels','full-width title with the action below the address','address panel beside a stacked invitation','a dark heading with a single address strip','stacked directory beside a booking column','a centred invitation between two rules'];
const topics=[
['When it began','Note the first day you noticed a change and how long each episode lasted.','What changed','Record a recent example, including anything that seemed to ease or worsen it.','Daily impact','Tell the doctor which activities or routines were affected.'],
['Names and amounts','Bring the packaging or a photo showing the name and strength of each product.','What you take','Include prescriptions, supplements and homeopathic preparations in the same list.','Questions to raise','Flag anything you are unsure about, including changes another clinician recommended.'],
['Before the call','Choose a private space. Test the camera, microphone and connection.','Keep things nearby','Have your previous reports and the labels of any products you use within reach.','Before you leave','Ask which questions need an in-person examination and how to arrange another visit.'],
['What matters today','Start with the one concern you most want to understand.','What to ask','Ask what is known about the proposed approach, its risks and its limits.','After the discussion','Write down the next steps and which clinician to contact with further questions.'],
['Last time','Bring your previous visit notes, including any questions left open.','In between','List changes in symptoms and the care you received elsewhere.','Looking ahead','Ask what to record before your next visit and who will review new reports.'],
['A short entry','Choose one recent day. Record what happened and at what time.','Useful context','Note sleep, meals and activities around the time of the change.','A comparison','Pick a second day that felt different. Bring both entries to your discussion.']
];
const unique=[
 'Start with a date you remember clearly.','Include over-the-counter products as well.','Check the appointment time and have your link ready.','You can bring a written list to the consultation.','Start with the changes since your last appointment.',
 'A few dated examples are easier to discuss than a long retrospective account.','Record bedtime, waking times and how you felt the following day.','Arrange reports by date and mark the one you want to discuss first.','Compare a recent episode with the first one you remember.','Keep the original label showing the product name and ingredients.',
 'Choose one question that you want to cover even if time is limited.','Use two dated visit summaries to compare what has changed.','If someone is joining you, decide which details you would like them to help explain.','Choose an ordinary day and describe your sleep, meals and work pattern.','If you already have photographs, note when each was taken.',
 'Leave space under each question to write down the answer.','List known allergies and what happened each time.','Bring the dates of earlier treatments and any concerns you had while using them.','Write down any dates already booked with other clinicians.','Make a short list of earlier diagnoses and procedures.',
 'Mark what has improved, stayed the same or become harder to manage.','Group prescriptions and reports by the date you received them.','Include the time between episodes, even when you felt well.','Describe what prompted you to make this appointment now.','Keep the notes from your last appointment beside your screen.',
 'Photograph each prescription clearly enough to read the date and instructions.','Ask who is responsible for each part of your care.','Start with a few key dates and leave space for the doctor’s questions.','Record what was discussed while the conversation is fresh.','Have the names of the clinicians involved in your care to hand.'
];
function topic(z){return topics[[0,1,2,3,4,5,5,4,0,1,3,4,3,5,0,3,0,1,4,0,4,1,0,3,2,1,3,0,4,3][z.i]]}
function guide(z){
const a=topic(z);
return `<section id="visit-guide" aria-labelledby="guide-title">
    <div class="container guide-layout">
      <div class="guide-intro"><span class="section-kicker">Before your consultation</span>
        <h2 id="guide-title">${z.guide}</h2><p>${unique[z.i]}</p></div>
      <ol class="guide-list">
        ${[0,2,4].map(j=>`<li><h3>${a[j]}</h3><p>${a[j+1]}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>`}
const rgb=h=>h.slice(1).match(/../g).map(x=>parseInt(x,16));
const mix=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(v*t+rgb(b)[i]*(1-t)).toString(16).padStart(2,'0')).join('');
function theme(z,css){
const {title,body,brand,accent,pop,frame,i,n,about:a,service:s,notes:g,contact:c}=z,ink=mix(brand,'#0e141b',.37),light=mix(pop,'#ffffff',.59),bg=mix(pop,'#ffffff',.14);
const areas=z.areas.split(' '),cols=z.tracks.split(' '),side=areas.some(r=>r[0]==='P'),mid=areas.some(r=>r[1]==='P'&&r[0]!=='P'&&r.length===3),
 narrow=cols.reduce((sum,w,k)=>sum+(areas.find(r=>r.includes('S'))[k]==='S'?Number(w):0),0)<40,center=areas[0].split('').every(v=>v==='T'),dark=[2,5,10,14,18,20,23,26,29].includes(i),width=i===27?'360px':i%3===1?'435px':'465px';
const radius=[24,9,30,16,5,34,18,26][i%8],angle=[107,18,143,62,178,93,34,117,215,154][i%10];
const grid=areas.map(r=>'"'+[...r].map(k=>({T:'title',P:'photo',I:'info',B:'book',L:'social',S:'stats'})[k]).join(' ')+'"').join('\n    ');
let main=css.split('/* Cobalt pipette */')[0],sm=css.slice(css.indexOf('/* Reflow at'),css.indexOf('@media(max-width:1050px){\n #home .hero-content')),faq=css.slice(css.indexOf('/* FAQ —'));
main=main.replaceAll('Archivo',title).replaceAll('Work Sans',body).replaceAll('#0e1e37',ink).replaceAll('#143cba',brand).replaceAll('#1643c7',accent).replaceAll('22,67,199',rgb(accent).join(',')).replaceAll('#dbe8ff',light).replaceAll('#c1eefd',pop).replaceAll('#f8fbff',bg).replace('--display-weight:800','--display-weight:'+(['Marcellus','Prata','DM Serif Display'].includes(title)?400:700)).replace('--radius:20px','--radius:'+radius+'px');
const base=dark?'var(--ink)':i%2?'var(--bg)':'var(--brand-light)';
const bgShape=[
 'ellipse(45% 92% at 74% 65%)','polygon(0 0,48% 0,32% 100%,0 100%)','inset(0 0 32% 0)','ellipse(52% 95% at 100% 0)','inset(0 62% 0 0 round 0 0 45% 0)',
 'polygon(45% 0,100% 0,100% 100%,67% 100%)','ellipse(40% 76% at 11% 50%)','inset(0 0 0 62% round 45% 0 0 45%)','polygon(51% 0,100% 0,100% 100%,30% 100%)','ellipse(29% 85% at 56% 90%)',
 'inset(0 0 0 56%)','ellipse(27% 81% at 43% 35%)','polygon(0 0,29% 0,56% 100%,0 100%)','inset(20% 0 0 47% round 50% 0 0 0)','ellipse(39% 72% at 10% 66%)',
 'inset(0 0 0 56% round 0 0 0 56%)','inset(0 60% 0 0 round 0 50% 0 0)','polygon(0 17%,48% 17%,38% 100%,0 100%)','ellipse(32% 80% at 50% 48%)','inset(0 57% 0 0 round 0 0 60% 0)',
 'ellipse(35% 85% at 95% 60%)','inset(0 0 25% 61%)','polygon(0 0,52% 0,30% 75%,0 75%)','inset(0 0 0 66%)','ellipse(48% 90% at 0% 0%)',
 'polygon(63% 0,100% 0,100% 100%,40% 100%)','inset(0 57% 0 0 round 0 34% 34% 0)','inset(12% 0 38%)','ellipse(28% 96% at 52% 0)','polygon(69% 0,100% 0,100% 100%,49% 100%)'][i];
return main+`
/* ${z.label} */
:root {--icon-radius:${i%3===0?'50%':radius+'px'};--panel:color-mix(in srgb,white 84%,transparent);--sheet:linear-gradient(${angle}deg,var(--brand-light),var(--surface) 78%)}
body .site-header {background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:none;border-top:3px solid var(--brand)}
body .site-header .avatar,body .site-header .cta-btn:not([hidden]),#home .hero-tools>:is(.cta-btn,.visit-link) {border-radius:${i%3===1?'12px':'60px'}}
body .site-header .cta-btn:not([hidden]) {background:var(--accent)}
body .site-header .nav-links {margin-left:auto}
body .site-header .nav-fit-compact .nav-links {margin-left:0}
body .site-header .brand,body .site-header .brand-text {min-width:0}
body .site-header .brand-name {white-space:normal;overflow:visible;overflow-wrap:anywhere;max-width:none}
#home .hero-stage {background:${dark?'linear-gradient('+angle+'deg,var(--ink),var(--brand))':'var(--sheet)'}}
#home .specialty-backdrop {position:absolute;z-index:-2;inset:0;width:100%;height:100%;object-fit:cover;opacity:${dark?'.14':'.12'};pointer-events:none}
#home .hero-stage::after {content:"";background:var(--landscape) center/cover;clip-path:${bgShape};opacity:${dark?'.23':'.28'};pointer-events:none}
#home .hero-content {padding-block:clamp(35px,4vw,74px);grid-template-columns:${cols.map(w=>'minmax(0,'+w+'fr)').join(' ')};grid-template-areas:
    ${grid};gap:${i%3===1?'22px 5%':'24px 3.8%'};${dark?'--fg:#fff;--tone:var(--pop);':''}}
#home .profile-heading {text-align:${center?'center':'start'}}
#home h1 {letter-spacing:${['Lora','Newsreader','Bodoni Moda','Libre Baskerville','Prata'].includes(title)?'-.026em':'-.042em'}}
#home h1 span {display:${[0,3,6,10,11,18,21,24,28].includes(i)?'block':'inline'}}
#home .expert-badge {border:1px solid var(--border-light);background:white;color:var(--brand);letter-spacing:.035em}
#home .hero-visual {width:100%;max-width:${width};margin-inline:auto;--frame:${frame};--ratio:${[.91,.95,.86,1,.88][i%5]};--object:${[34,31,32,38][i%4]}%;--position:auto ${side||mid?'-4% -4% auto':'auto -4% -4%'};--spin:${i*11%31-15}deg;padding:clamp(8px,1vw,18px)}
#home .hero-visual::before,#home .hero-visual::after {content:"";position:absolute;inset:0;z-index:-1;border-radius:var(--frame);border:1px solid #fffe;background:linear-gradient(${angle}deg,#ffffffad,#ffffff12 55%,#ffffff94);box-shadow:inset 2px 2px 5px #ffffffe0,inset -3px -4px 10px #ffffff83,0 22px 46px -23px #07152370;backdrop-filter:blur(12px) saturate(155%)}
#home .hero-visual::after {inset:${i%2?'2% -2% -2% 3%':'-2% 3% 3% -2%'};transform:rotate(${i%2?'6':'-5'}deg);z-index:-2;background:${i%3===1?'var(--brand)':'transparent'};border-color:${dark?'var(--pop)':'var(--brand)'};box-shadow:none;backdrop-filter:none}
#home .hero-portrait {border:1px solid #fff9}
#home .hero-image {object-position:50% 24%}
#home .profile-facts {padding:${i%3===2?'18px 20px':'6px 0 6px 18px'};border-left:3px solid ${dark?'var(--pop)':'var(--brand)'};${i%3===2?'background:'+(dark?'#08122568':'#ffffffe0')+';border-radius:0 var(--radius) var(--radius) 0;backdrop-filter:blur(15px);':''}}
#home .profile-facts p {font-weight:600}
#home .hero-tools,#home .social-links {display:flex;flex-wrap:wrap;align-items:center}
#home .social-links {gap:6px;${i===27?'justify-content:center':''}}
#home .social {background:#fff;border:1px solid var(--border);border-radius:var(--icon-radius)}
#home .hero-stats-grid {grid-template-columns:${narrow?'1fr':'1fr .88fr 1.16fr'};${i%3===1?'gap:0;background:#ffffffcf;backdrop-filter:blur(16px);border-radius:var(--radius);box-shadow:var(--frost)':''}}
#home .hero-stat-box {padding:clamp(14px,1.45vw,24px);border-color:#fffe;${i%3===1?'border:0;background:none;box-shadow:none;backdrop-filter:none;border-radius:0;':'background:linear-gradient(123deg,#fffffffa,#ffffffcb);'}}
#home .hero-stat-box+* {${i%3===1?'border-'+(narrow?'top':'left')+':1px solid var(--border)':''}}
#home .stat-card-num {color:var(--brand)}
#home .hero-stat-box>i {display:${i%2?'none':'block'}}
#home .hero-stat-box>span {color:var(--ink)}
#home .hero-stat-box:last-child strong {line-height:1.2}
#home .hero-stat-box .profile-mode-row {font-weight:700}
${i===27?'#home .hero-content{grid-template-columns:1fr;max-width:760px;text-align:center} #home .hero-tools,#home .profile-facts{justify-self:center;text-align:left}':''}
${[1,4,8,11,15,19,21,23,26,28].includes(i)?'#home .hero-layout{padding-block:28px}#home .hero-content {padding:clamp(22px,3.5vw,54px);border-radius:var(--radius);border:1px solid #fff9;background:'+(dark?'#080b215c':'#ffffff83')+';box-shadow:var(--frost);backdrop-filter:blur(14px)}':''}
${[0,6,13,16,20,22,25,29].includes(i)?'#home .hero-stat-box:nth-child(2){background:var(--brand);color:white;border-radius:var(--radius)}#home .hero-stat-box:nth-child(2)>:is(strong,span,i){color:white}':''}

#main-content #about {background:${a%2?'var(--sheet)':'white'}}
#about .about-content {grid-template-areas:${structural[a].map(r=>'"'+r+'"').join(' ')};grid-template-columns:${['.83fr 1.17fr','1.08fr .92fr','.9fr 1.1fr','.82fr 1.18fr','1.25fr 1fr','1fr 1.18fr'][a]};grid-template-rows:auto;gap:24px 5%;align-items:center}
#about .about-heading {align-self:center}
#about .practice-photograph {height:100%;max-height:${a===3?'280':'390'}px;min-height:${a===3?'215':'270'}px;border-radius:${a%3===0?'var(--radius)':'var(--radius) 80px var(--radius) var(--radius)'};box-shadow:var(--shadow-card)}
#about .about-description {line-height:1.46}
#about .read-more-wrap {align-self:center;${a===2||a===5?'border-top:1px solid var(--border);padding-top:22px':''}}
#about .read-more-content p {color:var(--muted)}
#main-content #services {background:${s%2?'linear-gradient('+angle+'deg,var(--brand),var(--ink))':'var(--sheet)'}}
#services .services-header {color:${s%2?'white':'var(--ink)'}}
#main-content #services .services-header :is(.services-kicker,.services-subtitle) {color:${s%2?'white':'var(--brand)'}}
#services .service-card {border:1px solid var(--border-light);background:white;color:var(--ink);box-shadow:var(--shadow-card)}
#services .service-card .service-icon {background:var(--brand-light);color:var(--brand)}
#services .service-card:nth-child(${i%3+2}n) {background:var(--brand-light)}
#services .service-card:nth-child(${i%3+2}n) .service-icon {background:white}
@media(min-width:1051px) {
${[
'#services .services-header{display:grid;grid-template-columns:1fr 1fr;align-items:center}#services .services-kicker{grid-column:1/-1}#services .service-card{flex-basis:100%;display:grid;grid-template-columns:50px .9fr 1.3fr;align-items:center;gap:24px;padding-right:70px;border-radius:0;border-width:0 0 1px}',
'#services .service-card{flex-basis:calc(40% - var(--gap)/2)}#services .service-card:is(:nth-child(4n+1),:nth-child(4n)){flex-basis:calc(60% - var(--gap)/2);border-radius:var(--radius) 65px var(--radius) var(--radius)}',
'#services .container{display:grid;grid-template-columns:1fr 2.4fr;gap:4%}#services .services-header{border-top:3px solid var(--brand);padding-top:28px}#services .service-card{flex-basis:calc((100% - var(--gap))/2);border-left:4px solid var(--brand)}',
'#services .service-card{flex-basis:calc((100% - var(--gap))/2);grid-template-columns:55px 1fr;gap:6px 16px}#services .service-icon{grid-row:1/3}#services .service-card h3{padding-right:40px}#services .service-card p{grid-column:2}#services .services-header{text-align:center}#services .services-subtitle{margin-inline:auto}',
'#services .service-card:nth-child(3n+2){transform:translateY(25px);background:var(--brand);color:white}#services .service-card:nth-child(3n+2) :is(p,h3){color:white}#services .service-card:nth-child(3n+2)::after{color:white}#services .services-grid{padding-bottom:25px}#services .services-header{margin-left:8%;padding-left:20px;border-left:3px solid var(--brand)}',
'#services .services-header{text-align:center}#services .services-subtitle{margin-inline:auto}#services .service-card:first-child{flex-basis:100%;display:grid;grid-template-columns:64px .9fr 1fr;gap:22px;align-items:center;padding-right:68px}#services .service-card:nth-child(2),#services .service-card:nth-child(3){flex-basis:calc((100% - var(--gap))/2)}'
][s]}
}
#visit-guide {padding-block:var(--space);background:${g%2?'white':'var(--bg)'}}
#home .hero-stats-grid {border:0;padding-block:0}
#home .hero-tools :is(.cta-btn,.visit-link) {max-width:100%;text-align:center}
#home .social-links {align-content:center}
#home .hero-stat-box>span {text-align:start}
#home .hero-visual,#home .profile-heading,#home .hero-stats-grid,#home .profile-facts {min-width:0}
#home .hero-portrait {height:auto}
#main-content #visit-guide .guide-intro h2 {color:#fff}
#main-content #visit-guide .guide-intro p {color:#fff}
#heart-videos:has(.video-widget:only-child) {background:linear-gradient(115deg,white,var(--bg))}
@media(min-width:901px){
 #heart-videos:has(.video-widget:only-child) .container {display:grid;grid-template-columns:1fr 2fr;align-items:center;gap:6%}
 #heart-videos:has(.video-widget:only-child) .video-heading {padding:var(--pad) 0;border-block:1px solid var(--border);flex-wrap:wrap}
 #heart-videos:has(.video-widget:only-child) .video-list {display:block;max-width:550px}
 #heart-videos:has(.video-widget:only-child) .video-widget {width:100%}
}
#home .hero-stat-box {border-left-color:var(--border-light)}
#main-content .guide-intro :is(h2,p) {color:white}
#main-content .guide-intro .section-kicker, #main-content :is(.services-kicker,.about-kicker,.section-kicker) {border:none;box-shadow:none;width:fit-content}
#main-content .read-more-content p {text-align:start}
#main-content .gallery-item img {opacity:1}
#main-content .guide-list li h3 {color:var(--ink)}
#main-content .guide-list li p {color:var(--muted)}
#main-content #home .profile-facts :is(strong,span){font-weight:600}
#main-content #home .profile-facts p {text-align:start}
@media(max-width:640px){body .site-header:has(.nav-links.open) .profile-side-rail {display:none}}
#visit-guide h2 {font-size:var(--type-section-title)}
#visit-guide h3 {font-size:var(--type-item-title)}
#visit-guide p {margin:10px 0 0;font-size:var(--type-body);font-weight:500;line-height:1.56}
.guide-intro {padding:var(--pad);border-radius:var(--radius);position:relative;isolation:isolate;overflow:hidden;background:var(--ink);color:white}
#main-content .guide-intro .section-kicker {color:white}
.guide-intro:before {content:"";position:absolute;inset:0;z-index:-1;background:var(--landscape) center/cover;opacity:.18}
.guide-layout,.guide-list {display:grid;gap:var(--gap)}
.guide-list {counter-reset:note;list-style:none;margin:0;padding:0}
.guide-list li {min-width:0;border-top:1px solid var(--border);padding:22px;counter-increment:note}
.guide-list li:before {content:counter(note,decimal-leading-zero);display:inline-grid;place-items:center;width:44px;height:44px;border-radius:var(--icon-radius);background:var(--brand-light);color:var(--brand);font-weight:700;margin-bottom:15px}
@media(min-width:901px){
${[
'.guide-layout{grid-template-columns:1fr 1.3fr}.guide-list li{padding:16px 0 16px 72px}.guide-list li:before{float:left;margin:0 0 0 -66px}',
'.guide-list{grid-template-columns:repeat(3,1fr)}.guide-intro{display:grid;grid-template-columns:1fr 1fr;gap:12px 40px}.guide-intro span{grid-column:1/-1}',
'.guide-layout{grid-template-columns:1.35fr 1fr}.guide-intro{grid-area:1/2;align-self:center}.guide-list li{display:grid;grid-template-columns:52px 1fr 1.4fr;align-items:center;gap:10px}',
'.guide-layout{grid-template-columns:repeat(4,1fr)}.guide-list{display:contents}.guide-list li{align-self:center}.guide-intro{padding:32px}',
'.guide-list{grid-template-columns:1.3fr 1fr 1fr}.guide-intro{margin-right:18%}.guide-list{margin-left:7%}.guide-list li{border-radius:var(--radius);background:var(--brand-light)}.guide-list li:before{background:white}',
'.guide-layout{grid-template-columns:1fr 2fr}.guide-list{grid-template-columns:1fr 1fr}.guide-list li:first-child{grid-column:1/-1;background:var(--brand-light);border-radius:var(--radius)}'
][g]}
}
#main-content #contact-us {background:${c%2?'var(--sheet)':'var(--brand)'}}
#contact-us .contact-card {background:${c%2?'white':'var(--brand-light)'};grid-template-areas:${['"heading details" "action details"','"heading heading" "details action"','"details heading" "details action"','"heading action" "details details"','"heading details" "action details"','"heading" "details" "action"'][c]};grid-template-columns:${['.85fr 1.6fr','2fr 1fr','1.5fr 1fr','1fr auto','1fr 1fr','1fr'][c]};gap:24px;box-shadow:var(--shadow-card)}
#contact-us .contact-grid {gap:16px;${c===4?'grid-template-columns:1fr':''}}
#contact-us .contact-item {border-radius:var(--radius);padding:22px;background:${c%2?'var(--brand-light)':'white'}}
#contact-us .contact-item-icon {background:var(--brand);color:white}
#contact-us .contact-actions {align-self:center}
${c===5?'#contact-us .contact-card{text-align:center;border-block:2px solid var(--brand)}':c===3?'#contact-us .contact-header{background:var(--ink);color:white;border-radius:var(--radius);padding:24px}#main-content #contact-us .section-kicker{color:var(--pop)}':''}
#main-content #gallery {background:var(--sheet)}
#gallery .gallery-item {border:5px solid white;box-shadow:var(--shadow-card);border-radius:${i%2?'var(--radius)':'var(--radius) 42px'}}
#gallery .gallery-header {${s%2?'text-align:center':'border-left:3px solid var(--brand);padding-left:20px'}}
#gallery .gallery-subtitle {${s%2?'margin-inline:auto':''}}
.legal-article {border-top:6px solid var(--brand);border-radius:var(--radius)}
.legal-page .legal-section {background:var(--sheet)}
body .site-footer {background:linear-gradient(${angle}deg,var(--ink) 34%,var(--brand))}
${sm}
${faq}
@media(max-width:1050px) and (min-width:761px){
 #home .hero-content{grid-template-columns:1fr 1fr;grid-template-areas:${side?'"photo title" "photo info" "photo book"':'"title photo" "info photo" "book photo"'} "stats stats" "social social";gap:22px}
 #home .hero-stats-grid{grid-template-columns:repeat(3,1fr)}
 #home .social-links {display:flex;justify-content:center}
}
@media(max-width:760px){
 #home .hero-layout{padding-block:0}
 #home .hero-content {padding:24px 0;box-shadow:none;border:0;background:none;backdrop-filter:none;grid-template-columns:1fr;grid-template-areas:${i%3===1?'"photo" "title"':'"title" "photo"'} "info" "book" "stats" "social";gap:19px}
 #home .hero-visual {width:min(${i%2?86:81}%,344px);padding:9px;--object:32%;margin:0 auto}
 #home .hero-portrait {aspect-ratio:1/1.02}
 #home h1 span {display:inline}
 #home .profile-heading {text-align:${i%3===0?'start':'center'}}
 #home .hero-tools {justify-content:center}
 #home .hero-stat-box+* {border:0}
 #home .hero-stats-grid {grid-template-columns:repeat(2,minmax(0,1fr))}
 #home .hero-stage::after {clip-path:inset(${i%3===1?'0':'14%'} 0 55% 0)}
 #home .social-links {justify-content:center}
 #main-content #gallery .gallery-item {flex-basis:100%;max-width:460px}
 #main-content #contact-us .contact-item {text-align:start;padding:15px}
 #main-content #contact-us .contact-card {padding:16px}
 .guide-list li{padding:17px 5px 15px 62px}
 .guide-list li:before{float:left;margin-left:-61px}
}
@media(min-width:1051px) and (max-width:1250px){#home .hero-content{gap:18px 2.8%}#home .hero-stat-box{padding:12px}}
@media(max-width:480px){#home .social-links{display:grid;grid-template-columns:repeat(4,minmax(44px,1fr))}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
${s%2?'@media(min-width:1000px){#main-content #faq.faq-section>.container{width:var(--measure);max-width:1240px;display:grid;grid-template-columns:1fr 1.6fr;gap:5%}#main-content #faq.faq-section .faq-header{text-align:left}}':''}
`}
module.exports={theme,guide,structural,services,contact,rgb,mix};
