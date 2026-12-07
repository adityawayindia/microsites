const parameterizedFolder = require('./parameterized-folder.cjs');
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=path.resolve('artifacts/dentist-35-38-v4');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const stat=read('static-audit.json');assert(stat.every(x=>x.status==='PASS'));
const summary={date:'2026-12-04',staticChecks:stat.length,sites:[],extraChecks:[]};
for(const n of [35,36,37,38])for(const kind of ['base','param']){
 const folder=n+'-'+kind,scopes=['refine','assets','visual','depth'];
 const reports=scopes.map(scope=>({scope,...read(folder+'/browser-'+scope+'.json')}));
 const failures=reports.flatMap(r=>r.results.filter(x=>x.status!=='PASS').map(x=>({scope:r.scope,...x})));assert.equal(failures.length,0,JSON.stringify({folder,failures}));
 const axe=read(folder+'/refine-a11y.json');assert(axe.every(x=>!x.violations.length));
 summary.sites.push({folder,scopes,checks:reports.reduce((s,r)=>s+r.results.length,0),axeScans:axe.length,axeViolations:0});
}
for(const [folder,scope] of [['35-param','stress'],['37-param','typography']]){const report=read(folder+'/browser-'+scope+'.json');assert(report.results.every(x=>x.status==='PASS'));summary.extraChecks.push({folder,scope,checks:report.results.length});}
summary.parity=[];
for(const n of [35,36,37,38]){
 const base=path.join('Dentist',`microsite-dentist-${n}-${n<37?'male':'female'}`);
 for(const file of ['styles/style.css','script/visit-explorer.js','script/site-depth.js','script/header-fit.js','script/digidr-dentist-myths.js']){assert.equal(fs.readFileSync(path.join(base,file),'utf8'),fs.readFileSync(path.join(parameterizedFolder(base),file),'utf8'));summary.parity.push(`${n}: ${file}`);}
 for(const siteFolder of [base, parameterizedFolder(base)])for(const file of ['styles/style.css','styles/legal.css','styles/chatbot.css','index.html','myth-busters.html','privacy-policy.html','terms-of-service.html']){const source=fs.readFileSync(path.join(siteFolder,file),'utf8');assert(!/(?<!sans-)\bserif\b|Georgia|DM Serif/i.test(source),siteFolder+'/'+file);}
}
fs.writeFileSync(path.join(root,'SUMMARY.json'),JSON.stringify(summary,null,2));
const checks=summary.sites.reduce((s,x)=>s+x.checks,0)+summary.extraChecks.reduce((s,x)=>s+x.checks,0),scans=summary.sites.reduce((s,x)=>s+x.axeScans,0);
fs.writeFileSync(path.join(root,'REPORT.md'),`# Dentist 35–38: dimensional materials, motion and balanced composition

Date: 4 December 2026. Eight delivered folders: Dentist 35–38, source and parameterized. This iteration follows [the photographic design report](../dentist-35-38-v2/REPORT.md) and [the interaction/header refinement report](../dentist-35-38-v3/REPORT.md).

## Design decisions

The audience remains patients finding the doctor, learning how to prepare and arranging a consultation. The request was for a livelier, more dimensional experience with sans-serif fonts and a balanced Dentist 35 hero. The four established palettes and layouts remain distinct; materials, illustration and small interactions provide the additional depth.

- **35 — Botanical Gallery:** removed the empty first grid column. Identity and qualifications now start at the left content edge; the larger portrait anchors the right. The original sculptural dental background remains visible between and below them. The contact section gains a restrained photographic background beneath the pale surface.
- **36 — Prism Studio:** keeps the stepped cobalt portrait and editorial biography. The visit illustration sits in a softly angled glass-like frame; the gallery now extends the blue dental still life into its background.
- **37 — Terracotta Salon:** replaces DM Serif Display with Plus Jakarta Sans, retaining DM Sans body text. The faceted portrait remains. About gains a warm photographic backdrop and a raised reading panel; the visit frame uses opposing rounded corners.
- **38 — Iridescent:** keeps Manrope and the circular portrait. The illustration surface combines lilac, cool mist and pearlescent highlights; Contact gains a photographic background behind its existing panels.

The material reference is [Apple AirPods Pro](https://www.apple.com/airpods-pro/), revisited on 4 December 2026; desktop/phone visual reference captures from the same date remain in ../dentist-35-38-v2/references/. The adapted ideas are clear object silhouettes, soft reflections, a small number of materials and generous space around the object. No reference-site assets were copied. Existing local dental WebP images are reused; the new infographic artwork is original inline SVG code.

## Illustration and interaction

All three preparation stages now use coordinated dimensional artwork: a bevelled clipboard and metallic pen; an enamel tooth and reflective dental mirror; and a raised calendar with a glossy confirmation badge. Gradient materials, edge thickness, contact shadows, specular highlights and platforms create the 3D-like appearance. This is lightweight SVG/CSS artwork, not a WebGL model.

Selecting Prepare, Discuss or Plan changes the artwork and highlights its original advice. Short entrances, drawn check marks and floating-tool motion run once; Replay animation repeats the selected scene. Motion stops and Replay is disabled when reduced motion is requested. Original advice remains visible, and the original static illustration remains the no-JavaScript fallback.

Service cards respond to fine-pointer movement with a restrained tilt and light reflection. Cards, gallery imagery and supporting images have finite entrance motion. Touch layouts do not receive pointer tilting. Content is visible before enhancement, and no scroll hijacking or continuous animation is required to read it.

## Fonts

| Site | Heading | Body |
|---|---|---|
| 35 | Outfit | Inter |
| 36 | Sora | Inter |
| 37 | Plus Jakarta Sans | DM Sans |
| 38 | Manrope | Manrope |

All fonts load through the official Google Fonts CDN. Font Awesome remains on its pinned CDN. No font binaries or font libraries were added. Source scanning found no serif family references in the four page types and home/legal/chat styles across all eight folders. Actual font faces and icon files were checked on all four page types from the local browser origin. The .855 type scale remains intact; the new heading family was additionally checked against the responsive typography measurements.

## Verification

${stat.length} static preservation/contrast assertions, ${checks} selected browser checks and ${summary.parity.length} source/template file comparisons passed. ${scans} automated WCAG A/AA scans reported zero violations. Automated scans do not constitute complete accessibility certification.

- Header/menu, portrait and control geometry tested at 15 widths from 320 through 1900px. Content-aware header sizing and the previous Myth Busters wordmark fix remain active.
- Myth Busters title tested at 14 widths, including animated-letter bounds on phones and desktop.
- Three infographic states, replay, keyboard selection, stable figure height, animation completion, reduced motion and no-JavaScript fallback checked on all eight sites.
- New SVG scenes, gradient definitions, pointer response and reduced-motion cancellation checked. Dentist 35's identity is asserted against the left content edge and its portrait against the right half.
- Dentist 35 parameterized stress tests cover long hero/header data, empty credentials and address, independent contact availability, odd service/gallery counts and optional-section absence. Dentist 37's new font receives the computed typography suite.
- Section screenshots at 375, 768 and 1440px cover Hero, About, Services, visit preparation, Contact, Gallery, FAQ and footer. Desktop and phone examples of the changed areas were visually reviewed; the screenshots and automated geometry supplement one another.
- Shared booking, chat, analytics, legal wording and template vocabulary remain preserved. Source/template CSS and all shared/new scripts match. No unexpected browser errors or missing assets occurred in the selected final runs.

SUMMARY.json lists selected scopes. N-base/ and N-param/ contain browser reports, accessibility scans, final section crops and interaction screenshots. Initial motion-test failures came from reading the disabled state before the browser delivered its media-query change event; the final test waits for that event-driven state. No product workaround was needed.

Reproduce with scripts/dentist-35-38/build.cjs, prepare-qa.cjs, run-qa.cjs refine/polish/depth, the targeted stress/typography commands, static-audit.cjs and finalize-v4.cjs.

## Limits

Verification used local Chrome with synthetic API fixtures and real CDN font files. Physical phones, native keyboards, Safari/Firefox and production-origin caching were not verified. No real patient bookings or messages were sent, and no Lighthouse or field-performance score is claimed. The finite SVG/CSS effects add no external 3D runtime. Changes are local and have not been pushed or deployed.
`);
console.log(JSON.stringify({staticChecks:stat.length,browserChecks:checks,parityChecks:summary.parity.length,axeScans:scans}));
