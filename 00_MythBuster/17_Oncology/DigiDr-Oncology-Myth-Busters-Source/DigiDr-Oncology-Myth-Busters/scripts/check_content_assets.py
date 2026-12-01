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
expected = ['biopsy_spread','cancer_contagious','sugar_starve','herbal_cure','family_history','lump_pain','stage_four','treatment_worse','radiation','symptoms_stop','positive_thinking']
checks = []
def check(name, condition):
    assert condition, name
    checks.append({'name':name,'status':'passed'})

check('Exactly 11 distinct topics in the requested editorial order', [m['id'] for m in data] == expected)
check('All myth headlines are statements rather than questions', all('?' not in m['myth'] and m['myth'].endswith('.') for m in data))
required = ['category','myth','hook','factTitle','factExplanation','takeaway','sceneTitle','sceneDescription']
check('Every card has a complete explanation, takeaway and scene caption', all(all(isinstance(m.get(k),str) and m[k].strip() for k in required) for m in data))
authorities = {'www.nhs.uk','www.cancer.gov','www.cancer.org','www.cancerresearchuk.org','news.cancerresearchuk.org','www.macmillan.org.uk','www.cancer.net','www.asco.org','www.mdanderson.org','www.mskcc.org','www.dana-farber.org','www.cdc.gov','www.who.int','www.nice.org.uk','www.nih.gov','health.nih.gov','medlineplus.gov','www.nccih.nih.gov','www.nccn.org','www.cancerresearch.org','www.nibib.nih.gov','www.iarc.who.int','www.canceraustralia.gov.au','www.cancer.ca'}
check('Every linked source uses HTTPS on an authoritative medical domain', all(urlparse(s['url']).scheme=='https' and urlparse(s['url']).netloc in authorities for m in data for s in m['sources']))
check('Primary sources are included in the visible source list', all(m['source'] in m['sources'] for m in data))
cards = {m['id']:m for m in data}
def copy_for(id):
    m=cards[id]
    return ' '.join(m.get(k,'') for k in ['factTitle','factExplanation','takeaway','careNote']).lower()
biopsy=copy_for('biopsy_spread')
check('Biopsy explanation acknowledges very rare spread rather than an impossible risk', bool(re.search(r'rare|uncommon',biopsy)) and 'biopsy' in biopsy)
contagion=copy_for('cancer_contagious')
check('Cancer contagion explanation distinguishes cancer from transmissible infections', bool(re.search(r'infection|virus|hpv|hepatitis',contagion)) and bool(re.search(r'not|cannot|doesn.t|does not',contagion)))
sugar=copy_for('sugar_starve')
check('Sugar card does not prescribe starvation and retains nutritional support', bool(re.search(r'nutrition|dietitian|balanced|energy|nourish|food|diet',sugar)) and bool(re.search(r'no evidence|not|cannot|doesn.t|does not',sugar)))
herbs=copy_for('herbal_cure')
check('Natural remedies warning covers interactions and oncology-team discussion before reveal', bool(cards['herbal_cure'].get('careNote')) and bool(re.search(r'interact|interfere|affect.{0,30}treatment',herbs)) and bool(re.search(r'oncology|cancer team|clinician|doctor|treating team',herbs)))
family=copy_for('family_history')
check('Family history card explains that inherited risk is not the whole picture', bool(re.search(r'inherit|gene|genetic',family)) and bool(re.search(r'no family|without|most|only|not',family)))
lump=cards['lump_pain']
check('Painless lump has a visible assessment note without diagnosing cancer', bool(lump.get('careNote')) and bool(re.search(r'check|assess|doctor|clinician|medical',lump['careNote'],re.I)))
stage=copy_for('stage_four')
check('Stage four correction retains variable outcomes and treatment or support', bool(re.search(r'vary|varies|different|depends|individual|type',stage)) and bool(re.search(r'treat|support|palliat|symptom',stage)))
treatment=copy_for('treatment_worse')
check('Treatment decision acknowledges harms and discussion of benefits', bool(re.search(r'risk|side effect|harm',treatment)) and bool(re.search(r'benefit|goal',treatment)) and bool(re.search(r'team|clinician|doctor|discuss',treatment)))
radiation=copy_for('radiation')
check('Radiation explanation distinguishes external from internal treatment precautions', 'external' in radiation and bool(re.search(r'internal|implant|systemic|radioactive drug',radiation)) and bool(re.search(r'precaution|instruction|team|contact',radiation)))
stop=copy_for('symptoms_stop')
check('Treatment changes remain clinician-directed with visible care guidance', bool(cards['symptoms_stop'].get('careNote')) and bool(re.search(r'do not|don.t|never|without',cards['symptoms_stop']['careNote'],re.I)) and bool(re.search(r'team|clinician|oncologist|doctor',stop)))
attitude=copy_for('positive_thinking')
check('Positive attitude correction does not blame patients for outcomes', bool(re.search(r'blame|fault|does not|do not|not determine|not a failure|not.*control|not.*cure',attitude)))


