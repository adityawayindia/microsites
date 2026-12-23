const sharp=require('sharp'),fs=require('fs');
(async()=>{
const pic=await sharp('C:/Users/Lenovo/.codex/generated_images/01a2a2a8-e75e-7d83-a8a8-47058be3e2f4/exec-0b1a6702-3485-4c45-a53e-6bfac467f510.png').webp({quality:89,effort:6}).toBuffer();
const m=await sharp(pic).metadata();console.log(m.width,m.height,pic.length);
for(const dir of ['microsite-arunoday-mondal','microsite-arunoday-mondal-param']){
 fs.writeFileSync(dir+'/assets/clinic-watercolor.webp',pic);
 const file=dir+'/index.html',html=fs.readFileSync(file,'utf8');
 fs.writeFileSync(file,html.replace('assets/village-clinic.webp" width="1774" height="887"','assets/clinic-watercolor.webp" width="'+m.width+'" height="'+m.height+'"'));
}
})();
