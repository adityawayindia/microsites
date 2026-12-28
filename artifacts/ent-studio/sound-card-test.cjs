const {chromium,review}=require('./check.cjs'),{root,edition}=require('./build.cjs');
process.env.ENT_SOUND_CARD='1';process.env.ENT_PANEL='1';
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu','--disable-background-networking']});
 try{
 const z=edition(51);
 for(const par of [false,true])await review(browser,z,par,root+z.slug+(par?'-param':''))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
