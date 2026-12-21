import sharp from 'sharp';
import {createWorker} from 'tesseract.js';
import eng from '@tesseract.js-data/eng';

function invalid(message){throw Object.assign(new Error(message),{userMessage:message})}
const labels=/\b(?:dr|doctor|consultant|clinic|medical|hospital|registration|regd?|phone|email|mbbs|bds|dentist|physician|address|speciality|languages|centre|road|[a-z]+ologist)\b/gi;
const quality=t=>t.match(labels)?.length||0;

// Estimate text baselines by projecting strong edges onto candidate row axes.
// Sampling a thumbnail bounds the search even for large camera originals.
async function orientation(input){
 const {data,info:{width:w,height:h}}=await sharp(input).greyscale().normalise({lower:1,upper:99}).resize(720,720,{fit:'inside',withoutEnlargement:true}).raw().toBuffer({resolveWithObject:true});
 const xs=[],ys=[],hist=new Uint32Array(256);
 for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
  const i=y*w+x;
  hist[data[i]]++;
  if(Math.max(Math.abs(data[i]-data[i+w]),Math.abs(data[i]-data[i+1]))>18){xs.push(x);ys.push(y)}
 }
 let median=0,sum=0;
 while(median<255&&(sum+=hist[median])<(w-4)*(h-4)*.5)median++;
 if(xs.length<60)invalid('No readable text detected. Use a clearer printed image.');
 const bins=new Uint32Array(2200),stride=Math.max(1,Math.ceil(xs.length/36000));
 function score(angle){
  const rad=angle*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad);
  bins.fill(0);
  for(let i=0;i<xs.length;i+=stride)bins[Math.round(1100+ys[i]*c+xs[i]*s)]++;
  let power=0;
  for(const v of bins)power+=v*v;
  return power
 }
 let angle=0,best=score(0);
 for(const base of [0,90])for(let d=-14;d<=14;d+=.5){
  const v=score(base+d);
  if(v>best){angle=base+d;best=v}
 }
 if(angle>=76&&score(angle-90)*1.05>=best)angle-=90;
 const straight=Math.round(angle/90)*90;
 if(score(straight)*1.035>=best)angle=straight;
 return {angle,dark:median<115}
}
async function prepare(original,angle,dark,size,enhance){
 const resized=sharp(original).resize(size,size,{fit:'inside',kernel:'lanczos3'}).greyscale();
 if(dark)resized.negate();
 if(enhance)resized.normalise({lower:1,upper:99}).sharpen({sigma:1.1});
 let pixels=await resized.png().toBuffer();
 if(enhance){
  // Divide by a blurred background to reduce shadows from camera shots.
  const {data,info}=await sharp(pixels).greyscale().raw().toBuffer({resolveWithObject:true});
  const bg=await sharp(pixels).greyscale().blur(24).raw().toBuffer();
  for(let i=0;i<data.length;i++)data[i]=Math.min(255,Math.round(263*data[i]/Math.max(1,bg[i])));
  pixels=await sharp(data,{raw:info}).png().toBuffer()
 }
 return sharp(pixels).rotate((angle+360)%360,{background:'white'}).extend({top:24,left:24,right:24,bottom:24,background:'white'}).png().toBuffer()
}
async function recognize(engine,image,mode){
 await engine.setParameters({tessedit_pageseg_mode:String(mode),user_defined_dpi:'300'});
 const {data}=await engine.recognize(image,{}, {text:true,blocks:true});
 const rows=(data.blocks||[]).flatMap(b=>b.paragraphs.flatMap(p=>p.lines)).map(line=>({
  text:line.text.trim().replace(/\s+/g,' '),
  confidence:Math.round(line.confidence),
  weak:line.words.filter(w=>w.confidence<65&&/[\p{L}\d]/u.test(w.text)).map(w=>w.text)
 })).filter(l=>l.text);
 const text=rows.map(r=>r.text).join('\n');
 const alpha=text.match(/[a-z]{3,}/gi)?.length||0;
 const hits=quality(text);
 const score=rows.length?data.confidence+Math.min(50,hits*5)+Math.min(18,alpha)-Math.min(25,rows.filter(r=>r.confidence<40).length*3):0;
 return {rows,score,hits,alpha,confidence:data.confidence}
}

export async function readImage(bytes){
 const jpeg=bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff;
 if(!jpeg&&bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')invalid('Choose an actual JPG, JPEG or PNG file.');
 let input,side;
 try{
  const source=sharp(bytes,{limitInputPixels:64000000,failOn:'error'});
  const meta=await source.metadata();
  if(meta.pages>1)invalid('Choose one still image per import.');
  side=Math.max(meta.width,meta.height);
  input=await source.autoOrient().flatten({background:'#ffffff'}).resize(3400,3400,{fit:'inside',withoutEnlargement:true}).png().toBuffer()
 }catch(e){
  if(e.userMessage)throw e;
  invalid('Unable to open the image. Use an intact JPG or PNG up to 64 megapixels.')
 }
 const {angle,dark}=await orientation(input);
 const worker=await createWorker('eng',1,{langPath:eng.langPath,gzip:true,cacheMethod:'none',errorHandler:()=>{}});
 try{
  const size=Math.round(Math.min(2900,Math.max(1600,side*1.3)));
  let best;
  const tested=new Set();
  for(const rotation of [angle,angle+180,angle+90,angle+270,0,90,180,270]){
   const key=(rotation+360)%360;
   if(tested.has(key))continue;
   tested.add(key);
   const candidate=await prepare(input,rotation,dark,Math.round(size),true);
   const result=await recognize(worker,candidate,6);
   if(!best||result.score>best.score)best={...result,rotation};
   if((result.hits>=2&&result.confidence>=65)||(result.confidence>=85&&result.alpha>=4))break
  }
  const natural=await prepare(input,best.rotation,dark,Math.round(size*.88),best.rotation%90!==0);
  const contrast=await prepare(input,best.rotation,dark,Math.round(size*1.08),true);
  const passes=[best,await recognize(worker,natural,3),await recognize(worker,contrast,11)].sort((a,b)=>b.score-a.score);
  const top=passes[0];
  if(passes.some(p=>p.rows.length>3000||p.rows.some(r=>r.text.length>8000)))invalid('Please crop the image to the doctor’s profile.');
  if(!top.rows.length||(!top.hits&&(top.alpha<2||top.confidence<45)))invalid('No reliable printed text found. Try a closer, well-lit image of the doctor’s details.');
  return {
   lines:top.rows.map(r=>r.text),photos:[],ocrPages:1,
   imageOCR:{rotation:(best.rotation+360)%360,passes:passes.map(p=>p.rows),small:side<650}
  }
 }finally{await worker.terminate()}
}
