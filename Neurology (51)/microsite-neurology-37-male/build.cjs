// Local demonstration and static previews only. Never overwrite a managed manifest.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const sha = data => require('node:crypto').createHash('sha256').update(data).digest('hex');
process.chdir(__dirname);
const site = JSON.parse(fs.readFileSync('site.json','utf8'));
assert(Number.isSafeInteger(site.micrositeId) && site.micrositeId > 0);
assert(site.languages.en);
const output = 'drafts/language_manifest.json';
if (fs.existsSync(output)) {
  const prior = JSON.parse(fs.readFileSync(output,'utf8'));
  assert(prior.generator === 'local-example' && prior.micrositeId === site.micrositeId,
    'Use a clean preview folder per doctor. Refusing to replace this manifest.');
}
const languages = {};
const tokens = s => (s.match(/\{\{\w+\}\}/g) || []).sort();
let sourceHash, english;
for (const code of ['en', ...Object.keys(site.languages).filter(k=>k!=='en')]) {
  assert(/^[a-z]{2,3}(?:-[A-Za-z0-9]+)*$/.test(code),code);
  const {label,direction} = site.languages[code];
  assert(label?.trim() && ['ltr','rtl'].includes(direction),code);
  const base = code === 'en' ? '' : 'drafts/';
  const current = {};
  function read(file,prefix) {
    const bytes = fs.readFileSync(base+file);
    const obj = JSON.parse(bytes.toString('utf8'));
    assert(obj && typeof obj==='object' && !Array.isArray(obj),file);
    for (const [group,fields] of Object.entries(obj)) {
      assert(fields && typeof fields==='object' && !Array.isArray(fields) && !group.includes('.'),group);
      for (const [key,value] of Object.entries(fields)) {
        assert(!key.includes('.') && typeof value==='string' && value.trim(),file+' '+key);
        current[prefix+'.'+group+'.'+key] = value;
      }
    }
    return sha(bytes);
  }
  const uiHash = read('locales/'+code+'.json','ui');
  const doctorHash = read('content/doctor.'+code+'.json','doctor');
  for (const key of ['doctor_name','speciality'])
    assert(current['doctor.display_facts.'+key],code+' missing display_facts.'+key);
  if (site.hasMythBusters === false) {
    assert(!fs.existsSync('myth-busters.html'), 'A Myth Busters page exists. Include its public catalog.');
  } else {
    assert(Object.keys(current).some(key=>key.startsWith('ui.myths.')),code+' missing public Myth Busters catalog');
  }
  const version = sha(uiHash+':'+doctorHash);
  if (code==='en') { english=current; sourceHash=version; }
  else {
    assert.deepEqual(Object.keys(current).sort(),Object.keys(english).sort(),code+' keys differ');
    const seen = new Map();
    for (const [key,value] of Object.entries(current)) {
      assert.deepEqual(tokens(value),tokens(english[key]),code+' placeholders differ at '+key);
      const source = english[key].trim().replace(/\s+/gu,' ');
      if (seen.has(source) && seen.get(source)!==value)
        console.warn('Ambiguous source. Bind each leaf explicitly:',source);
      seen.set(source,value);
    }
  }
  languages[code] = {label,direction,status:'ready',version,sourceHash,uiHash,doctorHash,wordingHash:null};
}
const manifest = {generator:'local-example',schemaVersion:2,micrositeId:site.micrositeId,
  sourceLanguage:'en',sourceHash,englishVersion:sourceHash,updatedAt:new Date().toISOString(),languages};
fs.mkdirSync('drafts',{recursive:true});
fs.writeFileSync(output,JSON.stringify(manifest,null,2)+'\n');
console.log('Local manifest built for', site.micrositeId, Object.keys(languages));
