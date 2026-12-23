const {chromium}=require('C:/Users/Lenovo/AppData/Local/Temp/digidr-demo-check/node_modules/playwright-core');
const sharp=require('C:/Users/Lenovo/AppData/Local/Temp/hp-review/node_modules/sharp');
const fs=require('fs');process.chdir(__dirname);
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true});let shots=[];
await Promise.all(['https://stripe.press/','https://www.apple.com/os/ios/','https://www.aman.com/','https://www.aesop.com/'].map(async(url,i)=>{
const p=await browser.newPage({ignoreHTTPSErrors:true});try{await p.goto(url,{waitUntil:'domcontentloaded',timeout:30000});console.log(url,await p.title());
for(let w of [1440,375]){await p.setViewportSize({width:w,height:900});await p.waitForTimeout(1800);let input=await p.screenshot({path:'ref-'+i+'-'+w+'.jpg',type:'jpeg',timeout:12000});shots.push({input:await sharp(input).resize({height:240}).png().toBuffer(),left:i*500+(w===375?390:0),top:0})}}catch(e){console.log(e.message)}await p.close()}));await browser.close();await sharp({create:{width:2000,height:240,channels:3,background:'#ddd'}}).composite(shots).jpeg().toFile('references.jpg')})()
