/** Original DigiDr Pediatrics stories. Symbolic illustrations; no doses, diagnoses or measured results. */
const P={ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',peach:'#FFD1B5',rose:'#F58E99',cream:'#FFF8E8',sage:'#A2C9A9',leaf:'#49725C',gold:'#D8A557',brown:'#916342'};
let pediatricSerial=0;
const escapeSvg=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const path=(d,f='none',s=P.ink,extra='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const rect=(x,y,w,h,r=10,f=P.white,s=P.ink,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="3.5" ${extra}/>`;
const circle=(x,y,r,f=P.white,s=P.ink,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="3.5" ${extra}/>`;
const ellipse=(x,y,rx,ry,f=P.white,s='none',extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="3.5" ${extra}/>`;
const dot=(x,y,r=3,f=P.blue)=>circle(x,y,r,f,'none');
const text=(x,y,value,size=18,color=P.ink,anchor='start')=>`<text x="${x}" y="${y}" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="750" fill="${color}" text-anchor="${anchor}">${escapeSvg(value)}</text>`;
const group=(x,y,scale,body,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`;
const motion=(name,body)=>`<g class="${name}">${body}</g>`;
const discovery=body=>motion('story-discovery',body);
const questionProp=body=>motion('question-prop',body);
const moods={fever:'attentive',antibiotics:'curious',vaccines:'curious',cough:'attentive',honey:'attentive',water:'curious',sleep:'calm',diarrhea:'attentive',speech:'curious',walkers:'curious',inhalers:'curious'};
const positive=new Set(['vaccines','water','sleep','speech','inhalers']);
function starBody(){return path('M50 5Q53 5 56 13L67 34L91 37Q100 38 93 46L76 64L79 88Q80 97 72 93L50 82L28 93Q20 97 21 88L24 64L7 46Q0 38 9 37L33 34L44 13Q47 5 50 5Z',P.powder)+path('M18 43L36 40L44 25','none',P.white,'style="stroke-width:6"');}
function starFace(mood){
 const careful=mood==='attentive',calm=mood==='calm',clear=mood==='clear';
 const brows=careful?path('M30 46L39 43M61 43L70 46'):path('M30 43Q34 40 39 43M61 43Q66 40 70 43');
 const eyes=calm?path('M30 53Q34 57 39 53M61 53Q66 57 70 53'):motion('star-blink',ellipse(35,53,3.6,4.4,P.ink)+ellipse(65,53,3.6,4.4,P.ink));
 return brows+eyes+(careful?path('M43 66H57'):clear?path('M40 64Q50 74 60 64'):path('M43 65Q50 70 57 65'));
}
function mascot(id,x,y,scale=.67,angle=0){return group(x,y,scale,motion('star-breathe',starBody()+motion('face-question',starFace(moods[id]))+motion('face-answer',starFace(positive.has(id)?'clear':'attentive'))),angle);}
function backdrop(){return circle(180,178,135,P.ice,'none')+path('M28 320H332','none',P.line)+dot(42,72,5,P.yellow)+dot(320,292,4,P.yellow);}
function question(x,y,scale=1){return group(x,y,scale,motion('question-bob',circle(0,0,18,P.yellow,'none')+text(0,7,'?',25,P.ink,'middle')));}
function sparkle(x,y,scale=1){return group(x,y,scale,motion('sparkle-pulse',path('M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z',P.white,P.blue)));}
function check(x,y,scale=1){return group(x,y,scale,circle(0,0,17,P.blue,'none')+path('M-8 0L-2 6L9-7','none',P.white));}
function label(x,y,value,w=108,fill=P.blue,size=14){return group(x,y,1,rect(-w/2,-16,w,32,11,fill,fill)+text(0,5.5,value,size,fill===P.blue?P.white:P.ink,'middle'));}
function report(x,y,w=110,h=131,title='CARE'){return rect(x,y,w,h,12,P.white)+rect(x+23,y-7,w-46,17,5,P.blue)+text(x+w/2,y+35,title,17,P.ink,'middle')+path(`M${x+16} ${y+58}H${x+w-16}M${x+16} ${y+78}H${x+w-28}M${x+16} ${y+98}H${x+w-20}`,'none',P.powder)+motion('report-scan',path(`M${x+16} ${y+58}H${x+w-16}`,'none',P.blue,'opacity=".6"'));}
function calendar(x,y,w=108,h=111){return rect(x,y,w,h,12,P.white)+rect(x,y,w,26,9,P.yellow)+path(`M${x+22} ${y-5}V${y+12}M${x+w-22} ${y-5}V${y+12}`);}
function bottle(x,y,scale=1,name='Rx'){return group(x,y,scale,motion('bottle-sway',rect(0,23,82,119,17,P.white)+rect(-2,0,86,29,8,P.blue)+path('M13 8V20M31 8V20M49 8V20M67 8V20','none',P.white)+rect(9,63,64,47,10,P.ice,'none')+text(41,94,name,name.length>3?14:24,P.blue,'middle')+path('M17 128H65','none',P.powder)));}
function lens(x,y,scale=1,inside='',angle=0){return group(x,y,scale,motion('lens-drift',path('M25 28L59 63','none',P.blue,'style="stroke-width:14"')+path('M25 28L59 63','none',P.ink)+circle(0,0,42,P.white)+circle(0,0,33,P.ice,'none')+inside+path('M-25-5Q-22-22-6-26','none',P.white,'style="stroke-width:6"')),angle);}
function speechBubble(x,y,w,h,body,fill=P.white,angle=0){return group(x,y,1,motion('speech-float',path(`M15 0H${w-15}Q${w} 0 ${w} 15V${h-15}Q${w} ${h} ${w-15} ${h}H32L15 ${h+13}L17 ${h}H15Q0 ${h} 0 ${h-15}V15Q0 0 15 0Z`,fill)+body),angle);}
function drop(x,y,scale=1){return group(x,y,scale,motion('drop-float',path('M0-26Q-23-1-21 13Q-18 33 0 33Q18 33 21 13Q23-1 0-26Z',P.powder,P.blue)+path('M-10 9Q-13 18-5 22','none',P.white,'style="stroke-width:5"')));}
function sun(x,y,scale=1){return group(x,y,scale,motion('sun-rays',path('M0-38V-29M27-27L21-21M38 0H29M27 27L21 21M0 38V29M-27 27L-21 21M-38 0H-29M-27-27L-21-21','none',P.gold))+circle(0,0,21,P.yellow,P.ink));}

function fever(){
 const thermometer=group(57,54,1.04,motion('thermometer-sway',rect(0,0,58,170,24,P.white)+rect(9,30,40,69,11,P.ice,'none')+text(29,57,'°C',20,P.blue,'middle')+path('M20 77H38','none',P.blue)+circle(29,140,12,P.yellow)+path('M29 106V128','none',P.blue,'style="stroke-width:6"')));
 const waves=motion('warm-waves',path('M141 62Q131 74 141 85Q151 96 141 107M166 71Q156 83 166 94','none',P.gold));
 return thermometer+waves+report(218,61,108,132,'CARE')+questionProp(question(185,164,.9))+mascot('fever',130,237,.68,-2)+discovery(label(268,267,'AGE + SIGNS',119)+path('M147 213Q181 219 213 201','none',P.blue,'stroke-dasharray="5 7"'))+sparkle(303,221,.6);
}
function antibiotics(){
 const tissue=group(32,123,1,rect(0,0,111,91,15,P.white)+ellipse(56,10,30,7,P.powder,P.blue)+motion('tissue-flutter',path('M30 10L32-46L52-56L75-44L82 10Z',P.white)+path('M51-49L48 2','none',P.line)+dot(62,-20,6,P.sage)+dot(70,-8,4,P.sage))+path('M18 54H93','none',P.powder)+text(56,78,'TISSUES',13,P.blue,'middle'));
 return tissue+bottle(237,61,.98,'Rx')+questionProp(question(186,110,.9))+mascot('antibiotics',138,239,.66,1)+discovery(group(187,168,1,circle(0,0,22,P.yellow,'none')+text(0,8,'≠',30,P.blue,'middle'))+label(276,277,'ASK WHY',99))+sparkle(69,267,.7);
}
function vaccineVial(x,y,scale=1,delay=0){return group(x,y,scale,`<g class="vial-float" style="animation-delay:${delay}s">${rect(0,17,43,77,11,P.white)+rect(-2,0,47,22,6,P.yellow)+rect(7,46,29,27,7,P.powder,'none')+path('M14 60H29M21.5 52V67','none',P.blue)}</g>`);}
function vaccines(){
 const shield=group(124,170,1,path('M0-51Q-26-37-55-37V6Q-55 48 0 70Q55 48 55 6V-37Q26-37 0-51Z',P.white,P.blue)+motion('shield-glow',path('M0-36Q-19-25-39-25V4Q-39 31 0 50Q39 31 39 4V-25Q19-25 0-36Z',P.powder,'none')));
 const schedule=calendar(226,69,103,123)+text(278,120,'CARE',16,P.ink,'middle')+text(278,144,'PLAN',18,P.blue,'middle')+path('M244 168H311','none',P.powder);
 return vaccineVial(36,65,.9,0)+vaccineVial(88,49,.94,-1.3)+vaccineVial(146,65,.9,-2.4)+shield+schedule+questionProp(question(189,214,.83))+mascot('vaccines',129,244,.62,1)+discovery(check(124,180,1.3)+label(278,267,'ON SCHEDULE',128))+sparkle(309,222,.56);
}
function cough(){
 const carton=group(35,64,1,rect(0,0,91,152,12,P.white)+rect(0,0,91,32,9,P.yellow)+text(45,23,'OTC',18,P.ink,'middle')+text(45,74,'COUGH',15,P.blue,'middle')+path('M17 93H75M17 110H64M17 127H70','none',P.powder));
 const age=calendar(229,62,102,115)+text(280,119,'AGE?',23,P.blue,'middle')+path('M249 145H312','none',P.powder);
 return carton+age+bottle(85,161,.7,'?')+questionProp(question(182,105,.9))+lens(254,219,.62,path('M0-17V6','none',P.blue,'style="stroke-width:5"')+dot(0,16,3,P.blue),-11)+mascot('cough',132,241,.62,-1)+discovery(label(273,291,'CHECK FIRST',122))+sparkle(45,277,.6);
}
function honey(){
 const jar=group(36,78,1,motion('honey-sway',rect(0,20,96,139,18,P.cream)+rect(-2,0,100,30,8,P.yellow)+rect(11,64,74,55,11,P.white,P.gold)+text(48,98,'HONEY',17,P.ink,'middle')+path('M16 146H80','none',P.gold)+motion('rising-bubble bubble-a',circle(27,46,3,'none',P.gold))+motion('rising-bubble bubble-b',circle(68,130,3,'none',P.gold))));
 const age=calendar(210,62,119,130)+text(270,119,'UNDER',17,P.ink,'middle')+text(270,147,'12 MONTHS',17,P.blue,'middle');
 return jar+age+questionProp(question(174,154,.88))+mascot('honey',134,242,.64,1)+discovery(group(270,236,1,circle(0,0,28,P.white,P.blue)+path('M-17-17L17 17','none',P.blue))+label(274,290,'NO HONEY',112))+sparkle(51,279,.58);
}
function water(){
 const feeding=report(33,63,143,155,'BREAST MILK')+rect(46,111,117,87,10,P.white,'none')+text(105,133,'EXCLUSIVELY',12,P.blue,'middle')+text(105,152,'BREASTFED',14,P.blue,'middle')+text(105,183,'UNDER 6 MONTHS',12,P.ink,'middle');
 const glass=group(235,151,1,motion('glass-sway',path('M0 0H80L71 96Q40 107 9 96Z',P.white)+path('M6 35Q22 27 41 36Q59 45 75 35L69 92Q40 101 11 92Z',P.powder,'none')+path('M0 0H80L71 96Q40 107 9 96Z','none',P.ink)+motion('rising-bubble bubble-a',circle(27,62,3,'none',P.blue))+motion('rising-bubble bubble-b',circle(53,81,3,'none',P.blue))));
 return feeding+sun(277,77,.76)+glass+questionProp(question(198,168,.84))+mascot('water',86,247,.64,-1)+discovery(label(250,292,'MILK MEETS NEEDS',151, P.blue,13))+drop(195,272,.4);
}
function supineBaby(){
 const head=circle(0,0,22,P.peach)+ellipse(-22,1,3,5,P.peach,P.ink)+ellipse(22,1,3,5,P.peach,P.ink)+path('M-11 0Q-7 4-3 0M3 0Q7 4 11 0')+path('M-4 11Q0 14 4 11')+path('M-6-17Q0-23 6-17');
 const sleeper=path('M-11 24L-22 31L-35 58Q-38 65-31 68Q-26 70-22 61L-18 51V87L-22 111Q-23 117-15 117H-8Q-3 117-3 109L0 89L3 109Q3 117 8 117H15Q23 117 22 111L18 87V51L22 61Q26 70 31 68Q38 65 35 58L22 31L11 24Q0 32-11 24Z',P.powder)+path('M0 32V86','none',P.blue,'style="stroke-width:2.5"')+path('M-9 35Q0 41 9 35','none',P.blue,'style="stroke-width:2.5"');
 return sleeper+head;
}
function sleep(){
 // Top-down view: baby face up in a fitted one-piece sleeper; no pillow, loose bedding, toys or incline.
 const cot=rect(40,50,169,252,21,P.white)+rect(51,61,147,230,15,P.white,P.line)+path('M31 70V282M218 70V282','none',P.ink)+group(124,115,1,supineBaby());
 const guide=rect(236,93,96,121,14,P.white,P.blue)+text(284,121,'BACK',19,P.blue,'middle')+path('M250 137H318','none',P.powder)+text(284,160,'FIRM',15,P.ink,'middle')+text(284,181,'FLAT',15,P.ink,'middle')+text(284,202,'CLEAR',15,P.ink,'middle');
 const moon=group(281,51,1,motion('moon-drift',path('M14-20A24 24 0 1 0 24 13Q-5 18-4-9Q-2-16 14-20Z',P.yellow)));
 return cot+guide+moon+questionProp(question(231,248,.78))+mascot('sleep',260,244,.62,1)+discovery(check(236,250,.8));
}
function bowl(x,y,scale=1){return group(x,y,scale,motion('bowl-bob',ellipse(0,0,58,17,P.white,P.blue)+ellipse(0,-2,45,10,P.cream,'none')+path('M-58 0Q-47 61 0 62Q47 61 58 0','none',P.ink)+path('M-42 23Q0 40 42 23','none',P.powder)+path('M-8-4L2-9M12 0L19-4M-22 2L-15-3','none',P.gold,'style="stroke-width:3"')));}
function diarrhea(){
 const packet=group(43,59,1,motion('packet-sway',path('M0 0H86L82 13L86 26V146H0V26L4 13Z',P.white)+rect(0,0,86,24,3,P.yellow)+text(43,76,'ORS',29,P.blue,'middle')+path('M18 97H68M18 115H58','none',P.powder)+path('M12 135H74','none',P.blue)));
 const feeding=report(214,61,115,121,'FEEDS')+rect(227,109,89,65,7,P.white,'none')+path('M239 130H304M239 151H289','none',P.powder);
 return packet+feeding+bowl(272,218,.78)+questionProp(question(175,137,.86))+mascot('diarrhea',127,243,.65,-2)+drop(61,269,.49)+discovery(label(271,290,'KEEP FEEDING',134));
}
function speech(){
 const listening=report(226,62,107,133,'LISTEN')+rect(238,108,82,75,8,P.white,'none')+group(278,135,.8,path('M-21 3Q-28-28-4-30Q24-34 26-10Q29 6 12 18Q5 23 4 34Q1 48-11 41M-11-6Q-14-19-3-20Q11-22 14-10Q17 0 5 7Q-2 10-3 20','none',P.blue));
 const book=group(82,226,.82,path('M0 0Q-28-17-59-5V66Q-31 55 0 73Q31 55 59 66V-5Q28-17 0 0Z',P.white)+path('M0 0V73','none',P.blue)+path('M-46 14Q-28 9-12 17M-46 31Q-28 26-12 34M13 17Q30 9 46 14M13 34Q30 26 46 31','none',P.powder));
 return speechBubble(33,65,109,69,dot(31,32,5,P.blue)+dot(54,32,5,P.blue)+dot(77,32,5,P.blue))+listening+questionProp(question(180,130,.87))+book+mascot('speech',132,243,.63,-1)+discovery(label(278,280,'CHECK EARLY',127))+sparkle(186,58,.65);
}
function walkers(){
 // Empty seated wheeled baby walker. It stays stationary and is never endorsed with a check mark.
 const walker=group(99,122,.9,ellipse(0,90,71,27,P.white,P.blue)+path('M-49 5L39 84M49 5L-39 84','none',P.ink,'style="stroke-width:6"')+ellipse(0,0,72,27,P.yellow,P.ink)+ellipse(0,-2,41,15,P.white,P.ink)+path('M-19 9L-15 43Q0 53 15 43L19 9',P.powder)+circle(-51,111,10,P.white)+circle(51,111,10,P.white)+circle(-18,119,8,P.white)+circle(18,119,8,P.white));
 const play=group(264,164,1,rect(-57,36,118,23,11,P.powder,P.blue)+motion('block-sway',rect(-40,-3,42,39,7,P.yellow)+path('M-30 16H-8M-19 5V27','none',P.blue))+motion('block-bob',rect(10,3,34,33,6,P.white,P.blue)+circle(27,19,7,'none',P.blue)));
 return walker+play+questionProp(question(239,74,.91))+mascot('walkers',133,249,.61,1)+discovery(label(272,277,'FLOOR PLAY',118))+sparkle(307,111,.58);
}
function inhalers(){
 // Generic metered-dose inhaler connected to a spacer and mask. No dose, brand or actuation is shown.
 const device=group(33,80,1,rect(11,0,49,90,12,P.white)+rect(17,0,37,20,7,P.powder)+path('M6 47H66V91H88V119H6Z',P.blue)+rect(28,59,17,28,4,P.white,'none')+rect(82,88,110,38,17,P.white,P.ink)+motion('spacer-glow',rect(96,94,79,26,10,P.ice,'none'))+path('M101 94V120M173 94V120','none',P.powder)+path('M192 94L226 78Q238 107 226 136L192 120Z',P.white,P.ink)+path('M225 83Q233 107 225 131','none',P.powder));
 const plan=report(229,217,100,91,'PLAN')+rect(240,269,79,30,6,P.white,'none')+path('M247 278H310M247 291H294','none',P.powder);
 return device+plan+questionProp(question(267,62,.87))+mascot('inhalers',78,245,.65,-1)+discovery(label(168,226,'PRESCRIBED CARE',160,P.blue,13))+sparkle(306,179,.62);
}

const pediatricScenes={fever,antibiotics,vaccines,cough,honey,water,sleep,diarrhea,speech,walkers,inhalers};
const pediatricLabels={
 fever:'A thermometer without a numerical reading, gentle warm-air lines and a care card. The answer highlights age and symptoms rather than treating a number as a diagnosis.',
 antibiotics:'A tissue box with a green mark on the tissue sits beside a prescription bottle. A not-equal cue appears on reveal; mucus colour alone does not establish the need for antibiotics.',
 vaccines:'Three small vaccine vials sit behind a shield beside a care-plan calendar. The answer reveals a shield check and an on-schedule reminder, referring to recommended vaccination.',
 cough:'An over-the-counter cough carton and bottle sit beside an age card and magnifier. The answer asks the parent to check first; no dose or medicine administration is depicted.',
 honey:'A honey jar sits beside a calendar labelled under 12 months. The answer adds a no-honey reminder and a stop symbol; there is no infant receiving honey.',
 water:'A card explicitly says exclusively breastfed, under six months, beside a sun and water glass. The answer states that breast milk meets needs. No formula preparation or dilution is shown.',
 sleep:'Top-down view of a baby lying face up in a fitted one-piece sleeper on a flat, clear cot mattress. There are no pillows, toys, loose blankets, positioners or incline. All decorative props are outside the cot.',
 diarrhea:'An oral rehydration salts packet, usual-feeds care card and a small food bowl. The answer reminds caregivers to continue age-appropriate feeding; no mixing recipe or quantity is shown.',
 speech:'A speech bubble, open book and listening card with an ear. The answer encourages an early check for a concern, without diagnosing a child or prescribing a language milestone.',
 walkers:'An empty, stationary seated wheeled baby walker is shown beside a separate floor-play mat and blocks. Only the floor-play reminder is revealed; the walker is not endorsed.',
 inhalers:'A generic metered-dose asthma inhaler connects to a spacer and mask beside a care plan. The answer highlights prescribed care. No dose, brand, spray or administration instruction is depicted.'
};
export const sceneIds=Object.freeze(new Set(Object.keys(pediatricScenes)));
export function sceneFor(id){const key=Object.hasOwn(pediatricScenes,id)?id:'fever',titleId=`pediatrics-story-${++pediatricSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="pediatrics-art pediatrics-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${escapeSvg(pediatricLabels[key])}</title>${backdrop()}${pediatricScenes[key]()}</svg>`;}
export function logoStar({decorative=true,mythId='fever'}={}){const key=Object.hasOwn(pediatricScenes,mythId)?mythId:'fever',titleId=`pediatrics-logo-${++pediatricSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="pediatrics-art pediatrics-star-logo" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false"><title id="${titleId}">A small blue star exploring a child-health question</title><ellipse class="logo-star-shadow" cx="50" cy="86" rx="19" ry="3" fill="${P.ink}" opacity=".12"/><g class="logo-star-bounce">${group(19,20,.62,starBody()+motion('face-question',starFace(moods[key]))+motion('face-answer',starFace(positive.has(key)?'clear':'attentive')))}</g></svg>`;}
export const sceneCSS=`
.pediatrics-art{display:block;overflow:visible;isolation:isolate}
.pediatrics-art .face-answer,.pediatrics-art .story-discovery{display:none}
.widget[data-scene-state="answer"] .pediatrics-art .face-question,.widget[data-scene-state="answer"] .pediatrics-art .question-prop{display:none}
.widget[data-scene-state="answer"] .pediatrics-art .face-answer,.widget[data-scene-state="answer"] .pediatrics-art .story-discovery{display:inline}
.pediatrics-art [class]{transform-box:fill-box;transform-origin:center}
.widget[data-motion="on"] .pediatrics-art .star-breathe{animation:pediatrics-breathe 4.8s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .star-blink{animation:pediatrics-blink 5.6s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .question-bob{animation:pediatrics-bob 4.1s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .sparkle-pulse{animation:pediatrics-sparkle 4.5s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .thermometer-sway,.widget[data-motion="on"] .pediatrics-art .bottle-sway,.widget[data-motion="on"] .pediatrics-art .honey-sway,.widget[data-motion="on"] .pediatrics-art .glass-sway,.widget[data-motion="on"] .pediatrics-art .packet-sway{animation:pediatrics-sway 5.1s ease-in-out infinite;transform-origin:50% 90%}
.widget[data-motion="on"] .pediatrics-art .warm-waves{animation:pediatrics-warmth 4.2s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .report-scan{animation:pediatrics-scan 4.6s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .tissue-flutter{animation:pediatrics-flutter 5.3s ease-in-out infinite;transform-origin:50% 95%}
.widget[data-motion="on"] .pediatrics-art .vial-float{animation:pediatrics-bob 4.9s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .shield-glow,.widget[data-motion="on"] .pediatrics-art .spacer-glow{animation:pediatrics-soft-glow 4.7s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .lens-drift{animation:pediatrics-lens 5.1s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .rising-bubble{animation:pediatrics-bubble 4.1s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .bubble-b{animation-delay:-1.7s}
.widget[data-motion="on"] .pediatrics-art .sun-rays{animation:pediatrics-turn 48s linear infinite;transform-box:view-box;transform-origin:0px 0px}
.widget[data-motion="on"] .pediatrics-art .drop-float,.widget[data-motion="on"] .pediatrics-art .bowl-bob{animation:pediatrics-small-bob 4.9s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .moon-drift{animation:pediatrics-moon 5.5s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .speech-float{animation:pediatrics-small-bob 4.6s ease-in-out infinite}
.widget[data-motion="on"] .pediatrics-art .block-sway{animation:pediatrics-sway 4.9s ease-in-out infinite;transform-origin:50% 95%}
.widget[data-motion="on"] .pediatrics-art .block-bob{animation:pediatrics-small-bob 4.9s ease-in-out infinite;animation-delay:-1.7s}
.widget[data-motion="on"] .pediatrics-art .story-discovery{animation:pediatrics-reveal .5s ease-out both}
.widget[data-motion="on"] .pediatrics-art .logo-star-bounce{animation:pediatrics-logo 4.8s cubic-bezier(.36,0,.2,1) infinite;transform-origin:50% 100%}
.widget[data-motion="on"] .pediatrics-art .logo-star-shadow{animation:pediatrics-shadow 4.8s ease-in-out infinite}
.motion-paused .pediatrics-art *,[data-motion="off"] .pediatrics-art *{animation:none!important;transition:none!important}
@keyframes pediatrics-breathe{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(1deg)}}
@keyframes pediatrics-blink{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.12)}}
@keyframes pediatrics-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes pediatrics-small-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes pediatrics-sparkle{0%,100%{transform:scale(.85);opacity:.6}50%{transform:scale(1.08);opacity:1}}
@keyframes pediatrics-sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes pediatrics-warmth{0%,100%{transform:translateY(3px);opacity:.45}50%{transform:translateY(-5px);opacity:.8}}
@keyframes pediatrics-scan{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(15px);opacity:.85}}
@keyframes pediatrics-flutter{0%,100%{transform:skewX(-2deg)}50%{transform:skewX(2deg)}}
@keyframes pediatrics-soft-glow{0%,100%{opacity:.45}50%{opacity:.85}}
@keyframes pediatrics-lens{0%,100%{transform:translate(0,0)}50%{transform:translate(-3px,-3px)}}
@keyframes pediatrics-bubble{0%{transform:translateY(5px);opacity:0}18%,70%{opacity:.7}100%{transform:translateY(-18px);opacity:0}}
@keyframes pediatrics-turn{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes pediatrics-moon{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-3px) rotate(3deg)}}
@keyframes pediatrics-reveal{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes pediatrics-logo{0%,100%{transform:translate(0,0) scale(1)}20%{transform:translate(-5px,-8px) rotate(-7deg)}40%{transform:translate(-3px,1px) scale(1.03,.97)}62%{transform:translate(5px,-10px) rotate(7deg)}82%{transform:translate(3px,1px) scale(1.03,.97)}}
@keyframes pediatrics-shadow{0%,100%{transform:translateX(0) scaleX(1);opacity:.12}20%{transform:translateX(-5px) scaleX(.7);opacity:.06}40%{transform:translateX(-3px) scaleX(1.06);opacity:.13}62%{transform:translateX(5px) scaleX(.65);opacity:.05}82%{transform:translateX(3px) scaleX(1.06);opacity:.13}}
@media(prefers-reduced-motion:reduce){.pediatrics-art *{animation:none!important;transition:none!important}}
`;
