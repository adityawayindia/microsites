/** DigiDr Oncology — original, gently animated educational SVG.
 * Conceptual scenes, not diagnostic images, outcome predictions or procedure demonstrations.
 * Self-contained assets. No flashing, audio, cure effects or symptom simulation.
 */
const ONC=Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5',rose:'#e8757a',softRose:'#ffedf0',mint:'#d8ece7'});
let oncSerial=0;
const ox=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const op=(d,fill='none',stroke=ONC.ink,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const oc=(x,y,r,fill=ONC.white,stroke=ONC.ink,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const oe=(x,y,rx,ry,fill=ONC.white,stroke=ONC.ink,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const or=(x,y,w,h,r,fill=ONC.white,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+ONC.ink+'" stroke-width="4" '+extra+'/>';
const og=(x,y,s,body,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+body+'</g>';
const om=(cls,body)=>'<g class="'+cls+'">'+body+'</g>';
const od=(x,y,r,color=ONC.yellow)=>oc(x,y,r,color,'none');
const os=(x,y,s=1,color=ONC.blue)=>og(x,y,s,op('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',ONC.white,color));
const ok=(x,y,s=1)=>og(x,y,s,oc(0,0,20,ONC.yellow,'none')+op('M-9 0L-2 7L12-9','none',ONC.blue));
function backdrop(answer){
  return oc(180,171,129,ONC.ice,'none')+op('M48 302H313','none',ONC.line)+od(45,105,7)+od(306,81,4.5)+od(310,267,3.5)+os(51,268,.65,ONC.powder)+(answer?os(298,123,.7):'');
}
function clipboard(x,y,s=.8,answer=false){
  return og(x,y,s,or(0,0,87,117,12)+or(24,-8,39,18,5,ONC.blue)+op('M17 70H68M17 85H59M17 100H66','none',ONC.powder)+(answer?ok(43,39,.85):oc(43,39,18,ONC.ice,'none')+op('M43 28V50M32 39H54','none',ONC.blue)));
}
function calendar(x,y,s=1,answer=false){
  return og(x,y,s,or(0,0,114,116,15)+op('M0 33H114','none',ONC.blue)+op('M30-8V13M83-8V13','none',ONC.blue)+[23,48,74].map(cx=>[54,79].map(cy=>od(cx,cy,4,ONC.powder)).join('')).join('')+(answer?ok(87,91,.75):op('M20 100H91','none',ONC.powder)));
}
function magnifier(x,y,s=1){
  return og(x,y,s,om('onc-float',oc(0,0,32,ONC.white,ONC.blue)+op('M23 24L51 53','none',ONC.ink)+op('M29 31L47 50','none',ONC.blue)+op('M-17-12Q-8-22 6-19','none',ONC.powder)));
}
function notebook(x,y,s=1,answer=false){
  return og(x,y,s,or(0,0,108,132,12)+op('M19 0V132','none',ONC.powder)+op('M-7 23H6M-7 48H6M-7 73H6M-7 98H6','none',ONC.blue)+[37,66,95].map((cy,i)=>or(33,cy-9,14,14,3,answer?ONC.yellow:ONC.ice)+op('M57 '+(cy-2)+'H88','none',ONC.powder)+(answer&&i<2?op('M36 '+(cy-2)+'L40 '+(cy+2)+'L47 '+(cy-6),'none',ONC.blue):'')).join(''));
}
function person(x,y,s=1){
  return og(x,y,s,oc(0,0,44,ONC.white,ONC.blue)+oc(0,-9,12,ONC.white,ONC.ink)+op('M-24 25C-23 0 23 0 24 25','none',ONC.ink)+op('M-12 30H12','none',ONC.powder));
}
function heart(x,y,s=1){
  return og(x,y,s,om('onc-float',op('M0 9C-16-13-44-8-44 15C-44 35-18 48 0 64C18 48 44 35 44 15C44-8 16-13 0 9Z',ONC.softRose,ONC.ink)+op('M-30 14Q-29 5-19 5','none',ONC.rose)));
}
function care(x,y,s=1){
  return og(x,y,s,or(-26,-28,52,56,14,ONC.yellow)+op('M0-15V15M-15 0H15','none',ONC.blue));
}
function cell(x,y,s=1,animated=true){
  const body=op('M-41-11C-43-32-16-45 7-39C31-44 47-22 40-2C49 19 25 41 3 38C-19 48-45 23-41-11Z',ONC.white,ONC.blue)+oc(0,-1,15,ONC.yellow,ONC.ink)+op('M-28-15Q-17-28-4-25M19 22Q29 15 27 7','none',ONC.powder)+od(-24,9,3,ONC.powder)+od(20,-16,3,ONC.powder);
  return og(x,y,s,animated?om('onc-float',body):body);
}
function specimen(x,y,s=1){
  return og(x,y,s,op('M4 15L10 101Q43 111 76 101L82 15Z',ONC.white)+or(0,0,86,20,5,ONC.blue)+op('M11 64Q43 56 75 64L73 97Q43 105 13 97Z',ONC.powder,'none')+or(21,31,45,27,5,ONC.white)+op('M31 44H55','none',ONC.line)+oc(34,82,8,ONC.yellow,ONC.ink)+oc(49,86,6,ONC.white,ONC.ink));
}
function microscope(x,y,s=1){
  return og(x,y,s,op('M69 44Q132 50 132 110Q129 150 83 155','none',ONC.ink)+op('M80 51Q117 58 117 105','none',ONC.powder)+og(55,21,1,or(-15,-8,31,67,7,ONC.white)+or(-21,-15,43,16,4,ONC.blue)+op('M-12 60H12','none',ONC.ink),31)+op('M32 112H90M54 112V143','none',ONC.ink)+or(40,104,53,9,3,ONC.powder)+oc(116,106,11,ONC.yellow,ONC.ink)+op('M54 145Q44 162 16 166L15 180H141L139 167Q104 164 94 145Z',ONC.white));
}
function bubbles(x,y,s=1){
  return og(x,y,s,om('onc-drift',oc(0,0,4,'none',ONC.blue)+oc(15,-21,3,'none',ONC.powder)));
}
function leaf(x,y,s=1){
  return og(x,y,s,om('onc-sway',op('M-25 14Q-30-30 25-29Q29 13-25 14Z',ONC.mint)+op('M-25 14L12-18','none',ONC.blue)));
}
function plate(x,y,s=1){
  return og(x,y,s,oc(0,0,65,ONC.white,ONC.ink)+oc(0,0,51,'none',ONC.powder)+op('M-12-39V40M-12 0H40','none',ONC.powder)+op('M-29-25Q-43-24-41-10Q-50 4-35 14Q-21 21-19 5Q-7-7-23-17Z',ONC.mint,ONC.ink)+oc(13,-20,12,ONC.yellow,ONC.ink)+oc(30,-7,10,ONC.yellow,ONC.ink)+op('M7 16Q22 7 36 22L30 35Q15 42 7 30Z',ONC.powder));
}
function sugar(x,y,s=1){
  return og(x,y,s,om('onc-sway',op('M0 13L24 0L49 13V41L24 54L0 41Z',ONC.white)+op('M0 13L24 27L49 13M24 27V54','none',ONC.powder)+od(12,32,1.5,ONC.powder)+od(35,32,1.5,ONC.powder)));
}
function bottle(x,y,s=1){
  return og(x,y,s,or(0,20,82,113,14,ONC.white)+or(11,0,60,26,6,ONC.blue)+or(11,59,60,49,7,ONC.ice)+leaf(42,91,.6)+op('M20 41H63','none',ONC.powder));
}
function cloud(x,y,s=1){
  return og(x,y,s,om('onc-drift',op('M-45 14C-68 5-57-28-36-25C-30-54 11-54 18-26C43-35 59-13 50 9C39 28-18 24-45 14Z',ONC.white,ONC.blue)+op('M-32 33L-36 43M-8 34L-12 44M16 33L12 43','none',ONC.powder)));
}
function sun(x,y,s=1){
  return og(x,y,s,oc(0,0,25,ONC.yellow,ONC.ink)+op('M0-40V-34M28-28L24-24M40 0H34M28 28L24 24M0 40V34M-28 28L-24 24M-40 0H-34M-28-28L-24-24','none',ONC.yellow));
}

const ONC_SCENES={
  biopsy_spread:{
    title:'A biopsy helps clinicians understand a tissue sample',
    description:'A sealed specimen container sits beside a microscope and clinical review sheet. No biopsy needle or spreading cells are shown. The answer adds a review marker without promising a diagnosis or implying zero procedural risk.',
    draw:answer=>specimen(64,160,.88)+microscope(172,81,.98)+cell(104,107,.57,true)+clipboard(254,222,.49,answer)
  },
  cancer_contagious:{
    title:'Ordinary contact does not transmit cancer',
    description:'Two equally sized person symbols sit beside a shared conversation and a small heart. The answer highlights supportive connection. No person is isolated, crossed out or marked as contagious.',
    draw:answer=>person(103,137,1.03)+person(257,137,1.03)+og(180,93,.9,or(-34,-28,68,45,13,ONC.white)+op('M9 17L18 29L24 16',ONC.white)+op('M-18-11H18M-18 1H8','none',ONC.blue))+op('M103 199Q103 234 150 245M257 199Q257 234 211 245','none',ONC.powder)+heart(180,225,.58)+(answer?ok(273,262,.63):os(273,262,.7))
  },
  sugar_starve:{
    title:'Food choices during cancer care need an individual nutrition plan',
    description:'A balanced meal plate sits beside sugar cubes and a nutrition review sheet. Sugar is not crossed out, and no cancer cells shrink or disappear. The answer adds a planning marker.',
    draw:answer=>plate(132,170,1.13)+sugar(230,91,1.06)+sugar(262,133,.73)+clipboard(235,211,.68,answer)+bubbles(69,85,.8)
  },
  herbal_cure:{
    title:'Natural products should be discussed with the cancer care team',
    description:'A leaf-labelled bottle sits beside a leaf and clinical review sheet. The answer adds an evidence-review marker. The plant never produces a cure effect or replaces the care plan.',
    draw:answer=>bottle(74,121,1.15)+leaf(125,87,.83)+notebook(221,108,.88,answer)+bubbles(59,224,.8)+(answer?ok(201,266,.64):os(201,266,.7))
  },
  family_history:{
    title:'Family history is one part of cancer risk',
    description:'Three neutral person symbols form a small family tree beside a magnifier and clinical review sheet. No family member is labelled as affected or unaffected, and the image gives no personal risk estimate.',
    draw:answer=>person(98,108,.62)+person(189,108,.62)+op('M98 142V166H189V142M143 166V191','none',ONC.blue)+person(143,223,.72)+magnifier(272,99,.68)+clipboard(248,185,.72,answer)
  },
  lump_pain:{
    title:'A painless lump can still need medical assessment',
    description:'A simplified cross section of tissue contains a small rounded area beside a magnifier and clinical review sheet. It is a conceptual illustration, not an image that diagnoses a lump as cancer.',
    draw:answer=>og(58,113,1.02,or(0,0,144,123,17,ONC.white)+op('M1 30Q36 16 70 30Q109 46 143 31','none',ONC.powder)+op('M2 82Q37 69 69 84Q105 99 142 85','none',ONC.powder)+oe(72,59,25,20,ONC.yellow,ONC.ink)+op('M17 103H39M104 104H125','none',ONC.powder))+magnifier(266,103,.77)+clipboard(247,196,.69,answer)+(answer?ok(99,270,.6):os(99,270,.7))
  },
  stage_four:{
    title:'Advanced cancer care can still include treatment and support',
    description:'An open pathway branches toward a treatment plan, a care symbol and a supportive heart. The paths remain open in both states. No survival timeline, cure promise or closed endpoint is shown.',
    draw:answer=>op('M103 270V204Q103 181 130 181H245M245 181V151M245 181V230','none',ONC.blue)+oc(103,269,12,ONC.yellow,ONC.ink)+notebook(55,77,.8,answer)+care(245,116,.96)+heart(245,238,.65)+oc(177,181,9,ONC.white,ONC.blue)+bubbles(173,265,.8)
  },
  treatment_worse:{
    title:'Cancer treatment choices weigh benefits, risks and personal goals',
    description:'Two balanced trays sit beside a treatment review sheet. One tray holds a care symbol and the other a simple caution symbol. The scales stay level and do not predict which option is best for a patient.',
    draw:answer=>og(54,79,1.05,op('M78 22V176M46 178H110M17 56H139','none',ONC.ink)+oc(78,35,12,ONC.yellow,ONC.ink)+op('M17 56L1 112H49L33 56M123 56L107 112H155L139 56','none',ONC.blue)+op('M1 112Q25 145 49 112Z',ONC.white)+op('M107 112Q131 145 155 112Z',ONC.white)+op('M17 91H33M25 83V99','none',ONC.blue)+op('M131 81V94M131 101V102','none',ONC.blue))+clipboard(250,177,.67,answer)+os(270,104,.9)
  },
  radiation:{
    title:'Radiotherapy types have different precautions',
    description:'A simplified external beam treatment machine and empty treatment couch sit beside an individual precautions sheet. The machine is static, and no patient is shown glowing or carrying a radiation symbol. The image does not describe precautions for internal treatment.',
    draw:answer=>og(56,82,1,oc(60,61,54,ONC.white,ONC.ink)+oc(60,61,35,ONC.ice,ONC.blue)+op('M24 111V173H63V112',ONC.white)+og(99,58,1,or(-18,-17,36,37,7,ONC.powder),-31)+op('M12 175H84','none',ONC.ink)+or(67,135,151,19,8,ONC.white)+op('M119 154V192M203 154V192M107 192H215','none',ONC.ink)+or(80,124,35,12,6,ONC.powder))+clipboard(246,85,.72,answer)
  },
  symptoms_stop:{
    title:'Feeling better does not replace a treatment review',
    description:'A calendar sits beside a treatment notebook and care-team conversation bubble. Dates are not treatment instructions, and no medicine is crossed out or removed when the answer appears.',
    draw:answer=>calendar(57,92,1.14,answer)+notebook(225,150,.79,answer)+og(258,93,.8,or(-36,-27,72,46,13,ONC.white)+op('M-12 19L-23 31L-25 17',ONC.white)+op('M-18-10H18M-18 2H8','none',ONC.blue))+op('M97 251Q140 284 194 254','none',ONC.powder)+care(168,258,.68)
  },
  positive_thinking:{
    title:'Every emotion deserves support during cancer care',
    description:'A sun and a cloud sit above a supportive heart and care plan. Both weather symbols remain present after reveal, representing different emotions without blame or a promise that positive thoughts change cancer outcomes.',
    draw:answer=>sun(105,121,1.07)+cloud(253,127,.84)+op('M107 181Q108 218 145 236M250 185Q247 218 213 236','none',ONC.powder)+heart(180,215,.66)+clipboard(260,220,.48,answer)+(answer?ok(89,269,.58):os(89,269,.68))
  }
};
export function sceneFor(id,revealed=false){
  const scene=ONC_SCENES[id]||ONC_SCENES.biopsy_spread;
  const uid='onc-scene-'+(++oncSerial);
  return '<svg xmlns="http://www.w3.org/2000/svg" class="oncology-art" viewBox="0 0 360 340" role="img" aria-labelledby="'+uid+'-title '+uid+'-desc" focusable="false" data-scene="'+ox(id)+'" data-state="'+(revealed?'answer':'myth')+'"><title id="'+uid+'-title">'+ox(scene.title)+'</title><desc id="'+uid+'-desc">'+ox(scene.description)+'</desc>'+backdrop(revealed)+scene.draw(!!revealed)+'</svg>';
}
export function logoOncology({decorative=true}={}){
  const uid='onc-logo-'+(++oncSerial);
  const attrs=decorative?'aria-hidden="true"':'role="img" aria-labelledby="'+uid+'"';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="oncology-art oncology-logo" viewBox="0 0 100 108" '+attrs+' focusable="false">'+(decorative?'':'<title id="'+uid+'">A cell, ready for closer understanding</title>')+'<ellipse class="onc-logo-shadow" cx="50" cy="96" rx="27" ry="4" fill="'+ONC.ink+'" opacity=".13"/><g class="onc-logo-float">'+cell(50,49,.79,false)+os(82,21,.36)+od(15,76,3,ONC.blue)+'</g></svg>';
}
export const sceneCSS=[
'.oncology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}',
'.oncology-art .onc-float,.oncology-art .onc-sway,.oncology-art .onc-drift,.oncology-art .onc-logo-float,.oncology-art .onc-logo-shadow{transform-box:fill-box;transform-origin:center}',
'[data-motion="on"] .oncology-art .onc-float{animation:onc-soft-float 8.4s ease-in-out -1.1s infinite}',
'[data-motion="on"] .oncology-art .onc-sway{animation:onc-soft-sway 8.8s ease-in-out -1.6s infinite;transform-origin:50% 90%}',
'[data-motion="on"] .oncology-art .onc-drift{animation:onc-soft-drift 9.6s ease-in-out -2.2s infinite}',
'[data-motion="on"] .oncology-art .onc-logo-float{animation:onc-logo-float 7.6s ease-in-out infinite}',
'[data-motion="on"] .oncology-art .onc-logo-shadow{animation:onc-logo-shadow 7.6s ease-in-out infinite}',
'[data-motion="off"] .oncology-art *,.oncology-art[data-motion="off"] *{animation:none!important;transition:none!important}',
'@keyframes onc-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes onc-soft-sway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}',
'@keyframes onc-soft-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
'@keyframes onc-logo-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes onc-logo-shadow{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.9)}}',
'@media(prefers-reduced-motion:reduce){.oncology-art *{animation:none!important;transition:none!important}}'
].join('\n');
