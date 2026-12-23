const fs=require('fs'),sharp=require('sharp');
(async()=>{
const pics=await Promise.all([sharp('C:/Users/Lenovo/.codex/generated_images/01a2a2a8-e75e-7d83-a8a8-47058be3e2f4/exec-15f4500f-7e13-48ce-ad27-d2f090c07fa9.png').webp({quality:86,effort:5}).toBuffer(),sharp('C:/Users/Lenovo/.codex/generated_images/01a2a2a8-e75e-7d83-a8a8-47058be3e2f4/exec-c0ca9b73-e236-4259-8b3a-d6ed42a46268.png').resize(490).webp({quality:94,alphaQuality:100,effort:5}).toBuffer()]);
for(let i=0;i<pics.length;i++){
 const meta=await sharp(pics[i]).metadata();console.log(meta.width,meta.height,pics[i].length,meta.hasAlpha)
 for(const d of ['microsite-arunoday-mondal','microsite-arunoday-mondal-param'])fs.writeFileSync(d+'/assets/'+['village-clinic.webp','stethoscope-steel.webp'][i],pics[i]);
}
})()
