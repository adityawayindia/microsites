/** DigiDr Radiology — original, gently animated educational SVG.
 * Conceptual illustrations, not diagnostic images or imaging safety clearance.
 * Self-contained assets. No flashing, audio, dose readings or procedural simulation.
 */
const RAD=Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5'});
let radSerial=0;
const rx=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=(d,fill='none',stroke=RAD.ink,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" '+(extra.includes('stroke-width=')?'':'stroke-width="4" ')+'stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const rc=(x,y,r,fill=RAD.white,stroke=RAD.ink,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const re=(x,y,ax,ay,fill=RAD.white,stroke=RAD.ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+ax+'" ry="'+ay+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4"/>';
const rr=(x,y,w,h,r,fill=RAD.white,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+RAD.ink+'" stroke-width="4" '+extra+'/>';
const rg=(x,y,s,body,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+body+'</g>';
const rm=(cls,body)=>'<g class="'+cls+'">'+body+'</g>';
const rd=(x,y,r,color=RAD.yellow)=>rc(x,y,r,color,'none');
const rs=(x,y,s=1,color=RAD.blue)=>rg(x,y,s,rp('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',RAD.white,color));
const rt=(x,y,label,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+RAD.blue+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="700" letter-spacing=".6">'+rx(label)+'</text>';
function backdrop(answer){
  return rc(180,171,129,RAD.ice,'none')+rp('M48 302H313','none',RAD.line)+rd(45,105,7)+rd(306,81,4.5)+rd(310,267,3.5)+rs(51,268,.65,RAD.powder)+(answer?rs(298,123,.7):'');
}
function paper(x,y,s=.8,answer=false){
  return rg(x,y,s,rr(0,0,87,117,12)+rr(24,-8,39,18,5,RAD.blue)+rc(43,37,18,RAD.ice,'none')+rp('M32 28V46H54V28Z','none',RAD.blue)+rp('M37 34H49M37 40H45','none',RAD.powder)+(answer?rp('M17 69H67','none',RAD.yellow,'stroke-width="8"'):'')+rp('M17 70H68M17 85H59M17 100H66','none',RAD.powder)+(answer?rp('M73 17V39L66 34L59 39V17Z',RAD.yellow,RAD.blue):''));
}
function bubbles(x,y,s=1){
  return rg(x,y,s,rm('rad-drift',rc(0,0,4,'none',RAD.blue)+rc(15,-21,3,'none',RAD.powder)));
}
function magnifier(x,y,s=1){
  return rg(x,y,s,rm('rad-float',rc(0,0,32,RAD.white,RAD.blue)+rp('M23 24L51 53','none',RAD.ink)+rp('M29 31L47 50','none',RAD.blue)+rp('M-17-12Q-8-22 6-19','none',RAD.powder)));
}
function person(x,y,s=1){
  return rg(x,y,s,rc(0,0,44,RAD.white,RAD.blue)+rc(0,-9,12,RAD.white,RAD.ink)+rp('M-24 25C-23 0 23 0 24 25','none',RAD.ink)+rp('M-12 30H12','none',RAD.powder));
}
function conversation(x,y,s=1){
  return rg(x,y,s,rm('rad-float',rr(-36,-27,72,46,13,RAD.white)+rp('M-12 19L-23 31L-25 17',RAD.white)+rp('M-18-10H18M-18 2H8','none',RAD.blue)));
}
function calendar(x,y,s=1,answer=false){
  return rg(x,y,s,rr(0,0,114,116,15)+rp('M0 33H114','none',RAD.blue)+rp('M30-8V13M83-8V13','none',RAD.blue)+[23,48,74].map(cx=>[54,79].map(cy=>rd(cx,cy,4,RAD.powder)).join('')).join('')+(answer?rp('M20 100H91','none',RAD.yellow,'stroke-width="7"'):rp('M20 100H91','none',RAD.powder)));
}
function magnet(x,y,s=1){
  return rg(x,y,s,rp('M-34-32V7C-34 53 34 53 34 7V-32H14V7C14 25-14 25-14 7V-32Z',RAD.white,RAD.blue)+rp('M-34-13H-14M14-13H34','none',RAD.blue)+rp('M-34-32H-14V-14H-34Z',RAD.yellow)+rp('M14-32H34V-14H14Z',RAD.powder));
}
function scanner(x,y,s=1,label='MRI',round=false){
  return rg(x,y,s,(round?rp('M13 123V71C13-14 135-14 135 71V123Z',RAD.white):rr(0,0,148,144,31,RAD.white))+rc(74,70,45,RAD.white,RAD.blue)+rc(74,70,32,RAD.ice,RAD.powder)+rr(60,109,99,18,7,RAD.white)+rp('M85 127V162M144 127V162M72 163H154','none',RAD.ink)+rd(15,123,3,RAD.blue)+rt(74,17,label,15));
}
function imageFrame(x,y,s=1,answer=false,mode='section'){
  let picture;
  if(mode==='body')picture=rc(62,38,12,RAD.white,RAD.blue)+rp('M50 56Q43 59 40 75L34 103M74 56Q81 59 84 75L90 103M50 58L48 98L43 126M74 58L76 98L81 126M48 98H76','none',RAD.blue);
  else if(mode==='bone')picture=rp('M43 36C28 25 20 46 36 52L57 98C50 114 70 122 77 108C92 115 102 94 85 89L64 44C71 27 50 20 43 36Z',RAD.white,RAD.blue)+rp('M49 52L69 91','none',RAD.powder);
  else picture=re(62,67,39,43,RAD.ice,RAD.blue)+rp('M62 24V110M23 67H101','none',RAD.powder)+rc(62,67,13,RAD.white,RAD.blue);
  return rg(x,y,s,rr(0,0,124,160,13,RAD.white)+rr(10,10,104,125,8,RAD.ice)+picture+rp('M20 147H64M80 147H104','none',answer?RAD.blue:RAD.powder)+(answer?rp('M105 16V36L98 31L91 36V16Z',RAD.yellow,RAD.blue):''));
}
function deviceCard(x,y,s=1){
  return rg(x,y,s,rm('rad-sway',rr(0,0,128,91,12)+rr(13,18,47,51,8,RAD.ice)+rp('M27 27H45V58H27Z',RAD.white,RAD.blue)+rc(36,34,3,RAD.yellow,'none')+rp('M31 45H41M73 25H110M73 40H103M73 55H110M73 70H97','none',RAD.powder)+rp('M10 78H59','none',RAD.blue)));
}
function vial(x,y,s=1){
  return rg(x,y,s,rr(0,15,62,104,11,RAD.white)+rr(8,0,46,23,5,RAD.blue)+rr(10,48,42,38,6,RAD.ice)+rp('M11 101H51','none',RAD.powder)+rp('M31 57V77M21 67H41','none',RAD.blue));
}
function shell(x,y,s=1){
  return rg(x,y,s,rm('rad-sway',rp('M-35 16C-68-8-42-44-19-38C-14-54 14-54 20-38C44-44 67-9 35 16L15 38H-15Z',RAD.white,RAD.blue)+rp('M0-39V29M-21-30L-7 29M21-30L7 29M-39-14L-15 29M39-14L15 29','none',RAD.powder)+rp('M-16 29H16V43H-16Z',RAD.yellow)));
}
function kidney(x,y,s=1,mirror=false){
  return rg(x,y,s,'<g'+(mirror?' transform="scale(-1 1)"':'')+'>'+rp('M12-49C-29-60-56-18-49 18C-44 52-13 63 11 43C25 32 21 9 8 4C-8-3-8-19 5-24C22-30 28-42 12-49Z',RAD.white,RAD.ink)+rp('M-25-27Q-43 0-25 29','none',RAD.powder)+rp('M7 4L30 3','none',RAD.blue)+'</g>');
}
function pregnancy(x,y,s=1){
  return rg(x,y,s,rc(55,25,17,RAD.white,RAD.ink)+rp('M46 43L45 59M63 43L65 58','none',RAD.ink)+rp('M45 57C26 65 23 84 28 112L16 164H114L103 132C129 116 117 80 84 74L66 58Z',RAD.white)+rp('M54 70Q62 97 95 111M95 111L107 111','none',RAD.blue)+rp('M84 75Q107 83 110 101','none',RAD.powder)+rp('M43 164V197M84 164V197M33 198H48M78 198H94','none',RAD.ink)+rp('M31 145H96','none',RAD.powder));
}
function ultrasound(x,y,s=1){
  return rg(x,y,s,rr(0,0,145,105,14,RAD.white)+rr(12,12,121,75,8,RAD.ice)+rp('M21 66Q42 40 68 62Q93 84 123 52M24 43Q49 24 73 38Q98 52 121 34','none',RAD.powder)+rp('M35 74Q50 61 69 71','none',RAD.blue)+rp('M57 106V127M89 106V127','none',RAD.ink)+rp('M-2 127H147L156 151H-10Z',RAD.white)+rp('M18 138H115M17 151V186M130 151V186M17 186H131','none',RAD.ink)+rc(25,193,7,RAD.white,RAD.blue)+rc(122,193,7,RAD.white,RAD.blue));
}
function probe(x,y,s=1){
  return rg(x,y,s,rr(-18,-35,36,67,11,RAD.white)+rr(-23,24,46,16,6,RAD.powder)+rp('M-7-19H7M-7-8H7','none',RAD.powder)+rp('M0-35C0-69 52-56 40-15C32 9 41 42 57 57','none',RAD.blue),-15);
}
function specimen(x,y,s=1){
  return rg(x,y,s,rp('M4 15L10 101Q43 111 76 101L82 15Z',RAD.white)+rr(0,0,86,20,5,RAD.blue)+rp('M11 64Q43 56 75 64L73 97Q43 105 13 97Z',RAD.powder,'none')+rr(21,31,45,27,5,RAD.white)+rp('M31 44H55','none',RAD.line)+rc(34,82,8,RAD.yellow,RAD.ink)+rc(49,86,6,RAD.white,RAD.ink));
}
function microscope(x,y,s=1){
  return rg(x,y,s,rp('M69 44Q132 50 132 110Q129 150 83 155','none',RAD.ink)+rp('M80 51Q117 58 117 105','none',RAD.powder)+rg(55,21,1,rr(-15,-8,31,67,7,RAD.white)+rr(-21,-15,43,16,4,RAD.blue)+rp('M-12 60H12','none',RAD.ink),31)+rp('M32 112H90M54 112V143','none',RAD.ink)+rr(40,104,53,9,3,RAD.powder)+rc(116,106,11,RAD.yellow,RAD.ink)+rp('M54 145Q44 162 16 166L15 180H141L139 167Q104 164 94 145Z',RAD.white));
}
const RAD_SCENES={
  mri_radiation:{
    title:'MRI and CT use different imaging methods',
    description:'A labelled MRI scanner sits beside a magnet symbol and an abstract scan frame. The scene illustrates different imaging methods without a radiation dose, a risk comparison or an automatic safety badge.',
    draw:answer=>scanner(53,97,.94,'MRI')+magnet(264,108,.59)+imageFrame(235,177,.6,answer)+bubbles(70,268,.75)
  },
  radiation_residue:{
    title:'X rays and CT do not leave someone radioactive',
    description:'A conceptual bone image sits beside a neutral person symbol and review sheet. No radiation rays, glowing person or countdown is shown. Separate nuclear medicine instructions are not represented by this scene.',
    draw:answer=>imageFrame(61,87,1.08,answer,'bone')+person(265,120,.72)+paper(239,205,.72,answer)+bubbles(90,275,.75)
  },
  pregnancy:{
    title:'Imaging in pregnancy requires an individual discussion',
    description:'A restrained pregnancy outline sits beside a calendar and clinical review sheet. The answer highlights review rather than marking every scan safe or unsafe. No fetal image, gestational age or treatment decision is depicted.',
    draw:answer=>pregnancy(57,69,1.03)+calendar(229,80,.66,answer)+paper(237,196,.77,answer)+rs(197,263,.75)
  },
  mri_metal:{
    title:'MRI screening depends on the exact implant and its conditions',
    description:'An implant identification card sits beside a magnet symbol and screening sheet. No device is crossed out, approved or pulled toward the magnet. The answer adds review details, not MRI clearance.',
    draw:answer=>deviceCard(56,100,1.14)+magnet(260,113,.7)+paper(231,204,.76,answer)+rp('M105 220Q133 251 191 253','none',RAD.powder)+bubbles(68,264,.72)
  },
  contrast_allergy:{
    title:'Contrast decisions use the actual reaction history',
    description:'A shellfish symbol sits beside a contrast vial and medical history sheet. The shell and vial remain separate. No allergy reaction or guarantee of safety is shown.',
    draw:answer=>shell(122,113,.92)+vial(78,174,.86)+paper(230,151,.88,answer)+bubbles(195,87,.72)
  },
  kidney_contrast:{
    title:'Contrast and kidney function need an individual assessment',
    description:'Two kidney outlines sit beside a contrast vial and clinical review sheet. The kidneys never change colour or show damage, and the answer does not guarantee that contrast is safe for a particular person.',
    draw:answer=>kidney(110,135,.76)+kidney(171,135,.76,true)+rp('M133 139V223M150 139V223','none',RAD.powder)+vial(70,222,.53)+paper(232,161,.9,answer)+bubbles(257,98,.76)
  },
  whole_body:{
    title:'Screening should fit the person and the clinical question',
    description:'A whole body outline inside an imaging frame sits beside a magnifier and review sheet. There are no abnormal markers or all clear result. The answer highlights an individual review without prescribing a screening programme.',
    draw:answer=>imageFrame(60,85,1.12,answer,'body')+magnifier(270,103,.69)+paper(236,192,.76,answer)+bubbles(195,267,.65)
  },
  better_scan:{
    title:'MRI and CT answer different clinical questions',
    description:'Labelled MRI and CT scanners sit side by side above a shared review sheet. Both have equal visual weight. No scanner is crowned, crossed out or marked as the universal best choice.',
    draw:answer=>scanner(48,116,.76,'MRI')+scanner(196,116,.76,'CT',true)+rp('M106 93H254M180 93V75','none',RAD.powder)+paper(154,251,.43,answer)+rs(107,263,.7)+bubbles(281,268,.65)
  },
  normal_scan:{
    title:'A scan result is one part of the clinical picture',
    description:'An abstract scan report sits beside a conversation bubble, person symbol and review sheet. No all clear stamp or diagnosis is shown. The answer adds reviewed information while retaining the clinical conversation.',
    draw:answer=>imageFrame(61,87,1.08,answer)+conversation(262,98,.85)+person(262,176,.64)+paper(239,232,.54,answer)+bubbles(195,267,.7)
  },
  ultrasound_safety:{
    title:'Ultrasound should have an appropriate purpose and trained operator',
    description:'An ultrasound machine with a static abstract image sits beside a probe and review sheet. There is no heartbeat trace, fetal growth animation, numerical reading or instruction to repeat scans.',
    draw:answer=>ultrasound(57,91,.95)+probe(257,145,.75)+paper(243,227,.54,answer)+bubbles(214,86,.7)
  },
  biopsy:{
    title:'Imaging and tissue samples can provide different information',
    description:'An imaging frame sits beside a specimen container, microscope and review sheet. The specimen stays sealed. No needle, diagnosis or automatic need for biopsy is depicted.',
    draw:answer=>imageFrame(57,84,.77,answer)+specimen(105,216,.63)+microscope(196,85,.8)+paper(268,241,.43,answer)+bubbles(67,243,.64)
  }
};
export function sceneFor(id,revealed=false){
  const scene=RAD_SCENES[id]||RAD_SCENES.mri_radiation;
  const uid='rad-scene-'+(++radSerial);
  return '<svg xmlns="http://www.w3.org/2000/svg" class="radiology-art" viewBox="0 0 360 340" role="img" aria-labelledby="'+uid+'-title '+uid+'-desc" focusable="false" data-scene="'+rx(id)+'" data-state="'+(revealed?'answer':'myth')+'"><title id="'+uid+'-title">'+rx(scene.title)+'</title><desc id="'+uid+'-desc">'+rx(scene.description)+'</desc>'+backdrop(revealed)+scene.draw(!!revealed)+'</svg>';
}
export function logoRadiology({decorative=true}={}){
  const uid='rad-logo-'+(++radSerial);
  const attrs=decorative?'aria-hidden="true"':'role="img" aria-labelledby="'+uid+'"';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="radiology-art radiology-logo" viewBox="0 0 100 108" '+attrs+' focusable="false">'+(decorative?'':'<title id="'+uid+'">Imaging, ready for closer understanding</title>')+'<ellipse class="rad-logo-shadow" cx="50" cy="97" rx="28" ry="4" fill="'+RAD.ink+'" opacity=".13"/><g class="rad-logo-float">'+imageFrame(18,12,.51,false)+rs(84,18,.35)+rd(12,77,3,RAD.blue)+'</g></svg>';
}
export const sceneCSS=[
'.radiology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}',
'.radiology-art .rad-float,.radiology-art .rad-sway,.radiology-art .rad-drift,.radiology-art .rad-logo-float,.radiology-art .rad-logo-shadow{transform-box:fill-box;transform-origin:center}',
'[data-motion="on"] .radiology-art .rad-float{animation:rad-soft-float 8.4s ease-in-out -1.1s infinite}',
'[data-motion="on"] .radiology-art .rad-sway{animation:rad-soft-sway 8.8s ease-in-out -1.6s infinite;transform-origin:50% 90%}',
'[data-motion="on"] .radiology-art .rad-drift{animation:rad-soft-drift 9.6s ease-in-out -2.2s infinite}',
'[data-motion="on"] .radiology-art .rad-logo-float{animation:rad-logo-float 7.6s ease-in-out infinite}',
'[data-motion="on"] .radiology-art .rad-logo-shadow{animation:rad-logo-shadow 7.6s ease-in-out infinite}',
'[data-motion="off"] .radiology-art *,.radiology-art[data-motion="off"] *{animation:none!important;transition:none!important}',
'@keyframes rad-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes rad-soft-sway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}',
'@keyframes rad-soft-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
'@keyframes rad-logo-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes rad-logo-shadow{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.9)}}',
'@media(prefers-reduced-motion:reduce){.radiology-art *{animation:none!important;transition:none!important}}'
].join('\n');
