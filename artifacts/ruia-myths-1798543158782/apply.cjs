const fs=require('fs'),assert=require('assert/strict'),path=require('path'),d=__dirname;
const a='microsite-aditya-ruia';
const sites=[[a,'preview'],[a+'-param-assigned','assigned'],['LIVE MICROSITES/aditya-vikram-ruia','local']];
const read=f=>fs.readFileSync(f,'utf8');
const original=read(d+'/before/myths-language.js'),script=read(d+'/release/myths-language.js');
const edits=[];
for(const [target,folder] of sites){
 const file=target+'/myth-busters.html',js=target+'/script/myths-language.js';
 const old=read(file),before=read(d+'/'+folder+'/original.html'),after=read(d+'/'+folder+'/myth-busters.html');
 assert.equal(old,before,folder+' changed elsewhere');
 assert.equal(read(js),original);
 assert.equal(after.replace(/  <!-- Public translation sources for the heart widget[\s\S]*?<\/div>\r?\n/,''),before);
 edits.push([file,after],[js,script]);
}
for(const [name,bytes] of edits){fs.writeFileSync(name,bytes);assert.equal(read(name),bytes);console.log(name)}
