const {modules,edition}=require('./build.cjs'),fs=require('fs'),sharp=require(modules+'sharp');
process.chdir(__dirname);sharp.concurrency(1);
const wait=()=>new Promise(r=>setTimeout(r,5000));
const json=f=>JSON.parse(fs.readFileSync(f));
async function inspect(n) {
 const z=edition(n),tiles=[];
 async function cut(dir,id,x,y,w,h,box){
 const img=sharp(n+'/'+dir+'/'+id+'.jpg');
 if(box){let [left,top,width,height]=box;let meta=await img.metadata();img.extract({left,top,width:Math.min(width,meta.width-left),height:Math.min(height,meta.height-top)})}
 const input=await img.resize(w,h,{position:'top',fit:'contain',background:'#f5f3f1'}).jpeg({quality:90}).toBuffer();
 tiles.push({input,left:x,top:y})
 }
 for(let [idx,key] of ['source','param'].entries()){
 let x=idx*706;
 for(let [j,id] of ['tip-375','chat-resized','form-resized','consent-online'].entries()){
 await cut(key,id,x+j*176,0,172,205,j===0?[0,0,375,440]:j===3?[0,0,375,440]:null)}
 for(let [j,id] of ['confirmation-online','qr','lightbox','menu'].entries()){
 await cut(key,id,x+j*176,209,172,210,j===0?[0,180,375,460]:j===1?[0,130,375,525]:j===2?[0,160,375,480]:[0,0,375,460])}
 let box=(w,id)=>json(n+'/'+key+'/index-'+w+'.json').sections.find(x=>x[0]===id)[1];
 for(let [j,w]of [1440,768,375].entries())await cut(key,'index-'+w,x+[0,309,548][j],423,[304,234,154][j],256,box(w,'visit-guide'));
 await cut(key,'index-1440',x,683,348,271,box(1440,'services'));
 await cut(key,'index-1440',x+352,683,350,271,box(1440,'about'));
 for(let [j,id] of ['privacy-policy','terms-of-service','myth-busters'].entries())await cut(key,id+'-375',x+j*233,958,228,253,[0,0,375,416]);
 }
 await sharp({create:{width:1412,height:1211,channels:3,background:z.brand}}).composite(tiles).jpeg({quality:91}).toFile(n+'/review-final.jpg')
}
(async()=>{for(let n=+process.argv[2];n<=+process.argv[3];n++){
 while(!fs.existsSync(n+'/param/survey.json')||!fs.existsSync(n+'/param/findings.json'))await wait();
 await inspect(n);console.log(n)
}})()
