const {chromium}=require('./check.cjs'),{modules}=require('./build.cjs'),fs=require('fs'),{pathToFileURL,fileURLToPath}=require('url'),assert=require('assert/strict'),sharp=require(modules+'sharp');
(async()=>{
 let browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu','--disable-background-networking']});
 try{
 const p=await browser.newPage({viewport:{width:1440,height:900}}),missing=new Set();
 await p.goto(pathToFileURL(__dirname+'/index.html').href);
 const urls=await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>a.href));
 for(let url of urls)if(url.startsWith('file:')&&!fs.existsSync(fileURLToPath(url)))missing.add(url);
 assert.equal(await p.locator('article').count(),30);
 for(let mode of await p.locator('#size option').evaluateAll(os=>os.map(o=>o.value))){
 await p.selectOption('#size',mode);
 const ok=await p.evaluate(async()=>{let images=[...document.querySelectorAll('article img')];await Promise.all(images.map(async img=>{img.loading='eager';try{await img.decode()}catch{await new Promise(r=>setTimeout(r,80));await img.decode().catch(()=>{throw Error(img.src)})}}));return images.every(i=>i.naturalWidth>0)});
 assert(ok);
 }
 await p.selectOption('#size','param/portrait-1440');
 for(let w of [1440,375]){
 await p.setViewportSize({width:w,height:900});await p.evaluate(async()=>{await document.fonts.ready;scrollTo(0,0);await Promise.all([...document.querySelectorAll('article img')].map(i=>i.decode()))});
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await sharp(await p.screenshot({type:'jpeg'})).resize(Math.min(w,900)).jpeg().toFile(__dirname+'/catalog-'+w+'.jpg');
 await p.locator('[data-open]').first().click();assert(await p.locator('dialog[open]').isVisible());await p.keyboard.press('Escape');
 }
 await p.locator('input').fill('Priya Kumar');assert.equal(await p.locator('article:visible').count(),1);
 console.log('Gallery links',urls.length,'missing',missing.size,[...missing].slice(0,3));assert(!missing.size)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
