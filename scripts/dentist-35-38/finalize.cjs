const parameterizedFolder = require('./parameterized-folder.cjs');
const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.resolve('artifacts/dentist-35-38'),read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const stat=read('static-audit.json'),summary={date:'2026-12-04',staticChecks:stat.length,sites:[],limitations:['Local synthetic API fixtures; no production booking or delivery test.','CDN fonts loaded from localhost; production-origin CORS, storage assets and cache behavior still require deployment checks.','Headless Chrome responsive viewports; no physical phone keyboard, native share sheet, Safari, Firefox or actual browser zoom test.','No Lighthouse score or field performance measurement.']};
assert(stat.every(r=>r.status==='PASS'));
for(const n of [35,36,37,38])for(const kind of ['base','param']){
 const folder=n+'-'+kind,scopes=kind==='base'?['interactions','typography','assets','myths','review','bio','visual']:['all','typography','assets','myths','review','extras','config','bio','visual'];
 const reports=scopes.map(scope=>({scope,...read(folder+'/browser-'+scope+'.json')}));
 const fails=reports.flatMap(r=>r.results.filter(x=>x.status!=='PASS').map(x=>({scope:r.scope,...x})));assert(!fails.length,JSON.stringify(fails));
 const fonts=read(folder+'/font-sizes.json'),axe=read(folder+'/a11y-states.json');assert(!fonts.mismatches.length);assert(axe.every(r=>!r.violations.length));
 const site='microsite-dentist-'+n+'-'+(n<37?'male':'female');
 const source=path.join('Dentist',site);
 assert(!fs.existsSync(path.join(kind==='param' ? parameterizedFolder(source) : source,'verification')));
 summary.sites.push({folder,scopes,checks:reports.reduce((s,r)=>s+r.results.length,0),fontMeasurements:fonts.cases.length,fontMismatches:fonts.mismatches.length,axeStates:axe.length,axeViolations:axe.reduce((s,r)=>s+r.violations.length,0),pageViewportCaptures:24,verificationFolderAbsent:true});
}
fs.writeFileSync(path.join(root,'SUMMARY.json'),JSON.stringify(summary,null,2));
let report=fs.readFileSync(path.join(root,'REPORT.md'),'utf8').replace('Cookie dialog capture will be supplemented with unobscured views.','Unobscured desktop and phone views are recorded in `references/aman-top-*` and `references/aman-content-*`.');
report=report.split(/## Verification (?:status|results)/)[0];
report+=`## Verification results

Local implementation and verification completed on 4 December 2026. All ${stat.length} static assertions and ${summary.sites.reduce((s,r)=>s+r.checks,0)} selected browser checks passed. All ${summary.sites.reduce((s,r)=>s+r.fontMeasurements,0)} computed font measurements matched their expected sizes. The ${summary.sites.reduce((s,r)=>s+r.axeStates,0)} axe WCAG A/AA scans reported zero violations. These are automated results, not a claim of complete accessibility certification.

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| D1: Practice brief and live research | Pass | Design briefs and dated Apple, Stripe Press and Aman captures above | Four practice-specific visual directions |
| D2: Three structural departures | Pass | Hero/About/Services comparison table; before captures and final page captures | New hero, biography and service compositions for every variant |
| D3: Whole-page finish | Pass | Hero, About, Services, visit preparation, Contact, Gallery, FAQ and footer reviewed across all four themes | Removed generic decorative sculptures; carried each identity into supporting sections |
| D4: Phone and tablet composition | Pass in Chrome | Final home captures at 320, 375, 768, 1024, 1440 and 1900px for all eight sites | Reflow at 760px, safe side-rail clearance, two-row phone header, prominent portraits |
| D5: Brand roles and contrast | Pass for tested surfaces | Token contrast values below and axe scans; subtle glass has opaque fallbacks | Neutral base, substantial brand sections, restrained interactive accents; no accent section fills |
| D6: Source/parameterized parity and states | Pass | Static CSS equality; populated, empty and long-content fixtures; browser-review.json | Safe empty credentials/address rendering without orphan punctuation |
| Header and quick actions | Pass | 19 stress widths, long unbroken name, CTA hidden, Call/WhatsApp independent fields, disabled contacts, share fallbacks | Glass on header pseudo-element to preserve fixed rail; stable analytics label; share reset and title |
| Typography, item 47 | Pass for measured roles | Per-site font-sizes.json: page, selector, viewport, expected and actual pixels | .855 scale throughout new compositions; role-specific responsive thresholds preserved |
| CDN fonts and icons | Pass on local origin | browser-assets.json on all four page types; real font files returned 200 and document.fonts checks passed | Google Fonts and pinned Font Awesome 6.7.2; no bundled font files introduced |
| Booking, consent and confirmation | Pass with mocked API | Source browser-interactions.json; param browser-all.json; online/offline, invalid form, calendar, slots, upload and consent gates | Existing booking behavior preserved; parameterized consent legal routes corrected |
| Biography expand/collapse | Pass | browser-bio.json on all eight sites | Read Less remains available after resizing an expanded biography |
| Keyboard, overlays and reduced motion | Pass in Chrome | Review and interaction reports, gallery keyboard navigation, Escape/focus behavior, short viewport dialogs | Mobile Blog placeholder now closes menu without navigating |
| Publications, videos, banner and Facebook | Pass with fixtures | Param browser-extras.json, browser-config.json and populated content captures | Required shared cards, counts, ordering and flags preserved |
| Myth Busters MB1–MB10 | Pass for local/browser checks | browser-myths.json; final-myth-busters-WIDTH.jpg; unchanged shared deck source | Practice palette and fonts applied to surrounding shell; original deck layout retained |
| Legal content and analytics | Pass locally | static-audit.json, browser interaction callbacks | Legal main text unchanged; GA/Clarity configuration and privacy masking retained |
| Browser errors and page fit | Pass | Final review reports: no console errors, failed assets, broken visible images or horizontal overflow | Rail and mobile service layout corrections rechecked |
| Packaging | Pass | Eight deployable site folders have no verification directory | Preserved all 558 earlier QA files in previous-verification/ outside the sites |

## Contrast evidence

These are the three lowest tested normal-text token pairs for each palette, computed using WCAG relative luminance. All exceed 4.5:1. The 60/30/10 roles were reviewed visually as composition guidance; exact pixel-area ratios were not measured. Disabled controls are intentionally subdued.

| Site | Foreground | Background | Ratio |
|---|---|---|---|
`;
for(const n of [35,36,37,38]){const rows=stat.find(r=>r.label.startsWith(n+' normal-text contrast')).evidence;for(const r of [...rows].sort((a,b)=>a.ratio-b.ratio).slice(0,3))report+=`| ${n} | ${r.foreground} | ${r.background} | ${r.ratio.toFixed(2)}:1 |\n`;}
report+=`
## Evidence index and review notes

Each N-base/ and N-param/ folder contains final-PAGE-WIDTH.jpg for home (index), privacy-policy, terms-of-service and myth-busters at all six required widths: 192 final page/viewport captures total. Section crops at 375, 768 and 1440px are named final-SECTION-WIDTH.jpg. They are cropped from a full document capture to avoid Chrome's element-screenshot viewport resizing artifacts. Floating controls are hidden only in these section crops; full-page evidence retains the actual page controls.

The eight phone section comparison boards in boards/ were visually inspected for both source and parameterized content. Desktop hero/About/Services/Contact and tablet hero compositions were inspected for all four directions. Full-page phone, secondary-page and dialog examples supplement that review. Automated geometry and screenshot capture cover every listed viewport; this does not imply every generated screenshot was individually inspected at native resolution.

The final reports selected in SUMMARY.json supersede exploratory runs. In particular, browser-review.json supersedes earlier browser-stress.json results, browser-bio.json verifies the final resize fix, and browser-visual.json records the corrected screenshot capture method. Earlier raw evidence is retained for traceability.

Computed font evidence lists hidden or unavailable selectors separately. Confirmation and optional publication/video states are additionally exercised in the interaction and populated-content runs. Code and evidence are reproducible with scripts/dentist-35-38/; prepare-qa.cjs reads the archived original harness, build.cjs applies the four compositions, and run-qa.cjs selects the browser suites. Existing unrelated workspace changes were left untouched.

## Unverified deployment and device checks

${summary.limitations.map(x=>'- '+x).join('\n')}
- Reduced viewport reflow was checked as a zoom approximation, not a substitute for physical-device or browser-native zoom verification.
- Native operating-system share completion and WhatsApp/telephone application handoff were not executed; browser URLs, fallback, disabled states and feedback were verified.
- Browser API endpoints, Facebook SDK and analytics delivery were intercepted using synthetic data; no real patient records or bookings were submitted.
- The sites have not been published. Production-origin font and icon loading, storage-bucket asset availability, caching and real API integration remain post-deployment checks.
`;
fs.writeFileSync(path.join(root,'REPORT.md'),report);console.log(JSON.stringify(summary,null,2));
