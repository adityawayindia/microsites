/** Original DigiDr Gynaecology illustrations: symbolic education, never diagnostic images. */
const P={ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',cream:'#FFF8E8',rose:'#DFA7BC',peach:'#F6CEB7',tan:'#BC8D72',lilac:'#E7DDF7'};
let gynaecologySerial=0;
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
function backdrop(){return circle(182,177,132,P.ice,'none')+ellipse(91,265,56,39,P.cream)+path('M29 320H331','none',P.line)+dot(45,67,5,P.yellow)+dot(317,286,4,P.yellow);}
function question(x,y,scale=1){return group(x,y,scale,motion('question-float',circle(0,0,18,P.yellow,'none')+text(0,7,'?',25,P.ink,'middle')));}
function sparkle(x,y,scale=1){return group(x,y,scale,motion('sparkle-soft',path('M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z',P.white,P.blue)));}
function check(x,y,scale=1){return group(x,y,scale,circle(0,0,17,P.blue,'none')+path('M-8 0L-2 6L9-7','none',P.white));}
function label(x,y,value,w=130,fill=P.blue,size=13){return group(x,y,1,rect(-w/2,-17,w,34,11,fill,fill)+text(0,5,value,size,fill===P.blue?P.white:P.ink,'middle'));}
function calendar(x,y,w=120,h=146){return rect(x,y,w,h,14,P.white)+rect(x,y,w,30,11,P.yellow)+path(`M${x+25} ${y-6}V${y+13}M${x+w-25} ${y-6}V${y+13}`);}
function careCard(x,y,w=106,h=135,title='CARE'){const lines=[58,80,101].filter(offset=>offset<h-11).map((offset,index)=>`M${x+16} ${y+offset}H${x+w-[16,27,20][index]}`).join('');return rect(x,y,w,h,12,P.white)+rect(x+22,y-7,w-44,17,5,P.blue)+text(x+w/2,y+35,title,16,P.ink,'middle')+path(lines,'none',P.powder)+motion('care-highlight',path(`M${x+16} ${y+Math.min(58,h-27)}H${x+w-16}`,'none',P.blue,'opacity=".6"'));}
function speech(x,y,w,h,body,fill=P.white){return group(x,y,1,motion('speech-drift',path(`M15 0H${w-15}Q${w} 0 ${w} 15V${h-15}Q${w} ${h} ${w-15} ${h}H33L17 ${h+12}L18 ${h}H15Q0 ${h} 0 ${h-15}V15Q0 0 15 0Z`,fill)+body));}
function lens(x,y,scale=1,inside='',angle=0){return group(x,y,scale,motion('lens-drift',path('M25 28L57 62','none',P.blue,'style="stroke-width:14"')+path('M25 28L57 62')+circle(0,0,42,P.white)+circle(0,0,33,P.ice,'none')+inside+path('M-25-5Q-22-22-6-26','none',P.white,'style="stroke-width:6"')),angle);}
function drop(x,y,scale=1,fill=P.powder){return group(x,y,scale,motion('drop-drift',path('M0-26Q-23-1-21 13Q-18 33 0 33Q18 33 21 13Q23-1 0-26Z',fill,P.blue)+path('M-10 9Q-13 18-5 22','none',P.white,'style="stroke-width:5"')));}
function blossom(){return path('M50 10C61-3 76 10 70 23C87 20 94 36 81 47C96 56 88 74 73 72C76 89 58 97 49 82C39 97 21 89 26 72C9 76 1 57 17 47C3 35 12 20 28 23C23 7 40-2 50 10Z',P.blue)+path('M21 37Q24 30 32 32','none',P.powder,'style="stroke-width:4"');}
function bloomFace(answer=false){return motion('bloom-blink',ellipse(37,46,2.7,3.4,P.white)+ellipse(61,46,2.7,3.4,P.white))+path(answer?'M40 59Q49 68 58 59':'M43 59Q49 63 55 59','none',P.white,'style="stroke-width:3"');}
function tinyBloom(x,y,scale=.43){return group(x,y,scale,motion('bloom-breathe',blossom()+motion('face-question',bloomFace(false))+motion('face-answer',bloomFace(true))));}

function pain(){
 const diary=group(35,59,1,motion('calendar-sway',calendar(0,0,129,164)+text(64,60,'PERIOD',18,P.blue,'middle')+text(64,83,'PAIN',18,P.blue,'middle')+circle(64,121,25,P.cream,P.yellow)+path('M65 102L53 122H65L61 141L77 117H65Z',P.yellow,P.ink)));
 const voice=speech(222,67,102,70,path('M19 24H82M19 42H67','none',P.powder));
 const care=careCard(221,164,106,112,'TALK');
 return diary+voice+care+questionProp(question(190,154,.88))+tinyBloom(170,231,.4)+discovery(label(171,295,'PAIN DESERVES CARE',184)+path('M170 218Q187 224 208 212','none',P.blue,'stroke-dasharray="4 7"'))+sparkle(298,159,.6);
}
function pcos(){
 const record=careCard(34,66,112,153,'PCOS')+rect(49,109,82,97,8,P.white,'none')+motion('rings-drift',circle(74,140,15,P.powder,P.blue)+circle(108,153,12,P.lilac,P.blue)+circle(78,181,10,P.cream,P.yellow));
 const pathLine=motion('path-shimmer',path('M153 203C222 216 178 276 239 260C274 248 233 193 283 181','none',P.blue,'stroke-dasharray="6 8"'));
 const options=calendar(222,66,106,119)+text(275,121,'OPTIONS',15,P.blue,'middle')+path('M242 143H308M242 162H294','none',P.powder);
 return pathLine+record+options+questionProp(question(184,102,.88))+tinyBloom(57,246,.47)+discovery(label(234,297,'OPTIONS EXIST',142)+check(289,222,.77))+sparkle(192,52,.58);
}
function pill(){
 const pack=group(38,62,1,motion('pack-sway',rect(0,0,106,174,19,P.white)+rect(13,12,80,26,7,P.ice,'none')+text(53,31,'THE PILL',14,P.blue,'middle')+[60,105,150].map(y=>[30,76].map((x,i)=>group(x,y,.7,ellipse(0,0,14,18,i?P.white:P.powder,P.blue)+path('M-10 0H10','none',P.line))).join('')).join('')));
 const cycle=group(261,151,1,motion('cycle-orbit',path('M-38-12A40 40 0 0 1 32-27M32-27L19-28M32-27L29-40M38 12A40 40 0 0 1-32 27M-32 27L-19 28M-32 27L-29 40','none',P.blue))+calendar(-28,-29,56,60)+path('M-14 12H13','none',P.powder));
 return pack+cycle+questionProp(question(184,81,.86))+tinyBloom(62,260,.43)+discovery(label(250,264,'FERTILITY CAN RETURN',184,P.blue,12))+sparkle(316,74,.65)+path('M156 205Q177 221 205 216','none',P.powder,'stroke-dasharray="4 7"');
}
function emergency(){
 const clock=group(96,128,1,motion('clock-breathe',circle(0,0,62,P.white)+circle(0,0,50,P.ice,'none')+path('M0-43V-37M43 0H37M0 43V37M-43 0H-37','none',P.powder)+motion('clock-hand',path('M0 0V-30','none',P.blue))+path('M0 0L21 12','none',P.ink)+dot(0,0,4,P.yellow)));
 const cal=calendar(219,62,111,142)+text(275,120,'OVULATION',12,P.blue,'middle')+motion('cycle-dot',circle(275,159,18,P.powder,P.blue));
 const tablet=group(97,253,1,motion('tablet-drift',rect(-33,-16,66,32,16,P.white)+path('M0-15V15','none',P.powder)),-18);
 return clock+cal+tablet+questionProp(question(185,192,.84))+discovery(label(257,265,'DELAY OVULATION',168,P.blue,12)+path('M261 148V169M289 148V169','none',P.blue))+sparkle(188,53,.58);
}
function virusMark(){return circle(0,0,16,P.powder,P.blue)+path('M0-25V-18M18-18L13-13M25 0H18M18 18L13 13M0 25V18M-18 18L-13 13M-25 0H-18M-18-18L-13-13','none',P.blue)+dot(-5,-4,2.3)+dot(6,5,2.3);}
function hpv(){
 const hpvTile=rect(30,66,123,121,17,P.white)+text(91,101,'HPV',24,P.blue,'middle')+group(91,146,1,motion('virus-drift',virusMark()));
 const cancerTile=rect(219,66,110,121,17,P.white)+text(274,124,'CANCER',16,P.ink,'middle')+path('M241 146H307','none',P.powder);
 const follow=careCard(218,215,111,94,'FOLLOW UP')+rect(230,267,87,30,4,P.white,'none')+path('M239 280H308','none',P.powder);
 return hpvTile+cancerTile+follow+questionProp(question(186,124,.85))+discovery(text(186,136,'≠',34,P.blue,'middle')+label(106,270,'CONTEXT MATTERS',166,P.blue,12))+tinyBloom(138,198,.43)+sparkle(58,219,.6);
}
function screening(){
 const shield=group(100,146,1,path('M0-67Q-30-50-60-50V6Q-60 53 0 77Q60 53 60 6V-50Q30-50 0-67Z',P.white,P.blue)+motion('shield-soft',path('M0-47Q-22-34-41-34V4Q-41 35 0 54Q41 35 41 4V-34Q22-34 0-47Z',P.powder,'none'))+text(0,-9,'HPV',22,P.blue,'middle')+text(0,13,'VACCINE',11,P.ink,'middle'));
 const plan=calendar(222,70,108,144)+text(276,121,'CERVICAL',13,P.ink,'middle')+text(276,142,'SCREENING',12,P.blue,'middle')+path('M243 168H309M243 188H291','none',P.powder);
 return shield+plan+questionProp(question(187,150,.85))+discovery(text(187,161,'+',35,P.blue,'middle')+label(252,275,'BOTH MATTER',141))+tinyBloom(47,258,.43)+sparkle(171,63,.64);
}
function menopause(){
 const calendarBody=calendar(35,63,143,172)+text(106,119,'AFTER',15,P.ink,'middle')+text(106,143,'MENOPAUSE',15,P.blue,'middle')+path('M57 166H155M57 187H137M57 208H147','none',P.powder);
 const phone=group(241,143,1,motion('phone-sway',rect(0,0,74,130,14,P.white)+path('M22 12H52','none',P.powder)+circle(37,113,4,P.ice,P.blue)+rect(9,28,56,63,8,P.ice,'none')+path('M25 49Q19 65 34 73Q48 81 53 66L45 60L39 65L33 59L37 53Z',P.white,P.blue)));
 return calendarBody+drop(274,88,.75,P.rose)+phone+questionProp(question(204,118,.82))+tinyBloom(186,230,.42)+discovery(label(180,298,'EVEN ONCE: GET CHECKED',211,P.blue,12))+sparkle(51,262,.58);
}
function discharge(){
 const flow=group(80,119,1,motion('flow-lines',path('M-36-39C-46-15-28-7-37 17M0-50C-10-25 8-14-1 11M34-37C24-13 42-5 33 18','none',P.powder)));
 const drops=drop(76,180,1,P.white)+drop(145,121,.72,P.powder)+drop(142,227,.62,P.white);
 const guide=careCard(224,65,106,131,'CHANGES?')+rect(237,110,80,72,7,P.white,'none')+path('M246 130H308M246 150H296M246 170H306','none',P.powder);
 return flow+drops+guide+questionProp(question(190,189,.86))+tinyBloom(257,224,.43)+discovery(label(164,292,'CAN BE NORMAL',157,P.blue,13))+sparkle(189,57,.57);
}
function douching(){
 const bottle=group(39,68,1,motion('wash-sway',rect(0,61,91,147,18,P.white)+rect(13,39,65,32,8,P.powder)+path('M30 39V12Q30-4 47-4H76V9H52V39Z',P.white)+rect(10,107,71,65,10,P.ice,'none')+text(45,129,'INTERNAL',11,P.blue,'middle')+text(45,150,'WASH',16,P.blue,'middle')));
 const balance=group(258,141,1,path('M0-45V75M-29 75H29','none',P.ink)+motion('balance-breathe',path('M-60-22H60','none',P.blue)+path('M-43-22L-61 30H-25L-43-22M43-22L25 30H61L43-22','none',P.ink)+path('M-61 30Q-43 59-25 30Z',P.powder,P.blue)+path('M25 30Q43 59 61 30Z',P.lilac,P.blue))+circle(0,-22,6,P.yellow,P.ink));
 return bottle+balance+questionProp(question(176,83,.86))+tinyBloom(154,228,.35)+discovery(group(85,205,1,circle(0,0,35,'none',P.blue)+path('M-24-24L24 24','none',P.blue,'style="stroke-width:5"'))+label(255,290,'SKIP DOUCHING',150))+sparkle(322,71,.56);
}
function virginity(){
 const paper=group(36,62,1,motion('paper-drift',rect(0,0,144,175,15,P.white)+text(72,38,'PROOF?',24,P.blue,'middle')+path('M24 61H121M24 86H111M24 110H120','none',P.powder)+circle(72,147,18,P.cream,P.yellow)+text(72,153,'?',21,P.ink,'middle')));
 const dignity=group(267,154,1,path('M0-62Q-25-47-53-47V9Q-53 50 0 70Q53 50 53 9V-47Q25-47 0-62Z',P.white,P.blue)+rect(-24,-2,48,42,9,P.powder,P.blue)+path('M-15-2V-15A15 15 0 0 1 15-15V-2','none',P.blue)+circle(0,17,4,P.yellow,P.ink));
 return paper+dignity+questionProp(question(199,82,.8))+discovery(label(154,290,'NO VALID VIRGINITY TEST',225,P.blue,12)+path('M67 192L149 111','none',P.blue,'style="stroke-width:5"'))+sparkle(315,251,.62);
}
function adultPortrait(x,y,skin,shirt,flip=false){return group(x,y,1,rect(-42,-54,84,113,15,P.white,P.line)+path('M-31 52V36Q-31 15-10 12H10Q31 15 31 36V52Z',shirt,P.ink)+path('M-9 2V15Q0 24 9 15V2',skin)+ellipse(0,-13,20,25,skin,P.ink)+path(flip?'M-20-12Q-27-46 7-40Q28-34 20-9Q14-17 10-27Q-6-15-20-12Z':'M-20-13Q-24-44 3-41Q29-38 20-9L10-28Q-1-17-20-13Z',P.ink,P.ink)+path('M-8-10H-5M6-10H9','none',P.ink,'style="stroke-width:2.3"')+path('M-5 1Q0 4 5 1','none',P.ink,'style="stroke-width:2.3"'));}
function fertility(){
 const people=adultPortrait(84,121,P.peach,P.powder)+adultPortrait(277,121,P.tan,P.lilac,true);
 const care=careCard(127,229,108,80,'ASSESS')+rect(139,268,84,30,7,P.white,'none')+path('M146 283H215','none',P.powder);
 const routes=discovery(motion('path-shimmer',path('M85 189Q85 228 116 254M277 189Q277 228 245 254','none',P.blue,'stroke-dasharray="5 7"'))+label(181,199,'LOOK AT BOTH',141));
 return people+care+questionProp(question(180,122,1))+routes+sparkle(180,57,.63)+motion('people-spark',dot(50,249,5,P.yellow)+dot(308,264,4,P.yellow));
}

const gynaecologyScenes={pain,pcos,pill,emergency,hpv,screening,menopause,discharge,douching,virginity,fertility};
const gynaecologyLabels={
 pain:'A period diary with a pain symbol sits beside a conversation bubble and care card. The answer reveals that pain deserves care. No diagnosis or treatment is depicted.',
 pcos:'A symbolic PCOS card and a winding path lead towards an options calendar. The answer highlights that options exist. The illustration makes no prediction about pregnancy and no cysts disappear.',
 pill:'An unbranded combined-pill blister pack sits beside a cycle calendar. The answer says fertility can return after stopping the pill. No dose, timetable or instruction to stop contraception is shown.',
 emergency:'A clock and plain tablet sit beside a symbolic ovulation calendar. The answer highlights delaying ovulation, explaining how emergency contraceptive pills work without depicting abortion or a pregnancy.',
 hpv:'Educational HPV and cancer concept tiles sit side by side. The answer inserts a not-equal sign and highlights context and follow-up. These are not an individual test result or a diagnosis.',
 screening:'An HPV vaccination shield sits beside a cervical screening calendar. The answer connects both with a plus sign. No vaccination or screening schedule is specified.',
 menopause:'An after-menopause calendar, a single muted rose drop and a telephone. The answer asks for even one episode of bleeding to be checked. No cause or cancer diagnosis is implied.',
 discharge:'Clear and pale symbolic drops sit beside a card asking about changes. The answer says some discharge is normal. The illustration does not diagnose an infection or interpret a particular colour.',
 douching:'A bottle explicitly labelled internal wash sits beside a balanced scale. The answer crosses only the internal wash bottle and says to skip douching. External hygiene is not depicted as harmful.',
 virginity:'A paper marked proof with a question mark sits beside a privacy shield and lock. The answer says there is no valid virginity test. No examination, hymen image or sexual history is shown.',
 fertility:'Two equally sized adult portraits connect to one assessment card. The answer says to look at both partners when relevant, without assigning blame, a diagnosis or a promised pregnancy.'
};
export const sceneIds=Object.freeze(new Set(Object.keys(gynaecologyScenes)));
export function sceneFor(id){const key=Object.hasOwn(gynaecologyScenes,id)?id:'pain',titleId=`gynaecology-story-${++gynaecologySerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="gynaecology-art gynaecology-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${escapeSvg(gynaecologyLabels[key])}</title>${backdrop()}${gynaecologyScenes[key]()}</svg>`;}
export function logoBloom({decorative=true,mythId='pain'}={}){const key=Object.hasOwn(gynaecologyScenes,mythId)?mythId:'pain',titleId=`gynaecology-logo-${++gynaecologySerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="gynaecology-art gynaecology-bloom-logo" data-myth="${key}" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false"><title id="${titleId}">A small blue bloom exploring a gynaecology question</title><ellipse class="logo-bloom-shadow" cx="50" cy="85" rx="20" ry="3" fill="${P.ink}" opacity=".12"/><g class="logo-bloom-sway">${group(17,17,.67,blossom()+motion('face-question',bloomFace(false))+motion('face-answer',bloomFace(true)))}</g></svg>`;}
export const sceneCSS=`
.gynaecology-art{display:block;overflow:visible;isolation:isolate}
.gynaecology-art .face-answer,.gynaecology-art .story-discovery{display:none}
.widget[data-scene-state="answer"] .gynaecology-art .face-question,.widget[data-scene-state="answer"] .gynaecology-art .question-prop{display:none}
.widget[data-scene-state="answer"] .gynaecology-art .face-answer,.widget[data-scene-state="answer"] .gynaecology-art .story-discovery{display:inline}
.gynaecology-art [class]{transform-box:fill-box;transform-origin:center}
.widget[data-motion="on"] .gynaecology-art .bloom-breathe{animation:gynaecology-breathe 5.4s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .bloom-blink{animation:gynaecology-blink 6.1s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .question-float,.widget[data-motion="on"] .gynaecology-art .speech-drift{animation:gynaecology-float 4.8s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .sparkle-soft,.widget[data-motion="on"] .gynaecology-art .people-spark{animation:gynaecology-sparkle 5.1s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .calendar-sway,.widget[data-motion="on"] .gynaecology-art .pack-sway,.widget[data-motion="on"] .gynaecology-art .phone-sway,.widget[data-motion="on"] .gynaecology-art .wash-sway{animation:gynaecology-sway 5.5s ease-in-out infinite;transform-origin:50% 90%}
.widget[data-motion="on"] .gynaecology-art .care-highlight{animation:gynaecology-scan 5.1s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .rings-drift,.widget[data-motion="on"] .gynaecology-art .tablet-drift,.widget[data-motion="on"] .gynaecology-art .drop-drift,.widget[data-motion="on"] .gynaecology-art .paper-drift{animation:gynaecology-small-float 5.3s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .path-shimmer{animation:gynaecology-path 5.7s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .cycle-orbit{animation:gynaecology-orbit 44s linear infinite;transform-box:view-box;transform-origin:0px 0px}
.widget[data-motion="on"] .gynaecology-art .clock-breathe{animation:gynaecology-breathe 5.7s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .clock-hand{animation:gynaecology-clock 7s ease-in-out infinite;transform-box:view-box;transform-origin:0px 0px}
.widget[data-motion="on"] .gynaecology-art .cycle-dot,.widget[data-motion="on"] .gynaecology-art .shield-soft{animation:gynaecology-soft-glow 5.1s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .virus-drift{animation:gynaecology-virus 6.4s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .flow-lines{animation:gynaecology-flow 5.4s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .balance-breathe{animation:gynaecology-balance 5.9s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .story-discovery{animation:gynaecology-reveal .5s ease-out both}
.widget[data-motion="on"] .gynaecology-art .logo-bloom-sway{animation:gynaecology-logo 5.6s ease-in-out infinite}
.widget[data-motion="on"] .gynaecology-art .logo-bloom-shadow{animation:gynaecology-shadow 5.6s ease-in-out infinite}
.motion-paused .gynaecology-art *,[data-motion="off"] .gynaecology-art *{animation:none!important;transition:none!important}
@keyframes gynaecology-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes gynaecology-blink{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.12)}}
@keyframes gynaecology-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes gynaecology-small-float{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(1deg)}}
@keyframes gynaecology-sparkle{0%,100%{transform:scale(.88);opacity:.65}50%{transform:scale(1.05);opacity:1}}
@keyframes gynaecology-sway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
@keyframes gynaecology-scan{0%,100%{transform:translateY(0);opacity:.45}50%{transform:translateY(14px);opacity:.8}}
@keyframes gynaecology-path{0%,100%{opacity:.55;stroke-dashoffset:0}50%{opacity:1;stroke-dashoffset:-12}}
@keyframes gynaecology-orbit{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes gynaecology-clock{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(22deg)}}
@keyframes gynaecology-soft-glow{0%,100%{opacity:.5}50%{opacity:.9}}
@keyframes gynaecology-virus{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes gynaecology-flow{0%,100%{transform:translateY(3px);opacity:.6}50%{transform:translateY(-4px);opacity:1}}
@keyframes gynaecology-balance{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}
@keyframes gynaecology-reveal{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
@keyframes gynaecology-logo{0%,100%{transform:translateY(0) rotate(-2deg)}30%{transform:translateY(-5px) rotate(3deg)}65%{transform:translateY(-1px) rotate(-3deg)}}
@keyframes gynaecology-shadow{0%,100%{transform:scaleX(1);opacity:.12}30%{transform:scaleX(.78);opacity:.07}65%{transform:scaleX(.94);opacity:.11}}
@media(prefers-reduced-motion:reduce){.gynaecology-art *{animation:none!important;transition:none!important}}
`;
