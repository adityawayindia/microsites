from common import *
from words import roles,lexicon
import subprocess
kit=D/'kit'
docs=get(D/'docs.json')
def adjust(stage):
 meta=get(stage/'meta.json')
 root=P(meta['root']);out=stage/'patch';base=stage/'original-patch';qa=stage/'qa'
 if not base.exists():shutil.copytree(out,base)
 resolved=stage.parent/'applied.json'
 files=get(stage/'files.json')
 for f,h in files.items():
  target=root/f
  current=hashlib.sha256(target.read_bytes()).hexdigest() if target.exists() else None
  if resolved.exists():
   assert target.exists() and target.read_bytes() in ((base/f).read_bytes(),(out/f).read_bytes()),(target,'different local changes')
  else:assert current==h,(target,'baseline changed')
 original=get(stage/'cards.json');ignore=set()
 for item in original:
  if item.get('nuance'):ignore.add(norm(item['nuance']))
 def filterFields(ui):
  return {g:{k:t for k,t in rec.items() if t not in ignore} for g,rec in ui.items()}
 if meta['count']:
  file='myth-busters.html';s=read(base/file)
  if not meta['static']:
   def clean(m):
    return '' if norm(html.unescape(m[1])) in ignore else m[0]
   s=re.sub(r'<span data-l10n="myths\.[\w]+">([^<]*)</span>\n',clean,s)
   write(out/file,s)
  else:
   save(out/'locales/en.json',filterFields(get(base/'locales/en.json')))
   subprocess.run(['node',out/'build.cjs'],check=True,stdout=subprocess.DEVNULL)
 def adapt(s):
  # Preserve the visible specialty copy while matching it to the doctor's runtime fact when identical.
  return s
 js='script/language-picker.js';script=read(base/js)
 split=(root/'script/practice.js').exists() and 'name.replaceChildren(' in read(root/'script/practice.js')
 s=read(base/'index.html')
 if split or 'hero-v2-title-accent' in s:
  script=script.replace('  const mobile =',read(D/'parts.js')+'\n  const mobile =')
  if 'hero-v2-title-accent' in s:
   s=s.replace('<span class="locale-fragment" data-l10n="home.dr">Dr.</span> <span class="hero-v2-title-accent"','Dr. <span class="hero-v2-title-accent"')
   s=s.replace('<h1 class="hero-v2-title">','<h1 class="hero-v2-title" data-l10n-fact="doctor_name">')
   write(out/'index.html',s)
 write(out/js,script)
 css='styles/language-picker.css';styles=read(base/css)
 if meta['n']=='himadri-paul':
  styles+='\n@media (min-width:1201px) {\n  .site-header.read-active .navbar:has(.read-dropdown + .cta-btn:not([hidden])) {column-gap:12px}\n}\n'
 write(out/css,styles)
 ui=filterFields(get(qa/'locales/en.json'));hi=get(qa/'drafts/locales/hi.json')
 translations=lexicon()
 translations.update(roles)
 translations['Prosthodontist & Dentist']='कृत्रिम दंत विशेषज्ञ एवं दंत चिकित्सक'
 translations.update({'Expert Cancer Specialist':'कैंसर रोग विशेषज्ञ','Expert Ayurvedic Care':'आयुर्वेदिक देखभाल','Consultant Physician':'परामर्श चिकित्सक','Precision Prosthodontic Care':'कृत्रिम दंत चिकित्सा','Aesthetic & Reconstructive Surgery':'सौंदर्य एवं पुनर्निर्माण शल्य चिकित्सा','OUR SERVICES':'हमारी सेवाएँ','Read More':'और पढ़ें','Languages:':'भाषाएँ:','Languages':'भाषाएँ','Medical Regd. No:':'चिकित्सा पंजीकरण संख्या:','English, Hindi':'अंग्रेज़ी, हिन्दी','General Medicine':'सामान्य चिकित्सा','Myth Busters':'मिथक और तथ्य','Mythbusters':'मिथक और तथ्य','The facts':'तथ्य','Back to Home':'होम पर लौटें','Show all 4':'सभी 4 दिखाएँ','Know Your Doctor':'अपने डॉक्टर को जानें','Share Profile':'प्रोफ़ाइल साझा करें'})
 meta['hiRole']=roles[meta['role']]
 if meta['n']=='nirav-rada':meta['photo']='https://storage.googleapis.com/digidr/uploads/profile/73ebb719.webp'
 save(stage/'meta.json',meta)
 translations[meta['role']]=meta['hiRole']
 translations[meta['name']]=meta['hiName']
 for g,vs in ui.items():
  for k,v in vs.items():
   if v in translations:hi[g][k]=translations[v]
   if k in ('dr','dr_') and v=='Dr.':hi[g][k]='डॉ.'
 save(qa/'locales/en.json',ui)
 save(qa/'drafts/locales/hi.json',{g:{k:hi[g][k] for k in vs} for g,vs in ui.items()})
 save(qa/'drafts/content/doctor.hi.json',dict(display_facts=dict(doctor_name=meta['hiName'],speciality=meta['hiRole'])))
 subprocess.run(['node',qa/'build.cjs'],check=True,stdout=subprocess.DEVNULL)
if __name__=='__main__':
 n=sys.argv[1]
 for variant in ['managed','static'] if docs[n]['static'] else ['managed']:adjust(D/'sites'/n/variant)

