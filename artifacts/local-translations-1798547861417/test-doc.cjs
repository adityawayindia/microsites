const path=require("node:path"),child=require("node:child_process"),fs=require("node:fs");
const cwd=path.join(__dirname,'doc-check','example');
process.env.NODE_PATH=path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules');
process.env.CHROME_PATH=path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe');
const server=child.spawn(process.execPath,['preview.cjs'],{cwd,windowsHide:true,stdio:['ignore','pipe','inherit']});
server.on('exit',code=>{if(code)process.exitCode=code});
server.stdout.once('data',async()=>{
try{
 for(const arg of [[],['--webkit']]){
  console.log(arg.length?'WebKit':'Chromium');
  const status=await new Promise(r=>child.spawn(process.execPath,['smoke.cjs',...arg],{cwd,windowsHide:true,stdio:'inherit'}).once('exit',r));
  if(status!==0)process.exitCode=1;
 }
} finally {server.kill()}
});
