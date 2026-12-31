import common as c
from common import P,D,read,write,save,get,html,norm,sys,json,re,hashlib
import subprocess,shutil
K=D/'kit'
docs=get(D/'docs.json')
pub={i['id']:i for i in get(D/'public.json')}
def cut_comments(s):return re.sub(r'<!--[\s\S]*?-->','',s)
def tag(s,rx):
 for m in re.finditer(r'<!--[\s\S]*?-->|'+rx,s,re.I):
  if not m[0].startswith('<!--'):return m
 raise ValueError(rx)
def slot(s,page,static,doctor,role,number,haswidget):
 p='./' if static else '{{path}}/'
 head='<link rel="stylesheet" href="'+p+'styles/language-picker.css">\n<script defer src="'+p+'script/language-picker.js"></script>\n'
 if static:head+=runtime(number)
 if haswidget:head+='<script defer src="'+p+'script/myths-language.js"></script>\n'
 h=tag(s,'</head>').start()
 s=s[:h]+head+s[h:]
 if static:doctor=html.escape(doctor);role=html.escape(role)
 facts='<div id="siteLanguageFacts" hidden data-doctor_name="'+doctor+'" data-speciality="'+role+'"'+('' if static else ' data-doctor_url="https://digidr.app/{{slug}}/" data-effective_date="{{date}}" data-registration_number="{{mci}}"')+'></div>\n'
 picker='<div class="language-picker" hidden>\n  <select id="siteLanguage" aria-label="Website language"></select>\n  <span id="languageStatus" role="status" aria-live="polite"></span>\n</div>\n'
 b=tag(s,r'<body\b[^>]*>').end()
 s=s[:b]+'\n'+facts+s[b:]
 pos=tag(s,r'<header\b[^>]*site-header[^>]*>').end() if page in ['index','myth-busters'] else b+len(facts)+1
 s=s[:pos]+'\n'+picker+s[pos:]
 assert cut_comments(s).count('id="siteLanguage"')==1
 return s
def runtime(number):
 return '<script id="digidr-i18n-config" type="application/json">{"micrositeId":'+str(number)+',"manifestUrl":"./drafts/language_manifest.json","catalogBaseUrl":"./"}</script>\n<script defer src="./script/language.js"></script>\n'
def widgetdata(js):
 def value(pattern):
  m=re.search(pattern,js)
  return json.JSONDecoder().raw_decode(js[m.end():])[0] if m else {}
 data=value(r'const (?:CATALOGUE|MYTHS)\s*=\s*')
 scenes=value(r'const SCENE_COPY\s*=\s*')
 assert len(data)==11
 strings={}
 def push(t):
  if isinstance(t,str) and t.strip() and not t.startswith(('http:','https:')):strings[norm(t)]='myths'
 def collect(v):
  if type(v)==dict:
   for k,el in v.items():
    if k in ('id','visualBrief','checkedOn','editorialOrder','href','url','link','icon','color','type','image','animation','scene','sceneId'):continue
    collect(el)
    if k=='verdict':push(el.upper())
    if k=='label':push('Read the source: '+el)
  elif type(v)==list:
   for sub in v:collect(sub)
  elif type(v)==str:push(v)
 collect(data);collect(scenes)
 for text in re.findall(r'>([^<>$\x27\x60{}\n]{2,250})<|(?:aria-label|placeholder|title)="([^"{}$<>]+)"',js):
  val=html.unescape(''.join(text)).strip()
  if re.search('[a-zA-Z]',val) and not re.search(r'\\[nr]|=>|[;=]',val):push(val)
 for text in re.findall(r'(?:announce|notify|textContent\s*=|\.setAttribute\(.aria-label.,)\s*\(?\s*["\x27]([^"\x27\n]{2,180})["\x27]',js):push(text)
 return data,strings

def css_for(root):
 sheet=read(root/'styles/style.css')
 top=sheet.split('}',1)[0]
 if '--brand-dark:' in top:ink='--brand-dark'
 elif '--sky-dark:' in top:ink='--sky-dark'
 elif '--deep:' in sheet:ink='--deep'
 else:ink='--button-hover'
 css=read(K/'styles/language-picker.css').replace('--read-bg:var(--brand-dark);','--read-bg:var('+ink+');').replace('--read-surface:var(--surface,white);','--read-surface:var(--surface,var(--white,white));')
 css=css.replace('.hero-section :is(.languages,.hero-reg-id,.hero-credentials) span {color:inherit}\n','')
 a=css.index('@media(max-width:1200px){.navbar > .read-dropdown')
 b=css.index('.read-dropdown .read-in-bar',a)
 return css[:a]+read(D/'header.css')+'\n'+css[b:]
