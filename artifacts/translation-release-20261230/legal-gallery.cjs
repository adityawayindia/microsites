const fs=require('node:fs'),path=require('node:path'),readline=require('node:readline');
const pw=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const base=__dirname;
const load=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const out=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2));
const browserPath=path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe');

const docs=load(path.resolve(base,'..','local-translations-1798547861417','docs.json'));
const list=Object.keys(docs);
function file(n,f){return path.join(base,n,f)}
(async()=>{
 const b=await pw.chromium.launch({executablePath:browserPath});
 const p=await b.newPage({viewport:{width:1060,height:230}});
 try{
 for(let i=0;i<list.length;i+=20){
  const names=list.slice(i,i+20),dest=path.join(base,'legal-'+(i/20)+'.jpg');
  if(names.some(n=>!fs.existsSync(file(n,'legal.json'))))continue;
  if(fs.existsSync(dest)&&names.every(n=>fs.statSync(file(n,'legal.json')).mtimeMs<fs.statSync(dest).mtimeMs))continue;
  let html='<style>*{margin:0}body{font: bold 14px Arial;background:#172133;color:white}body{display:grid;grid-template-columns:repeat(4,1fr);align-content:start}section{display:flex;gap:2px;height:219px;overflow:hidden}h3{padding:4px;font-size:12px}img{object-fit:cover;object-position:top}</style>';
  for(const n of names){
   let v=load(file(n,'legal.json'));
   html+='<div><h3>'+n+' '+v.issues.join(' ')+'</h3><section>';
   for(const [f,w] of [['privacy',131],['terms',131]]){
    if(fs.existsSync(file(n,f+'.jpg')))html+='<img width="'+w+'" height="219" src="data:image/jpeg;base64,'+fs.readFileSync(file(n,f+'.jpg')).toString('base64')+'">';
   }
   html+='</section></div>';
  }
  await p.setContent(html);await p.screenshot({path:dest,quality:87,fullPage:true});console.log(i/20);
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
