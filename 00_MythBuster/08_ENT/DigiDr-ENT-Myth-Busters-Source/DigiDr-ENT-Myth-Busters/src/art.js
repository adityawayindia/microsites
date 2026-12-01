/** Original DigiDr ENT illustrations. Symbolic education; no diagnosis, risky technique or treatment simulation. */
const P={ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',cream:'#FFF8E8',lilac:'#E7DDF7',leaf:'#B9D6C8'};
let entSerial=0;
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
function backdrop(){return circle(181,176,132,P.ice,'none')+ellipse(81,270,54,32,P.cream)+path('M29 320H331','none',P.line)+dot(43,69,5,P.yellow)+dot(320,281,4,P.yellow);}
function sparkle(x,y,scale=1){return group(x,y,scale,motion('sparkle-soft',path('M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z',P.white,P.blue)));}
function clue(x,y,scale=1){return group(x,y,scale,motion('clue-float',circle(0,0,18,P.yellow,'none')+[-7,0,7].map(n=>dot(n,0,1.8,P.ink)).join('')));}
function label(x,y,value,w=260,size=12){return group(x,y,1,rect(-w/2,-17,w,34,11,P.blue,P.blue)+text(0,5,value,size,P.white,'middle'));}
function check(x,y,scale=1){return group(x,y,scale,circle(0,0,17,P.blue,'none')+path('M-8 0L-2 6L9-7','none',P.white));}
function careCard(x,y,w=110,h=164,title='CARE',items=[]){return rect(x,y,w,h,12,P.white)+rect(x+24,y-7,w-48,17,5,P.blue)+text(x+w/2,y+35,title,13,P.ink,'middle')+items.map((s,i)=>dot(x+15,y+61+i*29,2.5,P.yellow)+text(x+25,y+65+i*29,s,10.2,P.blue)).join('');}
function ear(x,y,scale=1){return group(x,y,scale,path('M11 72C-11 76-21 61-24 46C-48 33-57 8-53-17C-48-51-23-75 8-73C40-73 63-52 65-21C68 7 53 23 38 39C28 50 30 69 11 72Z',P.white)+path('M-23 18C-42-2-34-43-10-51C12-60 38-49 43-27C48-8 35 3 24 17C17 26 21 41 8 44','none',P.blue)+path('M-10 9C-16-8-6-25 8-23C24-20 26-7 16 1L7 11L12 22','none',P.ink)+path('M-11 47C-10 58 1 62 9 56','none',P.powder));}
function waves(x,y,scale=1){return group(x,y,scale,path('M0-14Q14 0 0 14M13-25Q39 0 13 25','none',P.blue));}
function cottonBud(x,y,scale=1){return group(x,y,scale,motion('prop-float',path('M0-57V57','none',P.blue,'style="stroke-width:7"')+rect(-10,-83,20,42,10,P.white)+rect(-10,41,20,42,10,P.white)));}
function headphones(x,y,scale=1){return group(x,y,scale,path('M-64 30V-20C-64-61-37-83 0-83C38-83 64-61 64-20V30','none',P.ink,'style="stroke-width:12"')+path('M-53-18C-53-49-30-70 0-70C29-70 53-49 53-18','none',P.blue,'style="stroke-width:9"')+rect(-76,-13,35,76,15,P.yellow)+rect(41,-13,35,76,15,P.yellow)+path('M-65 2V45M65 2V45','none',P.white,'style="stroke-width:5"'));}
function speech(x,y,w=112,h=76){return rect(x,y,w,h,18,P.white)+path(`M${x+24} ${y+h-1}L${x+18} ${y+h+19}L${x+47} ${y+h-1}`,P.white,P.ink)+[0,1,2].map(i=>dot(x+34+i*22,y+37,4,P.blue)).join('');}
function tissueBox(x,y){return group(x,y,1,rect(-62,0,124,80,16,P.powder)+path('M-40 0L-32-35L-10-50L11-36L27-59L45-18L38 0Z',P.white)+path('M-9-46L-2-9M15-36L19-10','none',P.line)+path('M-40 1H40','none',P.blue)+rect(-25,27,50,23,8,P.white,'none')+dot(0,39,4,P.yellow));}
function sprayBottle(x,y){return group(x,y,1,motion('bottle-sway',rect(-48,-39,96,134,16,P.white)+rect(-21,-68,42,34,7,P.powder)+path('M-16-68V-86H46V-73H9V-68Z',P.blue,P.ink)+rect(-38,1,76,61,9,P.ice,'none')+text(0,27,'DECONGESTANT',8.3,P.blue,'middle')+text(0,48,'SPRAY',12,P.ink,'middle')));}
function waterBottle(x,y,word){return group(x,y,1,rect(-34,-56,68,130,13,P.white)+rect(-25,-78,50,24,6,P.blue)+path('M-31 17Q-13 9 0 17Q15 24 31 15V59Q31 73 20 73H-21Q-32 73-31 59Z',P.powder,'none')+rect(-28,-22,56,34,7,P.white,'none')+text(0,-1,word,8.8,P.blue,'middle')+motion('water-bubble',circle(-13,39,4,'none',P.blue)+circle(10,54,3,'none',P.blue)));}
function rinsePot(x,y,scale=1){return group(x,y,scale,path('M-49-6Q-47-47-17-49H18Q38-45 43-16L75-37L88-23L49 12Q45 42 10 46H-11Q-44 42-49-6Z',P.white)+path('M-47-17Q-75-25-80-4Q-85 21-52 20','none',P.blue,'style="stroke-width:8"')+rect(-19,-61,45,14,6,P.blue)+path('M-34 8Q-10 19 26 7','none',P.powder,'style="stroke-width:6"'));}
function profile(x,y,scale=1){return group(x,y,scale,path('M-46 89V55L-29 37C-51 16-56-15-46-40C-35-72-9-86 18-76C40-69 51-50 51-29L65-3L48 4L48 23C46 40 32 48 18 47L22 73L52 89',P.white)+path('M-46 89Q-11 72 22 73','none',P.powder)+path('M23-15C10-25 6 0 19 2','none',P.blue));}

function earwax(){return ear(99,159,1.05)+cottonBud(279,157,.9)+path('M222 82V237','none',P.powder,'stroke-dasharray="3 8"')+text(279,265,'EAR CARE',11.5,P.blue,'middle')+questionProp(clue(195,94,.8))+discovery(label(180,299,'KEEP OBJECTS OUT OF THE CANAL',302,10.8))+sparkle(316,79,.52);}
function suddenhearing(){return ear(99,159,1.05)+careCard(221,83,109,165,'URGENT',['HEARING','ASSESS','TODAY'])+path('M240 226H309','none',P.yellow,'style="stroke-width:5"')+label(180,298,'GET URGENT HELP TODAY',274,12)+dot(192,92,5,P.blue);}
function noise(){return headphones(157,166,1.12)+motion('sound-glow',waves(275,168,.77))+questionProp(clue(96,69,.76))+discovery(label(180,298,'NO PAIN DOES NOT MEAN NO RISK',306,10.5))+sparkle(296,85,.62);}
function tinnitus(){return ear(98,158,1.01)+careCard(220,83,110,164,'SUPPORT',['ASSESS','MANAGE','REVIEW'])+motion('sound-glow',waves(178,180,.46))+questionProp(clue(182,86,.76))+discovery(label(180,298,'SUPPORT CAN MAKE A DIFFERENCE',306,10.6))+sparkle(189,245,.52);}
function antibiotics(){return tissueBox(100,170)+careCard(221,82,109,165,'CAUSE',['SYMPTOMS','HISTORY','REVIEW'])+questionProp(clue(176,105,.8))+discovery(label(180,298,'COLOUR IS NOT A PRESCRIPTION',302,11))+sparkle(48,105,.6);}
function sprays(){return sprayBottle(96,163)+careCard(220,82,110,166,'READ LABEL',['DURATION','DIRECTIONS','REVIEW'])+questionProp(clue(183,128,.77))+discovery(label(180,298,'OVERUSE CAN WORSEN BLOCKAGE',304,11))+sparkle(184,67,.6);}
function nosebleeds(){return profile(93,158,.98)+careCard(223,83,107,165,'FIRST AID',['POSITION','PRESSURE','HELP'])+questionProp(clue(190,94,.78))+discovery(label(180,298,'LEAN FORWARD, NOT BACK',282,11.7))+sparkle(190,245,.54);}
function rinsing(){return waterBottle(65,162,'DISTILLED')+waterBottle(147,162,'STERILE')+group(271,181,.62,motion('prop-float',rinsePot(0,0,1)))+text(269,247,'RINSE WATER',10.6,P.blue,'middle')+questionProp(clue(223,92,.73))+discovery(label(180,298,'DRINKING-SAFE ≠ RINSE-SAFE',296,11.4))+sparkle(301,111,.54);}
function snoring(){const rest=group(95,187,1,motion('pillow-breathe',rect(-55,-18,110,62,19,P.white)+path('M-42-4Q-18 6 0-1Q20-9 42 0','none',P.powder)))+path('M41 247H164','none',P.blue)+group(103,101,1,path('M10-33C-12-26-17-1 1 14C11 22 24 23 35 17C22 37-9 39-26 18C-44-7-23-39 10-33Z',P.yellow,P.ink));return rest+careCard(222,83,108,165,'SLEEP',['BREATHING','SYMPTOMS','REVIEW'])+questionProp(clue(186,142,.78))+discovery(label(180,298,'SNORING CAN DESERVE A REVIEW',306,10.6))+sparkle(180,67,.57);}
function whispering(){const message=group(37,110,1,motion('prop-float',speech(0,0,127,88)));const note=careCard(219,83,111,165,'VOICE REST',['PAUSE','WRITE','REVIEW'])+path('M207 236L193 259L183 264L188 253L202 231Z',P.yellow,P.ink);return message+note+questionProp(clue(183,82,.77))+discovery(label(180,298,'WHISPERING CAN STRAIN THE VOICE',310,10.4))+sparkle(79,238,.58);}
function necklump(){const outline=profile(93,153,1.02)+circle(98,218,18,'none',P.yellow,'style="stroke-width:5"');return outline+careCard(222,83,108,165,'CHECK',['HISTORY','EXAM','PLAN'])+questionProp(clue(190,94,.76))+discovery(label(180,298,'PAIN DOES NOT DECIDE THE CAUSE',308,10.6))+sparkle(188,245,.54);}

const entScenes={earwax,suddenhearing,noise,tinnitus,antibiotics,sprays,nosebleeds,rinsing,snoring,whispering,necklump};
const entLabels={
 earwax:'A simple external ear is separated from a cotton bud by a dotted divider. The bud stays well outside the ear in every state. The reveal says to keep objects out of the canal; no wax removal is performed.',
 suddenhearing:'A simple ear sits beside an urgent assessment card. The instruction to get urgent help today is visible before and after reveal. No hearing test, wait-and-see timer, earwax fix or restored hearing is shown.',
 noise:'Headphones sit beside symbolic sound waves. The reveal explains that a lack of pain does not make sound safe. The illustration plays no audio and gives no individual sound-exposure reading.',
 tinnitus:'A simple ear and quiet symbolic waves sit beside a support and review card. The reveal says support can make a difference. The waves do not disappear and no cure or specific treatment result is promised.',
 antibiotics:'A tissue box sits beside notes about symptoms, history and review. The reveal says colour is not a prescription. No bacteria are identified, medicine is dispensed or infection is shown being cured.',
 sprays:'An unbranded bottle explicitly labelled decongestant spray sits beside a label and duration checklist. The reveal says overuse can worsen blockage. No dosing, universal day limit, spraying into a nose or instruction to stop a prescribed medicine is shown.',
 nosebleeds:'A neutral upright head outline sits beside a first-aid guide. The reveal says to lean forward, not back. There is no blood, backward head tilt, insertion into the nose or demonstration of a pinch technique.',
 rinsing:'Bottles labelled distilled and sterile sit beside an empty nasal-rinse pot. Decorative bubbles stay inside the bottles. The reveal distinguishes drinking-safe water from rinse-safe water. Nothing flows into a nose and no preparation recipe or purification process is animated.',
 snoring:'A pillow and moon sit beside a sleep and breathing review card. The reveal says snoring can deserve review. No person is diagnosed with sleep apnoea, breathing interruption is simulated or treatment benefit is guaranteed.',
 whispering:'A speech bubble sits beside a written-note and voice-rest card. The reveal says whispering can strain the voice. No forced speech, exaggerated whisper, vocal exercise or medicine is demonstrated.',
 necklump:'A neutral head and neck outline includes a small outline highlight beside a clinical assessment card. The reveal says pain does not decide the cause. No mass grows, disappears or is diagnosed as cancer.'
};
export const sceneIds=Object.freeze(new Set(Object.keys(entScenes)));
export function sceneFor(id){const key=Object.hasOwn(entScenes,id)?id:'earwax',titleId=`ent-story-${++entSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="ent-art ent-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${escapeSvg(entLabels[key])}</title>${backdrop()}${entScenes[key]()}</svg>`;}
export function logoSound({decorative=true,mythId='earwax'}={}){const key=Object.hasOwn(entScenes,mythId)?mythId:'earwax',titleId=`ent-logo-${++entSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="ent-art ent-sound-logo" data-myth="${key}" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false"><title id="${titleId}">A small ear and sound mark for ENT Myth Busters</title><ellipse class="logo-sound-shadow" cx="48" cy="91" rx="20" ry="3" fill="${P.ink}" opacity=".12"/><g class="logo-sound-sway">${ear(38,49,.43)}${waves(72,53,.35)}${motion('face-question',sparkle(80,22,.42))}${motion('face-answer',check(80,22,.42))}</g></svg>`;}
export const sceneCSS=`
.ent-art{display:block;overflow:visible;isolation:isolate}
.ent-art .face-answer,.ent-art .story-discovery{display:none}
.widget[data-scene-state="answer"] .ent-art .face-question,.widget[data-scene-state="answer"] .ent-art .question-prop{display:none}
.widget[data-scene-state="answer"] .ent-art .face-answer,.widget[data-scene-state="answer"] .ent-art .story-discovery{display:inline}
.ent-art [class]{transform-box:fill-box;transform-origin:center}
.widget[data-motion="on"] .ent-art .clue-float{animation:ent-float 5.6s ease-in-out infinite}
.widget[data-motion="on"] .ent-art .sparkle-soft{animation:ent-sparkle 6s ease-in-out infinite}
.widget[data-motion="on"] .ent-art .prop-float{animation:ent-prop 6s ease-in-out infinite}
.widget[data-motion="on"] .ent-art .bottle-sway{animation:ent-sway 6.2s ease-in-out infinite;transform-origin:50% 90%}
.widget[data-motion="on"] .ent-art .sound-glow{animation:ent-glow 6.1s ease-in-out infinite}
.widget[data-motion="on"] .ent-art .water-bubble{animation:ent-bubble 5.6s ease-in-out infinite}
.widget[data-motion="on"] .ent-art .pillow-breathe{animation:ent-breathe 6.4s ease-in-out infinite}
.widget[data-motion="on"] .ent-art .story-discovery{animation:ent-reveal .5s ease-out both}
.widget[data-motion="on"] .ent-art .logo-sound-sway{animation:ent-logo 6.2s ease-in-out infinite}
.widget[data-motion="on"] .ent-art .logo-sound-shadow{animation:ent-shadow 6.2s ease-in-out infinite}
.widget[data-motion="on"] .ent-art-suddenhearing *{animation:none!important}
.motion-paused .ent-art *,[data-motion="off"] .ent-art *{animation:none!important;transition:none!important}
@keyframes ent-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes ent-sparkle{0%,100%{transform:scale(.92);opacity:.65}50%{transform:scale(1.04);opacity:1}}
@keyframes ent-prop{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(1deg)}}
@keyframes ent-sway{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}
@keyframes ent-glow{0%,100%{opacity:.55}50%{opacity:.9}}
@keyframes ent-bubble{0%,100%{transform:translateY(0);opacity:.55}50%{transform:translateY(-7px);opacity:.85}}
@keyframes ent-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes ent-reveal{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
@keyframes ent-logo{0%,100%{transform:translateY(0) rotate(-1deg)}45%{transform:translateY(-3px) rotate(1.7deg)}75%{transform:translateY(-1px) rotate(-1.4deg)}}
@keyframes ent-shadow{0%,100%{transform:scaleX(1);opacity:.12}45%{transform:scaleX(.82);opacity:.07}75%{transform:scaleX(.95);opacity:.11}}
@media(prefers-reduced-motion:reduce){.ent-art *{animation:none!important;transition:none!important}}
`;
