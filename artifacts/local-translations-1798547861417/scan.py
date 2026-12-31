from pathlib import Path as P
import re,collections,csv,hashlib,json
D=P(__file__).parent
R=P('LIVE MICROSITES')
docs={};stat=collections.defaultdict(lambda:collections.defaultdict(list))
sites=[p.parent for p in sorted(R.rglob('index.html')) if p.parent.name not in ('dhara-sharma','arunoday-mondal','aditya-vikram-ruia','Raj-kumar') and not p.parent.name.endswith('-param')]
old={P(i['Local folder']).name:i for i in csv.DictReader(open('artifacts/live-rollout-2026-12-09/verification.csv',encoding='utf-8-sig'))}
for root in sites:
 p=root.with_name(root.name+'-param') if root.parent.name=='rays-medical' else root
 s=(p/'index.html').read_text('utf8')
 n=p.name.removesuffix('-param')
 def read(f):return (p/f).read_text('utf8',errors='replace') if (p/f).exists() else ''
 myth=read('myth-busters.html')
 css=read('styles/style.css')
 legal=read('privacy-policy.html')
 header=read('script/header-fit.js')
 js=re.findall(r'<script[^>]+src="[^"]*/([^/"]*myth[^/?"]*\.js)',myth)
 widget=next((read('script/'+f) for f in js if 'attachShadow' in read('script/'+f)),'')
 def field(t,s=s):
  matches=re.search(t,s,re.I)
  return matches[1] if matches else '-'
 def group(key,value):stat[key][str(value)].append(n)
 group('param','{{path}}' in s)
 group('navbar',tuple(x for x in ['site-header','navbar','nav-actions','navbar-actions','openBookingBtn','headerBookBtn','siteLanguageFacts','data-l10n','data-micrositeid'] if x in s))
 group('legal',tuple(x for x in ['site-header','legal-article','blog-detail-back-link','navbar','nav-actions','data-micrositeid','{{path}}','{{full_name}}'] if x in legal))
 group('identity',field(r'class="brand-name"[^>]*>([^<]*)'))
 group('theme',tuple(x for x in ['--brand-dark:','--sky-dark:','--surface:','--type-scale:','nav-fit-wide'] if x in css))
 group('fit',field(r'const required = (.*)',header) if header else 'none')
 group('myths',('catalog' if 'const CATALOGUE' in widget else ('shadow' if widget else 'plain')) if myth else 'none')
 group('mythfile',str(js) if not widget else 'ok')
 group('myth-host',field(r'<(digidr-[\w-]+)',myth))
 group('pages',len(list(p.glob('*.html'))))
 docs[n]=dict(path=p.as_posix(),static=root.as_posix() if p!=root else None,title=old.get(n,{}).get('Doctor page title',''),slug=old[n]['Live URL'].rstrip('/').split('/')[-1] if n in old else n,widget=next((f for f in js if 'attachShadow' in read('script/'+f)),''),body=field('<body([^>]+)>')[:120])
print(len(docs),len(old))
for key,vals in stat.items():
 print(key,*((len(v),k[:125],','.join(v) if len(v)<5 else '') for k,v in vals.items()),sep='\n')
print('missing',*[n for n,r in docs.items() if not r['title']])
(D/'docs.json').write_text(json.dumps(docs,ensure_ascii=False,indent=1),'utf8')

