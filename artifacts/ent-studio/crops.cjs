const {edition,root,modules}=require('./build.cjs'),sharp=require(modules+'sharp'),fs=require('fs');
(async()=>{
 const pictures=[];
 for(let n=24;n<=53;n++){
 const d=root+edition(n).slug+'/',crop=Number(fs.readFileSync(d+'styles/practice.css','utf8').match(/#main-content #home .hero-image \{object-position:50% (\d+)%\}/)?.[1]||5);
 const portrait=sharp(d+'assets/doctor-portrait.jpg').resize({width:180}),{data,info}=await portrait.jpeg().toBuffer({resolveWithObject:true});
 pictures.push({left:(n-24)%6*182,top:Math.floor((n-24)/6)*146,input:await sharp(data).extract({left:0,top:Math.round((info.height-144)*crop/100),width:180,height:144}).jpeg().toBuffer()})
 }
 await sharp({create:{width:1092,height:730,channels:3,background:'#fff'}}).composite(pictures).jpeg({quality:90}).toFile(__dirname+'/crop-review.jpg')
})()
