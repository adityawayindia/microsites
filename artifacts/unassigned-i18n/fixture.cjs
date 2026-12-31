const path=require('path'),cp=require('child_process');
process.chdir(path.join(__dirname,'kit'));
process.env.PLAYWRIGHT_BROWSERS_PATH=path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright');
process.env.NODE_PATH=path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules');
process.env.CHROME_PATH=path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe');
cp.execFileSync(process.execPath,['build.cjs']);
const app=cp.spawn(process.execPath,['preview.cjs'],{windowsHide:true});
app.stdout.once('data',()=>{try{
 for(const args of [['--webkit']]){const test=cp.spawnSync(process.execPath,['smoke.cjs',...args],{stdio:'inherit',windowsHide:true,timeout:120000});console.log('Result',args,test.status)}
}finally{app.kill()}});
app.stderr.pipe(process.stderr)
