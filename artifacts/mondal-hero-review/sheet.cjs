const sharp=require("sharp");(async()=>{
const names=['about','services','contact','research','faq','footer','booking','myth-busters','privacy-policy','terms-of-service'];
let files=await Promise.all(names.map(async (name,i)=>({input:await sharp(__dirname+'/ivory-source-'+name+'.jpg').resize(560,360,{fit:'contain'}).toBuffer(),left:i%2*560,top:Math.floor(i/2)*360})));await sharp({create:{width:1120,height:1800,channels:3,background:'white'}}).composite(files).jpeg({quality:88}).toFile(__dirname+'/ivory-sheet.jpg')})()
