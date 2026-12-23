const fs=require('fs');
for(const dir of ['microsite-arunoday-mondal','microsite-arunoday-mondal-param']){
function edit(file,fn){
 const f=dir+'/'+file,old=fs.readFileSync(f,'utf8'),txt=fn(old.replace(/\r\n/g,'\n'));
 if(!txt||txt===old)throw Error(f)
 fs.writeFileSync(f,old.includes('\r\n')?txt.replace(/\n/g,'\r\n'):txt)
}
edit('index.html',c=>c.replace(/^ +<button type="button" class="cta-btn hero-book".*\n/m,'')
.replace(/^ +<a class="directions".*\n/m,'')
.replace('assets/river.webp" loading="lazy"','assets/village-clinic.webp" width="1774" height="887" loading="lazy" decoding="async"')
.replace('assets/stethoscope-photo.png" alt="" width="350" height="420"','assets/stethoscope-steel.webp" alt="" width="490" height="565"')
.replace(/(<p>&copy; 2026 Dr\..*?All rights reserved\.<\/p>)/,'$1\n      <p class="photo-credit"><a href="https://commons.wikimedia.org/wiki/File:Doctors_stethoscope_2.jpg" target="_blank" rel="noopener noreferrer">Doctors stethoscope 2</a> by Stethoscopes · Background removed and image rotated · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a></p>'))
edit('script/practice.js',c=>c.replace('This recognition and the clinic directions belong only to this practice.',"Show this recognition and community work only on Dr. Mondal’s profile.").replace(/  if \(!own \|\| !portrait\) return;[\s\S]*?(?=\n\}\)\(\);)/,'').replace('.observe(header);\n\n})();','.observe(header);\n})();'))
edit('styles/practice.css',c=>c.replace(/^\s*\.contact-item \.directions \{[^\n]+\n/m,'\n')
.replace(/^ +\.contact-section \.directions:hover .*\n/m,'')
.replace(/^ +\.hero-book:after \{animation:glint.*\n/m,'')
.replace(/^ +@keyframes glint .*\n/m,'')
.replace(/\.hero-book(?::after)?,/g,'').replace(':is(p,.directions)','p').replace(/,\.directions(:hover)?/g,'')
.replace(/\.hero-tools :is\(\.cta-btn,\.locations\)/g,'.hero-tools .locations')
.replace('.hero-tools {gap:14px}\n','').replace(' .hero-tools {gap:8px}\n','')
.replace(/ +\.hero-tools \.locations \{padding-inline:.*\n/g,'\n')
.replace(' rotate:-12deg;', ' rotate:157deg;').replace('rotate:-9deg','rotate:160deg')
.replace('width:31%;height:auto;pointer-events:none;', 'width:32%;height:auto;pointer-events:none;')
.replace('isolation:isolate;position:relative;padding-block:var(--section-space);background:#f9f4e9','isolation:isolate;position:relative;padding-block:var(--section-space);background:#fbf5eb')
.replace('object-fit:cover;object-position:70% 60%;z-index:-2}', 'object-fit:cover;z-index:-2}\n.sujan>img {left:auto;width:90%;object-position:50% 44%}')
.replace('linear-gradient(90deg,#fff9eee3 10%,#fff9eecc 36%,transparent 66%)','linear-gradient(90deg,#fbf5eb 10%,#fbf5ebde 23%,#fbf5eb70 38%,transparent 52%)')
.replace('.story {max-width:48%;','.story {max-width:min(43%,520px);')
.replace('  .story {max-width:60%}\n','')
.replace('  .story {max-width:none}\n  .sujan {padding:36px 0 49vw}\n  .sujan>img {height:60vw;top:auto;object-position:right center}\n  .sujan:before {background:linear-gradient(#fff9ee,transparent);inset:auto 0 34vw;height:26vw}\n','')
.replace('@media(max-width:960px) {','@media(max-width:1000px) {\n  .sujan {--scene:clamp(360px,80vw,565px);padding:36px 0 calc(var(--scene) * .87)}\n  .sujan>img {width:100%;height:var(--scene);top:auto;object-position:96% center}\n  .sujan:before {background:linear-gradient(#fbf5eb,transparent 24%);inset:auto 0 0;height:var(--scene)}\n  .sujan .story {max-width:680px;margin-inline:auto}\n}\n@media(max-width:960px) {')
.replace('.footer-bottom-row {color:#faf0df;padding-top:20px}', '.footer-bottom-row {color:#faf0df;padding-top:20px}\n.site-footer .photo-credit {margin-top:8px;color:#f6e6c9}\n.site-footer .photo-credit a {color:inherit;text-decoration:underline;text-underline-offset:3px}'))
}
