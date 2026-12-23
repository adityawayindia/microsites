const {modules}=require('./build.cjs'),fs=require('fs'),sharp=require(modules+'sharp');
process.chdir(__dirname);
(async()=>{for(let a=35;a<=64;a+=5){let tiles=[];for(let n=a;n<a+5;n++){
 while(!fs.existsSync(n+'/param/final.json'))await new Promise(r=>setTimeout(r,1600));
 let dir=n+'/param/';
 for(let [f,left,w]of [['portrait-1440',0,462],['portrait-375',469,112],['portrait-768',590,252]]){
 let input=await sharp(dir+f+'.jpg').resize(w,290,{fit:'contain',background:'#e9eeef',position:'top'}).jpeg().toBuffer();tiles.push({input,left,top:(n-a)*300})}
 }
 await sharp({create:{width:842,height:1500,channels:3,background:'#e9eeef'}}).composite(tiles).jpeg({quality:92}).toFile('profiles-'+a+'.jpg');console.log(a);
}})()
