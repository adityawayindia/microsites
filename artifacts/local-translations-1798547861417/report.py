from common import *
import csv
from collections import Counter
docs=get(D/'docs.json')
records=[]
def encode(v):return html.escape(str(v),quote=True)
pub={o['id']:o for o in get(D/'public.json')}
def relative(f):return f.relative_to(D).as_posix()
total=Counter()
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest() if p.exists() else ''
for n,info in docs.items():
 folder=D/'sites'/n
 states=[]
 for mode in ['managed','static'] if info['static'] else ['managed']:
  f=folder/mode
  if not (f/'meta.json').exists():continue
  meta=get(f/'meta.json')
  report=get(f/'check.json') if (f/'check.json').exists() else {}
  audit=get(f/'audit.json') if (f/'audit.json').exists() else {}
  files=get(f/'files.json')
  safari=get(f/'webkit.json') if (f/'webkit.json').exists() else {}
  match=all(sha(P(meta['root'])/p)==sha(f/'patch'/p) for p in files)
  valid=(folder/'confirmed.json').exists() and not audit.get('notes') and match and safari.get('ok')
  count=sum(bool(i.get('answer') and i.get('question') and i.get('explanation')) for i in audit.get('cards',[]))
  if valid:total[mode]+=1
  if mode=='managed':
   total['cards']+=count
   total['deck']+=int(meta['count']>0)
   total['pages']+=len(meta['pages'])
  else:total['demo']+=len(meta['pages'])
  total['files']+=len(files)
  if not valid:total['pending']+=1
  images=[]
  for src,desc in [('desktop','Desktop'),('dropdown','Menu'),('hindi','Hindi test'),('tablet','Tablet'),('phone','Phone'),('myth-busters','Myth Busters'),('privacy-policy','Privacy'),('terms-of-service','Terms')]:
   img=f/(src+'.jpg')
   if img.exists():
    total['shots']+=1
    images.append('<a href="'+relative(img)+'" target="_blank"><img loading="lazy" src="'+relative(img)+'" alt="'+desc+'"><span>'+desc+'</span></a>')
  cards=str(count)+' / '+str(meta['count'])+' cards tested' if meta['count'] else ('Coming soon page' if 'myth-busters' in meta['pages'] else 'No existing Myth Busters page')
  note=' · '.join(x for x in [cards,'Local sample profile' if mode=='static' else 'Template rendered locally', 'Original page script error also reproduced without translation' if audit.get('baseline') else '','Public profile unavailable. Local fixture used.' if n=='sameeran-sinha' and mode=='managed' else ''] if x)
  records.append({'folder':meta['root'],'name':meta['name'],'specialty':meta['role'],'mode':mode,'WebKit':'passed' if safari.get('ok') else 'pending','disabled picker':'hidden' if not report.get('disabled',{}).get('picker') else 'review','desktop gap (px)':audit.get('english',{}).get('gap',''),'local check':'passed' if valid else 'pending','pages':len(meta['pages']),'cards':meta['count'],'cards checked':count,'notes':note,'screenshots':relative(f),'report':relative(f/'audit.json')})
  states.append('<section><p><b>'+('Sample preview' if mode=='static' else 'Doctor template')+' · '+encode(meta['name'])+'</b> &nbsp; '+encode(meta['role'])+' &nbsp; <a href="'+relative(f/'audit.json')+'">Card checks</a> · <a href="'+relative(f/'webkit.json')+'">WebKit</a></p><p>'+encode(note)+'</p><div class="imgs">'+''.join(images)+'</div></section>')
 if states:
  label=records[-len(states)]['name']
  infoText=records[-len(states)]['specialty']
  states.insert(0,'<article><h2>'+encode(label)+' <small>'+encode(n)+'</small></h2>')
  states.append('</article>')
  if 'rows' not in globals():rows=[]
  rows.append(''.join(states))
print(total)
with open(D/'practices.csv','w',encoding='utf-8-sig',newline='') as file:
 writer=csv.DictWriter(file,fieldnames=list(records[0]));writer.writeheader();writer.writerows(records)
page="""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DigiDr · Local translation review</title><style>
*{box-sizing:border-box}body{margin:auto;max-width:1380px;padding:24px;background:#f3f6f8;color:#152d38;font:16px/1.5 system-ui}header{background:#153844;color:#f2fffc;border-radius:16px;padding:24px 32px}h1,h2,p{margin:.3em 0}header p{max-width:100ch}h2{font-size:21px}small{color:#466474;font-size:14px;font-weight:500}article{background:white;border:1px solid #d4e2e6;border-radius:14px;padding:18px;margin:16px auto}section{padding:8px 0}.imgs{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(122px,1fr));margin-top:14px}a{color:#10556c}.imgs a{background:#eff4f6;border-radius:9px;overflow:hidden;text-decoration:none}span{display:block;padding:4px 8px;font-weight:600;font-size:14px}img{width:100%;height:96px;object-fit:cover;object-position:top;display:block}input{font:inherit;border:1px solid #99b1bc;border-radius:10px;background:white;color:inherit;padding:10px 14px;width:min(440px,100%)}nav{display:flex;gap:18px;align-items:center;flex-wrap:wrap;padding:16px 0}header small{color:#ace9de;text-transform:uppercase;letter-spacing:1.2px}
</style></head><body><header><small>DigiDr · Local only · Unpublished</small><h1>Translation review</h1>
<p>"""+str(total['managed'])+' verified practices · '+str(total['static'])+' standalone examples · '+str(total['shots'])+""" screenshots</p><p>Chromium covered the mobile bar, tablet and desktop dropdown, reload, and English restoration. WebKit covered dropdown selection in both directions. Select any screenshot to open the full image.</p>
<p>These screenshots show local templates with test profile data and a temporary English and Hindi catalog. Names, credentials, counts, booking status and wording in previews are for layout checks. The standalone examples preserve their sample identities.</p>
<p>Card counts cover questions and revealed answers exercised with test markers across the complete inventory. The English and Hindi check uses sample translations for the picker, name, specialty and selected interface text. Other text may remain in English. Clinical wording and production language catalogs still require review. DigiDr controls language availability. No site was published.</p></header>
<nav><input type="search" aria-label="Search practices" placeholder="Find a practice or specialty"><a href="practices.csv">Practice list</a><span id="count"></span></nav><main>"""+''.join(rows)+"""</main>
<script>const search=document.querySelector('input'),cards=[...document.querySelectorAll('article')];function show(){let count=0;for(const card of cards){card.hidden=!card.textContent.toLowerCase().includes(search.value.toLowerCase().trim());if(!card.hidden)count++} document.getElementById('count').textContent=count+' practices'}search.oninput=show;show()</script></body></html>"""
write(D/'review.html',page)

