"""Audit the four new Dentist sites; write evidence without changing production files."""
from pathlib import Path
import hashlib,json,re,subprocess
root=Path.cwd()
reference=root/'Gastroenterology/microsite-gastroenterology-23-male'
results=[]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def tokens(s):return set(re.findall(r'\{\{\{?\s*[#^/]?\s*([\w.]+)\s*\}?\}\}',s))
def section(s,id):return next(x for x in re.findall(r'<section\b[\s\S]*?</section>',s) if f'id="{id}"' in x[:250])
def lum(c):
 v=[int(c[i:i+2],16)/255 for i in (1,3,5)]
 v=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v]
 return sum(x*w for x,w in zip(v,[.2126,.7152,.0722]))
def contrast(a,b):
 x,y=sorted([lum(a),lum(b)]);return round((y+.05)/(x+.05),2)
art={}
for n in range(35,39):
 name=f'microsite-dentist-{n}-'+('male' if n<37 else 'female')
 src=root/'Dentist'/name;param=root/'Dentist'/(name+'-param')
 config=json.loads((src/'verification/design.json').read_text())
 palette=dict(re.findall(r'(--[\w-]+):\s*(#[a-fA-F0-9]{6})',config['tokens']))
 colors=[]
 for ink,bg in [('--text','--bg'),('--muted','--bg'),('--text','--surface'),('--brand','--brand-light'),('#ffffff','--brand-dark'),('#ffffff','--accent')]:
  c=contrast(palette.get(ink,ink),palette.get(bg,bg));assert c>=4.5,(n,ink,bg,c);colors.append({'ink':ink,'surface':bg,'ratio':c})
 assert sha(src/'styles/style.css')==sha(param/'styles/style.css')
 row={'number':n,'source':str(src.relative_to(root)),'parameterized':str(param.relative_to(root)),'checks':[],'contrast':colors}
 for d,isparam in [(src,False),(param,True)]:
  ref=Path(str(reference)+('-param' if isparam else ''))
  assert sha(d/'script/index.js')==sha(ref/'script/index.js'),('Booking logic changed',d)
  assert not [p for p in d.rglob('*') if p.suffix.lower() in ['.woff','.woff2','.ttf','.otf','.eot']]
  for p in [*d.glob('*.html'),*d.glob('styles/*.css'),*d.glob('script/*.js')]:
   s=p.read_text(encoding='utf-8')
   assert not re.search(r'data:(?:font|application/(?:font|x-font))|url\([^)]*(?:assets/fonts|styles/fonts)',s),(p,'local fonts')
   if p.suffix=='.html':
    assert s.count('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css')==1,p
    assert 'https://fonts.googleapis.com/css2?' in s,p
    assert not re.search(r'Rohan Menon|Harbour Digestive|women\x27s health|endoscopy appointments|gastroenterologist',s,re.I),p
    if isparam:
     before=tokens((ref/p.name).read_text(encoding='utf-8'));after=tokens(s)
     assert not before-after,(p,'lost tokens',before-after)
    else:assert '{{' not in s,p
  h=(d/'index.html').read_text(encoding='utf-8')
  assert h.count('class="myths-peek"')==1
  assert len(re.findall(r'<img[^>]+class="doctor-photo"',h))<=1
  if isparam:
   rh=(ref/'index.html').read_text(encoding='utf-8')
   ownership={}
   for ident in ['home','about','services','contact-us','gallery','research-papers','heart-videos']:
    before=tokens(section(rh,ident));after=tokens(section(h,ident));assert not before-after,(name,ident,before-after);ownership[ident]=sorted(before)
   row['sectionOwnership']=ownership
  for file in ['robots.txt','sitemap.xml','llms.txt']:
   expected='Sitemap:' if file=='robots.txt' else 'myth-busters'
   assert (d/file).is_file() and expected in (d/file).read_text(),(d,file)
  for p in (d/'script').glob('*.js'):
   r=subprocess.run(['node','--check',str(p)],capture_output=True,text=True);assert r.returncode==0,(p,r.stderr)
  assert len(list((d/'assets').glob('gallery-*.webp')))==3
  for p in (d/'assets').glob('*'):
   if p.suffix in ['.jpg','.webp','.png']:assert p.stat().st_size<500*1024,(p,'oversized')
  row['checks'].append({'variant':'param' if isparam else 'source','status':'PASS','bookingSHA256':sha(d/'script/index.js'),'checks':['unchanged shared booking logic','CDN-only font links','no font binaries or embedded fonts','JavaScript syntax','all metadata and discovery pages','three gallery images','raster sizes below 500 KB','no unrelated doctor/specialty copy','template vocabulary retained' if isparam else 'no raw placeholders']})
 for asset in ['hero-background.webp','about.jpg','feature.svg']:
  h=sha(src/'assets'/asset);assert h not in art,(name,asset,art.get(h));art[h]=f'{name}/{asset}';assert h==sha(param/'assets'/asset)
 row['uniqueArtwork']={a:sha(src/'assets'/a) for a in ['hero-background.webp','about.jpg','feature.svg']}
 (src/'verification/static-audit.json').write_text(json.dumps(row,indent=2),encoding='utf-8')
 (param/'verification/static-audit.json').write_text(json.dumps(row,indent=2),encoding='utf-8')
 results.append({'site':name,'status':'PASS','minimumContrast':min(x['ratio'] for x in colors)})
print(json.dumps(results,indent=2))
