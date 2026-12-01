/** Original DigiDr dermatology stories. Symbolic educational scenes, not diagnostic diagrams. */
const D={ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',peach:'#FFD1B5',rose:'#F58E99',pale:'#FFF0ED',tan:'#BD805C',brown:'#875A43',cream:'#FFF8EE'};
let skinSerial=0;
const path=(d,f='none',s=D.ink,extra='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const rect=(x,y,w,h,r=10,f=D.white,s=D.ink,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="3.5" ${extra}/>`;
const circle=(x,y,r,f=D.white,s=D.ink,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="3.5" ${extra}/>`;
const ellipse=(x,y,rx,ry,f=D.white,s='none',extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="3.5" ${extra}/>`;
const dot=(x,y,r=3,f=D.blue)=>circle(x,y,r,f,'none');
const text=(x,y,value,size=18,color=D.ink,anchor='start')=>`<text x="${x}" y="${y}" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="750" fill="${color}" text-anchor="${anchor}">${value}</text>`;
const group=(x,y,scale,body,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`;
const motion=(name,body)=>`<g class="${name}">${body}</g>`;
const discovery=body=>motion('story-discovery',body);
const questionProp=body=>motion('question-prop',body);
const moods={steroid:'uncertain',melanin:'curious',acne:'concerned',lemon:'skeptical',vitiligo:'curious',mole:'attentive',spf:'surprised',shaving:'skeptical',shedding:'concerned',burning:'concerned',biotin:'surprised'};
const calm=new Set(['melanin','vitiligo','spf','shaving']);
function skinFace(mood){
 const serious=['concerned','attentive'].includes(mood),surprised=mood==='surprised',skeptical=mood==='skeptical',curious=mood==='curious',clear=mood==='clear';
 const eyes=ellipse(35,61,6,surprised?8:6,D.white)+ellipse(73,61,6,surprised?8:6,D.white)+dot(35+(skeptical?2:0),62,2.9,D.ink)+dot(73+(skeptical?2:0),62,2.9,D.ink);
 const brows=serious?path('M27 47L42 43M66 43L81 47'):skeptical?path('M27 43H42M66 47L81 41'):curious?path('M27 43Q34 36 42 42M66 45H81'):path('M27 43Q35 39 42 43M66 43Q74 39 81 43');
 const mouth=clear?path('M43 82Q54 92 65 82'):surprised?ellipse(54,84,5,6,D.ink):serious?path('M44 86Q54 81 64 86'):path('M44 84Q54 88 64 82');
 return brows+motion('skin-blink',eyes)+ellipse(22,75,6,3,D.rose)+ellipse(86,75,6,3,D.rose)+mouth;
}
function patchBody(tone=D.peach){return rect(0,0,108,112,25,tone)+path('M4 27Q17 17 31 26T58 26T85 26Q97 21 104 27','none',D.rose)+path('M10 99Q28 93 44 99T77 99Q92 95 99 99','none',D.cream)+dot(29,15,2.4,D.tan)+dot(44,13,2,D.tan)+dot(80,15,2.4,D.tan);}
function mascot(id,x,y,scale=.64,angle=0){return group(x,y,scale,motion('skin-breathe',patchBody()+motion('face-question',skinFace(moods[id]))+motion('face-answer',skinFace(calm.has(id)?'clear':'attentive'))),angle);}
function backdrop(){return circle(180,178,135,D.ice,'none')+path('M28 320H332','none',D.line)+dot(43,72,5,D.yellow)+dot(320,288,4,D.yellow);}
function question(x,y,scale=1){return group(x,y,scale,motion('question-bob',circle(0,0,18,D.yellow,'none')+text(0,7,'?',25,D.ink,'middle')));}
function sparkle(x,y,scale=1){return group(x,y,scale,motion('sparkle-pulse',path('M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z',D.white,D.blue)));}
function check(x,y,scale=1){return group(x,y,scale,circle(0,0,17,D.blue,'none')+path('M-8 0L-2 6L9-7','none',D.white));}
function sun(x,y,scale=1){return group(x,y,scale,motion('sun-rays',path('M0-34V-26M0 26V34M-34 0H-26M26 0H34M-24-24L-18-18M18 18L24 24M24-24L18-18M-18 18L-24 24','none',D.yellow))+circle(0,0,20,D.yellow,'none'));}
function tube(x,y,scale=1,label='Rx',angle=0){return group(x,y,scale,motion('tube-sway',path('M5 0H75L69 110Q68 121 57 121H23Q12 121 11 110Z',D.white)+path('M8 19H72','none',D.powder)+rect(21,121,38,21,5,D.blue)+rect(19,39,42,44,11,D.ice,'none')+text(40,68,label,label.length>3?15:22,D.blue,'middle')+path('M24 96H56','none',D.powder)),angle);}
function calendar(x,y,w=88,h=83,label=''){return rect(x,y,w,h,11,D.white)+rect(x,y,w,22,8,D.yellow)+path(`M${x+19} ${y-6}V${y+10}M${x+w-19} ${y-6}V${y+10}`)+ (label?text(x+w/2,y+51,label,17,D.ink,'middle'):path(`M${x+16} ${y+41}H${x+w-16}M${x+16} ${y+59}H${x+w-31}`,'none',D.powder));}
function magnifier(x,y,scale=1,inside='',angle=0){return group(x,y,scale,motion('lens-drift',path('M27 30L65 68','none',D.blue,'style="stroke-width:15"')+path('M27 30L65 68','none',D.ink,'style="stroke-width:3.5"')+circle(0,0,45,D.white,D.ink)+circle(0,0,36,D.ice,'none')+inside+path('M-27-5Q-23-24-7-28','none',D.white,'style="stroke-width:6"')),angle);}
function skinSurface(x,y,w=280,h=75){let wave=`M${x+4} ${y+23}`;const step=(w-8)/7;for(let i=0;i<7;i++)wave+=`Q${x+4+step*(i+.5)} ${y+11} ${x+4+step*(i+1)} ${y+23}`;return rect(x,y,w,h,19,D.peach)+path(wave,'none',D.rose)+path(`M${x+15} ${y+h-16}H${x+w-15}`,'none',D.cream);}
function report(x,y,w=107,h=105,title='CHECK'){const line1=y+h*.52,line2=y+h*.69,line3=y+h*.84;return rect(x,y,w,h,12,D.white)+rect(x+21,y-7,w-42,17,5,D.blue)+text(x+15,y+Math.min(34,h*.36),title,17,D.ink)+path(`M${x+15} ${line1}H${x+w-15}M${x+15} ${line2}H${x+w-30}M${x+15} ${line3}H${x+w-21}`,'none',D.powder)+motion('report-scan',path(`M${x+13} ${line1}H${x+w-13}`,'none',D.blue,'opacity=".6"'));}

function steroid(){
 const rash=path('M0-18Q14-24 25-11Q36 4 20 17Q4 30-12 17Q-25 6-17-9Q-12-19 0-18Z','none',D.rose,'style="stroke-width:7"')+dot(5,-7,3,D.rose)+dot(12,7,3,D.rose);
 return tube(48,50,.88,'Rx',-7)+calendar(225,48,91,83,'FAST')+motion('calendar-tick',path('M246 111H271','none',D.blue))+question(180,97)+skinSurface(31,211,296,82)+group(91,251,1,rash)+magnifier(272,237,.77,rash)+mascot('steroid',147,221,.64,2)+discovery(group(181,165,1,circle(0,0,22,D.yellow,'none')+text(0,9,'≠',32,D.blue,'middle')))+sparkle(147,47,.66);
}
function melanin(){
 const swatches=rect(40,228,71,64,17,D.peach)+rect(145,228,71,64,17,D.tan)+rect(250,228,71,64,17,D.brown);
 const umbrella=path('M29 219Q180 105 331 219Q296 201 261 219Q220 200 180 219Q139 200 99 219Q63 201 29 219Z',D.blue,D.blue)+path('M180 219V296Q180 307 169 307','none',D.ink)+path('M180 162Q117 169 99 218M180 162Q243 169 261 218','none',D.powder);
 return tube(38,61,.79,'SPF')+sun(269,76,1.13)+swatches+path('M75 206V215M180 206V215M285 206V215','none',D.blue)+questionProp(question(180,43,.8))+discovery(umbrella)+mascot('melanin',146,81,.62)+sparkle(317,175,.72)+motion('sun-glint',path('M220 135L228 145M243 121L248 133','none',D.yellow));
}
function acne(){
 const pore=path('M-64 28Q-28 20-19-10Q-11-31 0-31Q13-31 20-10Q31 19 64 28V52H-64Z',D.peach)+path('M-20 4Q0-14 20 4','none',D.rose,'style="stroke-width:9"')+ellipse(0,-23,8,4,D.cream)+dot(-29,23,4,D.rose)+dot(31,24,4,D.rose);
 const finger=path('M0 0V-25Q0-34 8-34Q16-34 16-25V-6L24-11Q31-13 35-7L44 8Q47 14 43 21L30 39H4L-7 17Q-11 9-5 4Z',D.white,D.blue);
 return circle(181,137,83,D.white,D.blue)+group(181,131,1,pore)+motion('pore-ring',circle(181,137,73,'none',D.powder))+questionProp(group(42,124,.64,finger,32)+group(315,124,.64,finger,-32))+question(296,53,.85)+mascot('acne',142,237,.64,-2)+group(46,250,.78,rect(0,0,68,45,12,D.white)+path('M17 17H50M17 29H41','none',D.blue))+discovery(group(276,257,1,circle(0,0,28,D.blue,'none')+path('M-8-11V11M8-11V11','none',D.white,'style="stroke-width:5"')))+sparkle(74,58,.7);
}
function lemonSlice(){return path('M-44 0A44 44 0 0 1 44 0Z',D.yellow)+path('M-34-2A34 34 0 0 1 34-2','none',D.cream,'style="stroke-width:5"')+path('M0-2V-31M0-2L-23-24M0-2L23-24','none',D.cream,'style="stroke-width:4"')+path('M-45 1H45','none',D.ink);}
function lemon(){
 const drop=path('M0-12Q-11 3-7 9Q0 17 7 9Q11 3 0-12Z',D.yellow,D.yellow);
 return sun(64,66,.9)+group(263,116,1.25,motion('lemon-sway',lemonSlice()),-15)+group(247,162,.8,motion('citrus-drop',drop))+group(282,177,.5,motion('citrus-drop delay-two',drop))+group(35,141,1,path('M4 0H73L64 107Q36 116 13 107Z',D.white)+path('M10 53Q35 44 68 53L62 102Q37 110 17 102Z',D.powder,'none')+motion('rising-bubble bubble-a',circle(30,88,4,'none',D.blue))+motion('rising-bubble bubble-b',circle(48,77,3,'none',D.blue))+motion('rising-bubble bubble-c',circle(40,99,3.5,'none',D.blue)))+skinSurface(137,238,186,61)+group(284,266,.6,path('M-13-9L0-16L15-4L10 11L-5 16L-17 4Z',D.rose,'none'))+mascot('lemon',147,222,.64,-3)+questionProp(question(169,110,.9))+discovery(group(173,125,1,circle(0,0,23,D.blue,'none')+path('M0-11V3','none',D.white)+dot(0,11,2.3,D.white)));
}
function vitiligo(){
 const tile=(x,tone,variant)=>group(x,66,.88,motion('skin-breathe '+(variant?'delay-two':''),rect(0,0,108,136,25,tone)+path(variant?'M4 63Q28 48 32 66Q42 81 27 91Q15 105 4 96Z':'M66 3Q60 21 78 28Q90 32 105 22V4Z',D.cream,'none')+path(variant?'M70 111Q89 93 104 108V123Q100 134 82 132Z':'M4 83Q18 72 28 88Q40 100 31 113Q17 128 4 118Z',D.cream,'none')+motion('face-question',skinFace('curious'))+motion('face-answer',skinFace('clear'))));
 return tile(36,D.tan,false)+tile(229,D.brown,true)+path('M91 226Q180 283 274 226','none',D.blue,'stroke-dasharray="5 8"')+group(155,265,1,rect(-25,-5,101,38,19,D.white,D.blue)+path('M-6 14H56','none',D.powder))+questionProp(question(181,122,1.05))+discovery(check(181,122,1.4))+sparkle(181,58,.75)+motion('connection-glow',circle(181,227,10,D.yellow,'none'));
}
function mole(){
 const mark=path('M-8-18Q4-26 16-12Q26-1 13 11Q6 25-10 15Q-27 11-22-3Q-20-16-8-18Z',D.brown,D.brown);
 return rect(35,49,101,148,27,D.peach)+path('M41 76Q55 65 70 76T100 76T129 76','none',D.rose)+group(89,130,.36,mark)+path('M143 116L189 107M142 151L192 159','none',D.powder,'stroke-dasharray="5 7"')+magnifier(249,123,1.16,mark,-5)+mascot('mole',63,230,.65,-4)+report(216,233,111,78,'CHECK')+questionProp(question(166,200,.9))+discovery(check(188,257,.83))+sparkle(302,47,.58);
}
function spf(){
 const clock=group(263,177,1,circle(0,0,55,D.white,D.ink)+circle(0,0,46,'none',D.powder)+path('M0-40V-34M40 0H34M0 40V34M-40 0H-34','none',D.blue)+motion('clock-hands',path('M0 0V-29M0 0L21 13','none',D.blue))+dot(0,0,4,D.blue));
 return tube(39,74,1,'50')+text(78,65,'SPF',22,D.blue,'middle')+sun(267,59,.76)+clock+group(58,269,.9,motion('water-drop',path('M0-17Q-16 5-10 13Q0 23 10 13Q16 5 0-17Z',D.powder,D.blue)))+mascot('spf',135,229,.65,-3)+questionProp(question(179,118,.88))+discovery(group(260,273,1,rect(-57,-17,114,36,13,D.blue,D.blue)+text(0,7,'REAPPLY',16,D.white,'middle')))+sparkle(312,304,.48);
}
function hairPanel(x,blunt){
 const hair=blunt?path('M62 37H71V109Q66 125 62 109Z',D.brown,D.brown):path('M66 39Q73 68 71 109Q66 125 62 109Z',D.brown,D.brown);
 return group(x,53,1,rect(0,0,139,164,18,D.white)+text(69,25,blunt?'BLUNT':'TAPERED',17,D.ink,'middle')+path('M7 89H132V153H7Z',D.peach,'none')+ellipse(66,118,13,23,D.pale,D.rose)+hair+path('M7 90H132','none',D.rose)+motion('follicle-glow',path('M48 144H84','none',D.blue)));
}
function shaving(){return hairPanel(23,false)+hairPanel(199,true)+group(45,250,.83,motion('razor-sway',rect(0,0,74,24,7,D.blue)+path('M8 8H66M8 16H66','none',D.white)+rect(28,24,18,47,6,D.yellow)),12)+mascot('shaving',146,232,.65,2)+questionProp(question(180,140,.8))+discovery(group(180,141,1,circle(0,0,17,D.yellow,'none')+text(0,7,'=',27,D.blue,'middle')))+sparkle(294,263,.9);}
function shedding(){
 const rain=motion('shower-rain',path('M48 118L43 134M68 120L66 136M88 118L91 134','none',D.blue));
 const shampoo=group(249,75,.87,rect(0,13,72,128,16,D.white)+rect(19,0,34,20,6,D.blue)+rect(10,56,52,43,10,D.ice,'none')+text(36,83,'WASH',15,D.blue,'middle')+motion('rising-bubble bubble-a',circle(22,118,3.4,'none',D.blue))+motion('rising-bubble bubble-b',circle(49,111,2.5,'none',D.blue)));
 return path('M41 48H59Q70 48 70 60V79','none',D.ink,'style="stroke-width:9"')+path('M40 106Q41 78 70 78Q99 78 100 106Z',D.white)+path('M44 107H96','none',D.blue)+rain+report(133,43,89,112,'WHY?')+shampoo+group(40,241,.9,rect(0,0,70,20,7,D.blue)+path('M7 20V52M18 20V52M29 20V52M40 20V52M51 20V52M62 20V52','none',D.ink))+ellipse(284,287,38,15,D.white,D.blue)+path('M260 281H308M260 290H308M271 276V297M283 274V300M295 276V297','none',D.powder)+path('M240 252Q274 232 266 255Q262 274 293 268M284 245Q314 240 306 259','none',D.brown,'style="stroke-width:2.5"')+mascot('shedding',134,228,.66,-3)+discovery(check(217,170,.75));
}
function serum(x,y,scale=1){return group(x,y,scale,motion('serum-sway',rect(0,43,82,102,19,D.white)+rect(17,25,48,24,6,D.blue)+rect(27,0,28,29,12,D.ink)+rect(13,73,56,42,9,D.ice,'none')+path('M41 82Q29 99 41 104Q53 99 41 82Z',D.blue,D.blue)+path('M18 129H62','none',D.powder)));}
function burning(){
 const heat=motion('heat-lines',path('M213 69Q204 56 214 43M240 66Q230 53 241 39M267 69Q258 56 268 43','none',D.rose));
 return serum(40,70,.91)+rect(176,79,151,110,24,D.peach)+path('M182 106Q198 95 214 106T246 106T278 106Q300 95 321 106','none',D.rose)+dot(205,135,8,D.rose)+dot(244,128,6,D.rose)+dot(286,145,9,D.rose)+heat+mascot('burning',139,228,.64,-2)+questionProp(question(178,184,.8))+group(279,262,1,circle(0,0,31,D.white,D.blue)+questionProp(text(0,9,'?',30,D.blue,'middle'))+discovery(path('M-8-12V12M8-12V12','none',D.blue,'style="stroke-width:5"')))+sparkle(68,267,.65);
}
function biotin(){
 const jar=group(38,58,.96,motion('jar-sway',rect(0,20,84,129,18,D.white)+rect(-2,0,88,29,8,D.blue)+path('M12 7V20M29 7V20M46 7V20M63 7V20','none',D.white)+rect(7,61,70,48,10,D.ice,'none')+text(42,82,'BIOTIN',15,D.blue,'middle')+text(42,102,'B7',19,D.ink,'middle')));
 const sample=group(265,54,.9,path('M5 22H41V116Q41 133 23 133Q5 133 5 116Z',D.white)+path('M10 78Q23 73 36 78V113Q36 126 23 126Q10 126 10 113Z',D.rose,'none')+rect(0,0,46,26,6,D.blue)+motion('sample-bubbles',dot(18,96,3,D.pale)+dot(28,111,2.5,D.pale))+path('M15 7V18M30 7V18','none',D.white));
 return jar+sample+questionProp(question(183,108))+group(40,257,1,motion('pill-float',rect(0,0,46,20,10,D.yellow)+path('M23 0V20','none',D.ink)),25)+report(208,224,121,87,'LAB')+mascot('biotin',111,225,.65,-3)+discovery(path('M148 78Q190 41 247 76','none',D.blue,'stroke-dasharray="5 7"')+group(269,302,1,rect(-48,-14,96,28,10,D.blue,D.blue)+text(0,6,'TELL LAB',15,D.white,'middle')))+sparkle(173,177,.62);
}
const skinScenes={steroid,melanin,acne,lemon,vitiligo,mole,spf,shaving,shedding,burning,biotin};
const skinLabels={
 steroid:'A cream tube and fast calendar sit above a skin patch with a persistent rash, examined through a magnifier. Relief and cure are separate questions.',
 melanin:'A sunscreen tube, sun and three unchanged skin-tone swatches. On reveal, a blue shade canopy covers all three.',
 acne:'A magnified pimple stays unchanged. Reaching fingers give way to a hands-off pause symbol when the answer is revealed.',
 lemon:'A swaying lemon slice, sun, rising bubbles and a skin patch with an irritation mark. A caution symbol appears on reveal.',
 vitiligo:'Two friendly skin swatches have different skin tones and permanent lighter patches. The answer reveals a reassuring connection symbol, without changing either skin tone.',
 mole:'A skin spot is examined through a magnifying glass beside a check reminder. The spot remains unchanged; the illustration does not diagnose it.',
 spf:'A high-SPF tube sits beside a sun, moving clock and water drop. The answer adds a reapply reminder.',
 shaving:'Tapered and blunt hair tips are shown above follicles of the same width. A razor and equality symbol illustrate the difference between feel and growth.',
 shedding:'A shower, gentle-wash bottle, comb and a few hairs near a drain sit beside a checklist asking why. The illustration does not diagnose hair loss.',
 burning:'A serum bottle sits beside a skin patch with irritation marks. On reveal, a pause symbol replaces a question mark; the marks do not disappear.',
 biotin:'A biotin supplement bottle, capsule, laboratory sample and test report. The answer connects the supplement with a reminder to tell the laboratory.'
};
export const sceneIds=Object.freeze(new Set(Object.keys(skinScenes)));
export function sceneFor(id){const key=Object.hasOwn(skinScenes,id)?id:'steroid',titleId=`derm-story-${++skinSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="dermatology-art dermatology-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${skinLabels[key]}</title>${backdrop()}${skinScenes[key]()}</svg>`;}
export function logoSkin({decorative=true,mythId='steroid'}={}){const key=Object.hasOwn(skinScenes,mythId)?mythId:'steroid',titleId=`derm-logo-${++skinSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="dermatology-art dermatology-skin-logo" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false"><title id="${titleId}">A small skin-patch character exploring a dermatology question</title><ellipse class="logo-skin-shadow" cx="50" cy="87" rx="18" ry="3" fill="${D.ink}" opacity=".12"/><g class="logo-skin-bounce">${group(23,22,.5,patchBody()+motion('face-question',skinFace(moods[key]))+motion('face-answer',skinFace(calm.has(key)?'clear':'attentive')))}</g></svg>`;}
export const sceneCSS=`
.dermatology-art{display:block;overflow:visible;isolation:isolate}
.dermatology-art .face-answer,.dermatology-art .story-discovery{display:none}
.widget[data-scene-state="answer"] .dermatology-art .face-question,.widget[data-scene-state="answer"] .dermatology-art .question-prop{display:none}
.widget[data-scene-state="answer"] .dermatology-art .face-answer,.widget[data-scene-state="answer"] .dermatology-art .story-discovery{display:inline}
.dermatology-art [class]{transform-box:fill-box;transform-origin:center}
[data-motion="on"] .dermatology-art .skin-breathe{animation:derm-breathe 4s ease-in-out infinite}
[data-motion="on"] .dermatology-art .skin-blink{animation:derm-blink 5.4s ease-in-out infinite}
[data-motion="on"] .dermatology-art .question-bob{animation:derm-bob 3.4s ease-in-out infinite}
[data-motion="on"] .dermatology-art .sparkle-pulse{animation:derm-sparkle 4.3s ease-in-out infinite}
[data-motion="on"] .dermatology-art .tube-sway,[data-motion="on"] .dermatology-art .serum-sway,[data-motion="on"] .dermatology-art .jar-sway{animation:derm-sway 4.8s ease-in-out infinite;transform-origin:50% 90%}
[data-motion="on"] .dermatology-art .calendar-tick,[data-motion="on"] .dermatology-art .connection-glow,[data-motion="on"] .dermatology-art .follicle-glow{animation:derm-soft-glow 3.8s ease-in-out infinite}
[data-motion="on"] .dermatology-art .lens-drift{animation:derm-lens 4.9s ease-in-out infinite}
[data-motion="on"] .dermatology-art .sun-rays{animation:derm-rays 5.3s ease-in-out infinite}
[data-motion="on"] .dermatology-art .sun-glint{animation:derm-soft-glow 3.2s ease-in-out infinite}
[data-motion="on"] .dermatology-art .pore-ring{animation:derm-soft-glow 4.1s ease-in-out infinite}
[data-motion="on"] .dermatology-art .lemon-sway{animation:derm-lemon 3.8s ease-in-out infinite}
[data-motion="on"] .dermatology-art .citrus-drop{animation:derm-drop 3.8s ease-in-out infinite}
[data-motion="on"] .dermatology-art .rising-bubble{animation:derm-bubble 3.5s ease-in-out infinite}
[data-motion="on"] .dermatology-art .bubble-b{animation-delay:-1.15s}
[data-motion="on"] .dermatology-art .bubble-c{animation-delay:-2.3s}
[data-motion="on"] .dermatology-art .report-scan{animation:derm-scan 3.8s ease-in-out infinite}
[data-motion="on"] .dermatology-art .clock-hands{animation:derm-clock 24s linear infinite;transform-box:view-box;transform-origin:0px 0px}
[data-motion="on"] .dermatology-art .water-drop,[data-motion="on"] .dermatology-art .pill-float{animation:derm-bob 4s ease-in-out infinite}
[data-motion="on"] .dermatology-art .razor-sway{animation:derm-sway 4.2s ease-in-out infinite}
[data-motion="on"] .dermatology-art .shower-rain{animation:derm-rain 2.2s linear infinite}
[data-motion="on"] .dermatology-art .heat-lines{animation:derm-heat 3.6s ease-in-out infinite}
[data-motion="on"] .dermatology-art .sample-bubbles{animation:derm-sample 3.2s ease-in-out infinite}
[data-motion="on"] .dermatology-art .story-discovery{animation:derm-reveal .5s ease-out both}
[data-motion="on"] .dermatology-art .logo-skin-bounce{animation:derm-logo 3.6s cubic-bezier(.36,0,.2,1) infinite;transform-origin:50% 100%}
[data-motion="on"] .dermatology-art .logo-skin-shadow{animation:derm-shadow 3.6s ease-in-out infinite}
[data-motion="on"] .dermatology-art .delay-two{animation-delay:-1.8s}
.motion-paused .dermatology-art *,[data-motion="off"] .dermatology-art *{animation:none!important;transition:none!important}
@keyframes derm-breathe{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-4px) rotate(1deg)}}
@keyframes derm-blink{0%,45%,49%,100%{transform:scaleY(1)}47%{transform:scaleY(.1)}}
@keyframes derm-bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}
@keyframes derm-sparkle{0%,100%{transform:scale(.85);opacity:.6}50%{transform:scale(1.08);opacity:1}}
@keyframes derm-sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes derm-soft-glow{0%,100%{opacity:.45}50%{opacity:1}}
@keyframes derm-lens{0%,100%{transform:translate(0,0)}50%{transform:translate(-3px,-4px)}}
@keyframes derm-rays{0%,100%{transform:rotate(-5deg) scale(.96)}50%{transform:rotate(5deg) scale(1.04)}}
@keyframes derm-lemon{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
@keyframes derm-drop{0%,15%{transform:translateY(-5px);opacity:0}35%{opacity:1}85%,100%{transform:translateY(13px);opacity:0}}
@keyframes derm-bubble{0%{transform:translateY(7px);opacity:0}18%,70%{opacity:.75}100%{transform:translateY(-24px);opacity:0}}
@keyframes derm-scan{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(18px);opacity:.9}}
@keyframes derm-clock{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes derm-rain{0%{transform:translateY(0);opacity:0}15%,75%{opacity:.75}100%{transform:translateY(36px);opacity:0}}
@keyframes derm-heat{0%,100%{transform:translateY(2px);opacity:.55}50%{transform:translateY(-4px);opacity:1}}
@keyframes derm-sample{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes derm-reveal{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes derm-logo{0%,100%{transform:translate(0,0) scale(1)}20%{transform:translate(-8px,-11px) rotate(-7deg)}40%{transform:translate(-5px,2px) scale(1.04,.96)}62%{transform:translate(8px,-14px) rotate(7deg)}82%{transform:translate(5px,2px) scale(1.03,.97)}}
@keyframes derm-shadow{0%,100%{transform:translateX(0) scaleX(1);opacity:.12}20%{transform:translateX(-8px) scaleX(.65);opacity:.06}40%{transform:translateX(-5px) scaleX(1.08);opacity:.13}62%{transform:translateX(8px) scaleX(.6);opacity:.05}82%{transform:translateX(5px) scaleX(1.07);opacity:.13}}
@media(prefers-reduced-motion:reduce){.dermatology-art *{animation:none!important;transition:none!important}}
`;
