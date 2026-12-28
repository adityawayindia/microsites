const {chromium}=require('./check.cjs'),{modules}=require('./build.cjs'),sharp=require(modules+'sharp'),fs=require('fs');
(async()=>{let browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu','--disable-background-networking']});
try{let p=await browser.newPage(),errors=[];
p.on('pageerror',e=>errors.push(e.message));await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href);
const step=async(w,label)=>{await p.setViewportSize({width:w,height:840});await p.waitForTimeout(240);const jpg=await p.screenshot({type:'jpeg',quality:85});await sharp(jpg).resize({width:Math.min(w,940)}).toFile(__dirname+'/catalogue-'+label+'.jpg'); console.log(label,await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('output').textContent]))};
await step(1440,'desktop');await p.fill('input','52');await p.selectOption('#size','param/portrait-375');await step(375,'phone');await p.click('article:visible button');await step(375,'modal');await p.keyboard.press('Escape');await p.fill('input','');await p.selectOption('select:first-of-type','male');console.log(await p.locator('article:visible').count(),errors);
let broken=await p.evaluate(()=>[...document.querySelectorAll('a[href],img[src]')].map(a=>a.href||a.src));console.log(broken.filter(f=>!fs.existsSync(require('url').fileURLToPath(f))).slice(0,6))
}finally{await browser.close()}})()
