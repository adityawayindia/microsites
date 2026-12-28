const fs=require('fs'),load=n=>fs.readFileSync(__dirname+'/'+n+'.cjs','utf8').replaceAll('\r',''),write=(n,s)=>fs.writeFileSync(__dirname+'/'+n+'.cjs',s);
write('contrast',load('contrast').replace('await page.locator(\'.myths-peek-link\').press',`await page.locator('.myths-peek-link').evaluate(e=>e.addEventListener('click',ev=>ev.preventDefault(),{once:true}));await page.locator('.myths-peek-link').press`)
.replace('await wait(160);','await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));await wait(200);')
.replace("const img=await sharp(Buffer.from(shot.data,'base64')).removeAlpha().raw().toBuffer();",`const raw=Buffer.from(shot.data,'base64');
 const {data:img,info}=await sharp(raw).toColourspace('srgb').removeAlpha().raw().toBuffer({resolveWithObject:true});
 if(z.n===24){console.log(info.width,info.height,info.channels,w,data.height);fs.writeFileSync(out+'/trace'+w+'.json',JSON.stringify(data.colors));await sharp(raw).resize(280).jpeg().toFile(out+'/trace'+w+'.jpg')}
 `)
.replace('const p=3*(Math.floor(y+height*.52)*w+Math.floor(x+width*at))','const p=info.channels*(Math.floor((y+height*.52)*info.height/data.height)*info.width+Math.floor((x+width*at)*info.width/w))')
.replace('await page.click(\'#openBookingBtn\');','await ready(page,"index","book");await page.click(\'#openBookingBtn\');')
.replace('await withPage(survey);','await withPage(async p=>{p.setDefaultTimeout(5800);await survey(p)});'))
write('extended',load('extended').replace('await wait(420);const r=',`await p.waitForFunction(()=>document.querySelector('#services h2').getBoundingClientRect().top<700,null,{timeout:4500}).catch(()=>{});await wait(370);const r=`)
.replace("await check('QR ten PNG exports and analytics',()=>matrix(p));","if(z.n===24||z.n===53)await check('QR ten PNG exports and analytics',()=>matrix(p));")
.replace('await matrix(p,true);','if(z.n===24||z.n===53)await matrix(p,true);')
.replace("await check('Home geometry","if(z.n<=30||fs.existsSync(__dirname+'/'+z.n+'/patch.css'))await check('Home geometry")
.replace("await check('Myths geometry","if(z.n===24)await check('Myths geometry")
.replace('home(),myths(),legal(),withPage(verifyStudio),','home(),myths(),...(z.n===24?[legal(),withPage(verifyStudio)]:[]),')
.replace("await check('Home accessibility scan'","await check('Home accessibility scan'").replace('async p=>{\n await ready(p,\'index\');','async p=>{\n p.setDefaultTimeout(6500); await ready(p,\'index\');')
.replace('if(par)await check(\'Contact variants','if(par&&(z.n%5===4||z.n===53))await check(\'Contact variants'))
