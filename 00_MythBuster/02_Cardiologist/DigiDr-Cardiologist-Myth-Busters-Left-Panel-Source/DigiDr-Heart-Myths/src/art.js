/** DigiDr V4: eleven distinct myth stories, with a smaller expressive red mascot. */
const C={ink:'#13213B',blue:'#2856F5',red:'#F34D5E',pink:'#F7B1BD',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',pale:'#FFF0F2'};
let serial=0;
const p=(d,f='none',s=C.ink,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" ${x.includes('stroke-width=')?'':'stroke-width="3.5"'} stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const r=(x,y,w,h,rx=10,f=C.white,s=C.ink,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="3.5" ${e}/>`;
const c=(x,y,rad,f=C.white,s=C.ink,e='')=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" stroke="${s}" stroke-width="3.5" ${e}/>`;
const el=(x,y,rx,ry,f=C.white,s='none',e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="3.5" ${e}/>`;
const t=(x,y,s,size=20,color=C.ink,anchor='start')=>`<text x="${x}" y="${y}" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="750" fill="${color}" text-anchor="${anchor}">${s}</text>`;
const g=(x,y,s,b,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${b}</g>`;
const m=(cls,b)=>`<g class="${cls}">${b}</g>`;
const dot=(x,y,rad,f=C.blue,e='')=>c(x,y,rad,f,'none',e);
const heartD='M100 43C76 11 34 11 16 42C-14 91 36 147 100 198C164 147 214 91 184 42C166 11 124 11 100 43Z';
const moods={fit:'quizzical',stent:'hopeful',salt:'skeptical',ecg:'alert',pain:'concerned',stress:'overwhelmed',hdl:'doubtful',ef:'thoughtful',lpa:'surprised',wine:'skeptical',sleep:'sleepy'};
const urgent=new Set(['ecg','pain','stress']);
function face(mood){
 const sleepy=mood==='sleepy',wide=['alert','surprised'].includes(mood),worry=['concerned','overwhelmed','attentive'].includes(mood),skeptic=mood==='skeptical',quizzical=mood==='quizzical',doubtful=mood==='doubtful',thoughtful=mood==='thoughtful',hopeful=mood==='hopeful',attentive=mood==='attentive';
 const gazeX=quizzical?-4:skeptic?3:0,gazeY=thoughtful?-4:hopeful?-2:0;
 let eyes=sleepy?p('M61 91Q72 98 83 91M117 91Q128 98 139 91','none',C.ink):el(72,89,wide?13:11,wide?15:skeptic?9:13,C.white)+el(128,89,wide?13:11,wide?15:13,C.white)+dot(72+gazeX,90+gazeY,5,C.ink)+dot(128+gazeX,90+gazeY,5,C.ink)+dot(73+gazeX,88+gazeY,1.4,C.white)+dot(129+gazeX,88+gazeY,1.4,C.white);
 let brow=attentive?p('M60 68Q72 63 84 66M116 66Q128 63 140 68','none',C.ink):hopeful?p('M58 62Q72 49 86 62M114 62Q128 49 142 62','none',C.ink):worry||mood==='alert'?p('M59 69L82 62M118 62L141 69','none',C.ink):doubtful?p('M58 63L85 73M115 73L142 63','none',C.ink):quizzical?p('M58 61Q73 51 86 61M117 68H141','none',C.ink):skeptic?p('M58 67H85M117 70L141 62','none',C.ink):thoughtful?p('M60 64Q72 60 84 64M116 64Q128 60 140 64','none',C.ink):wide?p('M58 63Q71 54 84 62M116 62Q129 54 142 63','none',C.ink):p('M61 65Q72 61 83 65M117 65Q128 61 139 65','none',C.ink);
 let mouth=attentive?p('M86 127Q100 122 114 127','none',C.ink):hopeful?p('M83 116Q100 142 117 116Z',C.ink,C.ink):sleepy?el(100,123,9,12,C.ink):mood==='surprised'?el(100,123,10,13,C.ink):worry||mood==='alert'?p('M84 128Q100 116 116 128','none',C.ink):doubtful?p('M83 126Q90 119 98 126Q106 133 117 125','none',C.ink):thoughtful?el(100,125,8,3,C.ink):quizzical?p('M86 125Q101 127 115 119','none',C.ink):skeptic?p('M85 127L114 124','none',C.ink):p('M82 117Q100 133 118 117','none',C.ink);
 return m('mascot-eyes',eyes)+brow+el(53,111,9,5.5,'#FFD2DA')+el(147,111,9,5.5,'#FFD2DA')+mouth+(mood==='overwhelmed'?m('mascot-tear',p('M145 121Q129 144 145 149Q161 144 145 121Z','#B5D9FF',C.blue)): '');
}
function mascot(id,x,y,scale=.62,angle=0){
 const answer=urgent.has(id)?'attentive':id==='sleep'?'thoughtful':'understanding';
 return g(x,y,scale,m('mascot-breathe',p('M17 111Q0 121-15 111M183 111Q202 122 217 111','none',C.ink)+p(heartD,C.red,C.ink,'stroke-width="5"')+m('face-question',face(moods[id]))+m('face-answer',face(answer))),angle);
}
function backdrop(){return c(180,178,135,C.ice,'none')+p('M29 319H331','none',C.line)+dot(46,63,5,C.yellow)+dot(322,291,4,C.yellow);}
function qmark(x,y,sz=1){return g(x,y,sz,m('question-bob',c(0,0,18,C.yellow,'none')+t(0,7,'?',24,C.ink,'middle')));}
function discovery(b){return m('story-discovery',b);}
function testTube(x,y,scale=1,label=''){return g(x,y,scale,p('M8 20H40V99Q40 116 24 116Q8 116 8 99Z',C.white)+p('M13 68H35V98Q35 109 24 109Q13 109 13 98Z',C.pink,'none')+m('sample-bob',dot(21,83,3,C.red)+dot(28,95,2.5,C.red))+r(2,0,44,22,5,C.blue)+p('M12 7V16M24 7V16M36 7V16','none',C.white)+(label?t(24,54,label,19,C.ink,'middle'):''));}
function paper(x,y,w=105,h=118,label=''){return r(x,y,w,h,11,C.white)+r(x+22,y-7,w-44,17,5,C.blue)+ (label?t(x+13,y+35,label,20):'')+p(`M${x+14} ${y+55}H${x+w-15}M${x+14} ${y+72}H${x+w-23}M${x+14} ${y+89}H${x+w-31}`,'none',C.powder);}
function scan(x,y,w,h){return m('paper-scan',p(`M${x} ${y}H${x+w}`,'none',C.blue,'opacity=".55" data-scan-height="'+h+'"'));}
function fit(){return r(29,45,102,172,42,C.white)+r(39,55,82,152,34,C.ice,C.powder)+c(80,94,13,C.white,C.blue)+p('M64 116Q80 108 96 116L93 155L103 192M67 155L57 192M64 121L52 147M96 121L108 147','none',C.blue)+m('mirror-glint',p('M47 83L62 65M50 103L82 65','none',C.white))+p('M80 219V239M56 239H104','none',C.ink)+paper(205,46,119,130,'LDL')+r(220,93,71,10,5,C.yellow,'none')+scan(220,123,85,32)+testTube(278,195,.83)+g(28,275,1,p('M12 7V27M53 7V27M12 17H53','none',C.ink)+r(0,1,12,32,4,C.blue)+r(53,1,12,32,4,C.blue))+qmark(170,115)+mascot('fit',112,189,.59,-5)+discovery(p('M196 45Q247 27 299 45','none',C.blue,'stroke-dasharray="5 7"'));}
function stent(){let mesh='';for(let i=0;i<5;i++)mesh+=p(`M${145+i*16} 68L${161+i*16} 105L${145+i*16} 142M${161+i*16} 68L${145+i*16} 105L${161+i*16} 142`,'none',C.blue);return r(25,68,310,74,35,C.pale,C.red)+p('M42 82H318M42 129H318','none',C.pink)+r(145,67,80,77,6,C.white,C.blue)+mesh+m('blood-stream',dot(48,105,8,C.red)+dot(90,105,8,C.red))+r(29,210,78,99,12,C.white)+[0,1,2,3].map(i=>g(45+(i%2)*31,231+Math.floor(i/2)*39,1,m('medicine-steady',el(0,0,9,13,C.powder,C.blue)))).join('')+r(254,209,76,93,10,C.white)+r(254,209,76,24,8,C.yellow)+p('M272 201V217M313 201V217','none',C.ink)+p('M269 250H313M269 270H293','none',C.powder)+m('calendar-ring',c(306,278,12,'none',C.blue))+mascot('stent',121,190,.59,2)+discovery(p('M112 249H132M239 249H251','none',C.blue,'stroke-dasharray="3 6"'));}
function saltJar(x,y,pink=false){return g(x,y,1,m(pink?'salt-rock-a':'salt-rock-b',r(0,15,80,100,14,C.white)+r(-3,0,86,25,7,C.blue)+p('M11 7V17M28 7V17M45 7V17M62 7V17','none',C.white)+p('M7 67Q25 59 40 69Q61 59 73 67V103H7Z',pink?C.pink:C.powder,'none')+t(40,55,'Na',22,C.ink,'middle')));}
function salt(){return saltJar(27,43,true)+saltJar(251,43,false)+p('M117 107L147 135M242 107L213 135','none',C.blue,'stroke-dasharray="4 7"')+c(180,154,28,C.yellow,'none')+t(180,162,'Na',23,C.ink,'middle')+[40,55,71,86,267,283,301,315].map((x,i)=>dot(x,183+(i%3)*5,3.3,i<4?C.pink:C.powder)).join('')+g(233,246,.9,r(0,0,94,56,15,C.blue)+r(20,9,55,36,8,C.white)+p('M27 27H42L49 19L56 35L64 26','none',C.blue)+p('M8 54Q-17 66-12 82Q3 93 31 74','none',C.ink))+mascot('salt',69,202,.6,-3)+discovery(p('M158 150H202','none',C.blue));}
function ecg(){return r(21,42,191,137,14,C.blue)+r(31,52,171,104,8,C.white)+t(42,78,'ECG',20,C.ink)+m('ecg-trace',p('M42 120H68L79 108L90 135L103 94L116 121H184','none',C.blue,'pathLength="100"'))+dot(186,167,4,C.yellow)+testTube(263,54,.86)+paper(238,213,91,99)+p('M252 242H310M252 260H297M252 279H304','none',C.blue)+qmark(236,181,.9)+mascot('ecg',48,194,.6,2)+discovery(p('M202 187L227 202M274 167V196','none',C.blue,'stroke-dasharray="5 6"'));}
function pain(){return c(180,74,24,C.white,C.blue)+p('M141 121Q180 101 219 121L231 214H129Z',C.white,C.blue)+p('M143 137L122 182M217 137L238 182','none',C.blue)+p('M157 160Q180 149 203 160','none',C.powder)+g(48,133,1,m('breath-lines',p('M-19-9H12Q27-9 27-20Q27-29 17-28M-19 4H25M-19 17H7Q21 17 20 29','none',C.blue)))+g(279,146,1,m('nausea-wave',p('M-18-24Q-3-18-6 0Q-1 19 16 15Q35 10 30-13Q23-28 9-20','none',C.blue)+p('M-15 29Q-5 19 4 29Q13 39 23 29','none',C.pink)))+g(40,266,1,r(0,0,74,32,7,C.white)+r(8,8,17,16,3,C.yellow,'none')+p('M76 10H83V22H76','none',C.ink))+qmark(287,220,.9)+mascot('pain',158,221,.47,-5)+discovery(p('M113 252L129 235M244 215L256 204','none',C.blue,'stroke-dasharray="4 6"'));}
function stress(){const symbolic=g(62,62,.36,p(heartD,C.pink,C.ink)+p('M100 40L87 74L110 97L91 126L107 165','none',C.white,'stroke-width="10"'));return p('M30 41H165Q181 41 181 57V137Q181 151 165 151H89L62 174L66 151H30Q17 151 17 135V57Q17 41 30 41Z',C.white,C.blue)+symbolic+m('stress-lines',p('M220 58L211 79L228 85L218 105M273 93L289 111L277 123M248 35V54','none',C.blue))+r(28,226,117,77,13,C.white)+p('M41 269H58L68 258L79 280L92 250L104 268H132','none',C.blue)+p('M53 214V203M119 214V203','none',C.ink)+mascot('stress',185,173,.65,-5)+discovery(p('M162 207Q175 192 190 196','none',C.blue,'stroke-dasharray="4 7"'));}
function hdl(){return r(25,40,310,154,14,C.white)+t(46,76,'HDL',24,C.blue)+t(244,76,'LDL',24,C.ink)+r(46,94,72,22,7,C.powder,'none')+r(46,129,94,22,7,C.blue,'none')+r(235,94,73,22,7,C.pink,'none')+r(213,129,95,22,7,C.red,'none')+m('separate-bars',p('M180 58V177','none',C.line,'stroke-dasharray="5 7"'))+g(49,229,1,c(0,0,21,C.yellow,'none')+t(0,8,'≠',28,C.ink,'middle'))+paper(258,231,72,77)+mascot('hdl',104,201,.59,3)+discovery(p('M47 171H140M213 171H307','none',C.blue));}
function chamber(x,y,type){const pump=type==='PUMP';return g(x,y,1,r(0,0,137,157,17,C.white)+t(68,29,type,21,C.ink,'middle')+p('M45 51Q29 67 35 96Q41 125 68 128Q97 125 103 96Q110 65 91 50',C.pale,C.red)+m(pump?'pump-wall':'fill-flow',pump?p('M45 87Q67 72 94 87L91 102Q68 118 48 102Z',C.red,'none'):p('M47 85Q68 81 91 85V98Q68 103 47 98Z',C.pink,'none'))+p(pump?'M67 54V42M62 47L67 41L72 47':'M67 39V64M62 58L67 65L72 58','none',C.blue)+(!pump?p('M39 52L43 72M98 52L94 72','none',C.ink):''));}
function ef(){return chamber(24,44,'PUMP')+chamber(199,44,'FILL')+m('pump-particles',dot(92,87,3,C.red)+dot(92,76,3,C.red))+qmark(302,240,.95)+g(39,257,1,c(0,0,24,C.white,C.blue)+p('M-13 3Q-3-16 14-7','none',C.blue))+mascot('ef',116,207,.57,-3)+discovery(p('M169 117H191M179 107V127','none',C.blue));}
function lpa(){return paper(24,44,126,132,'LIPIDS')+t(38,102,'LDL',19,C.blue)+p('M83 97H134M38 129H133','none',C.powder)+g(215,42,1,p('M42 31V48M42 48H1V68M42 48H83V68','none',C.blue)+c(42,12,16,C.white,C.blue)+c(1,85,16,C.white,C.blue)+c(83,85,16,C.white,C.blue)+m('dna-sway',p('M28 7Q42 15 56 7M28 16Q42 7 56 16','none',C.pink)))+testTube(260,213,.8)+t(253,199,'Lp(a)',22,C.ink)+qmark(180,148)+mascot('lpa',70,209,.57,-5)+discovery(p('M152 105Q187 112 206 152','none',C.blue,'stroke-dasharray="4 7"'));}
function wine(){return g(35,65,1,m('wine-tilt',p('M8 0H75L82 48Q84 81 42 84Q0 81 1 48Z',C.white)+p('M9 46Q43 57 73 46V57Q67 76 42 76Q17 75 9 57Z',C.red,'none')+p('M42 84V133M17 139Q42 129 68 139Z',C.white)))+g(230,40,1,p('M0 9L42-6L84 9V67Q75 98 42 117Q9 98 0 67Z',C.white,C.blue)+t(42,70,'?',45,C.blue,'middle'))+paper(240,218,94,93)+scan(253,269,63,25)+mascot('wine',101,185,.6,-4)+discovery(p('M190 241L222 250','none',C.blue,'stroke-dasharray="4 6"'));}
function sleep(){return g(27,53,1,r(0,31,306,79,15,C.powder,C.blue)+r(11,40,83,43,15,C.white,C.blue)+p('M0 18V139M306 18V139M0 108H306','none',C.ink)+p('M109 47Q185 15 294 45V100H109Z',C.white,C.blue)+m('snore-waves',p('M55 15Q67 4 79 15M72-4Q87-17 100-3','none',C.blue)))+g(29,225,1,r(0,0,137,62,12,C.white)+m('breathing-ribbon',p('M11 34Q22 8 33 34Q44 57 55 34H77Q88 8 99 34Q110 57 121 34','none',C.blue))+p('M63 15V28M69 15V28','none',C.pink))+mascot('sleep',198,203,.58,4)+discovery(qmark(169,200,.8));}
const scenes={fit,stent,salt,ecg,pain,stress,hdl,ef,lpa,wine,sleep};
const labels={fit:'A slim reflection and dumbbell contrasted with a cholesterol report and blood test; a small red heart sits between them.',stent:'Blood moves through a local stent while prescribed medicines and a follow-up calendar remain part of the scene.',salt:'Pink and table salt both point to sodium, with a blood pressure cuff and a small red heart.',ecg:'A normal-looking ECG is shown alongside a blood test and clinical notes, with a small red heart.',pain:'A torso and separate possible breathlessness, nausea and tiredness symbols, with a small red heart.',stress:'A symbolic broken heart inside a speech bubble is separate from a small red heart and clinical monitor.',hdl:'HDL and LDL remain separate on the same report with a not-equal symbol and a small red heart.',ef:'Separate pumping and filling diagrams show that both functions matter, with a small red heart.',lpa:'A routine lipid report, family tree and separate Lp(a) test surround a small red heart.',wine:'A wine glass, questioned protection shield and evidence paper accompany a small red heart.',sleep:'A bed, snoring waves and a breathing ribbon with a brief pause accompany a small red heart.'};
export const sceneIds=Object.freeze(Object.keys(scenes));
export function sceneFor(id){const key=Object.hasOwn(scenes,id)?id:'fit';const titleId=`cardio-story-${++serial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="cardiology-art cardiology-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${labels[key]}</title>${backdrop()}${scenes[key]()}</svg>`;}
export function logoHeart({decorative=true,mythId='fit'}={}){const key=Object.hasOwn(scenes,mythId)?mythId:'fit';const titleId=`cardio-story-logo-${++serial}`;return `<svg xmlns="http://www.w3.org/2000/svg" class="cardiology-art cardiology-heart-logo" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false">${decorative?'':`<title id="${titleId}">A small expressive red heart bouncing within its square</title>`}<ellipse class="logo-ground-shadow" cx="50" cy="86" rx="17" ry="3" fill="${C.ink}" opacity=".12"/><g class="logo-heart-bounce">${g(25,21,.25,p(heartD,C.red,C.ink,'stroke-width="5"')+m('face-question',face(moods[key]))+m('face-answer',face(urgent.has(key)?'attentive':key==='sleep'?'thoughtful':'understanding')))}</g></svg>`;}
export const sceneCSS=`
.cardiology-art{display:block;overflow:visible;isolation:isolate}
.cardiology-art .face-answer,.cardiology-art .story-discovery{display:none}
.card-is-fact .cardiology-art .face-question,[data-scene-state="answer"] .cardiology-art .face-question{display:none}
.card-is-fact .cardiology-art .face-answer,[data-scene-state="answer"] .cardiology-art .face-answer,.card-is-fact .cardiology-art .story-discovery,[data-scene-state="answer"] .cardiology-art .story-discovery{display:inline}
.cardiology-art [class]{transform-box:fill-box;transform-origin:center}
[data-motion="on"] .cardiology-art .mascot-breathe{animation:story-mascot-breathe 3.6s ease-in-out infinite}
[data-motion="on"] .cardiology-art .mascot-eyes{animation:story-blink 4.8s ease-in-out infinite}
[data-motion="on"] .cardiology-art .mascot-tear{animation:story-tear 3s ease-in-out infinite}
[data-motion="on"] .cardiology-art .question-bob{animation:story-question 3s ease-in-out infinite}
[data-motion="on"] .cardiology-art .mirror-glint{animation:story-mirror 3.5s ease-in-out infinite}
[data-motion="on"] .cardiology-art .paper-scan{animation:story-scan 3s ease-in-out infinite}
[data-motion="on"] .cardiology-art .sample-bob{animation:story-sample 2.9s ease-in-out infinite}
[data-motion="on"] .cardiology-art .blood-stream{animation:story-blood 3.1s linear infinite}
[data-motion="on"] .cardiology-art .calendar-ring{animation:story-calendar 3.2s ease-in-out infinite}
[data-motion="on"] .cardiology-art .salt-rock-a{animation:story-salt-rock 3.8s ease-in-out infinite;transform-origin:50% 85%}
[data-motion="on"] .cardiology-art .salt-rock-b{animation:story-salt-rock 3.8s ease-in-out -1.9s infinite;transform-origin:50% 85%}
[data-motion="on"] .cardiology-art .ecg-trace path{stroke-dasharray:100;animation:story-ecg 3.6s linear infinite}
[data-motion="on"] .cardiology-art .breath-lines{animation:story-breath 3.2s ease-in-out infinite}
[data-motion="on"] .cardiology-art .nausea-wave{animation:story-nausea 4s ease-in-out infinite}
[data-motion="on"] .cardiology-art .stress-lines{animation:story-stress 3.7s ease-in-out infinite}
[data-motion="on"] .cardiology-art .separate-bars{animation:story-separate 3.8s ease-in-out infinite}
[data-motion="on"] .cardiology-art .pump-wall{animation:story-pump 2.5s ease-in-out infinite}
[data-motion="on"] .cardiology-art .pump-particles{animation:story-pump-flow 2.5s ease-in-out infinite}
[data-motion="on"] .cardiology-art .fill-flow{animation:story-fill 2.5s ease-in-out -1.25s infinite;transform-origin:50% 100%}
[data-motion="on"] .cardiology-art .dna-sway{animation:story-dna 3.6s ease-in-out infinite}
[data-motion="on"] .cardiology-art .wine-tilt{animation:story-wine 4.5s ease-in-out infinite;transform-origin:50% 100%}
[data-motion="on"] .cardiology-art .snore-waves{animation:story-snore 3.5s ease-in-out infinite}
[data-motion="on"] .cardiology-art .breathing-ribbon{animation:story-breathing-ribbon 4.2s ease-in-out infinite}
[data-motion="on"] .cardiology-art .story-discovery{animation:story-discovery-in .55s ease-out both}
[data-motion="on"] .cardiology-art .logo-heart-bounce{animation:story-logo-around 3.2s cubic-bezier(.36,0,.2,1) infinite;transform-origin:50% 100%}
[data-motion="on"] .cardiology-art .logo-ground-shadow{animation:story-logo-shadow 3.2s ease-in-out infinite}
[data-motion="off"] .cardiology-art *,.cardiology-art[data-motion="off"] *{animation:none!important}
@keyframes story-mascot-breathe{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-5px) rotate(1deg)}}
@keyframes story-blink{0%,43%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.12)}}
@keyframes story-tear{0%,30%{transform:translateY(0);opacity:.9}85%,100%{transform:translateY(9px);opacity:0}}
@keyframes story-question{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-7px) rotate(5deg)}}
@keyframes story-mirror{0%,100%{transform:translateY(0);opacity:.6}50%{transform:translateY(15px);opacity:1}}
@keyframes story-scan{0%,100%{transform:translateY(0);opacity:.45}50%{transform:translateY(14px);opacity:1}}
@keyframes story-sample{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes story-blood{0%{transform:translateX(0);opacity:0}10%,85%{opacity:.9}100%{transform:translateX(217px);opacity:0}}
@keyframes story-calendar{0%,100%{transform:scale(1)}50%{transform:scale(1.13)}}
@keyframes story-salt-rock{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes story-ecg{0%{stroke-dashoffset:100}80%,100%{stroke-dashoffset:0}}
@keyframes story-breath{0%,100%{transform:translateX(0);opacity:.7}50%{transform:translateX(7px);opacity:1}}
@keyframes story-nausea{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes story-stress{0%,100%{transform:scale(.95);opacity:.55}50%{transform:scale(1.04);opacity:1}}
@keyframes story-separate{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes story-pump{0%,55%,100%{transform:scaleX(1)}25%{transform:scaleX(.73)}}
@keyframes story-pump-flow{0%,55%{transform:translateY(0);opacity:0}20%{opacity:1}45%{transform:translateY(-15px);opacity:0}}
@keyframes story-fill{0%,100%{transform:scaleY(.65)}50%{transform:scaleY(1)}}
@keyframes story-dna{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes story-wine{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes story-snore{0%,100%{transform:translateY(0);opacity:.3}50%{transform:translateY(-6px);opacity:1}}
@keyframes story-breathing-ribbon{0%,35%{transform:scaleY(1);opacity:1}44%,57%{transform:scaleY(.88);opacity:.62}70%,100%{transform:scaleY(1);opacity:1}}
@keyframes story-discovery-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@keyframes story-logo-around{0%,100%{transform:translate(0,0) scale(1)}18%{transform:translate(-9px,-13px) rotate(-8deg)}37%{transform:translate(-6px,3px) scale(1.07,.93)}58%{transform:translate(9px,-16px) rotate(8deg)}79%{transform:translate(6px,2px) scale(1.05,.95)}}
@keyframes story-logo-shadow{0%,100%{transform:translateX(0) scaleX(1);opacity:.12}18%{transform:translateX(-9px) scaleX(.6);opacity:.06}37%{transform:translateX(-6px) scaleX(1.1);opacity:.14}58%{transform:translateX(9px) scaleX(.55);opacity:.05}79%{transform:translateX(6px) scaleX(1.05);opacity:.14}}
@media(prefers-reduced-motion:reduce){.cardiology-art *{animation:none!important;transition:none!important}}
`;
