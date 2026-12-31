from sourceaudit import *
import csv
docs=get(D/'docs.json')
before=get(D/'local-file-hashes.json')
root=D/'reviewed'
results=[];counts=Counter();todo=[]
def strip(s):return re.sub(r'<div hidden inert data-language-sources>[\s\S]*?</div>\n','',s)
def check_page(x,p):
 assert not x['errors'],x['errors']
 pg=x['pages'][p]
 assert not pg['facts'] and pg['restored'] and all(pg['safety']), (x['n'],p,pg['facts'],pg['safety'])
 for m in pg['missing']:
  if not usable(m):continue
  if m['where']=='span.' and re.fullmatch(r', (?:MBBS, MD, )? *12345',m['t']):continue
  raise ValueError((x['n'],p,m))
 return pg
for n,info in docs.items():
 for v in (['managed','static'] if info['static'] else ['managed']):
  stage=D/'sites'/n/v
  meta=get(stage/'meta.json')
  f=root/n/v
  site=P(meta['root'])
  dent=info['widget']=='digidr-dentist-myths.js'
  result=get(D/'results'/(n+'-'+v+'.json'))
  full=get(D/'fullprofile'/(n+'-'+v+'.json')) if v=='managed' else None
  pages=meta['pages']
  cards=0;dialogs=0;total=0;fields=0
  for p in pages+(['rotating'] if meta['count'] else []):
   x=full if full and (p=='index' or (dent and p in ('myth-busters','rotating'))) else result
   page=check_page(x,p)
   if p=='index' and full:
    fields=sum('⟦' in text for selector,text in page['samples'])
   if p=='myth-busters' and meta['count']:
    assert all(all(item.values()) for item in page['results'])
    cards=len(page['results'])
   if p in ['myth-busters','rotating'] and meta['count']:
    assert len(page['dialogs'])==6 and page['safety']
    dialogs+=len(page['dialogs'])
   if p!='rotating':total+=page['hit']
  if full:assert fields==7,(n,full['pages']['index']['samples'])
  assert cards==meta['count']
  counts[v]+=1;counts[v+'_cards']+=cards;counts['pages']+=len(pages);counts['dialogs']+=dialogs
  results.append({'Site':n,'Variant':v,'Pages':len(pages),'Cards':cards,'Browse, add and about dialog checks':dialogs,'English restored':'passed','Profile facts':'passed','Private text unchanged':'passed' if cards else '','Optional sample fields marked':fields if full else '', 'Myth Busters':('interactive' if cards else ('existing placeholder' if 'myth-busters' in pages else 'no existing page'))})
  for rel in get(f/'changes.json'):
   assert rel in ['index.html','myth-busters.html','script/language-picker.js','script/myths-language.js']+(['locales/en.json','drafts/language_manifest.json'] if v=='static' else [])
   target=site/rel
   earlier=(f/'before'/rel).read_bytes();desired=(f/'after'/rel).read_bytes()
   assert earlier==target.read_bytes()==(stage/'patch'/rel).read_bytes(),target
   assert hashlib.sha256(earlier).hexdigest()==before[meta['root']][rel]
   if rel.endswith('.html'):
    assert strip(earlier.decode())==strip(desired.decode())
    assert 'audit-probe' not in desired.decode() and '⟦' not in desired.decode()
   if rel=='locales/en.json':
    mf=get(f/'after'/'drafts/language_manifest.json')
    assert list(mf['languages'])==['en'] and mf['languages']['en']['uiHash']==hashlib.sha256(desired).hexdigest()
   todo.append((target,stage/'patch'/rel,earlier,desired))
print(counts,len(todo))
if '--save' in sys.argv:
 for target,stage,earlier,desired in todo:
  assert earlier==target.read_bytes()==stage.read_bytes()
  target.write_bytes(desired);stage.write_bytes(desired)
  assert target.read_bytes()==desired
 with open(root/'checks.csv','w',encoding='utf-8-sig',newline='') as f:
  w=csv.DictWriter(f,fieldnames=results[0]);w.writeheader();w.writerows(results)
 save(root/'snapshot.json',before)
 print('completed')

