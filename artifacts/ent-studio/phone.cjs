const fs=require('fs');
module.exports=async({withPage,ready,size,par,wait,z,sharp,dir,out,errors})=>withPage(async p=>{
 const results=[],dir2=__dirname+'/'+z.n;
 await size(p,320);await ready(p,'index');await p.keyboard.press('Escape');
 const sizes=[320,350,374,375,390,414,480];
 for(let w of sizes){
 await size(p,w);
 let data=await p.evaluate(async()=>{
 await document.fonts.ready;
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const vis=e=>!!e.getClientRects().length;
 let q=s=>document.querySelector(s),b=q('#chatbotFab').getBoundingClientRect(),issues=[],buttons=[];
 for(let e of document.querySelectorAll('#home .hero-tools>*'))if(vis(e)){
 let r=e.getBoundingClientRect();let lines=document.createRange();lines.selectNodeContents(e);
 let a={label:e.textContent.trim(),w:r.width,h:r.height,right:r.right};buttons.push(a);
 if(r.width<44||r.height<44||e.scrollWidth>e.clientWidth+1||r.right>b.left+1||r.height>55)issues.push(a)}
 let sections=[...document.querySelectorAll('main section,footer')].filter(vis).map(e=>{let r=e.getBoundingClientRect();return [e.id||e.className,[r.x,r.y,r.width,r.height].map(Math.round)]});
 let small=[...document.querySelectorAll('button,a[href],[role=button]')].filter(e=>{let r=e.getBoundingClientRect();return r.width>0&&r.height>0&&(r.width<43.95||r.height<43.95)}).map(e=>e.className);
 return {w:innerWidth,doc:document.documentElement.scrollWidth,buttons,issues,small,sections}
 });
 let {sections,...item}=data;results.push(item);
 if(w===320||w===375){
 let stem=out+'/index-'+w,old=JSON.parse(fs.readFileSync(stem+'.json'));
 const shot=await p.screenshot({fullPage:true,type:'jpeg',quality:84,timeout:24000});
 fs.writeFileSync(stem+'.jpg',shot);fs.writeFileSync(stem+'.json',JSON.stringify({...old,sections,small:item.small,doc:item.doc,phoneActions:item.buttons},null,1));
 const home=sections[0][1],tools=await p.locator('#home .hero-tools').boundingBox();
 await sharp(shot).extract({left:0,width:w,top:Math.max(0,Math.floor(tools.y-24)),height:155}).jpeg({quality:90}).toFile(out+'/actions-'+w+'.jpg');
 if(w===375)await sharp(shot).extract({left:0,top:0,width:w,height:home[1]+home[3]}).jpeg({quality:90}).toFile(out+'/portrait-375.jpg')
 }
 }
 const pass=results.every(r=>r.w>=r.doc&&!r.issues.length&&!r.small.length);
 if(!pass)console.log(z.n,par,JSON.stringify(results.filter(r=>r.w<r.doc||r.issues.length||r.small.length)).slice(0,340));
 fs.writeFileSync(out+'/phone.json',JSON.stringify({pass,results,errors:[...errors]},null,1))
})
