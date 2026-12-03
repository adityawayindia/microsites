"""Build the new local Gynaecology variants; run from the repository root.

Shared booking implementations are copied without modifications. Source profiles
are illustrative; no deployed doctor or practice IDs are fabricated.
"""
from pathlib import Path
import argparse, colorsys, html, json, re, shutil
from cdn_fonts import page_fonts, widget_fonts

ROOT = Path.cwd()
REF = ROOT / 'Gastroenterology/microsite-gastroenterology-23-male'
MYTH = ROOT / '00_MythBuster/05_Gynaecology/DigiDr-Gynaecology-Myth-Busters-Source/DigiDr-Gynaecology-Myth-Busters'
parser = argparse.ArgumentParser()
parser.add_argument('--number', type=int, default=21)
parser.add_argument('--kind', choices=['source', 'param'], default='source')
args = parser.parse_args()
n, param = args.number, args.kind == 'param'
assert n in (21, 22)
name = f'microsite-gynaecology-{n}-male'
dest = ROOT / 'Gynaecology' / (name + ('-param' if param else ''))
src = ROOT / 'Gynaecology' / name
dest.mkdir(parents=True, exist_ok=True)
cfg = json.loads((src / 'verification/design.json').read_text(encoding='utf-8'))

def read(p): return Path(p).read_text(encoding='utf-8')
def write(p, s):
    Path(p).parent.mkdir(parents=True, exist_ok=True)
    Path(p).write_text(s, encoding='utf-8')

def element(s, pattern):
    m = re.search(pattern, s)
    if not m: raise ValueError(pattern)
    tag = re.match(r'<([a-z0-9]+)', m.group()).group(1)
    depth = 0
    for t in re.finditer(r'</?' + tag + r'\b[^>]*>', s[m.start():]):
        depth += -1 if t.group().startswith('</') else 1
        if depth == 0: return s[m.start():m.start() + t.end()]
    raise ValueError('Unbalanced ' + pattern)

def section(s, ident):
    return next(x for x in re.findall(r'<section\b[\s\S]*?</section>', s) if f'id="{ident}"' in x[:200])

asset = 'https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/' if param else 'assets/'
base = '{{path}}/' if param else './'
for folder in ['styles', 'script']:
    source = Path(str(REF) + ('-param' if param else '')) / folder
    for f in source.rglob('*'):
        if f.is_file() and 'fonts' not in f.relative_to(source).parts and f.name != 'digidr-gastroenterology-myths.js':
            p = dest / folder / f.relative_to(source)
            p.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(f, p)

# Localize the greeting only; keep the established chatbot/API behavior intact.
chatbot = dest / 'script/chatbot.js'
write(chatbot, read(chatbot).replace('gastroenterology consultations', 'gynaecology consultations'))

old = read(REF / 'styles/style.css')
common = old.split('/* Harbour practice')[0]
common += old[old.index('.nav-links a.doc-login'):]
common = re.sub(r':root\s*\{[\s\S]*?\}', lambda m: m.group() if m.start() else cfg['tokens'], common, count=1)
for token, value in re.findall(r'(--[\w-]+)\s*:\s*([^;]+);', cfg['tokens']):
    if token.startswith('--type') or token.endswith('-size'): continue
    common = re.sub(re.escape(token) + r'\s*:[^;{}]+;', lambda m: token + ':' + value + ';', common)
common = common.replace("'Sora',sans-serif", cfg['heading']).replace("'Source Sans 3',sans-serif", cfg['body'])
write(dest / 'styles/style.css', common + '\n' + read(src / 'verification/design.css'))
mythcss = read(REF / 'styles/gastro-myths.css').replace('digidr-gastroenterology-myths', 'digidr-gynaecology-myths')
write(dest / 'styles/gastro-myths.css', mythcss)

# Theme the approved Gynaecology bundle in its own shadow stylesheet. All
# structural declarations, content, artwork and interactions remain intact.
bundle = read(MYTH / 'dist/digidr-gynaecology-myths.js')
m = re.search(r'const STYLE=("(?:\\.|[^"\\])*");', bundle)
style = json.loads(m.group(1))
palette = {'#2454ff':'var(--brand)', '#142039':'var(--text)', '#ffda49':'var(--brand-light)', '#5e7191':'var(--muted)', '#dce5f6':'var(--border)', '#f4f7ff':'var(--bg)', '#fff':'var(--surface)', '#ffffff':'var(--surface)', '#1540de':'var(--brand-dark)', '#204de6':'var(--brand)', '#1840c7':'var(--accent-dark)', '#1746ee':'var(--accent-dark)'}
style = re.sub(r'#[0-9a-fA-F]{3,8}\b', lambda x: palette.get(x.group().lower(), x.group()), style)
style += '\n:host{--blue:var(--brand);--navy:var(--text);--yellow:var(--brand-light);--muted:inherit;--line:var(--border);--pale:var(--bg);background:var(--bg);color:var(--text)}\n'
# Remove the reference's local muted token so the host palette inherits naturally.
style = re.sub(r'--muted:[^;]+;', '', style)
bundle = bundle[:m.start(1)] + json.dumps(style) + bundle[m.end(1):]
def theme_colour(match):
    value = match.group()[1:]
    if len(value) == 3: value = ''.join(c * 2 for c in value)
    r,g,b = [int(value[i:i+2],16)/255 for i in (0,2,4)]
    hue, light, saturation = colorsys.rgb_to_hls(r,g,b)
    if light > .97: return 'var(--surface)'
    if light > .9: return 'var(--bg-2)'
    if light > .75: return 'var(--brand-light)'
    if saturation > .4 and light > .65: return 'var(--brand-light)'
    if light < .25: return 'var(--text)'
    if saturation > .3: return 'var(--brand)'
    return 'var(--muted)'
