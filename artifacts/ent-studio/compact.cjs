const fs=require('fs'),{root,edition,modules}=require('./build.cjs'),sharp=require(modules+'sharp'),sheet=require('./replacement.json');
const read=f=>fs.readFileSync(f,'utf8'),write=fs.writeFileSync,dir=__dirname+'/';
function update(file,pairs){
 const src=read(dir+file);let out=src;
 for(const [a,b]of pairs){if(!out.includes(a))throw Error(a);out=out.replaceAll(a,b)}
 write(dir+file,out)
}
function compact(){
update('profiles.css',[
 ['clamp(12px,1.15vw,20px)','clamp(10px,1vw,15px)'],
 ['padding:var(--space) 0 calc(var(--space) * 1.5)','padding:var(--space) 0'],
 ['min(1536px,94%)','min(1380px,94%)'],['min-height:clamp(472px,40vw,640px)','min-height:clamp(400px,min(32vw,57svh),476px)'],
 ['height:92%;max-width:none','height:82%;max-width:none'],
 ['gap:clamp(20px,2vw,32px);padding:36px 0 36px','gap:clamp(14px,1.15vw,18px);padding:20px 0 20px'],
 ['margin:0 0 22px','margin:0 0 12px'],['.profile-facts {display:grid;gap:10px}', '.profile-facts {display:grid;gap:6px}'],
 ['padding:16px clamp(14px,1.8vw,32px)','padding:10px clamp(14px,1.8vw,32px)'],
 ['padding-block:16px','padding-block:10px'],['border-radius:18px;padding:16px','border-radius:16px;padding:10px 14px'],
 ['padding:32px 24px;gap:21px','padding:22px 24px;gap:15px'],['top:12px;width:31%;height:150px','top:10px;width:31%;height:133px'],
 ['margin-bottom:14px','margin-bottom:10px'],['min(103vw,490px)','clamp(276px,78vw,382px)'],
 ['height:135px;width:32%;top:14px','height:115px;width:32%;top:10px'],['padding:22px 18px;gap:18px','padding:16px 18px;gap:13px'],
 ['gap:5px;padding:14px;justify-items:center','gap:3px;padding:10px;justify-items:center'],
 ['height:95px;top:0','height:78px;top:0'],['min-height:48px;margin-bottom:24px','min-height:44px;margin-bottom:19px']
]);
update('variation-parts.css',[
 ['min(97vw,458px)','clamp(272px,74vw,365px)'],['min(1460px,92%)','min(1350px,92%)'],
 ['margin-top:18px;min-height:clamp(456px,38vw,622px)','margin-top:12px;min-height:clamp(388px,min(31vw,55svh),464px)'],
 ['gap:clamp(14px,1.5vw,24px)','gap:13px'],['padding-block:9px','padding-block:7px'],['.24em + 9px','.24em + 7px'],
 ['.profile-facts {gap:12px}', '.profile-facts {gap:8px}'],
 ['margin:24px 0 24px clamp(18px,2vw,34px);padding:clamp(19px,2vw,34px);gap:22px','margin:14px 0 14px clamp(18px,2vw,34px);padding:17px clamp(17px,1.6vw,28px);gap:14px'],
 ['padding:clamp(32px,3.6vw,56px) 0 clamp(32px,3.6vw,56px)','padding:20px 0 20px'],['row-gap:clamp(22px,2vw,30px)','row-gap:15px'],
 ['padding-bottom:clamp(14px,1.5vw,24px)','padding-bottom:12px'],['clamp(220px,19vw,305px)','clamp(186px,15vw,238px)'],
 ['padding:8px 18px;gap:12px','padding:6px 18px;gap:12px'],
 ['padding:12px 0;background:linear-gradient','padding:8px 0;background:linear-gradient']
]);
}
async function art(){
 const data=JSON.parse(read(dir+'art.json'));if(data.paths.length===5){data.paths.push(sheet.path);data.prompts.push(sheet.prompt);write(dir+'art.json',JSON.stringify(data,null,2))}
 update('heroes.cjs',[
 ["|silver tuning forks'.split","|silver tuning forks|sapphire inner ear|violet tuning forks|emerald ear|rose gold otoscope|ruby glass ear|amber inner ear'.split"],
 ["const art=[0,7","const art=[30,7"],["29,2,27,11","29,2,31,11"],["16,20,26,25,10,22,15","16,32,26,25,33,22,34"]
 ]);
 update('variations.cjs',[
 ['connects the portrait to the headphones','connects the portrait to the sapphire inner ear'],['balances the headphones','balances the emerald ear model'],['The champagne headphones sit','The rose gold otoscope sits']
 ]);
 const {direction}=require('./heroes.cjs');
 for(let n of [51,24,34,48,53]){
 const z=edition(n),{name,id}=direction(z),img=await sharp(sheet.path).extract({left:id%3*512,top:Math.floor(id%6/3)*512,width:512,height:512}).webp({quality:94,alphaQuality:98}).toBuffer();
 for(let suffix of ['','-param']){
 let d=root+z.slug+suffix+'/assets/',c=d+'IMAGE-CREDITS.md';
 write(d+'ent-instrument.webp',img);write(c,read(c).replace(/ent-instrument\.webp depicts .*?, generated/,'ent-instrument.webp depicts '+name+', generated'));
 }
 let note=dir+n+'/design.md';
 write(note,read(note).replace(/The [\w ]+headphones illustration/,'The '+name+' illustration').replace(/\b(blue audiometry|violet|green|champagne|red) headphones\b/g,name))
 }
}
if(require.main===module)(async()=>{compact();await art()})()
