const fs=require('fs');
function lum([r,g,b]){return [r,g,b].reduce((v,x,i)=>{x/=255;return v+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},.05)}
module.exports=async({withPage,ready,size,par,wait,z,sharp,dir,out,errors})=>withPage(async p=>{
const json=key=>JSON.parse(fs.readFileSync(out+'/'+key+'.json')),store=(key,o)=>fs.writeFileSync(out+'/'+key+'.json',JSON.stringify(o,null,1)),sampleData=[],final=[];
const recheck=fs.existsSync(out+'/deep.json')?json('deep'):null;
const extra=fs.existsSync(out+'/survey.json')?json('survey'):null;
await ready(p,'index');
await p.keyboard.press('Escape');
await p.evaluate(async()=>{for(const a of document.querySelectorAll('main section,footer'))a.scrollIntoView({behavior:'instant'});scrollTo({top:0,behavior:'instant'});await document.fonts.ready;await Promise.all([...document.images].filter(x=>x.src).map(x=>x.decode().catch(()=>{})))});
await ready(p,'index','book');
await p.evaluate(()=>{
let more=document.querySelector('.read-more-btn');document.querySelector('.read-more-content').insertAdjacentHTML('beforeend','<p>What should I ask about?</p><ul><li><strong>Questions for my visit</strong></li><li>Bring a report or <a href="#services">review services</a>.</li></ul>');more.click();
let style=document.createElement('style');style.textContent='.myths-peek,#chatbotFabWrap,.profile-side-rail,.profile-side-rail *{visibility:hidden!important} body *{-webkit-text-fill-color:transparent!important;text-shadow:none!important}';document.head.append(style)
});
for(let w of [375,768,1440]){
let old=json('optical').samples.find(x=>x.w===w);
if(old?.expanded&&old.readings.length>90&&old.readings[0].ratio>=4.5&&!process.env.ALL_CONTRAST){sampleData.push(old);continue}
await size(p,w,10800);
 await p.evaluate(async()=>{for(let pic of document.images)if(pic.src)pic.loading='eager';await Promise.all([...document.images].filter(t=>t.src).map(t=>t.decode().catch(()=>{})));await document.fonts.ready;scrollTo(0,0)});await wait(850);
let data=await p.evaluate(()=>{
let walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,colors=[];
while(n=walker.nextNode()){
let e=n.parentElement;if(!n.textContent.trim()||!e.closest('main,footer,header')||!e.getClientRects().length||e.closest('script,style,.profile-side-rail,.sr-only,.visually-hidden,.video-poster,[hidden]'))continue;
let style=getComputedStyle(e);if(style.visibility!=='visible')continue;
let a=e.closest('section,footer,header');if(!a)continue;
let r=document.createRange();r.selectNodeContents(n);
let boxes=Array.from(r.getClientRects()).filter(b=>b.width>2&&b.height>6&&b.top>=0&&b.x>=0&&b.right<innerWidth+1).map(b=>[b.x,b.y,b.width,b.height]);
if(boxes.length)colors.push({panel:a.id||a.className,key:e.id||e.className||e.tagName,text:n.textContent.trim().slice(0,36),fg:style.color.match(/[\d.]+/g).map(Number),boxes})}
return {colors,height:Math.ceil(document.querySelector('footer').getBoundingClientRect().bottom),expanded:document.querySelector('.read-more-wrap').classList.contains('is-expanded')}
});
if(data.height>11500)throw Error('page height '+data.height);
let shot=await p.screenshot({type:'png',clip:{x:0,y:0,width:w,height:data.height},timeout:24000});
let {data:img,info}=await sharp(shot).removeAlpha().raw().toBuffer({resolveWithObject:true}),readings=[];if(info.width!==w||info.height!==data.height||info.channels!==3)throw Error(JSON.stringify(info));
for(let {panel,key,text,fg,boxes} of data.colors){
 let min=100,bg;
 for(let [x,y,width,height] of boxes)for(let at of [.07,.3,.5,.77,.92]){
 const a0=3*(Math.floor(y+height*.52)*w+Math.floor(x+width*at)),v=[...img.subarray(a0,a0+3)];if(v.length!==3)continue;
 const a=lum(v),b=lum(fg.slice(0,3).map((f,i)=>v[i]+(f-v[i])*(fg[3]??1))),ratio=Math.max(a,b)/Math.min(a,b);
 if(ratio<min){bg=v;min=ratio}}
 if(min!==100)readings.push({panel,key,text,fg,bg,ratio:+min.toFixed(3)})}
readings.sort((a,b)=>a.ratio-b.ratio);
if(readings[0]?.ratio<4.5){fs.writeFileSync(out+'/debug'+w+'.png',shot);await sharp(shot).resize(375).jpeg().toFile(out+'/inspect'+w+'.jpg');store('debug'+w,data.colors)}
sampleData.push({w,expanded:data.expanded,readings})
}
let summary=sampleData.map(x=>[x.w,x.readings.length,x.readings[0]?.ratio]),pass=summary.every(x=>x[1]>80&&x[2]>=4.5)&&sampleData.every(x=>x.expanded);
store('optical',{samples:sampleData,summary,pass,final,errors:[...errors]});
if(pass&&recheck&&extra){
let label='Extended biography and sampled contrast',r={label,pass,evidence:summary,rerun:'Tall viewport after intermittent repeated background tiles in the initial captures'};
for(let [f,x] of [['deep',recheck],['survey',extra]]){x.results=x.results.filter(a=>a.label!==label).concat(r);if(f==='survey')x.samples=sampleData;store(f,x)}}
console.log(z.n,par?'param':'source',pass,summary.map(a=>a[2]).join(','),final.filter(x=>x[1]>x[0]||x[2].length),[...errors].slice(0,1))
})
