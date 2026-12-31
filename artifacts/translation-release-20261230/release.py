from inventory import *
import inventory as g,uuid
from prepare import approved
types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml'}
def put(n,bucket,f,blob,a):
 key=prefix(bucket)+f
 if a:assert a['name']==key and not a.get('contentEncoding')
 old=a['generation'] if a else '0'
 params=dict(uploadType='multipart',name=key,ifGenerationMatch=old,fields='name,generation,metageneration,cacheControl,contentType,md5Hash,size')
 if a:params['ifMetagenerationMatch']=a['metageneration']
 metadata={k:v for k,v in (a or {}).items() if k in ('contentType','metadata','contentDisposition','contentLanguage')}
 metadata.setdefault('contentType',types[P(f).suffix])
 metadata.update(name=key,cacheControl='no-store, must-revalidate, max-age=0',md5Hash=md5(blob))
 boundary=uuid.uuid4().hex
 head='--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+json.dumps(metadata)+'\r\n--'+boundary+'\r\nContent-Type: '+metadata['contentType']+'\r\n\r\n'
 data=head.encode()+blob+('\r\n--'+boundary+'--\r\n').encode()
 url='https://storage.googleapis.com/upload/storage/v1/b/digidr/o'
 if not hasattr(thread,'s'):thread.s=requests.Session()
 for retry in range(3):
  try:
   r=thread.s.post(url,params=params,data=data,headers={'Authorization':'Bearer '+g.token,'Content-Type':'multipart/related; boundary='+boundary},allow_redirects=False,timeout=(10,38))
   if r.status_code in [200,201]:
    result=r.json();assert result['name']==key and result['md5Hash']==md5(blob)
    return result
   if r.status_code==412:
    fresh=listing(bucket).get(f)
    if fresh and fresh.get('md5Hash')==md5(blob):return fresh
   if r.status_code not in [429,500,502,503,504] or retry==2:raise ValueError((f,r.status_code,r.json().get('error',{}).get('message','')[:170]))
  except requests.RequestException:
   if retry==2:raise
  time.sleep(1+retry)
def send(n):
 assert n in docs
 folder=R/n;p=load(folder/'plan.json');check=load(folder/'checked.json')
 d=docs[n];b=p['folder']
 assert re.fullmatch('[a-z0-9-]+',b) and b in {n,d['slug'],old.get(n)} and p['public']['keys']==[b] and b not in ['drraj','aditya-vikram-ruia','dhara-sharma','arunoday-mondal']
 assert d['url']=='https://digidr.app/'+p['slug'] and p['public']['url'].rstrip('/')==d['url']
 assert set(check['hashes'])==set(p['files'])==set(verified[d['path']])<=approved
 payload={}
 for f,h in check['hashes'].items():
  data=(folder/'out'/f).read_bytes();assert sha(data)==h
  assert sha((P(d['path'])/f).read_bytes())==verified[d['path']][f]
  prior=p['files'][f]
  if prior:assert md5((folder/'before'/f).read_bytes())==prior['md5Hash']
  if f.endswith('.html'):assert b'{{path}}/script/language-picker.js' in data and b'digidr-i18n-config' not in data and b'local-example' not in data
  else:assert h==verified[d['path']][f] or f=='script/header-fit.js'
  payload[f]=data
 auth()
 items=listing(b)
 for f,blob in payload.items():
  curr=items.get(f);orig=p['files'][f]
  if curr and curr.get('md5Hash')==md5(blob):continue
  assert (curr is None and orig is None) or (curr and orig and curr['generation']==orig['generation'] and curr['metageneration']==orig['metageneration']),(f,'changed remotely')
 results={}
 def deliver(f):
  curr=items.get(f)
  if curr and curr.get('md5Hash')==md5(payload[f]):return curr
  return put(n,b,f,payload[f],p['files'][f])
 for seq in [[f for f in payload if not f.endswith('.html')],[f for f in payload if f.endswith('.html') and f!='index.html'],['index.html']]:
  group={f:pool.submit(deliver,f) for f in seq}
  for f,task in group.items():
   results[f]=task.result()
   save(folder/'uploaded.json',results)
  if not any(f.endswith('.html') for f in seq):
   def verify(f):
    r=request('https://storage.googleapis.com/digidr/'+prefix(b)+f+'?v='+sha(payload[f])[:12])
    assert r.status_code==200 and r.content==payload[f],(f,'public asset',r.status_code)
   list(pool.map(verify,seq))
 actual=listing(b)
 assert all(actual[f]['md5Hash']==md5(blob) for f,blob in payload.items())
 save(folder/'verified.json',{f:actual[f]['generation'] for f in payload})
 print('Published',n,len(payload),flush=True)
def pages(n):
 p=load(R/n/'plan.json')
 def view(f):
  route=docs[n]['url']+'/'+('' if f=='index.html' else f[:-5])
  def check(url):
   r=request(url)
   s=r.text
   active=('id="siteLanguageFacts"' in s and '/'+p['folder']+'/script/language-picker.js' in s and 'styles/language-picker.css' in s)
   if f=='myth-busters.html' and docs[n]['widget']:active=active and 'data-i18n-myths' in s and 'myths-language.js' in s
   return dict(status=r.status_code,active=active,config='digidr-i18n-config' in s,cache=r.headers.get('Cache-Control'),length=len(r.content))
  value=check(route)
  if not value['active']:value['fresh']=check(route+'?v='+str(int(time.time())))
  return (f,value)
 result=dict(pool.map(view,[f for f in p['files'] if f.endswith('.html')]))
 save(R/n/'pages.json',result)
 return [f for f,x in result.items() if not x['active'] or x['status']!=200]
def batch(names):
 node=subprocess.Popen(['node',str(R/'visual.cjs')],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,encoding='utf8',creationflags=subprocess.CREATE_NO_WINDOW)
 try:
  for n in names:
   phase='upload'
   try:
    if not (R/n/'verified.json').exists():send(n)
    phase='verify'
    online=pool.submit(pages,n)
    node.stdin.write(n+'\n');node.stdin.flush()
    msg=node.stdout.readline().strip();print('Browser',msg[:370],flush=True)
    assert msg and json.loads(msg)['n']==n
    waits=online.result()
    if waits:print('Cache',n,waits,flush=True)
    if 'home cache' in json.loads(msg)['issues']:break
   except Exception as e:
    print('Error',n,phase,type(e).__name__,str(e)[:230],flush=True)
    break
 finally:
  node.stdin.close()
  node.wait(timeout=30)
if __name__=='__main__':
 with ThreadPoolExecutor(7) as pool:
  names=sys.argv[1:]
  if names==['remaining']:names=[n for n in docs if (R/n/'checked.json').exists() and not (R/n/'verified.json').exists()]
  if names==['continue-verified']:names=['akshay-tandle']+[n for n in docs if (R/n/'checked.json').exists() and not (R/n/'verified.json').exists()]
  batch(names)
