from inventory import *
counts={k:len(list(R.glob('*/'+k+'.json'))) for k in ['verified','visual','pages','checked']}
print(counts)
print('Pending', [n for n in docs if not (R/n/'verified.json').exists()][:6])
for n,d in docs.items():
 f=R/n/'visual.json'
 if not f.exists(): continue
 v=load(f)
 a=R/n/'pages.json'
 issues=[f for f,r in load(a).items() if not r['active'] or r['status']!=200 or r['config']] if a.exists() else ['pages']
 if issues or v['errors'] or v.get('freshQuery') or v['issues'] or not v.get('hooks') or v.get('config') or len(v['fonts'])<2:print(n,issues,v['issues'],v['errors'][:1],v.get('freshQuery'),v.get('config'),len(v['fonts']))
print('Cache',sum(1 for f in R.glob('*/visual.json') if load(f).get('initialCache')))

