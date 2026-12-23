const fs=require('fs'),{edition,root}=require('./build.cjs'),repair=require('./repairs.cjs'),assert=require('assert/strict');
for(let n=35;n<=64;n++){
 const z=edition(n);
 for(let p of [false,true]){
 const file=root+z.slug+(p?'-param':'')+'/script/profile-qr.js';
 if(!fs.readFileSync(file,'utf8').includes('qr-pulse-only'))continue;
 repair(z,p);
 const js=fs.readFileSync(file,'utf8');assert.equal(js.split('const invite =').length,2);repair(z,p);assert.equal(js,fs.readFileSync(file,'utf8'));console.log(n,p)
 }
}
