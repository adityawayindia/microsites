const fs=require('fs'), {modules,edition}=require('./build.cjs'), sharp=require(modules+'sharp');
process.chdir(__dirname);sharp.concurrency(1);
const sleep=()=>new Promise(r=>setTimeout(r,3000));
async function join(n){
 const tiles=[],cols=[320,375,768,1024,1440,1900],widths=[68,80,96,108,131,140];
 const step=widths.reduce((a,b)=>a+b+3,0)+4;
 const height=[164,148,145,145];
 for(const [side,v]of ['source','param'].entries()){
 const base=n+'/'+v+'/';
 let top=0;
 for(const [i,id] of ['index','myth-busters','privacy-policy','terms-of-service'].entries()){
 let left=side*step;
 for(let k=0;k<cols.length;k++){
 const w=cols[k],width=widths[k],f=base+id+'-'+w;
 const h=JSON.parse(fs.readFileSync(f+'.json')).dimensions[1];
 const limit=Math.min(h,Math.ceil(height[i]*w/width));
 const input=await sharp(f+'.jpg').extract({left:0,top:0,width:w,height:limit}).resize(width,height[i],{position:'top',fit:'contain',background:'#f2f2f2'}).jpeg({quality:92}).toBuffer();
 tiles.push({input,top,left});left+=width+3
 }
 top+=height[i]+4;
 }
 }
 await sharp({create:{width:step*2,height:614,channels:3,background:edition(n).brand}}).composite(tiles).jpeg({quality:92}).toFile(n+'/all-widths.jpg');
 console.log(n)
}
(async()=>{for(let n=+process.argv[2];n<=+process.argv[3];n++){
 while(!fs.existsSync(n+'/param/focus.json'))await sleep();await join(n)
}})()
