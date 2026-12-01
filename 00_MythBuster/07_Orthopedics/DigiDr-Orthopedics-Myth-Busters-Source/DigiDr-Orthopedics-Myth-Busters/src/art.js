/** Original DigiDr Orthopedics illustrations. Symbolic education, never a diagnosis or exercise programme. */
const P={ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',cream:'#FFF8E8',lilac:'#E7DDF7',peach:'#F3CDB5',tan:'#BD8C70',leaf:'#B9D6C8'};
let orthopedicsSerial=0;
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
function backdrop(){return circle(181,176,132,P.ice,'none')+ellipse(84,267,53,34,P.cream)+path('M29 320H331','none',P.line)+dot(44,68,5,P.yellow)+dot(319,282,4,P.yellow);}
function sparkle(x,y,scale=1){return group(x,y,scale,motion('sparkle-soft',path('M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z',P.white,P.blue)));}
function clue(x,y,scale=1){return group(x,y,scale,motion('clue-float',circle(0,0,18,P.yellow,'none')+[-7,0,7].map(n=>dot(n,0,1.8,P.ink)).join('')));}
function label(x,y,value,w=240,size=12){return group(x,y,1,rect(-w/2,-17,w,34,11,P.blue,P.blue)+text(0,5,value,size,P.white,'middle'));}
function check(x,y,scale=1){return group(x,y,scale,circle(0,0,17,P.blue,'none')+path('M-8 0L-2 6L9-7','none',P.white));}
function careCard(x,y,w=112,h=150,title='CARE',items=[]){return rect(x,y,w,h,12,P.white)+rect(x+24,y-7,w-48,17,5,P.blue)+text(x+w/2,y+35,title,14,P.ink,'middle')+(items.length?items.map((s,i)=>dot(x+16,y+60+i*29,2.5,P.yellow)+text(x+26,y+64+i*29,s,10.3,P.blue)).join(''):path(`M${x+15} ${y+60}H${x+w-15}M${x+15} ${y+83}H${x+w-25}M${x+15} ${y+106}H${x+w-20}`,'none',P.powder));}
function shoeBody(){return path('M-71-27Q-60-17-38-13L-26-49Q-7-52 8-26L38-5Q54 0 77 4Q91 8 92 24H-80Q-87 2-71-27Z',P.white)+path('M-79 24H91V34H-76Q-85 33-79 24Z',P.blue,P.ink)+path('M-28-29L-4-17M-18-38L6-26M-5-17L19-5','none',P.ink)+path('M-60-14Q-59 7-38 14H-20','none',P.powder)+path('M39 1L57 16H81','none',P.powder);}
function vertebra(y,width=59){return group(0,y,1,path(`M-${width/2} -10Q-10-19 0-12Q12-19 ${width/2} -10L${width/2+4} 8Q12 17 0 11Q-12 17-${width/2+4} 8Z`,P.white)+path(`M-${width/2-4} 2Q0 9 ${width/2-4} 2`,'none',P.powder));}
function spine(x,y,scale=1){return group(x,y,scale,[-70,-30,10,50].map((n,i)=>vertebra(n,55+i*3)+(i<3?rect(-24,n+17,48,9,4,P.powder,P.blue):'')).join(''));}
function knee(x,y,scale=1){return group(x,y,scale,path('M-23-82L-20-31Q-39-17-30 1Q-19 17-3 7Q13 18 30 4Q43-11 21-31L24-82',P.white)+path('M-28 25Q-13 16 0 23Q15 16 28 26L18 39L16 86H-16L-18 39Z',P.white)+path('M-24 15Q0 27 26 15','none',P.blue,'style="stroke-width:8"')+ellipse(38,-4,9,15,P.powder,P.ink)+path('M-11-72L-10-40M3 47V74','none',P.powder));}
function bone(x,y,scale=1){return group(x,y,scale,path('M-13-60Q-31-85-46-64Q-60-43-31-33L-12-13L12 22L27 45Q16 67 36 75Q55 83 58 62Q78 61 73 43Q67 24 46 31L24 7L-3-34L-13-60Z',P.white)+path('M-22-40L35 45','none',P.powder,'style="stroke-width:8"'));}
function portrait(x,y,skin=P.peach,shirt=P.powder,hair=P.ink){return group(x,y,1,rect(-34,-44,68,105,12,P.white,P.line)+circle(0,-14,13,skin,P.ink)+path('M-13-16Q-15-34 1-33Q16-31 13-13L6-25Q-4-20-13-16Z',hair,hair)+path('M-22 45V22Q-22 7-7 5H7Q22 7 22 22V45Z',shirt,P.ink));}
function jointMark(){return path('M30 13V34Q17 46 29 55Q40 64 50 55Q62 65 73 55Q84 44 70 34V13',P.white,P.blue)+path('M29 68Q39 60 50 67Q62 60 73 68L65 79V91H35V79Z',P.white,P.blue)+path('M31 60Q50 70 71 60','none',P.yellow,'style="stroke-width:8"');}

function bedrest(){
 const bed=rect(34,153,145,65,14,P.white)+rect(44,138,57,27,10,P.white)+path('M101 153H179V219H34V177H101Z',P.powder)+path('M34 218H180M44 219V241M168 219V241','none',P.ink)+motion('blanket-breathe',path('M115 166V206','none',P.blue));
 const shoe=group(263,199,.68,motion('shoe-float',shoeBody()));
 const route=path('M205 247Q239 260 277 247','none',P.powder,'stroke-dasharray="3 8"')+dot(206,247,4,P.yellow)+dot(278,247,4,P.yellow);
 return bed+shoe+route+text(105,111,'REST',14,P.blue,'middle')+text(265,131,'MOVEMENT',12,P.blue,'middle')+questionProp(clue(189,94,.82))+discovery(label(180,294,'GENTLE MOVEMENT CAN HELP',282,11.5))+sparkle(286,75,.62);
}
function discs(){
 const vertebrae=spine(101,155,1.02)+ellipse(101,183,28,6,P.yellow,P.ink);
 const options=careCard(217,82,111,167,'OPTIONS',['ASSESS','DISCUSS','PLAN'])+motion('care-highlight',path('M243 146H304','none',P.blue,'opacity=".45"'));
 return vertebrae+options+text(101,66,'DISC',13,P.blue,'middle')+questionProp(clue(179,149,.83))+discovery(label(180,294,'SURGERY IS NOT AUTOMATIC',280,11.6))+sparkle(179,68,.57);
}
function scans(){
 const frame=rect(33,80,142,173,15,P.white)+rect(45,94,118,128,9,P.ice,P.blue)+group(104,154,.54,[-60,-20,20,60].map(n=>vertebra(n,53)).join(''))+path('M65 238H142','none',P.powder)+motion('scan-glint',path('M55 111H78M55 111V134','none',P.yellow,'style="stroke-width:5"'));
 const consult=careCard(221,84,107,163,'CONTEXT',['SYMPTOMS','EXAM','PLAN']);
 return frame+consult+questionProp(clue(197,160,.72))+discovery(label(180,294,'A SCAN NEEDS A REASON',254,12))+sparkle(192,65,.57);
}
function arthritis(){
 const joint=knee(101,161,1.05)+motion('activity-orbit',circle(101,158,85,'none',P.powder,'stroke-dasharray="3 10"'));
 const movement=careCard(221,82,109,166,'MOVEMENT',['TAILORED','STEADY','REVIEW'])+group(275,229,.29,shoeBody());
 return joint+movement+questionProp(clue(186,113,.78))+discovery(label(180,294,'TAILORED ACTIVITY CAN HELP',282,11.5))+sparkle(189,59,.56);
}
function running(){
 const trainer=group(160,195,1.24,motion('shoe-float',shoeBody()));
 const kneeBadge=group(276,104,.45,circle(0,0,62,P.white,P.line)+knee(0,0,.57));
 const loops=motion('running-cues',path('M40 138H82M51 157H76M42 246H114M135 246H208M229 246H308','none',P.powder));
 return loops+trainer+kneeBadge+questionProp(clue(116,91,.8))+discovery(label(180,294,'RUNNING ≠ INEVITABLE ARTHRITIS',294,10.5))+sparkle(193,76,.58);
}
function fractures(){
 const support=path('M47 136L100 211L164 137L146 237H66Z',P.powder)+path('M47 136L99 84L164 137','none',P.blue,'style="stroke-width:8"')+path('M67 189Q94 179 145 187L138 213H83Z',P.white)+path('M76 226H136','none',P.blue);
 const review=careCard(219,81,110,168,'ASSESS',['INJURY','PAIN','IMAGING'])+circle(274,227,10,P.yellow,'none');
 return support+review+text(104,269,'SUPPORT',12,P.blue,'middle')+questionProp(clue(186,132,.82))+discovery(label(180,300,'MOVEMENT CANNOT RULE IT OUT',292,10.9))+sparkle(184,64,.55);
}
function sprains(){
 const ankle=group(102,154,1,path('M-20-74V25Q-17 42 4 46L48 59Q63 62 63 77H-34Q-48 74-41 52L-32 27V-74Z',P.white)+path('M-24-60V17Q-22 29-9 32L25 44','none',P.powder,'style="stroke-width:9"')+path('M-31 18L-7 44M-12 17L-29 44','none',P.blue,'style="stroke-width:7"')+circle(-20,29,28,'none',P.yellow,'style="stroke-width:5"'));
 const care=careCard(221,82,108,166,'LIGAMENT',['SEVERITY','STABILITY','RECOVERY']);
 return ankle+care+questionProp(clue(183,137,.82))+discovery(label(180,294,'SPRAINS CAN BE SERIOUS',254,12))+sparkle(183,64,.57);
}
function osteoporosis(){
 const skeletal=group(84,151,.88,bone(0,0,1)+dot(-13,-30,3,P.blue)+dot(0,-13,4,P.blue)+dot(15,8,3,P.blue)+dot(29,29,4,P.blue)+dot(41,45,3,P.blue));
 const people=portrait(224,120,P.peach,P.powder,P.ink)+portrait(304,172,P.tan,P.lilac,'#6E7D96');
 const line=path('M197 232H325','none',P.powder);
 return skeletal+people+line+questionProp(clue(169,94,.78))+discovery(label(180,294,'BONE HEALTH MATTERS TO ALL',286,11.2))+sparkle(177,218,.62);
}
function calcium(){
 const bottle=group(39,103,1,motion('bottle-sway',rect(0,0,110,146,17,P.white)+rect(8,-25,94,33,8,P.blue)+path('M24-16V0M43-16V0M62-16V0M81-16V0','none',P.powder)+rect(12,40,86,67,10,P.ice,'none')+text(55,66,'CALCIUM',12,P.blue,'middle')+text(55,94,'Ca',24,P.ink,'middle')));
 const plan=careCard(218,81,112,168,'BONE CARE',['NUTRITION','ACTIVITY','TREATMENT']);
 return bottle+plan+questionProp(clue(181,147,.82))+discovery(text(181,155,'+',31,P.blue,'middle')+label(180,294,'CALCIUM IS ONE PART',240,12.5))+sparkle(182,68,.57);
}
function meniscus(){
 const joint=knee(103,162,1.05)+ellipse(102,178,27,5,P.yellow,P.ink);
 const plan=careCard(220,82,109,166,'OPTIONS',['SYMPTOMS','THERAPY','REVIEW']);
 return joint+plan+questionProp(clue(185,112,.8))+discovery(label(180,294,'TREAT THE PERSON, NOT A SCAN',294,10.7))+sparkle(184,63,.57);
}
function replacement(){
 const joint=knee(102,163,1.02)+path('M73 167Q85 180 99 170Q116 179 132 169L128 179Q111 191 99 182Q83 189 73 179Z',P.powder,P.blue)+path('M75 192H129L123 201H81Z',P.yellow,P.ink);
 const review=careCard(220,82,110,166,'FIT FOR YOU',['PAIN','FUNCTION','HEALTH']);
 return joint+review+questionProp(clue(185,112,.82))+discovery(label(180,294,'AGE IS NOT THE ONLY FACTOR',282,11.3))+sparkle(184,62,.57);
}

const orthopedicsScenes={bedrest,discs,scans,arthritis,running,fractures,sprains,osteoporosis,calcium,meniscus,replacement};
const orthopedicsLabels={
 bedrest:'A bed and a walking shoe represent the balance between rest and activity. The reveal says gentle movement can help. This is a general illustration, not an exercise instruction or advice to move after a serious injury.',
 discs:'A schematic spine and highlighted disc sit beside an assessment and treatment-options card. The reveal says surgery is not automatic. The spine does not change or heal, and no individual scan result is interpreted.',
 scans:'A symbolic scan frame sits beside notes about symptoms, examination and a care plan. The reveal says a scan needs a reason. No actual medical image, diagnosis or decision to avoid necessary imaging is shown.',
 arthritis:'A schematic knee represents osteoarthritis beside a tailored-movement card and walking shoe. The reveal says tailored activity can help. No exercise repetitions, intensity, joint repair or instruction to push through pain appears.',
 running:'A running shoe floats gently beneath a small knee symbol. The reveal rejects the claim that running inevitably causes knee arthritis. No training target, individual clearance, protective guarantee or running challenge appears.',
 fractures:'A supportive sling sits beside an injury-assessment card. The reveal says movement cannot rule out a fracture. The illustration does not ask the reader to move or test an injured limb, and no bone is shown bending.',
 sprains:'A schematic ankle highlights ligament support beside a card naming severity, stability and recovery. The reveal says sprains can be serious. No forced movement, injury test, treatment technique or recovery deadline is shown.',
 osteoporosis:'A symbolic bone with small internal spaces sits beside two equal-status adult portraits. The reveal says bone health matters to all. Neither adult is diagnosed, assigned an age cutoff or compared for healthiness.',
 calcium:'An unbranded calcium bottle sits beside a wider bone-care plan naming nutrition, activity and treatment. The reveal says calcium is one part. No supplement dose, universal treatment plan or instruction to stop prescribed treatment appears.',
 meniscus:'A schematic knee and highlighted meniscus sit beside a care-options card. The reveal focuses on the person rather than a scan alone. No tear is repaired, and acute traumatic injuries are not represented as interchangeable with age-related tears.',
 replacement:'A schematic knee with an abstract joint-replacement cue sits beside a card naming pain, function and health. The reveal says age is not the only factor. It does not recommend surgery, depict a procedure or promise a result.'
};
export const sceneIds=Object.freeze(new Set(Object.keys(orthopedicsScenes)));
export function sceneFor(id){const key=Object.hasOwn(orthopedicsScenes,id)?id:'bedrest',titleId=`orthopedics-story-${++orthopedicsSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="orthopedics-art orthopedics-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${escapeSvg(orthopedicsLabels[key])}</title>${backdrop()}${orthopedicsScenes[key]()}</svg>`;}
export function logoJoint({decorative=true,mythId='bedrest'}={}){const key=Object.hasOwn(orthopedicsScenes,mythId)?mythId:'bedrest',titleId=`orthopedics-logo-${++orthopedicsSerial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="orthopedics-art orthopedics-joint-logo" data-myth="${key}" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false"><title id="${titleId}">A small blue and yellow joint mark for Orthopedics Myth Busters</title><ellipse class="logo-joint-shadow" cx="50" cy="90" rx="20" ry="3" fill="${P.ink}" opacity=".12"/><g class="logo-joint-sway">${group(10,5,.8,jointMark())}${motion('face-question',sparkle(79,23,.48))}${motion('face-answer',check(79,23,.43))}</g></svg>`;}
export const sceneCSS=`
.orthopedics-art{display:block;overflow:visible;isolation:isolate}
.orthopedics-art .face-answer,.orthopedics-art .story-discovery{display:none}
.widget[data-scene-state="answer"] .orthopedics-art .face-question,.widget[data-scene-state="answer"] .orthopedics-art .question-prop{display:none}
.widget[data-scene-state="answer"] .orthopedics-art .face-answer,.widget[data-scene-state="answer"] .orthopedics-art .story-discovery{display:inline}
.orthopedics-art [class]{transform-box:fill-box;transform-origin:center}
.widget[data-motion="on"] .orthopedics-art .clue-float{animation:orthopedics-float 5.4s ease-in-out infinite}
.widget[data-motion="on"] .orthopedics-art .sparkle-soft{animation:orthopedics-sparkle 5.8s ease-in-out infinite}
.widget[data-motion="on"] .orthopedics-art .bottle-sway{animation:orthopedics-sway 6.2s ease-in-out infinite;transform-origin:50% 90%}
.widget[data-motion="on"] .orthopedics-art .shoe-float{animation:orthopedics-shoe 6s ease-in-out infinite}
.widget[data-motion="on"] .orthopedics-art .blanket-breathe{animation:orthopedics-breathe 6.4s ease-in-out infinite}
.widget[data-motion="on"] .orthopedics-art .scan-glint,.widget[data-motion="on"] .orthopedics-art .running-cues{animation:orthopedics-soft-glow 5.6s ease-in-out infinite}
.widget[data-motion="on"] .orthopedics-art .activity-orbit{animation:orthopedics-orbit 22s linear infinite}
.widget[data-motion="on"] .orthopedics-art .care-highlight{animation:orthopedics-highlight 6s ease-in-out infinite}
.widget[data-motion="on"] .orthopedics-art .story-discovery{animation:orthopedics-reveal .5s ease-out both}
.widget[data-motion="on"] .orthopedics-art .logo-joint-sway{animation:orthopedics-logo 6.2s ease-in-out infinite}
.widget[data-motion="on"] .orthopedics-art .logo-joint-shadow{animation:orthopedics-shadow 6.2s ease-in-out infinite}
.motion-paused .orthopedics-art *,[data-motion="off"] .orthopedics-art *{animation:none!important;transition:none!important}
@keyframes orthopedics-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes orthopedics-sparkle{0%,100%{transform:scale(.9);opacity:.65}50%{transform:scale(1.04);opacity:1}}
@keyframes orthopedics-sway{0%,100%{transform:rotate(-1.3deg)}50%{transform:rotate(1.3deg)}}
@keyframes orthopedics-shoe{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-4px) rotate(1deg)}}
@keyframes orthopedics-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes orthopedics-soft-glow{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes orthopedics-orbit{to{transform:rotate(360deg)}}
@keyframes orthopedics-highlight{0%,100%{opacity:.3}50%{opacity:.75}}
@keyframes orthopedics-reveal{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
@keyframes orthopedics-logo{0%,100%{transform:translateY(0) rotate(-1.5deg)}40%{transform:translateY(-4px) rotate(2deg)}70%{transform:translateY(-1px) rotate(-2deg)}}
@keyframes orthopedics-shadow{0%,100%{transform:scaleX(1);opacity:.12}40%{transform:scaleX(.8);opacity:.07}70%{transform:scaleX(.95);opacity:.11}}
@media(prefers-reduced-motion:reduce){.orthopedics-art *{animation:none!important;transition:none!important}}
`;
