from inventory import *
results={}
for n,d in docs.items():
 if 'rays-medical' not in str(d['path']).lower():continue
 row=[]
 for name in ['privacy-policy','terms-of-service']:
  html=request(d['url']+'/'+name)
  assert html.status_code==200,(n,name,html.status_code)
  if '{{date}}' not in (R/n/'before'/(name+'.html')).read_text('utf-8'):print(n,name,'date field',re.findall('Effective Date.{0,50}',(R/n/'before'/(name+'.html')).read_text('utf-8'))[:1])
  raw=html.content.decode('utf8','replace')
  row.append('01 January 0001' in re.sub('<[^>]+>','',raw))
 results[n]=row
print(results)
save(R/'dates.json',results)
