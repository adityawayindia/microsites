/** Original DigiDr diabetes stories. Symbolic educational scenes, not measurements or diagnostic diagrams. */
const D={ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',peach:'#FFD1B5',rose:'#F58E99',pale:'#FFF0ED',cream:'#FFF8EE',sage:'#8EBB9B',leaf:'#49725C',gold:'#D8A557',brown:'#916342'};
let glucoseSerial=0;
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
const moods={insulin:'curious',remission:'surprised',jaggery:'skeptical',herbs:'curious',silent:'attentive',carbs:'surprised',hypo:'attentive',fruit:'curious',lean:'curious',feet:'attentive',cgm:'skeptical'};
const calm=new Set(['insulin','fruit','lean','carbs']);
function glucoseFace(mood){
 const attentive=mood==='attentive',surprised=mood==='surprised',skeptical=mood==='skeptical',clear=mood==='clear';
 const brows=attentive?path('M27 51L40 48M66 48L79 51'):skeptical?path('M27 47H40M66 52L79 47'):path('M27 49Q33 45 40 49M66 49Q73 45 79 49');
 const eyes=ellipse(34,63,5,surprised?7:5,D.white)+ellipse(72,63,5,surprised?7:5,D.white)+dot(35+(skeptical?1:0),64,2.5,D.ink)+dot(73+(skeptical?1:0),64,2.5,D.ink);
 const mouth=clear?path('M43 81Q53 89 63 81'):surprised?ellipse(53,83,4,5,D.ink):attentive?path('M44 83H62'):path('M44 82Q53 87 62 81');
 return brows+motion('glucose-blink',eyes)+mouth;
}
function glucoseBody(){return path('M53 1C39 20 10 45 9 69C8 96 28 112 53 112C78 112 98 96 97 69C96 45 67 20 53 1Z',D.powder)+path('M25 60Q28 46 40 34','none',D.white,'style="stroke-width:7"')+path('M22 95Q53 113 84 95','none',D.blue,'opacity=".45"');}
function mascot(id,x,y,scale=.64,angle=0){return group(x,y,scale,motion('glucose-breathe',glucoseBody()+motion('face-question',glucoseFace(moods[id]))+motion('face-answer',glucoseFace(calm.has(id)?'clear':'attentive'))),angle);}
function backdrop(){return circle(180,178,135,D.ice,'none')+path('M28 320H332','none',D.line)+dot(43,72,5,D.yellow)+dot(320,288,4,D.yellow);}
function question(x,y,scale=1){return group(x,y,scale,motion('question-bob',circle(0,0,18,D.yellow,'none')+text(0,7,'?',25,D.ink,'middle')));}
function sparkle(x,y,scale=1){return group(x,y,scale,motion('sparkle-pulse',path('M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z',D.white,D.blue)));}
function check(x,y,scale=1){return group(x,y,scale,circle(0,0,17,D.blue,'none')+path('M-8 0L-2 6L9-7','none',D.white));}
function label(x,y,value,w=104,fill=D.blue){return group(x,y,1,rect(-w/2,-16,w,32,11,fill,fill)+text(0,6,value,15,fill===D.blue?D.white:D.ink,'middle'));}
function report(x,y,w=110,h=130,title='PLAN'){return rect(x,y,w,h,12,D.white)+rect(x+23,y-7,w-46,17,5,D.blue)+text(x+w/2,y+35,title,17,D.ink,'middle')+path(`M${x+16} ${y+58}H${x+w-16}M${x+16} ${y+77}H${x+w-28}M${x+16} ${y+96}H${x+w-20}`,'none',D.powder)+motion('report-scan',path(`M${x+16} ${y+58}H${x+w-16}`,'none',D.blue,'opacity=".65"'));}
function calendar(x,y,w=103,h=108){return rect(x,y,w,h,12,D.white)+rect(x,y,w,25,9,D.yellow)+path(`M${x+22} ${y-5}V${y+12}M${x+w-22} ${y-5}V${y+12}`)+path(`M${x+17} ${y+45}H${x+w-17}M${x+17} ${y+64}H${x+w-17}M${x+17} ${y+83}H${x+w-35}`,'none',D.powder);}
function pen(x,y,scale=1,angle=0){return group(x,y,scale,motion('pen-sway',rect(4,0,40,173,15,D.white)+rect(4,0,40,28,10,D.blue)+path('M4 123H44','none',D.ink)+rect(13,45,22,50,6,D.ice,D.blue)+path('M20 54H29M20 65H29M20 76H29','none',D.blue)+rect(12,174,24,16,5,D.blue)+path('M14 16H34','none',D.white)),angle);}
function capsule(x,y,scale=1,angle=0){return group(x,y,scale,motion('pill-float',rect(-28,-12,56,24,12,D.white)+path('M0-11H14A11 11 0 0 1 14 11H0Z',D.yellow,'none')+path('M0-12V12','none',D.ink)),angle);}
function bottle(x,y,scale=1,labelText='Rx',leaf=false){return group(x,y,scale,motion('jar-sway',rect(0,22,80,120,16,D.white)+rect(-2,0,84,29,8,leaf?D.sage:D.blue)+path('M13 7V20M30 7V20M47 7V20M64 7V20','none',D.white)+rect(9,64,62,44,10,D.ice,'none')+text(40,93,labelText,labelText.length>3?14:23,D.blue,'middle')+path('M16 126H64','none',D.powder)));}
function meter(x,y,scale=1,trend='steady'){const line=trend==='low'?'M18 61L34 64L48 71L62 86L77 91':trend==='high'?'M18 83L33 77L47 61L62 57L77 49':'M18 79L32 70L47 77L62 65L77 70';return group(x,y,scale,rect(0,0,96,151,21,D.white)+rect(10,23,76,82,12,D.ice,'none')+path('M20 35H43','none',D.powder)+path(line,'none',D.blue)+motion('meter-dot',dot(trend==='low'?77:trend==='high'?62:47,trend==='low'?91:trend==='high'?57:77,4,D.blue))+circle(48,128,10,D.yellow,D.ink)+path('M20 12H39','none',D.powder));}
function clock(x,y,scale=1){return group(x,y,scale,circle(0,0,29,D.white)+path('M0-21V-17M21 0H17M0 21V17M-21 0H-17','none',D.powder)+motion('clock-hands',path('M0 0V-17M0 0L11 7','none',D.blue))+dot(0,0,2.5,D.blue));}
function leaf(x,y,scale=1,angle=0){return group(x,y,scale,motion('leaf-sway',path('M0 0Q-29-2-27-29Q-1-27 0 0Z',D.sage,D.leaf)+path('M-20-21L5 5','none',D.leaf)),angle);}
function magnifier(x,y,scale=1,inside='',angle=0){return group(x,y,scale,motion('lens-drift',path('M25 28L59 63','none',D.blue,'style="stroke-width:14"')+path('M25 28L59 63','none',D.ink,'style="stroke-width:3.5"')+circle(0,0,42,D.white)+circle(0,0,33,D.ice,'none')+inside+path('M-25-5Q-22-22-6-26','none',D.white,'style="stroke-width:6"')),angle);}
function insulin(){
 const support=group(267,227,1,circle(0,0,29,D.white,D.blue)+path('M-12 0H12M0-12V12','none',D.blue,'style="stroke-width:6"'));
 return pen(60,58,.95,-8)+report(210,62,111,132,'CARE')+questionProp(question(166,118,.95))+capsule(67,276,.85,20)+mascot('insulin',137,227,.66,-2)+support+discovery(path('M125 146Q169 179 206 145','none',D.blue,'stroke-dasharray="5 7"')+label(271,285,'SUPPORT',105))+sparkle(176,53,.68);
}
function remission(){
 const lab=rect(35,59,130,151,13,D.white)+rect(61,52,78,18,5,D.blue)+text(100,104,'HbA1c',23,D.ink,'middle')+path('M54 127H146M54 147H128','none',D.powder)+motion('report-scan',path('M54 127H146','none',D.blue))+text(100,187,'RESULT',14,D.blue,'middle');
 return lab+calendar(220,61,103,111)+text(272,111,'FOLLOW',14,D.ink,'middle')+text(272,132,'UP',17,D.blue,'middle')+questionProp(question(194,195,.86))+capsule(67,269,.86,28)+mascot('remission',136,231,.65,-1)+clock(278,243,1.06)+discovery(group(195,195,1,circle(0,0,20,D.yellow,'none')+text(0,8,'≠',28,D.blue,'middle')))+sparkle(316,305,.5);
}
function jaggery(){
 const jar=group(36,66,.95,motion('honey-sway',rect(0,20,89,129,17,D.cream)+rect(-1,0,91,29,8,D.yellow)+rect(10,64,69,51,10,D.white,D.gold)+text(45,95,'HONEY',16,D.ink,'middle')+path('M14 137H75','none',D.gold)+motion('rising-bubble bubble-a',circle(30,49,3,'none',D.gold))+motion('rising-bubble bubble-b',circle(62,126,2.7,'none',D.gold))));
 const cubes=group(216,125,1,motion('cube-sway',path('M0 25L32 13L57 27V63L25 77L0 63Z',D.gold)+path('M0 25L25 40L57 27M25 40V77','none',D.brown)+path('M38 3L68-9L96 6V43L65 57L38 43Z',D.gold)+path('M38 3L65 18L96 6M65 18V57','none',D.brown)+dot(13,51,2,D.brown)+dot(77,30,2,D.brown)));
 return jar+cubes+text(263,226,'JAGGERY',16,D.ink,'middle')+questionProp(question(179,109,.97))+mascot('jaggery',135,231,.66,2)+group(62,263,1,motion('sugar-float',path('M-12-7L0-14L12-7V7L0 14L-12 7Z',D.white,D.blue)+path('M-12-7L0 0L12-7M0 0V14','none',D.blue)))+discovery(label(278,278,'SUGARS',99))+sparkle(321,56,.56);
}
function herbs(){
 const gourd=group(67,211,.9,motion('leaf-sway',path('M0 0Q-17-10-14-29Q-20-41-11-52Q-14-70 0-82Q14-70 11-52Q20-41 14-29Q17-10 0 0Z',D.sage,D.leaf)+path('M0-73V-9M-6-60L6-53M-6-40L6-33M-6-20L6-13','none',D.leaf)),20);
 return bottle(38,59,.92,'HERBS',true)+bottle(243,57,.92,'Rx')+gourd+leaf(131,106,.8,24)+leaf(200,59,.55,-28)+capsule(284,240,.84,-22)+mascot('herbs',132,228,.65,2)+questionProp(question(189,164,.88))+discovery(group(190,164,1,circle(0,0,22,D.yellow,'none')+text(0,9,'≠',30,D.blue,'middle'))+label(280,288,'ASK FIRST',107))+sparkle(177,307,.56);
}
function silent(){
 const healthMark=group(269,85,1,circle(0,0,33,D.white,D.blue)+path('M-13 0L-5 9L16-12','none',D.blue));
 return meter(41,63,1.03,'high')+healthMark+text(269,135,'FEELING',14,D.ink,'middle')+text(269,155,'WELL',16,D.ink,'middle')+questionProp(question(184,115,.91))+report(223,205,104,105,'CHECKS')+mascot('silent',112,235,.64,-2)+discovery(path('M172 89Q199 65 231 75','none',D.blue,'stroke-dasharray="5 7"')+group(179,182,1,circle(0,0,18,D.yellow,'none')+text(0,7,'≠',27,D.blue,'middle')))+magnifier(66,272,.55,path('M-15 8L-4 3L6-8L15-12','none',D.blue),-14);
}
function riceBowl(){return path('M-55 0Q0-56 55 0Z',D.white)+path('M-55 0H55Q48 53 0 57Q-48 53-55 0Z',D.white)+path('M-41 18Q0 39 41 18','none',D.blue)+path('M-29-11L-21-14M-8-20L0-22M12-12L20-14M25-5L33-6M-8-7L0-8','none',D.gold,'style="stroke-width:3"');}
function carbs(){
 const rice=group(88,118,.95,motion('bowl-breathe',riceBowl()));
 const roti=group(267,134,1,ellipse(0,0,56,37,D.white,D.blue)+motion('roti-sway',ellipse(0,-6,43,29,D.gold,D.brown)+ellipse(-3,-12,40,27,D.yellow,D.brown)+dot(-18,-14,3,D.gold)+dot(11,-23,4,D.gold)+dot(18,-5,3,D.gold)+dot(-6,0,3,D.gold)));
 return rice+roti+text(87,202,'RICE',16,D.ink,'middle')+text(268,202,'ROTI',16,D.ink,'middle')+questionProp(question(180,69,.85))+mascot('carbs',133,233,.65,-1)+group(61,264,1,rect(-26,-18,52,36,12,D.white,D.blue)+text(0,6,'+',24,D.blue,'middle'))+discovery(path('M88 217Q180 252 269 217','none',D.blue,'stroke-dasharray="5 7"')+label(281,276,'CARBS',90))+sparkle(312,68,.58);
}
function hypo(){
 const plan=group(258,261,1,rect(-56,-41,112,82,13,D.white)+text(0,-14,'MY PLAN',16,D.ink,'middle')+path('M-35 6H20M-35 23H4','none',D.powder));
 return meter(42,65,1.06,'low')+bottle(242,61,.86,'Rx')+capsule(293,209,.7,-23)+questionProp(question(186,131,.9))+mascot('hypo',114,235,.64,1)+plan+discovery(group(296,276,1,circle(0,0,20,D.blue,'none')+path('M-8 0H8M0-8V8','none',D.white,'style="stroke-width:4"'))+path('M160 179Q190 202 212 209','none',D.blue,'stroke-dasharray="5 7"'));
}
function apple(x,y,scale=1){return group(x,y,scale,motion('apple-sway',path('M0-28Q-28-44-42-18Q-54 8-33 35Q-18 50 0 39Q18 50 33 35Q54 8 42-18Q28-44 0-28Z',D.rose)+path('M0-28Q-4-45 5-53','none',D.brown)+path('M6-43Q22-59 34-44Q21-30 6-43Z',D.sage,D.leaf)+path('M-28-14Q-37-3-30 10','none',D.pale,'style="stroke-width:5"')));}
function mango(x,y,scale=1,angle=0){return group(x,y,scale,motion('mango-sway',path('M0-33Q36-29 35 0Q33 37-11 39Q-31 39-34 20Q-30-4-17-17Q-8-34 0-33Z',D.yellow)+path('M-15 0Q-27 23-11 26','none',D.cream,'style="stroke-width:5"')+path('M0-32L5-46','none',D.brown)),angle);}
function fruit(){
 const plate=ellipse(180,214,133,51,D.white,D.blue)+ellipse(180,214,115,37,'none',D.powder);
 const berries=group(271,209,1,motion('berry-bob',circle(0,0,11,D.powder,D.blue)+circle(19,4,11,D.powder,D.blue)+circle(10,-14,11,D.powder,D.blue)+dot(8,-16,2,D.blue)+dot(-2,-2,2,D.blue)+dot(19,2,2,D.blue)));
 return plate+apple(91,136,.92)+mango(231,117,1.08,-13)+berries+leaf(183,153,.67,15)+questionProp(question(171,65,.82))+mascot('fruit',132,244,.6,-2)+discovery(group(62,275,1,circle(0,0,23,D.yellow,'none')+path('M-9-11V7M-15-11V-2Q-9 4-3-2V-11M-9 7V15M10-11V15','none',D.ink))+label(278,279,'PORTIONS',103))+sparkle(316,60,.56);
}
function lean(){
 const person=group(78,76,1,circle(0,0,23,D.peach)+path('M-27 36Q0 21 27 36L38 112H-38Z',D.white)+path('M-15 113V157M15 113V157','none',D.ink,'style="stroke-width:8"')+path('M-29 47L-42 95M29 47L42 95','none',D.ink,'style="stroke-width:7"')+path('M-16 58H16','none',D.blue));
 const history=group(248,116,1,circle(0,-31,15,D.white,D.blue)+circle(-31,24,15,D.white,D.blue)+circle(31,24,15,D.white,D.blue)+path('M0-16V2M-31 9V2H31V9','none',D.blue));
 return person+rect(189,51,132,151,15,D.white)+text(255,79,'HISTORY',16,D.ink,'middle')+history+questionProp(question(167,156,.87))+mascot('lean',141,235,.64,2)+discovery(path('M122 100Q154 75 185 93','none',D.blue,'stroke-dasharray="5 7"')+label(273,270,'WHOLE PICTURE',130))+sparkle(55,279,.7);
}
function sole(){return path('M-17-73Q-34-74-38-58Q-46-64-51-52Q-60-56-64-44Q-69-48-73-37Q-81-39-82-29Q-84-11-70 6Q-51 25-50 51Q-48 82-23 84Q4 82 7 54Q9 27 6 5Q1-18 5-34Q12-60-1-69Q-7-76-17-73Z',D.peach)+path('M-39-49Q-28-40-21-43M-55-35Q-44-30-37-32','none',D.gold)+path('M-36 32L-24 41','none',D.rose,'style="stroke-width:5"');}
function feet(){
 const foot=group(286,145,.88,sole(),9);
 const mirror=group(82,150,1,motion('mirror-sway',path('M0 52V119','none',D.blue,'style="stroke-width:17"')+path('M0 52V119','none',D.ink,'style="stroke-width:3.5"')+ellipse(0,0,48,62,D.white,D.ink)+ellipse(0,0,39,52,D.ice,'none')+group(19,-2,.45,sole(),8)+path('M-30-25Q-25-40-15-44','none',D.white,'style="stroke-width:5"')));
 return foot+mirror+questionProp(question(173,80,.88))+mascot('feet',130,232,.63,-2)+discovery(label(280,280,'CHECK FEET',116)+path('M145 160H191','none',D.blue,'stroke-dasharray="5 7"'));
}
function cgm(){
 const arm=group(65,46,1,path('M0 8Q33-7 62 8L69 144Q36 166-2 148Z',D.peach)+path('M8 15Q30 8 49 17','none',D.cream,'style="stroke-width:5"')+circle(32,78,22,D.white)+circle(32,78,10,D.powder,D.blue));
 const phone=group(229,45,1,rect(0,0,94,153,19,D.white)+rect(7,18,80,116,9,D.ice,'none')+path('M31 9H62','none',D.ink)+path('M17 101L31 84L45 89L60 65L78 72','none',D.blue)+motion('signal-glow',path('M18 115L34 111L48 92L62 97L78 77','none',D.gold))+text(47,46,'CGM',16,D.ink,'middle')+path('M35 143H59','none',D.powder));
 const wave=motion('signal-wave',path('M144 112Q165 94 185 112M151 125Q165 112 178 125','none',D.blue));
 return arm+phone+wave+questionProp(question(178,55,.76))+mascot('cgm',46,237,.62,-2)+clock(179,271,1.03)+meter(255,222,.57,'steady')+discovery(group(177,186,1,circle(0,0,21,D.yellow,'none')+text(0,8,'≠',29,D.blue,'middle')));
}
const glucoseScenes={insulin,remission,jaggery,herbs,silent,carbs,hypo,fruit,lean,feet,cgm};
const glucoseLabels={
 insulin:'A capped insulin pen, care plan and support symbol. On reveal, a connection links treatment with care; the illustration does not imply failure, addiction or a final stage.',
 remission:'An HbA1c report, medicine capsule and follow-up calendar remain together. The answer reveals that a result and a cure are not the same thing; no treatment is removed.',
 jaggery:'A honey jar and jaggery cubes appear beside a small glucose character. The answer identifies them as sugars, without declaring an individual food forbidden.',
 herbs:'A herb bottle, bitter gourd and leaves sit opposite a medicine bottle. A not-equal symbol and ask-first reminder appear on reveal; the illustration does not claim a cure.',
 silent:'A meter with a symbolic rising line sits beside a feeling-well badge and check reminder. Feeling well and glucose results are separate information; no target value is shown.',
 carbs:'A rice bowl and roti plate remain visible. The answer connects both with a carbohydrate label, without crossing out either food or prescribing a portion.',
 hypo:'A meter with a symbolic falling line sits beside prescribed medicine and a personal safety plan. The answer adds a support symbol, without a numerical glucose target or treatment dose.',
 fruit:'Whole fruit rests on a plate: an apple, mango and berries. A portion reminder appears on reveal. No fruit is crossed out or labelled universally unsafe.',
 lean:'A neutral person silhouette sits beside a family-history diagram. The answer connects them with a whole-picture reminder; appearance alone does not establish diabetes risk.',
 feet:'A foot and hand mirror show the same small unchanged mark. The answer adds a check-feet reminder. The illustration does not diagnose or heal a wound.',
 cgm:'An arm sensor, phone with two gently offset symbolic trends, fingerstick meter and clock. The answer adds a not-equal symbol; no fixed delay or glucose target is claimed.'
};
export const sceneIds=Object.freeze(new Set(Object.keys(glucoseScenes)));
export function sceneFor(id){const key=Object.hasOwn(glucoseScenes,id)?id:'insulin',titleId=`diabetes-story-${++glucoseSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="diabetology-art diabetology-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${glucoseLabels[key]}</title>${backdrop()}${glucoseScenes[key]()}</svg>`;}
export function logoGlucose({decorative=true,mythId='insulin'}={}){const key=Object.hasOwn(glucoseScenes,mythId)?mythId:'insulin',titleId=`diabetes-logo-${++glucoseSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="diabetology-art diabetology-glucose-logo" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false"><title id="${titleId}">A small blue glucose-drop character exploring a diabetes question</title><ellipse class="logo-glucose-shadow" cx="50" cy="87" rx="17" ry="3" fill="${D.ink}" opacity=".12"/><g class="logo-glucose-bounce">${group(21,20,.55,glucoseBody()+motion('face-question',glucoseFace(moods[key]))+motion('face-answer',glucoseFace(calm.has(key)?'clear':'attentive')))}</g></svg>`;}
export const sceneCSS=`
.diabetology-art{display:block;overflow:visible;isolation:isolate}
.diabetology-art .face-answer,.diabetology-art .story-discovery{display:none}
.widget[data-scene-state="answer"] .diabetology-art .face-question,.widget[data-scene-state="answer"] .diabetology-art .question-prop{display:none}
.widget[data-scene-state="answer"] .diabetology-art .face-answer,.widget[data-scene-state="answer"] .diabetology-art .story-discovery{display:inline}
.diabetology-art [class]{transform-box:fill-box;transform-origin:center}
[data-motion="on"] .diabetology-art .glucose-breathe{animation:diabetes-breathe 4.6s ease-in-out infinite}
[data-motion="on"] .diabetology-art .glucose-blink{animation:diabetes-blink 5.4s ease-in-out infinite}
[data-motion="on"] .diabetology-art .question-bob{animation:diabetes-bob 3.9s ease-in-out infinite}
[data-motion="on"] .diabetology-art .sparkle-pulse{animation:diabetes-sparkle 4.3s ease-in-out infinite}
[data-motion="on"] .diabetology-art .pen-sway,[data-motion="on"] .diabetology-art .jar-sway,[data-motion="on"] .diabetology-art .honey-sway{animation:diabetes-sway 4.8s ease-in-out infinite;transform-origin:50% 90%}
[data-motion="on"] .diabetology-art .report-scan{animation:diabetes-scan 4.2s ease-in-out infinite}
[data-motion="on"] .diabetology-art .meter-dot{animation:diabetes-soft-glow 3.8s ease-in-out infinite}
[data-motion="on"] .diabetology-art .pill-float,[data-motion="on"] .diabetology-art .sugar-float{animation:diabetes-bob 4.7s ease-in-out infinite}
[data-motion="on"] .diabetology-art .cube-sway,[data-motion="on"] .diabetology-art .roti-sway{animation:diabetes-sway 5.3s ease-in-out infinite}
[data-motion="on"] .diabetology-art .rising-bubble{animation:diabetes-bubble 3.9s ease-in-out infinite}
[data-motion="on"] .diabetology-art .bubble-b{animation-delay:-1.6s}
[data-motion="on"] .diabetology-art .leaf-sway{animation:diabetes-leaf 5.1s ease-in-out infinite;transform-origin:85% 90%}
[data-motion="on"] .diabetology-art .lens-drift{animation:diabetes-lens 4.9s ease-in-out infinite}
[data-motion="on"] .diabetology-art .clock-hands{animation:diabetes-clock 32s linear infinite;transform-box:view-box;transform-origin:0px 0px}
[data-motion="on"] .diabetology-art .bowl-breathe{animation:diabetes-bowl 4.8s ease-in-out infinite}
[data-motion="on"] .diabetology-art .apple-sway{animation:diabetes-sway 4.4s ease-in-out infinite;transform-origin:50% 90%}
[data-motion="on"] .diabetology-art .mango-sway{animation:diabetes-mango 4.7s ease-in-out infinite}
[data-motion="on"] .diabetology-art .berry-bob{animation:diabetes-small-bob 5.2s ease-in-out infinite}
[data-motion="on"] .diabetology-art .mirror-sway{animation:diabetes-sway 5s ease-in-out infinite;transform-origin:50% 90%}
[data-motion="on"] .diabetology-art .signal-wave,[data-motion="on"] .diabetology-art .signal-glow{animation:diabetes-soft-glow 4s ease-in-out infinite}
[data-motion="on"] .diabetology-art .story-discovery{animation:diabetes-reveal .5s ease-out both}
[data-motion="on"] .diabetology-art .logo-glucose-bounce{animation:diabetes-logo 4.4s cubic-bezier(.36,0,.2,1) infinite;transform-origin:50% 100%}
[data-motion="on"] .diabetology-art .logo-glucose-shadow{animation:diabetes-shadow 4.4s ease-in-out infinite}
.motion-paused .diabetology-art *,[data-motion="off"] .diabetology-art *{animation:none!important;transition:none!important}
@keyframes diabetes-breathe{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(1deg)}}
@keyframes diabetes-blink{0%,45%,49%,100%{transform:scaleY(1)}47%{transform:scaleY(.1)}}
@keyframes diabetes-bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-5px) rotate(2deg)}}
@keyframes diabetes-small-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes diabetes-sparkle{0%,100%{transform:scale(.85);opacity:.6}50%{transform:scale(1.08);opacity:1}}
@keyframes diabetes-sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes diabetes-soft-glow{0%,100%{opacity:.45}50%{opacity:1}}
@keyframes diabetes-scan{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(17px);opacity:.9}}
@keyframes diabetes-bubble{0%{transform:translateY(5px);opacity:0}18%,70%{opacity:.7}100%{transform:translateY(-18px);opacity:0}}
@keyframes diabetes-leaf{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes diabetes-lens{0%,100%{transform:translate(0,0)}50%{transform:translate(-3px,-3px)}}
@keyframes diabetes-clock{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes diabetes-bowl{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes diabetes-mango{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes diabetes-reveal{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes diabetes-logo{0%,100%{transform:translate(0,0) scale(1)}20%{transform:translate(-6px,-9px) rotate(-6deg)}40%{transform:translate(-4px,1px) scale(1.03,.97)}62%{transform:translate(6px,-11px) rotate(6deg)}82%{transform:translate(4px,1px) scale(1.03,.97)}}
@keyframes diabetes-shadow{0%,100%{transform:translateX(0) scaleX(1);opacity:.12}20%{transform:translateX(-6px) scaleX(.7);opacity:.06}40%{transform:translateX(-4px) scaleX(1.06);opacity:.13}62%{transform:translateX(6px) scaleX(.65);opacity:.05}82%{transform:translateX(4px) scaleX(1.06);opacity:.13}}
@media(prefers-reduced-motion:reduce){.diabetology-art *{animation:none!important;transition:none!important}}
`;
