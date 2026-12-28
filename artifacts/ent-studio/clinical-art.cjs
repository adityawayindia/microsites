const fs=require('fs'),sheets=require('./clinical-art.json');
const edits=[
 [24,1,0,0,'Blue otoscope and tuning fork'],[29,0,0,1,'Anatomical ear model with a penlight'],[33,0,0,2,'Steel tuning forks on teal cloth'],[37,1,0,3,'Hearing aid in a travel case'],
 [40,0,1,0,'Otoscope on navy cloth'],[40,1,1,1,'Ivory ear model'],[46,1,1,2,'Tuning fork and illustrative hearing chart'],[48,0,1,3,'Inspection mirror and penlight'],[48,1,1,4,'Anatomical model on deep green cloth'],[53,0,1,5,'Burgundy otoscope']
];
async function install(n,par){
 const {root,edition,modules}=require('./build.cjs'),sharp=require(modules+'sharp'),dir=root+edition(n).slug+(par?'-param':'')+'/assets/';
 for(let [site,slot,s,id,name]of edits.filter(x=>x[0]===n)){
 const file=slot?'practice-introduction.webp':'soundscape.webp',row=id>>1,step=s?341:512;
 let pic=await sharp(sheets[s].path).extract({left:(id%2)*768+3,top:row*step+3,width:762,height:step-6}).webp({quality:94}).toBuffer();
 fs.writeFileSync(dir+file,pic);
 let credit=dir+'IMAGE-CREDITS.md';
 fs.writeFileSync(credit,fs.readFileSync(credit,'utf8').replace(new RegExp('^'+file+' .*','m'),file+' · '+name+'. Editorial illustration generated with OpenAI ImageGen.'))
 }
}
module.exports=install;
if(require.main===module)(async()=>{
 for(let n of [46,40,37,24,29,33,48,53])for(let par of [false,true])await install(n,par);
 const doc=__dirname+'/artwork.md',old=fs.readFileSync(doc,'utf8').split('## Supporting illustrations')[0].replace('five transparent sheets','six transparent sheets');
 fs.writeFileSync(doc,old+'\n## Supporting illustrations\n\n'+edits.map(([n,slot,s,id,name])=>'- ENT '+n+' · '+name+' · '+(slot?'practice-introduction.webp':'soundscape.webp')+' · Still life sheet '+(s+1)+', image '+(id+1)).join('\n')+'\n'+sheets.map((x,i)=>'\n### Still life sheet '+(i+1)+'\n\n'+x.prompt+'\n').join(''))
})()
