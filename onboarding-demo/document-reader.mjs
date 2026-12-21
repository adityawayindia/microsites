import {parentPort,workerData} from 'node:worker_threads';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const bytes=Buffer.from(workerData.bytes);
const linesOf=text=>text.split(/\r\n?|\n|\f|\u0007/).map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean);
function fail(message){throw Object.assign(new Error(message),{userMessage:message})}

async function readWord(){
 if(bytes.subarray(0,8).toString('hex')!=='d0cf11e0a1b11ae1')
  fail('This is not a binary Word document. Save it as a .docx in Word and retry.');
 const {default:WordExtractor}=await import('word-extractor');
 const document=await new WordExtractor().extract(bytes);
 return {lines:linesOf(document.getBody()),photos:[],ocrPages:0}
}

// Combine nearby text runs while keeping table cells and separate rows distinct.
function pageLines(items){
 const runs=items.filter(t=>t.str?.trim()).map(t=>({
  text:t.str.trim(),x:t.transform[4],y:t.transform[5],width:t.width,height:t.height||10
 })).sort((a,b)=>b.y-a.y);
 const rows=[];
 for(const run of runs){
  const prev=rows.at(-1);
  if(prev&&Math.abs(prev[0].y-run.y)<Math.min(prev[0].height,run.height)*0.4)prev.push(run);
  else rows.push([run])
 }
 const lines=[];
 for(const row of rows){
  row.sort((a,b)=>a.x-b.x);
  let previous,line='';
  for(const r of row){
   if(previous){
    const gap=r.x-previous.x-previous.width;
    if(gap>r.height*2){lines.push(line);line=''}
    else if(gap>r.height*.08)line+=' ';
   }
   line+=r.text;previous=r
  }
  lines.push(line)
 }
 return linesOf(lines.join('\n'))
}

async function readPDF(){
 if(!bytes.subarray(0,1024).includes('%PDF-'))fail('The selected file does not contain a PDF.');
 const {getDocument,OPS,ImageKind}=await import('pdfjs-dist/legacy/build/pdf.mjs');
 const {createCanvas}=await import('@napi-rs/canvas');
 const resources=folder=>fileURLToPath(new URL('./node_modules/pdfjs-dist/'+folder+'/',import.meta.url)).replaceAll('\\','/');
 const task=getDocument({data:new Uint8Array(bytes),isEvalSupported:false,disableFontFace:true,
  useSystemFonts:false,standardFontDataUrl:resources('standard_fonts'),cMapUrl:resources('cmaps'),
  cMapPacked:true,wasmUrl:resources('wasm'),maxImageSize:24000000,verbosity:0});
 let ocr,ocrPages=0,photoBytes=0,total=0;
 const lines=[],photos=[],seen=new Set();
 try{
  const pdf=await task.promise;
  if(pdf.numPages>100)fail('Please select a PDF with up to 100 pages.');
  for(let i=1;i<=pdf.numPages;i++){
   const page=await pdf.getPage(i);
   const content=await page.getTextContent();
   let pageText=pageLines(content.items);
   const ops=await page.getOperatorList();
   const images=[],stack=[];
   const view=page.getViewport({scale:1});
   let area=1,hasPageImage=false;
   for(let j=0;j<ops.fnArray.length&&images.length<48;j++){
    const args=ops.argsArray[j];
    const op=ops.fnArray[j];
    if(op===OPS.save)stack.push(area);
    if(op===OPS.restore)area=stack.pop()??1;
    if(op===OPS.transform)area*=Math.abs(args[0]*args[3]-args[1]*args[2]);
    // Image placement, not pixel dimensions, distinguishes a scan from a portrait.
    if(op!==OPS.paintImageXObject&&op!==OPS.paintInlineImageXObject)continue;
    if(area>view.width*view.height*.58){hasPageImage=true;continue}
    if(op===OPS.paintInlineImageXObject)images.push(args[0]);
    if(ops.fnArray[j]===OPS.paintImageXObject){
     const id=args[0],pool=id.startsWith('g_')?page.commonObjs:page.objs;
     const img=await new Promise(resolve=>pool.get(id,resolve));
     if(img)images.push(img)
    }
   }
   const chars=pageText.join('').replace(/[^\p{L}\p{N}]/gu,'').length;
   if((!chars&&images.length>0)||chars<48&&hasPageImage){
    if(++ocrPages>20)fail('This PDF needs text recognition on more than 20 pages. Split it into smaller PDFs and retry.');
    if(!ocr){
     const {createWorker}=await import('tesseract.js');
     const {default:eng}=await import('@tesseract.js-data/eng');
     ocr=await createWorker('eng',1,{langPath:eng.langPath,gzip:true,cacheMethod:'none',errorHandler:()=>{}});
     await ocr.setParameters({tessedit_pageseg_mode:'3'})
    }
    const viewport=page.getViewport({scale:Math.min(3,2600/Math.max(view.width,view.height))});
    const canvas=createCanvas(Math.ceil(viewport.width),Math.ceil(viewport.height));
    await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
    const result=await ocr.recognize(canvas.toBuffer('image/png'));
    if(result.data.text.trim().length>pageText.join('').length)pageText=linesOf(result.data.text);
   }
   if(chars&&!(chars<48&&hasPageImage)){
    for(const img of images){
     if(photos.length>=12||!img?.data||Math.min(img.width,img.height)<80||
       img.width/img.height>1.45||img.height/img.width>2.4||img.width*img.height>6000000)continue;
     const channels=img.kind===ImageKind.RGB_24BPP?3:img.kind===ImageKind.RGBA_32BPP?4:0;
     if(!channels||img.data.length!==img.width*img.height*channels)continue;
     const hash=createHash('sha256').update(img.data).digest('hex');
     if(seen.has(hash))continue;
     seen.add(hash);
     const ctx=createCanvas(img.width,img.height).getContext('2d'),picture=ctx.createImageData(img.width,img.height);
     if(channels===4)picture.data.set(img.data);
     else for(let p=0,d=0;p<img.data.length;p+=3,d+=4){
      picture.data[d]=img.data[p];picture.data[d+1]=img.data[p+1];picture.data[d+2]=img.data[p+2];picture.data[d+3]=255
     }
     ctx.putImageData(picture,0,0);
     const blob=ctx.canvas.toBuffer('image/png');
     if(photoBytes+blob.length<=10000000){photos.push(blob.toString('base64'));photoBytes+=blob.length}
    }
   }
   total+=pageText.join('').length;
   if(total>500000)fail('The PDF contains too much text. Select just the doctor profile pages.');
   lines.push(...pageText);
   page.cleanup()
  }
  return {lines,photos,ocrPages}
 }finally{await ocr?.terminate();await task.destroy()}
}

try{
 const result=workerData.type==='image'?await (await import('./image-ocr.mjs')).readImage(bytes):
  workerData.type==='pdf'?await readPDF():await readWord();
 if(!result.lines.some(l=>/\p{L}/u.test(l)))fail('No readable text found. Try a clearer scan or a text-based document.');
 parentPort.postMessage(result)
}catch(e){
 const fallback=workerData.type==='image'?'Could not read this image. Check the image and the local OCR installation.':
  e.name==='PasswordException'?'This PDF requires a password. Import an unlocked copy.':'Unable to read the document. Check that it is not damaged or password-protected.';
 parentPort.postMessage({error:e.userMessage||fallback})
}
