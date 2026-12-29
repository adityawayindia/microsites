from pathlib import Path as P
import json,re,html
from html.parser import HTMLParser
D=P(__file__).parent
def read(p):return p.read_bytes().decode('utf-8')
def get(p):return json.loads(read(p))
def norm(s):return ' '.join(s.split())
def save(f,o):f.parent.mkdir(exist_ok=True,parents=True);f.write_text(json.dumps(o,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
pairs={}
for p in ['','doctor.']:
 en=get(D/'live'/(p+'en.json'));hi=get(D/'live'/(p+'hi.json'))
 for g,o in en.items():
  for k,s in o.items():pairs[norm(s)]=hi[g][k]
class Inventory(HTMLParser):
 def __init__(self):
  super().__init__();self.seen={};self.ignore=''
 def handle_starttag(self,t,a):
  if t in ('script','style','svg','template','noscript','textarea','iframe'):self.ignore=t
  if self.ignore:return
  for k,v in a:
   if k in ('alt','title','aria-label','placeholder','data-tooltip','content') and v:self.handle_data(v)
 def handle_endtag(self,t):
  if self.ignore==t:self.ignore=''
 def handle_data(self,t):
  s=norm(t)
  if self.ignore or not re.search('[a-zA-Z]',s) or re.search(r'^(https?:|width=|profile$|index,|www\.)',s) or '@' in s and ' ' not in s:return
  self.seen.setdefault(s,page)
parser=Inventory()
for page in ['index','myth-busters','privacy-policy','terms-of-service']:
 parser.feed(read(D/'live'/(page+'.html')))
parser.close()
missing={s:g for s,g in parser.seen.items() if s not in pairs or norm(pairs[s])==s}
print(len(parser.seen),len(missing))
save(D/'missing.json',missing);save(D/'strings.json',parser.seen)
for i,s in enumerate(missing):print(i,s[:110])

