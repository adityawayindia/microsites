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
 let seen={};
 try{
 for(let i=0;i<pending.length;){
   const group=pending.slice(i,i+4);
   const rel=([n,m])=>path.join(D,'sites',n,m);
   const ready=group.every(([n,m])=>fs.existsSync(path.join(rel([n,m]),'check.json'))||fs.existsSync(path.join(D,'sites',n,'failure.log')));
   if(!ready){if(process.argv.includes('watch')){await p.waitForTimeout(3000);continue;}i+=4;continue}
   const parts=[];
   for(const pair of group){
    const dir=rel(pair),check=path.join(dir,'check.json');
    if(!fs.existsSync(check)){parts.push('<h3>'+pair[0]+' — pending</h3>');continue}
    const info=load(check);
    function img(name,w,h){
      const file=path.join(dir,name+'.jpg');
      if(!fs.existsSync(file))return '';
      return '<img style="object-fit:cover;object-position:top;width:'+w+'px;height:'+h+'px" src="data:image/jpeg;base64,'+fs.readFileSync(file).toString('base64')+'">'
    }
    parts.push('<h3>'+(i+parts.length+1)+'　'+pair.join(' · ')+'　'+(info.failure||info.issues.join(' '))+'</h3><section><div>'+img('dropdown',630,108)+img('hindi',630,84)+'</div><div>'+img('tablet',265,192)+'</div><div>'+img('phone',102,192)+'</div><div>'+img('myth-busters',132,74)+img('privacy-policy',132,56)+img('terms-of-service',132,56)+'</div></section>');
   }
   await p.setContent('<style>body{margin:0;font:12px Arial}section{display:flex;gap:6px;background:#e3e7eb}img{display:block}h3{margin:0;padding:5px 10px;color:white;background:#182435}</style>'+parts.join(''));
   await p.screenshot({path:path.join(D,'sheet'+(1+i/4)+'.jpg'),quality:92,fullPage:true});
   i+=4;
 }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})