def assets(root,dest,haswidget,static):
 js=read(K/'script/language-picker.js')
 js=js.replace("const anchor = header?.querySelector('.nav-actions')", "const anchor = header?.querySelector('.nav-actions .cta-btn, .navbar-actions .cta-btn, .navbar > .cta-btn') || header?.querySelector('.nav-actions, .navbar-actions')")
 if static:js=js.replace("const scope = document.body.dataset.micrositeid || document.body.dataset.slug;","const scope = JSON.parse(document.getElementById('digidr-i18n-config').textContent).micrositeId;")
 if not static:js=re.sub(r'  const googleLocales = .*?;\n','',js).replace(' && googleLocales.includes(value)','')
 js=js.replace('  const mobile =',read(D/'booking.txt')+'\n  const mobile =')
 js=js.replace('  const observer = new MutationObserver(sync);',read(D/'header.js')+'\n  const observer = new MutationObserver(sync);')
 js+=read(D/'dynamic.js')
 write(dest/'script/language-picker.js',js)
 write(dest/'styles/language-picker.css',css_for(root))
 write(dest/'assets/google-translate-attribution.svg',read(K/'assets/google-translate-attribution.svg'))
 if haswidget:
  widget=read(K/'script/myths-language.js').replace('  function apply(node,attr) {',read(D/'widget.js')+'\n  function apply(node,attr) {').replace("window.micrositeLanguage?.message?.('myths',key) ?? key",'translated(key)').replace('.saved-item,','.saved-item h3,.saved-item [data-claim],.saved-question,[data-private],')
  write(dest/'script/myths-language.js',widget)
 if (root/'script/header-fit.js').exists():
  path='script/header-fit.js'
  fit=read(root/path)
  if 'const required = intrinsicWidth' in fit:
   fit=fit.replace('    const required = intrinsicWidth',"""    const language = bar.querySelector('.read-dropdown:not([hidden])');
    const languageWidth = language?.getBoundingClientRect().width || 0;
    const required = (languageWidth ? languageWidth + 12 : 0) + intrinsicWidth""")
   fit=fit.replace('resize.observe(bar);',"""resize.observe(bar);
  const picker = document.getElementById('siteLanguage')?.closest('.language-picker');
  if (picker) new ResizeObserver(schedule).observe(picker);""")
   write(dest/path,fit)

