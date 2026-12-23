const fs=require('fs');process.chdir(__dirname);let totals={},issues=[];
for(let n=35;n<=64;n++)for(let v of ['source','param']){
for(let k of ['results','deep','survey']){
 let f=n+'/'+v+'/'+k+'.json';if(!fs.existsSync(f))continue;let t=JSON.parse(fs.readFileSync(f));totals[k]=(totals[k]||0)+1;
 if(k==='results'&&t.results.some(r=>r.label==='Menu'&&!r.pass)&&fs.existsSync(n+'/'+v+'/deep.json'))t.results=t.results.filter(r=>r.label!=='Menu');
 for(let x of t.results.filter(y=>!y.pass))issues.push([n,v,k,x.label,x.error.slice(0,180)]);
 if(t.errors.length)issues.push([n,v,t.errors]);
 if(k==='survey'){
 let rows=t.events.filter(e=>e[0]==='gtag');let names='consent_scrolled_to_bottom consent_checkbox_click consent_agreed consent_dismissed consent_modal_open booking_submitted report_uploaded myth_busters_card_click myth_busters_vote myth_busters_source_click myth_busters_submission'.split(' ');
 let counts=names.map(a=>rows.filter(x=>x[2]===a).length);if(counts.join('')!=='31314211211')issues.push([n,v,'Counts',counts.join('')]);
 if(t.samples.some(s=>s.readings[0].ratio<4.5))issues.push([n,v,'contrast',...t.samples.flatMap(s=>s.readings.filter(x=>x.ratio<4.5).slice(0,3).map(x=>[s.w,x.key,x.ratio]))]);
 }
 if(k==='deep'&&fs.existsSync(n+'/'+v+'/findings.json')){
 let m=JSON.parse(fs.readFileSync(n+'/'+v+'/findings.json'));if(m['index-axe']?.length)issues.push([n,v,m['index-axe'].map(x=>x[0])])
 }
}
}
console.log(totals,issues.length,JSON.stringify(issues.slice(0,12)))
