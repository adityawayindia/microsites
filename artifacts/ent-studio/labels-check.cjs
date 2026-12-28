const fs=require('fs'),assert=require('node:assert/strict'),{edition,root,modules}=require('./build.cjs'),sharp=require(modules+'sharp');
const widths=[320,375,768,1024,1440,1900],row=82,col=300;
function check(deck){
 const parent=deck?document.querySelector('digidr-ent-myths').shadowRoot:document;
 const labels=Array.from(parent.querySelectorAll(deck?'.intro .eyebrow,.claim-label,.answer-eyebrow':'.expert-badge,[data-ent-label]'));
 const box=e=>e.getBoundingClientRect(),css=e=>getComputedStyle(e);
 const canvas=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 const l=(...colors)=>{canvas.fillStyle='white';canvas.fillRect(0,0,1,1);for(const c of colors){canvas.fillStyle=c;canvas.fillRect(0,0,1,1)}
 return [...canvas.getImageData(0,0,1,1).data].slice(0,3).map(v=>v/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((v,x,i)=>v+x*[.2126,.7152,.0722][i],0)+.05};
 const contrast=(a,b)=>+Math.max(a/b,b/a).toFixed(2);
 return labels.map((el,i)=>{
 const icon=el.querySelector('i,svg'),b=box(el),g=box(icon),s=css(el),ic=css(icon),name=el.textContent.trim(),bg=s.backgroundColor,ink=s.color,chip=ic.backgroundColor;
 const issues=[];
 if(!g.width||!g.height||ic.visibility==='hidden'||!Number(ic.opacity)||icon.getAttribute('aria-hidden')!=='true'||(!deck&&(!document.fonts.check('900 14px "Font Awesome 6 Free"')||getComputedStyle(icon,'::before').content==='none')))issues.push('icon');
 if(!b.width||b.x<-.5||b.right>innerWidth+.5||el.scrollWidth>el.clientWidth+1||g.x<b.left-1||g.right>b.right+1||g.y<b.y-1||g.bottom>b.bottom+1)issues.push('bounds');
 if(!deck&&Math.abs(parseFloat(s.fontSize)-(i===0?(innerWidth>640?13.68:12.825):15.39))>.02)issues.push('size');
 const text=contrast(l(bg),l(ink)),symbol=contrast(l(bg,chip),l(ic.color));
 if(text<4.5||symbol<3)issues.push('contrast');
 if(document.documentElement.scrollWidth>innerWidth)issues.push('overflow');
 return {name,x:Math.round(b.left+scrollX),y:Math.round(b.top+scrollY),w:Math.round(b.width),h:Math.round(b.height),text,symbol,size:s.fontSize,icon:deck?'svg':icon.className,issues};
 })
}
async function inspect({withPage,par,z,ready,size,out,errors,wait}){
 const data={scale:.75},images=[];
 await Promise.all([false,true].map(deck=>withPage(async p=>{
 const cdp=await p.context().newCDPSession(p);
 await ready(p,deck?'myth-busters':'index',deck?'normal':'feed');
 await p.keyboard.press('Escape');
 if(!deck)await p.waitForSelector('.social-post-card:not(.is-placeholder)');
 await p.evaluate(async()=>{document.querySelectorAll('main section,footer').forEach(el=>el.scrollIntoView({behavior:'instant'}));scrollTo({top:0,behavior:'instant'});await document.fonts.ready});
 await wait(210);
 for(const [k,w] of widths.entries()){
 await size(p,w,920);
 await wait(350);
 await p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
 const info=await p.evaluate(check,deck);
 if(info.length!==(deck?3:9))throw Error(JSON.stringify(info));
 data[(deck?'myths-':'home-')+w]=info;
 const scale=.75,shot=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:86,optimizeForSpeed:true,captureBeyondViewport:true,clip:{x:0,y:0,width:w,height:Math.ceil(Math.max(...info.map(a=>a.y+a.h)))+6,scale}});
 const {data:buf,info:{width:W,height:H}}=await sharp(Buffer.from(shot.data,'base64')).removeAlpha().raw().toBuffer({resolveWithObject:true});
 for(const [i,a] of info.entries()){
 const left=Math.max(0,Math.round(a.x*scale)-6),top=Math.max(0,Math.round(a.y*scale)-5),width=Math.min(col-2,Math.round(a.w*scale)+14,W-left),height=Math.min(row-2,Math.round(a.h*scale)+12,H-top);
 const input=Buffer.alloc(width*height*3);
 for(let j=0;j<height;j++){let pos=((j+top)*W+left)*3;buf.copy(input,j*width*3,pos,pos+width*3)}
 images.push({left:k*col,top:(i+(deck?9:0))*row,input,raw:{width,height,channels:3}});
 }
 }
 if(deck){
 const scope=p.locator('digidr-ent-myths');await scope.locator('[data-action="reveal"]').click();await scope.locator('.fact-stamp svg').first().waitFor({state:'visible'});
 }
 })));
 const issues=Object.entries(data).filter(([key])=>key!=='scale').flatMap(([key,items])=>items.filter(a=>a.issues.length).map(a=>[key,a.name,a.issues,a.text,a.symbol,a.size]));
 fs.writeFileSync(out+'/labels.json',JSON.stringify({issues,errors:[...errors],data},null,1));
 await sharp({create:{width:col*6,height:row*12,channels:3,background:'#e0e6ea'}}).composite(images).jpeg({quality:93}).toFile(out+'/labels.jpg');
 if(issues.length)console.log(z.n,par,issues.length,issues.slice(0,2));
}
module.exports={inspect};
if(require.main===module)(async()=>{
 process.env.ENT_LABEL_TEST=process.env.ENT_PANEL='1';
 const {review,chromium}=require('./check.cjs'),browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-gpu','--disable-background-timer-throttling']});
 try{
 for(let n=+process.argv[2];n<=+process.argv[3];n++){
 const z=edition(n);
 await Promise.all([false,true].map(par=>review(browser,z,par,root+z.slug+(par?'-param':''))));
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
