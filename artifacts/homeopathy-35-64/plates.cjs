const fs=require('fs'),{modules,edition}=require('./build.cjs'),sharp=require(modules+'sharp');
process.chdir(__dirname);sharp.concurrency(1);
async function plate(n) {
const dir=n+'/',rows=['source','param'],tiles=[],z=edition(n);
async function cut(k,file,x,y,w,h,rect,mode='contain'){
 let f=dir+rows[k]+'/'+file+'.jpg',s=sharp(f,{limitInputPixels:false});
 if(rect){let [left,top,width,height]=rect,m=await s.metadata();s=s.extract({left,top,width:Math.min(width,m.width-left),height:Math.min(height,m.height-top)})}
 let input=await s.resize(w,h,{fit:mode,position:'top',background:'#e6e9ea'}).jpeg({quality:88}).toBuffer();tiles.push({input,left:x,top:y})}
 let index={};
 const box=(k,w,id)=>{let f=dir+rows[k]+'/index-'+w+'.json';index[f]??=JSON.parse(fs.readFileSync(f));return index[f].sections.find(q=>q[0]===id)[1]};
 for(let [j,id] of ['about','services','visit-guide','contact-us','gallery','faq'].entries()){
 let k=j%2;await cut(k,'index-1440',j%2*452,Math.floor(j/2)*292,449,288,box(k,1440,id))}
 for(let [j,id] of ['home','services','visit-guide','contact-us','gallery','faq'].entries()){
 let k=1-j%2,w=[375,768,320,375,768,320][j],b=box(k,w,id);
 await cut(k,'index-'+w,904+j%2*159,Math.floor(j/2)*292,156,288,[0,b[1],w,Math.min(b[3],Math.floor(w*1.87))])}
 for(let [j,id] of ['research-papers','heart-videos','site-footer'].entries()){let k=j%2;await cut(k,'index-1024',j*306,880,302,150,box(k,1024,id))}
 await cut(1,'myth-busters-375',918,880,100,150,[0,0,375,560]);await cut(0,'privacy-policy-768',1020,880,100,150,[0,0,768,1024]);await cut(1,'terms-of-service-768',1122,880,100,150,[0,0,768,1024]);
 await sharp({create:{width:1222,height:1032,channels:3,background:'#e6e9ea'}}).composite(tiles).jpeg({quality:90}).toFile(dir+'finish.jpg');
 console.log(n,z.label)
}
(async()=>{for(let n=+process.argv[2];n<=+process.argv[3];n++){
while(!fs.existsSync(n+'/rendered.log')||!fs.existsSync(n+'/param/focus.json'))await new Promise(r=>setTimeout(r,4000));
await plate(n)
}})()
