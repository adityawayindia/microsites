from pathlib import Path as P
import re,json,html,hashlib,shutil,sys
from html.parser import HTMLParser
D=P(__file__).parent;E=D/'extracted'; prev=P('artifacts/mondal-translation-1798540863743')
def read(p):return p.read_bytes().decode('utf8')
def write(p,s):
 p.parent.mkdir(exist_ok=True,parents=True)
 p.write_bytes(s.encode())
def get(p):return json.loads(read(p))
def save(p,o):write(p,json.dumps(o,ensure_ascii=False,indent=2)+'\n')
def norm(s):return ' '.join(s.replace('\xa0',' ').split())
exec(read(D/'parser.txt').replace("tag in EXCL or any", "(tag in EXCL and a.get('id')!='doctor-faq-section') or any"))
pages=['index','myth-busters','privacy-policy','terms-of-service']
name='Dr. Kumar Raj';spec='Emergency Medicine'
pairs={}
for pre in ['','doctor.']:
 en=get(D/'live'/(pre+'en.json'));hi=get(D/'live'/(pre+'hi.json'))
 for g,fields in en.items():
  for k,t in fields.items():pairs[norm(t)]=hi[g][k]
pairs.update(get(D/'supplement.json'))
fixed={}
scripts='\n'.join(read(f) for f in (D/'before/script').glob('*.js'))
for line in read(prev/'extra.txt').split('[myths]')[0].splitlines():
 if line.startswith('['):group=line[1:-1]
 elif line and (line in scripts or line in ['Read in:','Website language','Translation notice','Assistant chat window']):fixed[line]=group
for text,translation in get(D/'optional.json').items():
 fixed[text]='shared';pairs[text]=translation
for t in ['Open Assistant','Online','Offline','Not Enabled','Call','Share','QR']:fixed[t]='header'
for t in ['Myth Busters','Intensive Care Myth Busters','Coming soon.','Explore','Dismiss Myth Busters invitation','Mythbuster','← Back to profile']:fixed[t]='myths'
langs={'en':name,'hi':'डॉ. कुमार राज'}
roles={'en':spec,'hi':'आपातकालीन चिकित्सा'}
def phrase(t):
 s=t.replace('{{doctor_name}}',name).replace('{{speciality}}',spec).replace('{{effective_date}}','27 August 2026').replace('{{registration_number}}','WBMC 85771')
 result=pairs.get(s)
 if not result:return None
 for k,v in [('doctor_name',langs['hi']),('speciality',roles['hi']),('registration_number','WBMC 85771')]:
  if '{{'+k+'}}' in t: result=result.replace(v,'{{'+k+'}}')
 if '{{effective_date}}' in t:result='{{effective_date}}'
 return result
def inject(s,page):
 p='./' if demo else '{{path}}/'
 head='<link rel="stylesheet" href="'+p+'styles/language-picker.css">\n<script defer src="'+p+'script/language-picker.js"></script>\n'
 if demo:
  head+='<script id="digidr-i18n-config" type="application/json">{"micrositeId":900028,"manifestUrl":"./drafts/language_manifest.json","catalogBaseUrl":"./"}</script>\n<script defer src="./script/language.js"></script>\n'
 s=s.replace('</head>',head+'</head>',1)
 facts='<div id="siteLanguageFacts" hidden data-doctor_name="Dr. {{full_name}}" data-speciality="{{speciality}}" data-doctor_url="https://digidr.app/{{slug}}/" data-effective_date="{{date}}" data-registration_number="{{mci}}"></div>'
 if demo:
  facts=facts.replace('Dr. {{full_name}}',name).replace('{{speciality}}',spec).replace('{{slug}}','drraj').replace('{{date}}','27 August 2026').replace('{{mci}}','WBMC 85771')
 picker='<div class="language-picker" hidden>\n  <select id="siteLanguage" aria-label="Website language"></select>\n  <span id="languageStatus" role="status" aria-live="polite"></span>\n</div>\n'
 legal=page in pages[2:]
 s=re.sub(r'(<body\b[^>]*>)',lambda m:m[0]+'\n'+facts+'\n'+(picker if legal else ''),s,count=1)
 if not legal:s=s.replace('<header class="site-header">','<header class="site-header">\n'+picker,1)
 if legal:
  s=re.sub(r'(<p class="legal-effective-date"><strong[^>]*>.*?</strong>\s*)(27 August 2026|\{\{date\}\})',r'\1<span class="locale-fragment" data-l10n-fact="effective_date">\2</span>',s)
 if page=='index':
  s,n=re.subn(r'(<h1 class="iv-hero-title">\s*)(Dr\. (?:Kumar Raj|\{\{full_name\}\}))',r'\1<span class="locale-fragment" data-l10n-fact="doctor_name">\2</span>',s)
  assert n==1,n
 assert s.count('id="siteLanguage"')==1
 return s
