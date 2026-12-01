/** DigiDr Neurology — original, gently animated educational SVG.
 * These are illustrative concepts, not diagnostic images or treatment demonstrations.
 * No external resources, flashing, flicker, rapid patterns, seizure simulation or audio.
 */
const NERVE=Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5',mint:'#d8ece7',soft:'#e8edf6'});
let nerveSerial=0;
const nx=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const np=(d,fill='none',stroke=NERVE.ink,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const nc=(x,y,r,fill=NERVE.white,stroke=NERVE.ink,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const ne=(x,y,rx,ry,fill=NERVE.white,stroke=NERVE.ink,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const nr=(x,y,w,h,rx,fill=NERVE.white,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+NERVE.ink+'" stroke-width="4" '+extra+'/>';
const ng=(x,y,s,body,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+body+'</g>';
const nm=(cls,body)=>'<g class="'+cls+'">'+body+'</g>';
const nd=(x,y,r,color=NERVE.yellow)=>nc(x,y,r,color,'none');
const nstar=(x,y,s=1,color=NERVE.blue)=>ng(x,y,s,np('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',NERVE.white,color));
const ncheck=(x,y,s=1)=>ng(x,y,s,nc(0,0,20,NERVE.yellow,'none')+np('M-9 0L-2 7L12-9','none',NERVE.blue));
function nerveBackdrop(answer){
  return nc(180,171,129,NERVE.ice,'none')+np('M48 302H313','none',NERVE.line)+nd(46,108,7)+nd(304,77,4.5)+nd(311,268,3.5)+nstar(51,268,.65,NERVE.powder)+(answer?nstar(299,123,.7):'');
}
function brain(x,y,s=1,animated=true){
  const shape=np('M77 9C61-3 43 4 39 20C18 17 7 33 12 51C-3 64-2 87 13 99C5 117 18 136 36 137C40 158 64 168 80 157C99 168 121 154 123 136C146 130 154 111 146 94C162 76 153 53 139 48C143 27 125 15 108 18C101 1 86 0 77 9Z',NERVE.white)+
    np('M39 20C36 35 44 47 57 48M13 51C28 44 39 50 43 63M13 99C25 93 39 99 43 112M36 137C35 121 50 112 64 119M108 18C110 34 99 44 87 44M139 48C124 48 116 58 120 70M146 94C129 91 116 101 119 115M123 136C108 131 97 140 95 151','none',NERVE.blue)+
    np('M76 21C63 36 65 56 79 63C96 71 93 91 79 98C65 105 69 124 80 133M41 75C53 68 62 77 58 88M108 81C100 85 101 97 110 101','none',NERVE.powder);
  return ng(x,y,s,animated?nm('nerve-float',shape):shape);
}
function clipboard(x,y,s=.8,answer=false){
  return ng(x,y,s,nr(0,0,87,117,12)+nr(24,-8,39,18,5,NERVE.blue)+np('M17 70H68M17 85H59M17 100H66','none',NERVE.powder)+(answer?ncheck(43,39,.85):nc(43,39,18,NERVE.ice,'none')+np('M43 28V50M32 39H54','none',NERVE.blue)));
}
function calendar(x,y,s=1,answer=false){
  return ng(x,y,s,nr(0,0,114,116,15)+np('M0 33H114','none',NERVE.blue)+np('M30-8V13M83-8V13','none',NERVE.blue)+[23,48,74].map(cx=>[54,79].map(cy=>nd(cx,cy,4,NERVE.powder)).join('')).join('')+(answer?ncheck(87,91,.75):np('M20 100H91','none',NERVE.powder)));
}
function capsule(x,y,s=1,angle=-24){
  return ng(x,y,s,nm('nerve-sway',nr(0,0,37,77,18)+np('M1 38H36V59Q35 76 18 76Q1 76 1 59Z',NERVE.blue)+np('M10 13V26','none',NERVE.powder)),angle);
}
function clock(x,y,s=1){
  return ng(x,y,s,nc(0,0,31,NERVE.white)+np('M0-17V1L13 9','none',NERVE.blue)+nd(0,1,3));
}
function notebook(x,y,s=1,answer=false){
  return ng(x,y,s,nr(0,0,108,132,12)+np('M19 0V132','none',NERVE.powder)+np('M-7 23H6M-7 48H6M-7 73H6M-7 98H6','none',NERVE.blue)+[37,66,95].map((cy,i)=>nr(33,cy-9,14,14,3,answer?NERVE.yellow:NERVE.ice)+np('M57 '+(cy-2)+'H88','none',NERVE.powder)+(answer&&i<2?np('M36 '+(cy-2)+'L40 '+(cy+2)+'L47 '+(cy-6),'none',NERVE.blue):'')).join(''));
}
function magnifier(x,y,s=1){
  return ng(x,y,s,nm('nerve-float',nc(0,0,32,NERVE.white,NERVE.blue)+np('M23 24L51 53','none',NERVE.ink)+np('M29 31L47 50','none',NERVE.blue)+np('M-17-12Q-8-22 6-19','none',NERVE.powder)));
}
function bubbles(x,y,s=1){
  return ng(x,y,s,nm('nerve-drift',nc(0,0,4,'none',NERVE.blue)+nc(15,-21,3,'none',NERVE.powder)));
}
function thought(x,y,s=1,kind='dots'){
  return ng(x,y,s,nm('nerve-float',nc(0,0,30,NERVE.white,NERVE.blue)+nc(-20,31,5,NERVE.white,NERVE.blue)+(kind==='focus'?np('M-13-3V-13H-3M3-13H13V-3M13 3V13H3M-3 13H-13V3','none',NERVE.blue):kind==='pause'?np('M-6-12V12M6-12V12','none',NERVE.blue):nd(-12,0,3,NERVE.blue)+nd(0,0,3,NERVE.blue)+nd(12,0,3,NERVE.blue))));
}
function moon(x,y,s=1){
  return ng(x,y,s,nm('nerve-float',np('M22-31C-12-29-29-4-20 20C-9 46 25 49 42 25C8 35-9 0 22-31Z',NERVE.yellow)));
}
function hand(x,y,s=1){
  return ng(x,y,s,np('M28 161V132C13 117 7 100 2 87C-4 72 7 65 17 77L29 91V30C29 14 45 14 45 30V71V13C45-3 62-3 62 13V70V21C62 5 79 5 79 21V75V39C79 24 95 24 95 39V105C95 120 87 132 81 140V161Z',NERVE.white)+np('M47 145V104M47 112L32 96M47 104L61 85M47 123L73 109','none',NERVE.blue)+np('M36 152H72','none',NERVE.powder));
}
function foot(x,y,s=1){
  return ng(x,y,s,np('M46 4C67-6 88 12 87 38C88 66 71 79 64 102C58 124 64 148 47 160C27 172 7 158 7 138C5 119 18 96 22 75C26 56 22 37 27 21C30 12 36 7 46 4Z',NERVE.white)+ne(53,27,13,18,NERVE.ice,NERVE.blue)+np('M42 63Q55 77 44 98Q31 119 35 143','none',NERVE.blue)+np('M20 136Q18 149 30 153','none',NERVE.powder));
}
function shoe(x,y,s=1){
  return ng(x,y,s,np('M5 8L39 0L60 34Q69 45 97 47Q113 48 119 64V77H0V40Q5 22 5 8Z',NERVE.white)+np('M0 64H119M39 16L58 11M47 28L68 22M57 39L78 33','none',NERVE.blue)+np('M14 41Q23 47 31 40','none',NERVE.powder));
}

const NERVE_SCENES={
  stroke_age:{
    title:'Stroke can affect people at different ages',
    description:'A brain sits beside a calendar and three neutral age markers without numerical age limits. The answer adds a clinical awareness marker. No age is shown as immune to stroke.',
    draw:answer=>brain(67,90,1.06)+calendar(232,78,.73,answer)+np('M101 270H234','none',NERVE.powder)+[105,167,229].map((x,i)=>nc(x,270,13+i*2,NERVE.white,NERVE.blue)+nd(x,270,4,NERVE.yellow)).join('')+clipboard(263,215,.5,answer)
  },
  tia:{
    title:'Stroke symptoms still need emergency assessment if they disappear',
    description:'A brain is shown beside a static clock and a clinical review sheet. The clock is not a countdown and the scene never suggests waiting for symptoms to pass.',
    draw:answer=>brain(66,89,1.06)+clock(280,104,1.0)+clipboard(251,190,.72,answer)+np('M219 174Q244 163 263 157','none',NERVE.powder)+(answer?ncheck(91,270,.62):nstar(91,270,.75))
  },
  seizure_first_aid:{
    title:'Keep objects out of the mouth during a seizure',
    description:'A clearly crossed-out spoon sits above a soft cushion beside a static clock and first-aid review sheet. No object enters a mouth, no person is restrained and no seizure is simulated.',
    draw:answer=>ng(73,170,1,np('M12 0Q45 10 77 4Q108-1 139 6Q161 9 178 0Q193 42 178 84Q148 74 116 81Q79 88 47 80Q28 75 12 84Q-3 45 12 0Z',NERVE.white)+np('M28 19Q54 25 83 20M28 65Q53 60 82 66','none',NERVE.powder))+
      ng(105,99,1,nc(0,0,39,NERVE.white,NERVE.blue)+ne(0,-15,10,15,NERVE.white,NERVE.ink)+np('M0 0V27','none',NERVE.ink)+np('M-27-27L27 27','none',NERVE.blue))+clock(270,92,.8)+clipboard(269,210,.55,answer)+(answer?ncheck(71,267,.6):nstar(71,267,.7))
  },
  seizure_types:{
    title:'Seizures can look different from one another',
    description:'A brain connects to quiet thought bubbles showing attention, a pause and conversation. These symbols represent different experiences, not a diagnostic test or a simulation of seizure activity.',
    draw:answer=>brain(105,114,.94)+np('M110 144L83 116M243 143L267 116M243 228L276 247','none',NERVE.powder)+thought(73,88,.9,'pause')+thought(278,84,.8,'focus')+thought(282,253,.75,'dots')+clipboard(48,217,.54,answer)
  },
  epilepsy_medicines:{
    title:'Seizure control and medication changes need a shared plan',
    description:'A capsule sits beside a calendar and medication review sheet. The answer marks a discussion with the clinician, without showing a dose schedule or suggesting that treatment should stop automatically.',
    draw:answer=>calendar(54,99,1.06,answer)+clipboard(232,89,.84,answer)+capsule(100,238,.58,67)+np('M179 220Q209 238 238 232','none',NERVE.powder)+bubbles(199,87,.8)
  },
  migraine:{
    title:'Migraine can involve more than head pain',
    description:'A brain sits beside static light and sound symbols and a symptom diary. No light flashes, moving aura pattern or simulated migraine is used. The answer highlights recording experiences for assessment.',
    draw:answer=>brain(104,110,.96)+ng(73,88,.8,nc(0,0,19,NERVE.yellow,NERVE.blue)+np('M0-31V-26M0 26V31M-31 0H-26M26 0H31M-22-22L-18-18M18 18L22 22M-22 22L-18 18M18-18L22-22','none',NERVE.powder))+
      ng(275,91,.85,np('M-25-10H-12L4-25V25L-12 10H-25Z',NERVE.white)+np('M16-13Q28 0 16 13M25-23Q45 0 25 23','none',NERVE.blue))+notebook(256,205,.55,answer)+(answer?ncheck(69,251,.61):nstar(69,251,.72))
  },
  scans:{
    title:'Migraine is assessed through symptoms and clinical history',
    description:'A simplified scanner ring sits beside a brain symbol and clinical report. The image includes no scan findings, diagnosis or all-clear result. The answer adds a review marker to the report.',
    draw:answer=>ng(48,63,1,nr(0,0,211,211,49,NERVE.white)+nc(105,93,67,NERVE.powder,NERVE.ink)+nc(105,93,43,NERVE.ice,NERVE.blue)+np('M25 181H185','none',NERVE.powder)+nr(61,146,89,22,8,NERVE.white)+np('M79 168V222M133 168V222','none',NERVE.ink)+nr(42,216,131,12,5,NERVE.powder))+
      brain(260,78,.35,false)+clipboard(267,197,.59,answer)
  },
  dementia:{
    title:'Ageing and dementia are not the same thing',
    description:'A brain sits beside a memory notebook and calendar. The answer marks assessment and support, without depicting ordinary ageing as inevitable dementia or promising that a memory exercise cures it.',
    draw:answer=>brain(54,91,1.01)+notebook(211,116,.9,answer)+calendar(247,64,.52,false)+ng(89,267,.7,nr(-23,-14,46,30,6,NERVE.white)+np('M-14 0H14','none',NERVE.blue))
  },
  parkinsons:{
    title:'Parkinson’s disease can affect more than a hand tremor',
    description:'A brain is accompanied by a shoe, a button, a moon and a review sheet, representing movement, everyday tasks and sleep. The illustration does not imitate a tremor or diagnose Parkinson’s disease.',
    draw:answer=>brain(57,83,1.02)+shoe(196,213,.88)+moon(273,89,.61)+ng(273,162,1,nc(0,0,23,NERVE.white,NERVE.blue)+[-7,7].map(x=>[-7,7].map(y=>nc(x,y,2.5,NERVE.blue,'none')).join('')).join(''))+clipboard(56,234,.49,answer)
  },
  ms:{
    title:'Multiple sclerosis follows different courses for different people',
    description:'A stylised nerve pathway with myelin-inspired sleeves connects to several possible care paths and a review sheet. It is not a scan or a prediction of disability, and the answer does not show an instant nerve repair.',
    draw:answer=>ng(58,118,1,np('M0 12L22 27M4 66L23 52M22-7L33 20M41 84L39 59','none',NERVE.blue)+nc(39,39,25,NERVE.white,NERVE.ink)+nc(39,39,8,NERVE.yellow,'none')+np('M64 39H242M239 39L264 22M239 39L264 56','none',NERVE.blue)+[80,128,176].map(x=>nr(x,24,32,30,12,NERVE.white)).join(''))+
      np('M123 204Q153 220 171 238M123 204Q176 201 218 211M123 204Q130 245 102 265','none',NERVE.powder)+[ [171,238],[218,211],[102,265] ].map(([x,y])=>nc(x,y,8,NERVE.white,NERVE.blue)).join('')+clipboard(257,213,.54,answer)+bubbles(194,87,.8)
  },
  neuropathy:{
    title:'Tingling has more than one possible cause',
    description:'A hand and foot with simplified nerve paths sit beside a clinical review sheet. The answer highlights assessment without diagnosing a vitamin deficiency or recommending a supplement.',
    draw:answer=>hand(51,87,.99)+foot(175,111,.95)+np('M132 272Q166 291 198 277','none',NERVE.powder)+clipboard(266,208,.55,answer)+magnifier(280,106,.68)
  }
};
export function sceneFor(id,revealed=false){
  const scene=NERVE_SCENES[id]||NERVE_SCENES.stroke_age;
  const uid='nerve-scene-'+(++nerveSerial);
  return '<svg xmlns="http://www.w3.org/2000/svg" class="neurology-art" viewBox="0 0 360 340" role="img" aria-labelledby="'+uid+'-title '+uid+'-desc" focusable="false" data-scene="'+nx(id)+'" data-state="'+(revealed?'answer':'myth')+'"><title id="'+uid+'-title">'+nx(scene.title)+'</title><desc id="'+uid+'-desc">'+nx(scene.description)+'</desc>'+nerveBackdrop(revealed)+scene.draw(!!revealed)+'</svg>';
}
export function logoBrain({decorative=true}={}){
  const uid='nerve-logo-'+(++nerveSerial);
  const attrs=decorative?'aria-hidden="true"':'role="img" aria-labelledby="'+uid+'"';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="neurology-art neurology-logo" viewBox="0 0 100 108" '+attrs+' focusable="false">'+(decorative?'':'<title id="'+uid+'">A brain, ready for discovery</title>')+'<ellipse class="nerve-logo-shadow" cx="50" cy="97" rx="28" ry="4" fill="'+NERVE.ink+'" opacity=".13"/><g class="nerve-logo-float">'+brain(17,13,.44,false)+nstar(83,20,.33)+nc(14,28,3,'none',NERVE.blue)+'</g></svg>';
}
export const sceneCSS=[
'.neurology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}',
'.neurology-art .nerve-float,.neurology-art .nerve-sway,.neurology-art .nerve-drift,.neurology-art .nerve-logo-float,.neurology-art .nerve-logo-shadow{transform-box:fill-box;transform-origin:center}',
'[data-motion="on"] .neurology-art .nerve-float{animation:nerve-soft-float 9.4s ease-in-out -1.1s infinite}',
'[data-motion="on"] .neurology-art .nerve-sway{animation:nerve-soft-sway 10.2s ease-in-out -1.6s infinite;transform-origin:50% 90%}',
'[data-motion="on"] .neurology-art .nerve-drift{animation:nerve-soft-drift 11.5s ease-in-out -2.2s infinite}',
'[data-motion="on"] .neurology-art .nerve-logo-float{animation:nerve-logo-float 8.8s ease-in-out infinite}',
'[data-motion="on"] .neurology-art .nerve-logo-shadow{animation:nerve-logo-shadow 8.8s ease-in-out infinite}',
'[data-motion="off"] .neurology-art *,.neurology-art[data-motion="off"] *{animation:none!important;transition:none!important}',
'@keyframes nerve-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes nerve-soft-sway{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}',
'@keyframes nerve-soft-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}',
'@keyframes nerve-logo-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes nerve-logo-shadow{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.9)}}',
'@media(prefers-reduced-motion:reduce){.neurology-art *{animation:none!important;transition:none!important}}'
].join('\n');
