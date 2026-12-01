/** DigiDr Psychiatry — original gently animated educational SVG.
 * These images are visual metaphors, not diagnostic tests or treatment instructions.
 * No external resources, human stereotypes, automatic audio or flashing effects.
 */
const MIND=Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5',mint:'#d8ece7',rose:'#f1d6de'});
let mindSerial=0;
const mx=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mp=(d,fill='none',stroke=MIND.ink,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const mc=(x,y,r,fill=MIND.white,stroke=MIND.ink,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="4" ${extra}/>`;
const me=(x,y,rx,ry,fill=MIND.white,stroke=MIND.ink,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="4" ${extra}/>`;
const mr=(x,y,w,h,rx,fill=MIND.white,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${MIND.ink}" stroke-width="4" ${extra}/>`;
const mg=(x,y,s,body,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${body}</g>`;
const mm=(cls,body)=>`<g class="${cls}">${body}</g>`;
const md=(x,y,r,color=MIND.yellow)=>mc(x,y,r,color,'none');
const mstar=(x,y,s=1,color=MIND.blue)=>mg(x,y,s,mp('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',MIND.white,color));
const mcheck=(x,y,s=1)=>mg(x,y,s,mc(0,0,20,MIND.yellow,'none')+mp('M-9 0L-2 7L12-9','none',MIND.blue));
function mindBackdrop(revealed){
  return mc(180,171,129,MIND.ice,'none')+mp('M48 302H313','none',MIND.line)+md(46,108,7)+md(304,77,4.5)+md(311,268,3.5)+mstar(51,268,.65,MIND.powder)+(revealed?mstar(299,123,.7):'');
}
function brain(x,y,s=1,animated=true){
  const shape=mp('M77 9C61-3 43 4 39 20C18 17 7 33 12 51C-3 64-2 87 13 99C5 117 18 136 36 137C40 158 64 168 80 157C99 168 121 154 123 136C146 130 154 111 146 94C162 76 153 53 139 48C143 27 125 15 108 18C101 1 86 0 77 9Z',MIND.white)+
    mp('M39 20C36 35 44 47 57 48M13 51C28 44 39 50 43 63M13 99C25 93 39 99 43 112M36 137C35 121 50 112 64 119M108 18C110 34 99 44 87 44M139 48C124 48 116 58 120 70M146 94C129 91 116 101 119 115M123 136C108 131 97 140 95 151','none',MIND.blue)+
    mp('M76 21C63 36 65 56 79 63C96 71 93 91 79 98C65 105 69 124 80 133M41 75C53 68 62 77 58 88M108 81C100 85 101 97 110 101','none',MIND.powder);
  return mg(x,y,s,animated?mm('mind-breathe',shape):shape);
}
function clipboard(x,y,s=.85,answer=false){
  return mg(x,y,s,mr(0,0,87,117,12)+mr(24,-8,39,18,5,MIND.blue)+mp('M17 70H68M17 85H59M17 100H66','none',MIND.powder)+(answer?mcheck(43,39,.85):mc(43,39,18,MIND.ice,'none')+mp('M43 28V50M32 39H54','none',MIND.blue)));
}
function capsule(x,y,s=1,angle=-24){
  return mg(x,y,s,mm('mind-rock',mr(0,0,37,77,18)+mp('M1 38H36V59Q35 76 18 76Q1 76 1 59Z',MIND.blue)+mp('M10 13V26','none',MIND.powder)),angle);
}
function medicineBottle(x,y,s=1){
  return mg(x,y,s,mm('mind-sway',mr(2,25,80,132,17)+mr(0,0,84,29,9,MIND.blue)+mp('M16 8V20M32 8V20M49 8V20M66 8V20','none',MIND.white)+mr(11,65,62,58,8,MIND.ice)+mp('M31 105V83H42Q57 83 48 96H31M43 97L55 111M44 111L56 98','none',MIND.blue)+mp('M16 41V50','none',MIND.powder)));
}
function calendar(x,y,s=1,answer=false){
  return mg(x,y,s,mr(0,0,114,116,15)+mp('M0 33H114','none',MIND.blue)+mp('M30-8V13M83-8V13','none',MIND.blue)+[23,48,74].map(cx=>[54,79].map(cy=>md(cx,cy,4,MIND.powder)).join('')).join('')+(answer?mcheck(87,91,.75):mp('M20 100H91','none',MIND.powder)));
}
function chat(x,y,s=1,answer=false,fill=MIND.white){
  return mg(x,y,s,mm('mind-float',mp('M13 0H104Q118 0 118 14V65Q118 79 104 79H57L32 97V79H13Q0 79 0 65V14Q0 0 13 0Z',fill)+mp('M22 24H92M22 42H76','none',MIND.blue)+(answer?mp('M23 58L30 64L42 51','none',MIND.blue):md(24,60,3,MIND.powder)+md(37,60,3,MIND.powder)+md(50,60,3,MIND.powder))));
}
function notebook(x,y,s=1,answer=false){
  return mg(x,y,s,mr(0,0,108,132,12)+mp('M19 0V132','none',MIND.powder)+mp('M-7 23H6M-7 48H6M-7 73H6M-7 98H6','none',MIND.blue)+[37,66,95].map((cy,i)=>mr(33,cy-9,14,14,3,answer?MIND.yellow:MIND.ice)+mp(`M57 ${cy-2}H88`,'none',MIND.powder)+(answer&&i<2?mp(`M36 ${cy-2}L40 ${cy+2}L47 ${cy-6}`,'none',MIND.blue):'')).join(''));
}
function personSymbol(x,y,s=1,fill=MIND.white){
  return mg(x,y,s,mc(0,0,13,fill)+mp('M-24 53V39C-24 12 24 12 24 39V53Z',fill));
}
function chair(x,y,s=1,fill=MIND.white){
  return mg(x,y,s,mr(0,0,73,80,13,fill)+mr(-7,66,87,21,8,MIND.white)+mp('M5 88L0 120M66 88L73 120','none',MIND.ink)+mp('M17 18H55','none',MIND.powder));
}
function leaf(x,y,s=1,angle=0){
  return mg(x,y,s,mm('mind-sway',mp('M0 35C-25 16-17-7 7-19C28 0 23 24 0 35Z',MIND.yellow)+mp('M0 35L6 1','none',MIND.blue)),angle);
}

const MIND_SCENES={
  depression:{
    title:'Depression deserves care and support',
    description:'An outlined brain sits under a gently floating cloud beside a care notebook. The answer adds a support plan, without suggesting that willpower or a quick action cures depression.',
    draw:answer=>brain(105,117,.95)+mg(51,64,.86,mm('mind-float',mp('M15 58C-10 55-4 22 18 21C20-5 58-10 70 12C94-1 122 17 114 40C138 47 127 69 109 69H19Z',MIND.white)+mp('M26 48H91','none',MIND.powder)))+notebook(259,185,.58,answer)+(answer?mcheck(73,241,.72):mstar(73,241,.8))
  },
  antidepressants:{
    title:'Understand medicines and their withdrawal effects',
    description:'A medicine bottle, gently tilting capsule and review sheet illustrate a conversation about treatment. The answer highlights reviewing medicines; it does not imply instant relief or that every psychiatric medicine has the same risks.',
    draw:answer=>medicineBottle(67,96,1.08)+clipboard(209,92,.98,answer)+capsule(229,227,.69,49)+mstar(163,63,.8)+(answer?mp('M167 186Q183 174 199 182','none',MIND.blue):mp('M167 186Q183 174 199 182','none',MIND.powder))
  },
  stopping:{
    title:'Medication changes need an individual plan',
    description:'A calendar connects through a series of spaced milestones to a clinical review sheet. A small medicine capsule sits beside the route. The milestones represent planning, not a dose schedule.',
    draw:answer=>calendar(53,102,1.06,answer)+mp('M168 211C203 211 186 252 221 252H276','none',answer?MIND.blue:MIND.powder)+[ [183,219],[202,245],[239,252] ].map(([x,y])=>mc(x,y,5,answer?MIND.yellow:MIND.white,MIND.blue)).join('')+clipboard(231,94,.79,answer)+capsule(98,242,.55,71)+mstar(202,83,.8)
  },
  therapy:{
    title:'Therapy includes skills, structure and practice',
    description:'Two conversation bubbles sit beside a notebook of practical steps. Gentle movement suggests conversation. The answer marks steps in the notebook without promising immediate recovery.',
    draw:answer=>chat(48,80,.96,false)+chat(118,172,.9,answer,MIND.powder)+notebook(239,103,.71,answer)+(answer?mcheck(75,250,.68):mstar(75,250,.7))
  },
  ocd:{
    title:'OCD involves intrusive thoughts and compulsions',
    description:'A brain is surrounded by a looping thought path with small moving markers. A review sheet appears alongside it. The answer adds a treatment-plan marker, not a picture of cleanliness or an instant end to symptoms.',
    draw:answer=>mp('M94 233C28 180 48 76 143 55C225 36 296 91 291 164C287 219 249 264 193 275','none',MIND.powder,'stroke-dasharray="7 9" class="mind-signal"')+brain(101,101,1.0)+mm('mind-bubble',mc(66,139,9,MIND.white,MIND.blue)+mc(281,104,7,MIND.yellow,'none'))+clipboard(263,211,.53,answer)+(answer?mcheck(87,253,.6):mstar(87,253,.7))
  },
  bipolar:{
    title:'Bipolar episodes are more than everyday mood changes',
    description:'A notebook displays broad, separated phases along a timeline, with a clock and review marker beside it. The line does not rapidly alternate or diagnose an individual pattern.',
    draw:answer=>mg(49,98,1,mr(0,0,253,156,16)+mp('M23 125H229M25 26V126','none',MIND.powder)+mp('M27 81H57Q67 81 72 58Q77 36 91 36H117Q132 36 137 81H155Q165 81 170 107H201Q214 107 221 81H230','none',MIND.blue)+mp('M75 136H120M171 136H208','none',MIND.powder)+[74,136,169,212].map(x=>mp(`M${x} 119V130`,'none',MIND.powder)).join(''))+mg(271,81,.75,mm('mind-rock',mc(0,0,31,MIND.white)+mp('M0-18V1L14 9','none',MIND.blue)+md(0,1,3)))+(answer?mcheck(84,264,.7):mstar(84,264,.8))
  },
  schizophrenia:{
    title:'Schizophrenia is not a split identity',
    description:'One outlined brain connects to separate thought and conversation bubbles. The image does not split a face or depict multiple identities. The answer adds a care-review symbol.',
    draw:answer=>brain(103,111,.94)+mp('M107 140L82 116M244 144L264 117M243 220L277 240','none',MIND.powder)+mg(71,87,1,mm('mind-float',mc(0,0,31,MIND.white)+mp('M-14 2Q-3-18 9-1Q17 10 5 13Q-7 16-11 7','none',MIND.blue)))+chat(245,63,.54,false)+mg(280,249,1,answer?mcheck(0,0,.9):mc(0,0,23,MIND.white,MIND.blue)+md(-6,0,3,MIND.blue)+md(6,0,3,MIND.blue))+mstar(64,229,.75)
  },
  violence:{
    title:'A diagnosis does not define a person',
    description:'Three equally sized community symbols sit in connected circles. The answer adds a shared support marker. There are no threatening figures, weapons or visual stereotypes.',
    draw:answer=>mp('M99 195L180 111L263 195M100 211H261','none',MIND.powder)+[ [180,100],[90,205],[270,205] ].map(([x,y],i)=>mg(x,y,1,mc(0,0,41,i===1?MIND.ice:MIND.white,MIND.blue)+personSymbol(0,-19,.7,i===2?MIND.yellow:MIND.white))).join('')+(answer?mcheck(180,225,.92):mc(180,225,22,MIND.white,MIND.blue)+mp('M170 225H190','none',MIND.blue))+mm('mind-bubble',mc(89,87,5,'none',MIND.blue)+mc(279,104,4,'none',MIND.blue))
  },
  adhd:{
    title:'ADHD can continue into adult life',
    description:'A central focus window connects to several task cards, a calendar and a clock. The answer organises one route to a review plan; the diagram is not a diagnostic checklist.',
    draw:answer=>mp('M182 155L83 104M182 155L279 91M182 155L85 246M182 155L279 246','none',MIND.powder)+mg(127,109,1,mr(0,0,110,98,18)+mp('M20 34V20H36M74 20H90V35M90 64V79H75M35 79H20V65','none',MIND.blue)+mc(55,49,11,MIND.yellow,'none'))+notebook(45,64,.5,answer)+calendar(252,53,.51,false)+mg(78,255,.65,mm('mind-rock',mc(0,0,31,MIND.white)+mp('M0-17V1L13 9','none',MIND.blue)))+clipboard(255,220,.55,answer)+(answer?mp('M183 206Q203 245 247 248','none',MIND.blue):'')
  },
  children:{
    title:'Children can need mental health care too',
    description:'A small chair and larger chair face a shared conversation space beside a young plant. The answer adds a support-plan card. The image emphasises listening without depicting a child as broken or at fault.',
    draw:answer=>chair(66,145,.86,MIND.powder)+chair(210,105,1.15,MIND.white)+chat(122,53,.64,answer)+mg(175,256,.8,mr(-19,0,38,34,7,MIND.white)+mp('M0 0V-44','none',MIND.blue)+leaf(0,-33,.63,-31)+leaf(2,-57,.62,34))+(answer?mcheck(55,259,.58):mstar(55,259,.65))
  },
  ect:{
    title:'Modern ECT uses anaesthesia and medical monitoring',
    description:'An unoccupied treatment bed sits beside a monitoring screen and an anaesthesia mask. The answer highlights clinical monitoring. No electrical shock, restraint or painful procedure is depicted.',
    draw:answer=>mg(48,172,1,mp('M0 30V111M229 57V111','none',MIND.ink)+mr(0,50,229,24,8,MIND.white)+mp('M18 49L51 11H94L127 50Z',MIND.powder)+mr(55,5,43,19,8,MIND.white)+mp('M20 75V110M210 75V110','none',MIND.ink))+mg(238,62,.83,mr(0,0,89,75,12,MIND.white)+mr(10,11,69,47,5,MIND.ice)+mp('M19 35H28L36 24L45 46L55 30H70','none',MIND.blue)+mp('M45 75V102M21 103H69','none',MIND.ink))+
      mg(87,101,.85,mm('mind-float',mp('M0-27C21-27 30-4 26 17C15 36-15 36-26 17C-30-4-21-27 0-27Z',MIND.white,MIND.blue)+me(0,0,13,19,MIND.ice,MIND.blue)+mp('M0 31V48Q0 60 18 60H43','none',MIND.powder)))+(answer?mcheck(198,111,.73):mstar(198,111,.85))
  }
};
export function sceneFor(id,revealed=false){
  const scene=MIND_SCENES[id]||MIND_SCENES.depression;
  const uid=`mind-scene-${++mindSerial}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="psychiatry-art" viewBox="0 0 360 340" role="img" aria-labelledby="${uid}-title ${uid}-desc" focusable="false" data-scene="${mx(id)}" data-state="${revealed?'answer':'myth'}"><title id="${uid}-title">${mx(scene.title)}</title><desc id="${uid}-desc">${mx(scene.description)}</desc>${mindBackdrop(revealed)}${scene.draw(!!revealed)}</svg>`;
}
export function logoBrain({decorative=true}={}){
  const uid=`mind-logo-${++mindSerial}`;
  const attrs=decorative?'aria-hidden="true"':`role="img" aria-labelledby="${uid}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="psychiatry-art psychiatry-logo" viewBox="0 0 100 108" ${attrs} focusable="false">${decorative?'':`<title id="${uid}">A brain, ready for discovery</title>`}<ellipse class="mind-logo-shadow" cx="50" cy="97" rx="28" ry="4" fill="${MIND.ink}" opacity=".13"/><g class="mind-logo-float">${brain(17,13,.44,false)}${mstar(83,20,.33)}${mm('mind-bubble',mc(14,28,3,'none',MIND.blue))}</g></svg>`;
}
export const sceneCSS=`
.psychiatry-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}
.psychiatry-art .mind-float,.psychiatry-art .mind-rock,.psychiatry-art .mind-sway,.psychiatry-art .mind-breathe,.psychiatry-art .mind-bubble,.psychiatry-art .mind-signal,.psychiatry-art .mind-logo-float,.psychiatry-art .mind-logo-shadow{transform-box:fill-box;transform-origin:center}
[data-motion="on"] .psychiatry-art .mind-float{animation:mind-soft-float 6.7s ease-in-out -1.1s infinite}
[data-motion="on"] .psychiatry-art .mind-rock{animation:mind-soft-rock 7.3s ease-in-out -1.6s infinite}
[data-motion="on"] .psychiatry-art .mind-sway{animation:mind-soft-rock 7.7s ease-in-out -.7s infinite;transform-origin:50% 90%}
[data-motion="on"] .psychiatry-art .mind-breathe{animation:mind-soft-breathe 8.3s ease-in-out -1.3s infinite}
[data-motion="on"] .psychiatry-art .mind-bubble{animation:mind-bubble-rise 7.4s ease-in-out -1.8s infinite}
[data-motion="on"] .psychiatry-art .mind-signal{animation:mind-signal-drift 12s linear infinite}
[data-motion="on"] .psychiatry-art .mind-logo-float{animation:mind-logo-bob 5.5s ease-in-out infinite}
[data-motion="on"] .psychiatry-art .mind-logo-shadow{animation:mind-logo-shadow 5.5s ease-in-out infinite}
[data-motion="off"] .psychiatry-art *,.psychiatry-art[data-motion="off"] *{animation:none!important;transition:none!important}
@keyframes mind-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes mind-soft-rock{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}
@keyframes mind-soft-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}
@keyframes mind-bubble-rise{0%,100%{transform:translateY(1px);opacity:.8}50%{transform:translateY(-6px);opacity:1}}
@keyframes mind-signal-drift{from{stroke-dashoffset:0}to{stroke-dashoffset:-32}}
@keyframes mind-logo-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes mind-logo-shadow{0%,100%{transform:scaleX(1);opacity:.13}50%{transform:scaleX(.84);opacity:.09}}
@media(prefers-reduced-motion:reduce){.psychiatry-art *{animation:none!important;transition:none!important}}
`;
