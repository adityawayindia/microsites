/** DigiDr Ophthalmology — original SVG educational illustrations.
 * Illustrative metaphors, not diagnostic images or anatomical measurements.
 * Host supplies dimensions and [data-motion]. No network or raster assets.
 */
const OPH = Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5',pink:'#f7cbd4',rose:'#e99cae',mint:'#d6eee7'});
let ophSerial = 0;
const ox = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const op = (d,fill='none',stroke=OPH.ink,extra='') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const oc = (x,y,r,fill=OPH.white,stroke=OPH.ink,extra='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="4" ${extra}/>`;
const oe = (x,y,rx,ry,fill=OPH.white,stroke=OPH.ink,extra='') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="4" ${extra}/>`;
const or = (x,y,w,h,rx,fill=OPH.white,extra='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${OPH.ink}" stroke-width="4" ${extra}/>`;
const og = (x,y,s,body,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${body}</g>`;
const om = (cls,body) => `<g class="${cls}">${body}</g>`;
const od = (x,y,r,color=OPH.yellow) => oc(x,y,r,color,'none');
const star = (x,y,s=1,color=OPH.blue) => og(x,y,s,op('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',OPH.white,color));

function backdrop(revealed) {
  return oc(180,168,129,OPH.ice,'none') +
    op('M49 302H314','none',OPH.line) +
    od(52,100,7) + od(302,74,4.5) + od(312,259,3.5) +
    star(54,265,.65,OPH.powder) +
    (revealed ? star(287,105,.75,OPH.blue) : '');
}

function frontEye(x=50,y=103,s=1,options={}) {
  const iris=options.iris||OPH.blue;
  return og(x,y,s,
    om('oph-eye-blink',op('M0 65C44-6 132-6 180 65C135 133 46 133 0 65Z',OPH.white) +
    oc(90,65,37,iris)+oc(90,65,19,OPH.ink,'none')+od(78,52,8,OPH.white)+od(103,79,4,OPH.powder) +
    op('M9 56C52-4 129-4 172 56','none',OPH.ink)) +
    (options.tears ? om('oph-drop',op('M158 101C153 111 147 119 147 125C147 140 169 140 169 125C169 119 163 111 158 101Z',OPH.powder,OPH.blue)) : '')
  );
}

function specs(x=75,y=163,s=1,angle=0) {
  return og(x,y,s,om('oph-rock',
    or(0,0,74,56,20,OPH.white)+or(92,0,74,56,20,OPH.white)+
    op('M74 17Q83 9 92 17M0 18L-12 14M166 18L178 14','none',OPH.blue)+
    op('M12 15H29M12 25H22M104 15H121M104 25H114','none',OPH.powder)+
    op('M3 1H69M97 1H163','none',OPH.blue)
  ),angle);
}

function chart(x,y,s=.8,marked=false) {
  return og(x,y,s,or(0,0,91,121,12)+or(25,-8,41,17,5,OPH.blue)+
    op('M29 24V58H56M29 24H56M29 41H49','none',OPH.ink)+
    op('M20 79H33M20 79V95M20 87H30M20 95H33M47 79H58M47 79V95M47 87H55M47 95H58M69 79H77M69 79V95','none',OPH.blue)+
    (marked ? og(66,111,.55,oc(0,0,23,OPH.yellow,'none')+op('M-11 0L-3 8L12-9','none',OPH.blue)) : '')
  );
}

function clipboard(x,y,s=.85,kind='check') {
  return og(x,y,s,or(0,0,84,115,12)+or(23,-8,38,18,5,OPH.blue)+
    op('M17 68H68M17 82H60M17 96H65','none',OPH.powder)+
    (kind==='cross' ? op('M42 25V51M29 38H55','none',OPH.blue) : oc(42,36,18,OPH.yellow,'none')+op('M33 36L40 43L53 28','none',OPH.blue))
  );
}

function bottle(x,y,s=1,angle=0,rx=false) {
  return og(x,y,s,om('oph-sway',
    or(7,30,59,94,13)+or(14,13,45,22,6,OPH.blue)+
    op('M25 13V1H48V13',OPH.white)+or(15,62,43,35,6,OPH.ice)+
    (rx ? op('M27 87V71H34Q43 72 38 79H27M34 79L45 91M37 91L46 81','none',OPH.blue) : op('M37 69C33 77 29 80 29 85C29 96 45 96 45 85C45 80 41 77 37 69Z',OPH.blue,'none'))+
    op('M19 43V54','none',OPH.powder)
  ),angle);
}

function cutawayEye(x,y,s=1,{lensCloud=false,retina=false,detached=false}={}) {
  return og(x,y,s,
    op('M36 31C67-7 151-8 183 43C217 95 190 162 136 180C91 195 44 172 27 132C7 122 1 96 8 74C11 57 20 43 36 31Z',OPH.white)+
    op('M46 34C79 3 147 9 174 51C203 95 182 152 134 166C96 178 60 159 44 134','none',retina?OPH.rose:OPH.powder)+
    op('M34 46C17 75 17 107 34 135','none',OPH.blue)+
    oe(50,90,18,40,lensCloud?OPH.powder:OPH.ice,OPH.blue)+
    (lensCloud ? oc(49,73,10,OPH.white,'none')+oc(43,91,12,OPH.white,'none')+oc(54,106,9,OPH.white,'none') : op('M48 64Q38 88 47 112','none',OPH.white))+
    (retina ? op('M177 90L145 79L122 59M145 79L128 94L105 100M161 85L149 109L137 132M137 132L116 140M149 109L166 123M149 70L156 47','none',OPH.blue) : '')+
    (detached ? op('M164 31Q145 48 152 65Q166 70 180 61','none',OPH.rose) : '')+
    op('M188 85L212 84L215 108L188 108',OPH.yellow)+
    op('M196 92L215 91M196 100L215 99','none',OPH.ink)
  );
}

const OPH_SCENES = {
  glasses: {
    title:'Glasses help focus light',
    description:'An eye, spectacle lenses, and an eye chart. The answer adds a clear focus target; glasses are optical aids.',
    draw:revealed => frontEye(57,61,1.08)+specs(66,177,1.08,-3)+chart(260,159,.65,revealed)+
      om('oph-drift',op('M38 155L56 151M39 171H57M41 187L58 192','none',OPH.blue))+
      (revealed ? oc(157,132,49,'none',OPH.yellow)+op('M150 124L156 131L169 117','none',OPH.yellow) : '')
  },
  screens: {
    title:'Screens, blinking, and comfortable breaks',
    description:'A blue computer screen and a gently blinking eye, with a pause symbol after the reveal. This is an illustration of screen comfort, not retinal damage.',
    draw:revealed => og(55,83,1,or(0,0,189,132,17,OPH.blue)+or(10,10,169,104,9)+op('M78 132V151H111V132M53 153H136','none',OPH.ink)+op('M24 29H76M24 43H59','none',OPH.powder)+od(95,123,3,OPH.yellow))+
      frontEye(151,173,.89)+
      om('oph-float',og(253,68,1,oc(0,0,28,OPH.yellow,'none')+(revealed ? op('M-8-10V10M8-10V10','none',OPH.blue) : op('M-10 0H10M0-10V10','none',OPH.blue))))+
      op('M68 226H103M64 239H94','none',OPH.powder)
  },
  exercises: {
    title:'Eye exercises and prescription lenses',
    description:'An eye follows a gentle dashed route above spectacles. A clinical eye chart appears with the answer; exercise does not erase a refractive prescription.',
    draw:revealed => frontEye(77,71,1.05)+
      op('M51 137C37 52 258 37 294 135','none',OPH.blue,'stroke-dasharray="5 11"')+
      op('M280 126L294 138L301 120','none',OPH.blue)+
      om('oph-drift',od(65,96,9,OPH.yellow))+specs(65,217,1.03,3)+
      (revealed ? chart(253,168,.62,true) : og(275,204,1,oc(0,0,26,OPH.yellow,'none')+op('M0-13V1L10 8','none',OPH.blue)))
  },
  glaucoma: {
    title:'An eye examination can find silent disease',
    description:'An eye sits beside an examination gauge and a visual-field grid. The illustration emphasizes testing, not a self-diagnosis or restoration of lost sight.',
    draw:revealed => frontEye(45,95,.97)+
      og(244,119,1,oc(0,0,49,OPH.white)+op('M-34 0A34 34 0 0 1 34 0','none',OPH.blue)+op('M-33 0H-24M-24-24L-18-18M0-34V-25M24-24L18-18M33 0H24','none',OPH.ink)+om('oph-gauge',op('M0 5L18-19','none',OPH.blue))+od(0,5,6,OPH.yellow)+or(-25,49,50,19,6,OPH.blue))+
      og(79,223,.9,or(0,0,105,64,9)+op('M14 21H91M14 42H91M35 10V54M70 10V54','none',OPH.powder)+od(53,32,5,OPH.blue))+
      (revealed ? clipboard(239,211,.62,'cross') : od(288,247,11,OPH.yellow))
  },
  cataracts: {
    title:'A cloudy lens needs the right assessment',
    description:'A simplified cloudy lens inside an eye is paired with a drop bottle. The answer adds a surgical-care instrument and clinical check; the lens never magically clears.',
    draw:revealed => cutawayEye(43,80,1.05,{lensCloud:true})+
      bottle(274,172,.64,-8)+
      (revealed ? og(240,74,1,om('oph-float',op('M0 51L43 8L52 17L9 60Z',OPH.blue)+op('M43 8L57-2L62 3L52 17',OPH.yellow)+op('M4 47L13 56','none',OPH.white))) : og(275,102,1,oc(0,0,25,OPH.yellow,'none')+op('M-7-8Q-1-16 7-9Q13-2 2 4V9M2 16V17','none',OPH.blue)))
  },
  diabetes: {
    title:'Clear vision does not reveal every retinal change',
    description:'Retinal blood vessels are visible inside a simplified eye beside a glucose meter. The answer adds a clinical examination checklist.',
    draw:revealed => cutawayEye(40,80,1.03,{retina:true})+
      og(260,160,.87,om('oph-float',or(0,0,71,118,15,OPH.blue)+or(9,15,53,48,7)+op('M22 27V49M32 27V49M44 27V49','none',OPH.powder)+oc(36,83,11,OPH.white,'none')+op('M23 118V142H49V118',OPH.white)+op('M27 132H45','none',OPH.yellow)))+
      (revealed ? clipboard(223,49,.57,'check') : od(262,67,11,OPH.yellow))
  },
  contacts: {
    title:'Comfort is not an overnight safety check',
    description:'A contact lens floats above its storage case beneath a moon. The revealed scene adds a caution symbol; overnight wear can increase infection risk.',
    draw:revealed => frontEye(56,84,.96)+
      og(55,217,1,or(0,15,177,51,18,OPH.powder)+oc(45,33,34,OPH.white)+oc(133,33,34,OPH.white)+oe(45,28,26,12,OPH.ice,OPH.blue)+oe(133,28,26,12,OPH.ice,OPH.blue))+
      og(256,181,1,om('oph-lens',op('M-33 0Q0 43 33 0Q0 16-33 0Z',OPH.powder,OPH.blue)+oe(0,0,33,11,'none',OPH.blue)))+
      og(264,77,.95,om('oph-rock',op('M12-30C-32-35-47 14-15 36C11 53 39 32 37 10C13 23-3-1 12-30Z',OPH.yellow)))+
      (revealed ? og(281,268,.65,op('M0-24L27 23H-27Z',OPH.yellow)+op('M0-8V5M0 13V14','none',OPH.ink)) : star(302,146,.6))
  },
  retina: {
    title:'New flashes and floaters deserve prompt attention',
    description:'A simplified retinal edge, several floating specks, and a static light symbol. A clinical urgency symbol appears on reveal; nothing in this scene flashes.',
    draw:revealed => cutawayEye(41,82,1.04,{retina:true,detached:true})+
      om('oph-specks',oc(112,134,4,OPH.powder,'none')+op('M135 144Q146 149 136 160','none',OPH.blue)+oc(129,190,5,OPH.powder,'none'))+
      og(284,94,.9,op('M4-30L-19 4H-1L-8 31L23-6H4Z',OPH.yellow))+
      (revealed ? clipboard(261,204,.72,'cross') : og(280,243,1,oc(0,0,28,OPH.white)+op('M0-15V1L12 9','none',OPH.blue)))
  },
  steroid: {
    title:'Eye medicines need the right diagnosis',
    description:'A prescription-marked eye-drop bottle stands beside an eye and a prescription sheet. The answer highlights clinical review instead of reusing leftover medicine.',
    draw:revealed => frontEye(39,86,.96,{tears:true})+bottle(229,103,1.08,6,true)+
      og(90,223,.85,or(0,0,109,64,10,OPH.white)+op('M15 18V45H27Q42 44 39 33Q36 28 15 30M29 31L48 48M37 48L49 33','none',OPH.blue)+op('M65 22H92M65 35H86M65 47H92','none',OPH.powder))+
      (revealed ? og(282,263,.8,oc(0,0,25,OPH.yellow,'none')+op('M-12 0L-3 9L13-10','none',OPH.blue)) : star(286,68,.7))
  },
  lasik: {
    title:'Corneal correction and future vision needs',
    description:'A simplified eye with a corneal treatment beam sits above a reading book. Spectacles remain in the answer illustration because future glasses may still be needed.',
    draw:revealed => cutawayEye(70,57,.92)+
      og(36,59,.85,om('oph-float',or(0,0,36,58,8,OPH.blue)+op('M12 58L10 75H27L25 58',OPH.white)))+
      op('M55 124L101 145M55 124L97 157','none',OPH.blue,'stroke-dasharray="4 7"')+
      og(67,239,.95,op('M0 3Q40-10 83 7Q124-10 166 3V51Q122 38 83 54Q40 39 0 51Z',OPH.white)+op('M83 7V54M15 17L60 20M15 28L59 31M103 20L149 17M103 31L149 28','none',OPH.powder))+
      (revealed ? specs(228,213,.56,-7) : oc(280,245,19,OPH.yellow,'none'))
  },
  amblyopia: {
    title:'Childhood vision develops with timely care',
    description:'A pair of eyes, child-sized spectacle frames, and an eye chart. One illustrated treatment patch appears after the answer; treatment must be individualized by a clinician.',
    draw:revealed => frontEye(50,92,.66)+frontEye(191,92,.66)+
      og(61,184,1,or(0,0,98,72,27)+or(125,0,98,72,27)+op('M98 19Q111 9 125 19M0 18L-10 14M223 18L233 14','none',OPH.blue)+op('M11 3H87M136 3H212','none',OPH.blue)+
        (revealed ? op('M136 12H208V44Q174 79 138 44Z',OPH.powder)+op('M152 28H190M153 41H188','none',OPH.blue) : op('M14 17H33M138 17H156','none',OPH.powder)))+
      chart(151,46,.55,revealed)+
      (revealed ? star(304,285,.65,OPH.blue) : od(51,279,6,OPH.yellow))
  }
};

export function sceneFor(id, revealed=false) {
  const scene=OPH_SCENES[id]||OPH_SCENES.glasses;
  const uid=`oph-scene-${++ophSerial}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ophthalmology-art" viewBox="0 0 360 340" role="img" aria-labelledby="${uid}-title ${uid}-desc" focusable="false" data-scene="${ox(id)}" data-state="${revealed?'answer':'myth'}"><title id="${uid}-title">${ox(scene.title)}</title><desc id="${uid}-desc">${ox(scene.description)}</desc>${backdrop(revealed)}${scene.draw(!!revealed)}</svg>`;
}

export function logoEye({decorative=true}={}) {
  const uid=`oph-logo-${++ophSerial}`;
  const attrs=decorative?'aria-hidden="true"':`role="img" aria-labelledby="${uid}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ophthalmology-art ophthalmology-eye-logo" viewBox="0 0 100 108" ${attrs} focusable="false">${decorative?'':`<title id="${uid}">An eye, curious to discover</title>`}<ellipse class="oph-logo-shadow" cx="50" cy="91" rx="29" ry="4" fill="${OPH.ink}" opacity=".13"/><g class="oph-logo-float">${frontEye(8,15,.47)}${star(82,24,.42,OPH.blue)}${od(21,26,3.5,OPH.white)}</g></svg>`;
}

export const sceneCSS = `
.ophthalmology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}
.ophthalmology-art .oph-eye-blink,.ophthalmology-art .oph-float,.ophthalmology-art .oph-rock,.ophthalmology-art .oph-sway,.ophthalmology-art .oph-drop,.ophthalmology-art .oph-drift,.ophthalmology-art .oph-lens,.ophthalmology-art .oph-specks,.ophthalmology-art .oph-logo-float,.ophthalmology-art .oph-logo-shadow,.ophthalmology-art .oph-gauge{transform-box:fill-box;transform-origin:center}
[data-motion="on"] .ophthalmology-art .oph-eye-blink{animation:oph-gentle-blink 7s ease-in-out -2s infinite}
[data-motion="on"] .ophthalmology-art .oph-float{animation:oph-gentle-float 5.8s ease-in-out -1.3s infinite}
[data-motion="on"] .ophthalmology-art .oph-rock{animation:oph-gentle-rock 6.5s ease-in-out -1.7s infinite}
[data-motion="on"] .ophthalmology-art .oph-sway{animation:oph-gentle-rock 6.2s ease-in-out -.8s infinite;transform-origin:50% 88%}
[data-motion="on"] .ophthalmology-art .oph-drop{animation:oph-drop-rise 5.8s ease-in-out -1.5s infinite}
[data-motion="on"] .ophthalmology-art .oph-drift{animation:oph-slow-drift 7s ease-in-out -2.3s infinite}
[data-motion="on"] .ophthalmology-art .oph-lens{animation:oph-gentle-float 5s ease-in-out -1.1s infinite}
[data-motion="on"] .ophthalmology-art .oph-specks{animation:oph-slow-drift 8.5s ease-in-out -2.1s infinite}
[data-motion="on"] .ophthalmology-art .oph-gauge{animation:oph-gauge-settle 7s ease-in-out -1.8s infinite;transform-origin:50% 88%}
[data-motion="on"] .ophthalmology-art .oph-logo-float{animation:oph-logo-bob 4.3s ease-in-out infinite}
[data-motion="on"] .ophthalmology-art .oph-logo-shadow{animation:oph-logo-shadow 4.3s ease-in-out infinite}
[data-motion="off"] .ophthalmology-art *, .ophthalmology-art[data-motion="off"] *{animation:none!important;transition:none!important}
@keyframes oph-gentle-blink{0%,41%,45%,100%{transform:scaleY(1)}43%{transform:scaleY(.12)}}
@keyframes oph-gentle-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes oph-gentle-rock{0%,100%{transform:rotate(-1.7deg)}50%{transform:rotate(1.7deg)}}
@keyframes oph-drop-rise{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes oph-slow-drift{0%,100%{transform:translate(0,0)}50%{transform:translate(4px,-3px)}}
@keyframes oph-gauge-settle{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes oph-logo-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes oph-logo-shadow{0%,100%{transform:scaleX(1);opacity:.13}50%{transform:scaleX(.8);opacity:.08}}
@media(prefers-reduced-motion:reduce){.ophthalmology-art *{animation:none!important;transition:none!important}}
`;
