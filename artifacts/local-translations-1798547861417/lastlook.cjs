const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const pw=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const Mustache=require(path.resolve('scripts/mondal-renderer/node_modules/mustache'));
const D=__dirname,docs=load(path.join(D,'docs.json')),origin='http://127.0.0.1:4179/',assets=new Map();
function load(f){return JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))}
function save(f,data){fs.writeFileSync(f,JSON.stringify(data,null,1))}
function checksum(f){return fs.existsSync(f)?crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'):null}
const mime={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.avif':'image/avif'};
function render(s,meta){
 if(meta.static)return s;
 const record={full_name:meta.name.replace(/^Dr\.?\s+/,'').trim(),slug:meta.slug,speciality:meta.role,profile:meta.photo||'assets/test-profile.svg',path:'.',micrositeId:meta.id,userid:String(meta.id),
 awards:'MBBS',education:'MD',mci:'12345',hasmic:true,languages:'English, Hindi',languages_count:2,practising_since:'2010',consultation_modes_count:2,online:true,offline:true,hasonline:true,hasoffline:true,hasappointment:true,hasbooking:true,
 no_about:true,no_banner:true,no_services:true,no_faq:true,no_gallery:true,date:'1 January 2026',year:'2026',phone:'',email:'',city:'',experience:'16',country:'India'};
 if(s.includes('data-doctor_name="{{full_name}}"'))record.full_name=meta.name;
 return Mustache.render(s,record);
}

async function main(){
 const browser=await pw.chromium.launch({executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')});
 const p=await browser.newPage({viewport:{width:1150,height:800}});
 const pending=Object.entries(docs).flatMap(([n,i])=>i.static?[[n,'managed'],[n,'static']]:[[n,'managed']]);

 const R=path.join(D,'recheck');
 try{
 for(let i=0;i<pending.length;i+=20){
 const items=pending.slice(i,i+20).map(([n,v])=>{
 const id=n+'-'+v;
 const dir=fs.existsSync(path.join(R,'rays',id+'.json'))?path.join(R,'rays'):R;
 const img=(f)=>'<img width="320" src="data:image/jpeg;base64,'+fs.readFileSync(path.join(dir,id+'-'+f+'.jpg')).toString('base64')+'">';
 return '<section><b>'+id+'</b>'+img('d')+(dir===R?'':img('m'))+'</section>'
 });
 await p.setContent('<style>body{margin:0;display:grid;grid-template-columns:repeat(4,320px);gap:3px;background:#e1e4e7}b{display:block;font:13px Arial;padding:4px;color:white;background:#153844}img{display:block}</style>'+items.join(''));
 await p.screenshot({path:path.join(R,'group'+i+'.jpg'),fullPage:true,quality:90})
 }
 await p.goto(require("url").pathToFileURL(path.join(R,'index.html')).href);
 await p.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
 assert.equal(await p.locator('figure').count(),14);
 assert.equal(await p.locator('a').count(),2);
 for(const file of await p.locator('a').evaluateAll(links=>links.map(a=>a.getAttribute('href'))))assert(fs.existsSync(path.join(R,file)));
 console.log('Gallery passed');
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
