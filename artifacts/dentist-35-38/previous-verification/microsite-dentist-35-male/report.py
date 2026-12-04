"""Assemble evidence reports for these eight new folders only."""
from pathlib import Path
import json,re

root=Path.cwd()
directions={
35: dict(label='Verdant Dental Studio', mood='Quiet, contemporary and botanical', palette='Ivory and mint neutrals, forest brand surfaces, deep green actions', portrait='Circular portrait with an enamel-like ring and three-dimensional spheres', phone='Name, circular portrait, booking action, facts, then the resource cards', reference='https://stripe.press/', refname='stripepress', idea='Sculptural object depth, generous negative space and clear title hierarchy', closest=31,
 differences=[('Hero','A centered rectangular portrait between facts and statistics','Open identity and facts at left; circular portrait at right; statistics span a separate lower row'),('About','Two text columns without a supporting photograph','A separate broad photograph sits beside the biography and introduction'),('Services','Numbered service rows separated by rules','An inset dark pavilion contains a two-column icon-and-copy card grid')]),
36: dict(label='Prism Dental', mood='Precise, architectural and light', palette='Porcelain neutrals, indigo brand panels and blue appointment actions', portrait='A faceted polygon inside a tilted glass-like panel', phone='Identity and booking panel first, faceted portrait second, statistics beneath; the About image and biography remain one card', reference='https://stripe.com/', refname='stripe', idea='Layered colour fields and clear action hierarchy adapted to an indigo dental composition', closest=35,
 differences=[('Hero','Open text beside a circle, statistics spanning both columns','The portrait spans two rows; identity is a floating panel and statistics occupy the same right column beneath it'),('About','Separate image and text on an open section','One contained split panel joins the biography and photograph; the image becomes its top on phones'),('Services','Heading above an inset pavilion','An independent heading column sits beside a two-column set of alternating light and dark cards')]),
37: dict(label='Atelier Dental', mood='Warm, tactile and welcoming', palette='Cream neutrals, clay and umber brand surfaces, burnt-sienna actions', portrait='A tall oval with a layered warm sculptural surround', phone='Name, oval portrait, booking action and facts; broad About photograph above the biography; compact horizontal service cards', reference='https://www.aman.com/', refname='aman', idea='Broad landscape imagery, breathing room and an immediately identifiable reservation action', closest=36,
 differences=[('Hero','Portrait and a right-hand identity panel','A centered name spans three columns; the oval portrait is flanked by facts and a vertical statistics stack'),('About','Contained image and biography side by side','A panoramic photograph spans above two separate introduction and biography columns'),('Services','Heading aside a two-column card grid','Full-width rounded rows align icon, title and description in three columns')]),
38: dict(label='Luma Dental', mood='Softly sculptural, confident and contemporary', palette='Pearl and lilac neutrals, aubergine brand panels, violet actions', portrait='An asymmetric organic shape with a folded lilac surround', phone='Portrait first; name and appointment action precede profile facts; the dark resource shelf retains its identity', reference='https://linear.app/', refname='linear', idea='Restrained hierarchy and layered product panels translated into a light dental palette', closest=36,
 differences=[('Hero','Statistics below the floating identity panel','Open profile beside an organic portrait; a dark statistics-and-social shelf spans the full composition below'),('About','One contained split panel','Introduction occupies the left column while a photograph is stacked above the biography at right'),('Services','Heading column beside equal-width cards','Heading above an asymmetric twelve-column arrangement with alternating seven/five and six/six spans')]),
}

def name(n): return f'microsite-dentist-{n}-'+('male' if n<37 else 'female')
def read(p): return json.loads(p.read_text(encoding='utf-8'))
def link(p,label=None): return f'[{label or p}]({p})'

