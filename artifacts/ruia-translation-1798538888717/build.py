from pathlib import Path as P
import json, re, shutil, html, hashlib, sys
from html.parser import HTMLParser
D=P(__file__).parent
E=P('artifacts/dhara-translation-doc-audit-1798538629600/extracted')
targets=[P('microsite-aditya-ruia'),P('microsite-aditya-ruia-param-assigned'),P('LIVE MICROSITES/aditya-vikram-ruia'),D/'before']
names=['preview','assigned','local','release']
pages=['index','myth-busters','privacy-policy','terms-of-service']
def read(p):return p.read_bytes().decode('utf-8')
def write(p,s):
 p.parent.mkdir(exist_ok=True,parents=True)
 p.write_bytes(s.encode('utf-8'))
def save(p,obj):write(p,json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
def norm(s):return ' '.join(s.replace('\xa0',' ').split())
def get(p):return json.loads(read(p).lstrip('\ufeff'))
def catalog(base):
 en=get(base/'locales/en.json');hi=get(base/'drafts/locales/hi.json')
 for g,v in en.items():
  for k,t in v.items():
   if isinstance(t,str) and k in hi.get(g,{}):pairs[norm(t)]=hi[g][k]
pairs={}
for f in ['microsite-testing-male','microsite-testing-male-param']:catalog(P('Testing/Google NMT')/f)
catalog(E)
custom=dict(zip(get(D/'origmiss.json'),read(D/'hi.txt').splitlines(),strict=True))
extra={}
for line in read(D/'extra.txt').splitlines():
 if line.startswith('['):grp=line[1:-1];continue
 en,hi=line.split('|');custom[en]=hi;extra.setdefault(grp,[]).append(en)
common=get(P('Testing/Google NMT/microsite-testing-male/locales/en.json'))
for g in ('booking','calendar','chatbot','media'):
 for t in common[g].values():
  if '{{' in t or t.startswith('Hello! I can help with Medical') or t.startswith('Thanks for your message'):continue
  extra.setdefault(g,[]).append(t)
pairs.update(custom)
def resolve(t):
 return pairs.get(t)
VOID=set('area base br col embed hr img input link meta param source track wbr'.split())
EXCL=set('style script template noscript textarea svg canvas code pre iframe'.split())
group='home'
def add(text,g='home'):
 t=norm(text)
 if not re.search('[a-zA-Z]',t) or re.search(r'https?://|^www\.|^\S+@\w+\.|\{\{[#/]',t): return
 if t in keys: return keys[t]
 k=re.sub(r'[^a-z0-9]+','_',t.lower()).strip('_')[:56].rstrip('_')
 if not k: return
 fields=ui.setdefault(g,{})
 if k in fields and fields[k]!=t:k+='_'+hashlib.sha1(t.encode()).hexdigest()[:6]
 fields[k]=t;keys[t]=g+'.'+k
 return keys[t]
def clean(t):
 if demo:
  t=t.replace('Dr. Aarav Mehta','{{doctor_name}}').replace('DEMO-MH-001','{{registration_number}}').replace('[Insert Date]','{{effective_date}}')
 else:t=t.replace('Dr. {{full_name}}','{{doctor_name}}').replace('{{mci}}','{{registration_number}}').replace('{{date}}','{{effective_date}}')
 return t
def binding(t,g,attr=''):
 t=clean(norm(t))
 if not t or re.fullmatch(r'[+\s\-]*(?:\{\{(?:code|phone|whatsapp|email|pincode)\}\}[+\s\-]*)+',t):return ''
 if t in ('{{doctor_name}}','{{speciality}}','{{registration_number}}','{{effective_date}}'):
  return ' data-l10n-fact'+attr+'="'+t[2:-2]+'"'
 if '{{' in re.sub(r'\{\{(doctor_name|effective_date|registration_number)\}\}','',t):
  if t in ['{{practising_since}}','{{languages_count}}','{{consultation_modes_count}}','{{phone}}','{{email}}','{{year}}','{{code}}','{{pincode}}','{{youtubepublisheddate}}']:return ''
  # Include defaults even when a practice overrides the corresponding field.
  for default in re.findall(r'\{\{#no_\w+\}\}([^{}]+)',t):add(default,g)
  return ' data-l10n-source'+attr
 k=add(t,g)
 return (' data-l10n'+attr+'="'+k+'"') if k else ''
class Parser(HTMLParser):
 def __init__(self,s,page):
  super().__init__()
  self.lines=[0]+[m.end() for m in re.finditer('\n',s)]
  self.stack=[];self.nodes=[];self.s=s;self.page=page
  self.feed(s);self.close()
 def pos(self):
  l,c=self.getpos();return self.lines[l-1]+c
 def handle_starttag(self,tag,attrs):
  orig=self.get_starttag_text()
  a=dict(attrs)
  g=self.stack[-1]['g'] if self.stack else {'index':'home','myth-busters':'myths','privacy-policy':'privacy','terms-of-service':'terms'}[self.page]
  if tag in ['head','header','footer']:g={'head':'metadata'}.get(tag,tag)
  if a.get('id') in ['bookingModal','consentModal','confirmationModal','services','gallery','faq','about','contact-us','research-papers']:g=a['id'].replace('-','_')
  n=dict(tag=tag,g=g,skip=tag in EXCL or any(i['skip'] for i in self.stack) or a.get('translate')=='no',orig=orig,a=a,pos=self.pos(),kids=[],texts=[])
  if self.stack:self.stack[-1]['kids'].append(n)
  self.nodes.append(n)
  if tag not in VOID:self.stack.append(n)
 def handle_startendtag(self,t,attrs):
  self.handle_starttag(t,attrs)
  if t not in VOID:self.handle_endtag(t)
 def handle_endtag(self,t):
  for i in range(len(self.stack)-1,-1,-1):
   if self.stack[i]['tag']==t:
    del self.stack[i:];return
 def handle_data(self,t):
  if self.stack and norm(t):self.stack[-1]['texts'].append((self.pos(),t))
 def render(self):
  edits=[]
  for n in self.nodes:
   a=n['a'];tag=n['tag'];g=n['g'];orig=n['orig'];extra=''
   if n['skip']:continue
   for k in ('title','alt','aria-label','data-tooltip','placeholder','content'):
    if k=='content' and (tag!='meta' or a.get('name',a.get('property')) not in ['description','og:title','og:description','twitter:title','twitter:description']):continue
    if a.get(k):extra+=binding(a[k],g,'-'+k)
   if tag=='digidr-heart-myths':extra+=' data-i18n-myths'
   if tag=='body' and demo:extra+=' data-google-locales="hi"'
   if tag!='option' or 'value' in a:
    for pos,txt in n['texts']:
     t=norm(txt)
     if re.fullmatch(r'(?:\{\{[#/^]\w+\}\}\s*)+',t):continue
     # Strip section markers around a self-contained phrase.
     leaf=re.sub(r'^(?:\{\{[#^]\w+\}\})+|(?:\{\{/\w+\}\})+$','',t)
     if not leaf:continue
     attr=binding(leaf,g)
     if not attr:continue
     if len(n['texts'])==1 and (not n['kids'] or all(c['tag']=='i' for c in n['kids'])):
      extra+=attr
     elif 'data-l10n-source' in attr and tag not in ('table','ul','ol','select','tr','tbody','html','head','body','main','section','article') and (not re.search(r'\{\{[#/^]',t) or ('{{awards}}' in t and '{{/hasmic}}' in t)):
      # Keep interleaved identity and legal fields in their own exportable leaf.
      if not any(k in t for k in ('{{phone','{{whatsapp','{{code','{{email','{{userid','{{slug','{{url')):
       start=pos+len(txt)-len(txt.lstrip())
       raw=self.s[start:self.s.find('<',start)].rstrip()
       if norm(html.unescape(raw))==t:
        edits.append((start,start+len(raw),'<span class="locale-fragment" data-l10n-source>'+raw+'</span>'))
   if extra:
    off=n['pos']+len(orig.rstrip('>/').rstrip())
    edits.append((off,off,extra))
  s=self.s
  for i,j,val in sorted(edits,reverse=True):s=s[:i]+val+s[j:]
  return s
def inject(s,page):
 p='./' if demo else '{{path}}/'
 head='<link rel="stylesheet" href="'+p+'styles/language-picker.css">\n<script defer src="'+p+'script/language-picker.js"></script>\n'
 if demo:head+='<script id="digidr-i18n-config" type="application/json">{"micrositeId":900243,"manifestUrl":"./drafts/language_manifest.json","catalogBaseUrl":"./"}</script>\n<script defer src="./script/language.js"></script>\n'
 if page=='myth-busters':head+='<script defer src="'+p+'script/myths-language.js"></script>\n'
 s=s.replace('</head>',head+'</head>',1)
 facts='<div id="siteLanguageFacts" hidden data-doctor_name="Dr. {{full_name}}" data-speciality="{{speciality}}" data-doctor_url="https://digidr.app/{{slug}}/" data-effective_date="{{date}}" data-registration_number="{{mci}}"></div>'
 if demo:facts=facts.replace('{{full_name}}','Aarav Mehta').replace('{{speciality}}','Cardiology').replace('{{slug}}','microsite-aditya-ruia').replace('{{date}}','[Insert Date]').replace('{{mci}}','DEMO-MH-001')
 picker='<div class="language-picker" hidden>\n  <select id="siteLanguage" aria-label="Website language"></select>\n  <span id="languageStatus" role="status" aria-live="polite"></span>\n</div>\n'
 legal=page in pages[2:]
 s=re.sub(r'(<body\b[^>]*>)',lambda m:m[0]+'\n'+facts+'\n'+(picker if legal else ''),s,count=1)
 if not legal:s=s.replace('<header class="site-header">','<header class="site-header">\n'+picker,1)
 assert s.count('id="siteLanguage"')==1
 return s
alltext={}
for ix,root in enumerate(targets):
 demo=ix==0
 out=D/names[ix]
 ui={};keys={}
 for page in pages:
  raw=read(root/(page+'.html'))
  markup=Parser(raw,page).render()
  write(out/(page+'.html'),inject(markup,page))
 for m in ('Read in:','Translation notice','Website language'):add(m,'header')
 js=read(root/'script/digidr-heart-myths.js')
 for name in ('MYTHS','CATALOGUE','SCENE_COPY'):
  m=re.search(r'const '+name+r'\s*=\s*([\[{].+)[;]\s*$',js,re.M)
  if not m:continue
  data=json.loads(m[1])
  for entry in (data.values() if type(data)==dict else data):
   for k,v in entry.items():
    if k=='source':
     add(v['label'],'myths');add('Read the source: '+v['label'],'myths')
    elif k not in ('id','url') and isinstance(v,str):add(v,'myths')
 for g,items in extra.items():
  for t in items:add(t,g)
 save(out/'locales/en.json',ui)
 for t in keys:alltext.setdefault(t,[]).append(ix)
save(D/'all.json',alltext)
save(D/'pairs.json',pairs)
uncovered=[t for t in alltext if not resolve(t)]
write(D/'missing.txt','\n'.join(str(i)+' '+t for i,t in enumerate(uncovered)))
save(D/'missing.json',uncovered)
print(len(alltext),len(uncovered),sum(len(t) for t in uncovered))

for i,name in enumerate(names):
 out=D/name
 for f in ['styles/language-picker.css','script/language-picker.js','script/myths-language.js','assets/google-translate-attribution.svg']:
  content=read(E/f)
  if f=='script/language-picker.js':
   if i:
    # DigiDr owns all non-English locales on managed sites.
    content=content.replace("  const googleLocales = (document.body.dataset.googleLocales || '').split(/\\s+/);\n","").replace(' && googleLocales.includes(value)','')
    content=re.sub(r"      const hindi = .*?\n      return value==='hi'.*?;",'      return text;',content)
   else:content=content.replace('document.body.dataset.slug;',"""document.body.dataset.slug || 'microsite-aditya-ruia';""")
   if i:content=content.replace("const msg = source => {\n      const text = window.micrositeLanguage?.message?.('header', source) || source;\n      return text;\n    };","const msg = source => window.micrositeLanguage?.message?.('header', source) || source;")
   content+=read(D/'dynamic.js')
  if f=='script/myths-language.js':
   content=content.replace('  function apply(node,attr) {',read(D/'widget.js')+'\n  function apply(node,attr) {').replace("window.micrositeLanguage?.message?.('myths',key) ?? key",'translated(key)').replace('.saved-item,','.saved-item h3,.saved-item [data-claim],')
  if f=='styles/language-picker.css':
   content=content.replace('.hero-section :is(.languages,.hero-reg-id,.hero-credentials) span {color:inherit}\n','')
   content+=read(D/'fit.css')
  write(out/f,content)
 if i:continue
 en=get(out/'locales/en.json')
 doctor={'display_facts':{'doctor_name':'Dr. Aarav Mehta'}}
 hi={'display_facts':{'doctor_name':'डॉ. आरव मेहता'}}
 save(out/'content/doctor.en.json',doctor);save(out/'drafts/content/doctor.hi.json',hi)
 save(out/'drafts/locales/hi.json',{g:{k:pairs[t] for k,t in values.items()} for g,values in en.items()})
 site=get(E/'site.json');site['micrositeId']=900243
 save(out/'site.json',site)
 for file in ['build.cjs','script/language.js']:write(out/file,read(E/file))

