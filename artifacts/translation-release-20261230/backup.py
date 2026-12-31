from inventory import *
import difflib,collections
def getfile(n,f,a):
 target=R/n/'before'/f
 if not target.exists():
  name=a['name'];assert name.startswith('microsites/') and name.endswith('/'+f)
  r=request(api+'/'+quote(name,safe=''),True,params={'alt':'media','generation':a['generation']})
  assert r.status_code==200,(n,f,r.status_code)
  assert md5(r.content)==a['md5Hash']
  target.parent.mkdir(parents=True,exist_ok=True)
  target.write_bytes(r.content)
 assert md5(target.read_bytes())==a['md5Hash'],(n,f,'bad backup')
 return target.read_bytes()
def backup(p):
 n=p['n'];base=D/'sites'/n/'managed'/'baseline'
 auth()
 with ThreadPoolExecutor(5) as executor:
  batch={f:executor.submit(getfile,n,f,a) for f,a in p['files'].items() if a and p['state'][f]!='current'}
  for f,task in batch.items():
   cloud=task.result()
   if p['state'][f]!='different':continue
   if not (base/f).exists():print(n,f,'new conflict',flush=True);continue
   prev=(base/f).read_bytes()
   def norm(b):return b.decode('utf-8-sig').replace('\r\n','\n')
   if norm(prev)==norm(cloud):
    if f=='index.html':print(n,'EOL only',flush=True)
    continue
   delta=list(difflib.unified_diff(norm(prev).splitlines(),norm(cloud).splitlines(),n,'cloud',n=0))
   (R/n/(f.replace('/','-')+'.diff')).write_text('\n'.join(delta),'utf8')
   print(n,f,len(delta),len(prev),len(cloud),[x[:105] for x in delta[2:] if x[:1] in '+-'][:2],flush=True)
if __name__=='__main__':
 args=sys.argv[1:]
 for n in docs:
  if args and n not in args:continue
  f=R/n/'plan.json'
  if f.exists():
   try:backup(load(f))
   except Exception as e:print('failed',n,type(e).__name__,str(e)[:95],flush=True)
 print('done')
