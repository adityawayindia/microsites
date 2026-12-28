const fs=require('fs'),{modules,edition,root}=require('./build.cjs'),sharp=require(modules+'sharp'),proof=require('./driver.cjs');
function lum(rgb){return rgb.slice(0,3).reduce((v,x,i)=>{x/=255;return v+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},.05)}
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function repeated(file,w){
 if(w>=640){
 const src=typeof file==='string'?fs.readFileSync(file):file;
 const px=await sharp(src).extract({top:0,left:0,width:w,height:650}).greyscale().raw().toBuffer();
 for(let dx=320;dx<=w-Math.min(300,Math.round(w*.35));dx++){
 let sum=0;
 for(let i=0;i<1200;i++){
 const j=(i*37%650)*w+(i*71%Math.min(300,Math.round(w*.35)));
 sum+=Math.abs(px[j]-px[j+dx]);
 if(sum>4800)break;
 }
 if(sum<=4800)return true;
 }
 }
 if(process.env.ENT_RENEW==='horizontal')return false;
 const data=await sharp(typeof file==='string'?fs.readFileSync(file):file).extract({top:0,left:0,width:w,height:1600}).resize(80,1600,{fit:'fill'}).greyscale().raw().toBuffer();
 for(let dy=350;dy<=1200;dy++){
 let sum=0;
 for(let i=0;i<300*80;i+=83){sum+=Math.abs(data[i]-data[i+80*dy]);if(sum>1900)break}
 if(sum<=1900)return true
 }
 return false
}
async function combined(n){
 let tiles=[],dir=__dirname+'/'+n+'/';
 for(let par of [false,true])for(let [w,x,y,a,b]of [[1440,0,0,546,303],[768,548,0,305,303],[375,855,0,102,303]]){
 tiles.push({left:x,top:y+305*Number(par),input:await sharp(dir+(par?'param':'source')+'/portrait-'+w+'.jpg').resize(a,b,{fit:'contain',position:'top',background:'#eee'}).jpeg({quality:88}).toBuffer()})}
 await sharp({create:{width:958,height:610,channels:3,background:'#ddd'}}).composite(tiles).jpeg({quality:90}).toFile(dir+'hero.jpg');
 await proof(n)
}
module.exports=async({withPage,ready,size,par,wait,z,dir,out,errors})=>withPage(async p=>{
 const fixed=[],samples=[],wraps=[];
 const repair=['repair','horizontal'].includes(process.env.ENT_RENEW);
 let dirty=[];
 if(repair){
 for(let w of [320,375,768,1024,1440,1900])if(await repeated(out+'/index-'+w+'.jpg',w))dirty.push(w);
 if(!dirty.length)return;
 console.log('Recapturing',z.n,par,dirty)
 }
 if(!process.env.ENT_PANEL)await ready(p,'index');await p.keyboard.press('Escape');
 for(let w of process.env.ENT_PANEL?[]:[320,375,768,1024,1440,1900]){
 const f=out+'/index-'+w;
 if(repair?!dirty.includes(w):!(await repeated(f+'.jpg',w)))continue;
 await size(p,w);await wait(160);
 let shot;
 for(let trial=0;trial<4;trial++){
 await p.evaluate(async()=>{scrollTo({top:0,behavior:'instant'});await document.fonts.ready});await wait(115);
 shot=await p.screenshot({fullPage:true,type:'jpeg',quality:84});
 if(!await repeated(shot,w))break;
 if(trial===3)throw Error('Screenshot repeat '+f)
 }
 for(let i=0;i<6;i++)try{fs.writeFileSync(f+'.jpg',shot);break}catch(err){if(i===5)throw err;await delay(450)}
 fixed.push(w);
 if([375,768,1440].includes(w)){const h=JSON.parse(fs.readFileSync(f+'.json')).sections.find(s=>s[0]==='home')[1];await sharp(shot).extract({left:0,top:0,width:w,height:h[1]+h[3]}).resize({width:Math.min(w,1050)}).jpeg({quality:89}).toFile(out+'/portrait-'+w+'.jpg')}
 }
 if(repair){
 fs.writeFileSync(out+'/tiles.json',JSON.stringify(fixed));return
 }
 await p.addStyleTag({content:'.myths-peek,#chatbotFabWrap,.profile-side-rail,.profile-side-rail *{visibility:hidden!important} #home *{-webkit-text-fill-color:transparent!important;text-shadow:none!important;transition:none!important}'});
 for(let w of [375,768,1440]){
 await size(p,w,1600);await p.evaluate(()=>document.fonts.ready);await wait(240);
 let data=await p.evaluate(async()=>{
 await document.fonts.ready;
 const home=document.querySelector('#home'),walker=document.createTreeWalker(home,NodeFilter.SHOW_TEXT),items=[];
 let x;
 while(x=walker.nextNode()){
 let e=x.parentElement,style=getComputedStyle(e);if(!x.textContent.trim()||!e.getClientRects().length||style.visibility!=='visible')continue;
 const r=document.createRange();r.selectNodeContents(x);
 const lines=[...r.getClientRects()].filter(b=>b.width>1&&b.height>2).map(b=>[b.left,b.top,b.width,b.height]);
 if(lines.length)items.push({key:e.className||e.tagName,text:x.textContent.trim(),fg:style.color.match(/[\d.]+/g).map(Number),lines})
 }
 return {items,bottom:Math.ceil(home.getBoundingClientRect().bottom),wrap:getComputedStyle(document.querySelector('h1 span')).lineHeight}
 });
 let buf=await p.screenshot({type:'png',animations:'disabled'});
 let img=await sharp(buf).removeAlpha().raw().toBuffer(),rows=[];
 for(let {text,key,fg,lines}of data.items){
 let ratio=100;
 if(text===z.name.split(' ').at(-1)&&lines.length>1)wraps.push([w,text]);
 for(let [x,y,a,b] of lines)for(let t of [.1,.3,.5,.7,.9]){
 let off=3*(w*Math.floor(y+b*.52)+Math.floor(x+a*t));
 if(off<0||off+3>img.length)continue;
 let bg=[...img.subarray(off,off+3)],l=lum(bg),v=lum(fg.slice(0,3).map((k,i)=>bg[i]+(k-bg[i])*(fg[3]??1)));
 ratio=Math.min(ratio,Math.max(l,v)/Math.min(l,v))
 }
 if(ratio<100)rows.push({key,text,ratio:+ratio.toFixed(3)})
 }
 rows.sort((a,b)=>a.ratio-b.ratio);
 samples.push({w,rows})
 }
 const issues=samples.flatMap(x=>x.rows.filter(a=>a.ratio<4.5));
 if(issues.length||fixed.length||wraps.length)console.log(z.n,par,fixed,wraps,issues.slice(0,4));
 fs.writeFileSync(out+'/hero-contrast.json',JSON.stringify({samples,fixed,wraps,issues,errors:[...errors]},null,2))
});
module.exports.repeated=repeated;
if(require.main===module)(async()=>{
 process.env.ENT_RENEW=process.argv[4]||'1';
 const {chromium,review}=require('./check.cjs');
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu','--disable-background-networking','--disable-renderer-backgrounding']});
 try{for(let n=+process.argv[2];n<=+(process.argv[3]||process.argv[2]);n++){
 let dir=__dirname+'/'+n+'/',z=edition(n);
 for(let t=0;t<35&&!fs.existsSync(dir+'hero.jpg');t++)await delay(1300);
 if(!fs.existsSync(dir+'hero.jpg'))throw Error('Awaiting '+n);
 let fix=false;
 for(let par of [false,true]){
 await review(browser,z,par,root+z.slug+(par?'-param':''));
 let check=dir+(par?'param':'source')+'/';
 if(fs.existsSync(check+'tiles.json')||fs.existsSync(check+'hero-contrast.json')&&JSON.parse(fs.readFileSync(check+'hero-contrast.json')).fixed.length)fix=true;
 }
 if(fix||n===48)await combined(n)
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
