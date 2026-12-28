const fs=require('fs'),{edition,root}=require('./build.cjs');
fs.writeFileSync(__dirname+'/focus-context.cjs',fs.readFileSync(__dirname+'/check.cjs','utf8').replace("require('./survey.cjs')","require('./focus.cjs')"));
const {review,chromium}=require('./focus-context.cjs');
process.env.HOME_SURVEY='1';
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu']});try{for(let par of [false,true]){let z=edition(53);await review(b,z,par,root+z.slug+(par?'-param':''))}}finally{await b.close()}})()
