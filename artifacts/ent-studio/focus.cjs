const fs=require('fs');
module.exports=async({withPage,ready,size,par,wait,z,sharp,dir,out,errors,capture})=>withPage(async p=>{
const log=[];
for(let w of [768,1440,375]){
await size(p,w);await ready(p,'index','book');await p.keyboard.press('Escape');
await p.focus('[data-profile-share]');await p.keyboard.press('Tab');
await p.waitForSelector('.qr-invite:visible',{timeout:3500});await wait(330);
const v=await p.evaluate(()=>{let q=s=>document.querySelector(s),b=q('.qr-invite'),r=b.getBoundingClientRect(),a=q('.hero-book').getBoundingClientRect();return {w:innerWidth,keyboard:document.activeElement===q('[data-profile-qr]'),visible:getComputedStyle(b).visibility==='visible',bounds:[r.x,r.y,r.width,r.height],cta:[a.x,a.y,a.width,a.height],clear:r.right<=a.left||r.left>=a.right||r.bottom<=a.top||r.top>=a.bottom}});
await capture(p,'tab-'+w);await p.keyboard.press('Enter');await p.waitForSelector('#profile-qr[open]');await p.keyboard.press('Escape');await p.waitForSelector('#profile-qr[open]',{state:'hidden'});await wait(220);v.returned=await p.locator('[data-profile-qr]').evaluate(e=>e===document.activeElement);
log.push(v)}
let pass=log.every(v=>v.visible&&v.clear&&v.keyboard&&v.returned);
fs.writeFileSync(out+'/focus.json',JSON.stringify(log,null,1));console.log(z.n,par,pass);
for(let f of ['deep','survey']){let file=out+'/'+f+'.json',x=JSON.parse(fs.readFileSync(file));x.results=x.results.filter(t=>!t.label.startsWith('QR ready')).concat({label:'QR ready and interactive at three widths',pass,evidence:log,method:'Fresh document, keyboard Tab from Share, Enter, Escape and restored focus.'});fs.writeFileSync(file,JSON.stringify(x,null,1))}
})
