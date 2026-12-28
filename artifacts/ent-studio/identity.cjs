const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8').replaceAll('\r',''),hp=__dirname+'/../homeopathy-35-64/';
const {theme,mix}=require('./design.cjs');
function object(z,flat=false){
const {brand:b,pop:p,i}=z;
let shapes='',count=8+i%6;
for(let j=0;j<count;j++){
let t=j/(count-1),a=(t-.5)*Math.PI,r=11+Math.pow(Math.cos(a),1+(i%4)*.3)*76,x=125+(t-.5)*183,y=125+Math.sin(a*(1+i%3)+i*.7)*16;
let sides=[`<ellipse cx="${x}" cy="${y}" rx="${12+Math.cos(a)*13}" ry="${r}" transform="rotate(${15*Math.sin(a)} ${x} ${y})"/>`,`<rect x="${x-6}" y="${y-r}" width="14" height="${2*r}" rx="7"/>`,`<ellipse cx="125" cy="125" rx="${96-j*5}" ry="${20+j*3}" transform="rotate(${i*8+j*13} 125 125)"/>`,`<circle cx="${125+32*Math.sin(a)}" cy="${125+32*Math.cos(2*a)}" r="${74-t*54}"/>`,`<rect x="${37+5*j}" y="${37+5*j}" width="${176-10*j}" height="${176-10*j}" rx="${30+j}" transform="rotate(${j*8+i*5} 125 125)"/>`];
shapes+=sides[i%5].replace(/(\.\d{2})\d+/g,'$1')}
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 250"><defs><linearGradient id="glass" x1=".1" y1="0" x2=".92" y2=".83"><stop stop-color="white"/><stop offset=".16" stop-color="${p}"/><stop offset=".31" stop-color="${b}"/><stop offset=".43" stop-color="white"/><stop offset=".6" stop-color="${p}"/><stop offset=".8" stop-color="${b}"/><stop offset=".95" stop-color="white"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="film" x2=".1" y2="1"><stop stop-color="#fff" stop-opacity=".8"/><stop offset=".4" stop-color="${p}" stop-opacity=".16"/><stop offset="1" stop-color="${b}" stop-opacity=".42"/></linearGradient><g id="s" transform="rotate(${(i*23)%64-32} 125 125)">${shapes}</g></defs>${flat?'<use href="#s" fill="none" stroke="black" stroke-width="3"/>':`<use href="#s" y="4" stroke="${b}" opacity=".45" fill="none" stroke-width="9"/><use href="#s" fill="url(#film)" stroke="url(#glass)" stroke-width="${i%5===1?11:7}"/><use href="#s" y="-3" fill="none" stroke="white" opacity=".72" stroke-width="1"/>`}</svg>`}
function style(z){
let {i,notes:g,about:a,service:s,contact:c,brand,pop}=z,faq=(i*7+Math.floor(i/6))%5;
let css=theme(z,read('Homeopathy (27)/microsite-homeopathy-34-female/styles/practice.css'));
const vars={ANGLE:126+i*13,EDGE:['66px 8px','10px 50px 10px 10px','26px 26px 5px 5px','6px 6px 42px 6px','42px 6px 6px 6px','24px'][a],MOTIF:z.label,SIDE:i%2?'right':'left',TINT:s%2?'var(--pop)':'var(--brand)',ART:i%3===0?'18%':'10%',LAYOUT:i%4,POSITION:i%2?'85% 74%':'8% 42%',MOVE:i%2?'-7deg':'8deg'};
css+=read(hp+'atelier.css').replace(/@([A-Z]+)/g,(_,k)=>vars[k])+read(hp+'details.css').replace(/\/\*\[(\w)(\d+)\]\*\/([\s\S]*?)(?=\/\*\[|$)/g,(_,k,v,r)=>({S:s,A:a,F:faq,C:c,G:g,R:(i+g)%4,H:i%3}[k]==+v)?r:'');
const dark=[2,5,10,14,18,20,23,26,29].includes(i),fg=dark?'white':'var(--ink)',tile=dark?'var(--ink)':'white';
return css+`
/* ${z.label} • sound and materials */
#home .hero-stage{isolation:isolate}
#home .hero-stage::after{opacity:.13}
#home .specialty-backdrop{opacity:${dark?.09:.085}}
#home .hero-layout{position:relative;isolation:isolate}
#home .hero-layout::before{content:"";position:absolute;z-index:-1;inset:${['5% auto auto 6%','auto 7% 2% auto','8% 3% auto auto','auto auto -11% 4%','5% auto auto 20%'][i%5]};width:clamp(290px,48vw,850px);aspect-ratio:1;transform:rotate(${i*47}deg) scaleX(1.55);mask:var(--engraving) center/contain no-repeat;background:${fg};opacity:.066;pointer-events:none}
#home .hero-visual .glass-art{filter:drop-shadow(0 12px 10px #0d17334d);width:clamp(90px,36%,182px);height:auto;pointer-events:none}
#home .hero-visual{perspective:950px}
#home .hero-portrait{transform:rotateY(var(--tilt,0deg)) rotateX(var(--rise,0deg));transition:transform .45s ease-out}
#home .profile-heading,#home .profile-facts{color:${fg}}
${[
`#home .profile-heading{padding-block:6px 14px;border-bottom:1px solid color-mix(in srgb,${fg} 32%,transparent)}#home .hero-stats-grid{box-shadow:0 25px 40px -32px var(--ink);border-radius:var(--radius)}`,
`#home .hero-stats-grid{border-radius:var(--radius);background:var(--brand);box-shadow:var(--lift)}#home .hero-stat-box>:is(i,span,strong),#home .hero-stat-box .profile-mode-row{color:white}`,
`#home .profile-heading{padding:clamp(16px,2vw,30px);background:${tile};border-radius:var(--radius) 56px var(--radius) var(--radius);box-shadow:var(--lift)}`,
`#home .profile-facts{border:0;padding:20px;border-radius:32px 6px;background:${tile};box-shadow:var(--lift)}#home .hero-stat-box{border-top:4px double var(--brand)}`,
`#home .profile-heading{padding-inline-start:18px;border-inline-start:6px double ${fg}}#home .hero-stat-box{border-radius:5px 30px}`,
`#home .profile-facts{border-inline:0;border-block:1px solid currentColor;padding:18px 0}#home .hero-stat-box{border-radius:28px 5px}`
][i%6]}
#main-content #about .practice-photograph{outline:1px solid #ffffffbb;outline-offset:-9px;box-shadow:${i%2?'-':''}10px 11px 0 var(--brand-light),var(--lift)}
#main-content #visit-guide .guide-intro{position:relative;isolation:isolate}
#main-content #visit-guide .guide-intro::after{content:"";position:absolute;inset:-14px 0 0 auto;width:42%;z-index:-1;background:currentColor;mask:var(--engraving) center/contain no-repeat;opacity:.10}
#main-content #gallery .gallery-item{border-radius:${['6px 34px','24px','38px 7px','8px','12px 42px 12px 12px'][g%5]};box-shadow:var(--lift)}
#main-content #gallery .gallery-item:nth-child(2n){border-radius:${['34px 6px','6px','7px 38px','40px 8px','12px 12px 42px 12px'][g%5]}}
#main-content #services .service-icon{box-shadow:inset 1px 1px 1px #ffffffb0,inset -3px -4px 12px #13243c10}
@media(hover:hover) and (prefers-reduced-motion:no-preference){#services .service-card{transition:transform .35s,box-shadow .35s}#services .service-card:hover{transform:perspective(1000px) translateY(-4px) rotateX(2deg);box-shadow:var(--lift)}}
@media(max-width:480px){#home .visit-actions .hero-tools{width:100%;padding-right:72px;flex-wrap:wrap;justify-content:start}#home .visit-actions .hero-tools>*{max-width:100%;white-space:normal}}\n@media(max-width:420px){.myths-page>.container{width:100%;max-width:none;padding-inline:0}.myths-page .myths-tools{padding-inline:16px}.myths-page digidr-ent-myths{--font-heading:var(--font-body}}
@media(max-width:760px){#home .profile-heading{padding:10px 12px}#home .hero-visual{max-width:365px}#home .hero-layout::before{width:90%;top:5%;left:4%}}
`.replace('var(--font-body}}','var(--font-body)}}')+(fs.existsSync(__dirname+'/'+z.n+'/adjust.css')?read(__dirname+'/'+z.n+'/adjust.css'):'')}
module.exports={object,style}
