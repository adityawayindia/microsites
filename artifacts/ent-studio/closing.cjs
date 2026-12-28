const fs=require('fs');
module.exports=async o=>{
const prior=JSON.parse(fs.readFileSync(o.out+'/optical.json'));
if(!prior.pass)await require('./retry.cjs')(o);
await require('./phone.cjs')(o)
}
