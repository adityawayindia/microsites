const {modules}=require('./build.cjs'),sharp=require(modules+'sharp');
process.chdir(__dirname);sharp.concurrency(1);
(async()=>{for(let start of [35,45,55]){
 const tiles=[];
 for(let j=0;j<10;j++)for(let [i,v] of ['source','param'].entries()){
 let path=(start+j)+'/'+v+'/',left=j%2*608+i*302,top=Math.floor(j/2)*164;
 for(let [id,a,w,r] of [['myth-busters-320',0,152,[0,174,320,330]],['myth-busters-375',153,144,[0,174,375,365]]]){
 const input=await sharp(path+id+'.jpg').extract({left:r[0],top:r[1],width:r[2],height:r[3]}).resize(w,160,{fit:'contain',position:'top',background:'white'}).jpeg({quality:92}).toBuffer();
 tiles.push({input,left:left+a,top});
 }
 }
 await sharp({create:{width:1215,height:819,channels:3,background:'#c0cdcb'}}).composite(tiles).jpeg({quality:94}).toFile('narrow-'+start+'.jpg')
}})()
