const {root,edition}=require('./build.cjs'),fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),assert=require('assert/strict'),path=require('path');
const stats={folders:0,html:0,qr:0,issues:[],pagesWithFooters:0,bookingTests:0,assets:0,layouts:new Set(),glassDetails:new Set(),urls:new Set()};
for(let n=35;n<=64;n++)for(let param of [false,true]){
 const z=edition(n),s=root+z.slug,f=s+(param?'-param':'');
 let footer,check=(label,test)=>{if(!test)stats.issues.push([n,param,label])};
 const pages=['index','myth-busters','privacy-policy','terms-of-service'];
 let results=JSON.parse(read(__dirname+'/'+n+'/'+(param?'param':'source')+'/results.json'));
 stats.bookingTests+=results.submits.length;
 check('submission',results.submits.join('/')==='offline/online');
 check('assets and scripts',['assets','script','styles'].every(d=>fs.existsSync(f+'/'+d)));
 check('verification folder',!fs.existsSync(f+'/verification'));
 stats.folders++;
 for(let p of pages){let h=read(f+'/'+p+'.html');stats.html++;
 const foot=h.match(/<footer class="site-footer">([\s\S]*?)<\/footer>/)?.[1].replace(/\s+/g,' ').replace(/(href=")(?:index\.html)?#/g,'$1#').replace(/href="(?:\.\/)?index\.html"/g,'href="#home"').replace(/href="#"/g,'href="#home"');
 if(foot)stats.pagesWithFooters++;if(!footer)footer=foot;
 check('footer '+p,footer===foot);
 check('SEO '+p,h.includes('<title>')&&h.includes('rel="canonical"')&&h.includes('twitter:image'));
 if(param)check('hosted image paths '+p,!/(?<!\/\{\{slug\}\}\/)assets\/[\w.-]+\.(?:svg|webp|jpg)/i.test(h));
 for(const [,file] of h.matchAll(/assets\/([\w.-]+\.(?:jpg|png|webp|svg))/g)){stats.assets++;check('missing '+file,fs.existsSync(f+'/assets/'+file))}
 if(h.includes('data-qrcode='))stats.qr++;
 if(p==='index'){stats.layouts.add(z.areas);stats.urls.add(z.photo)}
 }
 if(param)check('matched design',read(f+'/styles/practice.css')===read(s+'/styles/practice.css'));
}
stats.layouts=stats.layouts.size;stats.urls=stats.urls.size;delete stats.glassDetails;
fs.writeFileSync(__dirname+'/integrity.json',JSON.stringify(stats,null,2));console.log(stats.folders,stats.html,stats.qr,stats.layouts,stats.urls,stats.bookingTests,'issues',stats.issues.length,stats.issues.slice(0,5));
