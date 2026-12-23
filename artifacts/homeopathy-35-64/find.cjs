const fs=require('fs');process.chdir(__dirname);
let seen={},p={},done=0;
for(let i=35;i<=64;i++)for(const k of ['source','param'])for(let f of fs.readdirSync(i+'/'+k).filter(f=>/^(index|terms-of-service|privacy-policy|myth-busters)-\d+\.json$/.test(f))){
 const m=JSON.parse(fs.readFileSync(i+'/'+k+'/'+f));
 if(!m.viewport)continue;
 done++;
 for(let what of ['outside','small','overlaps'])for(let [s,...other] of m[what]){
 let id=what+' '+s;
 if(!seen[id])seen[id]=[0,i,k,f,...other];seen[id][0]++}
}
console.log(done,seen)
