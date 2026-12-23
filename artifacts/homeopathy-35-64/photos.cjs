const root='C:/Users/Lenovo/AppData/Local/Temp/hp-review/node_modules/',sharp=require(root+'sharp'),cheerio=require(root+'cheerio'),fs=require('fs');
process.chdir(__dirname);
(async()=>{let shots=[],list=[];
for(let query of ['dew','botanical','water-drop','eucalyptus','glassware','lavender','water-ripple','chamomile']){
let r=await fetch('https://unsplash.com/s/photos/'+query);console.log(query,r.status);const $=cheerio.load(await r.text());let batch=[];
$('figure').each((i,x)=>{let img=$(x).find('img[src*="images.unsplash.com/photo-"]').first(),src=img.attr('src')?.split('?')[0],link=$(x).find('a[href^="/photos/"]').first().attr('href');if(!src||!link||list.some(a=>a.src===src)||batch.some(a=>a.src===src))return;
batch.push({src,link:'https://unsplash.com'+link,alt:img.attr('alt'),author:$(x).find('a[href^="/@"]').last().text()})});
console.log(batch.length);
for(let row of batch.slice(0,9)){try{const url=row.src+'?w=1280&q=83&fit=max&fm=webp',im=await fetch(url);if(!im.ok)continue;const buf=Buffer.from(await im.arrayBuffer()),id=list.length;let input=await sharp(buf).resize(150,94).jpeg().toBuffer();fs.writeFileSync(root+'../hp-'+id+'.webp',buf);shots.push({input,left:id%8*150,top:Math.floor(id/8)*100});list.push(row)}catch(e){console.log(e.message)}}
fs.writeFileSync('sources.json',JSON.stringify(list,null,2)); if(shots.length)await sharp({create:{width:1200,height:Math.ceil(list.length/8)*100,channels:3,background:'#fff'}}).composite(shots).jpeg().toFile('photos.jpg');if(list.length>=56)break}})()
