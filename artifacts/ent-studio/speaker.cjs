const fs=require('fs'),{root,edition}=require('./build.cjs'),assert=require('assert/strict');
const drawing=`function loudspeaker(x,y,scale=1){
 const cabinet=rect(-56,-81,112,162,15,P.blue)+rect(-56,-81,100,162,15,P.powder);
 const tweeter=circle(-6,-45,20,P.white)+circle(-6,-45,10,P.yellow);
 const woofer=circle(-6,26,39,P.white)+circle(-6,26,30,P.blue)+circle(-6,26,12,P.yellow);
 const screws=[-43,31].map(px=>[-67,67].map(py=>circle(px,py,2,P.ink,P.ink)).join('')).join('');
 return group(x,y,scale,cabinet+tweeter+woofer+screws,-5);
}`;
function swap(s){
 s=s.replace('Headphones sit beside symbolic sound waves','A loudspeaker sits beside symbolic sound waves');
 if(s.includes('function loudspeaker('))return s;
 assert.equal(s.split('headphones(').length,3);
 return s.replace(/function headphones\([^\n]+/,drawing).replace('return headphones(157,166,1.12)','return loudspeaker(157,166,1.12)').replace('Headphones, a modest sound-wave icon','A loudspeaker, a modest sound-wave icon')
}
module.exports=swap;
if(require.main===module){
 let art=new Set();
 for(let n=24;n<=53;n++)for(let par of [false,true]){
 const f=root+edition(n).slug+(par?'-param':'')+'/script/specialty-myths.js',src=fs.readFileSync(f,'utf8'),out=swap(src);
 new Function(out);assert(!out.includes('headphones('));assert(out.includes('return loudspeaker('));
 art.add(out.match(/function loudspeaker[\s\S]*?function noise\(\)[^\n]+/)[0]);
 fs.writeFileSync(f,out)
 }
 console.log('60 decks',art.size,'drawing variants')
}