from words import names,staticNames,roles,lexicon
def build(n,info,static):
 root=P(info['static' if static else 'path'])
 stage=D/'sites'/n/('static' if static else 'managed')
 dest=stage/'patch';qa=stage/'qa'
 doctor,role=re.findall(r'class="brand-(?:name|role)"[^>]*>\s*([^<]+)',cut_comments(read(root/'index.html')))[:2]
 doctor,role=norm(html.unescape(doctor)),norm(html.unescape(role))
 assert static or '{{full_name}}' in doctor
 c.doctor=doctor;c.role=role;c.demo=static;c.ui={};c.keys={}
 number=970000+list(docs).index(n)+(100 if static else 0)
 ui=c.ui
 fixed={}
 for t in read(D/'extra.txt').splitlines():
  if t.startswith('['):g=t[1:-1]
  elif t and g!='myths':fixed[t]=g
 data=[];js=''
 if info['widget']:
  src=(root/'script'/info['widget'])
  js=read(src)
  data,additional=widgetdata(js)
  fixed.update(additional)
  for t in read(D/'extra.txt').split('[myths]')[-1].splitlines():
   if t and ('general medicine' not in t.lower()) and (t in js or t in ['of','Myth','Preview rank','Vote rank','Read the source:']):fixed[t]='myths'
  for text in ['Answer to myth','Myth','of','A myth, uncovered','Upvoted','Upvote','Preview rank','Vote rank','Next myth','Back to first','MYTH BUSTED','Read the source:','Next discovery','Hide facts','4 health myths.','4 myths','Show all 4','All 4 health myths']:
   if text in js or text in ('of','Myth','Answer to myth'):fixed[text]='myths'
 pages={}
 for f in ['index','myth-busters','privacy-policy','terms-of-service']:
  if not (root/(f+'.html')).is_file():continue
  raw=read(root/(f+'.html'))
  rendered=c.Parser(raw,f).render()
  assert re.sub(r' data-(?:l10n|i18n-myths)[\w-]*(?:="[^"]*")?','',re.sub(r'<span class="locale-fragment" data-l10n[^>]*>([^<]*)</span>',lambda m:m[1],rendered))==raw, f
  pages[f]=slot(rendered,f,static,doctor,role,number,bool(data) and f=='myth-busters')
 for text,group in fixed.items():c.add(text,group)
 for f,s in pages.items():
  if not static and f in ('index','myth-busters'):
   export=[]
   for t,g in fixed.items():
    if (g=='myths')!=(f=='myth-busters') or t not in c.keys or ('data-l10n="'+c.keys[t]+'"') in s:continue
    export.append('<span data-l10n="'+c.keys[t]+'">'+html.escape(t,quote=False)+'</span>')
   if export:s=s.replace('</body>','<div hidden inert data-language-sources>\n'+'\n'.join(export)+'\n</div>\n</body>',1)
  write(dest/(f+'.html'),s)
 assets(root,dest,bool(data),static)
 public=pub[n]
 if static:
  actual=doctor;special=role
  hn=staticNames[[k for k,v in docs.items() if v['static']].index(n)]
 else:
  actual=public.get('name') or 'Dr. Sameeran Sinha'
  special=public.get('role') or 'Ayurvedic Physician'
  hn=names[list(docs).index(n)]
  if doctor.startswith('Dr. '):actual='Dr. '+re.sub(r'^Dr\.?\s*','',actual)
 hiName='डॉ. '+hn
 hiRole=roles.get(special,roles.get(special.title()))
 assert hiRole,(special,n)
 enFacts={'display_facts':{'doctor_name':actual,'speciality':special}}
 hiFacts={'display_facts':{'doctor_name':hiName,'speciality':hiRole}}
 site=get(K/'site.json');site['micrositeId']=number
 if not ui.get('myths'):c.add('Myths and facts','myths')
 if static:
  save(dest/'locales/en.json',ui);save(dest/'content/doctor.en.json',enFacts)
  save(dest/'site.json',dict(site,languages={'en':site['languages']['en']}))
  for rel in ['script/language.js','build.cjs']:write(dest/rel,read(K/rel))
  subprocess.run(['node',dest/'build.cjs'],check=True,stdout=subprocess.DEVNULL)
 save(qa/'site.json',site);save(qa/'content/doctor.en.json',enFacts)
 save(qa/'drafts/content/doctor.hi.json',hiFacts)
 save(qa/'locales/en.json',ui)
 pairs=lexicon()
 target={}
 for g,values in ui.items():
  target[g]={k:pairs.get(v,v) for k,v in values.items()}
 save(qa/'drafts/locales/hi.json',target)
 write(qa/'build.cjs',read(K/'build.cjs'))
 subprocess.run(['node',qa/'build.cjs'],check=True,stdout=subprocess.DEVNULL)
 for card in data:
  for key in ['question','mythClaim','myth','factTitle','factExplanation','takeaway','safetyNote','careNote']:
   if card.get(key):assert norm(card[key]) in c.keys,(n,key,card[key])
 save(stage/'cards.json',data)
 meta=dict(name=actual,role=special,hiName=hiName,hiRole=hiRole,photo=public.get('photo',''),id=number,n=n,root=root.as_posix(),static=static,slug=info['slug'],pages=list(pages),count=len(data),ui=len(c.keys),runtime=runtime(number))
 save(stage/'meta.json',meta)
 files={}
 for file in dest.rglob('*'):
  if not file.is_file():continue
  rel=file.relative_to(dest)
  existing=root/rel
  orig=stage/'baseline'/rel
  if existing.exists():
   if not orig.exists():
    assert rel.suffix=='.html' or rel.name=='header-fit.js',rel
    orig.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(existing,orig)
   assert existing.read_bytes()==orig.read_bytes()
   files[rel.as_posix()]=hashlib.sha256(existing.read_bytes()).hexdigest()
  else:files[rel.as_posix()]=None
 save(stage/'files.json',files)
 return meta
if __name__=='__main__':
 n=sys.argv[1]
 for mode in [False,True] if docs[n]['static'] else [False]:
  result=build(n,docs[n],mode);print(n,result['ui'],result['count'])

