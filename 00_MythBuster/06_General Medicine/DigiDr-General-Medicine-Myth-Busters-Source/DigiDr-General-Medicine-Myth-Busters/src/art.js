/** Original DigiDr General Medicine illustrations. Symbolic education, never diagnostic readings. */
const P={ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',cream:'#FFF8E8',lilac:'#E7DDF7',peach:'#F3CDB5',tan:'#BD8C70',leaf:'#B9D6C8'};
let generalMedicineSerial=0;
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
function backdrop(){return circle(181,176,132,P.ice,'none')+ellipse(91,267,56,36,P.cream)+path('M29 320H331','none',P.line)+dot(44,68,5,P.yellow)+dot(319,282,4,P.yellow);}
function sparkle(x,y,scale=1){return group(x,y,scale,motion('sparkle-soft',path('M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z',P.white,P.blue)));}
function clue(x,y,scale=1){return group(x,y,scale,motion('clue-float',circle(0,0,18,P.yellow,'none')+[-7,0,7].map(n=>dot(n,0,1.8,P.ink)).join('')));}
function label(x,y,value,w=200,size=12.5){return group(x,y,1,rect(-w/2,-17,w,34,11,P.blue,P.blue)+text(0,5,value,size,P.white,'middle'));}
function check(x,y,scale=1){return group(x,y,scale,circle(0,0,17,P.blue,'none')+path('M-8 0L-2 6L9-7','none',P.white));}
function calendar(x,y,w=110,h=140){return rect(x,y,w,h,14,P.white)+rect(x,y,w,30,11,P.yellow)+path(`M${x+24} ${y-6}V${y+13}M${x+w-24} ${y-6}V${y+13}`);}
function careCard(x,y,w=112,h=140,title='CARE'){const offsets=[58,80,102].filter(n=>n<h-13),lines=offsets.map((n,i)=>`M${x+15} ${y+n}H${x+w-[15,26,20][i]}`).join('');return rect(x,y,w,h,12,P.white)+rect(x+24,y-7,w-48,17,5,P.blue)+text(x+w/2,y+35,title,15,P.ink,'middle')+(lines?path(lines,'none',P.powder):'')+motion('care-highlight',path(`M${x+15} ${y+Math.min(58,h-29)}H${x+w-15}`,'none',P.blue,'opacity=".6"'));}
function capsule(x,y,scale=1,angle=-20){return group(x,y,scale,motion('tablet-drift',rect(-28,-13,56,26,13,P.white)+path('M0-12V12','none',P.blue)+path('M-18-5H-8','none',P.powder,'style="stroke-width:4"')),angle);}
function lens(x,y,scale=1,inside=''){return group(x,y,scale,motion('lens-drift',path('M25 27L54 59','none',P.blue,'style="stroke-width:14"')+path('M25 27L54 59')+circle(0,0,40,P.white)+circle(0,0,31,P.ice,'none')+inside+path('M-23-6Q-21-20-7-24','none',P.white,'style="stroke-width:5"')));}
function compassBody(){return path('M50 5L61 19L78 15L82 33L96 43L84 57L86 76L67 81L55 96L42 83L23 86L18 68L4 56L17 42L15 23L34 19Z',P.blue)+path('M50 18L57 33L43 33Z',P.yellow,P.yellow)+path('M25 34Q27 28 33 29','none',P.powder,'style="stroke-width:3"');}
function compassFace(answer=false){return motion('compass-blink',ellipse(38,49,2.6,3.2,P.white)+ellipse(61,49,2.6,3.2,P.white))+path(answer?'M40 63Q49 72 59 63':'M43 63Q50 67 56 63','none',P.white,'style="stroke-width:3"');}
function virusMark(){return circle(0,0,25,P.powder,P.blue)+path('M0-36V-27M25-25L19-19M36 0H27M25 25L19 19M0 36V27M-25 25L-19 19M-36 0H-27M-25-25L-19-19','none',P.blue)+dot(-8,-5,3)+dot(8,8,3)+dot(9,-9,2);}

function antibiotics(){
 const pack=group(35,81,1,motion('pack-sway',rect(0,0,116,158,16,P.white)+rect(13,13,90,24,7,P.ice,'none')+text(58,30,'ANTIBIOTIC',11,P.blue,'middle')+capsule(58,83,1.05,-25)+path('M21 127H95M21 141H75','none',P.powder)));
 const virus=group(270,131,1,motion('virus-drift',virusMark()));
 const tissue=rect(218,219,109,48,11,P.powder)+path('M237 219L243 184L264 174L282 190L300 187L307 219Z',P.white)+motion('tissue-flutter',path('M243 184L264 174L282 190L300 187','none',P.ink))+path('M238 232H307','none',P.blue);
 return pack+text(270,76,'VIRUSES',14,P.blue,'middle')+virus+tissue+questionProp(clue(185,144,.83))+discovery(text(185,153,'≠',33,P.blue,'middle')+label(180,294,'NOT FOR COLDS & FLU',228,12.5))+sparkle(188,64,.6);
}
function fever(){
 const thermometer=group(90,159,1,motion('thermometer-sway',path('M-15-69A15 15 0 0 1 15-69V45A28 28 0 1 1-15 45V-69Z',P.white)+path('M0-54V65','none',P.blue,'style="stroke-width:10"')+circle(0,68,16,P.blue,'none')+path('M24-48H35M24-21H31M24 6H35','none',P.ink)));
 const context=rect(205,76,123,165,14,P.white)+rect(219,89,95,27,7,P.yellow,'none')+text(267,108,'CONTEXT',14,P.ink,'middle')+['SYMPTOMS','DURATION','HISTORY'].map((s,i)=>text(235,145+i*34,s,10.5,P.blue)+dot(220,141+i*34,3,P.yellow)).join('');
 return thermometer+context+text(90,61,'TEMPERATURE',10.5,P.blue,'middle')+questionProp(clue(169,129,.8))+lens(158,231,.49,path('M-12 0H12M0-12V12','none',P.blue))+discovery(label(180,294,'LOOK BEYOND THE NUMBER',270,12))+sparkle(187,55,.53);
}
function pressure(){
 const cuff=group(45,157,1,motion('cuff-breathe',rect(0,0,111,75,20,P.powder)+ellipse(12,37,17,36,P.white,P.ink)+rect(52,8,48,58,9,P.blue,P.blue)+path('M65 20H87M65 32H87M65 44H87','none',P.powder)));
 const tube=path('M142 219C158 221 150 258 186 258H242Q264 258 264 229','none',P.ink);
 const monitor=rect(186,81,143,151,21,P.white)+rect(201,104,113,80,12,P.ice,P.blue)+text(258,133,'CHECK BP',14,P.blue,'middle')+motion('monitor-lines',path('M218 155H235M247 155H264M277 155H294','none',P.powder,'style="stroke-width:5"'))+circle(259,208,10,P.yellow,P.ink);
 return tube+cuff+monitor+questionProp(group(99,99,1,rect(-57,-25,114,50,15,P.white,P.line)+text(0,-4,'FEELING',13,P.ink,'middle')+text(0,15,'WELL',13,P.blue,'middle')))+discovery(check(99,99,.8)+label(180,294,'MEASURE TO KNOW',206))+sparkle(159,62,.59);
}
function natural(){
 const leaves=group(93,124,1,motion('leaf-sway',path('M0 46V-33','none',P.ink)+path('M0 10Q-48 9-40-30Q-2-26 0 10Z',P.leaf,P.ink)+path('M0-13Q37-52 52-24Q48 3 0 5Z',P.powder,P.ink)+path('M0 9L-25-15M5-7L31-20','none',P.ink)));
 const pot=path('M48 169H139L127 235H60Z',P.white)+text(93,208,'HERBAL',13,P.blue,'middle');
 const medicine=group(220,75,1,motion('pack-sway',rect(0,0,108,161,14,P.white)+rect(14,14,80,30,7,P.ice,'none')+text(54,34,'MEDICINE',11.5,P.blue,'middle')+capsule(54,84,.88,18)+path('M18 128H90M18 145H73','none',P.powder)));
 const interaction=discovery(group(180,139,1,path('M0-22L25 21H-25Z',P.yellow,P.ink)+path('M0-7V5','none',P.ink)+dot(0,13,1.8,P.ink))+label(180,294,'CHECK INTERACTIONS',234));
 return leaves+pot+medicine+questionProp(clue(180,136,.82))+interaction+sparkle(184,65,.56)+lens(179,232,.47,path('M-10 0H10','none',P.blue));
}
function vitamins(){
 const bottle=group(43,96,1,motion('bottle-sway',rect(0,0,104,151,18,P.white)+rect(7,-25,90,34,8,P.blue)+path('M22-16V1M39-16V1M56-16V1M73-16V1M90-16V1','none',P.powder)+rect(12,42,80,72,10,P.ice,'none')+text(52,69,'VITAMINS',12,P.blue,'middle')+circle(52,91,12,P.yellow,P.yellow)));
 const scale=group(262,173,1,path('M0-45V72M-29 72H29','none',P.ink)+motion('balance-breathe',path('M-63-28H63','none',P.blue)+path('M-44-28L-64 26H-24L-44-28M44-28L24 26H64L44-28','none',P.ink)+path('M-64 26Q-44 55-24 26Z',P.powder,P.blue)+path('M24 26Q44 55 64 26Z',P.lilac,P.blue))+circle(0,-28,6,P.yellow,P.ink));
 return bottle+scale+questionProp(clue(263,81,.83))+discovery(label(180,294,'MORE IS NOT ALWAYS BETTER',276,11.5))+sparkle(174,206,.57);
}
function detox(){
 const glass=path('M43 139H142L131 254Q92 269 54 254Z',P.white)+path('M48 181Q69 171 92 181Q116 189 137 181L128 251Q92 263 57 251Z',P.powder,P.powder)+path('M43 139H142L131 254Q92 269 54 254Z','none',P.ink);
 const bubbles=motion('bubble-rise-one',circle(74,225,4,P.white,P.blue))+motion('bubble-rise-two',circle(109,220,5,P.white,P.blue))+motion('bubble-rise-three',circle(94,240,3.5,P.white,P.blue));
 const lemon=group(119,116,1,motion('lemon-rock',path('M0 0L25-5Q30 22-2 26Z',P.yellow,P.ink)+path('M0 0L7 17M0 0L18 9','none',P.ink)),-12);
 const body=rect(211,74,118,176,14,P.white)+text(270,105,'YOUR BODY',13,P.blue,'middle')+path('M229 120H311','none',P.powder)+text(270,152,'LIVER',14,P.ink,'middle')+text(270,182,'KIDNEYS',14,P.ink,'middle')+motion('body-cycle',path('M244 216Q257 202 270 216Q283 230 296 216','none',P.blue));
 return glass+bubbles+lemon+body+questionProp(clue(178,146,.82))+discovery(label(180,294,'NO QUICK-CLEANSE FIX',244,12))+sparkle(76,80,.55);
}
function painkillers(){
 const packet=group(36,78,1,motion('pack-sway',rect(0,0,117,171,15,P.white)+rect(14,14,89,27,8,P.blue,P.blue)+text(58,33,'OTC',14,P.white,'middle')+text(58,76,'PAIN',19,P.ink,'middle')+text(58,101,'RELIEF',19,P.ink,'middle')+capsule(58,135,.8,-20)));
 const leaflet=careCard(213,83,115,160,'READ LABEL')+rect(224,130,92,92,5,P.white,'none')+text(270,145,'INGREDIENTS',10,P.blue,'middle')+path('M229 161H310M229 182H298M229 203H307','none',P.powder)+motion('care-highlight',path('M229 161H310','none',P.blue,'opacity=".6"'));
 return packet+leaflet+questionProp(clue(182,130,.82))+lens(177,236,.5,path('M0-11V4','none',P.blue)+dot(0,11,2,P.blue))+discovery(label(180,294,'CHECK THE INGREDIENTS',254,12))+sparkle(182,63,.58);
}
function antacids(){
 const stomach=group(99,151,1,path('M-13-75V-32Q-30-27-36-4Q-47 24-17 50Q14 77 44 43Q67 17 54-15Q40-45 16-31Q6-27 7-42V-75',P.white)+path('M-26 15Q0 3 27 16Q39 21 50 13','none',P.powder)+motion('stomach-cue',path('M0-9Q-10 1 0 10Q12 1 0-9Z',P.yellow,P.yellow)));
 const review=careCard(220,77,108,156,'REVIEW')+motion('repeat-turn',group(274,204,.57,path('M-24-4A25 25 0 0 1 41-18M41-18L28-20M41-18L39-31M40 17A25 25 0 0 1-24 30M-24 30L-10 31M-24 30L-22 43','none',P.blue)));
 return stomach+review+capsule(92,257,.83,0)+questionProp(clue(184,126,.82))+discovery(label(180,299,'RELIEF IS NOT A DIAGNOSIS',278,11.4))+sparkle(183,67,.58);
}
function vaccines(){
 const shield=group(103,155,1,path('M0-76Q-31-57-65-57V5Q-65 57 0 82Q65 57 65 5V-57Q31-57 0-76Z',P.white,P.blue)+motion('shield-breathe',path('M0-56Q-22-41-45-41V5Q-45 40 0 59Q45 40 45 5V-41Q22-41 0-56Z',P.powder,'none'))+rect(-22,-29,44,73,10,P.white,P.ink)+rect(-20,-40,40,16,5,P.blue,P.blue)+path('M-8 6H8M0-2V14','none',P.blue));
 const cal=calendar(221,82,107,153)+text(274,140,'ADULT',18,P.blue,'middle')+text(274,163,'CARE',16,P.ink,'middle')+path('M243 187H306M243 208H290','none',P.powder);
 return shield+cal+questionProp(clue(187,155,.78))+discovery(text(187,165,'+',34,P.blue,'middle')+label(180,294,'ADULT PROTECTION MATTERS',280,11.4))+sparkle(183,61,.58);
}
function adultCard(x,y,wider=false,skin=P.peach,shirt=P.powder){const width=wider?33:26;return group(x,y,1,rect(-51,-68,102,159,15,P.white,P.line)+circle(0,-29,18,skin,P.ink)+path('M-18-31Q-22-54 1-53Q22-51 18-29L9-43Q-2-34-18-31Z',P.ink,P.ink)+path(`M-${width} 59V28Q-${width} 4-10 0H10Q${width} 4 ${width} 28V59Z`,shirt,P.ink)+path('M-7-25H-5M5-25H7','none',P.ink,'style="stroke-width:2.3"')+path('M-4-15Q0-12 4-15','none',P.ink,'style="stroke-width:2.3"')+path('M-28 75H28','none',P.powder));}
function weight(){
 const people=adultCard(91,138,false,P.peach,P.powder)+adultCard(270,138,true,P.tan,P.lilac);
 const result=rect(155,219,52,45,12,P.white,P.blue)+path('M181 227Q165 244 172 251Q181 260 190 251Q197 244 181 227Z',P.powder,P.blue);
 const routes=discovery(path('M116 237Q130 251 145 249M243 237Q230 251 217 249','none',P.blue,'stroke-dasharray="4 6"')+label(180,299,'RISK HAS MANY FACTORS',259,12));
 return people+result+questionProp(clue(181,134,.82))+routes+sparkle(183,59,.59);
}
function sleep(){
 const moon=group(98,102,1,motion('moon-drift',path('M12-36A37 37 0 1 0 32 21Q-3 26-7-3Q-8-20 12-36Z',P.yellow,P.ink)));
 const bed=rect(39,192,150,52,15,P.powder)+rect(52,169,64,28,11,P.white)+path('M38 246H191M48 246V261M181 246V261','none',P.ink)+motion('blanket-breathe',path('M124 198V238','none',P.blue));
 const clock=group(267,145,1,motion('clock-breathe',circle(0,0,60,P.white)+circle(0,0,48,P.ice,'none')+path('M0-42V-35M42 0H35M0 42V35M-42 0H-35','none',P.powder)+motion('clock-hand',path('M0 0V-27','none',P.blue))+path('M0 0L21 12','none',P.ink)+dot(0,0,4,P.yellow)));
 const book=rect(227,234,80,21,7,P.white,P.blue)+path('M236 245H298','none',P.powder);
 return moon+bed+clock+book+questionProp(clue(187,92,.72))+discovery(label(180,299,'SLEEP NEEDS DO NOT VANISH',282,11.2))+sparkle(56,70,.56)+sparkle(161,136,.45);
}

const generalMedicineScenes={antibiotics,fever,pressure,natural,vitamins,detox,painkillers,antacids,vaccines,weight,sleep};
const generalMedicineLabels={
 antibiotics:'An unbranded antibiotic packet sits beside a virus symbol and tissues. The reveal separates antibiotics from a cold or flu cure. No medicine removes a virus in this illustration.',
 fever:'A symbolic thermometer without numbers sits beside symptom, duration and history notes. The reveal says to look beyond the number. It does not assess an individual fever or provide a safe temperature threshold.',
 pressure:'A blood-pressure cuff and monitor display the words check BP, without a numerical reading. The reveal encourages measurement rather than relying on feeling well. No diagnosis or medication decision is shown.',
 natural:'A herbal plant and a medicine packet sit beside an interaction cue and a magnifier. The reveal asks for interactions to be checked. No product, dose or safe combination is endorsed.',
 vitamins:'An unbranded vitamin bottle sits beside a gently balanced scale. The reveal says more is not always better. It does not suggest that prescribed supplements or treatment for a deficiency should be stopped.',
 detox:'Bubbles rise inside a lemon drink beside a separate card naming the liver and kidneys. The reveal rejects a quick-cleanse fix. The drink is never connected to an organ, and no liver repair or toxin removal is depicted.',
 painkillers:'An over-the-counter pain relief packet sits beside an ingredient leaflet and magnifier. The reveal asks the reader to check the ingredients. No dose, schedule or individual safety assessment appears.',
 antacids:'A simple outlined stomach, a plain tablet and a review card represent recurring symptoms. The reveal says relief is not a diagnosis. The stomach does not change or heal, and chest pain is not diagnosed as heartburn.',
 vaccines:'A vaccine vial sits within a symbolic shield beside an adult-care calendar. The reveal connects vaccination with adult health. It does not give a vaccine schedule or imply complete protection.',
 weight:'Two adults with different body shapes appear in equal-sized cards beside a symbolic blood test. The reveal says risk has many factors. Neither adult is ranked, diagnosed or labelled by weight.',
 sleep:'A moon, pillow, bed and clock represent rest. The reveal says sleep needs do not vanish. There is no countdown, sleep score, individual diagnosis or instruction to restrict sleep.'
};
export const sceneIds=Object.freeze(new Set(Object.keys(generalMedicineScenes)));
export function sceneFor(id){const key=Object.hasOwn(generalMedicineScenes,id)?id:'antibiotics',titleId=`general-medicine-story-${++generalMedicineSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="general-medicine-art general-medicine-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${escapeSvg(generalMedicineLabels[key])}</title>${backdrop()}${generalMedicineScenes[key]()}</svg>`;}
export function logoCompass({decorative=true,mythId='antibiotics'}={}){const key=Object.hasOwn(generalMedicineScenes,mythId)?mythId:'antibiotics',titleId=`general-medicine-logo-${++generalMedicineSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="general-medicine-art general-medicine-compass-logo" data-myth="${key}" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false"><title id="${titleId}">A small blue compass exploring a general medicine myth</title><ellipse class="logo-compass-shadow" cx="50" cy="87" rx="20" ry="3" fill="${P.ink}" opacity=".12"/><g class="logo-compass-sway">${group(16,13,.7,compassBody()+motion('face-question',compassFace(false))+motion('face-answer',compassFace(true)))}</g></svg>`;}
export const sceneCSS=`
.general-medicine-art{display:block;overflow:visible;isolation:isolate}
.general-medicine-art .face-answer,.general-medicine-art .story-discovery{display:none}
.widget[data-scene-state="answer"] .general-medicine-art .face-question,.widget[data-scene-state="answer"] .general-medicine-art .question-prop{display:none}
.widget[data-scene-state="answer"] .general-medicine-art .face-answer,.widget[data-scene-state="answer"] .general-medicine-art .story-discovery{display:inline}
.general-medicine-art [class]{transform-box:fill-box;transform-origin:center}
.widget[data-motion="on"] .general-medicine-art .compass-blink{animation:general-medicine-blink 6.2s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .clue-float{animation:general-medicine-float 5s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .sparkle-soft{animation:general-medicine-sparkle 5.6s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .pack-sway,.widget[data-motion="on"] .general-medicine-art .bottle-sway,.widget[data-motion="on"] .general-medicine-art .thermometer-sway{animation:general-medicine-sway 5.8s ease-in-out infinite;transform-origin:50% 90%}
.widget[data-motion="on"] .general-medicine-art .tablet-drift,.widget[data-motion="on"] .general-medicine-art .lens-drift,.widget[data-motion="on"] .general-medicine-art .moon-drift{animation:general-medicine-small-float 5.4s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .virus-drift{animation:general-medicine-virus 6.3s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .tissue-flutter{animation:general-medicine-tissue 5.6s ease-in-out infinite;transform-origin:50% 100%}
.widget[data-motion="on"] .general-medicine-art .cuff-breathe,.widget[data-motion="on"] .general-medicine-art .shield-breathe,.widget[data-motion="on"] .general-medicine-art .clock-breathe{animation:general-medicine-breathe 6s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .monitor-lines,.widget[data-motion="on"] .general-medicine-art .body-cycle,.widget[data-motion="on"] .general-medicine-art .stomach-cue{animation:general-medicine-soft-glow 5.5s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .leaf-sway{animation:general-medicine-leaf 5.7s ease-in-out infinite;transform-origin:50% 100%}
.widget[data-motion="on"] .general-medicine-art .balance-breathe{animation:general-medicine-balance 6s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .lemon-rock{animation:general-medicine-lemon 4.8s ease-in-out infinite;transform-origin:35% 60%}
.widget[data-motion="on"] .general-medicine-art .bubble-rise-one{animation:general-medicine-bubble 4.8s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .bubble-rise-two{animation:general-medicine-bubble 5.4s ease-in-out infinite;animation-delay:-2s}
.widget[data-motion="on"] .general-medicine-art .bubble-rise-three{animation:general-medicine-bubble 5.2s ease-in-out infinite;animation-delay:-3s}
.widget[data-motion="on"] .general-medicine-art .care-highlight{animation:general-medicine-scan 5.4s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .repeat-turn{animation:general-medicine-repeat 6s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .clock-hand{animation:general-medicine-clock 7.2s ease-in-out infinite;transform-box:view-box;transform-origin:0px 0px}
.widget[data-motion="on"] .general-medicine-art .blanket-breathe{animation:general-medicine-breathe 6.5s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .story-discovery{animation:general-medicine-reveal .5s ease-out both}
.widget[data-motion="on"] .general-medicine-art .logo-compass-sway{animation:general-medicine-logo 5.8s ease-in-out infinite}
.widget[data-motion="on"] .general-medicine-art .logo-compass-shadow{animation:general-medicine-shadow 5.8s ease-in-out infinite}
.motion-paused .general-medicine-art *,[data-motion="off"] .general-medicine-art *{animation:none!important;transition:none!important}
@keyframes general-medicine-blink{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.12)}}
@keyframes general-medicine-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes general-medicine-sparkle{0%,100%{transform:scale(.9);opacity:.65}50%{transform:scale(1.04);opacity:1}}
@keyframes general-medicine-sway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}
@keyframes general-medicine-small-float{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(1deg)}}
@keyframes general-medicine-virus{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes general-medicine-tissue{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(2deg)}}
@keyframes general-medicine-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes general-medicine-soft-glow{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes general-medicine-leaf{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes general-medicine-balance{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}
@keyframes general-medicine-lemon{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
@keyframes general-medicine-bubble{0%{transform:translateY(2px);opacity:.3}45%{opacity:.9}85%{transform:translateY(-22px);opacity:.65}100%{transform:translateY(-22px);opacity:.3}}
@keyframes general-medicine-scan{0%,100%{transform:translateY(0);opacity:.45}50%{transform:translateY(12px);opacity:.8}}
@keyframes general-medicine-repeat{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes general-medicine-clock{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(20deg)}}
@keyframes general-medicine-reveal{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
@keyframes general-medicine-logo{0%,100%{transform:translateY(0) rotate(-2deg)}30%{transform:translateY(-5px) rotate(3deg)}65%{transform:translateY(-1px) rotate(-3deg)}}
@keyframes general-medicine-shadow{0%,100%{transform:scaleX(1);opacity:.12}30%{transform:scaleX(.78);opacity:.07}65%{transform:scaleX(.94);opacity:.11}}
@media(prefers-reduced-motion:reduce){.general-medicine-art *{animation:none!important;transition:none!important}}
`;
