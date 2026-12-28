const fs=require('fs'),{modules,edition}=require('./build.cjs'),sharp=require(modules+'sharp'),widths=[320,375,768,1024,1440,1900];
(async()=>{
for(let n=+(process.argv[2]||24);n<=+(process.argv[3]||53);n++){
 let pair=[],index=[];
 for(const [p,part] of ['source','param'].entries()){
 const dir=__dirname+'/'+n+'/'+part+'/',id=n+'/'+part;
 if(!fs.existsSync(dir+'labels.jpg'))continue;
 const {issues,errors,data}=JSON.parse(fs.readFileSync(dir+'labels.json'));
 const scale=data.scale||.78;
 const options=Array.from({length:12},()=>[]);
 if(issues.length||errors.length)console.log(id,issues.slice(0,2),errors);
 const img=await sharp(dir+'labels.jpg').removeAlpha().raw().toBuffer();
 for(const [k,w] of widths.entries()){
 let all=[...data['home-'+w],...data['myths-'+w]];
 for(const [i,a] of all.entries()){
 const x=k*300,y=i*82;
 const width=Math.round(a.w*scale)+12,height=Math.round(a.h*scale)+10;
 let quality=1;
 if(i>0&&i<9){
 let count=0;
 for(let b=12;b<=22;b++)for(let c=12;c<=22;c++){
 let px=((y+b)*1800+x+c)*3;
 if((img[px]+img[px+1]+img[px+2])<520)count++
 }
 if(count<45)quality=0;
 }
 let pixels=0;
 for(let j=7;j<height-6;j++)for(let l=12;l<width-10;l++){
 const pos=((y+j)*1800+x+l)*3;
 if(img[pos]+img[pos+1]+img[pos+2]<510)pixels++;
 }
 if(pixels<width*.72)quality=0;
 const pref=[p?4:0,p?0:4,p?5:1,p?1:2,p?0:3,p?4:0,p?5:4,p?1:5,p?2:0,p?1:2,p?0:1,p?0:2][i];
 if(i>0&&i<9){
 let light=0,dark=0;
 for(let j=8;j<=26;j++)for(let l=11;l<=29;l++){
 const pos=((y+j)*1800+x+l)*3;
 if(img[pos]+img[pos+1]+img[pos+2]<510)dark++;else light++;
 }
 quality=dark>136&&light>40?1:0;
 let edge=0;
 for(let j=8;j<27;j++)for(let l=33;l<width-14;l++){
  const px=((y+j)*1800+x+l)*3;
  if(img[px]+img[px+1]+img[px+2]>550)edge++;
 }
 if(edge<(width-47)*14)quality=0;
 }
 options[i].push({score:quality*10+(pref===k?2:0)+(k===5?1:0)+Math.min(1,pixels/(width*3)),w,x,y,width,height});
 }
 }
 for(const [i,picks] of options.entries()){
 const {x,y,w,width,height,score}=picks.sort((a,b)=>b.score-a.score)[0];
 if(score<10)console.log('review',id,i);
 index.push(w);
 const cw=Math.min(width,220),ch=Math.min(height,68);
 const input=Buffer.alloc(cw*ch*3);
 for(let j=0;j<ch;j++){let start=((y+j)*1800+x)*3;img.copy(input,j*cw*3,start,start+cw*3)}
 pair.push({input,raw:{width:cw,height:ch,channels:3},top:Math.floor(i/4)*67+p*208,left:i%4*224})
 }
 }
 fs.writeFileSync(__dirname+'/'+n+'/label-views.json',JSON.stringify(index));
 if(pair.length===24)await sharp({create:{width:895,height:414,channels:3,background:'#d4dbe2'}}).composite(pair).jpeg({quality:95}).toFile(__dirname+'/'+n+'/kickers.jpg')
}
})();
