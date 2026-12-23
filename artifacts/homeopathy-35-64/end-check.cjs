const fs=require('fs'),path=require('path'),{root,edition}=require('./build.cjs');
let count={pairs:0,screens:0,appointments:0,qrExports:0,contrastMinimum:Infinity,wordmarkMinimum:Infinity,compact:0,reportLinks:0},fail=[];
for(let n=35;n<=64;n++){
 const z=edition(n);
 const base=root+z.slug;
 // The hosted version fetches a CORS-enabled image, the standalone version loads a local demo.
 const invitation=folder=>fs.readFileSync(folder+'/script/profile-qr.js','utf8').match(/function inviteVisitor\(\) \{[\s\S]*?\n  inviteVisitor\(\);/)[0];
 if(invitation(base)!==invitation(base+'-param'))fail.push([n,'invitation mismatch']);
 for(const file of ['styles/profile-qr.css','assets/engraving.svg','styles/practice.css']){
 if(!fs.readFileSync(base+'/'+file).equals(fs.readFileSync(base+'-param/'+file)))fail.push([n,'parity',file])
 }
 count.pairs++;
 for(const v of ['source','param']){
 const out=__dirname+'/'+n+'/'+v+'/',read=f=>JSON.parse(fs.readFileSync(out+f+'.json'));
 const site=base+(v==='param'?'-param':'');
 const mark=read('myth-fit');count.wordmarkMinimum=Math.min(count.wordmarkMinimum,...mark.map(x=>x[1].margin));
 const rail=read('rail');if(!rail.pass||rail.focus.some(x=>!x.slice(1).every(Boolean)))fail.push([n,v,'invitation']);
 for(const t of ['results','views','deep','survey']){
 const r=read(t);
 if(r.errors.length)fail.push([n,v,t,r.errors]);
 for(const k of r.results)if(!k.pass&&!(k.label==='Menu'&&read('deep').results.some(b=>b.label==='Keyboard menu and anchor'&&b.pass)))fail.push([n,v,t,k.label]);
 }
 if(!fs.readFileSync(site+'/styles/profile-qr.css','utf8').includes('qr-invite[data-offset="above"]'))fail.push([n,v,'compact']);
 else count.compact++;
 count.appointments+=read('survey').submits.length;
 count.contrastMinimum=Math.min(count.contrastMinimum,...read('survey').samples.map(s=>s.readings[0].ratio));
 count.qrExports+=read('findings').qr.result.filter(x=>x.ok&&x.decoded).length;
 for(const part of ['index','privacy-policy','terms-of-service','myth-busters'])for(const w of [320,375,768,1024,1440,1900]){
 const file=part+'-'+w;
 if(fs.statSync(out+file+'.jpg').size<5000||read(file).doc!==w)fail.push([n,v,file]);
 else count.screens++
 }
 }
 const report=fs.readFileSync(__dirname+'/'+n+'/verification.md','utf8');
 for(const m of report.matchAll(/\]\(([^#:)]+)\)/g)){
 if(!fs.existsSync(path.resolve(__dirname+'/'+n,m[1])))fail.push([n,m[1]]);
 count.reportLinks++
 }
}
console.log(count,fail.length,fail.slice(0,10));fs.writeFileSync(__dirname+'/followup.json',JSON.stringify({count,fail},null,2))
