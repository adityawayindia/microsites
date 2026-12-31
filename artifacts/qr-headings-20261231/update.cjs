const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm')
const M=require(path.resolve('scripts/mondal-renderer/node_modules/mustache'))
const {chromium}=require('C:/Users/Lenovo/AppData/Local/Temp/digidr-qr-1798432921832/node_modules/playwright-core')
const executablePath='C:/Users/Lenovo/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe'
const read=f=>fs.readFileSync(f,'utf8'),sha=s=>crypto.createHash('sha256').update(s).digest('hex'),norm=s=>s.replace(/\r\n/g,'\n'),hash=s=>sha(norm(s)).slice(0,12)
const reference='LIVE MICROSITES/dhara-sharma',ref=norm(read(reference+'/script/profile-qr.js')),refcss=read(reference+'/styles/profile-qr.css')
const spans=/<h2 id="qr-title".*\n +<p id="qr-subtitle".*<\/p>/, block=/function block\(selector,[\s\S]*?const title = block\('#qr-title'.*?;/, layout=s=>norm(s).split('\n').filter(x=>/qr-heading|#qr-title|#qr-subtitle|#qr-prompt|\.qr-pulse \{/.test(x)).join('\n')
const matrix=[[320,568],[375,812],[390,844],[768,1024],[1024,768],[1440,900],[1900,1080],[667,375]]
const all=[...require('./inventory.json'),...require('./rays.json')]
const out=__dirname+'/checks'
fs.mkdirSync(out,{recursive:true})
function plan(site){
 const {d}=site, changes=[], evidence={d,files:{},pages:[]}
 function add(file,old,next,line){
   assert(!old.includes('\ufffd'),file)
   if(old!==next)changes.push({file:d+'/'+file,old,next})
   evidence.files[file]={original:sha(old),final:sha(next),line}
 }
 const raw=read(d+'/script/profile-qr.js'),js=norm(raw),css=read(d+'/styles/profile-qr.css')
 assert.equal(layout(css),layout(refcss),d)
 evidence.css=hash(css)
 let newjs=js
 if(!js.includes(ref.match(spans)[0])){
  assert.equal(hash(js),site.js,d)
  assert(js.includes('data-l10n="home.qr_subtitle">Know Your Doctor - QR Code</p>'))
  newjs=js.replace(spans,ref.match(spans)[0]).replace(block,ref.match(block)[0])
  assert.equal(js.match(block)[0].replace(/const lines = \[\];[\s\S]*?return \{/,'return {').replace('wide ? 78 : compact ? 86 : 100','wide ? 62 : compact ? 72 : 82'),newjs.match(block)[0].replace(/const lines = \[\];[\s\S]*?return \{/,'return {'))
 }
 assert.equal(newjs.match(spans)[0],ref.match(spans)[0]);assert.equal(newjs.match(block)[0],ref.match(block)[0])
 assert(newjs.includes('const subtitleTop = titleTop + title.height + 5;'))
 new vm.Script(newjs)
 const version=hash(newjs)
 add('script/profile-qr.js',raw,raw.includes('\r\n')?newjs.replaceAll('\n','\r\n'):newjs,[newjs.slice(0,newjs.indexOf('<h2 id="qr-title"')).split('\n').length,newjs.slice(0,newjs.indexOf('const title = block(')).split('\n').length])
 const pages=[]
 for(const file of ['index.html','myth-busters.html']){
  if(!fs.existsSync(d+'/'+file))continue
  const html=read(d+'/'+file),src=/profile-qr\.js(?:\?v=[\w-]+)?(?=["'])/g
  assert.equal(html.match(src)?.length,1,d+file)
  const next=html.replace(src,'profile-qr.js?v='+version)
  const line=html.slice(0,html.search(src)).split('\n').length
  add(file,html,next,line)
  const rail=html.match(/<[\w-]+\b[^>]*\bdata-side-rail\b[^>]*>[\s\S]*?<button\b[^>]*\bdata-profile-share\b[^>]*>[\s\S]*?<\/button>/)?.[0]
  assert(rail&&rail.length<6000,d+'/'+file+' rail')
  const template=rail.includes('{{qrcode}}')
  const render=qrcode=>M.render(rail,{qrcode,slug:'fixture',path:'.'})+'</div>'
  const fixture=template?render('https://fixture.invalid/profile.png?x=1&v=2'):rail+'</div>'
  assert(/data-qrcode=["'][^"']+["']/.test(fixture),d+file)
  evidence.pages.push({file,template,line,version})
  pages.push(fixture)
 }
 if(fs.existsSync(d+'/locales/en.json')){
   const mf='drafts/language_manifest.json',orig=fs.existsSync(d+'/'+mf)&&read(d+'/'+mf),m=orig&&JSON.parse(orig)
   let dirty=false
   for(const lang of m?Object.keys(m.languages):['en']){
    const file=lang==='en'?'locales/en.json':'drafts/locales/'+lang+'.json'
    const old=read(d+'/'+file),label=lang==='en'?'QR Code':'क्यूआर कोड'
    const target=JSON.stringify(label)
    if(old.includes(target))continue
    const next=old.replace(/("know_your_doctor_qr_code":\s*"[^"]+",)(\r?\n)( +)/,(_,line,nl,indent)=>line+nl+indent+'"qr_code": '+target+','+nl+indent)
    assert.notEqual(old,next,d+' missing QR label')
    assert(Object.values(JSON.parse(next)).some(g=>g.qr_code===label))
    add(file,old,next,next.slice(0,next.indexOf('"qr_code":')).split('\n').length)
    if(m){
     assert.equal(m.generator,'local-example');const vals=m.languages[lang]
     assert.equal(vals.uiHash,sha(old),d)
     vals.uiHash=sha(next);vals.version=sha(vals.uiHash+':'+vals.doctorHash)
     if(lang==='en')m.englishVersion=m.sourceHash=vals.version
     vals.sourceHash=m.sourceHash;dirty=true
    }
   }
   if(dirty){m.updatedAt=new Date().toISOString()
    const next=JSON.stringify(m,null,2).replaceAll('\n',orig.includes('\r\n')?'\r\n':'\n')+(orig.match(/\s*$/)[0])
    add(mf,orig,next,6)
   }
 }
 return {changes,evidence,fixture:{pages,css,js:newjs}}
}
async function run(){
 const browser=await chromium.launch({executablePath})
 try{
 const page=await browser.newPage({reducedMotion:'reduce'})
 await page.setContent('<!doctype html><iframe style="border:0"></iframe>')
 await page.evaluate(()=>{
 const f=document.querySelector('iframe'),w=f.contentWindow,doc=w.document
 doc.open();doc.write('<!doctype html><meta http-equiv="Content-Security-Policy" content="img-src '+ "'none'"+'"><base href="https://fixture.invalid/"><style></style><body>');doc.close()
 const style=doc.querySelector('style'),q=s=>doc.querySelector(s),rect=s=>q(s).getBoundingClientRect()
 let css
 window.test=(fixtures,viewports)=>fixtures.map(t=>{
 if(t.css!==css){css=t.css;style.textContent=':root{--type-scale:.855;--type-body:15.39px;--type-item-title:19.665px}*{box-sizing:border-box;animation:none!important;transition:none!important}body{margin:0}'+css}
 const start=w.Function(t.js)
 return t.pages.map(rail=>{
 doc.body.innerHTML='<header hidden>'+rail+'</header>'
 const r=q('[data-side-rail]'),url=r.dataset.qrcode
 r.dataset.qrcode='';start();if(q('#profile-qr,[data-profile-qr]'))throw Error('blank')
 r.dataset.qrcode=url;start();q('[data-profile-qr]').click()
 const dialog=q('#profile-qr')
 if(!dialog.open||dialog.getAttribute('aria-labelledby')!=='qr-title'||q('#qr-title').children.length!==2||q('#qr-title span').textContent!=='Know Your Doctor'||q('#qr-title span+span').textContent!=='QR Code'||q('#qr-subtitle').textContent!=='KYD-QR Studio'||q('.qr-frame img').src!==new URL(url,doc.baseURI).href) throw Error('binding')
 const readings=viewports.map(([width,height])=>{
 f.width=width;f.height=height;void f.offsetHeight
 const a=rect('#qr-title span'),b=rect('#qr-title span+span'),s=rect('#qr-subtitle'),title=w.getComputedStyle(q('#qr-title')),size=parseFloat(title.fontSize)
 if(!a.width||Math.abs(a.height-parseFloat(title.lineHeight))>.04||Math.abs(b.top-a.bottom+size*.18)>.04||Math.abs(s.top-b.bottom-(height<=530?2:4))>.04||s.width>width)throw Error(JSON.stringify({width,height,size,a,b,s}))
 return [b.top-a.bottom,s.top-b.bottom]
 })
 doc.dispatchEvent(new w.Event("keydown"));dialog.close();return readings
 })
 })
 },null)
 const start=Date.now()
 let n=0
 for(const group of all){
  const todo=group.filter(s=>s.js&&s.js!==hash(ref)&&s.js!=='3cfb413aad94')
  if(!todo.length)continue
  const name=hash(group[0].group),file=out+'/'+name+'.json'
  if(fs.existsSync(file)){n++;continue}

  try{
  const plans=todo.map(plan),changes=plans.flatMap(p=>p.changes)
  for(const c of changes)assert.equal(sha(read(c.file)),sha(c.old),c.file)
  for(const c of changes)fs.writeFileSync(c.file,c.next)
  for(const c of changes)assert.equal(sha(read(c.file)),sha(c.next),c.file)
  const results=await page.evaluate(([items,views])=>window.test(items,views),[plans.map(p=>p.fixture),matrix])
  const log={status:'PASS',scope:'QR heading and PNG title layout only',reviewer:'Codex',date:new Date().toISOString(),browser:'Chromium '+browser.version(),folders:group.map(s=>s.d),views:matrix,sites:plans.map((p,i)=>({...p.evidence,gaps:results[i]}))}
  fs.writeFileSync(file,JSON.stringify(log))
  n++
  if(n%100===0||n<3)console.log(n,group[0].group,Math.round((Date.now()-start)/1000))
  if(process.argv[2]&&n>=Number(process.argv[2]))break
  }catch(e){console.error('BLOCKED',group[0].group);throw e}
 }
 console.log('PASS',n)
 }finally{await browser.close()}
}
run().catch(e=>{console.error(String(e).slice(0,700),e.stack.split('\n').slice(-6));process.exitCode=1})