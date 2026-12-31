from inventory import *
auth()
d=docs['sameeran-sinha']
print({k:str(v)[:105] for k,v in d.items() if k in ('slug','url','path','name','title','widget')})
print([x for x in listing('samiran-sinha') if x.endswith('.html')])
for f in ['', 'myth-busters','privacy-policy','terms-of-service']:
 try:
  r=request('https://digidr.app/samiran-sinha/'+f)
  src=r.content.decode('utf8','replace')
  print(r.url,r.status_code, re.findall('<title>(.*?)</title>',src,re.S)[:1],sorted(set(re.findall(r'https://storage\.googleapis\.com/digidr/microsites/([a-zA-Z0-9_-]+)/(?:script|styles)/',src))),re.findall('class="brand-(?:name|role)"[^>]*>([^<]*)',src)[:2])
 except Exception as e:print(str(e)[:120])

