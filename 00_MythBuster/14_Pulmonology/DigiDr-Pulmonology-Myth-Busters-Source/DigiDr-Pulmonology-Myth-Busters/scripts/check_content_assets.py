#!/usr/bin/env python3
"""Deterministic source/asset checks. No browser or pixel rendering."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
import hashlib
import json
import re
import subprocess
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parent.parent
data = json.loads((ROOT / 'src/myths.json').read_text())
expected = ['inhalers','preventer','oximeter','vaping','cancer','copd','cough','tb','snoring','oxygen','antibiotics']
checks = []
def check(name, condition):
    assert condition, name
    checks.append({'name':name,'status':'passed'})

check('Exactly 11 distinct topics in the requested editorial order', [m['id'] for m in data] == expected)
check('All myth headlines are statements rather than questions', all('?' not in m['myth'] and m['myth'].endswith('.') for m in data))
required = ['category','myth','hook','factTitle','factExplanation','takeaway','sceneTitle','sceneDescription']
check('Every card has a complete explanation, takeaway and scene caption', all(all(isinstance(m.get(k),str) and m[k].strip() for k in required) for m in data))
authorities = {'www.nhs.uk','www.who.int','www.cdc.gov','www.fda.gov','www.nhlbi.nih.gov','medlineplus.gov','www.nice.org.uk','www.thoracic.org','thoracic.org','site.thoracic.org','ginasthma.org','www.lung.org','www.cancer.gov','www.nci.nih.gov','www.gov.uk','tbcindia.mohfw.gov.in','www.icmr.gov.in','www.health.gov.au','www.lungfoundation.com.au','lungfoundation.com.au'}
check('Every linked source uses HTTPS on an authoritative medical domain', all(urlparse(s['url']).scheme=='https' and urlparse(s['url']).netloc in authorities for m in data for s in m['sources']))
check('Primary sources are included in the visible source list', all(m['source'] in m['sources'] for m in data))
oximeter = next(m for m in data if m['id']=='oximeter')
preventer = next(m for m in data if m['id']=='preventer')
oxygen = next(m for m in data if m['id']=='oxygen')
check('Oximeter card has visible urgent breathing guidance', oximeter.get('careLevel')=='urgent' and bool(re.search(r'urgent|emergency|immediate',oximeter.get('careNote',''),re.I)))
check('Asthma and oxygen care remain tied to an individual prescribed plan', all(re.search(r'plan|prescrib|clinician|doctor',m['takeaway']+' '+m['factExplanation'],re.I) for m in [preventer,oxygen]))
patient_text=' '.join(' '.join(str(m.get(k,'')) for k in required+['careNote']) for m in data)
check('No diagnostic breath-holding task or numerical oxygen target is supplied', not re.search(r'hold (?:your |the )?breath for|breath.hold(?:ing)? (?:test|challenge)',patient_text,re.I) and not re.search(r'\d+\s*%',oximeter['factExplanation']+' '+oximeter['takeaway']+' '+oxygen['factExplanation']+' '+oxygen['takeaway']))


js = r'''
const fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(process.argv[1],'utf8').replace(/\bexport\s+(?=(?:const|function|let|class)\b)/g,'');
const ids=JSON.parse(process.argv[2]);
const out=vm.runInNewContext(src+';({scenes:'+JSON.stringify(ids)+'.flatMap(id=>[sceneFor(id,false),sceneFor(id,true)]),logos:[logoLungs(),logoLungs({decorative:false})],css:sceneCSS})');
process.stdout.write(JSON.stringify(out));
'''
art = json.loads(subprocess.run(['node','-e',js,str(ROOT/'src/art.js'),json.dumps(expected)],check=True,text=True,capture_output=True).stdout)
all_ids = []
for markup in art['scenes'] + art['logos']:
    node=ET.fromstring(markup)
    assert node.tag.endswith('svg') and node.attrib.get('viewBox')
    local_ids={el.attrib['id'] for el in node.iter() if 'id' in el.attrib}
    all_ids.extend(local_ids)
    for el in node.iter():
        for key,val in el.attrib.items():
            assert not key.lower().startswith('on')
            if key.endswith('href'): assert not val.startswith(('http:','https:','javascript:'))
        if 'aria-labelledby' in el.attrib:
            assert set(el.attrib['aria-labelledby'].split()) <= local_ids
check('All 22 scene states and both logo modes are valid self-contained SVG', len(art['scenes'])==22 and len(art['logos'])==2)
check('SVG accessible identifiers do not collide', len(all_ids)==len(set(all_ids)))
def normalize(markup):
    return re.sub(r'(?:id|aria-labelledby|data-state)="[^"]*"','',markup)
check('Each scene has distinct myth and answer markup', all(normalize(art['scenes'][i])!=normalize(art['scenes'][i+1]) for i in range(0,22,2)))
check('SVG motion is opt-in and reduced-motion aware', '[data-motion="on"]' in art['css'] and '[data-motion="off"]' in art['css'] and 'prefers-reduced-motion' in art['css'])

bundle=(ROOT/'dist/digidr-pulmonology-myths.js').read_text()
check('No stale specialty labels in the runtime bundle', all(t not in bundle.lower() for t in ['cardiology','general heart-health','digidr-heart-myths','logoheart','homeopathy','dental myth','ophthalmology','retinal','cataract','logoeye','gastroenterology','logogut','gut myths','digestive health','psychiatry','logobrain','schizophrenia','mental health myths']))
check('Default component has no network submission or tracking calls', not re.search(r'\bfetch\s*\(|sendBeacon\s*\(|XMLHttpRequest',bundle))
check('Built component includes the exact current content', all(m['myth'] in bundle and m['factTitle'] in bundle for m in data))

class Page(HTMLParser):
    def __init__(self,text):
        super().__init__(); self.runtime=[]; self.widgets=0; self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='digidr-pulmonology-myths': self.widgets+=1
        if tag=='script' and a.get('src'):self.runtime.append(a['src'])
        if tag=='link' and a.get('rel')=='stylesheet':self.runtime.append(a['href'])
        if tag=='img' and a.get('src'):self.runtime.append(a['src'])
standalone=Page((ROOT/'dist/DigiDr-Pulmonology-Myth-Busters.html').read_text())
check('Standalone HTML has one widget and no external runtime files', standalone.widgets==1 and not standalone.runtime)
for filename in ['index.html','embed-example.html']:
    page=Page((ROOT/'dist'/filename).read_text())
    check(filename+' uses one widget and existing local runtime assets', page.widgets==1 and all(not urlparse(ref).scheme and (ROOT/'dist'/ref).is_file() for ref in page.runtime))
with zipfile.ZipFile(ROOT/'dist/DigiDr-Pulmonology-Myth-Busters-Source.zip') as package:
    check('Source ZIP passes integrity check', package.testzip() is None)
    check('Portable package excludes Git and hosting identity', not any('/.git/' in n or '/.openai/' in n for n in package.namelist()))
report={'scope':'Source, content, build, SVG XML and archive checks. No rendering or browser validation.','passed':len(checks),'failed':0,'checks':checks,'bundle_sha256':hashlib.sha256(bundle.encode()).hexdigest()}
(ROOT/'qa/content-assets-results.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'passed':len(checks),'failed':0,'svg_documents':24,'scope':report['scope']}))
