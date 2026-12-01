/** DigiDr Gastroenterology — original, gently animated educational SVG.
 * These are illustrative metaphors, not diagnostic images or anatomical measurements.
 * No external resources, raster images, automatic audio or flashing effects.
 */
const GUT = Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5',pink:'#f7d5dc',rose:'#d9798d',mint:'#d8ece7'});
let gutSerial=0;
const gx=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gp=(d,fill='none',stroke=GUT.ink,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const gc=(x,y,r,fill=GUT.white,stroke=GUT.ink,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="4" ${extra}/>`;
const ge=(x,y,rx,ry,fill=GUT.white,stroke=GUT.ink,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="4" ${extra}/>`;
const gr=(x,y,w,h,rx,fill=GUT.white,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${GUT.ink}" stroke-width="4" ${extra}/>`;
const gg=(x,y,s,body,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${body}</g>`;
const gm=(cls,body)=>`<g class="${cls}">${body}</g>`;
const gd=(x,y,r,color=GUT.yellow)=>gc(x,y,r,color,'none');
const gstar=(x,y,s=1,color=GUT.blue)=>gg(x,y,s,gp('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',GUT.white,color));

function gutBackdrop(revealed){
  return gc(180,171,129,GUT.ice,'none')+gp('M48 302H313','none',GUT.line)+gd(47,108,7)+gd(302,79,4.5)+gd(310,267,3.5)+gstar(52,267,.65,GUT.powder)+(revealed?gstar(293,120,.7,GUT.blue):'');
}
function stomach(x=57,y=58,s=1){
  return gg(x,y,s,
    gp('M93 8H123V51C123 68 132 81 150 83C173 87 184 110 182 137C178 181 139 215 98 211C74 209 60 196 45 179C35 168 23 163 9 170L0 143C21 132 44 131 65 143C88 158 105 154 108 136C113 114 80 105 83 78Z',GUT.white)+
    gp('M107 21V55C107 77 116 91 141 98C161 104 168 119 161 141','none',GUT.blue)+
    gp('M148 166C130 192 102 197 81 183','none',GUT.powder)+
    gp('M15 150L21 163M30 146L37 164','none',GUT.blue)
  );
}
function bowel(x=63,y=74,s=1){
  return gg(x,y,s,
    gp('M45 14H158C183 14 198 29 198 54V145C198 167 185 180 165 180H145V199H117V154H155C165 154 171 148 171 139V57C171 47 165 41 156 41H48C39 41 33 47 33 57V143C33 154 42 160 53 160H77V187H49C23 187 6 171 6 145V54C6 29 21 14 45 14Z',GUT.white)+
    gp('M23 42L35 48M18 69H32M18 98H32M18 127H32M23 151L36 146M49 174V160M58 15V40M91 15V40M124 15V40M157 15V40M176 41L188 34M173 70H195M173 99H195M173 128H195M169 155L184 164M145 156V179','none',GUT.powder)+
    gp('M64 69H135Q152 69 152 84Q152 98 134 98H78Q60 98 60 112Q60 126 80 126H129Q145 126 145 139','none',GUT.blue)+
    gp('M62 69Q48 69 48 83Q48 97 65 97M80 126Q66 126 66 142Q66 153 85 153H100','none',GUT.blue)
  );
}
function clipboard(x,y,s=.8,mark='check'){
  return gg(x,y,s,gr(0,0,84,113,12)+gr(23,-8,38,18,5,GUT.blue)+
    gp('M17 67H66M17 81H57M17 95H64','none',GUT.powder)+
    (mark==='cross'?gp('M42 24V50M29 37H55','none',GUT.blue):gc(42,36,18,GUT.yellow,'none')+gp('M32 36L39 43L53 28','none',GUT.blue))
  );
}
function calendar(x,y,s=.85,marked=false){
  return gg(x,y,s,gr(0,0,108,108,14)+gp('M0 31H108','none',GUT.blue)+gp('M29-8V12M79-8V12','none',GUT.blue)+
    [22,47,72].map(cx=>[51,75].map(cy=>gd(cx,cy,4,GUT.powder)).join('')).join('')+
    (marked?gc(80,83,17,GUT.yellow,'none')+gp('M72 82L78 88L90 75','none',GUT.blue):gp('M19 95H87','none',GUT.powder))
  );
}
function capsule(x,y,s=1,angle=-25){
  return gg(x,y,s,gm('gut-rock',gr(0,0,37,79,18,GUT.white)+gp('M1 38H36V60Q35 78 18 78Q1 78 1 60Z',GUT.blue)+gp('M10 14V27','none',GUT.powder)),angle);
}
function bottle(x,y,s=1,label='dots'){
  return gg(x,y,s,gm('gut-sway',gr(2,24,70,104,15)+gr(0,0,74,29,9,GUT.blue)+gp('M15 8V20M29 8V20M44 8V20M59 8V20','none',GUT.white)+gr(11,56,52,44,8,GUT.ice)+
    (label==='leaf'?gp('M23 88C17 65 45 66 52 64C51 83 42 98 23 88ZM24 88L44 73','none',GUT.blue):label==='rx'?gp('M24 90V68H34Q48 69 39 80H24M35 81L48 94M38 94L49 81','none',GUT.blue):gd(25,73,4,GUT.blue)+gd(46,79,4,GUT.blue)+gd(31,89,3,GUT.blue))+
    gp('M15 39V47','none',GUT.powder))
  );
}
function waterGlass(x,y,s=1){
  return gg(x,y,s,gp('M3 0H68L59 100Q36 108 12 100Z',GUT.white)+gp('M8 42Q22 35 38 42Q51 48 64 41L58 97Q36 103 13 97Z',GUT.powder,'none')+
    gp('M3 0H68','none',GUT.ink)+gm('gut-bubble',gc(25,70,4,'none',GUT.blue)+gc(45,87,3,'none',GUT.blue))+gp('M15 13L18 29','none',GUT.powder)
  );
}
function drop(x,y,s=1,color=GUT.rose){
  return gg(x,y,s,gp('M0-24C-8-10-18 1-18 12C-18 37 18 37 18 12C18 1 8-10 0-24Z',color)+gp('M-8 9Q-12 20-4 23','none',GUT.white));
}
function magnifier(x,y,s=1){
  return gg(x,y,s,gm('gut-float',gc(0,0,32,GUT.white,GUT.blue)+gp('M23 24L53 54','none',GUT.ink)+gp('M28 31L49 53','none',GUT.blue)+gp('M-16-13Q-8-22 4-20','none',GUT.powder)));
}
function shield(x,y,s=1){
  return gg(x,y,s,gp('M0-28Q18-22 31-20V6Q29 28 0 44Q-29 28-31 6V-20Q-17-22 0-28Z',GUT.white,GUT.blue)+gp('M-13 5L-3 15L16-7','none',GUT.blue));
}
function wheat(x,y,s=1){
  return gg(x,y,s,gm('gut-sway',gp('M0 105V-4','none',GUT.ink)+
    [-1,1].map(side=>[14,39,64].map(cy=>gp(`M0 ${cy+21}Q${side*30} ${cy+18} ${side*28} ${cy-8}Q${side*7} ${cy-6} 0 ${cy+21}Z`,GUT.yellow)).join('')).join('')+
    gp('M0 18Q-16-1 0-23Q16-1 0 18Z',GUT.yellow)), -6);
}

const GUT_SCENES={
  ulcers:{
    title:'Ulcers need a closer look at their cause',
    description:'A stomach sits beside a gently swaying pepper and medicine capsule. A microbe inside a separate examination bubble appears in the answer. The pepper is not shown causing an ulcer.',
    draw:revealed=>stomach(43,57,.99)+gg(253,176,.93,gm('gut-sway',gp('M2 8C29-6 62 1 55 31C44 64 20 86-12 94C8 75 9 51 2 8Z',GUT.yellow)+gp('M4 9Q-1-5 9-17L21-17M2 8Q27 3 37 12','none',GUT.blue)))+capsule(77,243,.62,62)+
      (revealed?gg(277,97,1,gc(0,0,32,GUT.white,GUT.blue)+gp('M-14 3Q-6-15 8-10Q22-5 8 10Q-1 18-14 3Z',GUT.powder)+gp('M-12-4L-20-10M0-12V-20M11-4L22-8M7 12L12 21M-8 11L-13 19','none',GUT.blue)):gstar(282,98,1))
  },
  reflux:{
    title:'Recurring heartburn deserves attention',
    description:'A stomach with an outlined oesophagus sits beside an antacid bottle and a clock. The answer adds a clinical review symbol rather than presenting symptom relief as proof of safety.',
    draw:revealed=>stomach(45,57,1)+bottle(255,165,.7,'dots')+gg(276,97,.9,gm('gut-rock',gc(0,0,29,GUT.white)+gp('M0-16V1L12 9','none',GUT.blue)+gd(0,1,3,GUT.yellow)))+
      gm('gut-bubble',gc(151,141,5,'none',GUT.blue)+gc(154,121,3,'none',GUT.blue))+
      (revealed?gg(81,261,.68,shield(0,0,1)):gstar(80,261,.8))
  },
  bleeding:{
    title:'Blood in stool needs proper assessment',
    description:'A simplified bowel and a small separate blood-drop symbol sit beside a clinical assessment sheet. The drawing does not diagnose a cause or imply that bleeding always means cancer.',
    draw:revealed=>bowel(48,73,.98)+gg(286,104,1,gc(0,0,31,GUT.white)+drop(0,-2,.64))+clipboard(265,202,.7,revealed?'cross':'check')+
      (revealed?magnifier(92,260,.65):gstar(82,275,.75))
  },
  liver:{
    title:'Liver health involves more than alcohol',
    description:'A stylized liver sits beside a water glass. The answer adds a metabolic assessment meter, representing risk factors beyond alcohol without diagnosing disease from appearance.',
    draw:revealed=>gg(43,99,1.12,gm('gut-breathe',gp('M13 43C37 8 86-5 141 5C169 10 193 27 207 48C190 57 172 72 151 96C133 117 116 121 99 108C78 121 45 126 18 107C-3 92-5 65 13 43Z',GUT.white)+gp('M104 10Q111 48 99 108M113 42Q158 31 194 47','none',GUT.blue)+gp('M26 47Q50 24 79 23','none',GUT.powder)))+waterGlass(263,202,.7)+
      (revealed?gg(68,225,.65,gm('gut-float',gr(0,0,66,99,13,GUT.blue)+gr(9,13,48,37,6)+gp('M21 26H44M21 35H37','none',GUT.powder)+gc(33,70,9,GUT.white,'none'))):gstar(77,261,.9))
  },
  screening:{
    title:'Screening can begin before symptoms',
    description:'A bowel model, a checkup calendar and a curved examination scope represent planned colorectal screening. The answer highlights a closer examination without showing an assumed diagnosis.',
    draw:revealed=>bowel(48,79,.94)+calendar(256,164,.67,revealed)+gp('M63 257C16 268 24 196 51 190','none',GUT.blue)+gg(48,182,.65,gr(0,0,29,18,7,GUT.blue)+gd(21,9,3,GUT.yellow))+
      (revealed?magnifier(280,98,.82):gg(280,97,1,gc(0,0,26,GUT.yellow,'none')+gp('M-11 0H11M0-11V11','none',GUT.blue)))
  },
  gluten:{
    title:'Diet changes can affect coeliac testing',
    description:'A wheat stem, a bread slice and a laboratory tube appear together. The answer adds a review checklist to represent planning testing with a clinician, not a self-directed gluten challenge.',
    draw:revealed=>wheat(108,97,1.15)+gg(181,179,1,gm('gut-rock',gp('M0 18C-14 10-7-17 20-18H83C109-16 113 8 99 18V91H0Z',GUT.white)+gp('M10 24C0 14 7-7 25-7H79C96-7 104 13 88 24V80H10Z',GUT.yellow)+gd(36,30,3,GUT.powder)+gd(65,49,3,GUT.powder)+gd(33,65,3,GUT.powder)))+
      gg(250,63,.85,gm('gut-float',gr(0,0,40,18,5,GUT.blue)+gp('M7 18V103Q20 123 33 103V18',GUT.white)+gp('M8 68Q20 62 32 68V101Q21 114 8 101Z',GUT.powder,'none')+gp('M14 36H23M14 50H23','none',GUT.blue)))+
      (revealed?clipboard(43,233,.55):gstar(59,255,.9))
  },
  ibs:{
    title:'The gut and brain communicate',
    description:'A simplified brain and bowel are joined by two gentle signal paths. A clinical checklist appears on reveal. The illustration represents a real gut-brain interaction, not imaginary symptoms.',
    draw:revealed=>bowel(58,131,.83)+gg(95,45,.87,gm('gut-breathe',gp('M59 11C43-4 17 7 19 25C-2 27-9 48 4 63C-5 83 11 99 30 96C39 111 57 108 66 96C78 108 97 109 107 96C131 100 144 81 133 63C146 45 135 27 115 25C113 6 82-4 67 11Z',GUT.white)+gp('M66 13V94M24 27Q47 21 45 44M19 57Q41 45 51 62M32 95Q23 77 45 76M108 28Q82 25 86 47M117 59Q94 47 83 64M106 95Q117 78 92 77','none',GUT.blue)))+
      gm('gut-signal',gp('M67 96Q24 125 43 172M256 177Q285 120 239 96','none',GUT.powder,'stroke-dasharray="4 9"'))+
      (revealed?clipboard(257,183,.64):gstar(282,204,.9))
  },
  probiotics:{
    title:'Probiotics have specific uses',
    description:'A probiotic bottle, a simplified bowel and a research sheet represent a condition-specific choice. Different microbe shapes appear on reveal without showing a universal cure.',
    draw:revealed=>bowel(38,87,.84)+bottle(252,162,.86,'dots')+clipboard(250,54,.61,revealed?'check':'cross')+
      (revealed?gg(151,270,.75,gm('gut-float',gc(-30,0,15,GUT.powder,GUT.blue)+gp('M8-10Q25-21 37-6Q42 7 28 14Q10 20 8-10Z',GUT.yellow,GUT.blue)+gd(-34,-3,2,GUT.blue)+gd(25,1,3,GUT.blue))):capsule(108,261,.55,72))
  },
  detox:{
    title:'A gut does not need a marketed toxin flush',
    description:'A bowel model, a leaf-labelled product bottle and a water glass illustrate a detox claim. The answer adds an evidence-review sheet. No toxins are depicted washing out of the bowel.',
    draw:revealed=>bowel(44,80,.93)+bottle(266,155,.7,'leaf')+waterGlass(76,239,.55)+
      (revealed?clipboard(258,55,.64,'check'):gg(281,95,1,gc(0,0,26,GUT.yellow,'none')+gp('M-8-7Q-1-16 8-8Q13-1 3 5V10M3 17V18','none',GUT.blue)))
  },
  bowels:{
    title:'Bowel habits vary between people',
    description:'A bowel model appears with a calendar and a gently rocking clock. The answer highlights a personal pattern rather than a daily deadline. No toxin buildup is illustrated.',
    draw:revealed=>bowel(41,82,.92)+calendar(255,184,.72,revealed)+gg(279,96,.95,gm('gut-rock',gc(0,0,31,GUT.white)+gp('M0-17V1L13 10','none',GUT.blue)+gd(0,1,3,GUT.yellow)))+
      (revealed?gg(93,278,.7,shield(0,0,.8)):gstar(82,278,.8))
  },
  antibiotics:{
    title:'Diarrhoea treatment depends on its cause',
    description:'A stomach, antibiotic capsule and hydration glass illustrate different parts of care. The answer adds a clinical assessment sheet. The capsule is never shown as a universal cure.',
    draw:revealed=>stomach(43,58,.99)+capsule(269,142,.9,-23)+waterGlass(245,224,.73)+gm('gut-bubble',gc(77,98,7,'none',GUT.blue)+gc(66,121,4,'none',GUT.powder))+
      (revealed?clipboard(47,232,.56,'cross'):gstar(62,266,.85))
  }
};

export function sceneFor(id,revealed=false){
  const scene=GUT_SCENES[id]||GUT_SCENES.ulcers;
  const uid=`gut-scene-${++gutSerial}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="gastroenterology-art" viewBox="0 0 360 340" role="img" aria-labelledby="${uid}-title ${uid}-desc" focusable="false" data-scene="${gx(id)}" data-state="${revealed?'answer':'myth'}"><title id="${uid}-title">${gx(scene.title)}</title><desc id="${uid}-desc">${gx(scene.description)}</desc>${gutBackdrop(revealed)}${scene.draw(!!revealed)}</svg>`;
}
export function logoGut({decorative=true}={}){
  const uid=`gut-logo-${++gutSerial}`;
  const attrs=decorative?'aria-hidden="true"':`role="img" aria-labelledby="${uid}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="gastroenterology-art gastroenterology-logo" viewBox="0 0 100 108" ${attrs} focusable="false">${decorative?'':`<title id="${uid}">A stomach, ready for discovery</title>`}<ellipse class="gut-logo-shadow" cx="50" cy="96" rx="27" ry="4" fill="${GUT.ink}" opacity=".13"/><g class="gut-logo-float">${stomach(15,7,.37)}${gm('gut-bubble',gc(23,31,4,'none',GUT.blue)+gc(29,17,2.5,GUT.white,'none'))}${gstar(78,22,.35,GUT.blue)}</g></svg>`;
}
export const sceneCSS=`
.gastroenterology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}
.gastroenterology-art .gut-float,.gastroenterology-art .gut-rock,.gastroenterology-art .gut-sway,.gastroenterology-art .gut-breathe,.gastroenterology-art .gut-bubble,.gastroenterology-art .gut-signal,.gastroenterology-art .gut-logo-float,.gastroenterology-art .gut-logo-shadow{transform-box:fill-box;transform-origin:center}
[data-motion="on"] .gastroenterology-art .gut-float{animation:gut-soft-float 5.8s ease-in-out -1.1s infinite}
[data-motion="on"] .gastroenterology-art .gut-rock{animation:gut-soft-rock 6.3s ease-in-out -1.6s infinite}
[data-motion="on"] .gastroenterology-art .gut-sway{animation:gut-soft-rock 6.7s ease-in-out -.7s infinite;transform-origin:50% 90%}
[data-motion="on"] .gastroenterology-art .gut-breathe{animation:gut-soft-breathe 7.3s ease-in-out -1.3s infinite}
[data-motion="on"] .gastroenterology-art .gut-bubble{animation:gut-bubble-rise 6.4s ease-in-out -1.8s infinite}
[data-motion="on"] .gastroenterology-art .gut-signal{animation:gut-signal-drift 8s linear infinite}
[data-motion="on"] .gastroenterology-art .gut-logo-float{animation:gut-logo-bob 4.5s ease-in-out infinite}
[data-motion="on"] .gastroenterology-art .gut-logo-shadow{animation:gut-logo-shadow 4.5s ease-in-out infinite}
[data-motion="off"] .gastroenterology-art *,.gastroenterology-art[data-motion="off"] *{animation:none!important;transition:none!important}
@keyframes gut-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes gut-soft-rock{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
@keyframes gut-soft-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.016)}}
@keyframes gut-bubble-rise{0%,100%{transform:translateY(1px);opacity:.8}50%{transform:translateY(-7px);opacity:1}}
@keyframes gut-signal-drift{from{stroke-dashoffset:0}to{stroke-dashoffset:-26}}
@keyframes gut-logo-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes gut-logo-shadow{0%,100%{transform:scaleX(1);opacity:.13}50%{transform:scaleX(.8);opacity:.08}}
@media(prefers-reduced-motion:reduce){.gastroenterology-art *{animation:none!important;transition:none!important}}
`;
