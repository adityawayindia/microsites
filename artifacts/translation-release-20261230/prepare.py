from inventory import *
sys.path.insert(0,str(D))
import common as c,build
approved={'index.html','myth-busters.html','terms-of-service.html','privacy-policy.html','script/header-fit.js','script/language-picker.js','styles/language-picker.css','script/myths-language.js','assets/google-translate-attribution.svg'}
def normalize(b):return b.decode('utf-8-sig').replace('\r\n','\n')
def strip(s):
 s=re.sub(r'<link rel="stylesheet" href="[^"]*/styles/language-picker.css">\n(?:<script[^\n]+</script>\n)+(?=</head>)','',s)
 s=re.sub(r'\n<div id="siteLanguageFacts" hidden [^>]*></div>\n','',s)
 s=re.sub(r'\n<div class="language-picker" hidden>\n  <select id="siteLanguage"[^>]*></select>\n  <span id="languageStatus"[^>]*></span>\n</div>\n','',s)
 s=re.sub(r'<div hidden inert data-language-sources>[\s\S]*?</div>\n','',s)
 s=re.sub(r'<span class="locale-fragment" data-l10n[^>]*>([^<]*)</span>',lambda m:m[1],s)
 return re.sub(r' data-(?:l10n|i18n-myths)[\w-]*(?:="[^"]*")?','',s)
def merge(n):
 p=load(R/n/'plan.json');d=docs[n];stage=D/'sites'/n/'managed';root=P(d['path'])
 assert set(p['files'])==set(verified[d['path']])<=approved
 assert p['folder'] in (old.get(n),d['slug'],n) and p['slug']==d['slug']
 assert p['public']['keys']==[p['folder']]
 data={};diff=[];saved=R/n/'before';report={}
 c.demo=False;c.ui=load(stage/'qa'/'locales/en.json')
 c.keys={t:g+'.'+key for g,items in c.ui.items() for key,t in items.items()}
 name,role=re.findall(r'class="brand-(?:name|role)"[^>]*>\s*([^<]+)',build.cut_comments(c.read(saved/'index.html')))[:2]
 c.doctor,c.role=c.norm(c.html.unescape(name)),c.norm(c.html.unescape(role))
 assert '{{full_name}}' in c.doctor and c.role in ['{{speciality}}','Neurosurgeon','Rheumatologist','Ophthalmologist','Ayurvedic Physician'],(c.doctor,c.role)
 for f,info in p['files'].items():
  b=(root/f).read_bytes()
  assert sha(b)==verified[d['path']][f] and b==(stage/'patch'/f).read_bytes(),f
  if not info:
   assert f in {'assets/google-translate-attribution.svg','script/language-picker.js','styles/language-picker.css','script/myths-language.js'}
   data[f]=b;continue
  assert info['name']==prefix(p['folder'])+f
  before=(saved/f).read_bytes();assert md5(before)==info['md5Hash']
  raw=before.decode('utf8');base=(stage/'baseline'/f).read_bytes()
  if f=='script/header-fit.js':
   assert normalize(base)==normalize(before),f
   t=normalize(b)
   if b'\r\n' in before:t=t.replace('\n','\r\n')
   if raw.startswith('\ufeff'):t='\ufeff'+t
   data[f]=t.encode('utf8');continue
  assert f.endswith('.html') and 'siteLanguageFacts' not in raw and 'script/language-picker.js' not in raw
  loc=b.decode('utf8')
  if base==before:t=loc
  else:
   diff.append(f)
   tmp=c.Parser(raw,f[:-5]).render()
   t=build.slot(tmp,f[:-5],False,c.doctor,c.role,None,f=='myth-busters.html' and bool(d['widget']))
   if f=='index.html' and 'hero-v2-title-accent' in raw:
    t=t.replace('<span class="locale-fragment" data-l10n="home.dr">Dr.</span> <span class="hero-v2-title-accent"','Dr. <span class="hero-v2-title-accent"')
    t=t.replace('<h1 class="hero-v2-title">','<h1 class="hero-v2-title" data-l10n-fact="doctor_name">')
   extra=re.findall(r'<div hidden inert data-language-sources>[\s\S]*?</div>\n',loc)
   for x in extra:t=t.replace('</body>',x+'</body>',1)
  assert strip(t)==raw,(n,f,'markup drift')
  assert t.count('id="siteLanguage"')==t.count('id="siteLanguageFacts"')==1
  assert 'data-l10n-fact="doctor_name"' in t or 'data-l10n=' in t and '{{full_name}}' in t,(f,'identity')
  if f in ['index.html','myth-busters.html']:assert 'data-l10n-fact="speciality"' in t or ('data-l10n="footer.prosthodontist_dentist"' in t),(f,'specialty')
  assert '{{path}}/script/language-picker.js' in t and 'digidr-i18n-config' not in t and 'drafts/language_manifest.json' not in t and '⟦' not in t
  if f=='myth-busters.html' and d['widget']:assert 'data-i18n-myths' in t and 'myths-language.js' in t
  if 'script/header-fit.js' in data:raise ValueError('unexpected order')
  data[f]=t.encode('utf8')
 for f,b in list(data.items()):
  if f.endswith('.html') and 'script/header-fit.js' in data:
   b=re.sub(rb'(\{\{path\}\}/script/header-fit\.js)(?:\?[^"\']*)?',rb'\1?v='+sha(data['script/header-fit.js'])[:12].encode(),b)
   data[f]=b
  dest=R/n/'out'/f;dest.parent.mkdir(parents=True,exist_ok=True)
  dest.write_bytes(b);report[f]=sha(b)
 save(R/n/'checked.json',dict(differences=diff,hashes=report))
 return data
if __name__=='__main__':
 done=0
 for n in docs:
  if len(sys.argv)>1 and n not in sys.argv[1:]:continue
  try:merge(n);done+=1
  except Exception as e:print(n,type(e).__name__,str(e)[:115])
 print(done,'ready')
