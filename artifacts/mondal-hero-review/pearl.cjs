const fs=require('fs');
for(const base of ['microsite-arunoday-mondal','microsite-arunoday-mondal-param']){
 const css=base+'/styles/practice.css',svg=base+'/assets/clinical-waves.svg';
 const waves={ivory:'pearl',honey:'sage',fff4d9:'f2f5f0',fffdf8:'fdfdfa',fae9c4:'e5ede7',efc771:'c9dbd2',cca04b:'b2c7be',fff0bd:'e3ede6',dfad52:'b0c9bf','965b15':'77958a',fff3c7:'f3faf7',fff9e7:'f7fcfa',d19c39:'a7bdb4',fffbef:'fdfdf9',ffedbb:'ecf5ef',fff7d1:'f7fbf9',efc875:'d8e6de'};
 let w=fs.readFileSync(svg,'utf8').replace(new RegExp(Object.keys(waves).join('|'),'g'),s=>waves[s]);
 let raw=fs.readFileSync(css,'utf8'),c=raw.replace(/\r\n/g,'\n');
 const sub=(a,b)=>{if(!c.includes(a))throw Error(a);c=c.replace(a,b)};
 sub('.cta-btn:hover{transform:translateY(-2px);background:var(--accent-dark);color:white}', '.cta-btn:hover{transform:translateY(-2px)}');
 sub('.contact-grid a:hover{color:#fff}', '.contact-grid a:not(.cta-btn):hover{color:#fff}');
 sub('@media(min-width:741px) and (min-height:481px) {\n .site-header>.profile-side-rail', '.site-header>.profile-side-rail {--rail-brand:#3c574f;--rail-dark:#293e38;--rail-light:#f6faf7;--rail-call-hover:white}\n@media(min-width:741px) and (min-height:481px) {\n .site-header>.profile-side-rail');
 sub('box-shadow:var(--lens),0 10px 30px #5f3c0c21}', 'box-shadow:inset 1px 1px 2px white,0 10px 30px #203e3426}');
 sub('  --gold-ink:', '  --action-ink:#30240f;\n  --action-rim:inset 0 0 0 1px #bc8c32,inset 0 3px 3px #fffffff2,inset 0 -3px 5px #ac731848;\n  --gold-ink:');
 c=c.replace(/\.cta-btn,\.booking-submit-btn:not\(:disabled\)[\s\S]+?(?=\/\* The portrait)/, `/* Champagne glass for primary actions. Keep the rim inside the tap target. */
:is(.cta-btn,.booking-submit-btn,.booking-popup-ok):not(:disabled) {
  --glint:32%;
  border:0;color:var(--action-ink);
  background:
    linear-gradient(113deg,transparent calc(var(--glint) - 17%),#fff9 var(--glint),transparent calc(var(--glint) + 16%)),
    linear-gradient(176deg,#fff3c7f7,#f8d577ed 48%,#eabd5af5 77%,#ffe199f7);
  backdrop-filter:blur(14px);
  box-shadow:var(--action-rim),0 5px 8px -4px #8b5b143b,0 12px 24px -12px #9765154d;
}
:is(.cta-btn,.booking-submit-btn,.booking-popup-ok):not(:disabled):is(:hover,:focus-visible) {
  --glint:67%;
  color:var(--action-ink);opacity:1;
  box-shadow:var(--action-rim),0 10px 20px -7px #94611755;
}
.cta-btn :is(i,span),.consent-agree-btn:not(:disabled) span {color:inherit}
`);
 sub('.contact-actions .cta-btn {background:white;box-shadow:var(--lens)}\n.contact-actions .cta-btn:hover {background:var(--brand-light);color:var(--brand-dark)}\n','');
 sub('    .site-header .cta-btn:hover,.hero-section .cta-btn:hover {transform:translateY(-2px);box-shadow:inset 0 2px 2px #fff3d54a,0 14px 26px -9px #35210675}\n','');
 sub('.hero-stage {\n position:', '.hero-stage {\n --brand:#3d564b;--brand-dark:#25342e;--muted:#505c56;--brand-light:#e9f0eb;\n position:');
 sub('background:#fcf5e9 url','background:#f6f8f4 url');
 sub('color:#352316}', 'color:#222e29}');
 sub('.specialty {color:#825411;', '.specialty {color:var(--brand);');
 sub('.specialty svg {width:1em;height:1em;flex:none;color:var(--gold-ink)}','.specialty svg {width:1em;height:1em;flex:none}');
 sub('gap:13px;color:#49372a','gap:13px;color:#3a4741');
 sub('text-align:center;color:#86581b','text-align:center;color:var(--brand)');
 sub('border-color:#d6b986;box-shadow:none;background:#ffffff80','border-color:#a5b4ac;color:var(--brand-dark);box-shadow:inset 0 2px 3px white;background:#ffffffaa');
 sub('.social-links .social {color:#7d4806;', '.social-links .social {color:var(--brand);');
 sub('background:transparent;color:#6d5f53','background:transparent;color:#59655f');
 sub('.social-links a.social:hover {background:#f9e7c7}', '.social-links a.social:hover {background:var(--brand-light)}');
 sub('#e7bc6980 70%','#d7e7de80 70%');
 sub('0 28px 62px -23px #8b551063','0 28px 62px -23px #223f3563');
 sub('0 14px 36px -14px #8b551055','0 14px 36px -14px #223f3555');
 sub('background:#f3e5c5;border:1px solid','background:#e2e7e2;border:1px solid');
 sub('148deg,#fffdf7,#f6e7cd 54%,#cbaa77','148deg,#fdfdf9,#edece6 54%,#a4b1aa');
 sub('saturate(.64) sepia(.17)','saturate(.65)');
 sub('solid #c5a15d;border-image:linear-gradient(90deg,#b07921,#f1d497 40%,#eadbc2)','solid #c8d4cd;border-image:linear-gradient(90deg,#849f92,#c4d3ca 40%,#d4ded8)');
 sub('border-left:1px solid #986b263b','border-left:1px solid #455f543b');
 sub('word-break:normal;color:#554639','word-break:normal;color:var(--muted)');
 sub('background:#fffaf1;box-shadow:0 0 0 100vw #fffaf1','background:#f6f8f5;box-shadow:0 0 0 100vw #f6f8f5');
 sub('#fffdf7,#f9eccc 40%,#fffaf1 65%','#fdfdfb,#e2ebe4 40%,#f6f8f5 65%');
 sub('linear-gradient(transparent,#fffaf1 40%)','linear-gradient(transparent,#f6f8f5 40%)');
 sub('.booking-modal .booking-submit-btn:disabled {background:#655646;color:white;opacity:1;border-color:#655646}', '.booking-modal .booking-submit-btn:disabled,.consent-agree-btn:disabled {background:#e4e8e5;color:#47514c;opacity:1;border-color:#ccd3ce}\n.consent-agree-btn:disabled span {color:inherit}\n.chatbot-fab-wrap .chatbot-fab {background:#fffffff0;backdrop-filter:blur(12px);border:1px solid #ffffffd9;box-shadow:0 5px 18px #1e372d33}\n.chatbot-fab-wrap .chatbot-fab:hover {background:white;border-color:#83998e}\n.chatbot-fab-wrap .chatbot-fab-text {color:#24332c}');
 if(!c.includes('Champagne glass'))throw Error('CTA');
 fs.writeFileSync(css,raw.includes('\r\n')?c.replace(/\n/g,'\r\n'):c);
 fs.writeFileSync(svg,w);
}
