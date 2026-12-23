const fs=require('fs'),{root,modules}=require('./build.cjs'),cheerio=require(modules+'cheerio');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
module.exports=(z,par)=>{
 const dir=root+z.slug+(par?'-param':'')+'/';
 const edit=(name,fn)=>{let f=dir+name,h=fs.readFileSync(f,'utf8'),t=fn(h);if(t!==h)fs.writeFileSync(f,t)};
 let faq='';
 if(!par){let $=cheerio.load(fs.readFileSync(dir+'index.html','utf8'));faq=$('.faq-item').toArray().map(x=>'<i data-question="'+esc($(x).find('.faq-question span').text().trim())+'" data-answer="'+esc($(x).find('.faq-answer p').text().trim())+'"></i>').join('')}
 for(const f of ['index','myth-busters','privacy-policy','terms-of-service'])edit(f+'.html',h=>{
  h=h.replaceAll('aria-label="Call practice"','aria-label="Call Doctor"').replaceAll('aria-label="WhatsApp not linked"','aria-label="WhatsApp not enabled"');
  if(par)h=h.replace(', {{awards}}, {{education}}{{#hasmic}}, Registration No. {{mci}}, {{council}}{{/hasmic}}','{{#awards}}, {{awards}}{{/awards}}{{#education}}, {{education}}{{/education}}{{#hasmic}}, Registration No. {{mci}}{{#council}}, {{council}}{{/council}}{{/hasmic}}')
  .replace('Phone: <a href="tel:+{{code}}{{phone}}">+{{code}}-{{phone}}</a>','Phone: {{#phone}}{{#code}}<a href="tel:+{{code}}{{phone}}">+{{code}}-{{phone}}</a>{{/code}}{{^code}}{{phone}}{{/code}}{{/phone}}{{^phone}}Phone number unavailable{{/phone}}')
  .replace('Email: <a href="mailto:{{email}}">{{email}}</a>','Email: {{#email}}<a href="mailto:{{email}}">{{email}}</a>{{/email}}{{^email}}Email unavailable{{/email}}');
  else{
   h=h.replace('Effective Date:</strong> 11 December 2026','Effective Date:</strong> [Insert Date]').replace('</strong>, , . It is hosted','</strong>, BHMS, Registration No. [Registration No.], [Council]. It is hosted');
   if(f!=='index'&&faq)h=h.replace(/(<i data-question="[^"]*" data-answer="[^"]*"><\/i>)+/,()=>faq)
  }
  return h.replace(/(script\/chatbot\.js)\?v=[\w.-]+/g,'$1?v=hm-access-2').replace(/(script\/index\.js)\?v=[\w.-]+/g,'$1?v=hm-consent-3').replace(/(profile-qr\.(?:css|js))\?v=[\w.-]+/g,'$1?v=hm-rail-4')
 });
 edit('script/index.js',s=>s.replace('if (!consentDialog || !consentAgree || !consentAgree.disabled) return;', 'if (!consentModal?.classList.contains("is-open") || !consentDialog || !consentAgree || !consentAgree.disabled) return;'));
 edit('script/chatbot.js',s=>s.replace(/id="chatbotFab" aria-label="[^"]+"/,'id="chatbotFab" aria-label="Ask Doctor — open chat, 1 new message"').replace('id="chatbotBadge" aria-label="1 new message">1</span>','id="chatbotBadge" aria-hidden="true"></span>'));
 edit('script/profile-qr.js',s=>{
 s=s.replace('aria-label="Show doctor QR code"','aria-label="QR — Know Your Doctor — View QR code"');
 s=s.replace(/(?:^ *\/\/ Keep the invitation attached[\s\S]*?)?^    const intro = setTimeout/m,()=>'    '+fs.readFileSync(__dirname+'/invite.js','utf8').trim()+'\n    const intro = setTimeout').replace(/(        qrButton.classList.add\('qr-intro'\);)(?:\s*placeInvitation\(\);)?/,'$1\n        placeInvitation();');
 new (require('node:vm').Script)(s);
 return s
 });
 edit('styles/profile-qr.css',s=>s.split('/* Preserve the scan')[0].trimEnd()+'\n'+fs.readFileSync(__dirname+'/compact.css','utf8').trim()+'\n');
}
