const fs=require('node:fs'),hash=s=>require('node:crypto').createHash('sha256').update(s).digest('hex').slice(0,10);
const read=f=>fs.readFileSync(f,'utf8'),write=(p,data)=>fs.writeFileSync(p,data);
const local='../../LIVE MICROSITES/amit-roy',src='../../Nephrology (30)/microsite-nephrology-21-male';
const css=read('prior.css')
  .replace(/\/\* The portrait and the professional profile[\s\S]*?(?=\/\* The reading column)/,read('hero.css').trim()+'\n\n')
  .replace(/#main-content #home \.hero-role \{\n  font:[\s\S]*?\n\}/,'')
  .replace('@media(max-width:640px){#home .suite-layout {padding-top:58px}}','').trimEnd()+'\n';
function hero(html){
 return html.replace('family=Manrope:wght@500;600;700','family=DM+Serif+Display&amp;family=Manrope:wght@500;600;700')
 .replace('nephrology-edition.css?v=e710c6174f','nephrology-edition.css?v='+hash(css))
 .replace(/(<figure class="suite-image">[^\n]*?)<\/figure>/, '$1\n'+read('mark.svg').trim()+'\n</figure>')
 .replace(/<div class="suite-art" aria-hidden="true">.*?<\/div>/,read('sweep.html').trim());
}
const html=hero(read('prior.html')),source=hero(read('source.html'));
if(!html.includes('renal-mark')||html.includes('prism.webp')||!source.includes('renal-mark')||!css.includes('DM Serif Display'))throw Error('Unexpected hero structure');
if(process.argv.includes('apply')){
 for(const dir of [local,src,src+'-param']){
   const before=read(dir===src?'source.html':'prior.html');
   if(![before,dir===src?source:html].includes(read(dir+'/index.html'))||![read('prior.css'),css].includes(read(dir+'/styles/nephrology-edition.css')))throw Error('Local changes: '+dir);
 }
 for(const dir of [local,src,src+'-param']){
   write(dir+'/index.html',dir===src?source:html);
   write(dir+'/styles/nephrology-edition.css',css);
 }
}
write('preview.css',css);write('sample.html',source);write('preview.html',html);console.log(hash(css));
