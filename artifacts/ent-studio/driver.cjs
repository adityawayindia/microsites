const {chromium,review}=require('./check.cjs'),{build,edition,modules}=require('./build.cjs'),fs=require('fs'),sharp=require(modules+'sharp');
const read=f=>JSON.parse(fs.readFileSync(f));
async function proof(n){
let tiles=[],dir=__dirname+'/'+n+'/';
for(let [par,sec] of ['source','param'].entries()){
 let src=dir+sec+'/',get=(w,id)=>read(src+'index-'+w+'.json').sections.find(row=>row[0]===id)[1];
 async function tile(file,left,top,w,h,box){
 let s=sharp(src+file+'.jpg');if(box){let [x,y,a,b]=box,m=await s.metadata();s=s.extract({left:x,top:y,width:a,height:Math.min(m.height-y,b)})}
 tiles.push({left,top,input:await s.resize(w,h,{fit:'contain',position:'top',background:'#ebedf1'}).jpeg({quality:88}).toBuffer()})}
 await tile('portrait-1440',par*426,0,423,293);
 await tile('portrait-375',852+par*115,0,113,324);
 await tile('portrait-768',par*224,296,222,214);
 for(let [j,id] of ['about','services','visit-guide','contact-us','research-papers','heart-videos','gallery','faq','site-footer'].entries()){
 if(j%2!==par)continue;let k=j<2?j:j-2,w=j<2?1440:1024;
 await tile('index-'+w,j<2?448+j*317:k%4*271,j<2?327:519+Math.floor(k/4)*164,j<2?314:269,j<2?190:162,get(w,id))}
 for(let [j,file] of (par?['booking-online','consent-online','confirmation-online','myth-busters-375','terms-of-service-375','facebook']:['chat','qr','booking-offline','confirmation-offline','privacy-policy-768','lightbox']).entries()){
 let w=file.endsWith('375')?375:file.endsWith('768')?768:null;
 await tile(file,(j+par*6)*90,851,88,142,w?[0,0,w,Math.round(w*1.58)]:null)}
}
await sharp({create:{width:1084,height:995,channels:3,background:'#ebedf1'}}).composite(tiles).jpeg({quality:88}).toFile(dir+'proof.jpg');
}
async function run(){const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
try{for(let n of process.argv.slice(2).flatMap(v=>{let [a,b]=v.split('-').map(Number);return Array.from({length:(b||a)-a+1},(_,i)=>a+i)})){
if(n<24||n>53)throw Error(n);
for(let par of [false,true]){let dir=await build(n,par);await review(browser,edition(n),par,dir)}
await proof(n).catch(e=>console.log('proof',n,e.message));}}finally{await browser.close()}}
module.exports=proof;if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1})
