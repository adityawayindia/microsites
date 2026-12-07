const parameterizedFolder = require('./parameterized-folder.cjs');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve('.'),here=__dirname;
const configs={
35:{name:'Botanical Gallery',brand:'#2d5745',dark:'#193d30',light:'#dfe9d9',second:'#6a5a3e',bg:'#fafbf7',bg2:'#edf0e6',text:'#26372c',muted:'#4b5e4f',border:'#c7d2bd',accent:'#843d61',accentDark:'#602744',rgb:'132,61,97',heading:"'Outfit',sans-serif",body:"'Inter',sans-serif",fonts:'Outfit:wght@100..900&family=Inter:wght@100..900'},
36:{name:'Prism Studio',brand:'#25499a',dark:'#162b64',light:'#dfeaff',second:'#296273',bg:'#f8faff',bg2:'#eaf0fa',text:'#202e49',muted:'#455875',border:'#c2d2e9',accent:'#a13d38',accentDark:'#7c2b29',rgb:'161,61,56',heading:"'Sora',sans-serif",body:"'Inter',sans-serif",fonts:'Sora:wght@100..800&family=Inter:wght@100..900'},
37:{name:'Terracotta Salon',brand:'#813f38',dark:'#4e282a',light:'#f2ddd0',second:'#79533c',bg:'#fffaf5',bg2:'#f3e9de',text:'#3b2b2b',muted:'#68504a',border:'#ddc6b8',accent:'#206266',accentDark:'#17484c',rgb:'32,98,102',heading:"'Plus Jakarta Sans',sans-serif",body:"'DM Sans',sans-serif",fonts:'Plus+Jakarta+Sans:wght@200..800&family=DM+Sans:wght@100..1000'},
38:{name:'Iridescent',brand:'#63417b',dark:'#35264e',light:'#eadef4',second:'#45627a',bg:'#fbf9fe',bg2:'#f0eaf7',text:'#352a45',muted:'#5f506e',border:'#d6c7e3',accent:'#20666b',accentDark:'#164b50',rgb:'32,102,107',heading:"'Manrope',sans-serif",body:"'Manrope',sans-serif",fonts:'Manrope:wght@200..800'}
};
const normalize=`
/* Render optional profile and address fields without empty punctuation. */
(() => {
  document.querySelectorAll('#mainNav a[href="#"]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById('mainNav')?.classList.remove('open');
    document.getElementById('menuToggle')?.setAttribute('aria-expanded', 'false');
  }));
  const clean = value => {
    const text = String(value || '').trim();
    return /[{}]/.test(text) || /^(?:n\\/?a|not provided|null|undefined|none)$/i.test(text) ? '' : text;
  };
  const qualifications = document.querySelector('[data-profile-qualification]');
  if (qualifications) {
    const parts = [qualifications.dataset.awards, qualifications.dataset.education].map(clean).filter(Boolean);
    if (!parts.length) qualifications.remove();
    else qualifications.querySelector('[data-qualification-value]').textContent = parts.join(', ');
  }
  const registration = document.querySelector('[data-profile-registration]');
  if (registration && !clean(registration.dataset.registration)) registration.remove();
  const address = document.querySelector('[data-practice-address]');
  if (address) {
    const d = address.dataset, name = clean(d.clinic), street = clean(d.street);
    const locality = [clean(d.district) || clean(d.city), clean(d.state)].filter(Boolean).join(', ');
    const region = [locality, clean(d.pincode)].filter(Boolean).join(' – ');
    address.replaceChildren();
    for (const [index, value] of [name, street, region].entries()) {
      if (!value) continue;
      if (address.childNodes.length) address.append(document.createElement('br'));
      if (index === 0) { const strong = document.createElement('strong'); strong.textContent = value; address.append(strong); }
      else address.append(document.createTextNode(value));
    }
    if (!address.childNodes.length) address.textContent = 'NA';
  }
})();
`;
for(const [n,c] of Object.entries(configs)){
 const folder=`microsite-dentist-${n}-${+n<37?'male':'female'}`;
 const tokens={bg:c.bg,'bg-2':c.bg2,'bg-3':c.bg2,surface:'#ffffff','surface-2':c.bg,text:c.text,muted:c.muted,brand:c.brand,'brand-dark':c.dark,'brand-light':c.light,'brand-2':c.second,'brand-2-dark':c.dark,'brand-2-light':c.light,border:c.border,'border-light':c.light,accent:c.accent,'accent-dark':c.accentDark,'accent-light':c.bg2,'accent-rgb':c.rgb,'font-heading':c.heading,'font-body':c.body};
 const source=path.join(root,'Dentist',folder);
 let css=fs.readFileSync(path.join(source,'styles/style.css'),'utf8').split('/* Shared interaction typography; each practice defines its own composition below. */')[0];
 // Re-running is safe: discard the previous redesign section, retain shared widgets.
 css=css.split('/* Shared accessibility and component foundations.')[0];
 for(const [key,value] of Object.entries(tokens))css=css.replace(new RegExp(`--${key}\\s*:[^;]+;`,'g'),`--${key}:${value};`);
 const composition=fs.readFileSync(path.join(here,'shared.css'),'utf8')+'\n'+fs.readFileSync(path.join(here,n+'.css'),'utf8');
 css+=composition.replaceAll('@media(max-width:640px)','@media(max-width:760px)')+'\n'+fs.readFileSync(path.join(here,'finish.css'),'utf8')+'\n'+fs.readFileSync(path.join(here,'visit-explorer.css'),'utf8');
 css+='\n'+fs.readFileSync(path.join(here,'header-fit.css'),'utf8')+'\n'+fs.readFileSync(path.join(here,'depth.css'),'utf8');
 for(const param of [false,true]){
  const dest=param ? parameterizedFolder(source) : source;fs.writeFileSync(path.join(dest,'styles/style.css'),css);
  const styleVersion=crypto.createHash('sha256').update(css).digest('hex').slice(0,8);
  const invitationFile=path.join(dest,'styles/gastro-myths.css');
  const invitationBase=fs.readFileSync(invitationFile,'utf8').split('/* Compact invitation with a bottom-attached browser-status buffer. */')[0].trimEnd();
  const invitationCSS=invitationBase+'\n'+fs.readFileSync(path.join(here,'myths-invitation-compact.css'),'utf8');
  fs.writeFileSync(invitationFile,invitationCSS);
  const invitationVersion=crypto.createHash('sha256').update(invitationCSS).digest('hex').slice(0,8);
  const explorer=fs.readFileSync(path.join(here,'visit-explorer.js'),'utf8').replace('/* VISIT_SCENES */',()=>fs.readFileSync(path.join(here,'visit-scenes.inc.js'),'utf8'));
  fs.writeFileSync(path.join(dest,'script/visit-explorer.js'),explorer);
  const depth=fs.readFileSync(path.join(here,'site-depth.js'),'utf8');fs.writeFileSync(path.join(dest,'script/site-depth.js'),depth);
  const depthVersion=crypto.createHash('sha256').update(depth).digest('hex').slice(0,8);
  const explorerVersion=crypto.createHash('sha256').update(explorer).digest('hex').slice(0,8);
  const headerFit=fs.readFileSync(path.join(here,'header-fit.js'),'utf8');
  fs.writeFileSync(path.join(dest,'script/header-fit.js'),headerFit);
  const headerVersion=crypto.createHash('sha256').update(headerFit).digest('hex').slice(0,8);
  const mythFile=path.join(dest,'script/digidr-dentist-myths.js');
  let mythScript=fs.readFileSync(mythFile,'utf8');
  mythScript=require('./myth-selection.cjs').selectMyths(mythScript,n);
  mythScript=mythScript.replace(/const STYLE=("[^\r\n]+");/,(_,json)=>{
   const base=JSON.parse(json).split('/* Fit the complete wordmark')[0].trimEnd();
   return 'const STYLE='+JSON.stringify(base+'\n'+fs.readFileSync(path.join(here,'myths-fit.css'),'utf8'))+';';
  });
  fs.writeFileSync(mythFile,mythScript);
  const mythVersion=crypto.createHash('sha256').update(mythScript).digest('hex').slice(0,8);
  for(const page of ['index.html','myth-busters.html','privacy-policy.html','terms-of-service.html']){
   const f=path.join(dest,page);let html=fs.readFileSync(f,'utf8');
   html=html.replace(/styles\/style\.css(?:\?v=[^"\s]+)?/g,'styles/style.css?v='+styleVersion);
   html=html.replace(/gastro-myths\.css(?:\?v=[^"\s]+)?/g,'gastro-myths.css?v='+invitationVersion);
   html=html.replace(/https:\/\/fonts.googleapis.com\/css2\?[^"\s]+/g,'https://fonts.googleapis.com/css2?family='+c.fonts.replaceAll('&','&amp;')+'&amp;display=swap');
   html=html.replace(/(<meta name="theme-color" content=")[^"]+/,`$1${c.brand}`);
   html=html.replace(/<span class="share-label">Call Doctor<\/span>/g,'<span class="share-label" data-disabled-label="Not Enabled">Call Doctor</span>');
   html=html.replace(/data-profile-call(?![^>]*data-ga-label)/g,'data-profile-call data-ga-label="Call practice"');
   if(param)html=html.replace(/href="(privacy-policy|terms-of-service)\.html"/g,'href="/{{slug}}/$1"');
   if(page==='index.html'){
    html=html.replace(/(<span class="myths-peek-action">)[^<]*(<\/span>)/g,'$1See the facts$2');
    html=html.replace(/(<p class="myths-peek-question">)[\s\S]*?(<\/p>)/,(_,open,close)=>open+require('./myth-selection.cjs').invitationQuestion(mythScript,n)+close);
    html=html.replace(/\s*<script[^>]*src="[^"]*site-depth\.js[^"\s]*"[^>]*>\s*<\/script>/g,'');
    html=html.replace('</body>',`<script defer src="${param?'{{path}}':'.'}/script/site-depth.js?v=${depthVersion}"></script>\n</body>`);
    html=html.replace(/<div class="hero-backdrop"[^>]*>[\s\S]*?<\/div>/,'');
    html=html.replace(/<div class="hero-sculpture"[\s\S]*?<\/div>/,'');
    html=html.replace(/<img class="hero-scenery"[^>]*>/,'');
    html=html.replace('</h1><div class="profile-lines">','</h1></div><div class="profile-detail"><div class="profile-lines">');
    if(param){
     html=html.replace(/<p class="hero-credentials">\s*<i class="fa-solid fa-graduation-cap" aria-hidden="true">\s*<\/i> \{\{awards\}\}, \{\{education\}\}<\/p>/,'<p class="hero-credentials" data-profile-qualification data-awards="{{awards}}" data-education="{{education}}"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i><span data-qualification-value>{{awards}}, {{education}}</span></p>');
     html=html.replace('<p class="hero-reg">','<p class="hero-reg" data-profile-registration data-registration="{{mci}}">');
     html=html.replace(/<p>\s*<strong>\{\{clinicname\}\}<\/strong>\s*<br>\{\{address\}\}<br>\{\{district\}\}, \{\{state\}\} – \{\{pincode\}\}<\/p>/,'<p data-practice-address data-clinic="{{clinicname}}" data-street="{{address}}" data-district="{{district}}" data-city="{{city}}" data-state="{{state}}" data-pincode="{{pincode}}"><strong>{{clinicname}}</strong><br>{{address}}<br>{{district}}, {{state}} – {{pincode}}</p>');
    }else html=html.replace(/<p class="hero-reg">\s*<i class="fa-solid fa-id-card" aria-hidden="true">\s*<\/i> Medical Regd\. No\.: Not provided<\/p>/,'');
   }
   if(page==='myth-busters.html'){
    html=html.replace(/Explore \d+ illustrated dental health myths/g,'Explore '+require('./myth-selection.cjs').selections[n].length+' illustrated dental health myths');
    html=html.replace(/digidr-dentist-myths\.js(?:\?v=[^"\s]+)?/g,'digidr-dentist-myths.js?v='+mythVersion);
   }
   if(page==='index.html'||page==='myth-busters.html'){
    html=html.replace(/(<span class="cta-text-mobile">)[^<]*(<\/span>)/g,'$1Appointment$2');
    html=html.replace(/\s*<script[^>]*src="[^"]*header-fit\.js[^"\s]*"[^>]*>\s*<\/script>/g,'');
    html=html.replace('</body>',`<script defer src="${param?'{{path}}':'.'}/script/header-fit.js?v=${headerVersion}"></script>\n</body>`);
   }
   if(page==='index.html'){
    html=html.replace(/\s*<script[^>]*src="[^"]*visit-explorer\.js[^"\s]*"[^>]*>\s*<\/script>/g,'');
    html=html.replace('</body>',`<script defer src="${param?'{{path}}':'.'}/script/visit-explorer.js?v=${explorerVersion}"></script>\n</body>`);
   }
   fs.writeFileSync(f,html);
  }
  const js=path.join(dest,'script/index.js');let script=fs.readFileSync(js,'utf8');script=script.split('/* Render optional profile and address fields without empty punctuation. */')[0].trimEnd();
  script=require('./practising-since.cjs').normalizePractisingSince(script);
  script=require('./booking-motion.cjs').smoothBookingMotion(script);
  script=script.replace('var isTruncated = content.scrollHeight > content.clientHeight + 2;','var isTruncated = wrap.classList.contains("is-expanded") || content.scrollHeight > content.clientHeight + 2;');
  fs.writeFileSync(js,script+'\n'+normalize);
  const indexVersion=crypto.createHash('sha256').update(fs.readFileSync(js)).digest('hex').slice(0,8);
  for(const page of ['index.html','myth-busters.html','privacy-policy.html','terms-of-service.html']){
   const file=path.join(dest,page);
   fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace(/script\/index\.js(?:\?v=[^"\s]+)?/g,'script/index.js?v='+indexVersion));
  }
  const rail=path.join(dest,'script/profile-share.js');let share=fs.readFileSync(rail,'utf8');
  share=share.replace("link.querySelector('.share-label').textContent = 'Not Enabled';","(link.querySelector('[data-disabled-label]') || link.querySelector('.share-label')).textContent = 'Not Enabled';");
  share=share.replace("const title = document.querySelector('h1')?.textContent.trim() || document.title;","const title = document.querySelector('.brand-name')?.textContent.trim() || document.title;");
  if(!share.includes("    clearTimeout(copiedTimer);\n    share.classList.remove('is-copied');\n    copy.hidden = true;"))share=share.replace("    copy.hidden = true;\n    status.textContent = '';","    clearTimeout(copiedTimer);\n    share.classList.remove('is-copied');\n    copy.hidden = true;\n    status.textContent = '';");
  fs.writeFileSync(rail,share);const version=crypto.createHash('sha256').update(share).digest('hex').slice(0,8);
  for(const page of ['index.html','myth-busters.html']){const f=path.join(dest,page);fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/profile-share\.js(?:\?v=[^"\s]+)?/g,'profile-share.js?v='+version));}
 }
}
require('./source-media.cjs').install();
console.log('Updated four source/template pairs.');
module.exports={configs};
