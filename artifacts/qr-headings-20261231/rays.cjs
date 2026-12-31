const fs=require('fs'),path=require('path'),crypto=require('crypto')
const list=d=>fs.readdirSync(d,{withFileTypes:true}).filter(f=>f.isDirectory()&&!f.name.startsWith('.')).map(f=>path.posix.join(d,f.name))
const read=f=>fs.existsSync(f)?fs.readFileSync(f,'utf8'):''
const digest=s=>crypto.createHash('sha256').update(s.replace(/\r\n/g,'\n')).digest('hex').slice(0,12)
const groups={},counts={},sites=[]
function add(k,s){const c=counts[k]??={};c[s]=(c[s]||0)+1}
for (let dir of ['LIVE MICROSITES/rays-medical'].filter(f=>!['Testing','artifacts','scripts','00_MythBuster','chatbot-widget'].includes(f))){
 for(const d of dir.startsWith('microsite-')?[dir]:[dir,...list(dir)]){
 const js=read(d+'/script/profile-qr.js'),home=read(d+'/index.html')
 if(!js&&!home&&!/^(microsite-|homeopathy-)/i.test(path.basename(d))) continue
 const myth=read(d+'/myth-busters.html'),css=read(d+'/styles/profile-qr.css')
 const group=d.toLowerCase().replace(/( \(work pending\)|-assigned|-param|-live)+$/g,'')
 const s={d,group,js:js&&digest(js),css:css&&digest(css),status:/^LIVE /i.test(d)?'live':/assigned/i.test(d)?'assigned':'regular',template:home.includes('{{path}}'),pages:[home,myth].map((h,i)=>({qr:h.match(/profile-qr\.js[^'"]*/)?.[0],kind:!h?'absent':!i?'home':/http-equiv=["']refresh|location.replace\(/i.test(h)?'redirect':/data-myth|<digidr-|myths\.js/.test(h)?'interactive':'other',runtime:h.includes('language.js')?'local':h.includes('language-picker.js')?'managed':'unknown'}))}
 ;(groups[group]??=[]).push(s);sites.push(s)
 add('js',s.js);add('css',s.css);add('pages',s.pages.map(p=>p.qr||p.kind).join(' '));add('title',js.match(/<h2 id="qr-title".*/)?.[0]);add('status',s.status+' '+!!js)
 if(!js&&(home.includes('profile-qr')||myth.includes('profile-qr')||/KYD-QR|qr-title/i.test(home+myth)))console.log('orphan',d)
 }}
console.log(sites.length,Object.keys(groups).length)
for(let [k,v] of Object.entries(counts)) console.log(k,Object.entries(v).sort((a,b)=>b[1]-a[1]).slice(0,18),Object.keys(v).length)
for(const group of Object.values(groups))add('groups',group.map(s=>s.js?'yes':'no').sort().join('-'))
console.log(counts.groups)
console.log('missing',sites.filter(s=>!s.js).map(s=>s.d).slice(0,20))
fs.writeFileSync(__dirname+'/rays.json',JSON.stringify(Object.values(groups)))
