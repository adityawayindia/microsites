from common import *
from collections import Counter,defaultdict
d=get(D/'docs.json')
files=get(D/'local-file-hashes.json')
diff=[];stats=Counter(); missed=defaultdict(list);catalogs={}
for name,doc in d.items():
 for mode in (['managed','static'] if doc['static'] else ['managed']):
  a=D/'sites'/name/mode
  root=P(get(a/'meta.json')['root'])
  for f,h in files[root.as_posix()].items():
   dest=root/f
   if not dest.exists() or hashlib.sha256(dest.read_bytes()).hexdigest()!=h:diff.append(dest.as_posix())
   stats['hashes']+=1
  if mode=='static':
   mf=get(root/'drafts/language_manifest.json')
   assert list(mf['languages'])==['en']
   for key,f in [('uiHash','locales/en.json'),('doctorHash','content/doctor.en.json')]:
    assert hashlib.sha256((root/f).read_bytes()).hexdigest()==mf['languages']['en'][key]
   stats['english_manifests']+=1
  existing=set(f.stem for f in root.glob('*.html'))
  assert set(get(a/'meta.json')['pages'])==existing
  values=set()
  for page in existing:
   s=read(root/(page+'.html'))
   assert s.count('id="siteLanguageFacts"')==s.count('id="siteLanguage"')==1
   values.update(norm(html.unescape(x)) for x in re.findall(r'<[^>]+data-l10n="[\w.]+".*?>([^<]+)<',s))
   stats['pages']+=1
  if not doc['widget']:continue
  js=read(root/'script'/doc['widget'])
  mat=re.search(r'const (?:CATALOGUE|MYTHS)\s*=\s*',js)
  cards=json.JSONDecoder().raw_decode(js[mat.end():])[0];assert cards==get(a/'cards.json')
  if mode=='static':values=set(v for g in get(root/'locales/en.json').values() for v in g.values())
  for card in cards:
   stats[mode+' cards']+=1
   entries=[(k,v) for k,v in card.items() if isinstance(v,str) and k not in ('id','visualBrief','checkedOn','reviewStatus','nuance','scene','sceneId','animation','image','icon','type','color','url','link')]
   entries.extend(('source',z['label']) for z in card['sources'] if z.get('label'))
   for k,v in entries:
    if not norm(v):continue
    if norm(v) not in values:missed[k].append((name,card['id'],v))
    else: stats['fields']+=1
print(stats,'different files',diff[:8],len(diff))
for k,v in missed.items(): print(k,len(v),str(v[0])[:130])
save(D/'recheck'/'coverage.log',{'stats':stats,'missing':missed,'changed':diff})
