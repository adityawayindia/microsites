from sourceaudit import *
from collections import Counter
stats=Counter();problems=defaultdict(list);uncovered=Counter();visits=[]
for p in (D/sys.argv[1]).glob('*.json'):
 a=get(p);results=[];missing=set()
 if a['errors']:problems[p.stem].append(a['errors'])
 for name,o in a['pages'].items():
  stats['pages' if name!='rotating' else 'rotating']+=1
  if o['facts']:problems[p.stem].append(('fact',o['facts']))
  if not o['restored'] or False in o['safety']:problems[p.stem].append((name,o['safety'],o['restored']))
  for line in o['results']:
   if False in line.values():stats['failed']+=1;problems[p.stem].append([k for k,v in line.items() if v==False])
   stats[a['mode']]+=1
  for m in o['missing']:
   if not usable(m) and not re.match(r'^(Myth|Answer to myth) \d+',m['t']):continue
   t=m['t']
   if re.match(r'^(Myth|Answer to myth) \d+',t):t='dynamic label'
   missing.add((m['place'],t[:90]))
 uncovered.update(missing)
 stats['sites']+=1
print(stats,'problems',len(problems))
print([(n,d[:2]) for n,d in list(problems.items())[:6]])
print(uncovered.most_common(16))
