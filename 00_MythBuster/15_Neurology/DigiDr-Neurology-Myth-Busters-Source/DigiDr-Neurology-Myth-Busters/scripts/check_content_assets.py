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
expected = ['stroke_age','tia','seizure_first_aid','seizure_types','epilepsy_medicines','migraine','scans','dementia','parkinsons','ms','neuropathy']
checks = []
def check(name, condition):
    assert condition, name
    checks.append({'name':name,'status':'passed'})

check('Exactly 11 distinct topics in the requested editorial order', [m['id'] for m in data] == expected)
check('All myth headlines are statements rather than questions', all('?' not in m['myth'] and m['myth'].endswith('.') for m in data))
required = ['category','myth','hook','factTitle','factExplanation','takeaway','sceneTitle','sceneDescription']
check('Every card has a complete explanation, takeaway and scene caption', all(all(isinstance(m.get(k),str) and m[k].strip() for k in required) for m in data))
authorities = {'www.nhs.uk','www.who.int','www.cdc.gov','www.fda.gov','www.ninds.nih.gov','www.nia.nih.gov','www.nih.gov','health.nih.gov','medlineplus.gov','www.nice.org.uk','americanmigrainefoundation.org','americanheadachesociety.org','www.epilepsy.com','www.stroke.org','www.heart.org','www.parkinson.org','www.nationalmssociety.org','www.mssociety.org.uk','mstrust.org.uk','www.icmr.gov.in','www.gov.uk'}
check('Every linked source uses HTTPS on an authoritative medical domain', all(urlparse(s['url']).scheme=='https' and urlparse(s['url']).netloc in authorities for m in data for s in m['sources']))
check('Primary sources are included in the visible source list', all(m['source'] in m['sources'] for m in data))
tia = next(m for m in data if m['id']=='tia')
first_aid = next(m for m in data if m['id']=='seizure_first_aid')
medicines = next(m for m in data if m['id']=='epilepsy_medicines')
check('TIA card has visible urgent care guidance even when symptoms resolve', tia.get('careLevel')=='urgent' and bool(re.search(r'urgent|emergency|immediate',tia.get('careNote',''),re.I)) and bool(re.search(r'even if|disappear|resolv|go away|stop',tia.get('careNote','')+' '+tia['factExplanation'],re.I)))
first_aid_note = first_aid.get('careNote','')
check('Seizure first aid explicitly warns against mouth objects and restraint before reveal', bool(re.search(r'never|do not|don.t',first_aid_note,re.I)) and 'mouth' in first_aid_note.lower() and bool(re.search(r'restrain|hold.{0,30}down',first_aid_note,re.I)))
check('Epilepsy medicine changes remain tied to a clinician plan', bool(medicines.get('careNote')) and bool(re.search(r'prescrib|clinician|doctor|neurologist|specialist',medicines['careNote']+' '+medicines['takeaway'],re.I)))


js = r'''
const fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(process.argv[1],'utf8').replace(/\bexport\s+(?=(?:const|function|let|class)\b)/g,'');
const ids=JSON.parse(process.argv[2]);
const out=vm.runInNewContext(src+';({scenes:'+JSON.stringify(ids)+'.flatMap(id=>[sceneFor(id,false),sceneFor(id,true)]),logos:[logoBrain(),logoBrain({decorative:false})],css:sceneCSS})');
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

bundle=(ROOT/'dist/digidr-neurology-myths.js').read_text()
check('No stale specialty labels in the runtime bundle', all(t not in bundle.lower() for t in ['digidr-heart-myths','logoheart','the cardiology edition','the homeopathy edition','dental myth','the ophthalmology edition','logoeye','the gastroenterology edition','logogut','gut myths','digestive health','the psychiatry edition','digidr-psychiatry-myths','mental health myths','pulmonology','logolungs','lung myths']))
check('Default component has no network submission or tracking calls', not re.search(r'\bfetch\s*\(|sendBeacon\s*\(|XMLHttpRequest',bundle))
check('Built component includes the exact current content', all(m['myth'] in bundle and m['factTitle'] in bundle for m in data))

class Page(HTMLParser):
    def __init__(self,text):
        super().__init__(); self.runtime=[]; self.widgets=0; self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='digidr-neurology-myths': self.widgets+=1
        if tag=='script' and a.get('src'):self.runtime.append(a['src'])
        if tag=='link' and a.get('rel')=='stylesheet':self.runtime.append(a['href'])
        if tag=='img' and a.get('src'):self.runtime.append(a['src'])
standalone=Page((ROOT/'dist/DigiDr-Neurology-Myth-Busters.html').read_text())
check('Standalone HTML has one widget and no external runtime files', standalone.widgets==1 and not standalone.runtime)
for filename in ['index.html','embed-example.html']:
    page=Page((ROOT/'dist'/filename).read_text())
    check(filename+' uses one widget and existing local runtime assets', page.widgets==1 and all(not urlparse(ref).scheme and (ROOT/'dist'/ref).is_file() for ref in page.runtime))
with zipfile.ZipFile(ROOT/'dist/DigiDr-Neurology-Myth-Busters-Source.zip') as package:
    check('Source ZIP passes integrity check', package.testzip() is None)
    check('Portable package excludes Git and hosting identity', not any('/.git/' in n or '/.openai/' in n for n in package.namelist()))
report={'scope':'Source, content, build, SVG XML and archive checks. No rendering or browser validation.','passed':len(checks),'failed':0,'checks':checks,'bundle_sha256':hashlib.sha256(bundle.encode()).hexdigest()}
(ROOT/'qa/content-assets-results.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'passed':len(checks),'failed':0,'svg_documents':24,'scope':report['scope']}))
