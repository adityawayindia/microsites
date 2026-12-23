const {modules,edition}=require('./build.cjs'),fs=require('fs'),sharp=require(modules+'sharp');
process.chdir(__dirname);
async function board(n){
 const tiles=[],dir=n+'/param/',z=edition(n),info=require('./'+dir+'index-1440.json'),mobile=require('./'+dir+'index-375.json');
 const tile=async(f,x,y,w,h,box,mode='contain')=>{
 let img=sharp(n+'/'+f+'.jpg');
 if(box){let [l,t,width,height]=box;const m=await img.metadata();img=img.extract({left:l,top:t,width:Math.min(m.width-l,width),height:Math.min(m.height-t,height-2)})}
 let input=await img.resize(w,h,{fit:mode,position:'top',background:'#f3f3f3'}).png().toBuffer();
 tiles.push({input,left:x,top:y})};
 const region=(id,stats=info)=>stats.sections.find(x=>x[0]===id)[1];
 await tile('param/portrait-1440',0,0,800,495);
 await tile('param/portrait-375',810,0,217,665);
 await tile('source/portrait-768',1036,0,350,475);
 for(let [i,id] of ['about','services','visit-guide','contact-us'].entries())await tile('param/index-1440',i*350,670,346,260,region(id));
 for(let [i,id] of ['gallery','faq','site-footer'].entries())await tile('param/index-1440',i*350,934,346,245,region(id));
 await tile('param/myth-busters-1440',1050,934,346,245,[0,0,1440,1000]);
 const label=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="57"><rect width="800" height="57" fill="${z.brand}"/><text x="18" y="36" font-family="Arial" font-size="24" fill="white">${n} · ${z.name}  /  ${z.label}  /  ${z.title}</text></svg>`);
 tiles.push({input:label,left:0,top:498});
 await tile('param/index-1440',0,560,390,108,region('research-papers'));
 await tile('param/index-1440',400,560,390,108,region('heart-videos'));
 for(let [i,id] of ['booking-online','chat','qr','consent-online'].entries())await tile('param/'+id,1036+i*88,476,86,189);
 await sharp({create:{width:1400,height:1180,channels:3,background:'#f3f3f3'}}).composite(tiles).jpeg({quality:88}).toFile(n+'/review.jpg')
}
(async()=>{for(let n=+process.argv[2];n<=+(process.argv[3]||process.argv[2]);n++){while(!fs.existsSync(n+'/param/results.json'))await new Promise(r=>setTimeout(r,3500));try{await board(n);await sharp(n+'/review.jpg').resize(890).jpeg({quality:89}).toFile(n+'/compact.jpg')}catch(e){console.log(e.message)};for(let t of ['source','param']){let r=require('./'+n+'/'+t+'/results.json');console.log(n,t,r.seconds,r.results.filter(x=>!x.pass).map(x=>[x.label,x.error.slice(0,90)]).slice(0,4),r.errors.slice(0,3));}}})()
