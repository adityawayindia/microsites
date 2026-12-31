from common import *
from collections import defaultdict,Counter
skip={'NA','Powered by Google Translate','1 January 2026','KYD-QR Studio','QR','Title example','Address: Address:'}
def usable(m):
 t=m['t']
 if t in skip or m['where'].startswith('span.iti__country') or m['where'].startswith('button.iti__selected') or m['where'].startswith('span.iti__a11y'):return False
 if re.match(r'^(?:Myth|Answer to myth) \d+(?: of \d+)?:|^\d+ × \d+ px$|^.*Registration No. 12345|^— · \d+ upvotes',t):return False
 return True
if __name__=='__main__':
 for area in ('shell','deck'):
  seen={}
  for folder in sys.argv[1:]:
   for path in (D/folder).glob('*.json'):
    for pg in get(path)['pages'].values():
     for item in pg['missing']:
      if usable(item) and ((area=='shell')==(item['place']=='shell')):seen[item['t']]=item['where']
  write(D/(area+'.log'),'\n'.join(k for k in sorted(seen)))
