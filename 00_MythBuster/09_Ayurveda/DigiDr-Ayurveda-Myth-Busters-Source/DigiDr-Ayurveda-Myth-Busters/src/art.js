/** Original DigiDr Ayurveda illustrations. Symbolic education; no diagnosis, dose or treatment simulation. */
const P={ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',cream:'#FFF8E8',lilac:'#E7DDF7'};
let ayurvedaSerial=0;
const escapeSvg=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const path=(d,f='none',s=P.ink,extra='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const rect=(x,y,w,h,r=10,f=P.white,s=P.ink,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="3.4" ${extra}/>`;
const circle=(x,y,r,f=P.white,s=P.ink,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="3.4" ${extra}/>`;
const ellipse=(x,y,rx,ry,f=P.white,s='none',extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="3.4" ${extra}/>`;
const dot=(x,y,r=3,f=P.blue)=>circle(x,y,r,f,'none');
const text=(x,y,value,size=18,color=P.ink,anchor='start')=>`<text x="${x}" y="${y}" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="750" fill="${color}" text-anchor="${anchor}">${escapeSvg(value)}</text>`;
const group=(x,y,scale,body,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`;
const motion=(name,body)=>`<g class="${name}">${body}</g>`;
const discovery=body=>motion('story-discovery',body);
const questionProp=body=>motion('question-prop',body);
function backdrop(){return circle(181,176,132,P.ice,'none')+ellipse(80,269,53,31,P.cream)+path('M29 320H331','none',P.line)+dot(43,69,5,P.yellow)+dot(320,281,4,P.yellow);}
function sparkle(x,y,scale=1){return group(x,y,scale,motion('sparkle-soft',path('M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z',P.white,P.blue)));}
function clue(x,y,scale=1){return group(x,y,scale,motion('clue-float',circle(0,0,18,P.yellow,'none')+[-7,0,7].map(n=>dot(n,0,1.8,P.ink)).join('')));}
function label(x,y,value,w=280,size=12){return group(x,y,1,rect(-w/2,-17,w,34,11,P.blue,P.blue)+text(0,5,value,size,P.white,'middle'));}
function check(x,y,scale=1){return group(x,y,scale,circle(0,0,17,P.blue,'none')+path('M-8 0L-2 6L9-7','none',P.white));}
function leaf(x,y,scale=1,angle=0,fill=P.yellow){return group(x,y,scale,path('M-32 30C-46-9-14-43 31-39C37 3 13 39-32 30Z',fill)+path('M-34 36L17-25M-15 14L-18-5M-2 0L17 1','none',P.blue),angle);}
function stem(x,y,scale=1){return group(x,y,scale,path('M0 61V-48','none',P.blue)+group(-19,-23,.61,leaf(0,0,1,-56,P.white))+group(21,5,.62,leaf(0,0,1,46,P.yellow))+group(-18,27,.5,leaf(0,0,1,-58,P.powder)));}
function bottle(x,y,title='HERBAL',fill=P.powder,w=94){return group(x,y,1,motion('bottle-sway',rect(-w/2,-56,w,142,16,P.white)+rect(-w/2+11,-80,w-22,27,7,P.blue)+rect(-w/2+9,-18,w-18,63,10,fill,'none')+text(0,8,title,title.length>10?9.4:12.3,P.ink,'middle')+path('M-15 27H15','none',P.blue)+path(`M${-w/2+14} 62H${w/2-14}`,'none',P.line)));}
function careCard(x,y,w=111,h=163,title='REVIEW',items=[]){return rect(x,y,w,h,12,P.white)+rect(x+24,y-7,w-48,17,5,P.blue)+text(x+w/2,y+35,title,13,P.ink,'middle')+items.map((s,i)=>dot(x+15,y+61+i*29,2.5,P.yellow)+text(x+25,y+65+i*29,s,10.2,P.blue)).join('');}
function rxPack(x,y,scale=1){return group(x,y,scale,rect(-50,-70,100,142,13,P.white)+path('M-48-27H48','none',P.powder,'style="stroke-width:6"')+text(0,-39,'Rx',23,P.blue,'middle')+rect(-34,-7,68,54,8,P.ice,'none')+path('M-21 9H21M-21 24H12','none',P.blue)+text(0,62,'CARE PLAN',9.5,P.ink,'middle'));}
function magnifier(x,y,scale=1){return group(x,y,scale,circle(0,0,28,P.white,P.blue)+path('M20 22L45 48','none',P.ink,'style="stroke-width:9"')+path('M-13-4H13M-13 8H4','none',P.powder));}
function tabletLabel(x,y,word,w=110){return rect(x,y,w,56,11,P.white)+text(x+w/2,y+23,word,11.5,P.blue,'middle')+path(`M${x+17} ${y+38}H${x+w-17}`,'none',P.line);}
function mineral(x,y,scale=1){return group(x,y,scale,path('M-34 12L-18-32L12-45L37-7L16 34L-18 39Z',P.powder)+path('M-18-32L1-1L12-45M1-1L37-7M1-1L16 34M1-1L-34 12M1-1L-18 39','none',P.blue));}
function book(x,y,scale=1){return group(x,y,scale,path('M-57-72H34Q47-72 47-57V66H-45Q-59 66-59 52V-56Q-59-66-57-72Z',P.yellow)+path('M-43-71V50M-43 50H46','none',P.blue)+path('M-43 50Q-58 50-58 60Q-58 70-44 70H46V57','none',P.ink)+text(0,-37,'TRADITION',10.5,P.ink,'middle')+leaf(0,7,.52,0,P.white));}
function turmericRoot(x,y,scale=1){return group(x,y,scale,path('M-53 25Q-63 8-42-1L-24-10L-34-30Q-41-49-23-54Q-9-58-4-40L4-16L26-34Q40-47 51-35Q61-22 46-11L26 6L51 10Q68 15 63 31Q58 43 40 39L13 32L-2 48Q-14 63-27 52Q-36 44-25 31L-18 20L-42 33Q-49 36-53 25Z',P.yellow)+path('M-36 2L-29 14M-18-27L-6-30M16-8L25 3M25 23L29 36M-9 34L2 42','none',P.ink));}
function capsule(x,y,scale=1){return group(x,y,scale,path('M-28-13H28A13 13 0 0 1 28 13H-28A13 13 0 0 1-28-13Z',P.white)+path('M0-11H28A11 11 0 0 1 28 11H0Z',P.blue,'none')+path('M0-12V12','none',P.ink),-31);}
function folder(x,y,scale=1){return group(x,y,scale,path('M-76-46V-69Q-76-79-65-79H-16L-2-63H65Q77-63 77-50V67H-76Z',P.powder)+rect(-76,-45,153,112,13,P.white)+path('M-50 41H49','none',P.line));}
function pregnancySymbol(x,y,scale=1){return group(x,y,scale,circle(-8,-35,11,P.white,P.blue)+path('M-18-16Q-4-24 8-10L16 3Q38 9 31 30Q28 40 11 42H-7L-15 58M-23-9L-31 23L-21 28M-4 42L4 59','none',P.blue)+path('M-3 0L11 15L24 17','none',P.ink));}
function smallCalendar(x,y,w=95,h=93){return rect(x,y,w,h,12,P.white)+path(`M${x} ${y+25}H${x+w}`,'none',P.blue)+path(`M${x+24} ${y-7}V${y+7}M${x+w-24} ${y-7}V${y+7}`,'none',P.ink)+[0,1,2].map(i=>dot(x+23+i*24,y+49,3,P.yellow)).join('')+path(`M${x+20} ${y+71}H${x+w-20}`,'none',P.line);}
function oilBowl(x,y,scale=1){return group(x,y,scale,path('M-65-7Q-56 54 0 56Q56 54 65-7Z',P.white)+ellipse(0,-7,65,17,P.yellow,P.ink)+motion('oil-ripple',ellipse(0,-7,40,7,'none',P.white))+path('M-42 40Q0 58 42 40','none',P.powder));}
function toothbrush(x,y,scale=1){return group(x,y,scale,rect(-12,-37,24,112,12,P.blue)+rect(-17,-76,34,53,11,P.white)+path('M-7-64V-39M3-64V-39M11-61V-40','none',P.blue)+path('M-3 8V48','none',P.white,'style="stroke-width:4"'),14);}
function floss(x,y,scale=1){return group(x,y,scale,rect(-29,-37,58,75,13,P.white)+path('M-18-37V-49Q3-61 20-44L20-33','none',P.blue)+path('M-7-19H18','none',P.ink)+circle(0,9,12,P.yellow,'none'))}
function plate(x,y,scale=1){return group(x,y,scale,circle(0,0,28,P.white,P.blue)+circle(0,0,19,'none',P.line)+leaf(-5,1,.3,30,P.yellow)+path('M-39-28V-10Q-39-2-33-2V27M-33-28V-8M-27-28V-11M39-28V27M39-28Q24-13 39-5','none',P.ink));}
function shoe(x,y,scale=1){return group(x,y,scale,path('M-42 0L-30-26L-10-12L9-7L17 12L43 17Q52 20 49 33H-48L-49 17Z',P.white)+path('M-47 25H49M-9-10L-14 2M2-5L-3 6','none',P.blue)+path('M-29-24L-34-6L-45 5','none',P.yellow,'style="stroke-width:6"'));}
function moon(x,y,scale=1){return group(x,y,scale,path('M10-31C-10-24-13-1 3 12C13 20 25 20 35 15C24 33-3 36-21 18C-42-4-24-37 10-31Z',P.yellow,P.ink));}
function tile(x,y,title,body){return rect(x,y,132,101,16,P.white,P.line)+body+text(x+66,y+85,title,11.5,P.ink,'middle');}

function natural(){return bottle(95,164,'HERBAL',P.ice)+group(248,140,1.05,motion('leaf-float',stem(0,0,1)))+tabletLabel(200,214,'CHECK LABEL',113)+questionProp(clue(185,80,.78))+discovery(label(180,298,'NATURAL STILL NEEDS CARE',280,11.8))+sparkle(312,91,.55);}
function interactions(){return bottle(88,167,'HERBAL',P.ice,86)+rxPack(268,164,.88)+path('M145 159H201','none',P.line,'stroke-dasharray="3 8"')+magnifier(174,174,.65)+questionProp(clue(181,88,.77))+discovery(label(180,298,'CHECK THE COMBINATION',272,12))+sparkle(304,66,.53);}
function ingredients(){return group(92,150,1.08,motion('leaf-float',leaf(0,0,1,0,P.yellow)))+mineral(267,145,1.17)+tabletLabel(38,211,'PLANTS',111)+tabletLabel(211,211,'MINERALS',111)+questionProp(clue(181,92,.8))+discovery(label(180,298,'CHECK EACH FORMULATION',285,11.7))+sparkle(181,234,.53);}
function evidence(){return book(101,163,1.02)+careCard(224,83,105,157,'EVIDENCE',['PRODUCT','STUDY','RESULTS'])+magnifier(184,224,.63)+questionProp(clue(188,94,.75))+discovery(label(180,298,'CHECK EVIDENCE FOR THE CLAIM',300,11))+sparkle(44,86,.52);}
function turmeric(){return group(98,165,1,motion('prop-float',turmericRoot(0,0,1)))+rect(211,85,119,163,14,P.white)+text(270,113,'SUPPLEMENT',11,P.ink,'middle')+capsule(270,163,.85)+path('M231 205H309M231 221H291','none',P.powder)+questionProp(clue(182,97,.75))+discovery(label(180,298,'FOOD AND EXTRACTS DIFFER',286,11.7))+sparkle(179,248,.5);}
function ashwagandha(){return bottle(95,164,'ASHWAGANDHA',P.cream,111)+careCard(224,83,105,165,'REVIEW',['PERSON','PRODUCT','SAFETY'])+questionProp(clue(186,123,.75))+discovery(label(180,298,'SUITABILITY IS INDIVIDUAL',288,11.6))+sparkle(184,68,.53);}
function pregnancy(){return folder(118,167,.94)+pregnancySymbol(118,161,.74)+smallCalendar(229,97,94,98)+text(276,219,'ASK FIRST',12,P.blue,'middle')+questionProp(clue(215,238,.73))+discovery(label(180,298,'PREGNANCY NEEDS SPECIFIC ADVICE',310,10.3))+sparkle(320,244,.52);}
function detox(){return careCard(42,83,128,166,'NEW SYMPTOMS',['NOTICE','ASSESS','REVIEW'])+careCard(214,98,113,151,'CARE',['PRODUCT','HISTORY','PLAN'])+path('M179 163H205','none',P.powder,'style="stroke-width:5"')+label(180,298,'CHECK NEW SYMPTOMS',276,12)+discovery(check(190,241,.6));}
function medicines(){return rxPack(93,164,1.02)+careCard(222,83,108,165,'TOGETHER',['MEDICINES','PRODUCTS','REVIEW'])+path('M156 160H209','none',P.powder,'stroke-dasharray="3 8"')+label(180,298,'KEEP YOUR CARE PLAN',276,12)+discovery(check(184,235,.6));}
function oilpulling(){return oilBowl(100,191,1.02)+toothbrush(255,157,.95)+floss(310,214,.62)+text(100,267,'OIL PULLING',11.5,P.blue,'middle')+questionProp(clue(190,91,.75))+discovery(label(180,298,'KEEP BRUSHING AND CLEANING',300,11.1))+sparkle(42,128,.54);}
function wholecare(){return tile(39,69,'FOOD',plate(105,107,.64))+tile(189,69,'MOVEMENT',group(255,109,.68,motion('prop-float',shoe(0,0,1))))+tile(39,182,'ROUTINES',moon(102,224,.65))+tile(189,182,'CARE',rect(231,202,49,45,7,P.ice,P.blue)+path('M242 215H269M242 229H259','none',P.blue))+questionProp(clue(180,175,.58))+discovery(label(180,302,'A BROADER TRADITION OF CARE',300,10.9));}

const ayurvedaScenes={natural,interactions,ingredients,evidence,turmeric,ashwagandha,pregnancy,detox,medicines,oilpulling,wholecare};
const ayurvedaLabels={
 natural:'An unbranded herbal bottle sits beside a gently moving plant and product-label card. The reveal encourages checking safety even for a natural product. No person becomes ill or is shown being cured.',
 interactions:'A herbal bottle and prescription packet remain separate beside a magnifier. The reveal asks for the combination to be checked. No specific medicine pairing, dose or interaction result is asserted.',
 ingredients:'A plant leaf and symbolic mineral crystal sit above separate ingredient labels. The reveal encourages checking each formulation. The scene does not claim that every Ayurvedic product contains metals or that a mineral is automatically safe or toxic.',
 evidence:'A book representing traditional knowledge sits beside a product-and-study sheet and magnifier. The reveal asks for evidence supporting the specific claim. The traditional book is not dismissed, and no clinical efficacy is certified.',
 turmeric:'A simple turmeric-root drawing sits beside an unbranded supplement label and capsule symbol. The reveal distinguishes food from concentrated extracts. No dose, consumption or liver effect is demonstrated.',
 ashwagandha:'An unbranded bottle labelled ashwagandha sits beside a person, product and safety review card. The reveal highlights individual suitability. No instant relaxation, universal benefit or guaranteed safety is depicted.',
 pregnancy:'A care folder with a small neutral pregnancy symbol sits beside an appointment calendar. The reveal calls for pregnancy-specific advice. There is no fetal animation, treatment recommendation or product approval.',
 detox:'Two calm notes connect new symptoms with assessment and review. Check new symptoms remains visible before and after reveal. No toxins are washed away, symptoms rewarded or illness diagnosed, and the scene stays still.',
 medicines:'A prescription packet sits beside a coordinated-care review card. Keep your care plan remains visible before and after reveal. No medicine is discarded, stopped, replaced or dosed, and the scene stays still.',
 oilpulling:'An oil bowl with a gentle surface ripple sits separately from a toothbrush and interdental-care container. The reveal retains brushing and cleaning. No oil is swallowed, swished or shown removing decay or disease.',
 wholecare:'Four illustrated tiles represent food, movement, daily routines and professional care. The reveal describes a broader tradition. The tiles do not prescribe a routine or imply that every traditional practice has established clinical benefits.'
};
export const sceneIds=Object.freeze(new Set(Object.keys(ayurvedaScenes)));
export function sceneFor(id){const key=Object.hasOwn(ayurvedaScenes,id)?id:'natural',titleId=`ayurveda-story-${++ayurvedaSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="ayurveda-art ayurveda-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${escapeSvg(ayurvedaLabels[key])}</title>${backdrop()}${ayurvedaScenes[key]()}</svg>`;}
export function logoLeaf({decorative=true,mythId='natural'}={}){const key=Object.hasOwn(ayurvedaScenes,mythId)?mythId:'natural',titleId=`ayurveda-logo-${++ayurvedaSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="ayurveda-art ayurveda-leaf-logo" data-myth="${key}" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false"><title id="${titleId}">A small leaf and spark mark for Ayurveda Myth Busters</title><ellipse class="logo-leaf-shadow" cx="47" cy="91" rx="20" ry="3" fill="${P.ink}" opacity=".12"/><g class="logo-leaf-sway">${leaf(45,48,.76,0,P.white)}${motion('face-question',sparkle(80,23,.43))}${motion('face-answer',check(80,23,.43))}</g></svg>`;}
export const sceneCSS=`
.ayurveda-art{display:block;overflow:visible;isolation:isolate}
.ayurveda-art .face-answer,.ayurveda-art .story-discovery{display:none}
.widget[data-scene-state="answer"] .ayurveda-art .face-question,.widget[data-scene-state="answer"] .ayurveda-art .question-prop{display:none}
.widget[data-scene-state="answer"] .ayurveda-art .face-answer,.widget[data-scene-state="answer"] .ayurveda-art .story-discovery{display:inline}
.ayurveda-art [class]{transform-box:fill-box;transform-origin:center}
.widget[data-motion="on"] .ayurveda-art .clue-float{animation:ayurveda-float 5.6s ease-in-out infinite}
.widget[data-motion="on"] .ayurveda-art .sparkle-soft{animation:ayurveda-sparkle 6s ease-in-out infinite}
.widget[data-motion="on"] .ayurveda-art .prop-float{animation:ayurveda-prop 6.2s ease-in-out infinite}
.widget[data-motion="on"] .ayurveda-art .leaf-float{animation:ayurveda-leaf 7s ease-in-out infinite}
.widget[data-motion="on"] .ayurveda-art .bottle-sway{animation:ayurveda-sway 6.5s ease-in-out infinite;transform-origin:50% 90%}
.widget[data-motion="on"] .ayurveda-art .oil-ripple{animation:ayurveda-ripple 5.8s ease-in-out infinite}
.widget[data-motion="on"] .ayurveda-art .story-discovery{animation:ayurveda-reveal .5s ease-out both}
.widget[data-motion="on"] .ayurveda-art .logo-leaf-sway{animation:ayurveda-logo 6.4s ease-in-out infinite}
.widget[data-motion="on"] .ayurveda-art .logo-leaf-shadow{animation:ayurveda-shadow 6.4s ease-in-out infinite}
.widget[data-motion="on"] .ayurveda-art-detox *,.widget[data-motion="on"] .ayurveda-art-medicines *,.widget[data-motion="on"] .ayurveda-leaf-logo[data-myth="detox"] *,.widget[data-motion="on"] .ayurveda-leaf-logo[data-myth="medicines"] *{animation:none!important}
.motion-paused .ayurveda-art *,[data-motion="off"] .ayurveda-art *{animation:none!important;transition:none!important}
@keyframes ayurveda-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes ayurveda-sparkle{0%,100%{transform:scale(.92);opacity:.65}50%{transform:scale(1.04);opacity:1}}
@keyframes ayurveda-prop{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(1deg)}}
@keyframes ayurveda-leaf{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(1.4deg)}}
@keyframes ayurveda-sway{0%,100%{transform:rotate(-1.1deg)}50%{transform:rotate(1.1deg)}}
@keyframes ayurveda-ripple{0%,100%{transform:scaleX(.88);opacity:.65}50%{transform:scaleX(1.08);opacity:1}}
@keyframes ayurveda-reveal{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
@keyframes ayurveda-logo{0%,100%{transform:translateY(0) rotate(-1deg)}45%{transform:translateY(-3px) rotate(1.7deg)}75%{transform:translateY(-1px) rotate(-1.4deg)}}
@keyframes ayurveda-shadow{0%,100%{transform:scaleX(1);opacity:.12}45%{transform:scaleX(.82);opacity:.07}75%{transform:scaleX(.95);opacity:.11}}
@media(prefers-reduced-motion:reduce){.ayurveda-art *{animation:none!important;transition:none!important}}
`;
