const fs=require('fs'),sharp=require('C:/Users/Lenovo/AppData/Local/Temp/hp-review/node_modules/sharp');
(async()=>{let photos=[],shots=[];for(let i=15;i<=34;i++){
let dir='Homeopathy (27)/'+fs.readdirSync('Homeopathy (27)').find(x=>x.startsWith('microsite-homeopathy-'+i+'-')&&!x.includes('param'))+'/assets/';
let files=fs.readdirSync(dir).filter(x=>/^(doctor|hero-home|about-home|philosophy-home|hero\.|practice-intro|glass|detail|gallery-6)/.test(x));
for(let f of files){let id=photos.length;let input=await sharp(dir+f).resize(100,88).flatten({background:'#eee'}).jpeg().toBuffer();shots.push({input,left:id%10*100,top:Math.floor(id/10)*90});photos.push(dir+f)}}
fs.writeFileSync(__dirname+'/inventory.json',JSON.stringify(photos,null,1));await sharp({create:{width:1000,height:Math.ceil(photos.length/10)*90,channels:3,background:'#fff'}}).composite(shots).jpeg().toFile(__dirname+'/inventory.jpg')})()
