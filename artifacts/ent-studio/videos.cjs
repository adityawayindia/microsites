const fs=require('fs'),assert=require('assert/strict'),{edition,root,modules}=require('./build.cjs'),sharp=require(modules+'sharp');
const widths=[1440,1101,1100,1024,901,768,641,640,600,390,320];
async function test({p,par,z,ready,size,out,errors}){
 const measures=[];
 const check=async(w,count,expanded=false)=>{
   await size(p,w,1000);
   const result=await p.evaluate(async()=>{
    await document.fonts.ready;
    const section=document.getElementById('heart-videos'),list=section.querySelector('ul'),cards=[...list.querySelectorAll('.video-widget:not([hidden])')],box=x=>x.getBoundingClientRect(),first=box(cards[0]),last=box(cards.at(-1)),row=box(cards.find(x=>box(x).top===last.top)),b=box(list);
    const video=box(cards[0].querySelector('.video-screen')),logo=box(cards[0].querySelector('.video-logo'));
    return {count:cards.length,width:first.width,height:first.height,screen:video.height,list:b.width,cols:cards.filter(x=>box(x).top===first.top).length,offset:row.left-b.left,center:(row.left+last.right-b.left-b.right)/2,ratio:Math.abs(video.width*9/16-video.height),logo:Math.abs(logo.left+logo.width/2-video.left-video.width/2)<1&&Math.abs(logo.top+logo.height/2-video.top-video.height/2)<1,overflow:document.documentElement.scrollWidth-innerWidth,toggle:!section.querySelector('.video-toggle').hidden};
   });
   const n=expanded?count:Math.min(count,3),cols=w>1100?3:w>640?2:1,expected=cols===1?Math.min(result.list,480):(result.list-14*(cols-1))/cols;
   assert(result.count===n&&result.cols===Math.min(cols,n)&&Math.abs(result.width-expected)<1&&result.overflow<=0&&result.logo&&result.ratio<1&&Math.abs(n>1&&n%2?result.center:result.offset)<1&&result.toggle===(count>3),JSON.stringify({w,count,expanded,result}));
   if(count===1)measures.push({w,width:result.width,screen:result.screen,height:result.height});
 };
 await ready(p,'index','videos-1');
 await p.keyboard.press('Escape');
 const section=p.locator('#heart-videos'),poster=section.locator('.video-poster').first();
 for(const w of widths){
   await check(w,1);
   if([1440,768,390,320].includes(w)){
    await section.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
    await poster.locator('.video-thumbnail').evaluate(img=>img.decode());
    await section.screenshot({path:out+'/video-'+w+'.jpg',type:'jpeg',quality:85,animations:'disabled'});
   }
 }
 assert.equal(await section.locator('iframe').count(),0);
 await poster.press('Enter');
 await section.locator('iframe[title]').waitFor({state:'attached'});
 if(par){
   const cases=z.n===51?[0,2,3,4,5,6]:[3];
   for(const count of cases){
    await ready(p,'index','videos-'+count);
    if(!count){assert.equal(await section.count(),0);continue}
    for(const w of widths)await check(w,count);
    if(count>3){
     const toggle=section.locator('.video-toggle');
     await toggle.press('Enter');
     assert(await section.locator('.video-widget').nth(3).locator('.video-poster').evaluate(el=>el===document.activeElement));
     for(const w of widths)await check(w,count,true);
     await section.locator('.video-widget').nth(3).locator('.video-poster').press('Enter');
     await section.locator('iframe').waitFor({state:'attached'});
     await toggle.press('Space');await check(320,count);
     assert.equal(await section.locator('iframe').count(),0);
    }
   }
 }
 assert(!errors.size,[...errors].join(' '));
 fs.writeFileSync(out+'/video-widths.json',JSON.stringify(measures,null,2));
}
module.exports={test};
if(require.main===module)(async()=>{
 process.env.ENT_VIDEO_TEST=process.env.ENT_PANEL='1';
 const {review,chromium}=require('./check.cjs'),browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-gpu']});
 try{
 for(let n=+process.argv[2];n<=+process.argv[3];n++){
 const z=edition(n),base=__dirname+'/'+n+'/';
 for(const par of [false,true])await review(browser,z,par,root+z.slug+(par?'-param':''));
 const records=['source','param'].map(label=>JSON.parse(fs.readFileSync(base+label+'/video-widths.json')));
 assert.deepEqual(...records);
 let items=[];
 for(const [i,label] of ['source','param'].entries()){
 let left=0;
 for(const [w,scale] of [[1440,480],[768,260],[390,136],[320,115]]){
 let input=await sharp(base+label+'/video-'+w+'.jpg').resize(scale).toBuffer();
 items.push({input,left,top:i*212});left+=scale+3;
 }}
 await sharp({create:{width:1000,height:424,channels:3,background:'#c6d1de'}}).composite(items).jpeg({quality:91}).toFile(base+'video-pair.jpg');
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
