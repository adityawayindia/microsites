from pathlib import Path as P
import json, re, shutil, html, hashlib, sys
from html.parser import HTMLParser
D=P(__file__).parent
def read(p):return p.read_bytes().decode('utf-8')
def write(p,s):
 p.parent.mkdir(exist_ok=True,parents=True)
 p.write_bytes(s.encode('utf-8'))
def save(p,obj):write(p,json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
def norm(s):return ' '.join(s.replace('\xa0',' ').split())
def get(p):return json.loads(read(p).lstrip('\ufeff'))
VOID=set('area base br col embed hr img input link meta param source track wbr'.split())
EXCL=set('style script noscript textarea svg canvas code pre iframe'.split())
group='home'
def add(text,g='home'):
 t=norm(text)
 if not re.search('[a-zA-Z]',t) or re.search(r'https?://|^www\.|^\S+@\w+\.|\{\{[#/]',t): return
 if t in keys: return keys[t]
 k=re.sub(r'[^a-z0-9]+','_',t.lower()).strip('_')[:56].rstrip('_')
 if not k: return
 fields=ui.setdefault(g,{})
 if k in fields and fields[k]!=t:k+='_'+hashlib.sha1(t.encode()).hexdigest()[:6]
 fields[k]=t;keys[t]=g+'.'+k
 return keys[t]

def clean(t):
 t=t.replace(doctor,'{{doctor_name}}')
 if t==role:return '{{speciality}}'
 if not demo:t=t.replace('{{mci}}','{{registration_number}}').replace('{{date}}','{{effective_date}}')
 return t
def binding(t,g,attr=''):
 t=clean(norm(t))
 if not re.search('[a-zA-Z]',t) or re.fullmatch(r'[+\s\-]*(?:\{\{(?:code|phone|whatsapp|email|pincode)\}\}[+\s\-]*)+',t):return ''
 if t in ('{{doctor_name}}','{{speciality}}','{{registration_number}}','{{effective_date}}'):
  return ' data-l10n-fact'+attr+'="'+t[2:-2]+'"'
 if '{{' in re.sub(r'\{\{(doctor_name|effective_date|registration_number)\}\}','',t):
  if t in ['{{practising_since}}','{{languages_count}}','{{consultation_modes_count}}','{{phone}}','{{email}}','{{year}}','{{code}}','{{pincode}}','{{youtubepublisheddate}}']:return ''
  # Include defaults even when a practice overrides the corresponding field.
  for default in re.findall(r'\{\{#no_\w+\}\}([^{}]+)',t):add(default,g)
  return ' data-l10n-source'+attr
 k=add(t,g)
 return (' data-l10n'+attr+'="'+k+'"') if k else ''
class Parser(HTMLParser):
 def __init__(self,s,page):
  super().__init__()
  self.lines=[0]+[m.end() for m in re.finditer('\n',s)]
  self.stack=[];self.nodes=[];self.s=s;self.page=page
  self.feed(s);self.close()
 def pos(self):
  l,c=self.getpos();return self.lines[l-1]+c
 def handle_starttag(self,tag,attrs):
  orig=self.get_starttag_text()
  a=dict(attrs)
  g=self.stack[-1]['g'] if self.stack else {'index':'home','myth-busters':'myths','privacy-policy':'privacy','terms-of-service':'terms'}[self.page]
  if tag in ['head','header','footer']:g={'head':'metadata'}.get(tag,tag)
  if a.get('id') in ['bookingModal','consentModal','confirmationModal','services','gallery','faq','about','contact-us','research-papers']:g=a['id'].replace('-','_')
  n=dict(tag=tag,g=g,skip=tag in EXCL or any(i['skip'] for i in self.stack) or a.get('translate')=='no',orig=orig,a=a,pos=self.pos(),kids=[],texts=[])
  if self.stack:self.stack[-1]['kids'].append(n)
  self.nodes.append(n)
  if tag not in VOID:self.stack.append(n)
 def handle_startendtag(self,t,attrs):
  self.handle_starttag(t,attrs)
  if t not in VOID:self.handle_endtag(t)
 def handle_endtag(self,t):
  for i in range(len(self.stack)-1,-1,-1):
   if self.stack[i]['tag']==t:
    del self.stack[i:];return
 def handle_data(self,t):
  if self.stack and norm(t):self.stack[-1]['texts'].append((self.pos(),t))
 def render(self):
  edits=[]
  for n in self.nodes:
   a=n['a'];tag=n['tag'];g=n['g'];orig=n['orig'];extra=''
   if n['skip'] or 'data-l10n' in a:continue
   for k in ('title','alt','aria-label','data-tooltip','placeholder','content'):
    if k=='content' and (tag!='meta' or a.get('name',a.get('property')) not in ['description','og:title','og:description','twitter:title','twitter:description']):continue
    if a.get(k):extra+=binding(a[k],g,'-'+k)
   if tag.startswith('digidr-') and 'myth' in tag:extra+=' data-i18n-myths'
   if tag!='option' or 'value' in a:
    for pos,txt in n['texts']:
     t=norm(txt)
     if re.fullmatch(r'(?:\{\{[#/^]\w+\}\}\s*)+',t):continue
     # Strip section markers around a self-contained phrase.
     leaf=re.sub(r'^(?:\{\{[#^]\w+\}\})+|(?:\{\{/\w+\}\})+$','',t)
     if not leaf or '{{#' in leaf and '{{/' not in leaf:continue
     attr=binding(leaf,g)
     if not attr:continue
     if tag in ['title','option','meta'] and (n['kids'] or len(n['texts'])>1):continue
     if len(n['texts'])==1 and not n['kids']:
      extra+=attr
     elif tag not in ('table','ul','ol','select','tr','tbody','html','head','body','main','section','article') and (not re.search(r'\{\{[#/^]',t) or ('{{awards}}' in t and '{{/hasmic}}' in t)):
      # Keep interleaved identity and legal fields in their own exportable leaf.
      if not any(k in t for k in ('{{phone','{{whatsapp','{{code','{{email','{{userid','{{slug','{{url')):
       start=pos+len(txt)-len(txt.lstrip())
       raw=self.s[start:self.s.find('<',start)].rstrip()
       if norm(html.unescape(raw))==t:
        edits.append((start,start+len(raw),'<span class="locale-fragment"'+attr+'>'+raw+'</span>'))
   if extra:
    off=n['pos']+len(orig.rstrip('>/').rstrip())
    edits.append((off,off,extra))
  s=self.s
  for i,j,val in sorted(edits,reverse=True):s=s[:i]+val+s[j:]
  return s
