const fs=require('fs');
const f='scripts/dentist-35-38/stress.inc.js';let s=fs.readFileSync(f,'utf8');s=s.replace("actions=document.querySelector('.nav-actions').getBoundingClientRect()","actions=document.querySelector(innerWidth<=480?'.menu-toggle':'.nav-actions').getBoundingClientRect()");fs.writeFileSync(f,s);
const r='artifacts/dentist-35-38/REPORT.md';fs.writeFileSync(r,fs.readFileSync(r,'utf8').replace('Rohan Sethi','Rishi Malhotra'));
