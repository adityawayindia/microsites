/** Original DigiDr Homeopathy illustrations. Educational symbols, not product or treatment demonstrations. */
const P={ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',cream:'#FFF8E8',lilac:'#E7DDF7'};
let homeopathySerial=0;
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
function leaf(x,y,scale=1,angle=0){return group(x,y,scale,path('M-32 30C-46-9-14-43 31-39C37 3 13 39-32 30Z',P.yellow)+path('M-34 36L17-25M-15 14L-18-5M-2 0L17 1','none',P.blue),angle);}
function plant(x,y,scale=1){return group(x,y,scale,path('M0 64V-44','none',P.blue)+leaf(-18,-24,.62,-54)+leaf(20,6,.65,46)+leaf(-17,29,.48,-56));}
function bottle(x,y,title='REMEDY',width=98){return group(x,y,1,motion('bottle-sway',rect(-width/2,-57,width,144,16,P.white)+rect(-width/2+10,-81,width-20,28,7,P.blue)+rect(-width/2+9,-17,width-18,39,9,P.ice,'none')+text(0,7,title,title.length>9?10:12.3,P.ink,'middle')+circle(-18,54,7,P.white,P.blue)+circle(1,62,7,P.white,P.blue)+circle(20,48,7,P.white,P.blue)));}
function careCard(x,y,w=111,h=163,title='REVIEW',items=[]){return rect(x,y,w,h,12,P.white)+rect(x+24,y-7,w-48,17,5,P.blue)+text(x+w/2,y+35,title,title.length>9?11.2:13,P.ink,'middle')+items.map((s,i)=>dot(x+15,y+61+i*29,2.5,P.yellow)+text(x+25,y+65+i*29,s,10.2,P.blue)).join('');}
function rxPack(x,y,scale=1){return group(x,y,scale,rect(-50,-70,100,142,13,P.white)+path('M-48-27H48','none',P.powder,'style="stroke-width:6"')+text(0,-39,'Rx',23,P.blue,'middle')+rect(-34,-7,68,54,8,P.ice,'none')+path('M-21 9H21M-21 24H12','none',P.blue)+text(0,62,'CARE PLAN',9.5,P.ink,'middle'));}
function magnifier(x,y,scale=1){return group(x,y,scale,circle(0,0,28,P.white,P.blue)+path('M20 22L45 48','none',P.ink,'style="stroke-width:9"')+path('M-13-4H13M-13 8H4','none',P.powder));}
function littleLabel(x,y,value,w=113){return rect(x,y,w,46,10,P.white,P.line)+text(x+w/2,y+28,value,11.3,P.blue,'middle');}
function drop(x,y,scale=1){return group(x,y,scale,path('M0-37C-10-20-27-5-27 13A27 27 0 0 0 27 13C27-5 10-20 0-37Z',P.powder,P.blue)+path('M-15 11Q-15 24-4 28','none',P.white,'style="stroke-width:5"'));}
function studySheet(x,y,w=120,h=166){return rect(x,y,w,h,13,P.white)+text(x+w/2,y+29,'STUDY',13,P.ink,'middle')+rect(x+14,y+44,w-28,44,8,P.ice,'none')+path(`M${x+25} ${y+58}H${x+w-25}M${x+25} ${y+73}H${x+w-39}`,'none',P.blue)+text(x+16,y+113,'METHOD',10.2,P.blue)+text(x+16,y+139,'RESULTS',10.2,P.blue);}
function calendar(x,y,w=115,h=130){return rect(x,y,w,h,13,P.white)+path(`M${x} ${y+33}H${x+w}`,'none',P.blue)+path(`M${x+25} ${y-7}V${y+10}M${x+w-25} ${y-7}V${y+10}`,'none',P.ink)+text(x+w/2,y+24,'VACCINES',11.4,P.blue,'middle')+[0,1,2].map(i=>rect(x+19+i*29,y+52,16,16,4,i===0?P.yellow:P.ice,'none')).join('')+path(`M${x+19} ${y+89}H${x+w-19}M${x+19} ${y+108}H${x+w-38}`,'none',P.line);}
function teethingRing(x,y,scale=1){return group(x,y,scale,circle(0,0,44,P.yellow)+circle(0,0,23,P.white,P.ink)+[-27,0,27].map(n=>circle(n,-32,10,P.white,P.ink)).join('')+path('M-28 28Q0 45 28 28','none',P.blue));}
function infantProduct(x,y){return rect(x,y,108,146,14,P.white)+rect(x+13,y+14,82,41,8,P.ice,'none')+text(x+54,y+32,'BABY',12,P.blue,'middle')+text(x+54,y+47,'PRODUCT',10.2,P.blue,'middle')+path(`M${x+19} ${y+76}H${x+88}M${x+19} ${y+92}H${x+72}`,'none',P.line)+text(x+54,y+124,'CHECK LABEL',9.5,P.ink,'middle');}
function inhaler(x,y,scale=1){return group(x,y,scale,rect(-29,-89,52,90,11,P.white)+path('M-39-37H31V18H61V67H-39Z',P.blue)+rect(-27,-28,44,36,7,P.powder,'none')+path('M36 30H60M-24 34H10','none',P.white,'style="stroke-width:5"')+text(-4,53,'PLAN',10.5,P.white,'middle'));}
function monitor(x,y,scale=1){return group(x,y,scale,rect(-50,-67,100,141,17,P.white)+text(0,-42,'MONITOR',10.4,P.blue,'middle')+rect(-33,-25,66,48,8,P.ice,P.line)+path('M-17-2H17','none',P.powder,'style="stroke-width:5"')+circle(0,48,11,P.yellow,'none'));}
function speech(x,y){return path(`M${x+14} ${y}H${x+136}Q${x+150} ${y} ${x+150} ${y+14}V${y+80}Q${x+150} ${y+94} ${x+136} ${y+94}H${x+56}L${x+30} ${y+115}V${y+94}H${x+14}Q${x} ${y+94} ${x} ${y+80}V${y+14}Q${x} ${y} ${x+14} ${y}Z`,P.white)+text(x+75,y+39,'I FEEL',18,P.ink,'middle')+text(x+75,y+64,'BETTER',18,P.blue,'middle');}
function historyBook(x,y,scale=1){return group(x,y,scale,path('M-57-72H34Q47-72 47-57V66H-45Q-59 66-59 52V-56Q-59-66-57-72Z',P.yellow)+path('M-43-71V50M-43 50H46','none',P.blue)+path('M-43 50Q-58 50-58 60Q-58 70-44 70H46V57','none',P.ink)+text(0,-40,'HISTORY',12,P.ink,'middle')+circle(0,3,24,P.white,P.blue)+path('M0-13V3L11 10','none',P.blue));}

function herbal(){return bottle(94,163,'HOMEOPATHY',110)+group(254,142,1,motion('leaf-float',plant(0,0,.93)))+littleLabel(205,221,'HERBAL',117)+questionProp(clue(183,80,.76))+discovery(label(180,298,'DIFFERENT APPROACHES',278,12))+sparkle(318,95,.5);}
function dilution(){return rect(41,74,131,180,15,P.white)+text(106,103,'DILUTION',13,P.ink,'middle')+drop(106,156,.72)+littleLabel(53,209,'PRODUCT LABEL',107)+studySheet(219,111,111,143)+questionProp(clue(199,82,.72))+discovery(label(180,298,'A LABEL IS NOT PROOF OF BENEFIT',310,10.4))+sparkle(191,231,.5);}
function safety(){return bottle(103,163,'REMEDY',104)+careCard(230,82,101,169,'SAFETY',['PERSON','PRODUCT','QUALITY'])+magnifier(175,228,.57)+questionProp(clue(188,83,.75))+discovery(label(180,298,'SAFETY STILL NEEDS CHECKING',300,11.4))+sparkle(44,252,.45);}
function interactions(){return bottle(86,164,'REMEDY',88)+rxPack(278,164,.9)+path('M145 162H210','none',P.powder,'stroke-dasharray="3 8"')+magnifier(176,182,.67)+questionProp(clue(181,84,.75))+discovery(label(180,298,'REVIEW THE WHOLE COMBINATION',306,10.8))+sparkle(318,74,.48);}
function aggravation(){return careCard(40,80,132,171,'SYMPTOMS',['NEW','WORSENING','REVIEW'])+careCard(222,105,108,146,'CARE',['ASSESS','REVIEW'])+path('M182 168H211','none',P.powder,'style="stroke-width:5"')+label(180,298,'WORSENING NEEDS ATTENTION',304,11.3)+discovery(check(194,239,.59));}
function vaccines(){return calendar(43,94,133,158)+bottle(275,164,'NOSODES',94)+label(180,298,'KEEP VACCINATION ON TRACK',300,11.6)+discovery(check(194,231,.58));}
function children(){return teethingRing(102,162,1.05)+infantProduct(221,100)+littleLabel(45,230,'TEETHING',116)+label(180,298,'ASK A CHILD HEALTH CLINICIAN',308,10.7)+discovery(check(191,239,.58));}
function asthma(){return inhaler(101,175,1.02)+careCard(226,84,103,169,'CARE PLAN',['INHALERS','REVIEW','FOLLOW UP'])+label(180,298,'KEEP YOUR ASTHMA CARE PLAN',304,11.1)+discovery(check(192,239,.6));}
function diabetes(){return rxPack(92,163,1.03)+monitor(273,151,1)+littleLabel(212,238,'MONITORING',121)+label(180,298,'KEEP PRESCRIBED DIABETES CARE',310,10.4)+discovery(check(187,229,.6));}
function testimonials(){return group(44,77,1,motion('prop-float',speech(0,0)))+magnifier(277,134,.85)+path('M67 234H295','none',P.powder,'style="stroke-width:5"')+[67,181,295].map(x=>circle(x,234,11,P.yellow,P.ink)).join('')+text(67,265,'TIME',10.4,P.blue,'middle')+text(181,265,'OTHER CARE',10.4,P.blue,'middle')+text(295,265,'CONTEXT',10.4,P.blue,'middle')+questionProp(clue(215,83,.65))+discovery(label(180,302,'RECOVERY HAS MANY FACTORS',300,11.4));}
function evidence(){return historyBook(102,163,1.03)+studySheet(222,80,108,169)+magnifier(184,237,.62)+questionProp(clue(185,89,.72))+discovery(label(180,302,'HISTORY IS NOT CLINICAL PROOF',308,10.8))+sparkle(43,82,.5);}

const homeopathyScenes={herbal,dilution,safety,interactions,aggravation,vaccines,children,asthma,diabetes,testimonials,evidence};
const homeopathyLabels={
 herbal:'An unbranded bottle labelled homeopathy sits separately from a plant labelled herbal. The reveal identifies different approaches. A plant is not shown being processed into a homeopathic remedy, and no product is endorsed.',
 dilution:'A product label marked dilution sits beside a clinical study sheet. The reveal explains that the label alone is not proof of benefit. No dilution recipe, concentration ratio, energy effect or increasing potency ladder is depicted.',
 safety:'A remedy bottle, product-label magnifier and safety review sheet share the scene. The reveal calls for checking safety. The drawing does not imply that all products are pure sugar, universally safe or universally harmful.',
 interactions:'An unbranded remedy bottle and prescription packet remain separate beside a magnifier. The reveal calls for reviewing the whole combination. No specific interaction, timing schedule or mixing instruction is given.',
 aggravation:'A note about new or worsening symptoms sits beside a care review sheet. Worsening needs attention remains visible in both states. No symptom is celebrated as healing and the scene remains still.',
 vaccines:'A vaccination record remains beside, and separate from, an unbranded bottle labelled nosodes. Keep vaccination on track remains visible in both states. No vaccine is removed, replaced or portrayed as harmful. The scene remains still.',
 children:'A teething ring sits separately from an unbranded infant-product box. Ask a child health clinician remains visible in both states. No baby is depicted, no product is administered, and no remedy is recommended. The scene remains still.',
 asthma:'A simple inhaler remains beside a care-plan checklist. Keep your asthma care plan remains visible in both states. No inhaler is discarded, replaced, demonstrated or dosed. The scene remains still.',
 diabetes:'A prescription packet and a symbolic monitoring device with a blank display remain together. Keep prescribed diabetes care remains visible in both states. No glucose number, cure, normalisation or medicine withdrawal is depicted. The scene remains still.',
 testimonials:'A speech bubble reading I feel better sits above a timeline labelled time, other care and context, beside a magnifier. The reveal identifies multiple factors in recovery. The person’s improvement is respected without assigning its cause.',
 evidence:'A history book sits beside a study sheet and magnifier. The reveal distinguishes a long history from clinical proof. The drawing does not erase historical experience or claim that a treatment has been proven effective.'
};
export const sceneIds=Object.freeze(new Set(Object.keys(homeopathyScenes)));
export function sceneFor(id){const key=Object.hasOwn(homeopathyScenes,id)?id:'herbal',titleId=`homeopathy-story-${++homeopathySerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="homeopathy-art homeopathy-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${escapeSvg(homeopathyLabels[key])}</title>${backdrop()}${homeopathyScenes[key]()}</svg>`;}
export function logoRemedy({decorative=true,mythId='herbal'}={}){const key=Object.hasOwn(homeopathyScenes,mythId)?mythId:'herbal',titleId=`homeopathy-logo-${++homeopathySerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="homeopathy-art homeopathy-remedy-logo" data-myth="${key}" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false"><title id="${titleId}">A small remedy-bottle and spark mark for Homeopathy Myth Busters</title><ellipse class="logo-remedy-shadow" cx="48" cy="91" rx="20" ry="3" fill="${P.ink}" opacity=".12"/><g class="logo-remedy-sway">${rect(26,26,46,57,10,P.white)}${rect(31,14,36,16,5,P.blue)}${rect(33,39,32,14,5,P.ice,'none')}${circle(39,64,4.5,P.white,P.blue)}${circle(54,72,4.5,P.white,P.blue)}${circle(60,61,4.5,P.white,P.blue)}${motion('face-question',sparkle(82,25,.43))}${motion('face-answer',check(82,25,.43))}</g></svg>`;}
export const sceneCSS=`
.homeopathy-art{display:block;overflow:visible;isolation:isolate}
.homeopathy-art .face-answer,.homeopathy-art .story-discovery{display:none}
.widget[data-scene-state="answer"] .homeopathy-art .face-question,.widget[data-scene-state="answer"] .homeopathy-art .question-prop{display:none}
.widget[data-scene-state="answer"] .homeopathy-art .face-answer,.widget[data-scene-state="answer"] .homeopathy-art .story-discovery{display:inline}
.homeopathy-art [class]{transform-box:fill-box;transform-origin:center}
.widget[data-motion="on"] .homeopathy-art .clue-float{animation:homeopathy-float 5.7s ease-in-out infinite}
.widget[data-motion="on"] .homeopathy-art .sparkle-soft{animation:homeopathy-sparkle 6.1s ease-in-out infinite}
.widget[data-motion="on"] .homeopathy-art .prop-float{animation:homeopathy-prop 6.3s ease-in-out infinite}
.widget[data-motion="on"] .homeopathy-art .leaf-float{animation:homeopathy-leaf 7s ease-in-out infinite}
.widget[data-motion="on"] .homeopathy-art .bottle-sway{animation:homeopathy-sway 6.6s ease-in-out infinite;transform-origin:50% 90%}
.widget[data-motion="on"] .homeopathy-art .story-discovery{animation:homeopathy-reveal .5s ease-out both}
.widget[data-motion="on"] .homeopathy-art .logo-remedy-sway{animation:homeopathy-logo 6.5s ease-in-out infinite}
.widget[data-motion="on"] .homeopathy-art .logo-remedy-shadow{animation:homeopathy-shadow 6.5s ease-in-out infinite}
.widget[data-motion="on"] .homeopathy-art-aggravation *,.widget[data-motion="on"] .homeopathy-art-vaccines *,.widget[data-motion="on"] .homeopathy-art-children *,.widget[data-motion="on"] .homeopathy-art-asthma *,.widget[data-motion="on"] .homeopathy-art-diabetes *,
.widget[data-motion="on"] .homeopathy-remedy-logo[data-myth="aggravation"] *,.widget[data-motion="on"] .homeopathy-remedy-logo[data-myth="vaccines"] *,.widget[data-motion="on"] .homeopathy-remedy-logo[data-myth="children"] *,.widget[data-motion="on"] .homeopathy-remedy-logo[data-myth="asthma"] *,.widget[data-motion="on"] .homeopathy-remedy-logo[data-myth="diabetes"] *{animation:none!important}
.motion-paused .homeopathy-art *,[data-motion="off"] .homeopathy-art *{animation:none!important;transition:none!important}
@keyframes homeopathy-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes homeopathy-sparkle{0%,100%{transform:scale(.92);opacity:.65}50%{transform:scale(1.04);opacity:1}}
@keyframes homeopathy-prop{0%,100%{transform:translateY(0) rotate(-.8deg)}50%{transform:translateY(-3px) rotate(.8deg)}}
@keyframes homeopathy-leaf{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(1.4deg)}}
@keyframes homeopathy-sway{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}
@keyframes homeopathy-reveal{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
@keyframes homeopathy-logo{0%,100%{transform:translateY(0) rotate(-.8deg)}45%{transform:translateY(-2.5px) rotate(1.3deg)}75%{transform:translateY(-1px) rotate(-1deg)}}
@keyframes homeopathy-shadow{0%,100%{transform:scaleX(1);opacity:.12}45%{transform:scaleX(.84);opacity:.07}75%{transform:scaleX(.96);opacity:.11}}
@media(prefers-reduced-motion:reduce){.homeopathy-art *{animation:none!important;transition:none!important}}
`;
