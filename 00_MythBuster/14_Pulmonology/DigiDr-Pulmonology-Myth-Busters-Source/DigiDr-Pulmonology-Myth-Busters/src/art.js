/** DigiDr Pulmonology — original gently animated educational SVG.
 * Illustrative metaphors only: no diagnostic readings, treatment settings or anatomy measurements.
 * No external resources, automatic audio, flashing effects or frightening procedure imagery.
 */
const AIR=Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5',mint:'#d8ece7',soft:'#e8edf6'});
let airSerial=0;
const ax=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ap=(d,fill='none',stroke=AIR.ink,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const ac=(x,y,r,fill=AIR.white,stroke=AIR.ink,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const ae=(x,y,rx,ry,fill=AIR.white,stroke=AIR.ink,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const ar=(x,y,w,h,rx,fill=AIR.white,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+AIR.ink+'" stroke-width="4" '+extra+'/>';
const ag=(x,y,s,body,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+body+'</g>';
const am=(cls,body)=>'<g class="'+cls+'">'+body+'</g>';
const ad=(x,y,r,color=AIR.yellow)=>ac(x,y,r,color,'none');
const astar=(x,y,s=1,color=AIR.blue)=>ag(x,y,s,ap('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',AIR.white,color));
const acheck=(x,y,s=1)=>ag(x,y,s,ac(0,0,20,AIR.yellow,'none')+ap('M-9 0L-2 7L12-9','none',AIR.blue));
function airBackdrop(answer){
  return ac(180,171,129,AIR.ice,'none')+ap('M48 302H313','none',AIR.line)+ad(46,108,7)+ad(304,77,4.5)+ad(311,268,3.5)+astar(51,268,.65,AIR.powder)+(answer?astar(299,123,.7):'');
}
function lungs(x,y,s=1,animated=true){
  const shape=ap('M77 55C62 40 43 50 30 70C13 95 3 129 5 160C6 181 24 191 46 183L77 169Z',AIR.white)+
    ap('M103 55C118 40 137 50 150 70C167 95 177 129 175 160C174 181 156 191 134 183L103 169Z',AIR.white)+
    ap('M82 6H98V62Q98 76 111 85L131 98L122 111L101 97Q93 92 90 85Q87 92 79 97L58 111L49 98L69 85Q82 76 82 62Z',AIR.powder)+
    ap('M83 21H97M83 36H97M83 51H97','none',AIR.blue)+
    ap('M58 109L48 135L35 153M49 134L64 146M56 114L31 121M122 109L132 135L145 153M131 134L116 146M124 114L149 121','none',AIR.blue)+
    ap('M30 80Q14 108 16 137M150 80Q166 108 164 137','none',AIR.powder);
  return ag(x,y,s,animated?am('air-breathe',shape):shape);
}
function clipboard(x,y,s=.8,answer=false){
  return ag(x,y,s,ar(0,0,87,117,12)+ar(24,-8,39,18,5,AIR.blue)+ap('M17 70H68M17 85H59M17 100H66','none',AIR.powder)+(answer?acheck(43,39,.85):ac(43,39,18,AIR.ice,'none')+ap('M43 28V50M32 39H54','none',AIR.blue)));
}
function calendar(x,y,s=1,answer=false){
  return ag(x,y,s,ar(0,0,114,116,15)+ap('M0 33H114','none',AIR.blue)+ap('M30-8V13M83-8V13','none',AIR.blue)+[23,48,74].map(cx=>[54,79].map(cy=>ad(cx,cy,4,AIR.powder)).join('')).join('')+(answer?acheck(87,91,.75):ap('M20 100H91','none',AIR.powder)));
}
function inhaler(x,y,s=1,angle=0){
  return ag(x,y,s,am('air-sway',ar(7,0,46,93,10,AIR.white)+ar(4,-7,52,22,6,AIR.powder)+ap('M0 55H59V94H93V123H13Q0 123 0 111Z',AIR.blue)+ar(80,91,26,35,6,AIR.white)+ap('M14 67V104Q14 110 23 110H66','none',AIR.white)+ap('M20 30H40M20 41H40','none',AIR.powder)),angle);
}
function capsule(x,y,s=1,angle=-24){
  return ag(x,y,s,am('air-rock',ar(0,0,37,77,18)+ap('M1 38H36V59Q35 76 18 76Q1 76 1 59Z',AIR.blue)+ap('M10 13V26','none',AIR.powder)),angle);
}
function magnifier(x,y,s=1,answer=false){
  return ag(x,y,s,am('air-float',ac(0,0,34,AIR.white,AIR.blue)+ap('M25 25L55 55','none',AIR.ink)+ap('M30 32L51 53','none',AIR.blue)+ap('M-18-13Q-8-25 6-21','none',AIR.powder)+(answer?ap('M-10 3L-2 11L14-8','none',AIR.blue):'') ));
}
function clock(x,y,s=1){
  return ag(x,y,s,am('air-rock',ac(0,0,31,AIR.white)+ap('M0-17V1L13 9','none',AIR.blue)+ad(0,1,3)));
}
function airDots(x,y,s=1){
  return ag(x,y,s,am('air-bubble',ac(0,0,5,'none',AIR.blue)+ac(13,-23,3,'none',AIR.blue)+ad(4,-42,2,AIR.powder)));
}
function noSmoking(x,y,s=1){
  return ag(x,y,s,ac(0,0,28,AIR.white,AIR.blue)+ap('M-15 4H13V12H-15ZM7 4V12','none',AIR.ink)+ap('M12-4Q19-11 10-16','none',AIR.powder)+ap('M-19-20L19 20','none',AIR.blue));
}
function pulseClip(x,y,s=1){
  return ag(x,y,s,ap('M12 145V43C12 3 72 3 72 43V145',AIR.white)+ar(0,27,84,88,16,AIR.powder)+ar(11,37,62,50,9,AIR.white)+ap('M21 62H30L36 52L45 73L52 61H63','none',AIR.blue)+ap('M21 101H63','none',AIR.blue)+ap('M31 128H53','none',AIR.line));
}
function house(x,y,s=1){
  return ag(x,y,s,ap('M0 48L49 6L98 48V113H0Z',AIR.white)+ap('M-8 52L49 1L106 52','none',AIR.blue)+ar(18,61,24,27,4,AIR.ice)+ar(58,60,22,53,4,AIR.powder)+ap('M30 63V85M20 74H40','none',AIR.blue));
}
function dna(x,y,s=1){
  return ag(x,y,s,am('air-float',ap('M-15-34C20-15 20 15-15 34M15-34C-20-15-20 15 15 34','none',AIR.blue)+ap('M-9-25H9M-8-10H8M-8 10H8M-9 25H9','none',AIR.powder)));
}
function sampleTube(x,y,s=1){
  return ag(x,y,s,ar(0,0,35,88,15,AIR.white)+ar(-4,-7,43,19,5,AIR.blue)+ap('M4 47Q17 42 31 47V69Q30 84 18 84Q5 84 4 69Z',AIR.mint,'none')+ap('M10 23V35','none',AIR.powder)+ad(17,62,3,AIR.blue));
}

const AIR_SCENES={
  inhalers:{
    title:'Inhalers deliver medicine to the airways',
    description:'An inhaler sits beside a simplified lung illustration and a treatment-review sheet. Small moving air dots support the breathing theme; the answer marks a care discussion rather than implying an instant cure.',
    draw:answer=>lungs(132,73,.98)+inhaler(43,134,.94,-5)+clipboard(244,225,.48,answer)+airDots(101,88,.78)+(answer?acheck(83,263,.59):astar(83,263,.7))
  },
  preventer:{
    title:'An asthma plan still matters when symptoms improve',
    description:'An inhaler stands beside a calendar and a clinical action-plan sheet. The answer highlights the plan; the illustration gives no dose schedule or universal instruction about how often to use an inhaler.',
    draw:answer=>calendar(143,79,1.05,answer)+inhaler(52,148,1,-4)+clipboard(250,217,.59,answer)+ap('M158 242Q184 260 219 244','none',answer?AIR.blue:AIR.powder)+airDots(91,91,.7)
  },
  oximeter:{
    title:'A pulse oximeter shows only part of the picture',
    description:'A fingertip clip has a symbolic display without a number or threshold. A lung illustration and clinical review sheet sit beside it. The drawing does not demonstrate a normal reading or diagnose lung health.',
    draw:answer=>pulseClip(55,95,1.04)+lungs(162,76,.82)+clipboard(251,232,.5,answer)+(answer?acheck(102,271,.61):astar(102,271,.7))
  },
  vaping:{
    title:'Vape aerosol is not simply water vapour',
    description:'A plain, unbranded vape device is shown beside a lung illustration, a few static aerosol particles and an evidence sheet. No person uses the product, and the particles are not presented as playful smoke or a safe alternative.',
    draw:answer=>lungs(87,65,1.02)+ag(271,155,.78,ap('M-9-45H9V-19H-9Z',AIR.soft)+ar(-15,-19,30,121,9,AIR.white)+ap('M-6 0H6M-6 78H6','none',AIR.powder))+
      [[269,96,3],[286,79,4],[265,65,2.5],[298,109,2.5]].map(([x,y,r])=>ad(x,y,r,AIR.powder)).join('')+clipboard(45,218,.52,answer)+(answer?acheck(289,264,.6):astar(289,264,.65))
  },
  cancer:{
    title:'Lung cancer can occur in people who have never smoked',
    description:'A lung illustration sits beside a no-smoking symbol, a magnifying glass and a review sheet. There is no depicted tumour or diagnosis; the answer emphasises clinical assessment.',
    draw:answer=>lungs(68,66,1.05)+noSmoking(281,101,.94)+magnifier(274,219,.72,answer)+clipboard(49,238,.45,answer)
  },
  copd:{
    title:'Lung health can be affected by more than smoking',
    description:'Lungs are shown alongside a home, faint airborne particles and a small genetic motif. These are examples of factors to discuss, not a diagnosis or a claim that every exposure causes COPD.',
    draw:answer=>lungs(50,67,1.03)+house(226,180,.81)+dna(281,95,.78)+am('air-bubble',[[240,140,4],[258,128,3],[272,151,3.5]].map(([x,y,r])=>ac(x,y,r,'none',AIR.powder)).join(''))+(answer?acheck(219,276,.59):astar(219,276,.7))
  },
  cough:{
    title:'A persistent cough deserves a closer look',
    description:'A lung illustration sits beside a calendar, a small cough-sound bubble and a review sheet. The calendar conveys persistence without setting a diagnostic time threshold.',
    draw:answer=>lungs(57,74,.99)+calendar(238,88,.7,answer)+ag(68,64,.66,am('air-float',ap('M0 0H60Q71 0 71 12V40Q71 51 59 51H31L15 63V51H0Q-12 51-12 39V13Q-12 0 0 0Z',AIR.white)+ap('M8 16L17 25L8 34M28 16L37 25L28 34','none',AIR.blue)))+clipboard(260,218,.57,answer)
  },
  tb:{
    title:'Infectious TB can travel through the air',
    description:'Lungs sit beside an abstract indoor ventilation frame with an airborne path and a review sheet. The illustration does not show sharing food or utensils as the transmission route and does not imply that every form of TB is infectious.',
    draw:answer=>lungs(52,73,1.04)+ag(240,77,.76,ar(0,0,91,102,10,AIR.white)+ap('M46 0V102M0 49H91','none',AIR.blue)+ap('M58 15L77 15M58 28H77M58 65H77M58 78H77','none',AIR.powder))+
      ap('M233 172C284 160 309 193 267 208','none',AIR.powder,'stroke-dasharray="6 8" class="air-drift"')+am('air-bubble',ad(244,181,4,AIR.blue)+ad(294,192,3,AIR.blue))+clipboard(265,228,.54,answer)
  },
  snoring:{
    title:'Sleeping through the night does not rule out sleep apnoea',
    description:'A pillow rests below a moon and a gentle sleep-wave motif, with a clock and assessment sheet nearby. The image does not simulate breathing pauses or diagnose apnoea from snoring.',
    draw:answer=>ag(59,170,1,ap('M11 0Q38 10 64 4Q95-1 126 5Q156 10 179 0Q193 41 179 85Q151 75 126 82Q96 88 64 81Q38 75 11 85Q-4 44 11 0Z',AIR.white)+ap('M26 17Q57 23 86 19M26 69Q59 65 85 69','none',AIR.powder))+
      ag(101,94,.94,am('air-float',ap('M22-31C-12-29-29-4-20 20C-9 46 25 49 42 25C8 35-9 0 22-31Z',AIR.yellow)))+
      ap('M164 108Q176 94 188 108Q200 122 212 108Q224 94 236 108','none',AIR.powder)+clock(277,92,.8)+clipboard(262,205,.63,answer)+(answer?acheck(200,269,.59):astar(200,269,.7))
  },
  oxygen:{
    title:'Oxygen use is guided by medical need',
    description:'A medical oxygen cylinder stands beside a small lung illustration, a nasal cannula and a treatment-plan sheet. No flow rates, dial settings or independent adjustment instructions are shown.',
    draw:answer=>ag(56,88,1,ar(0,32,77,161,27,AIR.white)+ar(12,12,52,28,7,AIR.powder)+ap('M23 12V0H54V12M15 2H62','none',AIR.ink)+ar(15,77,47,61,9,AIR.ice)+ap('M29 106H48M39 97V116','none',AIR.blue)+ap('M13 54V66','none',AIR.powder))+
      lungs(157,67,.74)+ag(159,230,1,ap('M0 0C-12 28 8 50 27 34L39 22H63L75 34C94 50 114 28 102 0M44 22V12M58 22V12','none',AIR.blue)+ap('M51 34V60','none',AIR.powder))+
      clipboard(271,211,.53,answer)
  },
  antibiotics:{
    title:'Phlegm colour alone does not decide treatment',
    description:'A lung illustration sits beside a gently tilting capsule, a sample tube and a clinical review sheet. No antibiotic is shown curing a lung or being selected from colour alone.',
    draw:answer=>lungs(51,69,1.05)+capsule(267,83,.9,27)+sampleTube(270,201,.78)+clipboard(183,237,.51,answer)+(answer?acheck(285,281,.52):astar(285,281,.6))
  }
};
export function sceneFor(id,revealed=false){
  const scene=AIR_SCENES[id]||AIR_SCENES.inhalers;
  const uid='air-scene-'+(++airSerial);
  return '<svg xmlns="http://www.w3.org/2000/svg" class="pulmonology-art" viewBox="0 0 360 340" role="img" aria-labelledby="'+uid+'-title '+uid+'-desc" focusable="false" data-scene="'+ax(id)+'" data-state="'+(revealed?'answer':'myth')+'"><title id="'+uid+'-title">'+ax(scene.title)+'</title><desc id="'+uid+'-desc">'+ax(scene.description)+'</desc>'+airBackdrop(revealed)+scene.draw(!!revealed)+'</svg>';
}
export function logoLungs({decorative=true}={}){
  const uid='air-logo-'+(++airSerial);
  const attrs=decorative?'aria-hidden="true"':'role="img" aria-labelledby="'+uid+'"';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="pulmonology-art pulmonology-logo" viewBox="0 0 100 108" '+attrs+' focusable="false">'+(decorative?'':'<title id="'+uid+'">Lungs, ready for discovery</title>')+'<ellipse class="air-logo-shadow" cx="50" cy="97" rx="28" ry="4" fill="'+AIR.ink+'" opacity=".13"/><g class="air-logo-float">'+lungs(14,11,.4,false)+astar(84,24,.33)+am('air-bubble',ac(15,24,3,'none',AIR.blue))+'</g></svg>';
}
export const sceneCSS=[
'.pulmonology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}',
'.pulmonology-art .air-float,.pulmonology-art .air-rock,.pulmonology-art .air-sway,.pulmonology-art .air-breathe,.pulmonology-art .air-bubble,.pulmonology-art .air-drift,.pulmonology-art .air-logo-float,.pulmonology-art .air-logo-shadow{transform-box:fill-box;transform-origin:center}',
'[data-motion="on"] .pulmonology-art .air-float{animation:air-soft-float 6.7s ease-in-out -1.1s infinite}',
'[data-motion="on"] .pulmonology-art .air-rock{animation:air-soft-rock 7.3s ease-in-out -1.6s infinite}',
'[data-motion="on"] .pulmonology-art .air-sway{animation:air-soft-rock 7.7s ease-in-out -.7s infinite;transform-origin:50% 90%}',
'[data-motion="on"] .pulmonology-art .air-breathe{animation:air-soft-breathe 8.3s ease-in-out -1.3s infinite}',
'[data-motion="on"] .pulmonology-art .air-bubble{animation:air-bubble-rise 7.4s ease-in-out -1.8s infinite}',
'[data-motion="on"] .pulmonology-art .air-drift{animation:air-path-drift 12s linear infinite}',
'[data-motion="on"] .pulmonology-art .air-logo-float{animation:air-logo-bob 5.5s ease-in-out infinite}',
'[data-motion="on"] .pulmonology-art .air-logo-shadow{animation:air-logo-shadow 5.5s ease-in-out infinite}',
'[data-motion="off"] .pulmonology-art *,.pulmonology-art[data-motion="off"] *{animation:none!important;transition:none!important}',
'@keyframes air-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}',
'@keyframes air-soft-rock{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}',
'@keyframes air-soft-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}',
'@keyframes air-bubble-rise{0%,100%{transform:translateY(1px);opacity:.8}50%{transform:translateY(-6px);opacity:1}}',
'@keyframes air-path-drift{from{stroke-dashoffset:0}to{stroke-dashoffset:-28}}',
'@keyframes air-logo-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}',
'@keyframes air-logo-shadow{0%,100%{transform:scaleX(1);opacity:.13}50%{transform:scaleX(.84);opacity:.09}}',
'@media(prefers-reduced-motion:reduce){.pulmonology-art *{animation:none!important;transition:none!important}}'
].join('\n');

