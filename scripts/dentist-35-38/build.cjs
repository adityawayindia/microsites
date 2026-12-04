const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve('.'),here=__dirname;
const configs={
35:{name:'Glacier',brand:'#205369',dark:'#143b4d',light:'#d9e9ef',second:'#426777',bg:'#f6f9fb',bg2:'#e9f1f5',text:'#21333e',muted:'#475d69',border:'#c5d6df',accent:'#84415e',accentDark:'#663048',rgb:'132,65,94',heading:"'Inter',sans-serif",body:"'Inter',sans-serif",fonts:'Inter:wght@100..900'},
36:{name:'Folio',brand:'#35466c',dark:'#222f4c',light:'#e1e7f1',second:'#536685',bg:'#fafbfc',bg2:'#edf0f5',text:'#252e40',muted:'#505b6e',border:'#c9d0dd',accent:'#983d50',accentDark:'#752b3b',rgb:'152,61,80',heading:"'Outfit',sans-serif",body:"'Inter',sans-serif",fonts:'Outfit:wght@100..900&family=Inter:wght@100..900'},
37:{name:'Atelier',brand:'#754b3f',dark:'#50332b',light:'#eadbd2',second:'#805f50',bg:'#fbf8f4',bg2:'#f0e9e2',text:'#382e2a',muted:'#67584f',border:'#d6c7bb',accent:'#286266',accentDark:'#1c484c',rgb:'40,98,102',heading:"'DM Serif Display',Georgia,serif",body:"'DM Sans',sans-serif",fonts:'DM+Serif+Display&family=DM+Sans:wght@100..1000'},
38:{name:'Conservatory',brand:'#335d4d',dark:'#203e33',light:'#dce9e1',second:'#526c5d',bg:'#f8faf7',bg2:'#eaf0e9',text:'#29382e',muted:'#506054',border:'#c6d4c9',accent:'#754969',accentDark:'#59364f',rgb:'117,73,105',heading:"'Manrope',sans-serif",body:"'Manrope',sans-serif",fonts:'Manrope:wght@200..800'}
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
 css+=composition.replaceAll('@media(max-width:640px)','@media(max-width:760px)')+'\n'+fs.readFileSync(path.join(here,'finish.css'),'utf8').replace('@media(max-width:640px)','@media(max-width:760px)');
 for(const param of [false,true]){
  const dest=source+(param?'-param':'');fs.writeFileSync(path.join(dest,'styles/style.css'),css);
  for(const page of ['index.html','myth-busters.html','privacy-policy.html','terms-of-service.html']){
   const f=path.join(dest,page);let html=fs.readFileSync(f,'utf8');
   html=html.replace(/https:\/\/fonts.googleapis.com\/css2\?[^"\s]+/g,'https://fonts.googleapis.com/css2?family='+c.fonts.replaceAll('&','&amp;')+'&amp;display=swap');
   html=html.replace(/(<meta name="theme-color" content=")[^"]+/,`$1${c.brand}`);
   html=html.replace(/<span class="share-label">Call Doctor<\/span>/g,'<span class="share-label" data-disabled-label="Not Enabled">Call Doctor</span>');
   html=html.replace(/data-profile-call(?![^>]*data-ga-label)/g,'data-profile-call data-ga-label="Call practice"');
   if(param)html=html.replace(/href="(privacy-policy|terms-of-service)\.html"/g,'href="/{{slug}}/$1"');
   if(page==='index.html'){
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
   fs.writeFileSync(f,html);
  }
  const js=path.join(dest,'script/index.js');let script=fs.readFileSync(js,'utf8');script=script.split('/* Render optional profile and address fields without empty punctuation. */')[0].trimEnd();
  script=script.replace('var isTruncated = content.scrollHeight > content.clientHeight + 2;','var isTruncated = wrap.classList.contains("is-expanded") || content.scrollHeight > content.clientHeight + 2;');
  fs.writeFileSync(js,script+'\n'+normalize);
  const rail=path.join(dest,'script/profile-share.js');let share=fs.readFileSync(rail,'utf8');
  share=share.replace("link.querySelector('.share-label').textContent = 'Not Enabled';","(link.querySelector('[data-disabled-label]') || link.querySelector('.share-label')).textContent = 'Not Enabled';");
  share=share.replace("const title = document.querySelector('h1')?.textContent.trim() || document.title;","const title = document.querySelector('.brand-name')?.textContent.trim() || document.title;");
  share=share.replace("    copy.hidden = true;\n    status.textContent = '';","    clearTimeout(copiedTimer);\n    share.classList.remove('is-copied');\n    copy.hidden = true;\n    status.textContent = '';");
  fs.writeFileSync(rail,share);const version=crypto.createHash('sha256').update(share).digest('hex').slice(0,8);
  for(const page of ['index.html','myth-busters.html']){const f=path.join(dest,page);fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/profile-share\.js(?:\?v=[^"\s]+)?/g,'profile-share.js?v='+version));}
 }
}
console.log('Updated four source/template pairs.');
module.exports={configs};
