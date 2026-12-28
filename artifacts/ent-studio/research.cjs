const {chromium}=require('C:/Users/Lenovo/AppData/Local/Temp/digidr-demo-check/node_modules/playwright-core'),sharp=require('C:/Users/Lenovo/AppData/Local/Temp/hp-review/node_modules/sharp'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const urls=['microsite-aditya-ruia','microsite-arunoday-mondal','ENT (22)/microsite-ent-23-female','Homeopathy (27)/microsite-homeopathy-35-male','https://www.awwwards.com/websites/health-medical/','https://www.behance.net/gallery/161939739/Medical-Clinic-Website-Redesign','https://dribbble.com/shots/27951551-Otiva-Ear-Hearing-Clinic-Concept-Website','https://www.apple.com/airpods-pro/','https://www.cochlear.com/us/en/home','https://www.bang-olufsen.com/en/us','https://www.sonova.com/en','https://stripe.press/','https://www.aman.com/','https://www.hearinglife.com/'];
(async()=>{const browser=await chromium.launch({channel:'chrome'}),ctx=await browser.newContext({ignoreHTTPSErrors:true,reducedMotion:'reduce'});let tiles=[];await ctx.route(/googletagmanager|clarity.ms|digidrapi|google-analytics/,r=>r.fulfill({body:'{}'}));
for(let i=0;i<urls.length;i+=3)await Promise.all(urls.slice(i,i+3).map(async(u,j)=>{
const p=await ctx.newPage(),n=i+j;try{for(let [idx,w] of [1440,375].entries()){
await p.setViewportSize({width:w,height:900});if(!idx)await p.goto(n<4?pathToFileURL(path.resolve(u+'/index.html')).href:u,{waitUntil:'domcontentloaded',timeout:18000}).catch(()=>{});
await p.waitForTimeout(idx?700:2400);let buf=await p.screenshot({type:'jpeg',quality:82,timeout:6500});fs.writeFileSync(__dirname+'/look-'+n+'-'+w+'.jpg',buf);
tiles.push({input:await sharp(buf).resize(idx?90:340).jpeg().toBuffer(),top:Math.floor(n/2)*218,left:n%2*440+idx*345})}
console.log(n,(await p.title()).slice(0,55))}catch(err){console.log(n,err.message.slice(0,85))}finally{await p.close()}
}));
await browser.close();fs.writeFileSync(__dirname+'/references.json',JSON.stringify(urls));await sharp({create:{width:880,height:1526,channels:3,background:'#ccc'}}).composite(tiles).jpeg({quality:88}).toFile(__dirname+'/research.jpg')
})()
