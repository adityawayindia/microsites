/** DigiDr Urology — original, gently animated educational SVG.
 * Conceptual illustrations, not diagnostic images or treatment demonstrations.
 * All assets are inline. No external resources, flashing, audio or symptom simulation.
 */
const URO=Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5',rose:'#e8757a',softRose:'#ffedf0',mint:'#d8ece7'});
let uroSerial=0;
const ux=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const up=(d,fill='none',stroke=URO.ink,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const uc=(x,y,r,fill=URO.white,stroke=URO.ink,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const ue=(x,y,rx,ry,fill=URO.white,stroke=URO.ink,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const ur=(x,y,w,h,rx,fill=URO.white,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+URO.ink+'" stroke-width="4" '+extra+'/>';
const ug=(x,y,s,body,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+body+'</g>';
const um=(cls,body)=>'<g class="'+cls+'">'+body+'</g>';
const ud=(x,y,r,color=URO.yellow)=>uc(x,y,r,color,'none');
const us=(x,y,s=1,color=URO.blue)=>ug(x,y,s,up('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',URO.white,color));
const uk=(x,y,s=1)=>ug(x,y,s,uc(0,0,20,URO.yellow,'none')+up('M-9 0L-2 7L12-9','none',URO.blue));
function backdrop(answer){
  return uc(180,171,129,URO.ice,'none')+up('M48 302H313','none',URO.line)+ud(45,105,7)+ud(306,81,4.5)+ud(310,267,3.5)+us(51,268,.65,URO.powder)+(answer?us(298,123,.7):'');
}
function kidney(x,y,s=1,reverse=false,animated=true){
  const body=up('M62 9C32-6 6 19 2 53C-3 88 9 125 39 138C57 146 76 137 77 120C78 104 60 99 57 83C53 68 64 57 76 50C92 39 83 20 62 9Z',URO.white)+up('M52 27C32 27 21 48 22 69C22 96 33 115 49 118','none',URO.powder)+up('M76 67Q60 69 58 82M58 82Q75 94 78 112','none',URO.blue);
  const oriented=reverse?'<g transform="translate(83 0) scale(-1 1)">'+body+'</g>':body;
  return ug(x,y,s,animated?um('uro-float',oriented):oriented);
}
function bladder(x,y,s=1,{outlet=true,fluid=true}={}){
  return ug(x,y,s,up('M21 1Q24 27 36 38M117 1Q114 27 102 38','none',URO.blue)+up('M69 30C42 13 11 31 9 60C6 91 30 112 55 122L57 150H81L83 122C108 112 132 91 129 60C127 31 96 13 69 30Z',URO.white)+
    (fluid?up('M24 66Q48 55 69 66Q92 78 114 65C115 86 99 103 78 111L60 111C39 103 23 85 24 66Z',URO.powder,'none'):'')+
    up('M29 45Q40 35 51 39','none',URO.powder)+(outlet?up('M69 150V169','none',URO.blue):''));
}
function clipboard(x,y,s=.8,answer=false){
  return ug(x,y,s,ur(0,0,87,117,12)+ur(24,-8,39,18,5,URO.blue)+up('M17 70H68M17 85H59M17 100H66','none',URO.powder)+(answer?uk(43,39,.85):uc(43,39,18,URO.ice,'none')+up('M43 28V50M32 39H54','none',URO.blue)));
}
function calendar(x,y,s=1,answer=false){
  return ug(x,y,s,ur(0,0,114,116,15)+up('M0 33H114','none',URO.blue)+up('M30-8V13M83-8V13','none',URO.blue)+[23,48,74].map(cx=>[54,79].map(cy=>ud(cx,cy,4,URO.powder)).join('')).join('')+(answer?uk(87,91,.75):up('M20 100H91','none',URO.powder)));
}
function magnifier(x,y,s=1){
  return ug(x,y,s,um('uro-float',uc(0,0,32,URO.white,URO.blue)+up('M23 24L51 53','none',URO.ink)+up('M29 31L47 50','none',URO.blue)+up('M-17-12Q-8-22 6-19','none',URO.powder)));
}
function specimen(x,y,s=1,blood=false){
  return ug(x,y,s,up('M0 10L8 122Q43 134 78 122L86 10Z',URO.white)+up('M8 64Q25 58 43 64Q63 72 78 65L74 118Q43 128 12 118Z',URO.yellow,'none')+ur(-4,0,94,21,6,URO.blue)+up('M58 39H71M60 52H72M63 87H74M64 102H75','none',URO.powder)+
    (blood?up('M37 75C34 81 28 87 28 93A10 10 0 0 0 48 93C48 87 41 80 37 75Z',URO.rose,URO.rose):ur(22,39,29,17,4,URO.ice)));
}
function careSymbol(x,y,s=1){
  return ug(x,y,s,ur(-26,-28,52,56,14,URO.yellow)+up('M0-15V15M-15 0H15','none',URO.blue));
}
function alertMarker(x,y,s=1){
  return ug(x,y,s,up('M0-25L27 22H-27Z',URO.yellow,'none')+up('M0-11V6M0 13V14','none',URO.blue));
}
function bubbles(x,y,s=1){
  return ug(x,y,s,um('uro-drift',uc(0,0,4,'none',URO.blue)+uc(15,-21,3,'none',URO.powder)));
}
function heart(x,y,s=1,animated=true){
  const shape=up('M0 9C-16-13-44-8-44 15C-44 35-18 48 0 64C18 48 44 35 44 15C44-8 16-13 0 9Z',URO.softRose,URO.ink)+up('M-30 14Q-29 5-19 5','none',URO.rose);
  return ug(x,y,s,animated?um('uro-heart',shape):shape);
}
function brain(x,y,s=.6){
  return ug(x,y,s,um('uro-float',up('M55 9C39-3 20 6 19 24C0 29-4 51 9 64C0 83 14 101 34 100C42 117 64 118 75 104C94 106 108 90 102 72C117 56 107 32 90 28C86 8 67 1 55 9Z',URO.white)+up('M55 16Q42 35 55 48Q72 59 56 74Q45 84 57 99M19 24Q15 41 30 46M9 64Q25 60 32 75M90 28Q73 31 76 47M102 72Q83 64 77 81','none',URO.blue)));
}
function notebook(x,y,s=1,answer=false){
  return ug(x,y,s,ur(0,0,108,132,12)+up('M19 0V132','none',URO.powder)+up('M-7 23H6M-7 48H6M-7 73H6M-7 98H6','none',URO.blue)+[37,66,95].map((cy,i)=>ur(33,cy-9,14,14,3,answer?URO.yellow:URO.ice)+up('M57 '+(cy-2)+'H88','none',URO.powder)+(answer&&i<2?up('M36 '+(cy-2)+'L40 '+(cy+2)+'L47 '+(cy-6),'none',URO.blue):'')).join(''));
}
function person(x,y,s=1){
  return ug(x,y,s,uc(0,0,44,URO.white,URO.blue)+uc(0,-9,12,URO.white,URO.ink)+up('M-24 25C-23 0 23 0 24 25','none',URO.ink)+up('M-12 30H12','none',URO.powder));
}
function ring(x,y,s=1){
  return ug(x,y,s,uc(0,0,29,'none',URO.blue)+up('M-18-17Q-4-29 11-22','none',URO.powder));
}

const URO_SCENES={
  blood_urine:{
    title:'Blood in urine needs assessment even without pain',
    description:'A urine specimen container with a small red drop sits beside a magnifier and clinical review sheet. The scene represents assessment and does not identify a cause or imply that blood always means cancer.',
    draw:answer=>specimen(93,105,1.12,true)+magnifier(251,110,.82)+clipboard(242,203,.66,answer)+bubbles(64,213,.8)+(answer?uk(76,267,.6):us(76,267,.72))
  },
  testicular_pain:{
    title:'Sudden severe testicular pain needs emergency assessment',
    description:'A restrained schematic of a testicle and cord sits beside an urgent care symbol and clinical review sheet. The anatomy remains still; no twisting, self-treatment or waiting sequence is shown.',
    draw:answer=>ug(81,89,1,up('M62 0C103 18 101 49 75 68C57 81 64 98 71 107','none',URO.blue)+ue(59,142,41,57,URO.white,URO.ink)+up('M41 99Q18 117 24 146Q28 171 45 180','none',URO.powder)+up('M77 88Q107 111 102 143Q101 164 91 177','none',URO.blue))+careSymbol(273,105,.9)+clipboard(246,184,.72,answer)+alertMarker(68,263,.62)
  },
  retention:{
    title:'A complete inability to urinate needs urgent care',
    description:'A bladder symbol with a paused outlet line sits beside a prominent care symbol and clinical review sheet. The image is conceptual and does not diagnose the cause or suggest waiting for the bladder to empty.',
    draw:answer=>bladder(75,77,1.12,{outlet:false})+up('M142 247V265M129 265H155','none',URO.blue)+careSymbol(275,106,.9)+clipboard(247,190,.7,answer)+alertMarker(72,264,.6)
  },
  prostate_size:{
    title:'An enlarged prostate and cancer are different diagnoses',
    description:'A simplified bladder and prostate schematic sits beside a magnifier and clinical review sheet. The prostate is highlighted for discussion, without showing a tumour, scan finding or diagnostic result.',
    draw:answer=>ug(65,76,1,bladder(0,0,1,{outlet:false,fluid:false})+ue(69,134,34,25,URO.yellow,URO.ink)+up('M69 111V180','none',URO.blue)+up('M50 124Q43 133 50 142M88 124Q95 133 88 142','none',URO.powder))+magnifier(257,109,.83)+clipboard(246,202,.7,answer)+(answer?uk(83,271,.59):us(83,271,.7))
  },
  psa:{
    title:'A PSA result is one part of a clinical assessment',
    description:'A laboratory tube sits beside a number-free result sheet and magnifier. The answer highlights clinician review, without showing a PSA cutoff, a cancer diagnosis or an all-clear result.',
    draw:answer=>ug(65,81,1.02,um('uro-sway',up('M13 14V153A22 22 0 0 0 57 153V14Z',URO.white)+up('M18 95Q36 86 52 95V151A17 17 0 0 1 18 151Z',URO.powder,'none')+ur(6,0,58,23,6,URO.blue)+up('M38 47H53M38 66H53M38 85H53','none',URO.powder)))+notebook(169,90,1.02,answer)+magnifier(267,262,.62)
  },
  stones_calcium:{
    title:'Kidney stone prevention depends on the stone and the diet',
    description:'A kidney with a small stone symbol sits beside a glass of milk, a cheese wedge and a review sheet. The answer adds a dietary planning marker. Food calcium is not crossed out and the stone never dissolves.',
    draw:answer=>kidney(58,91,1.12,false,true)+ug(102,166,.7,up('M0-14L17-4L15 12L-3 20L-16 7L-13-8Z',URO.yellow)+up('M-5-7L5 3L-1 12','none',URO.powder))+
      ug(231,87,.8,um('uro-sway',up('M0 0H70L62 126Q35 136 8 126Z',URO.white)+up('M6 39Q35 32 64 39','none',URO.powder)+up('M17 55V107','none',URO.powder)))+
      ug(193,217,.9,up('M0 38L55 0L102 38V66H0Z',URO.yellow)+up('M0 38H102','none',URO.ink)+uc(27,51,5,URO.white,URO.ink)+uc(65,51,6,URO.white,URO.ink)+up('M46 18L57 13','none',URO.white))+clipboard(59,235,.43,answer)
  },
  cranberry:{
    title:'Cranberry products do not treat an existing urinary infection',
    description:'A bowl of cranberries sits beside a bladder symbol and treatment review sheet. The berries sway gently. The answer adds a care-plan marker; the fruit does not remove an infection or act as an antibiotic.',
    draw:answer=>ug(54,127,.98,um('uro-sway',[ [23,46],[48,25],[73,41],[100,26],[121,47],[53,54],[90,55] ].map(([x,y])=>uc(x,y,17,URO.rose,URO.ink)+up('M'+(x-6)+' '+(y-5)+'Q'+(x-2)+' '+(y-10)+' '+(x+4)+' '+(y-7),'none',URO.softRose)).join('')+up('M13 65H137Q127 113 75 113Q23 113 13 65Z',URO.white)+up('M42 102Q75 114 106 102','none',URO.powder)+up('M90 0Q104-25 122-17Q117 6 90 0Z',URO.yellow)))+
      bladder(226,79,.55,{outlet:true,fluid:false})+clipboard(237,206,.69,answer)+bubbles(57,104,.8)
  },
  incontinence:{
    title:'Bladder leakage deserves assessment and support',
    description:'A bladder symbol sits above a supportive curved line beside a diary and small water drops. The answer highlights an individual care plan without promising a cure or recommending fluid restriction.',
    draw:answer=>bladder(67,79,1.01,{outlet:false})+up('M75 243Q137 280 199 243','none',URO.blue)+up('M76 244L72 230M197 244L203 230','none',URO.blue)+notebook(231,142,.72,answer)+ug(257,87,.85,um('uro-float',up('M0-18C-8-7-15 0-15 8A15 15 0 0 0 15 8C15 0 8-7 0-18Z',URO.powder,URO.blue)))
  },
  erections:{
    title:'Erection problems can have physical and emotional causes',
    description:'A heart and a brain are linked to the same clinical review sheet. These symbols represent circulation and emotional factors without diagnosing either cause or depicting sexual activity.',
    draw:answer=>uc(104,125,57,URO.white,URO.powder)+heart(104,105,.83,true)+uc(257,125,57,URO.white,URO.powder)+brain(220,88,.68)+up('M105 191Q106 221 149 237M256 191Q255 221 212 237','none',URO.blue)+clipboard(152,208,.66,answer)+bubbles(177,82,.7)
  },
  vasectomy:{
    title:'Vasectomy does not remove testosterone production or sexual function',
    description:'Two linked rings and a small heart sit beside a follow-up calendar and specimen container. The answer highlights follow-up, without implying that contraception is immediate or that the procedure protects against infections.',
    draw:answer=>ring(107,135,1.2)+ring(162,155,1.2)+heart(135,91,.49,true)+calendar(229,89,.77,answer)+specimen(244,211,.52,false)+up('M94 240Q144 258 193 239','none',URO.powder)+(answer?uk(111,260,.56):us(111,260,.68))
  },
  male_fertility:{
    title:'Fertility assessment can involve both partners',
    description:'Two equal-sized person symbols connect to a shared clinical review sheet. The composition gives both partners equal visual weight and avoids blame or assumptions about the cause of infertility.',
    draw:answer=>person(105,126,1.07)+person(255,126,1.07)+up('M105 185V211Q105 230 139 230M255 185V211Q255 230 221 230','none',URO.blue)+clipboard(151,208,.67,answer)+ug(180,83,.7,uc(0,0,25,URO.yellow,'none')+up('M-10-6H10M-10 6H10','none',URO.blue))
  }
};
export function sceneFor(id,revealed=false){
  const scene=URO_SCENES[id]||URO_SCENES.blood_urine;
  const uid='uro-scene-'+(++uroSerial);
  return '<svg xmlns="http://www.w3.org/2000/svg" class="urology-art" viewBox="0 0 360 340" role="img" aria-labelledby="'+uid+'-title '+uid+'-desc" focusable="false" data-scene="'+ux(id)+'" data-state="'+(revealed?'answer':'myth')+'"><title id="'+uid+'-title">'+ux(scene.title)+'</title><desc id="'+uid+'-desc">'+ux(scene.description)+'</desc>'+backdrop(revealed)+scene.draw(!!revealed)+'</svg>';
}
export function logoUrology({decorative=true}={}){
  const uid='uro-logo-'+(++uroSerial);
  const attrs=decorative?'aria-hidden="true"':'role="img" aria-labelledby="'+uid+'"';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="urology-art urology-logo" viewBox="0 0 100 108" '+attrs+' focusable="false">'+(decorative?'':'<title id="'+uid+'">Kidneys, ready for discovery</title>')+'<ellipse class="uro-logo-shadow" cx="50" cy="97" rx="28" ry="4" fill="'+URO.ink+'" opacity=".13"/><g class="uro-logo-float">'+kidney(13,20,.36,false,false)+kidney(58,20,.36,true,false)+up('M40 50Q45 58 44 75M60 50Q55 58 56 75','none',URO.blue)+up('M42 75Q50 71 58 75Q62 90 50 91Q38 90 42 75Z',URO.white,URO.blue)+us(84,17,.32)+'</g></svg>';
}
export const sceneCSS=[
'.urology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}',
'.urology-art .uro-float,.urology-art .uro-sway,.urology-art .uro-drift,.urology-art .uro-heart,.urology-art .uro-logo-float,.urology-art .uro-logo-shadow{transform-box:fill-box;transform-origin:center}',
'[data-motion="on"] .urology-art .uro-float{animation:uro-soft-float 8.4s ease-in-out -1.1s infinite}',
'[data-motion="on"] .urology-art .uro-sway{animation:uro-soft-sway 8.8s ease-in-out -1.6s infinite;transform-origin:50% 90%}',
'[data-motion="on"] .urology-art .uro-drift{animation:uro-soft-drift 9.6s ease-in-out -2.2s infinite}',
'[data-motion="on"] .urology-art .uro-heart{animation:uro-soft-float 7.8s ease-in-out -.8s infinite}',
'[data-motion="on"] .urology-art .uro-logo-float{animation:uro-logo-float 7.6s ease-in-out infinite}',
'[data-motion="on"] .urology-art .uro-logo-shadow{animation:uro-logo-shadow 7.6s ease-in-out infinite}',
'[data-motion="off"] .urology-art *,.urology-art[data-motion="off"] *{animation:none!important;transition:none!important}',
'@keyframes uro-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes uro-soft-sway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}',
'@keyframes uro-soft-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
'@keyframes uro-logo-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes uro-logo-shadow{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.9)}}',
'@media(prefers-reduced-motion:reduce){.urology-art *{animation:none!important;transition:none!important}}'
].join('\n');
