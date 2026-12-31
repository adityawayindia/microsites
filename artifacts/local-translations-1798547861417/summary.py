from common import *
import csv
docs=get(D/'docs.json')
r=D/'recheck'
data=[]
for n,d in docs.items():
 for v in (['managed','static'] if d['static'] else ['managed']):
  id=n+'-'+v
  f=r/(id+'.json')
  if not f.exists():continue
  s=get(f)
  if d['static'] and (r/'rays'/f.name).exists():s=get(r/'rays'/f.name)
  issues=s['issues'][:]
  if n=='samiran-das':
   for page,name,role,_ in s['pages']:
    if page+' role' in issues and role=='कृत्रिम दंत विशेषज्ञ एवं दंत चिकित्सक' and 'Prosthodontist & Dentist' in read(P(d['path'])/(page+'.html')):issues.remove(page+' role')
  glow='passed'
  if any('glow' in issue for issue in issues):
   glow='review'
   if f.with_suffix('.trace').exists():
    ev=get(f.with_suffix('.trace'))['resize']['events']
    if any(e[0]=='animationend' and e[-1]>=2.39 for e in ev) and not any(e[0]=='animationcancel' for e in ev):
     issues=[i for i in issues if 'glow' not in i];glow='full animation confirmed'
  if not s.get('finished'):issues+=['incomplete']
  if s.get('errors'):issues+=s['errors']
  meta=get(D/'sites'/n/v/'meta.json')
  if len(s['pages'])!=len(meta['pages'])-1:issues+=['missing pages']
  for width in ['desktop','641','640','360','320']:
   if s.get(width,{}).get('overflow'):issues.append(width+' overflow')
  for page,_,_,overflow in s.get('pages',[]):
   if overflow:issues.append(page+' overflow')
  if issues:print(id,issues)
  data.append({'Practice':n,'Variant':v,'Result':'review' if issues else 'passed','Pages tested':1+len(s['pages']),'Desktop gap (px)':s.get('desktop',{}).get('gap'),'Glow':glow,'Verification strip':'checked' if 'offsets' in s else '','English only and disabled':'hidden' if s.get('finished') and not issues else '','Notes':', '.join(issues)})
print(len(data),sum(bool(z['Result']=='passed') for z in data),sum(z['Pages tested'] for z in data))
if len(data)==76:
 with open(r/'results.csv','w',encoding='utf-8-sig',newline='') as file:
  w=csv.DictWriter(file,fieldnames=list(data[0]));w.writeheader();w.writerows(data)
