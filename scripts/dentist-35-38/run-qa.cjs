const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const group=process.argv[2]||'param',jobs=[];
if(group==='depth'){for(const n of [35,36,37,38])for(const kind of ['base','param'])jobs.push([String(n),kind,'depth']);}
else if(group==='refine'){for(const n of [35,36,37,38])for(const kind of ['base','param'])jobs.push([String(n),kind,'refine']);}
else if(group==='polish'){for(const n of [35,36,37,38])for(const kind of ['base','param'])for(const scope of ['assets','visual'])jobs.push([String(n),kind,scope]);}
else if(group==='visual'){for(const n of [35,36,37,38])for(const kind of ['base','param'])jobs.push([String(n),kind,'visual']);}
else if(group==='checks'){for(const n of [35,36,37,38])for(const kind of ['base','param'])for(const scope of (kind==='param'?['interactions','typography','assets','extras','config']:['interactions','typography','assets']))jobs.push([String(n),kind,scope]);}
else if(group==='regression'){for(const n of [35,36,37,38])for(const kind of ['base','param'])jobs.push([String(n),kind,'bio']);}
else if(group==='final'){for(const n of [35,36,37,38])for(const kind of ['base','param'])jobs.push([String(n),kind,'review']);jobs.push(['35','base','assets'],['35','param','assets']);}
else for(const n of [35,36,37,38])for(const scope of (group==='param'?['all','typography','stress','assets','myths']:group==='base'?['layout','interactions','typography','stress','assets','myths']:group==='optional'?['extras','config']:['stress']))jobs.push([String(n),group==='base'?'base':'param',scope]);
async function worker(){while(jobs.length){const args=jobs.shift(),label=args.join('-'),out=path.resolve('artifacts/dentist-35-38-v4/logs');fs.mkdirSync(out,{recursive:true});let log='';const code=await new Promise(resolve=>{const p=spawn(process.execPath,[path.join(__dirname,'qa.cjs'),...args],{cwd:process.cwd(),windowsHide:true});p.stdout.on('data',d=>log+=d);p.stderr.on('data',d=>log+=d);p.on('exit',resolve);});fs.writeFileSync(path.join(out,label+'.log'),log);console.log(label,code===0&&!/^FAIL/m.test(log)?'PASS':'REVIEW',log.split('\n').filter(l=>l.startsWith('FAIL')).join(' | '));}}
Promise.all([worker(),worker()]).catch(e=>{console.error(e);process.exitCode=1;});
