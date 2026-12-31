from pathlib import Path as P
import os,sys,csv,json,re,time,hashlib,base64,subprocess,shutil,requests,threading
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import quote
R=P(__file__).resolve().parent
D=R.parent/'local-translations-1798547861417'
def load(p):return json.loads(p.read_text('utf-8-sig'))
def save(p,v):
 p.parent.mkdir(exist_ok=True,parents=True)
 tmp=p.with_suffix('.tmp')
 tmp.write_text(json.dumps(v,ensure_ascii=False,indent=1),'utf8')
 tmp.replace(p)
def md5(b):return base64.b64encode(hashlib.md5(b).digest()).decode()
def sha(b):return hashlib.sha256(b).hexdigest()
docs=load(D/'docs.json')
docs['sameeran-sinha'].update(slug='samiran-sinha',url='https://digidr.app/samiran-sinha')
verified=load(D/'local-file-hashes.json')
assert len(docs)==62 and len({x['slug'] for x in docs.values()})==62
old={P(row['Local folder']).name:row['Production folder'].strip('/').split('/')[-1] for row in csv.DictReader(open(R.parent/'live-rollout-2026-12-09/verification.csv',encoding='utf-8-sig'))}
thread=threading.local()
token='';expires=0
def auth():
 global token,expires
 if time.monotonic()>=expires:
  token=subprocess.check_output([shutil.which('gcloud.cmd'),'auth','print-access-token','--quiet'],timeout=180,creationflags=subprocess.CREATE_NO_WINDOW).decode().strip()
  assert token and '\n' not in token
  expires=time.monotonic()+2150
def request(url,private=False,**kw):
 if not hasattr(thread,'s'):thread.s=requests.Session()
 s=thread.s
 headers={'Cache-Control':'no-cache'}
 if private:
  assert url.startswith('https://storage.googleapis.com/storage/v1/b/digidr/') and token
  headers['Authorization']='Bearer '+token
 for retry in range(3):
  try:
   r=s.get(url,headers=headers,allow_redirects=not private,timeout=(7,16),**kw)
   if r.status_code not in (429,500,502,503,504):return r
   if retry==2:return r
  except requests.RequestException:
   if retry==2:raise
  time.sleep(.7+retry)
api='https://storage.googleapis.com/storage/v1/b/digidr/o'
def prefix(b):return 'microsites/'+b+'/'
def public(n):
 doc=docs[n];slug=doc['slug']
 assert re.fullmatch('[a-z0-9-]+',slug) and doc['url']=='https://digidr.app/'+slug
 r=request(doc['url']+'/')
 assert r.status_code==200,(r.status_code,r.url)
 src=r.content.decode('utf8','replace')
 keys=sorted(set(re.findall(r'https://storage\.googleapis\.com/digidr/microsites/([a-zA-Z0-9_-]+)/(?:script|styles)/',src)))
 return dict(url=r.url,keys=keys,config='digidr-i18n-config' in src,picker='language-picker.js' in src,status=r.status_code,title=(re.findall(r'<title>(.*?)</title>',src,re.S) or [''])[0].strip()[:100])
def listing(bucket):
 params={'prefix':prefix(bucket),'fields':'nextPageToken,items(name,md5Hash,generation,metageneration,cacheControl,contentType,contentEncoding,contentDisposition,contentLanguage,size,updated,metadata)','maxResults':'1000'}
 r=request(api,True,params=params)
 assert r.status_code==200,('list',r.status_code)
 d=r.json()
 assert 'nextPageToken' not in d
 return {a['name'][len(prefix(bucket)):]:a for a in d.get('items',[])}
def plan(n):
 d=docs[n];stage=D/'sites'/n/'managed';files=load(stage/'files.json')
 root=P(d['path'])
 assert root.is_relative_to('LIVE MICROSITES') and root.name.removesuffix('-param')==n and files.keys()==verified[d['path']].keys()
 assert all(sha((root/f).read_bytes())==verified[d['path']][f] for f in files),n+' changed'
 assert all(files[f]==sha((stage/'baseline'/f).read_bytes()) for f in files if files[f])
 pub=public(n)
 b=pub['keys'];assert len(b)==1 and b[0] in {n,d['slug'],old.get(n)},(n,b)
 b=b[0]
 assert b not in ['drraj','dhara-sharma','arunoday-mondal','aditya-vikram-ruia']
 cloud=listing(b)
 state={}
 for f,h in files.items():
  a=cloud.get(f)
  if a and a.get('md5Hash')==md5((root/f).read_bytes()):state[f]='current'
  elif not a:state[f]='absent' if h else 'new'
  elif h and a.get('md5Hash')==md5((stage/'baseline'/f).read_bytes()):state[f]='baseline'
  else:state[f]='different'
 return dict(n=n,folder=b,slug=d['slug'],public=pub,files={f:cloud.get(f) for f in files},state=state)
def inventory(args):
 print('Existing mapping differences',[(n,old[n]) for n in docs if n in old and old[n]!=n],flush=True)
 auth()
 for i,n in enumerate(docs,1):
  if args and n not in args:continue
  try:
   p=plan(n);save(R/n/'plan.json',p)
   diff=[k for k,v in p['state'].items() if v in ['absent','different']]
   print(i,n,p['folder'],p['public']['config'],diff,flush=True)
  except Exception as e:print('check',n,type(e).__name__,str(e)[:135],flush=True)
if __name__=='__main__':inventory(sys.argv[1:])
