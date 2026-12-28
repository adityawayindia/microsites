const fs=require('fs'),load=n=>fs.readFileSync(__dirname+'/'+n+'.cjs','utf8').replaceAll('\r',''),write=(n,s)=>fs.writeFileSync(__dirname+'/'+n+'.cjs',s);
write('contrast',load('contrast').replace(/let shot=await cd\.send.*\n const raw=.*\n/,`await page.bringToFront();const raw=await page.screenshot({type:'png',fullPage:true,animations:'disabled',timeout:30000});\n`).replace('await wait(200);','await wait(280);'))
write('extended',load('extended').replace(/const snap=await session.send.*\n const jpg=Buffer.from.*\n/,`await p.bringToFront();const jpg=await p.screenshot({type:'jpeg',fullPage:true,quality:82,animations:'disabled',timeout:30000});\n`).replace('if(z.n===24||z.n===53)','if(z.n===53)').replace('if(z.n===24||z.n===53)','if(z.n===53)').replace('if(z.n===24)await check','if(z.n===53)await check').replace('...(z.n===24?[legal(),withPage(verifyStudio)]:[])','...(z.n===53?[legal(),withPage(verifyStudio)]:[])').replace('if(z.n<=30||fs.existsSync','if((z.n<=30&&z.n!==24)||fs.existsSync'))
for(let [n,s]of Object.entries({
32:'#main-content #about .practice-photograph{object-position:67% center}',
33:'#home .hero-image{object-position:50% top}',
35:'@media(min-width:901px){#main-content #about .practice-photograph{max-height:380px;object-position:center 40%}}',
36:'#main-content #about .practice-photograph{object-position:right center}',
37:'@media(min-width:1051px){#home .hero-tools{justify-content:center}}#home .hero-image{object-position:50% top}',
40:'@media(min-width:1051px){#home .social-links{justify-content:center}#home .hero-content{row-gap:38px}}'
}))fs.writeFileSync(__dirname+'/'+n+'/patch.css',s);
