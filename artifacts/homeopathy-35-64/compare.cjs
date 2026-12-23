const fs=require('fs'),{modules}=require('./build.cjs'),sharp=require(modules+'sharp');
process.chdir(__dirname);sharp.concurrency(1);
(async()=>{for(let n=+process.argv[2];n<=+process.argv[3];n++){
 const f=n+'/review-final.jpg';
 while(!fs.existsSync(f))await new Promise(r=>setTimeout(r,6000));
 await sharp(f).resize(925).jpeg({quality:88}).toFile(n+'/pair.jpg');
}})()