def localize(s):
 s,n=re.subn(r'<script>window.micrositeLanguage=.*?</script><style>\.language-picker.*?</style>', '',s,count=1,flags=re.S)
 assert n==1
 s=s.replace('https://storage.googleapis.com/digidr/microsites/drraj/','./')
 s=re.sub(r'href="/drraj/?(myth-busters|privacy-policy|terms-of-service)?(#[\w-]+)?"',lambda m:'href="'+(m[1] or 'index')+'.html'+(m[2] or '')+'"',s)
 s=s.replace('<body data-micrositeid="28" data-slug="drraj">','<body data-micrositeid="900028" data-slug="drraj" data-google-locales="hi">')
 return s
for demo in [True,False]:
 root=D/('live' if demo else 'before')
 out=D/('preview' if demo else 'param')
 ui={};keys={};texts={}
 for page in pages:
  s=read(root/(page+'.html'))
  if demo:s=localize(s)
  write(D/('baseline-preview' if demo else 'baseline-param')/(page+'.html'),s)
  texts[page]=inject(Parser(s,page).render(),page)
 for text,g in fixed.items():add(text,g)
 for page,s in texts.items():
  export=[]
  for text,g in fixed.items():
   if page!=('myth-busters' if g=='myths' else 'index') or text not in keys or 'data-l10n="'+keys[text]+'"' in s:continue
   export.append('    <span data-l10n="'+keys[text]+'">'+html.escape(text,quote=False)+'</span>')
  if not demo and export:
   s=s.replace('</body>','  <div hidden inert data-language-sources>\n'+'\n'.join(export)+'\n  </div>\n</body>',1)
  write(out/(page+'.html'),s)
 print(out,len(keys))
 save(out/'locales/en.json',ui)
 if demo:
  translated={};miss=[]
  for g,fields in ui.items():
   translated[g]={}
   for k,t in fields.items():
    value=phrase(t)
    if not value or sorted(re.findall(r'\{\{\w+\}\}',t))!=sorted(re.findall(r'\{\{\w+\}\}',value)):
     miss.append([t,value])
    translated[g][k]=value
  save(D/'unpaired.json',miss)
  save(out/'drafts/locales/hi.json',translated)
  for lan in ['en','hi']:
   save(out/('' if lan=='en' else 'drafts')/'content'/('doctor.'+lan+'.json'),dict(display_facts=dict(doctor_name=langs[lan],speciality=roles[lan],effective_date='27 August 2026' if lan=='en' else '27 अगस्त 2026')))
  site=get(E/'site.json');site['micrositeId']=900028;save(out/'site.json',site)
  for f in ['build.cjs','script/language.js']:write(out/f,read(E/f))
  server=read(E/'preview.cjs').replace('example.html','index.html').replace(r'example\.html',r'(?:index|myth-busters|privacy-policy|terms-of-service)\.html').replace("'.svg':'image/svg+xml'", "'.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png'").replace('4178','43128')
  write(out/'preview.cjs',server)
 for f in ['styles/language-picker.css','script/language-picker.js','assets/google-translate-attribution.svg']:
  text=read(E/f)
  if f.endswith('.css'):
   text=text.replace('.hero-section :is(.languages,.hero-reg-id,.hero-credentials) span {color:inherit}\n','')+read(D/'header.css')
  if f.endswith('.js'):
   text=text.replace("querySelector('.nav-actions')","querySelector('.navbar-actions')")
   if not demo:
    text=re.sub(r'  const googleLocales = .*?\n','',text).replace(' && googleLocales.includes(value)','')
   text+=read(prev/'dynamic.js')
  write(out/f,text)
 for folder in ['assets','styles','script']:
  for f in (P('LIVE MICROSITES/Raj-kumar')/folder).glob('*'):
   if not f.is_file():continue
   rel=folder+'/'+f.name
   source=D/'before'/rel
   if not (out/rel).exists():shutil.copyfile(source if source.exists() else f,out/rel)

