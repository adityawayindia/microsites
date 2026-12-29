const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {webkit,chromium}=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));


const base='https://digidr.app/drraj/';
async function run(engine,width){
 const b=await engine.launch(engine===chromium?{executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')}:{});
 
 try{
 const p=await b.newPage({viewport:{width,height:850}});
 const responses=[];
 p.on('response',r=>{if(r.url().includes('/language-picker.'))responses.push([r.url(),r.status()])});
 await p.goto(base,{waitUntil:'domcontentloaded'});
 console.log(engine.name(),responses,await p.evaluate(()=>({removed:!document.querySelector('.language-picker'),sheet:[...document.styleSheets].some(s=>s.href?.includes('language-picker.css'))})));
 }finally{await b.close()}
}
Promise.all([run(chromium,1440),run(webkit,390)])