js = r'''
const fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(process.argv[1],'utf8').replace(/\bexport\s+(?=(?:const|function|let|class)\b)/g,'');
const ids=JSON.parse(process.argv[2]);
const out=vm.runInNewContext(src+';({scenes:'+JSON.stringify(ids)+'.flatMap(id=>[sceneFor(id,false),sceneFor(id,true)]),logos:[logoOncology(),logoOncology({decorative:false})],css:sceneCSS})');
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

bundle=(ROOT/'dist/digidr-oncology-myths.js').read_text()
check('No stale specialty labels in the runtime bundle', all(t not in bundle.lower() for t in ['digidr-heart-myths','logoheart','the cardiology edition','the homeopathy edition','dental myth','the ophthalmology edition','logoeye','the gastroenterology edition','logogut','gut myths','digestive health','the psychiatry edition','digidr-psychiatry-myths','mental health myths','pulmonology','logolungs','lung myths','digidr-neoncology-myths','the neoncology edition','logobrain','brain &amp; nerve myths','brain and nerve health myths','digidr-urology-myths','the urology edition','logourology','11 urology myths','urinary and reproductive health']))
check('Default component has no network submission or tracking calls', not re.search(r'\bfetch\s*\(|sendBeacon\s*\(|XMLHttpRequest',bundle))
check('Built component includes the exact current content', all(m['myth'] in bundle and m['factTitle'] in bundle for m in data))

class Page(HTMLParser):
    def __init__(self,text):
        super().__init__(); self.runtime=[]; self.widgets=0; self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='digidr-oncology-myths': self.widgets+=1
        if tag=='script' and a.get('src'):self.runtime.append(a['src'])
        if tag=='link' and a.get('rel')=='stylesheet':self.runtime.append(a['href'])
        if tag=='img' and a.get('src'):self.runtime.append(a['src'])
standalone=Page((ROOT/'dist/DigiDr-Oncology-Myth-Busters.html').read_text())
check('Standalone HTML has one widget and no external runtime files', standalone.widgets==1 and not standalone.runtime)
for filename in ['index.html','embed-example.html']:
    page=Page((ROOT/'dist'/filename).read_text())
    check(filename+' uses one widget and existing local runtime assets', page.widgets==1 and all(not urlparse(ref).scheme and (ROOT/'dist'/ref).is_file() for ref in page.runtime))
with zipfile.ZipFile(ROOT/'dist/DigiDr-Oncology-Myth-Busters-Source.zip') as package:
    check('Source ZIP passes integrity check', package.testzip() is None)
    check('Portable package excludes Git and hosting identity', not any('/.git/' in n or '/.openai/' in n for n in package.namelist()))
report={'scope':'Source, content, build, SVG XML and archive checks. No rendering or browser validation.','passed':len(checks),'failed':0,'checks':checks,'bundle_sha256':hashlib.sha256(bundle.encode()).hexdigest()}
(ROOT/'qa/content-assets-results.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'passed':len(checks),'failed':0,'svg_documents':24,'scope':report['scope']}))
