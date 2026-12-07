const parameterizedFolder = require('./parameterized-folder.cjs');
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{execFileSync}=require('child_process');
const results=[];
function check(label,fn){try{results.push({label,status:'PASS',evidence:fn()});}catch(e){results.push({label,status:'FAIL',detail:e.message.slice(0,500)});}}
function read(file){return fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');}
function old(file) {
  const current = file.replaceAll('\\', '/');
  let baseline = current;
  if (current.includes('-param-assigned/') &&
      !execFileSync('git', ['ls-tree', '--name-only', 'HEAD', '--', current], {encoding:'utf8'}).trim()) {
    baseline = current.replace('-param-assigned/', '-param/');
  }
  return execFileSync('git', ['show', 'HEAD:' + baseline], {encoding:'utf8', maxBuffer:8e6}).replace(/\r\n/g, '\n');
}
function contrast(a,b){function lum(h){return h.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((s,c,i)=>s+c*[.2126,.7152,.0722][i],0);}const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
for(const n of [35,36,37,38]){
 const folder=`Dentist/microsite-dentist-${n}-${n<37?'male':'female'}`;
 check(n+' source/template stylesheet parity',()=>{assert.equal(fs.readFileSync(folder+'/styles/style.css','utf8'),fs.readFileSync(path.join(parameterizedFolder(folder),'styles/style.css'),'utf8'));return folder+'/styles/style.css';});
 const css=fs.readFileSync(folder+'/styles/style.css','utf8'),token=k=>css.match(new RegExp('--'+k+':(#[0-9a-f]{6})'))[1];
 check(n+' normal-text contrast, including worst glass base',()=>{const pairs=[['text','bg'],['muted','bg'],['muted','bg-2'],['brand','bg'],['brand','brand-light'],['#ffffff','brand'],['#ffffff','brand-dark'],['#ffffff','accent'],['#ffffff','accent-dark'],['#175b9c','bg'],['#d3eaff','brand-dark']].map(([a,b])=>({foreground:a[0]==='#'?a:token(a),background:b[0]==='#'?b:token(b)}));for(const p of pairs){p.ratio=contrast(p.foreground,p.background);assert(p.ratio>=4.5,JSON.stringify(p));}return pairs.sort((a,b)=>a.ratio-b.ratio);});
 for(const param of [false,true]){
  const d=param ? parameterizedFolder(folder) : folder;
  for(const page of ['index.html','myth-busters.html','privacy-policy.html','terms-of-service.html']){
   const f=d+'/'+page,s=read(f),before=old(f);
   check(f+' CDN fonts, analytics and routes',()=>{assert(s.includes('https://fonts.googleapis.com/css2?'));assert(s.includes('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css'));assert.equal((s.match(/googletagmanager.com\/gtag\/js/g)||[]).length,1);assert(s.includes('ymqvcvdc4v'));assert(!/href="[^"\n]*(?:fonts\.css|fontawesome\.css)/.test(s));if(param)assert(!/href="(?:index|privacy-policy|terms-of-service|myth-busters)\.html/.test(s));return 'Google Fonts; pinned FA 6.7.2; single GA loader; shared Clarity project; same-doctor routes';});
   if(param)check(f+' preserved flags and loop vocabulary',()=>{const flags=x=>[...x.matchAll(/\{\{[#/]([^}]+)\}\}/g)].map(m=>m[0]).sort();assert.deepEqual(flags(s),flags(before));const fields=x=>new Set([...x.matchAll(/\{\{([a-zA-Z_][a-zA-Z_0-9]*)\}\}/g)].map(m=>m[1]));for(const key of fields(before))assert(fields(s).has(key),'Dropped '+key);return 'Original flags, loops, fields and documented fallbacks retained';});
   if(page.includes('policy')||page.includes('terms'))check(f+' unchanged legal wording',()=>{const content=x=>x.match(/<main\b[\s\S]*?<\/main>/)[0];assert.equal(content(s),content(before));return 'Main legal text identical to HEAD';});
   if(page==='index.html')check(f+' section ownership and single main portrait',()=>{const hero=s.match(/<section class="hero-section"[\s\S]*?<\/section>/)[0];assert.equal((hero.match(/class="doctor-plate"/g)||[]).length,1);assert(!/hero-description|hero-message|hero-sculpture|hero-backdrop|hero-scenery/.test(hero));for(const id of ['about','services','visit-notes','contact-us','gallery','faq'])assert(s.includes('id="'+id+'"'));assert(s.includes('fa-tooth'));return 'Hero portrait and stats; About biography; Services; specialty preparation; Contact; Gallery; FAQ';});
   if(page==='index.html'||page==='myth-busters.html')check(f+' quick-action release and privacy',()=>{assert(/profile-share\.js\?v=[a-f0-9]{8}/.test(s));assert(s.includes('data-ga-label="Call practice"'));assert(s.includes('data-disabled-label="Not Enabled"'));if(param){assert(s.includes('data-call-code="{{code}}"'));assert(s.includes('data-call-phone="{{phone}}"'));}return 'Versioned script; explicit Call inputs; stable analytics label';});
  }
  check(d+' selected shared deck and unchanged booking core',()=>{for(const f of ['script/chatbot.js','script/analytics.js'])assert.equal(read(d+'/'+f),old(d+'/'+f));assert.equal(read(d+'/styles/gastro-myths.css').trimEnd(),old(d+'/styles/gastro-myths.css').split('/* Compact invitation with a bottom-attached browser-status buffer. */')[0].trimEnd()+'\n'+read('scripts/dentist-35-38/myths-invitation-compact.css').trimEnd());const deck=read(d+'/script/digidr-dentist-myths.js'),beforeDeck=old(d+'/script/digidr-dentist-myths.js');const withoutStyle=x=>x.replace(/const STYLE="[^\n]+";/,'const STYLE="";');assert.equal(withoutStyle(deck),withoutStyle(require('./myth-selection.cjs').selectMyths(beforeDeck,n)));const js=read(d+'/script/index.js').replace('var isTruncated = wrap.classList.contains("is-expanded") || content.scrollHeight > content.clientHeight + 2;','var isTruncated = content.scrollHeight > content.clientHeight + 2;');assert.equal(read(d+'/script/index.js'),require('./booking-motion.cjs').smoothBookingMotion(require('./practising-since.cjs').normalizePractisingSince(old(d+'/script/index.js')))); return 'Selected deck content and counts verified; year fallback updated; chat, analytics and booking unchanged';});
 }
}
fs.writeFileSync(process.argv[2] || 'artifacts/dentist-35-38-v4/static-audit.json',JSON.stringify(results,null,2));console.log(results.filter(r=>r.status==='PASS').length+' checks passed');for(const r of results.filter(r=>r.status==='FAIL'))console.log(r);if(results.some(r=>r.status==='FAIL'))process.exitCode=1;
