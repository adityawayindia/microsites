const fs=require('fs'),{root,edition}=require('./build.cjs'),{review,chromium}=require('./check.cjs');
process.env.HOME_DEEP=process.env.HOME_MYTH=process.env.HOME_A11Y='1';
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking']});
try{for(let n=+process.argv[2];n<=+process.argv[3];n++){
 const z=edition(n);
 const rule='/* Small-screen deck perimeter */\n@media(max-width:420px){\n  .myths-page > .container {width:100%;max-width:none;padding-inline:0}\n  .myths-page .myths-tools {padding-inline:16px}\n'+([43,46].includes(n)?'  .myths-page digidr-homeopathy-myths {--font-heading:var(--font-body)}\n':'')+'}\n';
 fs.writeFileSync(__dirname+'/'+n+'/deck.css',rule);
 for(const p of [false,true]){
 const dir=root+z.slug+(p?'-param':'');
 let css=dir+'/styles/practice.css',page=dir+'/myth-busters.html';
 fs.writeFileSync(css,fs.readFileSync(css,'utf8').split('/* Small-screen deck perimeter */')[0].trimEnd()+'\n'+rule);
 fs.writeFileSync(page,fs.readFileSync(page,'utf8').replace(/practice\.css\?v=hm\d+-\d+/g,'practice.css?v=hm'+n+'-6'));
 await review(browser,z,p,dir);
 }
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
