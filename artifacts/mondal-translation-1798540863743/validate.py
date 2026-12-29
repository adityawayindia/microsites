from pathlib import Path as P
import json, re,sys,shutil,hashlib
D=P(__file__).parent
targets=[P('microsite-arunoday-mondal'),P('microsite-arunoday-mondal-param'),P('LIVE MICROSITES/arunoday-mondal'),D/'before']
names=['preview','assigned','local','release']
pages=['index','myth-busters','privacy-policy','terms-of-service']
def read(p):return p.read_bytes().decode('utf-8')
def canon(s):
 s=re.sub(r'  <!-- Translation sources for script-generated controls and public widget text. -->\n  <div hidden inert data-language-sources>.*?</div>\n','',s,flags=re.S)
 s=s.replace("header-fit.js?v=language-width-1","header-fit.js")
 s=re.sub(r'<link rel="stylesheet" href="[^"]*styles/language-picker.css">.*?(?=</head>)','',s,flags=re.S)
 s=re.sub(r'\n<div id="siteLanguageFacts".*?</div>\n','',s)
 s=re.sub(r'\n?<div class="language-picker" hidden>.*?</div>\n','',s,flags=re.S)
 s=re.sub(r'<span class="locale-fragment" data-l10n-source>([^<>]*)</span>',r'\1',s)
 s=re.sub(r' data-(?:l10n(?:-[a-z-]+)?|google-locales|i18n-myths)(?:="[^"]*")?','',s)
 return re.sub(r'>\s+<','><',s)
for i,root in enumerate(targets):
 out=D/names[i]
 for page in pages:
  f=page+'.html'
  old=read(root/f);new=read(out/f)
  if (D/'original'/names[i]/f).exists():old=read(D/'original'/names[i]/f)
  a=canon(old);b=canon(new)
  if a!=b:
   j=next(i for i in range(min(len(a),len(b))) if a[i]!=b[i])
   raise Exception((names[i],f,a[j-50:j+70],b[j-50:j+70]))
  assert new.count('id="siteLanguage"')==1 and new.count('id="siteLanguageFacts"')==1
  assert new.count('id="digidr-i18n-config"')==int(i==0)
  if i:
   for s in ['900289','Aarav Mehta','dhara-sharma','data-google-locales','drafts/language_manifest.json']:assert s not in new,s
  catalog=json.loads(read(out/'locales/en.json'))
  for group,key in re.findall(r'data-l10n(?:-[a-z-]+)?="(\w+)\.(\w+)"',new):
   assert key in catalog[group]
 print(names[i],'4 pages preserved')
 if i<3:
  for f in out.rglob('*'):
   if f.is_file():
    dest=root/f.relative_to(out)
    if dest.is_file() and f.suffix!='.html' and f.name!='header-fit.js' and f.read_bytes()!=dest.read_bytes():raise Exception(str(dest))
if '--apply' in sys.argv:
 for i,root in enumerate(targets[:3]):
  out=D/names[i]
  for f in out.rglob('*'):
   if f.is_file():
    dest=root/f.relative_to(out)
    dest.parent.mkdir(parents=True,exist_ok=True)
    if dest.exists() and (f.suffix=='.html' or f.name=='header-fit.js'):
     saved=D/'original'/names[i]/f.name
     if not saved.exists():saved.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(dest,saved)
    shutil.copyfile(f,dest)
print('Verified release versions')
meta={x['path']:x['generation'] for x in json.loads(read(D/'metadata.json'))}
for f in ['assets/google-translate-attribution.svg','styles/language-picker.css','script/myths-language.js','script/language-picker.js','script/header-fit.js']+[p+'.html' for p in pages]:
 print(f,meta.get(f,0),hashlib.sha256((D/'release'/f).read_bytes()).hexdigest())
