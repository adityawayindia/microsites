from pathlib import Path
import json,re,sys,os,shutil
sys.path.insert(0,str(Path(os.environ['TEMP'])/'digidr-dental34-python'))
from PIL import Image
n=int(sys.argv[1]);gender='male' if n<37 else 'female'
d=Path('Dentist')/f'microsite-dentist-{n}-{gender}'
(d/'verification').mkdir(parents=True,exist_ok=True);a=d/'assets';a.mkdir(exist_ok=True)
cfg=json.loads(Path('Dentist/microsite-dentist-35-male/verification/design.json').read_text())
settings={
36:('Rishi Malhotra','Prism Dental','Bengaluru','Karnataka','560001','2014','Sora','Inter','#f4f6fc','#e4eaf8','#202d60','#121d44','#cfdafa','#394c87','#3154a8','#263d7f','#212b42','#4c5872','A considered view of your dental health.','Dental care, clearly explained.','A closer look. A clearer next step.'),
37:('Anika Shah','Atelier Dental','Jaipur','Rajasthan','302001','2016','Plus Jakarta Sans','DM Sans','#fcf7f3','#f4e7de','#744331','#4b2a21','#f1d8c8','#8c5a48','#93452f','#713422','#382b27','#695149','Thoughtful dentistry begins with listening.','Care for the questions you bring.','Your visit, at a comfortable pace.'),
38:('Leena Iyer','Luma Dental','Chennai','Tamil Nadu','600001','2012','Bricolage Grotesque','DM Sans','#faf6fc','#eee3f2','#59365e','#35203a','#e7d4ee','#77517c','#75448b','#593168','#302335','#604c66','Time to understand your dental health.','A personal approach to dental care.','Make room for your questions.')}
name,clinic,city,state,pin,year,heading,body,bg,bg2,brand,dark,light,brand2,accent,accentdark,text,muted,lede,services,topic=settings[n]
cfg.update(doctor=name,slug='dr-'+name.lower().replace(' ','-'),clinic=clinic,city=city,state=state,pin=pin,year=year,heading=f"'{heading}',sans-serif",body=f"'{body}',sans-serif",fonts=heading.replace(' ','+')+':wght@400;500;600;700;800&family='+body.replace(' ','+')+':wght@400;450;500;600;700',brand=brand,lede=lede,serviceTitle=services,topicTitle=topic)
cfg['intro']=cfg['intro'].replace('Ishaan Khanna',name)
cfg['imageAlt']={36:'Dental scanner and teaching model on a blue glass consultation desk',37:'Dental mirror, porcelain tooth and a patient notebook on a warm terracotta desk',38:'Dental care objects on a lilac stone surface'}[n]
cfg['featureAlt']={36:'Illustrated arch of teeth on floating blue plates',37:'Illustrated dental visit notebook and mirror',38:'Illustrated floss case and dental care brush'}[n]
tokens=cfg['tokens'];pal={'--bg':bg,'--bg-2':bg2,'--bg-3':bg2,'--surface':'#ffffff','--surface-2':bg,'--text':text,'--muted':muted,'--brand':brand,'--brand-dark':dark,'--brand-light':light,'--brand-2':brand2,'--brand-2-dark':dark,'--brand-2-light':light,'--accent':accent,'--accent-dark':accentdark,'--accent-light':bg2,'--border':light,'--border-light':bg2,'--accent-rgb':','.join(str(int(accent[i:i+2],16))for i in (1,3,5)),'--font-heading':cfg['heading'],'--font-body':cfg['body']}
for k,v in pal.items():tokens=re.sub(re.escape(k)+r'\s*:[^;]+;',k+':'+v+';',tokens)
cfg['tokens']=tokens;(d/'verification/design.json').write_text(json.dumps(cfg,indent=2),encoding='utf-8')
for name,src in [('hero-background.webp',sys.argv[2]),('about.jpg',sys.argv[3])]:
 im=Image.open(src).convert('RGB');im.thumbnail((1600,1100));im.save(a/name,quality=88)
ref=Path('Dentist')/f'microsite-dentist-{n-4}-{gender}'/'assets'
Image.open(ref/f'doctor-{n-4}.webp').convert('RGB').save(a/'doctor.jpg',quality=92)
for i,f in enumerate(sorted(ref.glob('gallery*'))[:3],1):Image.open(f).convert('RGB').save(a/f'gallery-{i}.webp',quality=86)
shutil.copy2('Gastroenterology/microsite-gastroenterology-23-male/assets/youtube-play.svg',a/'youtube-play.svg')
scenes={36:''.join(f'<rect x="{170+i*48}" y="{130+abs(i-3)*20}" width="42" height="98" rx="20" fill="url(#g)" transform="rotate({(i-3)*9} {190+i*48} 210)"/>'for i in range(7)),37:'<g transform="rotate(-8 330 230)"><rect x="120" y="60" width="340" height="330" rx="26" fill="#fff"/>'+''.join(f'<rect x="170" y="{130+i*65}" width="34" height="34" rx="12" fill="'+light+'"/><path d="m178 '+str(145+i*65)+' 7 7 12-15" fill="none" stroke="'+brand+'" stroke-width="4"/>'for i in range(3))+'</g><circle cx="505" cy="145" r="65" fill="url(#g)" stroke="'+brand2+'" stroke-width="12"/><path d="m477 205-60 150" stroke="'+brand2+'" stroke-width="18" stroke-linecap="round"/>',38:'<rect x="160" y="140" width="210" height="200" rx="65" fill="url(#g)"/><ellipse cx="265" cy="152" rx="64" ry="16" fill="'+brand2+'"/><path d="M266 151C255 50 425 65 477 135" fill="none" stroke="#fff" stroke-width="8"/><g transform="rotate(25 470 240)"><rect x="445" y="100" width="34" height="270" rx="17" fill="'+brand+'"/><rect x="430" y="80" width="64" height="100" rx="22" fill="#fff"/></g>'}
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 460"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="'+light+'"/></linearGradient></defs><rect width="700" height="460" rx="64" fill="'+bg2+'"/><ellipse cx="350" cy="378" rx="240" ry="26" fill="'+brand+'" opacity=".12"/>'+scenes[n]+'</svg>'
for f in ['feature.svg','hero.svg']:(a/f).write_text(svg,encoding='utf-8')
favicon=Path('Dentist/microsite-dentist-35-male/assets/favicon.svg').read_text().replace('#214e40',brand).replace('#e4efe6',light)
(a/'favicon.svg').write_text(favicon,encoding='utf-8')
(a/'IMAGE-SOURCES.txt').write_text('Hero and About: original AI-generated dental imagery, 3 December 2026. Illustrative imagery, not representations of an actual practice. Source files: '+sys.argv[2]+'; '+sys.argv[3]+'\nPortrait and three gallery photos reused from Dentist '+str(n-4)+' with user authorization. Feature and favicon: original SVG artwork.\n',encoding='utf-8')
print('Prepared',d)
