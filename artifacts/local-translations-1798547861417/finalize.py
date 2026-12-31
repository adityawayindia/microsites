from common import *
import csv
D2=D/'recheck'
prior=get(D/'local-file-hashes.json')
allowed=set()
for key,info in get(D/'docs.json').items():
 if info['static']:
  for folder in [info['path'],info['static']]:
   allowed.add((folder,'styles/language-picker.css'))
diff=set(); stats=get(D2/'coverage.log')['stats']
for folder,files in prior.items():
 for file,h in files.items():
  target=P(folder)/file
  if hashlib.sha256(target.read_bytes()).hexdigest()!=h:
   diff.add((folder,file))
   assert (folder,file) in allowed
   rule="  /* Keep the mobile picker below the verification strip when both share the sticky header. */\n  .rays-topbar > .rays-top-strip:not([hidden]) ~ .site-header.read-active.read-away {top:auto}\n"
   content=read(target)
   assert content.count(rule)==1
   assert hashlib.sha256(content.replace(rule,'').encode()).hexdigest()==h
assert diff==allowed,allowed-diff
print('Only the narrow mobile rule changed in',len(diff),'translation stylesheets')
save(D2/'hashes-before.json',prior)
profiles=list(csv.DictReader(open(D2/'results.csv',encoding='utf-8-sig')))
assert len(profiles)==76 and all(x['Result']=='passed' for x in profiles)
assert sum(int(x['Pages tested']) for x in profiles)==300
preview=[]
for profile in profiles:
 if not profile['Verification strip']:continue
 subject=profile['Practice']
 full=subject+'-'+profile['Variant']
 trace=get(D2/'rays'/(full+'.json'))
 assert trace['offsets']['y']>0 and abs(trace['offsets']['strip']-trace['offsets']['langBar'])<1
 if profile['Variant']=='static':
  picture='rays/'+full+'-m.jpg'
  assert (D2/picture).is_file()
  preview.append('<figure><img alt="Mobile language switcher after scrolling" src="'+picture+'"><figcaption>'+html.escape(subject)+'</figcaption></figure>')
assert len(preview)==14
doc="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Local translation recheck</title>
<style>body{font:16px/1.55 system-ui;color:#173746;margin:auto;max-width:1160px;padding:24px;background:#f3f7f8}h1,h2{line-height:1.2}h2{font-size:22px}header{background:#153844;color:white;padding:22px 28px;border-radius:16px}small{font-weight:bold;letter-spacing:1.5px;color:#b3ece1}main{margin:24px 0}p{max-width:95ch}nav{display:flex;flex-wrap:wrap;gap:16px;margin:18px 0}a{font-weight:600;color:#165e64}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px}figure{margin:0;background:white;border-radius:10px;overflow:hidden;box-shadow:0 2px 7px #16384510}img{display:block;width:100%;height:auto}figcaption{padding:8px 14px;font-size:14px}</style>
<header><small>LOCAL ONLY · UNPUBLISHED</small><h1>Translation recheck</h1>
<p>62 practice templates and 14 sample previews passed across 300 pages. The tests used temporary English and Hindi data. The clinical translations and the live language catalogs have not been verified.</p></header>
<nav><a href="results.csv">Results by site</a><a href="../review.html">Original preview gallery</a></nav>
<main><h2>Checks across all 76 previews</h2>
<p>The desktop picker kept a 12px gap from booking. The menu matched the button width for English. The checks covered keyboard dismissal, the glow during interaction, the mobile bar through 640px, the dropdown from 641px, switching back to English and hiding controls during English-only or disabled states.</p>
<p>The comparison covered 605 Myth Busters cards on 55 practices and 121 cards on their sample previews. Four practices have no Myth Busters page and three have a placeholder.</p>
<h2>Mobile verification banner</h2>
<p>On 12 sample sites the bar moved 46px during a tap after resizing and scrolling. A mobile style now keeps the bar below the verification banner while it is visible. All 14 Rays Medical templates and their sample previews were tested with that banner displayed. The images below are 360px-wide crops from the samples after scrolling. They show sample identities.</p>
<section>"""+''.join(preview)+"""</section></main></html>"""
write(D2/'index.html',doc)