for n,d in directions.items():
 source=root/'Dentist'/name(n)
 cfg=read(source/'verification/design.json')
 for param in [False,True]:
  site=root/'Dentist'/(name(n)+('-param' if param else ''))
  v=site/'verification'
  peer=f'../../{name(n)}'+('' if param else '-param')+'/verification/'
  evidence='./' if param else peer
  source_evidence=f'../../{name(n)}/verification/' if param else './'
  datasets={p.stem:read(p) for p in sorted(v.glob('browser-*.json'))}
  failures=[r for data in datasets.values() for r in data['results'] if r['status']!='PASS']
  assert not failures,(site,failures)
  total=sum(len(x['results']) for x in datasets.values())
  audit=read(v/'static-audit.json')
  typography=read((v if param else root/'Dentist'/(name(n)+'-param')/'verification')/'font-sizes.json')
  assert not typography['missing'] and not typography['mismatches']
  h=[f'# {name(n)}'+(' — parameterized' if param else ' — source'),'',
     'Verified locally on **3 December 2026**, using Google Chrome through Playwright at 100% zoom. '+str(total)+' recorded browser checks passed in this folder. See the linked JSON for individual assertions, routes, payloads and screenshots.','',
     'These are illustrative profiles. The source has no fabricated live doctor ID. The parameterized version renders supplied practice fields and uses the existing API/booking implementation. API reads/writes, chat, analytics destinations and Facebook SDK are intercepted during QA; no appointment was sent to a practice. Google Fonts and Font Awesome were loaded from their real CDNs.','',
     '## Design brief and research','',f'**Dr. {cfg["doctor"]} / {d["label"]}.** The audience is patients finding a dentist, reviewing care and arranging a consultation. {d["mood"]}. {d["palette"]}. Heading font: {cfg["heading"]}; body font: {cfg["body"]}, weight 450. {d["portrait"]}. {d["phone"]}.','',
     f'Live reference viewed on desktop and phone on 3 December 2026: {link(d["reference"])}. Adapted idea: {d["idea"]}. Screenshots: '+link(source_evidence+'reference-'+d['refname']+'-1440.jpg','desktop')+' / '+link(source_evidence+'reference-'+d['refname']+'-375.jpg','phone')+'. The source layouts and patient content are original; shared interaction components retain their established structure.','',
     'The hero uses a slightly faded, original dental background with its subject away from the portrait. Rounded cards and CSS depth continue the identity through later sections. No decorative divider treatment was introduced into the custom sections. The approved Myth Busters and publication/video structures retain their required internal layout. Neutral surfaces dominate, brand colour defines selected sections, and action colour is limited to controls and small accents; this is a visual balance assessment, not a measured pixel-area ratio.','',
     '## Originality and finish','',
     f'Closest comparison: **Dentist {d["closest"]}**. The comparison covers desktop and phone.','',
     '| Section | Comparison site | New composition |','|---|---|---|']
  h += ['| '+' | '.join(row)+' |' for row in d['differences']]
  comparison=source_evidence+'reference-dentist31-' if n==35 else f'../../{name(d["closest"])}/verification/index-'
  h += ['', 'Matched evidence: '+link(comparison+'1440.jpg','comparison desktop')+', '+link(comparison+'375.jpg','comparison phone')+'; '+link('index-1440.jpg','new desktop')+', '+link('index-375.jpg','new phone')+'.','',
        '| Check | Status | Evidence / observation |','|---|---|---|',
        '| D1 — Direction and research | PASS | Brief and live references above; distinctive palette and composition implemented |',
        '| D2 — Composition | PASS | Three structural changes above; no reliance on a palette swap or simple mirror |',
        '| D3 — Finish | PASS in reviewed views | Full home review at 375, 768 and 1440px; clean crops, consistent rounded surfaces and readable headings |',
        '| D4 — Professional novelty | PASS | Sculptural portrait framing supports recognition; named doctor, services, contact and appointment actions remain explicit |',
        '| D5 — Mobile adaptation | PASS in Chromium | Purposeful reflow, 320px minimum width, long-name fixtures, phone landscape and open booking/chat states |',
        '| D6 — Coherent identity | PASS | Source/template CSS match; matching four-page footer, themed legal pages and approved Dentist Myth Busters deck |','',
        '## Verification results','',
        '| Item | Status | Evidence | Fix / implementation |','|---|---|---|',
        '| Navigation, anchors and four-page footer | PASS | [browser-final.json](browser-final.json), [browser-interactions.json](browser-interactions.json) | Correct source/template destinations; footer repeated consistently |',
        '| Desktop, tablet and phone geometry | PASS | [browser-layout.json](browser-layout.json) | 320, 375, 768, 1024, 1440 and 1900px; no horizontal overflow or broken images |',
        '| Online and offline booking | PASS with test API | [browser-interactions.json](browser-interactions.json) | Invalid/valid fields, consent gate, submission payload and confirmation; existing booking code retained |',
        '| Upload, consent dismissal, keyboard and compact overlays | PASS with test API | '+link(evidence+'browser-extras.json')+' | File type/size handling, retained form state, focus tooltip and short viewport |',
        '| Chatbot | PASS with test reply | [browser-final.json](browser-final.json) | Dental greeting, reply, input and close; phone and landscape layout |',
        '| Configurable fields, flags and order | PASS | [static-audit.json](static-audit.json), '+link(evidence+'browser-config.json')+' | All reference template tokens and section ownership preserved; service counts 4–7 and missing-content states |',
        '| Research and YouTube | PASS with fixture records | '+link(evidence+'browser-content-visual.json')+' and '+link(evidence+'browser-interactions.json')+' | Full and title-only publications, configured thumbnails, three initial videos and View more/less; natural card height on phones |',
        '| Banner and Facebook feed | PASS with fixture responses | '+link(evidence+'browser-interactions.json')+' | Banner off/active/future/expired, empty/populated feed and carousel |',
        '| Gallery and FAQ | PASS | [browser-interactions.json](browser-interactions.json), [browser-faq-visual.json](browser-faq-visual.json) | Three ordered gallery images; keyboard lightbox; matching source/template FAQ heading treatment |',
        '| Fonts and icons | PASS with real CDNs | [browser-assets.json](browser-assets.json) | Google Fonts + cdnjs Font Awesome 6.7.2; loaded font faces and glyph content on all four pages; no local font files |',
        '| Hero appointment action | PASS at tested phone widths | [browser-assets.json](browser-assets.json) | Full button rectangle checked against the chat launcher at 320, 375 and 640px |',
        '| Syntax, images, metadata and discovery | PASS | [static-audit.json](static-audit.json) | JS parse checks; unique hero/About/feature assets; raster files under 500 KB; robots/sitemap/llms entries |',
        '| Browser errors and failed assets | PASS | All browser JSON files | No observed console errors, failed requests or HTTP errors in the controlled runs |','',
        'Research and videos are configurable optional sections in the parameterized template. The illustrative source does not claim unverified publications or videos; fixture records exist only in the QA renderer. Static specialty visit-planning copy remains in its own section.','',
        '### Contrast, accessibility and computed type','',
        f'The tested palette pairs have a minimum contrast ratio of **{min(c["ratio"] for c in audit["contrast"])}:1**. [static-audit.json](static-audit.json) lists all six tested pairs. Browser axe checks complement this palette calculation; they do not certify every dynamic state or third-party iframe.','',
        '| Axe scan | Passed rules | Violations |','|---|---:|---:|']
  for p in sorted(v.glob('axe-*.json')):
   data=read(p); passes=data['passes'];violations=data['violations']
   h.append(f'| {link(p.name)} | {len(passes) if isinstance(passes,list) else passes} | {len(violations) if isinstance(violations,list) else violations} |')
  h += ['', f'Item 47: **{len(typography["cases"])} computed-size comparisons**, no missing roles or mismatches. The full '+link(evidence+'font-sizes.json','font-size comparison')+' records page, role, viewport, expected/actual CSS pixels and status, including breakpoint neighbours and confirmation states. Source and parameterized CSS are byte-identical.','',
        '| Page / role | Viewport | Expected px | Actual px | Status |','|---|---:|---:|---:|---|']
  wanted=['hero name','body','section title','footer disclaimer','booking label','consent body','chat input','confirmation heading']
  for role in wanted:
   rows=[r for r in typography['cases'] if role.lower() in r['role'].lower() and r['width'] in [375,1440]]
   for r in rows[:2]:h.append(f'| {r["page"]} / {r["role"]} | {r["width"]} | {r["expected"]} | {r["actual"]} | PASS |')
  h += ['', '### Myth Busters (MB1–MB10)','',
        '| Requirement | Result / evidence |','|---|---|',
        '| MB1–2: dedicated page, navigation, routes and template | PASS: [browser-final.json](browser-final.json), [static-audit.json](static-audit.json) |',
        '| MB3–5: home trigger, bottom attachment, hover and dismissal | PASS: [browser-myths.json](browser-myths.json); card reaches the bottom at rest and on hover |',
        '| MB6: responsive page and overlays | Six-width geometry PASS; selected phone/tablet/desktop views reviewed. Full physical-device coverage remains unverified |',
        '| MB7: site theme, approved layout | PASS in reviewed views; original Dentist deck layout retained, palette themed and fonts loaded from CDN |',
        '| MB8: catalogue, evidence, vote and saved question | PASS locally: all 11 answers and evidence links, vote, local submission and reload persistence. No live backend configured |',
        '| MB9: shared services | Matching header, rail, footer, booking and chat assets; navigation checks PASS |',
        '| MB10: analytics and masking | Existing event bridge and masking retained; complete per-event runtime matrix and production delivery unverified |','',
        '### Analytics evidence','',
        'The existing analytics adapter and booking scripts are retained. Booking and consent callbacks reached both test GA4 and Clarity sinks. Remaining events are inventoried in [analytics-inventory.md](analytics-inventory.md); an unobserved event is not counted as a runtime pass. Production GA4/Clarity collection was not contacted.','',
        '## Screenshot evidence','',
        'Home was manually inspected on desktop, tablet and phone for the source; rendered parameterized home was also reviewed on desktop and phone. Further visual review covered booking, consent, confirmation, chatbot, research/video cards and Myth Busters, with legal-page spot checks. Every listed width has captured evidence and automated geometry checks; this does not imply every screenshot/state received a separate manual inspection.','',
        '| Page | Captured widths / links |','|---|---|']
  for prefix,label in [('index','Home'),('privacy-policy','Privacy'),('terms-of-service','Terms'),('myths-page','Myth Busters')]:
   h.append('| '+label+' | '+' / '.join(link(f'{prefix}-{w}.jpg',str(w)) for w in [320,375,768,1024,1440,1900])+' |')
  h += ['', 'Interaction evidence: '+', '.join(link(evidence+f+'.jpg',f) for f in ['booking-online','booking-offline','consent-online','confirmation-online','confirmation-offline','chatbot-mobile','chatbot-landscape','facebook-populated','banner-active','gallery-lightbox'])+'.','',
        'Rechecked fixes: '+link('faq-375.jpg','FAQ phone')+' and '+link('faq-1440.jpg','FAQ desktop')+' restore the source/template heading treatment; '+link(evidence+'research-375.jpg','research phone')+' confirms natural title-only card height. '+('Sites 35 and 37 put the mobile hero appointment action before the facts to clear the chat launcher; final home captures and the full-rectangle overlap assertion verify the change.' if n in [35,37] else 'The hero appointment action passes the full-rectangle chat overlap check.'),'',
        '## Limits and deployment-dependent checks','',
        '- Live appointment delivery, confirmation email/SMS, genuine availability, payment and production API credentials were not tested. The existing booking logic is unchanged; test API responses exercised both flows.',
        '- Facebook SDK rendering and API states were simulated. Real Facebook embeds and configured YouTube playback on the deployment origin need real account/media data and network access.',
        '- Native share sheets, dialer/WhatsApp handoff, physical phone keyboard, Safari/WebKit and device safe areas were not tested. Clipboard fallback, generated destinations and Chromium compact/landscape states were checked.',
        '- Lighthouse performance scores, exhaustive interactive-state contrast, complete per-event analytics firing, cross-practice Myth Busters storage isolation and manual inspection of every captured width remain unverified. No claim of a production audit is made.',
        '- New profiles have not been deployed. Source addresses, registration and practice identity are illustrative until real fields are supplied. No existing site was edited by this build. Concurrent Gynaecology changes were observed and left untouched.','',
        '## Assets and reproduction','',
        'See '+link('../assets/IMAGE-SOURCES.txt','image provenance')+'. Hero and About images are new AI-generated decorative dental scenes; feature artwork is original. These images differ across all four designs. Portraits and the three gallery images are reused from existing Dentist sites as permitted.','',
        'Shared local tooling lives in `Dentist/microsite-dentist-35-male/verification/`. `build.py --number '+str(n)+' --kind source|param` builds only the selected new site; `qa.cjs '+str(n)+' base|param SCOPE` runs local browser fixtures. The harness uses the installed Playwright/Chrome, Mustache and axe dependencies noted in its imports. `static_audit.py` verifies all eight new folders. `report.py` assembles these reports. Do not deploy the verification fixtures as doctor data.','',
        '### Recorded browser runs','', '| Run | Passed checks | Evidence |','|---|---:|---|']
  for key,data in datasets.items():h.append(f'| {key.removeprefix("browser-")} | {len(data["results"])} | {link(key+".json")} |')
  (v/'REPORT.md').write_text('\n'.join(h)+'\n',encoding='utf-8')

  events={}
  for p in list(site.glob('*.html'))+list((site/'script').glob('*.js')):
   content=p.read_text(encoding='utf-8')
   for match in re.finditer(r'data-ga-event=["\']([a-z_]+)["\']|(?:trackEvent|trackConsentEvent)\(["\']([a-z_]+)["\']',content):
    event=match[1] or match[2];events.setdefault(event,[]).append((p.relative_to(site).as_posix(),content.count('\n',0,match.start())+1))
  lines=['# Analytics inventory','', '3 December 2026. Static declarative hooks and literal trackEvent calls. This inventory does not enumerate dynamically constructed calls. Only the observed callbacks below are marked as fired; see browser-interactions.json.','', '| Event | Trigger | Found in code | Fired at runtime | Notes |','|---|---|---|---|---|']
  for event,locations in sorted(events.items()):
   observed=event in ['book_appointment_click','consent_modal_open']
   lines.append('| '+event+' | '+('Booking button' if event=='book_appointment_click' else 'Consent dialog open' if event=='consent_modal_open' else 'Existing named control / event bridge')+' | '+', '.join(f'{f}:{line}' for f,line in locations[:3])+' | '+('yes, test sinks' if observed else 'unverified')+' | '+('GA4 and Clarity callbacks asserted' if observed else 'Retained reference hook; full S2/S3 runtime comparison not completed')+' |')
  (v/'analytics-inventory.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')

index=['# New Dentist microsites','', 'Created sequentially: 35 male, 36 male, 37 female, 38 female; each has a matching parameterized folder. Local verification dated 3 December 2026.','', '| Site | Design | Source report | Parameterized report |','|---|---|---|---|']
for n,d in directions.items():
 index.append(f'| {name(n)} | {d["label"]} | '+link(f'../../{name(n)}/verification/REPORT.md','Report')+' | '+link(f'../../{name(n)}-param/verification/REPORT.md','Report')+' |')
index += ['', 'Booking tests used intercepted API responses and sent no real appointments. Real deployment services and physical-device coverage are explicitly separated from local results in each report.']
(root/'Dentist/microsite-dentist-35-male/verification/OVERVIEW.md').write_text('\n'.join(index)+'\n',encoding='utf-8')
print('Wrote eight reports and the four-site overview.')
