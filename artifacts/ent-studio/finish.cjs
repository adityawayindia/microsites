// The full header, telephone rail, publication cards and video internals stay shared.
const fs=require('fs'),{edition,root}=require('./build.cjs');
module.exports=n=>{
const z=edition(n),{i,areas,tracks}=z,pos=areas.split(' ').find(x=>x.includes('L')),small=tracks.split(' ').reduce((t,a,j)=>t+(pos[j]==='L'?+a:0),0)<42;
const align=['left','center','right'][i%3],m=i%5,e=z.frame;
const rules=`
/* Listening room */
#home .hero-image{object-position:50% ${[27,30,36,39,41,45,51].includes(n)?3:13}%}
@media(min-width:1051px){${small?'#home .social-links{display:grid;grid-template-columns:repeat(4,44px);align-content:center;gap:7px}':''}}
@media(min-width:761px) and (max-width:1050px){#home .social-links{justify-content:center}}
#home .hero-content .hero-tools .visit-link{box-shadow:0 6px 20px -10px var(--brand);border:1px solid var(--border)}
#main-content #heart-videos .video-heading{isolation:isolate;position:relative}
#main-content #heart-videos .video-heading::after{pointer-events:none;content:"";position:absolute;inset:0 0 auto auto;z-index:-1;mask:var(--engraving) center/contain no-repeat;background:var(--brand);opacity:.12;aspect-ratio:1;width:clamp(68px,10vw,180px)}
#main-content #gallery .gallery-grid .gallery-item{border:4px solid white;outline:1px solid var(--border);outline-offset:0}
#main-content #gallery .gallery-grid .gallery-item:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
#main-content #contact-us .contact-card{position:relative;isolation:isolate}
#main-content #contact-us .contact-card::before{content:"";z-index:-1;position:absolute;inset:${i%2?'auto 4% 0 auto':'0 5% auto auto'};background:var(--brand);mask:var(--engraving) center/contain no-repeat;transform:rotate(${i*23}deg);opacity:.075;width:29%;aspect-ratio:1;pointer-events:none}
@media(min-width:1000px){
${[
'#main-content #gallery>.container{display:grid;grid-template-columns:1fr 2.6fr;gap:4%;align-items:center}#main-content #gallery .gallery-header{text-align:left;margin:0}#main-content #gallery .gallery-item img{aspect-ratio:.84}',
'#main-content #gallery .gallery-header{display:grid;grid-template-columns:1fr 1fr;text-align:left;align-items:end}#main-content #gallery .gallery-header .section-kicker{grid-column:1/-1}#main-content #gallery .gallery-grid{border-bottom:4px double var(--brand);padding-block:24px}',
'#main-content #gallery .gallery-item:nth-child(3n+2) img{aspect-ratio:1.02}#main-content #gallery .gallery-grid{align-items:center}#main-content #gallery{background:linear-gradient(180deg,var(--bg) 58%,var(--brand) 58%)}',
'#main-content #gallery>.container{display:grid;grid-template-columns:2.35fr 1fr;gap:6%;align-items:center}#main-content #gallery .gallery-header{order:2;text-align:left;margin:0;padding-inline-start:24px;border-inline-start:2px solid var(--brand)}#main-content #gallery .gallery-item img{aspect-ratio:.87}',
'#main-content #gallery .gallery-grid{align-items:end}#main-content #gallery .gallery-item:nth-child(odd) img{aspect-ratio:1.1}#main-content #gallery .gallery-header{max-width:640px;border-bottom:2px solid var(--border);margin:0 auto 30px;padding-bottom:18px}'
][m]}
${[
'#main-content #contact-us .contact-card{border-radius:8px 76px 8px 8px;border-bottom:7px solid var(--pop)}',
'#main-content #contact-us .contact-header{padding:20px 0;border-top:3px solid var(--brand)}',
'#main-content #contact-us .contact-card{border-radius:60px 12px 60px 12px}#main-content #contact-us .contact-item{box-shadow:0 14px 30px -22px var(--brand)}',
'#main-content #contact-us .contact-card{border-radius:24px 70px 24px 24px}',
'#main-content #contact-us .contact-item{border-inline-start:4px double var(--brand);padding-inline-start:24px}',
'#main-content #contact-us .contact-card{border-radius:40px;border-inline:7px solid var(--pop)}'
][z.contact]}
#main-content #about .practice-photograph{border-radius:${[e,'8px 64px','45px 8px','10px 10px 52px 10px','32px'][z.notes%5]}}
}
@media(max-width:640px){#main-content #gallery .gallery-header{border-inline-start:3px solid var(--brand);padding-inline:16px;text-align:left}#main-content #contact-us .contact-card::before{width:42%}}
`
const folder=__dirname+'/'+n;fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(folder+'/adjust.css',rules);
for(let suffix of ['','-param']){
const file=root+z.slug+suffix+'/styles/practice.css';
if(fs.existsSync(file)&&fs.existsSync(folder+'/owned'+suffix))fs.writeFileSync(file,fs.readFileSync(file,'utf8').split('/* Listening room */')[0].trimEnd()+'\n'+rules)}
}
if(require.main===module)for(let n=+process.argv[2];n<=+process.argv[3];n++)module.exports(n)
