const sharp=require('sharp'),fs=require('fs');
(async()=>{
const pic=await sharp('C:/Users/Lenovo/.codex/generated_images/01a2a2a8-e75e-7d83-a8a8-47058be3e2f4/exec-5e71cb60-e122-484a-a6dd-6e716cfb2287.png').resize(480,600,{fit:'contain',background:'transparent'}).webp({quality:94,alphaQuality:100,effort:6}).toBuffer();
console.log(pic.length,(await sharp(pic).metadata()).hasAlpha);
for(const base of ['microsite-arunoday-mondal','microsite-arunoday-mondal-param']){
 fs.writeFileSync(base+'/assets/glass-stethoscope.webp',pic);
 const page=base+'/index.html',css=base+'/styles/practice.css';
 fs.writeFileSync(page,fs.readFileSync(page,'utf8').replace('gold-stethoscope.webp','glass-stethoscope.webp'));
 fs.writeFileSync(css,fs.readFileSync(css,'utf8').replace(/\.contact-grid a:not\(\.cta-btn\):hover\{color:#fff\}\r?\n/,'').replace('rotate:-13deg;filter:drop-shadow(0 3px 2px #6e420640) drop-shadow(0 12px 10px #6c420d3d);','rotate:-13deg;filter:drop-shadow(0 3px 2px #52422d44) drop-shadow(0 12px 10px #664d2636);').replace(':is(.cta-btn,.booking-submit-btn,.booking-popup-ok,.chatbot-fab):focus-visible','body :is(.cta-btn,.booking-submit-btn,.booking-popup-ok,.chatbot-fab):not(:disabled):focus-visible'));
}
})();
