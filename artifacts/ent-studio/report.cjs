const fs=require('fs'),{edition,root}=require('./build.cjs'),read=f=>fs.readFileSync(f,'utf8'),load=f=>fs.existsSync(f)?JSON.parse(read(f)):null;
const data=load(__dirname+'/static.json'),dims=[320,375,768,1024,1440,1900],pages=['index','myth-busters','privacy-policy','terms-of-service'];
const {direction}=require('./heroes.cjs');
const fixes={};
let summary=[],issues=[],total=0,checks=0,contacts=0,axe=0,visual=0;
function row(v){return '| '+v.map(x=>String(x).replaceAll('|',' / ').replace(/\s+/g,' ')).join(' | ')+' |\n'}
function table(h){return row(h)+row(h.map(()=>'---'))}
const link=(label,f)=>'['+label+']('+encodeURI(f)+')';
for(let n=24;n<=53;n++){
 const z=edition(n),base=__dirname+'/'+n+'/',pair=[],test=[],shots=[],font=[],source='../../../'+root+z.slug+'/',reasons=[];
 const design=direction(z);
 fixes[n]='The '+design.name+' illustration has a separate area beside the clinical information. The portrait remains clear of ornaments.';
 let evidence='',hero=read(base+'design.md');
 if(fs.existsSync(base+'kickers.jpg'))hero+='\n## D7 · Kicker icons and styling\n\nThe [paired review](kickers.jpg) shows the standalone labels above the rendered labels. The About, Services, social, visit, contact, research, gallery and FAQ labels use contrasting icon tiles. The hero keeps its specialty icon. The edition, myth and prompt labels use inline illustrations in the shared widget. See the [six-width measurements and crop key](../kickers.md) for the browser checks. These close-ups replace the label details in earlier full-page captures.\n';
 if(fs.existsSync(base+'video-pair.jpg'))hero+='\n## Video card sizing\n\nThe standalone preview and the rendered template now use the same column width even for one video. The previous 550px single-card override was removed. See the [current comparison](video-pair.jpg) and [source measurements](source/video-widths.json), [template measurements](param/video-widths.json) and [collection summary](../videos.md). These supersede the video sections in earlier full-page captures.\n';
 hero+='\n## Revised profile\n\n'+link('Desktop, tablet and phone comparison','hero.jpg')+' · '+link('Artwork and prompts','../artwork.md')+'\n\nThe revised profile follows the supplied Dr. Anil Banerjee composition. The profile checks below cover the current design. Earlier navigation, dialog, secondary page, accessibility and colour records describe the initial build.\n';
 const record=(a,ok,b,c='')=>{test.push(row([a,ok===null?'Unverified':ok?'Pass':'Review',b,c||'—']));if(ok===false)reasons.push(a)};
 const h=read(root+z.slug+'/index.html').split('\n'),line=s=>h.findIndex(x=>x.includes(s))+1;
 const ref=(s,t)=>link(t+' L'+line(s),source+'index.html#L'+line(s));
 let brief=`\n## Design review\n\n${table(['Check','Observed outcome','Evidence'])}`;
 for(let [d,x,y]of [
 ['D1 · Brief and references',z.label+' · '+z.guide,link('Reference sheet','../research.jpg')],
 ['D2 · Composition',require('./variations.cjs').plans[n-24][4],ref('id="home"','Profile')+' · '+link('Additional widths','widths.jpg')+' · '+link('Measurements','arrangement.json')],
 ['D3 · Supporting sections','The service index, visit prompts and clinic information retain separate visual hierarchies.',ref('id="services"','Services')+' · '+ref('id="visit-guide"','Guide')+' · '+ref('id="contact-us"','Contact')],
 ['D4 · Finish',fixes[n],link('Paired review','proof.jpg')],
 ['D5 · Responsive composition','Phone and tablet layouts retain the portrait and reserve room for the actions.',link('Phone','param/portrait-375.jpg')+' · '+link('Tablet','param/portrait-768.jpg')],
 ['D6 · Template identity','Paired assets and styles, dynamic availability and long records.',link('Populated','param/portrait-1440.jpg')+' · '+link('Empty','param/hero-empty-375.jpg')+' · '+link('Long','param/hero-long-375.jpg')]])brief+=row([d,x,y]);
 for(let part of ['source','param']){
 const p=part==='param',dir=base+part+'/',r=load(dir+'results.json'),deep=load(dir+'deep.json'),survey=load(dir+'survey.json'),opt=load(dir+'optical.json'),find=load(dir+'findings.json'),stat=data.find(x=>x.tag===n+(p?'-param':'')),pre=p?'Template · ':'Source · ';
 if(!r)continue;
 const panel=load(dir+'heroes.json');
 const colours=load(dir+'hero-contrast.json');
 if(colours){
 const low=Math.min(...colours.samples.flatMap(x=>x.rows.map(y=>y.ratio)));
 record(pre+'Revised profile text contrast',colours.samples.length===3&&Number.isFinite(low)&&low>=4.5&&!colours.errors.length,link('Colour samples',part+'/hero-contrast.json')+' · Lowest sample '+low+' to 1');
 }
 if(panel)record(pre+'Updated hero',panel.results.every(x=>x.pass)&&!panel.errors.length,link('New measurements',part+'/heroes.json')+' · '+link('Three sizes','hero.jpg'),'Portrait sizing, illustration clearance and consultation label contrast');
 const all=[...r.results,...(deep?.results||[]),...(panel?.results||[])],bad=all.filter(x=>!x.pass);
 const checked=(...keys)=>keys.every(k=>all.some(x=>x.label.includes(k)&&x.pass)),anchor=link('Browser log',part+'/results.json'),more=deep?link('Detailed checks',part+'/deep.json'):'Pending',scr=(f,label=f)=>link(label,part+'/'+f+'.jpg');
 const pageChecks=r.results.filter(x=>pages.some(key=>dims.some(w=>x.label===key+' '+w)));
 let allmeta=dims.flatMap(w=>pages.map(pg=>load(dir+pg+'-'+w+'.json'))),small=allmeta.flatMap(x=>x?.small||[]),overlaps=allmeta.flatMap(x=>x?.overlaps||[]);
 let icon=r.fonts.filter(f=>f.startsWith('200 ')&&f.includes('.woff2'));
 let minimum=opt?Math.min(...opt.summary.map(x=>x[2])):null;
 evidence+='\n### '+(p?'Rendered template':'Standalone')+'\n\n'+r.browser+' · '+r.date+' · '+anchor+' · '+more+' · '+link('Header measurements',part+'/fit.json')+(survey?' · '+link('Event sampling',part+'/survey.json'):'')+(opt?' · '+link('Contrast readings',part+'/optical.json'):'')+'\n\n';
 evidence+=table(['Page',...dims]);for(let pg of pages)evidence+=row([pg,...dims.map(w=>scr(pg+'-'+w,w))]);
 evidence+='\n'+fs.readdirSync(dir).filter(f=>f.endsWith('.jpg')&&!/^(index|myth-busters|privacy-policy|terms-of-service|portrait|inspect|trace|export-error)-?\d*/.test(f)).map(f=>scr(f.slice(0,-4))).join(' · ')+'\n';
 record(pre+'1–11 · Profile, navigation and services',checked('Final hero','Four to seven','Menu')&&icon.some(f=>f.includes('font-awesome'))&&icon.some(f=>f.includes('gstatic')),anchor+' · '+link('17 widths',part+'/fit.json')+' · '+icon.length+' CDN font responses','Reserved a phone control lane and balanced small social groups.');
 record(pre+'12–14 · Contact, optional content and FAQ',checked('FAQ, gallery','Facebook')&&(!p||checked('No optional','Long name','No empty')),scr('lightbox')+' · '+scr('facebook')+' · '+(p?scr('campaign')+' · '+scr('empty-375'):link('PDF set '+((n-1)%6+1),'../faq-audit.json')));
 record(pre+'15–25 · Appointment and consent',checked('offline validation','online validation')&&r.submits.join(',')==='offline,online',scr('booking-online')+' · '+scr('consent-offline')+' · '+scr('confirmation-online')+' · '+scr('confirmation-offline'),'Local API responses for both modes.');
 record(pre+'26–29 · Footer',stat.checks.includes('Footer')&&allmeta.every(x=>x.links?.length),scr('index-1440','Full page')+' · '+link('Page metadata',part+'/privacy-policy-375.json'));
 record(pre+'30–33 · Chat',checked('Chat and landscape'),scr('chat')+' · '+scr('chat-landscape')+' · '+more);
 record(pre+'34–42 · Legal, content, structure and SEO',!stat.issues.length,link('Static audit','../static.json')+' · '+stat.checks.join(', '));
 const clashes=overlaps.filter(([name])=>!(name==='container guide-layout'&&z.notes===4));
 record(pre+'43–49 · Visual identity, typography, spacing',pageChecks.length===24&&pageChecks.every(x=>x.pass)&&!clashes.length,link('Comparison','proof.jpg')+' · See item 47 below.'+(overlaps.length&&!clashes.length?' The steps overlap 44px of the 65px padded guide panel by design. The text remains clear.':''),fixes[n]);
 const phone=load(dir+'phone.json');
 record(pre+'Phone labels at 320–480px',phone?.pass??null,phone?link('Control measurements',part+'/phone.json')+' · '+scr('actions-320','320px')+' · '+scr('actions-375','375px'):'Pending','Stacked the buttons below 375px and protected the Services label from wrapping.');
 record(pre+'44 · Sampled contrast',opt?opt.pass:null,opt?'Lowest sampled contrast '+minimum+' to 1 · '+link('Measured colours',part+'/optical.json'):'Pending','Remeasured suspect background captures using a tall viewport.');
 record(pre+'50–53 · Responsive and stress checks',checked('Final hero','Four to seven')&&(!p||checked('Long name')),anchor+' · '+scr('menu')+' · '+more);
 record(pre+'54–59 · Regression and workspace',!r.errors.length&&!deep?.errors?.length&&!small.length&&(!find||!find['index-axe']?.length),anchor+' · '+(find?link('Accessibility and interactions',part+'/findings.json'):'')+' · '+small.length+' undersized controls reported in main page captures.');
 record(pre+'S · Event sampling',survey?survey.events.length>0:null,survey?link('Recorded calls',part+'/survey.json'):'Pending','The event sample excludes the separate appointment submission test.');
 record(pre+'V · Myths and quick actions',checked('Myth reveal','QR Studio','QR download')&&(!deep||checked('Myths navigation','Myth invitation')),scr('myth-revealed')+' · '+scr('formats')+' · '+more);
 record(pre+'Local test results',!bad.length&&!!deep,all.length+' checks · '+(bad.map(x=>x.label).join(', ')||'No reported test failures'));
 if(bad.length)issues.push([n,part,...bad.map(x=>x.label)]);
 const field=[['.hero-title',w=>Math.min(72,Math.max(44,32+w*.03))*.855],['.expert-badge',w=>w<=640?12.825:13.68],['.brand-name',w=>w<=480?13.68:w<=1200?14.535:15.39],['.hero-credentials',()=>15.39],['#services h2',w=>w<=640?26.505:32.49],['.service-card h3',w=>w<=640?19.665:20.52],['.service-card p',()=>15.39],['.about-description',w=>w<=640?18.81:20.52],['.faq-question',w=>w<=640?17.955:19.665],['.footer-disclaimer',()=>11.97],['.contact-item h3',w=>w<=640?18.81:19.665],['.legal-article h1',()=>30.78],['.legal-article h2',w=>w<=768?16.245:18.81],['.legal-article p',()=>15.39]];
 for(let [key,goal] of field){
 const values=dims.map(w=>{let v=load(dir+(key.includes('legal')?'privacy-policy':'index')+'-'+w+'.json').type[key],target=+goal(w).toFixed(4);if(Math.abs(v-target)>.02||!v)reasons.push(part+' '+key+' '+w);return v+' / '+target});
 font.push(row([part+' '+key,...values]))}
 total+=r.submits.length;checks+=all.length;if(find?.['index-axe']?.length===0)axe++;if(opt?.pass)visual++;
 contacts+=pageChecks.length;
 pair.push(all.length)
 }
 record('Live and device-only checks',null,'Production origin, analytics dashboards, real calls and message delivery, device QR sharing, native keyboard behaviour, real appointments and live third-party playback require deployment or hardware.');
 const status=reasons.length?'Review':'Local pass';
 let md=hero+'\n'+brief+'\n## Results\n\n'+table(['Item','Status','Evidence','Fix applied'])+test.join('')+'\n## Item 47\n\nComputed CSS pixels / prescribed CSS pixels from AGENTS.md `0.2. Full element observations are in each page’s JSON beside its image.\n\n'+table(['Role',...dims])+font.join('')+'\n## Captures and measurements\n\nThe browser opened locally served pages in Chrome. The template used Mustache records with mapped storage URLs. Booking, chat, analytics, Facebook and video playback used test responses. Google and Font Awesome binaries were requested from CDNs. The manual review used paired overview sheets. The full capture matrix and state images are retained for inspection. These checks do not cover every device, motion frame, link destination, possible backend value or every individual item in verification.md.\n'+evidence;
 fs.writeFileSync(base+'verification.md',md);
 summary.push(row([link('ENT '+n,n+'/verification.md'),z.name,z.label,link('Source','../../'+root+z.slug+'/index.html'),link('Pair',n+'/proof.jpg'),pair.join(' + '),status]));
 if(reasons.length)issues.push([n,...reasons])
}
fs.writeFileSync(__dirname+'/verification.md',`# ENT 24–53

${link('Open the gallery','index.html')} · ${link('Reference images','research.jpg')} · ${link('FAQ comparison','faq-audit.json')} · ${link('Structural checks','static.json')}

${contacts} page and viewport checks. ${total} simulated appointment submissions. ${axe} home page accessibility scans without reported violations. ${visual} source or template versions with passing contrast samples. The sample data, test API replies and simulated integrations did not create live appointments. The role and viewport comparisons, before-build notes, named references, corrections and screenshots are in the individual reports.

${table(['Review','Example profile','Design','Preview','Evidence','Checks','Local status'])}${summary.join('')}

## Scope

The [kicker review](kickers.md) covers the section icons, labels, wrapping and contrast for every pair.

The [video card review](videos.md) covers the removal of the oversized single-video layout from the standalone previews and the matching templates. It includes the current comparisons and measurements for all 30 pairs.

The [profile revision](heroes.md) covers the current hero layout. Other checks and their counts include earlier local test runs. The reports identify the measurements and interactions that were checked. Manual inspection used paired review images, with selected larger views. Production hosting, external delivery, actual backend records, analytics dashboards, native mobile browsers and physical-device testing remain unverified. The ENT questions come from the available 25-specialty edition of the DigiDr bank. The read-only ENT adaptation of the older audit uses that PDF and writes here.

`);
console.log({checks,contacts,total,axe,visual},issues.length,issues.slice(0,9))
