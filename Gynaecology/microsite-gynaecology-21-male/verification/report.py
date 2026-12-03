from pathlib import Path
import hashlib, json, re, sys

n = int(sys.argv[1]) if len(sys.argv)>1 else 21
root=Path.cwd();source=root/f'Gynaecology/microsite-gynaecology-{n}-male'
c=json.loads((source/'verification/design.json').read_text(encoding='utf-8'))
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
for param in [False,True]:
    site=Path(str(source)+('-param' if param else ''))
    ref=root/('Gastroenterology/microsite-gastroenterology-23-male'+('-param' if param else ''))
    for f in ['script/index.js','script/banner-module.js','script/profile-share.js']:
        assert sha(site/f)==sha(ref/f),f
    assert (site/'script/chatbot.js').read_text(encoding='utf-8') == (ref/'script/chatbot.js').read_text(encoding='utf-8').replace('gastroenterology consultations', 'gynaecology consultations')
    reports=[]
    for f in sorted((site/'verification').glob('browser-*.json')):
        data=json.loads(f.read_text(encoding='utf-8'));reports.append((f.name,data))
    failures=[(f,r) for f,d in reports for r in d['results'] if r['status']=='FAIL']
    assert not failures,failures
    total=sum(len(d['results']) for _,d in reports)
    colour_pairs=[('#332a28','#fcf9f5'),('#5b4a43','#fcf9f5'),('#ffffff','#593b35'),('#ffffff','#8b402f')] if n==21 else [('#182a37','#f5f8fa'),('#405561','#f5f8fa'),('#ffffff','#154a62'),('#ffffff','#255ab0')]
    def lum(h):
        v=[int(h[i:i+2],16)/255 for i in [1,3,5]];v=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v];return sum(x*y for x,y in zip(v,[.2126,.7152,.0722]))
    contrast=[(a,b,round((max(lum(a),lum(b))+.05)/(min(lum(a),lum(b))+.05),2)) for a,b in colour_pairs]
    assert all(v>=4.5 for _,_,v in contrast)
    design=('Warm limestone, terracotta and deep brown; Cormorant Garamond with DM Sans. A centred name spans a three-part profile: facts, oval portrait and a separate statistics column. Fine botanical linework surrounds the oval without crossing the face.' if n==21 else 'Cool porcelain, petrol blue and cobalt; Outfit with Manrope. An asymmetric two-part hero sets the profile beside a faceted octagonal portrait; a horizontal statistics bar anchors the composition. Architectural linework and stepped clinical panels establish a different visual rhythm.')
    compare=('Hero: the reference Gynaecology 14 puts its portrait at one side of a conventional two-column profile; 21 uses a full-width masthead and separate facts/portrait/stats columns. Services: two ruled columns replace the reference three-card grid. Visit preparation: a dark reading panel with a compact illustration and stacked notes replaces the large image-led philosophy and separate journey.' if n==21 else 'Hero: 21 uses a centred masthead and oval in three columns; 22 uses an offset profile block, faceted portrait and a separate horizontal stat strip. About: an image column and bordered biography panel replace the open text/photograph treatment. Services: a dark asymmetric section with stepped cards replaces 21\'s light ruled list. Visit preparation uses three horizontal note panels below the heading instead of a split dark reading panel.')
    text=f'''Gynaecology {n} male {'parameterized template' if param else 'source'} — verification report
Date: 3 December 2026. Browser: Google Chrome, headless Playwright.

Design brief
Audience: patients arranging gynaecology consultations and preparing questions for the doctor.
{design}
The source is an illustrative profile for Dr. {c['doctor']}; credentials, year and practice details are demonstration data. No deployed practice IDs are invented.

Design research and comparison (D1–D6)
https://www.aman.com/resorts/amangiri — viewed 3 December 2026, desktop and phone. Adapted quiet surface contrast, controlled image framing and a clearly visible appointment action. The reference's hero video did not load in the captured phone view; its text hierarchy and mobile reservation control were visible.
https://stripe.press/ — viewed 3 December 2026, desktop and phone. Adapted deliberate relationships between headings, metadata and imagery, using the prescribed medical-site type sizes.
https://themodernhouse.com/ — content inspected through web reader; direct browser was stopped by a security challenge. This was not counted as a successful visual reference.
Reference captures and availability details: {'verification/' if n==21 and not param else '../microsite-gynaecology-21-male/verification/'}reference-*.jpg and design-reference-evidence.json.
{compare}
The Myth Busters deck and publication/video component structures are intentionally preserved. Shared component reuse is not claimed as a new design.
Desktop/phone evidence: verification/index-1440.jpg and index-375.jpg; six-width captures cover 320, 375, 768, 1024, 1440 and 1900px. Comparison: ../microsite-gynaecology-21-male/verification/comparison-gynaecology-14-*.jpg and the two new sites' matching views.

Implementation and verification
{total} recorded browser checks pass across {len(reports)} browser reports.
Every page has matching footer content and practice identity. Home anchors resolve from secondary pages; source navigation uses .html and templates use the slug routes.
The source and rendered template retain the same composition, local assets, portrait ownership and shared behavior.
Shared booking, banner and profile-share scripts are byte-for-byte copies of the corresponding established Gastroenterology 23 integration. The chatbot differs only in its specialty greeting. Appointment logic was not rewritten.
Online and offline booking: validation, available-date/slot fixtures, consent scroll gate, submission and confirmation were exercised. Source tests inject a synthetic doctor ID only in the test server's response.
Facebook inactive/populated states, banner disabled/active/future/expired states, chat reply, gallery keyboard navigation, optional research/video data, escaped FAQs, long names and missing contact/fellowship states were checked with fixtures.
Myth Busters: all 11 answers and evidence links, voting, saved questions after reload, all six page widths, invitation trigger, bottom attachment, hover/focus, dismissal and mobile navigation were exercised. The approved Gynaecology catalogue and layout are preserved with token-based colours.
Typography measurements: verification/browser-typography.json in the rendered template; the 0.855 scale is checked at audit widths and immediately around breakpoints. Legal h1 scope was corrected after the initial check and reverified.
Accessibility: automated WCAG A/AA checks and keyboard interactions are recorded in the browser reports. These are local checks, not an accessibility certification.
Palette contrast pairs (foreground/background/ratio): {contrast}.

Detailed evidence
'''
    for file,data in reports:
        text+=f'\nverification/{file}\n'
        for row in data['results']:
            text+=f"  {row['status']} | {row['check']}\n"
    text+='''
Limits and deployment configuration
All appointment writes, chat replies, visitor counts and Facebook SDK/feed responses were intercepted by QA. No appointment was sent to a real practice. Live API availability, real doctor scheduling, provider delivery, operating-system share sheets and physical on-screen keyboards are not verified by these desktop browser runs. Reduced viewport and landscape simulations were tested.
Configure real doctor, contact, booking and analytics values and upload the template's static images to the slug asset bucket before deployment. Source records are illustrative; templates retain the backend placeholders and availability flags. No publishing, commit or push was performed.
Lighthouse and physical-device testing were not run.
'''
    (site/'verification-report.txt').write_text(text,encoding='utf-8')
    print(site.name,total,'PASS checks')
