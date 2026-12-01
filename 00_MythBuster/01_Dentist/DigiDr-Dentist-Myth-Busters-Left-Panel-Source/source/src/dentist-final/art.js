/** Original dental stories in the supplied DigiDr V4 outline illustration format. */
const C = {ink:'#13213B',blue:'#2856F5',yellow:'#FFDA4D',white:'#FFFFFF',ice:'#EDF2FF',powder:'#D7E1FF',line:'#DCE5F5',gum:'#F7C5CC',paleGum:'#FFF0F2',charcoal:'#35415B'};
let serial = 0;
const p = (d,fill='none',stroke=C.ink,extra='') => `<path d="${d}" fill="${fill}" stroke="${stroke}" ${extra.includes('stroke-width=')?'':'stroke-width="3.5"'} stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const r = (x,y,w,h,rx=10,fill=C.white,stroke=C.ink,extra='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="3.5" ${extra}/>`;
const c = (x,y,rad,fill=C.white,stroke=C.ink,extra='') => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="3.5" ${extra}/>`;
const el = (x,y,rx,ry,fill=C.white,stroke='none',extra='') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="3.5" ${extra}/>`;
const escapeText = text => String(text).replace(/[&<>]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[ch]));
const t = (x,y,text,size=21,color=C.ink,anchor='start') => `<text x="${x}" y="${y}" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="750" fill="${color}" text-anchor="${anchor}">${escapeText(text)}</text>`;
const g = (x,y,scale,body,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`;
const m = (cls,body) => `<g class="${cls}">${body}</g>`;
const dot = (x,y,rad,fill=C.blue) => c(x,y,rad,fill,'none');
const toothD = 'M97 39C65 12 20 19 20 69C22 101 47 130 48 167C51 205 62 226 75 214C88 199 85 156 101 153C118 155 112 202 128 216C142 231 151 208 155 173C158 135 181 107 184 72C190 23 148 13 115 37C108 41 105 43 97 39Z';
const moods = {M01:'concerned',M02:'thoughtful',M03:'gentle',M04:'quizzical',M05:'hopeful',M06:'skeptical',M07:'surprised',M08:'skeptical',M09:'concerned',M10:'confident',M11:'concerned'};
const answerMoods = {M01:'understanding',M02:'understanding',M03:'gentle',M04:'attentive',M05:'thoughtful',M06:'attentive',M07:'thoughtful',M08:'attentive',M09:'gentle',M10:'attentive',M11:'attentive'};

function face(mood='understanding') {
  const concerned=['concerned','attentive'].includes(mood), surprised=mood==='surprised', skeptical=mood==='skeptical', thoughtful=mood==='thoughtful', quizzical=mood==='quizzical';
  const gaze=quizzical?-3:skeptical?3:0;
  const eyes=m('tooth-eyes',el(72,84,7,surprised?10:8,C.ink)+el(128,84,7,surprised?10:8,C.ink)+dot(73+gaze,81,1.8,C.white)+dot(129+gaze,81,1.8,C.white));
  const brows=concerned?p('M60 64L82 59M118 59L140 64','none',C.ink):skeptical?p('M60 62H83M117 66L139 59','none',C.ink):quizzical?p('M59 59Q71 49 84 59M118 64H140','none',C.ink):surprised?p('M60 59Q72 50 84 59M116 59Q128 50 140 59','none',C.ink):p('M61 62Q72 57 83 62M117 62Q128 57 139 62','none',C.ink);
  const mouth=concerned?p('M85 115Q100 106 115 115','none',C.ink):surprised?el(100,113,6,8,C.ink):skeptical?p('M87 115L113 112','none',C.ink):thoughtful?p('M88 115H112','none',C.ink):p('M84 106Q100 124 116 106','none',C.ink);
  return eyes+brows+mouth;
}
function plainTooth(x,y,scale=.65,inside='') {return g(x,y,scale,p(toothD,C.white,C.ink,'stroke-width="5"')+inside);}
function mascot(id,x=130,y=213,scale=.43,angle=0) {
  return g(x,y,scale,m('tooth-breathe',p(toothD,C.white,C.ink,'stroke-width="5"')+m('face-question',face(moods[id]))+m('face-answer',face(answerMoods[id]))+p('M39 116Q22 125 11 117M165 117Q180 126 191 116','none',C.ink,'stroke-width="5"')),angle);
}
function backdrop() {return c(180,178,135,C.ice,'none')+p('M29 319H331','none',C.line)+dot(46,63,5,C.yellow)+dot(322,291,4,C.yellow);}
function question(body) {return m('story-question',body);}
function discovery(body) {return m('story-discovery',body);}
function sparkle(x,y,scale=.8) {return g(x,y,scale,m('sparkle-pulse',p('M0-14Q0-3 14 0Q3 0 0 14Q0 3-14 0Q-3 0 0-14Z',C.white,C.blue)));}
function bubble(x,y,rad=5,phase=0) {return g(x,y,1,m('bubble-rise bubble-phase-'+phase,c(0,0,rad,'none',C.blue)));}
function qmark(x,y,scale=1) {return g(x,y,scale,m('question-bob',c(0,0,18,C.yellow,'none')+t(0,7,'?',24,C.ink,'middle')));}
function check(x,y,scale=1) {return g(x,y,scale,c(0,0,20,C.yellow,'none')+p('M-9 0L-2 7L11-8','none',C.blue));}
function caution(x,y,scale=1) {return g(x,y,scale,p('M0-22L25 20H-25Z',C.yellow)+p('M0-7V5M0 13V14','none',C.ink));}
function gum(x,y,scale=1) {return g(x,y,scale,p('M0 15Q25-6 51 12Q78 28 104 12Q129-6 155 15V42H0Z',C.paleGum,C.blue)+p('M12 32H143','none',C.gum));}
function brush(x,y,scale=.8,angle=15) {return g(x,y,scale,m('brush-sway',r(10,44,20,116,10,C.blue)+r(0,0,40,61,12,C.white)+p('M10 12V46M20 12V46M30 12V46','none',C.blue)+p('M20 113V140','none',C.white)),angle);}
function lemon(x,y,scale=1,angle=0) {return g(x,y,scale,m('lemon-rock',p('M-43 0A43 43 0 0 1 43 0Z',C.yellow)+p('M-31-3A31 31 0 0 1 31-3','none',C.white)+p('M0-4V-29M-5-4L-24-22M5-4L24-22','none',C.ink)),angle);}
function paper(x,y,w=100,h=120,label='') {const first=label?60:26,step=Math.min(18,(h-first-14)/2);return r(x,y,w,h,12,C.white)+r(x+22,y-7,w-44,17,5,C.blue)+(label?t(x+w/2,y+40,label,20,C.ink,'middle'):'')+p(`M${x+15} ${y+first}H${x+w-15}M${x+15} ${y+first+step}H${x+w-25}M${x+15} ${y+first+step*2}H${x+w-20}`,'none',C.powder);}
function calendar(x,y,scale=1) {return g(x,y,scale,r(0,0,111,125,13,C.white)+r(0,0,111,31,11,C.yellow)+p('M24-8V10M86-8V10','none',C.ink)+[24,55,86].map(xx=>dot(xx,57,4,C.powder)).join('')+p('M22 81H42M68 81H88M22 102H42','none',C.powder));}
function magnifier(x,y,scale=1,body='') {return g(x,y,scale,p('M30 32L64 68','none',C.ink,'stroke-width="11"')+p('M40 43L64 68','none',C.blue,'stroke-width="9"')+c(0,0,46,C.white)+c(0,0,37,C.ice,C.blue)+body);}
function shield(x,y,scale=1,body='') {return g(x,y,scale,p('M0-44L35-30V4Q30 26 0 43Q-30 26-35 4V-30Z',C.white,C.blue)+body);}

function cleaning() {
  const buildup=question(p('M28 77Q33 104 48 123L61 114Q44 88 47 77Z',C.yellow,C.yellow));
  const cleaned=discovery(p('M37 81Q42 99 50 110','none',C.blue,'stroke-width="4"'));
  return plainTooth(97,24,.9,buildup+cleaned)+gum(83,175,1.23)+g(32,83,.85,m('tool-sweep',p('M0 96L33 22Q42 4 61 6Q74 8 69 21','none',C.blue,'stroke-width="7"')+p('M-3 86L8 91','none',C.ink)))+question(qmark(295,100))+discovery(check(295,100)+sparkle(258,57,.75))+mascot('M01',127,215,.42)+bubble(267,241,5)+bubble(292,263,4,1)+p('M79 213Q180 229 278 213','none',C.powder,'stroke-dasharray="5 7"');
}
function rootCanal() {
  const canals=p('M52 61Q69 45 100 61Q131 45 150 61L134 152L119 130L107 165L99 122L90 164L78 130L62 151Z',C.yellow,C.blue,'stroke-width="4"')+p('M72 75Q100 63 128 75V105L112 148M100 87V133M88 148L72 105Z','none',C.blue,'stroke-width="6"');
  return plainTooth(23,33,.86,canals)+paper(225,49,104,137,'SOURCE')+question(qmark(210,183,.9))+discovery(g(278,129,1,m('evidence-check',p('M-16 0L-4 12L19-15','none',C.blue,'stroke-width="5"'))))+g(280,218,.8,m('tool-sweep',r(-10,0,20,36,5,C.blue)+p('M0 37V101','none',C.ink)+p('M-4 66L4 70M-4 77L4 81M-4 88L4 92','none',C.blue)))+mascot('M02',125,218,.41)+sparkle(56,260,.75);
}
function pregnancy() {
  const littleHeart=p('M0 9C-12-5-30 2-27 17C-24 31-7 41 0 46C7 41 24 31 27 17C30 2 12-5 0 9Z',C.gum,C.blue);
  return calendar(195,45,1.13)+g(257,134,.63,m('gentle-heart',littleHeart))+plainTooth(38,52,.68)+brush(59,202,.55,-12)+question(qmark(169,156,.9))+discovery(check(292,202,.9)+p('M126 134Q162 108 188 134','none',C.blue,'stroke-dasharray="5 7"'))+mascot('M03',133,218,.42)+sparkle(309,281,.75);
}
function hiddenDecay() {
  return plainTooth(29,41,.79,question(dot(133,53,8,C.powder))+discovery(dot(133,53,8,C.yellow)))+magnifier(261,102,1.05,p('M-15-10Q0-24 16-11L10 14Q-2 25-16 10Z',C.white,C.blue)+question(dot(8,-8,4,C.powder))+discovery(p('M6-11L13-9L16-2L8 3L3-3Z',C.yellow,C.ink)))+g(53,240,.85,c(0,0,25,C.white,C.blue)+p('M-12 5Q0-9 12 5','none',C.blue))+question(qmark(197,186,.9))+discovery(sparkle(209,186,.9))+mascot('M04',134,221,.41)+p('M140 100L198 102','none',C.powder,'stroke-dasharray="5 7"');
}
function earlyDecay() {
  const early=question(p('M112 41L111 63L133 65L143 42Z',C.powder,'none'))+discovery(p('M112 41L111 63L133 65L143 42Z',C.white,'none')+p('M117 49L125 58L141 43','none',C.blue,'stroke-width="5"'));
  const hole=p('M114 37L108 56L119 75L137 65L147 45L137 34Z',C.charcoal,C.ink);
  return t(86,42,'EARLY',20,C.blue,'middle')+t(271,42,'A HOLE',20,C.ink,'middle')+plainTooth(26,44,.59,early)+plainTooth(213,44,.59,hole)+p('M180 66V183','none',C.line,'stroke-dasharray="5 7"')+g(61,221,1,shield(0,0,.75,t(0,8,'F',28,C.blue,'middle')))+discovery(g(55,145,1,m('mineral-float',dot(0,0,4,C.blue)+dot(18,12,4,C.yellow)+dot(31,-2,4,C.blue))))+mascot('M05',132,218,.42)+g(283,239,.85,m('tool-sweep',p('M-15 52L8 4Q15-9 33-7','none',C.blue,'stroke-width="7"')))+question(qmark(180,181,.85));
}
function naturalWhitening() {
  return lemon(85,118,1.18,-17)+g(251,52,1,r(0,16,73,92,13,C.white)+r(-3,0,79,25,7,C.charcoal)+p('M11 72L25 59L41 65L54 57L65 78V101H10Z',C.charcoal,'none')+t(36,51,'C',24,C.ink,'middle'))+plainTooth(119,109,.61,question(p('M60 47Q100 30 141 47','none',C.powder,'stroke-width="5"'))+discovery(p('M57 47L70 51L82 44L95 50L108 44L123 50L141 44','none',C.blue,'stroke-width="5"')))+question(qmark(55,223,.85))+discovery(caution(55,223,.95))+mascot('M06',134,222,.4)+bubble(293,233,5)+bubble(275,258,4,1)+sparkle(192,53,.7);
}
function whiteningCrowns() {
  const naturalFill=question(p('M44 60Q66 39 100 52Q133 38 161 61L151 100Q102 125 54 99Z','#FFF2C7','none'))+discovery(p('M44 60Q66 39 100 52Q133 38 161 61L151 100Q102 125 54 99Z',C.white,'none'));
  const crown=p('M4 43C-3 16 15-5 38 7C52 17 60 17 76 7C99-5 118 16 111 43L101 84Q57 97 14 84Z','#FFF2C7',C.ink)+p('M26 29Q57 43 88 29M15 73Q57 86 101 73','none',C.blue);
  return t(89,42,'TOOTH',20,C.blue,'middle')+t(270,42,'CROWN',20,C.ink,'middle')+plainTooth(28,45,.6,naturalFill)+g(223,73,.82,crown)+p('M180 65V183','none',C.line,'stroke-dasharray="5 7"')+g(35,231,1,r(0,0,22,47,6,C.white)+r(28,0,22,47,6,'#FFF2C7')+r(56,0,22,47,6,C.powder))+question(qmark(275,215,.85))+discovery(g(278,217,1,t(0,5,'SAME',18,C.blue,'middle')+p('M-20 19H20','none',C.blue))+sparkle(64,102,.7))+mascot('M07',130,222,.41);
}
function acidicDrinks() {
  const drink=g(61,51,1,p('M4 28H92L82 150Q48 160 15 150Z',C.white)+p('M9 77Q30 63 50 77Q73 88 87 76L79 145Q48 154 18 145Z',C.powder,'none')+p('M4 28Q48 35 92 28M53 126L67 0H88','none',C.ink)+bubble(32,106,5)+bubble(58,133,4,1)+bubble(71,95,3,2));
  return drink+lemon(76,76,.64,-39)+g(259,89,1,c(0,0,44,C.yellow,'none')+t(0,-3,'0',37,C.ink,'middle')+t(0,20,'SUGAR',17,C.ink,'middle'))+question(qmark(258,165,.9))+discovery(g(263,171,1,caution(0,0,.9)+t(0,45,'ACID',20,C.blue,'middle')))+mascot('M08',131,220,.43)+bubble(294,258,5,1)+bubble(281,233,4,2);
}
function bleedingGums() {
  const flossBox=g(28,209,.88,r(0,0,75,82,18,C.blue)+c(37,38,20,C.white)+c(37,38,6,C.yellow)+p('M44 12L64-8L77-3','none',C.white));
  return plainTooth(102,23,.86)+gum(82,169,1.23)+g(265,185,.66,p('M0-15Q-18 10 0 17Q18 10 0-15Z',C.gum,C.blue))+p('M37 204C53 156 77 134 115 141C149 147 164 109 192 111C220 112 231 146 259 129C286 112 305 123 323 148','none',C.blue)+g(308,130,.8,m('floss-sway',p('M0 0L19 18M4-4L23 14','none',C.ink)))+flossBox+mascot('M09',133,224,.4)+question(qmark(294,66,.85))+discovery(magnifier(294,66,.43,p('M-12 0L-3 9L13-10','none',C.blue)));
}
function implantCare() {
  const screw=g(145,102,1,p('M14 0H44V15L40 90L29 111L18 90Z',C.powder)+p('M11 19L46 10M12 36L45 27M13 53L44 44M14 70L43 61M16 87L42 78','none',C.blue));
  const crown=g(123,38,.91,p('M4 43C-3 16 15-5 38 7C52 17 60 17 76 7C99-5 118 16 111 43L101 76Q57 90 14 76Z',C.white)+p('M27 28Q57 42 87 28','none',C.blue));
  return screw+gum(93,126,1.08)+crown+brush(278,62,.7,15)+g(55,115,.8,c(0,0,28,C.yellow,'none')+p('M-12 0L-3 9L13-10','none',C.blue))+question(qmark(283,218,.85))+discovery(g(172,152,1,m('care-ring',el(0,0,68,22,'none',C.blue,'stroke-dasharray="5 7"')))+check(283,218,.85))+mascot('M10',131,221,.42)+sparkle(61,261,.75);
}
function aspirinRemedy() {
  const tablet=g(67,88,1,m('tablet-sway',c(0,0,31,C.white)+p('M-18 18L18-18','none',C.blue)+p('M-15-18Q-3-25 7-21','none',C.powder)));
  return plainTooth(126,28,.85)+gum(109,172,1.15)+tablet+question(p('M100 109L132 133','none',C.powder,'stroke-dasharray="5 7"')+qmark(64,169,.85))+discovery(g(64,169,1,c(0,0,22,C.yellow,'none')+p('M-10-10L10 10M10-10L-10 10','none',C.ink))+caution(277,193,.86))+paper(25,236,79,69)+p('M39 261H88M39 280H76','none',C.blue)+mascot('M11',137,225,.4)+sparkle(302,64,.75);
}

const scenes={M01:cleaning,M02:rootCanal,M03:pregnancy,M04:hiddenDecay,M05:earlyDecay,M06:naturalWhitening,M07:whiteningCrowns,M08:acidicDrinks,M09:bleedingGums,M10:implantCare,M11:aspirinRemedy};
const labels={
  M01:'A cleaning instrument beside a tooth with surface buildup and an unchanged supporting gum line; the reveal shows the cleaned surface.',
  M02:'A conceptual tooth cutaway with highlighted root canals beside an evidence sheet and dental instrument.',
  M03:'A tooth and toothbrush beside a pregnancy care calendar; the reveal adds a check mark for discussing appropriate care.',
  M04:'A magnifying glass examines a small tooth mark that becomes visible on reveal, with a thoughtful tooth character.',
  M05:'Two conceptual teeth distinguish early mineral loss from an established hole; a fluoride shield belongs to the early side.',
  M06:'A gently rocking lemon slice and charcoal jar flank a tooth; the reveal adds an enamel caution clue.',
  M07:'A natural tooth and dental crown are shown separately; the reveal changes the tooth shade while the crown stays the same.',
  M08:'Bubbles rise in a drink beside a zero sugar badge; the reveal adds a separate acid caution, with a rocking lemon slice.',
  M09:'A floss container and curved strand accompany a tooth and gum line; the reveal emphasizes gentle care and attention.',
  M10:'A conceptual implant, gum line and toothbrush; the reveal highlights the tissues around the implant.',
  M11:'An aspirin-like tablet is separate from a tooth and gum line; the reveal shows a stop marker and gum caution.'
};
export const sceneIds=Object.freeze(Object.keys(scenes));
export function sceneFor(id) {
  const key=Object.hasOwn(scenes,id)?id:'M01',titleId=`dental-story-${++serial}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="dental-art dental-art-${key}" viewBox="0 0 360 360" role="img" aria-labelledby="${titleId}" focusable="false"><title id="${titleId}">${labels[key]}</title>${backdrop()}${scenes[key]()}</svg>`;
}
export function logoTooth({decorative=true,mythId='M01'}={}) {
  const key=Object.hasOwn(scenes,mythId)?mythId:'M01',titleId=`dental-logo-${++serial}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="dental-art dental-tooth-logo" viewBox="0 0 100 100" ${decorative?'aria-hidden="true"':`role="img" aria-labelledby="${titleId}"`} focusable="false">${decorative?'':`<title id="${titleId}">A small white tooth with a changing expression bouncing within its square</title>`}<ellipse class="logo-ground-shadow" cx="50" cy="86" rx="17" ry="3" fill="${C.ink}" opacity=".12"/><g class="logo-tooth-bounce">${g(22,17,.28,p(toothD,C.white,C.ink,'stroke-width="5"')+m('face-question',face(moods[key]))+m('face-answer',face(answerMoods[key])))}</g></svg>`;
}
export const sceneCSS=`
.dental-art{display:block;overflow:visible;isolation:isolate}
.dental-art .face-answer,.dental-art .story-discovery{display:none}
.card-is-fact .dental-art .face-question,[data-scene-state="answer"] .dental-art .face-question,.card-is-fact .dental-art .story-question,[data-scene-state="answer"] .dental-art .story-question{display:none}
.card-is-fact .dental-art .face-answer,[data-scene-state="answer"] .dental-art .face-answer,.card-is-fact .dental-art .story-discovery,[data-scene-state="answer"] .dental-art .story-discovery{display:inline}
.dental-art [class]{transform-box:fill-box;transform-origin:center}
[data-motion="on"] .dental-art .tooth-breathe{animation:dental-breathe 3.8s ease-in-out infinite}
[data-motion="on"] .dental-art .tooth-eyes{animation:dental-blink 5.2s ease-in-out infinite}
[data-motion="on"] .dental-art .question-bob{animation:dental-question 3.5s ease-in-out infinite}
[data-motion="on"] .dental-art .sparkle-pulse{animation:dental-sparkle 3.4s ease-in-out infinite}
[data-motion="on"] .dental-art .bubble-rise{animation:dental-bubble 3.6s linear infinite}
[data-motion="on"] .dental-art .bubble-phase-1{animation-delay:-1.2s}
[data-motion="on"] .dental-art .bubble-phase-2{animation-delay:-2.4s}
[data-motion="on"] .dental-art .lemon-rock{animation:dental-lemon 3.5s ease-in-out infinite}
[data-motion="on"] .dental-art .brush-sway{animation:dental-brush 4.2s ease-in-out infinite;transform-origin:50% 85%}
[data-motion="on"] .dental-art .tool-sweep{animation:dental-tool 4.1s ease-in-out infinite;transform-origin:50% 85%}
[data-motion="on"] .dental-art .floss-sway{animation:dental-floss 3.5s ease-in-out infinite}
[data-motion="on"] .dental-art .tablet-sway{animation:dental-tablet 4.6s ease-in-out infinite}
[data-motion="on"] .dental-art .mineral-float{animation:dental-minerals 3s ease-in-out infinite}
[data-motion="on"] .dental-art .gentle-heart{animation:dental-heart 3s ease-in-out infinite}
[data-motion="on"] .dental-art .care-ring{animation:dental-care 3.5s ease-in-out infinite}
[data-motion="on"] .dental-art .evidence-check{animation:dental-evidence .55s ease-out both}
[data-motion="on"] .dental-art .story-discovery{animation:dental-discovery-in .5s ease-out both}
[data-motion="on"] .dental-art .logo-tooth-bounce{animation:dental-logo-around 3.8s cubic-bezier(.36,0,.2,1) infinite;transform-origin:50% 100%}
[data-motion="on"] .dental-art .logo-ground-shadow{animation:dental-logo-shadow 3.8s ease-in-out infinite}
[data-motion="off"] .dental-art *,.dental-art[data-motion="off"] *{animation:none!important}
@keyframes dental-breathe{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-4px) rotate(1deg)}}
@keyframes dental-blink{0%,43%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.12)}}
@keyframes dental-question{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-5px) rotate(4deg)}}
@keyframes dental-sparkle{0%,100%{transform:scale(.85);opacity:.55}50%{transform:scale(1.08);opacity:1}}
@keyframes dental-bubble{0%{transform:translateY(9px);opacity:0}15%{opacity:.7}80%{opacity:.65}100%{transform:translateY(-26px);opacity:0}}
@keyframes dental-lemon{0%,100%{transform:translateX(-2px) rotate(-4deg)}50%{transform:translateX(2px) rotate(4deg)}}
@keyframes dental-brush{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}}
@keyframes dental-tool{0%,100%{transform:translateX(0) rotate(-2deg)}50%{transform:translateX(4px) rotate(2deg)}}
@keyframes dental-floss{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes dental-tablet{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes dental-minerals{0%,100%{transform:translateY(0);opacity:.7}50%{transform:translateY(-6px);opacity:1}}
@keyframes dental-heart{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes dental-care{0%,100%{opacity:.45}50%{opacity:1}}
@keyframes dental-evidence{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
@keyframes dental-discovery-in{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
@keyframes dental-logo-around{0%,100%{transform:translate(0,0) scale(1)}18%{transform:translate(-8px,-11px) rotate(-7deg)}37%{transform:translate(-5px,2px) scale(1.05,.95)}58%{transform:translate(8px,-13px) rotate(7deg)}79%{transform:translate(5px,2px) scale(1.05,.95)}}
@keyframes dental-logo-shadow{0%,100%{transform:translateX(0) scaleX(1);opacity:.12}18%{transform:translateX(-8px) scaleX(.65);opacity:.06}37%{transform:translateX(-5px) scaleX(1.05);opacity:.14}58%{transform:translateX(8px) scaleX(.6);opacity:.05}79%{transform:translateX(5px) scaleX(1.05);opacity:.14}}
@media(prefers-reduced-motion:reduce){.dental-art *{animation:none!important;transition:none!important}}
`;
