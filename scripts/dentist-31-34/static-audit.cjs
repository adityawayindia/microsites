const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto');
const {root,configurations}=require('./build.cjs');
const report=[],hashes=new Map();
for(const c of Object.values(configurations))for(const suffix of ['','-param']){
 const dir=path.join(root,'Dentist',c.folder+suffix),issues=[],pages=['index.html','privacy-policy.html','terms-of-service.html'];
 const footers=[];
 for(const file of pages){const html=fs.readFileSync(path.join(dir,file),'utf8');
  if(/Tanya|Verma|dentist-30|Charcoal|Indore/.test(html))issues.push(file+': old identity');
  if(!suffix&&html.includes('{{'))issues.push(file+': template token');
  for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)){let ref=m[1];if(ref.startsWith('{{path}}/'))ref=ref.slice(9);if(ref.includes('{{')||/^(https?:|mailto:|tel:|data:|\/)/.test(ref)||ref.startsWith('#'))continue;if(!fs.existsSync(path.join(dir,ref)))issues.push(file+': missing '+ref);}
  const footer=html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];if(!footer)issues.push(file+': footer missing');
  footers.push(footer?.replace(/href="(?:index.html)?#/g,'href="#').replace(/href="\/{{slug}}\/#/g,'href="#').replace(/\s+/g,' ').trim());
 }
 if(new Set(footers).size!==1)issues.push('Footer markup differs across pages');
 for(const file of fs.readdirSync(path.join(dir,'script')).filter(x=>x.endsWith('.js'))){const result=cp.spawnSync(process.execPath,['--check',path.join(dir,'script',file)],{encoding:'utf8'});if(result.status!==0)issues.push(file+': '+result.stderr);}
 for(const file of fs.readdirSync(path.join(dir,'assets')).filter(x=>/\.(webp|jpg|svg)$/.test(x))){const bytes=fs.readFileSync(path.join(dir,'assets',file));if(bytes.length>500000)issues.push(file+': over 500 KB');if(!suffix&&!file.startsWith('gallery-')){const hash=crypto.createHash('sha256').update(bytes).digest('hex');if(hashes.has(hash))issues.push(file+': duplicate of '+hashes.get(hash));hashes.set(hash,c.folder+'/'+file);}}
 report.push({site:c.folder+suffix,issues});
}
fs.writeFileSync(path.join(root,'screenshots/dentist-31-34/static-audit.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(report.some(x=>x.issues.length))process.exitCode=1;
