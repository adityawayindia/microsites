const fs=require('fs'),{build,edition,root}=require('./build.cjs');
const library=require('./inventory.json');
const objects={36:81,37:7,38:75,40:30,41:45,42:35,43:51,44:40,45:57,46:69,47:63,48:105,49:2,50:87,51:20,52:93,53:99};
const accents=[
'#home .hero-stat-box{padding-left:13%;border-radius:45px 12px 12px 45px}#home .hero-stat-box:nth-child(2){border-radius:12px 45px 45px 12px}',
'#home .hero-stats-grid{border-bottom:4px solid var(--brand)}#home .hero-stat-box{justify-items:center}#home .profile-facts{padding-block:13px}',
'#home .social-links {justify-content:center}#home .profile-heading{padding-bottom:10px}#home .hero-tools{justify-content:center}',
'#home .hero-stat-box{border:0;border-block:1px solid var(--brand);background:none;border-radius:0;box-shadow:none}#home .hero-stats-grid{gap:0;background:#ffffffb5}',
'#home .hero-stats-grid{border-radius:40px 7px 40px 7px;overflow:hidden}#home .hero-stat-box{padding:18px 14%;border-left:0}#home .profile-facts{align-self:end}#home .hero-tools{align-self:start}',
'#home .hero-stat-box{border-radius:60px;justify-items:center}#home .profile-facts{border-left:0;border-top:1px solid var(--pop);border-radius:0 0 28px 28px}#home .hero-tools{padding-top:12px;border-top:1px solid #ffffff60}',
'#home .hero-stat-box{border-radius:4px 22px}#home .social-links{border-bottom:1px solid var(--border);padding-bottom:16px}',
'#home .profile-facts{padding-left:0;border:0;border-block:1px solid var(--border);padding-block:22px}#home .hero-stats-grid{background:var(--brand);padding:9px}#home .hero-stat-box{background:white}#home .hero-stat-box:first-child{border-radius:var(--radius) 0 0 var(--radius)}#home .hero-stat-box:last-child{border-radius:0 var(--radius) var(--radius) 0}',
'#home .hero-stats-grid{gap:22px}#home .hero-stat-box{border-left:5px solid var(--brand);border-radius:3px 20px 20px 3px}#home .social-links{justify-content:end}#home .profile-facts{padding-inline:30px}',
'#home .profile-facts{align-self:end}#home .social-links{align-self:start}#home .hero-stat-box{border-radius:6px 32px;box-shadow:0 10px 26px -18px var(--ink)}',
'#home .hero-stats-grid{background:none;box-shadow:none;backdrop-filter:none;padding:18px 0 0;border-top:1px solid #fff6}#home .hero-stat-box{color:white;border-color:#fff6}#home .hero-stat-box :is(.stat-card-num,span,i){color:white}#home .social-links{margin-left:0}',
'#home .hero-stat-box{border-radius:3px 36px 36px 3px;text-align:right;justify-items:end;padding-right:16%}#home .hero-stat-box:nth-child(2){margin-left:12%}#home .hero-tools{align-self:start}',
'#home .hero-stat-box{border:1px solid var(--border);border-radius:14px;justify-items:center}#home .social-links{justify-content:end}#home .profile-heading{border-bottom:1px solid var(--border);padding-bottom:20px}',
'#home .hero-stats-grid{align-self:start;margin-top:12px}#home .hero-stat-box{padding:13px}#home .profile-facts{align-self:end}#home .hero-tools{align-self:start}#home .hero-visual{max-width:385px}',
'#home .hero-stat-box{border-radius:0;box-shadow:none;border-left:0}#home .hero-stats-grid{gap:1px;border-radius:var(--radius);overflow:hidden}#home .profile-heading{text-align:left;border-bottom:1px solid #fff4;padding-bottom:22px}',
'#home .hero-stat-box{border-radius:50px 10px 10px 50px;justify-items:center}#home .hero-stat-box:nth-child(2){border-radius:10px}#home .hero-stat-box:last-child{border-radius:10px 50px 50px 10px}',
'#home .hero-stats-grid{border:1px solid var(--border);padding-block:10px}#home .hero-stat-box{border-radius:12px}#home .hero-tools{justify-content:end}#home .profile-facts{border-left:0}',
'#home .profile-heading{display:flex;align-items:center;gap:24px;flex-wrap:wrap}#home .expert-badge{margin:0}#home .hero-stat-box{padding:14px 22px;border-left:3px solid var(--brand);border-radius:0 24px 24px 0}#home .social-links{display:grid;grid-template-columns:repeat(4,44px);justify-content:center}',
'#home .profile-heading,#home .profile-facts{align-self:end}#home .hero-tools{align-self:start}#home .hero-stat-box{grid-template-columns:28px 1fr;gap:6px;padding:15px}#home .hero-stat-box>span{grid-column:2}#home .hero-stat-box:last-child{display:flex;flex-wrap:wrap}',
'#home .hero-stat-box{justify-items:center;border-radius:0;border-bottom:3px solid var(--brand);background:transparent}#home .hero-stats-grid{border-radius:0}',
'#home .hero-stat-box{border-radius:12px 12px 34px 12px;box-shadow:none}#home .hero-tools{align-self:start}#home .social-links{justify-content:center;display:grid;grid-template-columns:repeat(4,44px)}',
'#home .hero-stat-box{justify-items:center;background:var(--brand-light);box-shadow:inset 0 2px 3px white}#home .hero-stats-grid{border-top:1px solid var(--border);padding-top:16px}#home .profile-heading{align-self:end}',
'#home .hero-stats-grid{border-radius:0;border-block:1px solid var(--brand)}#home .hero-stat-box{justify-items:center}#home .profile-facts{border-color:var(--accent);padding-left:25px}',
'#home .hero-stat-box{border-radius:9px;justify-items:center;padding:19px}#home .profile-heading{text-align:right;padding-bottom:18px;border-bottom:1px solid #ffffff60}#home .hero-visual{max-width:405px}',
'#home .hero-stat-box{border-radius:0;border-bottom:3px solid var(--brand);padding-block:26px}#home .profile-heading{border-top:1px solid var(--brand);padding-top:24px}#home .social-links{justify-content:flex-end}',
'#home .social-links{justify-content:center;border-bottom:1px solid var(--border);padding-bottom:15px}#home .hero-stat-box{justify-items:center}#home .hero-stats-grid{background:transparent;border-block:1px solid var(--border);box-shadow:none}',
'#home .hero-stat-box{border-radius:42px 7px 42px 7px;justify-items:center}#home .hero-stat-box:nth-child(2){margin-left:10%}#home .hero-tools{justify-content:center}#home .social-links{display:grid;grid-template-columns:repeat(4,44px)}',
'#home .hero-content{grid-template-columns:1fr 1fr;max-width:1100px;grid-template-areas:"title title" "info photo" "book photo" "social photo" "stats stats"}#home .hero-visual{max-width:390px}#home .profile-heading{padding-bottom:15px;border-bottom:1px solid var(--border)}#home .profile-facts{justify-self:start}#home .hero-tools{justify-self:start}#home .hero-stat-box{justify-items:center;border-radius:30px 5px}',
'#home .hero-stat-box{padding:12px 22px;justify-items:start}#home .hero-stat-box:nth-child(2){margin-inline:9% 0}#home .profile-facts{align-self:end}#home .hero-tools{align-self:start}#home .social-links{display:grid;grid-template-columns:repeat(4,44px)}',
'#home .profile-heading{border-bottom:1px solid #ffffff6b;padding-bottom:18px}#home .hero-stat-box{border-radius:10px 32px;background:var(--brand-light)}#home .social-links{justify-content:center;display:grid;grid-template-columns:repeat(4,44px)}'
];
const edits=[
'#gallery .gallery-item:nth-child(2){transform:translateY(22px)}#gallery .gallery-grid{padding-bottom:22px}',
'#gallery .container{display:grid;grid-template-columns:1fr 3fr;align-items:center;gap:5%}#gallery .gallery-header{margin-bottom:0}#gallery .gallery-item img{aspect-ratio:.95}',
'#gallery .gallery-grid{gap:0}#gallery .gallery-item{border-radius:0;flex-basis:33.333%;border-width:2px;box-shadow:none}#gallery .gallery-grid{border-radius:var(--radius);overflow:hidden}',
'#gallery .gallery-item:nth-child(2){border-radius:50%}#gallery .gallery-item img{aspect-ratio:1.14}#gallery .gallery-header{display:grid;grid-template-columns:1fr 1fr}#gallery .section-kicker{grid-column:1/-1}',
'#gallery .gallery-item{border-radius:4px;border-width:9px}#gallery .gallery-item:first-child{transform:scale(.95) rotate(-2deg)}#gallery .gallery-item:last-child{transform:scale(.95) rotate(2deg)}',
'#gallery .gallery-header{text-align:center;border-left:0}#gallery .gallery-subtitle{margin-inline:auto}#gallery .gallery-item{border-radius:48px 5px 48px 5px}#gallery .gallery-item:nth-child(2){border-radius:5px 48px 5px 48px}'
];
function polish(z,par){
 const {n,i}=z,dir=root+z.slug+(par?'-param':'')+'/';
 if(!fs.existsSync(__dirname+'/'+n+'/owned'+(par?'-param':'')))throw Error('Not owned');
 let update=(p,fn)=>{let old=fs.readFileSync(dir+p,'utf8');let s=fn(old);if(old!==s)fs.writeFileSync(dir+p,s)};
 for(let f of ['index.html','privacy-policy.html','terms-of-service.html','myth-busters.html'])update(f,s=>s.replace(/<a class="footer-research-unavailable"[^>]+>Research<\/a>/g,'').replaceAll('v=hm'+n+'"','v=hm'+n+'-2"'));
 update('llms.txt',s=>s.replace('care philosophy, consultation journey','visit preparation'));
 if(objects[n]!==undefined){
 const a=library[objects[n]];
 if(!a.includes('glass'))throw Error(a);
 fs.copyFileSync(a,dir+'assets/glass-detail.webp');
 update('index.html',s=>s.replace('assets/globules.svg','assets/glass-detail.webp'));
 update('assets/IMAGE-CREDITS.md',s=>s.includes(a)?s:s.replace('Original vector glass study for '+z.label+'.','Glass detail from the project’s OpenAI ImageGen collection, '+a+'.'));
 }
 update('styles/practice.css',s=>s.split('/* Final layout refinements */')[0]+`/* Final layout refinements */
body .site-header .avatar,body .site-footer .avatar {border-radius:50%;overflow:hidden}
#home .hero-stat-box .profile-mode-row {justify-content:flex-start}
#home .hero-stat-box>strong {justify-self:start}
#home .hero-stat-box>span {justify-self:start}
#home .hero-stat-box {overflow-wrap:anywhere}
#home .hero-stat-box:last-child strong {max-width:100%}
@media(min-width:1051px) and (max-width:1380px){#home .hero-content .social-links{display:grid;grid-template-columns:repeat(4,44px);justify-content:start}}
@media(min-width:1381px){#home .social-links:has(:nth-child(8)){justify-content:flex-start}${[53,55,56,58,59,61,63,64].includes(n)?'#home .hero-content .social-links {display:grid;grid-template-columns:repeat(4,44px)}':''}}
#home .hero-visual {perspective:900px}
#home .hero-portrait::after {content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 2px #ffffff85,inset 0 -5px 18px #0d24301a;pointer-events:none}
#main-content #home .profile-facts :is(.hero-reg-id,.hero-credentials,.languages) {color:inherit}
body .chatbot-header-close:hover,body .chatbot-send-btn:not(:disabled):hover {color:white;background:var(--brand)}
body .chatbot-send-btn:disabled {opacity:1;background:var(--brand-light);color:var(--muted)}
body .chatbot-send-btn:disabled svg {color:var(--muted)}
@media(min-width:1051px) {
 ${accents[i]}
 #home .hero-stat-box>strong,#home .hero-stat-box>span{justify-self:auto}
 #home .hero-stat-box .profile-mode-row {justify-content:flex-start}
 #home .hero-stat-box:last-child>strong {width:max-content;max-width:100%}
 ${edits[(i+z.about+z.service)%6]}
}
@media(max-width:760px) {
 #home .hero-tools:has(.cta-btn:not([hidden])) {justify-content:flex-start;padding-right:58px;gap:6px}
 #home .hero-tools:has(.cta-btn:not([hidden])) :is(.cta-btn,.visit-link){padding-inline:9px}
 #home .hero-tools:has(.cta-btn:not([hidden])) .visit-link {flex:none}
 #home .hero-tools:has(.cta-btn:not([hidden])) .cta-btn i {display:none}
 #home .hero-visual::after{transform:rotate(${i%2?'4':'-4'}deg)}
 #home .hero-stat-box .profile-mode-row {justify-content:flex-start}
 #home .hero-stat-box:last-child {border-radius:var(--radius)}
 #home .hero-stat-box:last-child>span {text-align:end}
 #home .hero-visual{margin-block:6px}
 ${['#home .hero-visual {margin-right:4%}#home .profile-facts{border-bottom:1px solid var(--border);padding-bottom:15px}','#home .hero-visual{margin-left:4%}#home .profile-heading{text-align:right}#home .profile-facts{border-radius:var(--radius);border:0;background:#ffffffe8;color:var(--ink);--tone:var(--brand);padding:15px}','#home .hero-visual{width:min(91%,350px)}#home .hero-portrait{aspect-ratio:1.11}#home .hero-stats-grid{gap:6px}','#home .profile-heading{padding-bottom:12px;border-bottom:1px solid var(--border)}#home .hero-visual{width:min(84%,330px)}#home .hero-stat-box{border-radius:24px 5px}','#home .hero-visual{margin-block:8px}#home .profile-heading{text-align:left}#home .hero-portrait{aspect-ratio:1.05}#home .hero-stat-box{border-radius:5px 20px}'][i%5]}
}
@media(max-width:360px){
 #home .hero-tools:has(.cta-btn:not([hidden])) {padding-right:49px;gap:4px}
 #home .hero-tools:has(.cta-btn:not([hidden])) :is(.cta-btn,.visit-link){padding-inline:6px}
}
@media(prefers-reduced-motion:no-preference) and (hover:hover) {
 #home .hero-portrait {transition:transform .48s cubic-bezier(.2,.57,.32,1)}
 #home .hero-visual:hover .hero-portrait {transform:rotateY(${i%2?3:-3}deg) translateZ(6px)}
}
`);
}
module.exports=polish;
