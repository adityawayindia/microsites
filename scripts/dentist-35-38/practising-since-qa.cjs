const fs=require('fs'),path=require('path'),Module=require('module');
let code=fs.readFileSync(path.join(__dirname,'qa.cjs'),'utf8');
code=code.replace('artifacts/dentist-35-38-v4','artifacts/dentist-35-38-practising-since');
code=code.replace(' await record("No browser errors, missing files or failed requests"',fs.readFileSync(path.join(__dirname,'practising-since-checks.inc.js'),'utf8')+'\n await record("No browser errors, missing files or failed requests"');
const runner=new Module(path.join(__dirname,'practising-since-runner.cjs'),module);
runner.filename=path.join(__dirname,'practising-since-runner.cjs');runner.paths=module.paths;runner._compile(code,runner.filename);
