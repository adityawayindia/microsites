const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const pw=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const Mustache=require(path.resolve('scripts/mondal-renderer/node_modules/mustache'));
(async()=>{
 const browser=await pw.chromium.launch({executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')});
 try {
 const p=await browser.newPage({viewport:{width:1280,height:815}});
 await p.goto(require("url").pathToFileURL(path.join(__dirname,"review.html")).href);
 const links = await p.locator("a").evaluateAll(links=>links.map(a=>a.getAttribute("href")));
 for(const link of links)assert(fs.existsSync(path.join(__dirname,link)),link);
 assert.equal(await p.locator('article').count(),62);assert.equal(await p.locator('img').count(),604);
 await p.screenshot({path:path.join(__dirname,'overview.jpg')});
 await p.fill('input','samiran-das');assert.equal(await p.locator('article:visible').count(),1);
 await p.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>{i.loading='eager';return i.decode()})));
 console.log(links.length,'links checked, 604 images decoded and practice filter passed');
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
