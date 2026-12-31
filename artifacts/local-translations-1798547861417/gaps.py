from common import *
from collections import Counter,defaultdict
stats=Counter();what=Counter();cases={};raw=defaultdict(set);other={}
for p in (D/sys.argv[1]).glob('*.json'):
 a=get(p)
 if a['errors']:print(a['n'],a['errors'])
 for name,o in a['pages'].items():
  stats['pages']+=1
  if o['facts']:other[a['n']]=o['facts']
  if not o['restored'] or False in o['safety']:print('problem',a['n'],name)
  for line in o['results']:
   if False in line.values():stats['failed cards']+=1
   stats[a['mode']]+=1
  for m in o['missing']:
   t=m['t'];k=m['where'].split(' ')[0]
   if re.match(r'^(?:Myth|Answer to myth) \d+(?: of \d+)?:',t):t='[dynamic card label]'
   if t in ['NA','Powered by Google Translate','1 January 2026']:continue
   if (t,m['where'],m['attr']) not in raw[p.name]:
    what[t]+=1
    raw[p.name].add((t,m['where'],m['attr']))
   cases[t]=[a['n'],m['place'],k,m['attr']]
print(stats,other,len(what))
for t,c in what.most_common():
 if len(sys.argv)>2 and sys.argv[2]=='shell' and cases[t][1]!='shell':continue
 if len(sys.argv)>2 and sys.argv[2]=='widget' and cases[t][1]=='shell':continue
 print(c,' '.join(cases[t][1:]),t[:96])

