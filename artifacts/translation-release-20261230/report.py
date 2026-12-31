from inventory import *
from html import escape as esc
import collections
labels={'index.html':'Home','myth-busters.html':'Myth Busters','privacy-policy.html':'Privacy','terms-of-service.html':'Terms'}
screens={'desktop':'Desktop · 1440','tablet':'Tablet · 768','phone':'Phone · 390','myths':'Myths · 390','privacy':'Privacy · 390','terms':'Terms · 390'}
summ=collections.Counter()
rows=[];cards=[];notes=[]
for n,d in docs.items():
 folder=R/n
 def read(key):return load(folder/(key+'.json'))
 p,checked,final,v,pg,l=map(read,['plan','checked','verified','visual','pages','legal'])
 assert set(p['files'])==set(checked['hashes'])==set(final)
 assert set(pg)==set(final)&set(labels) and all(x['active'] and x['status']==200 and not x['config'] for x in pg.values()),n
 assert v['url']==d['url']+'/' and v['hooks'] and v['status']==200 and not v['config'] and not v['errors'],n
 assert all(c==200 for a,c in v['assets']+l['assets']),n
 assert all(not (x['picker'] or x['bar'] or x['native']) for x in v['views']),n
 assert all(x['status']==200 and x['active'] and not x['exposed'] and not x['config'] and x['fields'] for x in l['views']),n
 has='myth-busters.html' in pg
 assert [x['screen'] for x in v['views']]==['desktop','tablet','phone']+(['myths'] if has else []),n
 assert [x['page'] for x in l['views']]==['privacy','terms']
 if has:assert v['mythStatus']==200 and v['views'][-1]['widget']==bool(d['widget']),n
 if has and not d['widget']:assert 'coming soon' in (folder/'out/myth-busters.html').read_text('utf-8').lower()
 myth='Interactive deck' if d['widget'] else 'Coming soon' if has else 'No page'
 name=v['views'][0]['name'];href=d['url']+'/'
 msg=[]
 if any(load(R/'dates.json').get(n,[])):msg.append('Privacy and terms show 01 January 0001 as the effective date. Both templates use the existing DigiDr date field.')
 if n in ['alapan-mukherjee','bakul-sarkar','praveen-kumar','riya-mondal','saheli-biswas','sameeran-sinha','sohel-mondal','sukriti-mukherjee','suman-kalyan-sen','tanmoy-barai']:msg.append('The homepage displays DigiDr’s site verification banner.')
 if v['issues'] or l['issues']:
  assert n=='dr-ashok-s-gowda'
  assert all(x['overflow']==4 for x in read('compare')+read('comparelegal'))
  msg.append('At 390 px, all four pages extend 4 px past the viewport. The same overflow occurred without the translation changes.')
 if l['errors']:
  comp=read('comparelegal')
  assert len(comp)==4 and all(comp[i]['errors']==comp[i+1]['errors'] for i in (0,2)) and any(x['errors'] for x in comp),n
  msg.append('The legal pages raised a JavaScript error with and without the translation changes. See the comparison for the script location.')
 if msg:notes.append(f'<li><a href="#{n}">{esc(name)}</a> · {esc(" ".join(msg))}</li>')
 if n=='sameeran-sinha':msg.append('The local folder is sameeran-sinha. The public site and its matching cloud templates use samiran-sinha.')
 imgs=''
 for key,title in screens.items():
  if key=='myths' and not has:continue
  path=n+'/'+key+'.jpg'
  assert (R/path).stat().st_size>3500,path
  imgs+=f'<a href="{path}"><span>{title}</span><img loading="lazy" src="{path}" alt="{esc(name)} · {title}"></a>'
  summ['photos']+=1
 links=' · '.join('<a href="'+href+('' if k=='index.html' else k[:-5])+'">'+labels[k]+'</a>' for k in pg)
 compare=''.join(f' · <a href="{n}/{k}.json">{lab}</a>' for k,lab in [('compare','Home comparison'),('comparelegal','Legal comparison')] if (folder/(k+'.json')).exists())
 note='<p class="note">'+esc(' '.join(msg))+'</p>' if msg else ''
 cards.append(f'<article id="{n}"><h2>{esc(name)}</h2><div>{links}</div><p>{len(final)} files verified · {len(pg)} pages · Myth Busters — {myth}</p>{note}<section>{imgs}</section><small>Evidence · <a href="{n}/pages.json">URLs</a> · <a href="{n}/visual.json">Browser</a> · <a href="{n}/legal.json">Legal</a>{compare}</small></article>')
 rows.append([name,href,v['at'],len(final),len(pg),myth,'Hidden','No configuration served',' '.join(msg)])
 summ.update({'sites':1,'files':len(final),'pages':len(pg),myth:1})
