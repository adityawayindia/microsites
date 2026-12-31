const fs=require('fs'),crypto=require('crypto'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8'),sha=s=>crypto.createHash('sha256').update(s).digest('hex'),hash=s=>sha(s.replaceAll('\r\n','\n')).slice(0,12)
const reports=fs.readdirSync(__dirname+'/checks').map(file=>({...JSON.parse(read(__dirname+'/checks/'+file)),file}))
const sites=[...require('./inventory.json'),...require('./rays.json')].flat()
const byPath=new Map(reports.flatMap(r=>r.sites.map(s=>[s.d,{s,r}])))
const disk=read(__dirname+'/on-disk.txt').trim().split(/\r?\n/).map(f=>f.replaceAll('\\','/').replace('/script/profile-qr.js',''))
assert.deepEqual(disk.sort(),sites.filter(s=>s.js).map(s=>s.d).sort())
const ref=read('LIVE MICROSITES/dhara-sharma/script/profile-qr.js').replaceAll('\r','')
const labels=ref.match(/<h2 id="qr-title".*\n +<p id="qr-subtitle".*<\/p>/)[0]
const draw=ref.match(/function block\(selector,[\s\S]*?const promptTop = .*?;/)[0]
const stats={reports:reports.length,changed:0,matched:0,absent:0,updatedPages:0,pages:0,hashChecks:0,manifestChecks:0,pairs:0,views:0,templates:0}
const rows=[['Folder','Original status','QR heading','Script version','Home','Myth Busters','Report']]
const versions=new Map()
for(const site of sites){
 const {d}=site,entry=byPath.get(d)
 if(!site.js){stats.absent++;assert(!fs.existsSync(d+'/script/profile-qr.js'));rows.push([d,site.status,'No card','','','', '']);continue}
 const code=read(d+'/script/profile-qr.js').replaceAll('\r',''),version=hash(code)
 assert(code.includes(labels)&&code.includes(draw)&&!code.includes('Know Your Doctor - QR Code'),d)
 if(!versions.has(version))versions.set(version,d)
 if(entry){
 const {s,r}=entry
 assert.equal(r.status,'PASS')
 stats.changed++
 if(s.pages[0].template)stats.templates++
 for(const [file,{final}] of Object.entries(s.files)){assert.equal(sha(read(d+'/'+file)),final,d+'/'+file);stats.hashChecks++}
 assert.equal(hash(read(d+'/styles/profile-qr.css')),s.css)
 assert.equal(s.pages.length,s.gaps.length)
 for(const gaps of s.gaps){
 assert.equal(gaps.length,8)
 gaps.forEach(([offset,gap],i)=>{assert(offset<0&&gap===(r.views[i][1]===375?2:4));stats.views++})
 }
 if(s.files['drafts/language_manifest.json']){
 const m=JSON.parse(read(d+'/drafts/language_manifest.json'))
 for(const [lang,vals] of Object.entries(m.languages)){
 const ui=read(d+'/'+(lang==='en'?'':'drafts/')+'locales/'+lang+'.json')
 assert(ui.includes(lang==='en'?'"QR Code"':'"क्यूआर कोड"'))
 assert.equal(sha(ui),vals.uiHash)
 assert.equal(sha(vals.uiHash+':'+vals.doctorHash),vals.version)
 assert.equal(m.sourceHash,vals.sourceHash);assert.equal(m.englishVersion,m.languages.en.version)
 }
 stats.manifestChecks++
 }
 }else{assert.equal(version,site.js);stats.matched++}
 for(const file of ['index.html','myth-busters.html']){
 if(!fs.existsSync(d+'/'+file))continue
 const html=read(d+'/'+file)
 assert.equal(html.match(/profile-qr\.js/g)?.length,1,d+'/'+file)
 assert(html.includes('profile-qr.js?v='+version),d+'/'+file)
 stats.pages++;if(entry)stats.updatedPages++
 }
 rows.push([d,site.status,entry?'Updated':'Already matched',version,site.pages[0].kind,site.pages[1].kind,entry?'checks/'+entry.r.file:''])
}
stats.pairs=reports.filter(r=>r.sites.length===2).length
const log=require('./render-log.json')
stats.screenshots=log.filter(x=>x.first).length
stats.scans=log.filter(x=>x.scan==='matches source').length
stats.simulatedShare=log.filter(x=>x.scan==='mock share').length
assert.equal(stats.scans,30);assert.equal(stats.simulatedShare,30)
fs.writeFileSync(__dirname+'/results.csv','\uFEFF'+rows.map(row=>row.map(v=>JSON.stringify(v)).join(',')).join('\r\n'))
fs.writeFileSync(__dirname+'/audit.json',JSON.stringify({stats,versions:Object.fromEntries(versions)},null,2))
console.log(stats)