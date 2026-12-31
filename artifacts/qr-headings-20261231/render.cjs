const fs=require('fs'),path=require('path'),assert=require('assert/strict')
const pkg='C:/Users/Lenovo/AppData/Local/Temp/digidr-qr-1798432921832/node_modules/'
const {chromium}=require(pkg+'playwright-core'),{PNG}=require(pkg+'pngjs'),scan=require(pkg+'jsqr')
const M=require(path.resolve('scripts/mondal-renderer/node_modules/mustache'))
const executablePath='C:/Users/Lenovo/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe'
const read=f=>fs.readFileSync(f,'utf8')
const local='Anaesthesiology (30)/microsite-anaesthesiology-1-male'
const ref='LIVE MICROSITES/dhara-sharma'
const qrdata=file=>{const {data,width,height}=PNG.sync.read(fs.readFileSync(file));return scan(data,width,height)?.data}
const expected=qrdata(local+'/assets/qr-demo.png')
assert(expected)
async function check(){
 const b=await chromium.launch({executablePath})
 try{
 const log=JSON.parse(read(__dirname+'/render-log.json')).filter(x=>x.label==='reference-index')
 for(const [id,d] of [['reference',ref],['standalone',local],['rendered',local+'-param']]){
 for(const file of ['index.html','myth-busters.html']){
 if(id==='reference'&&file==='index.html')continue; const p=await b.newPage({reducedMotion:'reduce'})
 p.setDefaultTimeout(25000)
 const label=id+'-'+file.slice(0,-5)
 let html=read(d+'/'+file).replace(/<meta http-equiv="refresh"[^>]*>/i,"")
 if(d!==local)html=M.render(html,{path:'.',qrcode:'./assets/qr-demo.png?source=qr&fixture=2',profile:'./assets/portrait.webp',full_name:'A. Sample',speciality:'Anaesthesiology',slug:'qr-preview',noWhatsapp:true})
 html=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,t=>/src="[^"]*profile-(?:share|qr)\.js/.test(t)?t:'')
 await p.route('**/*',async r=>{
 const url=new URL(r.request().url()),key=decodeURIComponent(url.pathname.slice(1))
 if(url.hostname!=='qr.test'||key.includes('..'))return r.abort()
 if(key===file)return r.fulfill({contentType:'text/html',body:html})
 if(['assets/qr-demo.png','assets/portrait.webp'].includes(key))return r.fulfill({path:local+'/'+key})
 if(/^(styles\/[\w.-]+\.css|script\/profile-(qr|share)\.js)$/.test(key)&&fs.existsSync(d+'/'+key))return r.fulfill({path:d+'/'+key})
 return r.abort()
 })
 await p.goto('https://qr.test/'+file)
 await p.evaluate(()=>{
 window.events=[];window.shared=0
 const draw=CanvasRenderingContext2D.prototype.fillText
 CanvasRenderingContext2D.prototype.fillText=function(t,x,y,...args){window.events.push([t,y]);return draw.call(this,t,x,y,...args)}
 Object.defineProperties(navigator,{canShare:{value:()=>true},share:{value:async({files})=>{if(files.length===1&&files[0].type==='image/png')window.shared++}}})
 document.querySelector('[data-profile-qr]').click()
 })
 await p.waitForSelector('.qr-download:enabled')
 for(const [width,height] of [[320,568],[375,812],[768,1024],[1440,900],[667,375]]){
 await p.setViewportSize({width,height})
 const data=await p.evaluate(()=>{
 const q=s=>document.querySelector(s),r=s=>q(s).getBoundingClientRect()
 const a=r('#qr-title span'),b=r('#qr-title span+span'),c=r('#qr-subtitle'),t=getComputedStyle(q('#qr-title'))
 return {first:q('#qr-title span').innerText,second:q('#qr-title span+span').innerText,subtitle:q('#qr-subtitle').innerText,rows:a.height/parseFloat(t.lineHeight),size:parseFloat(t.fontSize),lineGap:b.top-a.bottom,gap:c.top-b.bottom,overflow:q('.qr-card').scrollWidth-q('.qr-card').clientWidth}
 })
 assert.equal(data.first,'Know Your Doctor');assert.equal(data.second,'QR Code');assert.equal(data.subtitle,'KYD-QR Studio')
 assert(Math.abs(data.rows-1)<.01&&Math.abs(data.lineGap+.18*data.size)<.04&&data.gap===(height<=530?2:4)&&data.overflow===0,JSON.stringify({label,width,data}))
 await p.locator('#profile-qr').screenshot({path:__dirname+'/'+label+'-'+width+'.png'})
 log.push({label,width,height,...data})
 }
 await p.setViewportSize({width:1440,height:900})
 for(const [fmt,w,h,lh] of [['square',1080,1080,72],['portrait',1080,1350,82],['story',1080,1920,82],['pin',1080,1620,82],['wide',1200,628,62]]){
 for(const mode of ['download','share']){
 await p.evaluate(()=>{window.events=[];window.shared=0})
 await p.click('.qr-'+mode)
 const pending=mode==='download'?p.waitForEvent('download'):null
 await p.click('[data-qr-format="'+fmt+'"]')
 if(pending){
 const dl=await pending,dest=__dirname+'/'+label+'-'+fmt+'.png'
 await dl.saveAs(dest)
 const bytes=fs.readFileSync(dest)
 assert.equal(bytes.readUInt32BE(16),w);assert.equal(bytes.readUInt32BE(20),h)
 assert.equal(qrdata(dest),expected)
 }else await p.waitForFunction(()=>window.shared===1)
 const lines=await p.evaluate(()=>window.events.slice(0,3))
 assert.deepEqual(lines.map(l=>l[0]),['Know Your Doctor','QR Code','KYD-QR Studio'])
 assert(Math.abs(lines[1][1]-lines[0][1]-lh)<.01)
 log.push({label,mode,fmt,lines,scan:pending?'matches source':'mock share'})
 }
 }
 await p.keyboard.press('Escape')
 await p.waitForSelector('#profile-qr',{state:'hidden'})
 console.log('PASS',label)
 await p.close()
 fs.writeFileSync(__dirname+'/render-log.json',JSON.stringify(log,null,2))
 }
 }
 }finally{await b.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})