print(summ)

with open(R/'results.csv','w',encoding='utf-8-sig',newline='') as f:
 writer=csv.writer(f);writer.writerow(['Practice','Live URL','Checked (UTC)','Verified files','HTTP 200 pages with translation code','Myth Busters','Picker','Language configuration','Notes']);writer.writerows(rows)
page="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>DigiDr · Translation rollout</title>
<style>
body{margin:0;background:#f0f6f6;color:#173441;font:16px/1.5 system-ui}main{max-width:1240px;margin:auto;padding:18px}header,article{background:white;border:1px solid #d2e1df;border-radius:15px;margin:15px 0;padding:clamp(16px,2vw,30px)}header{border-top:6px solid #087c6c}h1,h2{margin:0 0 .3em;line-height:1.2}h1{font-size:clamp(26px,4vw,46px)}a{color:#00665a;text-underline-offset:3px}section{display:grid;grid-template-columns:3fr 1.6fr repeat(4,1fr);gap:10px;margin:18px 0}img{display:block;width:100%;height:auto;margin-top:7px;border:1px solid #d7e4e3}section a{min-width:0;font-size:13px;font-weight:600}small{font-size:14px}.note{border-left:3px solid #cf8c27;padding:8px 14px;background:#fff6e6}input{width:100%;padding:13px;font:inherit;box-sizing:border-box;border:1px solid #6b928e;border-radius:8px}article:target{border:2px solid #087c6c}@media(max-width:940px){section{grid-template-columns:repeat(2,1fr)}} @media(max-width:520px){section{grid-template-columns:1fr}} </style>
<main><header><strong>DigiDr · 30 December 2026</strong><h1>Translation rollout</h1>
<p><b>62 practices · 503 files verified · 244 live pages · 368 screenshots</b></p>
<p>Each practice was published separately. All pages returned HTTP 200 and contained the translation integration. DigiDr supplied no language configuration, so the controls stayed hidden. These checks cover the default language. Switching languages requires an enabled backend configuration.</p>
<p>Chromium screenshots show the top of each homepage at three widths and each secondary page at phone width. Select a screenshot to view it at full size. The 58 Myth Busters pages include 55 interactive decks and three “Coming soon” pages. Four sites have no Myth Busters page.</p>
<p><a href="results.csv">Open the practice list as CSV</a></p>
<details><summary>Other findings and affected practices</summary><p>These items were left unchanged. DigiDr site verification banners refer to a practice’s account status.</p><ul>""" + ''.join(notes) + """</ul></details></header>
<label for="q"><strong>Find a practice</strong></label><input id="q" type="search" placeholder="Search by doctor, URL or finding">
<div id="cards">"""+''.join(cards)+"""</div></main>
<script>const input=document.getElementById('q');function filter(){const term=input.value.toLowerCase().trim();document.querySelectorAll('article').forEach(el=>el.hidden=!(el.textContent+' '+el.id+' '+el.querySelector('a').href).toLowerCase().includes(term))}input.oninput=filter;window.onhashchange=()=>{input.value='';filter();document.getElementById(location.hash.slice(1))?.scrollIntoView()}</script></html>"""
assert summ==dict(sites=62,files=503,pages=244,photos=368,**{'Interactive deck':55,'Coming soon':3,'No page':4})
assert page.count('<article ')==62 and page.count('<img ')==368
for path in re.findall('(?:href|src)="([^"#]+)"',page):
 if not path.startswith('https:'):assert (R/path).is_file(),path
(R/'review.html').write_text(page,encoding='utf-8')
print('Local report validated.')

