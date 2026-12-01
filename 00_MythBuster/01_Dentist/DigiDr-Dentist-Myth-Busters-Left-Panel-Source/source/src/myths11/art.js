/* Original Smile Lab SVG illustrations. The host owns motion and reduced-motion preferences. */
(function () {
  'use strict';
  let serial = 0;
  const C = {ink:'#111E35',blue:'#2458F6',yellow:'#FFD84D',ice:'#EDF2FF',white:'#FFFFFF',soft:'#DCE6F6'};
  const toothD = 'M50 17C29 1 4 8 6 34C8 57 21 73 22 96C23 115 27 135 35 135C43 135 40 91 52 90C64 89 61 135 70 135C79 135 83 115 84 96C85 74 96 58 99 35C102 8 77 0 57 16C54 18 53 19 50 17Z';
  const path=(d,fill='none',stroke=C.ink,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const rect=(x,y,w,h,r,fill=C.white,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="3" ${extra}/>`;
  const circle=(x,y,r,fill=C.white,stroke=C.ink,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" ${extra}/>`;
  const group=(x,y,s,body,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${body}</g>`;
  const float=body=>`<g data-sl-motion="float">${body}</g>`;
  const sway=body=>`<g data-sl-motion="sway">${body}</g>`;
  const tooth=(x,y,s=1,inside='')=>group(x,y,s,path(toothD,C.white)+path('M38 26Q51 34 65 25', 'none', C.blue)+inside);
  const bubble=(x,y,r=5)=>circle(x,y,r,'none',C.blue,'data-sl-motion="bubble"');
  const spark=(x,y,s=1)=>group(x,y,s,`<g data-sl-motion="sparkle">${path('M0-11Q0-2 11 0Q2 0 0 11Q0 2-11 0Q-2 0 0-11Z',C.white,C.blue)}</g>`);
  const flecks=(x,y)=>group(x,y,1,float(circle(0,0,5,C.yellow,'none'))+bubble(20,21,4)+circle(-18,27,3,C.blue,'none'));
  const brush=(x,y,s=1,angle=16)=>group(x,y,s,sway(rect(9,39,17,109,8.5,C.blue)+rect(0,2,35,53,11,C.white)+path('M9 14V41M17.5 14V41M26 14V41','none',C.blue)+path('M17 100V128','none',C.white)),angle);
  const lemon=(x,y,s=1,angle=0)=>group(x,y,s,sway(path('M-39 0A39 39 0 0 1 39 0Z',C.yellow)+path('M-28-2A28 28 0 0 1 28-2','none',C.white)+path('M0-3V-26M-4-3L-22-19M4-3L22-19','none',C.ink)),angle);
  const cup=(x,y,s=1)=>group(x,y,s,path('M5 22H78L69 129Q42 138 15 129Z',C.white)+path('M10 60Q25 50 43 59Q61 67 74 59L67 125Q42 132 18 125Z','#CBD7FF','none')+bubble(28,86,4)+bubble(48,111,5)+bubble(59,77,3)+path('M5 22Q42 29 78 22M47 96L58 3H77'));
  const gum=(x,y,s=1)=>group(x,y,s,path('M-14 0Q17-16 39 0Q60 13 82 0Q108-17 130 0V24H-14Z',C.ice,C.blue));
  const smallHeart=(x,y,s=1)=>group(x,y,s,float(path('M0 19C-4 13-22 4-22-8C-22-23-6-25 0-13C6-25 22-23 22-8C22 4 4 13 0 19Z',C.yellow)));
  const crown=(x,y,s=1)=>group(x,y,s,path('M3 32C-3 11 10-4 28 4C39 10 43 10 54 4C72-4 85 11 79 32L73 59Q42 69 8 59Z',C.white)+path('M24 17Q41 26 58 17','none',C.blue)+path('M9 53Q41 62 74 53','none',C.blue));
  const screw=(x,y,s=1)=>group(x,y,s,path('M14 0H44V15L40 90L29 111L18 90Z',C.soft)+path('M11 19L46 10M12 36L45 27M13 53L44 44M14 70L43 61M16 87L42 78','none',C.blue));
  const roundCard=(x,y,body,angle=0)=>group(x,y,1,rect(0,0,74,66,16,C.white)+body,angle);
  const scenes={
    cleaning:()=>`${tooth(139,53,1.2)}${brush(286,47,.98,19)}${gum(129,179,.88)}<g transform="translate(73 141)">${sway(path('M-8 70L22 24Q29 10 46 13Q56 16 51 26','none',C.blue)+path('M-12 66L-4 72','none',C.ink))}</g>${bubble(143,100,8)}${bubble(133,81,5)}${spark(242,64,.8)}${flecks(89,59)}`,
    root:()=>`${tooth(126,39,1.47,path('M24 38C22 23 40 34 52 34C64 34 81 22 79 40L67 105L58 75H46L38 104Z',C.yellow)+path('M43 44Q52 36 61 44V64L56 95L52 67L48 95L43 64Z',C.blue))}<g transform="translate(288 66)">${sway(rect(-8,0,16,41,5,C.blue)+path('M0 42V115','none',C.ink)+path('M-3 77L3 81M-3 87L3 91M-3 97L3 101','none',C.blue))}</g>${roundCard(57,133,path('M17 22H56M17 34H43M17 46H50','none',C.blue),-9)}${spark(286,202,.7)}${flecks(94,60)}`,
    pregnancy:()=>`${group(195,63,1,rect(0,0,122,153,18,C.white)+path('M1 39H121','none',C.blue)+rect(0,0,122,38,16,C.yellow)+path('M27-8V10M95-8V10')+circle(27,65,5,C.ice,'none')+circle(61,65,5,C.ice,'none')+circle(95,65,5,C.ice,'none')+path('M24 126H50M72 126H98','none',C.blue))}${smallHeart(256,163,.65)}${tooth(69,93,.95)}${smallHeart(111,58,.56)}${spark(328,56,.7)}${flecks(77,216)}`,
    hidden:()=>`${tooth(108,65,1.15)}${group(244,111,1,path('M30 34L64 72','none',C.ink)+path('M43 48L64 72','none',C.blue)+circle(0,0,48,C.ice)+circle(0,0,39,C.white,C.blue)+path('M-21-17Q-4-27 13-16','none',C.soft)+path('M-9-2L-3-9L6-5L11 3L3 10L-7 6Z',C.yellow)+circle(1,1,3,C.ink,'none'))}${spark(87,67,.7)}${flecks(303,202)}${bubble(112,216,5)}`,
    repair:()=>`${tooth(141,54,1.23,path('M59 18L57 31L69 30L73 17','none',C.blue))}${group(278,80,1,float(rect(-12,-12,24,24,7,C.yellow)))}${group(292,119,1,float(rect(-9,-9,18,18,5,C.blue)))}${group(258,141,1,float(rect(-7,-7,14,14,4,C.white)))}${path('M268 66Q236 39 213 53M218 42L212 54L226 58','none',C.blue)}${group(79,155,1,circle(0,0,27,C.ice,C.blue)+path('M0-10V10M-10 0H10','none',C.blue))}${spark(113,69,.8)}${flecks(299,207)}`,
    lemon:()=>`${tooth(140,76,1.06)}${lemon(104,95,1.17,-25)}${group(292,173,1,sway(path('M-28-16L-9-30L13-21L23 1L8 22L-17 24L-34 7Z',C.ink)+path('M-20-7L-5-16L7-10M-14 12L2 15L12 3','none',C.soft)))}${group(274,66,.8,float(path('M0-26L27 23H-27Z',C.yellow)+path('M0-10V5M0 13V14')))}${bubble(101,193,7)}${spark(307,123,.7)}${flecks(146,41)}`,
    crown:()=>`${tooth(72,75,1.05)}${crown(224,72,1.17)}${group(222,174,1,rect(0,0,27,52,7,C.white)+rect(31,0,27,52,7,C.ice)+rect(62,0,27,52,7,C.yellow)+path('M8 41H19M39 41H50M70 41H81','none',C.blue))}${path('M198 97V196','none',C.soft,'stroke-dasharray="5 8"')}${spark(128,47,.65)}${flecks(318,44)}${group(273,41,1,float(path('M-13 0H13M0-8V8','none',C.blue)))}`,
    drink:()=>`${cup(155,57,1.25)}${lemon(139,92,.92,-37)}${group(104,173,1,float(circle(0,0,32,C.yellow)+path('M-12-10H10V12H-12Z',C.white)+path('M-18 18L18-18','none',C.ink)))}${tooth(289,139,.54)}${bubble(272,76,7)}${bubble(291,52,4)}${spark(82,88,.8)}`,
    floss:()=>`${tooth(154,55,1.15)}${gum(145,176,.93)}${group(63,137,1.02,rect(0,0,62,70,17,C.blue)+circle(31,34,16,C.white)+circle(31,34,5,C.yellow)+path('M38 8L55-8L70-5','none',C.white))}${path('M125 131C149 99 169 98 188 123C209 150 222 126 235 106C251 80 268 81 292 98','none',C.blue)}${group(292,98,1,sway(path('M0 0L21 18M3-4L24 14','none',C.ink)))}${bubble(269,160,5)}${spark(116,62,.7)}${flecks(306,200)}`,
    implant:()=>`${screw(153,107,1.32)}${gum(127,137,1.04)}${crown(139,44,1.39)}${path('M127 211Q160 235 199 211','none',C.blue,'stroke-dasharray="5 8"')}${brush(285,79,.77,20)}${group(85,124,1,float(circle(0,0,28,C.yellow)+path('M-11 0L-3 8L12-9','none',C.ink)))}${spark(267,44,.7)}${bubble(111,193,6)}`,
    remedy:()=>`${tooth(147,63,1.16)}${gum(136,182,1)}${group(93,103,1,sway(circle(0,0,33,C.white)+path('M-19 19L19-19','none',C.blue)+path('M-17-18Q-8-25 1-23','none',C.soft)))}${group(277,149,1,float(circle(0,0,37,C.yellow)+path('M-18-18L18 18','none',C.ink)))}${path('M117 139L142 155','none',C.soft,'stroke-dasharray="4 6"')}${spark(288,57,.8)}${bubble(94,198,5)}`,
    hero:()=>`${tooth(139,53,1.3)}${cup(55,114,.79)}${lemon(85,130,.61,-48)}${brush(315,82,.92,22)}${float(circle(108,57,9,C.yellow,'none'))}${circle(293,35,5,C.yellow,'none')}${spark(304,224,.64)}`
  };
  const labels={
    cleaning:'Tooth, cleaning instrument and toothbrush with light bubbles',
    root:'Conceptual tooth cutaway with highlighted inner canals and a dental instrument',
    pregnancy:'Tooth beside a calendar and small heart symbols',
    hidden:'Magnifying glass examining a small mark on a tooth',
    repair:'Tooth with a surface detail and floating mineral-like tiles',
    lemon:'Tooth beside a lemon slice, charcoal shapes and a caution symbol',
    crown:'Natural tooth, dental crown and three shade samples',
    drink:'Fizzy drink with rising bubbles, lemon slice and a small tooth',
    floss:'Tooth, floss container and a curved strand of floss',
    implant:'Conceptual dental implant, surrounding gum line and toothbrush',
    remedy:'Tooth and tablet with a stop symbol beside the gum line',
    hero:'A simple outlined tooth beside a fizzy drink, rocking lemon slice and blue toothbrush'
  };
  Lab.mythArt=function(kind,small=false){
    const key=Object.hasOwn(scenes,kind)?kind:'hero';
    const id=`sl-myth-art-${++serial}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" class="slm-art slm-art-${key}${small?' slm-art-small':''}" viewBox="0 0 400 280" role="img" aria-labelledby="${id}" focusable="false" style="display:block;width:100%;height:auto"><title id="${id}">${labels[key]}</title><circle cx="200" cy="138" r="106" fill="${C.ice}"/>${path(`M${small?88:60} 244H${small?312:340}`,'none',C.soft)}${scenes[key]()}</svg>`;
  };
  Lab.mythLogo=function(){
    const id=`sl-myth-logo-${++serial}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" class="slm-myth-logo" viewBox="0 0 520 180" role="img" aria-labelledby="${id}" focusable="false" style="display:block;width:100%;height:auto;overflow:visible"><title id="${id}">Myth Busters by Smile Lab</title><g transform="translate(5 22)"><rect x="0" y="0" width="111" height="118" rx="30" fill="${C.yellow}"/><path d="M8 88Q2 116 31 118H82Q108 116 111 88" fill="none" stroke="#E7BA29" stroke-width="4" stroke-linecap="round"/>${tooth(23,17,.65)}${group(84,22,.6,`<g data-sl-motion="sparkle">${path('M0-11Q0-2 11 0Q2 0 0 11Q0 2-11 0Q-2 0 0-11Z',C.blue,C.blue)}</g>`)}<circle cx="20" cy="92" r="4" fill="${C.blue}"/></g><path d="M137 147H490" stroke="${C.yellow}" stroke-width="19" stroke-linecap="round"/><g font-family="'Arial Black',Inter,ui-sans-serif,system-ui,sans-serif" font-weight="900" letter-spacing="-2"><text x="136" y="73" fill="${C.blue}" font-size="65">MYTH</text><text x="132" y="141" fill="${C.ink}" font-size="71">BUSTERS</text></g><g transform="translate(448 45)"><g data-sl-motion="sway"><rect x="-25" y="-18" width="50" height="36" rx="13" fill="${C.ice}" stroke="${C.blue}" stroke-width="2.5"/><path d="M-10 0L-3 7L11-8" fill="none" stroke="${C.blue}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>`;
  };
})();
