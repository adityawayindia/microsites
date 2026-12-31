from stage import jobs,sha,fingerprint,T,P,get,save,datetime
import csv,html,sys
esc=html.escape
alljobs=jobs()
stats=[0,0];vectors=[];records=[];files=pages=decks=cards=0
def link(n,file,text):
 return f'<a href="sites/{n}/{file}">{text}</a>'
for idx,job in enumerate(alljobs):
 n=job['n']
 folder=T/'sites'/n
 if not (folder/'pass1.json').exists():break
 audits=[get(folder/f'pass{i}.json') if (folder/f'pass{i}.json').exists() else None for i in (1,2)]
 first=audits[0]
 items=list(first['files'].values())
 paths=[item['root'] for item in items]
 if 'validate' in sys.argv:
  assert all(fingerprint(P(data['root'])/f)==h for data in items for f,h in data['hashes'].items()),n
  assert all(r and not r['issues'] and all(not v['errors'] and v['overflow']<=1 for v in r['views']) for r in audits),n
  assert all(first['files'][k]['hashes']==audits[1]['files'][k]['hashes'] for k in first['files']),n
  for r in audits:
   assert len(r['views'])==5*sum(f.endswith('.html') for row in items for f in row['hashes']),n
   for dk in r['decks'].values():assert dk['tested']==dk['total'] and len(set(dk['ids']))==dk['total'] and not dk['issues']
   assert r['status']=='PASS'
 for i,r in enumerate(audits):
  if not r:continue
  stats[i]+=int(r['status']=='PASS')
  assert len(r['proof'])==3 or r['status']=='BLOCKED'
  assert all((folder/f).stat().st_size>5000 for f in r['proof']),n
 c=sum(x['tested'] for x in first['decks'].values())
 pages+=sum(f.endswith('.html') for row in items for f in row['hashes'])
 files+=sum(len(row['hashes']) for row in items)
 cards+=c;decks+=len(first['decks'])
 notes=[]
 if (folder/'before-fit/pass2.json').exists():
  notes.append('Translated wordmark fitted and rechecked')
  if n in ('general-physician-2-female','pediatrician-3-male'):
   px=12 if n=='general-physician-2-female' else 4
   notes.append(f'Existing English Myth Busters overflow of {px}px at 320px retained')
 if not job['static']:notes.append('No standalone source')
 if 'myth-busters.html' not in items[0]['hashes']:notes.append('No Myth Busters page')
 elif not c:
  v='s' if job['static'] else 'm'
  text=(folder/v/'before/myth-busters.html').read_text('utf-8-sig')
  notes.append('Myth Busters redirects home' if 'http-equiv="refresh"' in text else 'No interactive deck')
 if any(x.get('localPhone') for x in items):notes.append('Local phone library')
 notes.extend({t.splitlines()[0][:65] for r in audits if r for t in r['notes']})
 for r in audits:
  if r and r['issues']:notes+=r['issues'][:3]
  if r and any(x.get('overflow',0)>1 for x in r['views']):notes.append('Page width exceeds viewport')
 def proof(i):
  r=audits[i-1]
  if not r:return 'Pending'
  return link(n,f'pass{i}.json',r['status'])+'<br>'+' · '.join(link(n,f,f.split('-')[1].split('.')[0]) for f in r['proof'])
 status=[r['status'] if r else 'Pending' for r in audits]
 note=' · '.join(dict.fromkeys(notes))
 name=items[0]['identity'][0]
 records.append([idx+1,n,name,job['static'],job['path'],*status,c,note])
 vectors.append(f'<tr><td>{idx+1}</td><td>{esc(name)}<br><small>{esc(n)}</small></td><td>{proof(1)}</td><td>{proof(2)}</td><td>{c}</td><td>{esc(note)}</td></tr>')
totals=dict(scheduled=len(alljobs),first=stats[0],rechecked=stats[1],files=files,pages=pages,interactivePages=decks,cardChecks=cards)
print(totals)
with open(T/'results.csv','w',newline='',encoding='utf-8-sig') as fh:
 w=csv.writer(fh);w.writerow(['Number','Key','Preview name','Source','Template','First pass','Recheck','Card checks','Notes']);w.writerows(records)
page="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Local translation checks</title>
<style>body{margin:auto;max-width:1300px;font:16px/1.5 system-ui;background:#f5f8f7;color:#183245;padding:26px}a{color:#065f5e}td,th{padding:13px;border-bottom:1px solid #d5e1df;vertical-align:top;text-align:left}table{background:white;border-collapse:collapse;width:100%}th{position:sticky;top:0;background:#183245;color:white}small{color:#506271}input{font:inherit;padding:12px;width:100%;box-sizing:border-box;margin:12px 0}h1{margin-bottom:0}p{max-width:90ch}b{color:#075e52}</style>
<h1>Local translation checks</h1>"""+f'<p><b>{stats[0]} of {len(alljobs)} first passes · {stats[1]} second passes</b> · {pages} pages · {cards} card checks</p>'+"""
<p>Automated Chromium checks use local marker catalogs. The checks use test markers instead of reviewed translations. Header and layout measurements are automated, with screenshots retained for review and spot checks. The reports record the status of translation checks only. Each browser run compares rendered widths, doctor and specialty labels, language switching and English restoration. The local harness blocks non-GETs and third-party services except for public fonts and icons. Brackets identify localized strings. Real translated wording needs a reviewed catalog. The previews ship with English only. The language menu stays hidden without a second eligible language. DigiDr controls availability in managed templates. No publication or live transactions.</p>
<p>Each result links to the tested hashes, local timestamps, viewport measurements and card checks. Each screenshot shows the top of each page, with the source first and then the rendered template in page order. The JSON links include individual browser observations. The second pass uses 320 px, 360 px, 641 px, 768 px and 1440 px. Existing redirects were suppressed only for previewing the underlying page. Other checks are limited to translation. The first run uses a populated record and the second uses a sparse record.</p>
<a href="results.csv">Practice list</a> · <a href="excluded.json">Inventory exceptions</a>
<input placeholder="Find a template, specialty or observation" aria-label="Filter results" oninput="document.querySelectorAll('tbody tr').forEach(r=>r.hidden=!r.innerText.toLowerCase().includes(value.toLowerCase()))">
<table><thead><tr><th>#</th><th>Pair</th><th>First check</th><th>Second check</th><th>Cards</th><th>Notes</th></tr></thead><tbody>"""+''.join(vectors)+'</tbody></table></html>'
(T/'review.html').write_text(page,'utf-8')