bundle = re.sub(r'#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b', theme_colour, bundle)
write(dest / 'script/digidr-gynaecology-myths.js', widget_fonts(bundle))

if param:
    shutil.copytree(src / 'assets', dest / 'assets', dirs_exist_ok=True)

gyn = read(ROOT / 'Gynaecology/microsite-gynaecology-14-male/index.html')
services = element(gyn, r'<div class="services-grid">')
faq = element(gyn, r'<div class="faq-list">')
for filename in ['index.html', 'privacy-policy.html', 'terms-of-service.html', 'myth-busters.html', 'robots.txt', 'sitemap.xml', 'llms.txt']:
    h = read(Path(str(REF) + ('-param' if param else '')) / filename)
    for a, b in [
        ('Rohan Menon', cfg['doctor']), ('dr-rohan-menon', cfg['slug']),
        ('MICROSITE_GASTROENTEROLOGY_23', f'MICROSITE_GYNAECOLOGY_{n}'),
        ('Harbour Digestive Clinic', cfg['clinic']), ('Marine Drive, Ernakulam', 'Clinic address available on registration'),
        ('Kochi', cfg['city']), ('Kerala', cfg['state']), ('682016', cfg['pin']),
        ('MBBS, MD (Medicine), DM (Gastroenterology)', 'MBBS, MS (Obstetrics & Gynaecology)'),
        ('Sample GI-23', 'Not provided'), ('English, Malayalam, Hindi', cfg['languages']),
        ('Gastroenterologist', 'Gynaecologist'), ('gastroenterologist', 'gynaecologist'),
        ('Gastroenterology', 'Gynaecology'), ('gastroenterology', 'gynaecology'),
        ('Digestive Health', "Women's Health"), ('Digestive health', "Women's health"),
        ('fa-pills', 'fa-venus'), ('class="harbour"', f'class="gyn-{n}"'),
        ('/assets/hero.jpg', '/assets/hero.svg'), ('"assets/hero.jpg', '"assets/hero.svg'),
        ('/assets/feature.jpg', '/assets/feature.svg'), ('"assets/feature.jpg', '"assets/feature.svg'),
        ('Does spicy food cause stomach ulcers?', 'Should periods disrupt your day?'),
        ('four digestive health myths', '11 women\'s health myths'), ('4 digestive health myths', '11 women\'s health myths'),
        ('Explore 4 myths', 'Explore 11 myths'),
        ('4 illustrated digestive health myths', "11 illustrated women's health myths"),
        ('Stomach teaching model and blank notebook on a sunlit consultation desk', cfg['imageAlt']),
        ('Empty endoscopy suite with an examination couch, monitor and endoscope tower', cfg['featureAlt']),
    ]: h = h.replace(a, b)
    # Existing file name is a shared integration asset, not the specialty content.
    h = h.replace('styles/gastro-myths.css', 'styles/gastro-myths.css')
    h = re.sub(r'https://fonts.googleapis.com/css2[^"<>]+', 'https://fonts.googleapis.com/css2?family=' + cfg['fonts'] + '&amp;display=swap', h)
    h = h.replace('#384f58', cfg['brand'])
    if filename == 'index.html':
        hero = section(h, 'home')
        banner = hero[hero.index('>')+1:hero.index('<div class="container gastro-hero">')]
        title = element(hero, r'<h1\b[^>]*>')
        role = element(hero, r'<span class="hero-role">')
        lines = element(hero, r'<div class="profile-lines">')
        actions = element(hero, r'<div class="hero-actions">')
        resources = element(hero, r'<div class="profile-resources">')
        portrait = element(hero, r'<figure class="doctor-plate">')
        if n == 21:
            layout = f'<div class="container profile-composition"><div class="identity-masthead">{role}{title}</div><div class="profile-detail">{lines}{actions}</div><div class="portrait-composition"><img class="hero-scenery" src="{asset}hero.svg" alt="" aria-hidden="true" width="1000" height="1000">{portrait}</div>{resources}</div>'
        else:
            layout = f'<div class="container profile-composition"><div class="identity-masthead">{role}{title}{lines}{actions}</div><div class="portrait-composition"><img class="hero-scenery" src="{asset}hero.svg" alt="" aria-hidden="true" width="1000" height="1000">{portrait}</div>{resources}</div>'
        backdrop = f'<div class="hero-backdrop" aria-hidden="true"><img src="{asset}hero-background.webp" alt="" width="1920" height="640" decoding="async" fetchpriority="low"></div>'
        layout = layout.replace('<div class="portrait-composition">', '<div class="portrait-composition"><div class="hero-sculpture" aria-hidden="true"><span class="sculpture-orbit"></span><span class="sculpture-orb"></span><span class="sculpture-pearl"></span></div>')
        h = h.replace(hero, '<section class="hero-section" id="home">' + backdrop + banner + layout + '</section>')
        h = h.replace('A careful reading of your symptoms, history and test results.', cfg['lede'])
        h = h.replace('Care for your digestive health', cfg['serviceTitle']).replace('Digestive concerns, liver health and follow-up care.', 'Consultations for menstrual, pelvic and reproductive health.')
        if n == 22:
            contact = section(h, 'contact-us')
            heading = element(contact, r'<div class="section-heading">')
            sculpture = '<div class="contact-sculpture" aria-hidden="true"><span class="contact-map-plane plane-back"></span><span class="contact-map-plane"></span><span class="contact-map-pin"></span></div>'
            h = h.replace(contact, contact.replace(heading, heading[:-6] + sculpture + '</div>'))
        if not param:
            intro = element(h, r'<div class="read-more-content">')
            h = h.replace(intro, '<div class="read-more-content"><p>' + cfg['intro'] + '</p></div>')
            h = h.replace(element(h, r'<div class="services-grid">'), services)
            h = h.replace(element(h, r'<div class="faq-list">'), faq)
            for sid in ['research-papers', 'heart-videos']:
                h = h.replace(section(h, sid), '')
                h = re.sub(r'<a\b[^>]*href="#' + sid + r'"[^>]*>[\s\S]*?</a>', lambda m: '<span class="nav-research-unavailable" role="link" aria-disabled="true">Research</span>' if sid == 'research-papers' and 'nav_link_click' in m.group() and 'footer_nav_link_click' not in m.group() else '', h)
            h = re.sub(r'<a\b[^>]*data-paper-titles[^>]*>[\s\S]*?</a>', '<span class="nav-research-unavailable" role="link" aria-disabled="true">Research</span>', h)
        replacements = [
            ('Endoscopy appointments', cfg['topic']), ('Before an endoscopy', cfg['topicTitle']),
            ('Use the planning conversation to understand the test and the instructions from your endoscopy team.', cfg['topicSub']),
            ('Your referral', cfg['notes'][0][0]), ('Bring the request for the test and any earlier endoscopy or biopsy reports.', cfg['notes'][0][1]),
            ('Your preparation instructions', cfg['notes'][1][0]), ('Check which instructions apply to your appointment and who to call with questions.', cfg['notes'][1][1]),
            ('After the procedure', cfg['notes'][2][0]), ('Ask when results will be available and how to arrange the review.', cfg['notes'][2][1]),
            ('Sunlit consultation room with a liver teaching model beside the desk', 'Blood pressure monitor and stethoscope on an empty clinical surface'),
            ('Endoscopy tower and examination couch in a procedure room', 'Ultrasound transducer and cable on a clean surface'),
            ('Clinic reception with green seating and a stone front desk', 'Uterus teaching model beside a notebook')]
        for a, b in replacements: h = h.replace(a, b)
        # The floating invitation remains; the redundant reference inline invitation is omitted.
        h = re.sub(r'<section class="myths-invite"[\s\S]*?</section>', '', h)
    if filename == 'myth-busters.html':
        h = re.sub(r'<noscript>[\s\S]*?</noscript>', '<noscript>Enable JavaScript to explore the illustrated myths. Read the <a href="https://www.who.int/health-topics/sexual-health" target="_blank" rel="noopener noreferrer">WHO sexual health resources</a>.</noscript>', h)
    if not param:
        h = h.replace('[Insert Date]', '3 December 2026')
        h = h.replace('2012', cfg['year'])
        h = re.sub(r'<a\b[^>]*data-ga-event="nav_link_click"[^>]*data-ga-label="Research"[^>]*>[\s\S]*?</a>', '<span class="nav-research-unavailable" role="link" aria-disabled="true">Research</span>', h)
        h = re.sub(r'<a\b[^>]*href="(?:index\.html)?#(?:research-papers|heart-videos)"[^>]*>[\s\S]*?</a>', '', h)
    if filename.endswith('.html'):
        h = page_fonts(h, n)
    write(dest / filename, h)

# Identical footer content; only page-relative home-anchor destinations differ.
home = read(dest / 'index.html')
footer = element(home, r'<footer\b[^>]*>')
for page in ['privacy-policy.html', 'terms-of-service.html', 'myth-busters.html']:
    h = read(dest / page)
    replacement = footer if param else re.sub(r'href="#([^"]+)"', r'href="index.html#\1"', footer)
    h = h.replace(element(h, r'<footer\b[^>]*>'), replacement)
    write(dest / page, h)
print('Built', dest)
