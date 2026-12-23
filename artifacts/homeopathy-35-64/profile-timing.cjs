const {root,edition}=require('./build.cjs'),fs=require('fs');
const original=fs.readFileSync(__dirname+'/deep.cjs','utf8');
const optimized=original.replace('c.width=Math.round(img.width*.43);c.height=Math.round(img.height*.43);let cx=c.getContext(\'2d\');cx.drawImage(img,0,0,c.width,c.height);',`const side=({square:554,portrait:640,story:680,pin:720,wide:500})[format],left=format==='wide'?646:(img.width-side)/2,top=format==='wide'?64:Math.round((img.height-side)/2)+50;
 c.width=280;c.height=280;let cx=c.getContext("2d",{willReadFrequently:true});cx.drawImage(img,left,top,side,side,0,0,280,280);`);
fs.writeFileSync(__dirname+'/fast.cjs',optimized);
const test=optimized.replace("let prev=files.length;","let start=performance.now(),prev=files.length;").replace("const img=await createImageBitmap","const rendered=performance.now();const img=await createImageBitmap").replace('result.push({kind','result.push({encode:rendered-start,decode:performance.now()-rendered,kind').replace('try{await home();await myths();await legal()}finally{fs.writeFileSync(out+\'/findings.json\',JSON.stringify(audit,null,1))}',"await withPage(async p=>{await ready(p);console.log((await matrix(p)).result)})");
fs.writeFileSync(__dirname+'/benchmark.cjs',test);
const {chromium,review}=require('./check.cjs');process.env.HOME_DEEP='1';
let n=42;const z=edition(n);
require.cache[require.resolve('./deep.cjs')]={loaded:true,exports:require('./benchmark.cjs')};
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--disable-background-networking','--disable-background-timer-throttling']});try{await review(b,z,false,root+z.slug)}finally{await b.close()}})()
