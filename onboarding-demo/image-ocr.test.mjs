import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import {createCanvas} from '@napi-rs/canvas';
import {readImage} from './image-ocr.mjs';

// Synthetic local fixtures. No doctor records, server or AI model required.
const canvas=createCanvas(1100,890),ctx=canvas.getContext('2d');
ctx.fillStyle='white';
ctx.fillRect(0,0,canvas.width,canvas.height);
const blank=canvas.toBuffer('image/png');
const rows=['Dr. Aarav Mehta','General Physician','Qualifications: MBBS, MD',
 'Registration No: WB-145672','Registration Year: 2018','Clinic Name: North Valley Clinic',
 'Address: 12 Park Road','City: Jaipur','State: Rajasthan','PIN Code: 302001',
 'Clinic Phone: +91 98765 43210','Email: clinic@example.org','Personal: 98765 01000',
 'Languages: Hindi, English'];
rows.forEach((line,i)=>{
 ctx.font=(i?'34':'bold 54')+'px Arial';
 ctx.fillStyle=i>1?'#243044':'#146657';
 ctx.fillText(line,50,80+55*i)
});
const original=canvas.toBuffer('image/png');
const cases={
 'clear PNG':sharp(original),
 'sideways JPEG':sharp(original).resize(700).rotate(90).jpeg({quality:78}),
 'low contrast tilted JPEG':sharp(original).resize(630).linear(.44,102).rotate(-5,{background:'#d5d5d5'}).jpeg({quality:65}),
 'dark PNG':sharp(original).resize(560).removeAlpha().negate().png(),
 'upside down JPEG':sharp(original).resize(660).rotate(180).jpeg(),
 'camera EXIF rotation':sharp(original).resize(660).rotate(270).withMetadata({orientation:6}).jpeg()
};
for(const [name,image] of Object.entries(cases)){
 test(name,async()=>{
  const {lines,photos,imageOCR}=await readImage(await image.toBuffer());
  assert.equal(imageOCR.passes.length,3);
  assert.deepEqual(photos,[]);
  for(const i of [0,1,3,9,10,11])assert.ok(lines.includes(rows[i]),'Missing '+rows[i])
 })
}
test('reject blank or unsupported input',async()=>{
 await assert.rejects(readImage(blank),/No readable text/);
 await assert.rejects(readImage(Buffer.from('not an image')),/JPG/)
});
