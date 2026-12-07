const parameterizedFolder = require('./parameterized-folder.cjs');
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=path.resolve('artifacts/dentist-35-38-v3');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const stat=read('static-audit.json');assert(stat.every(x=>x.status==='PASS'));
const summary={date:'2026-12-04',staticChecks:stat.length,sites:[]};
for(const n of [35,36,37,38])for(const kind of ['base','param']){
 const folder=n+'-'+kind,report=read(folder+'/browser-refine.json'),axe=read(folder+'/refine-a11y.json');
 assert(report.results.every(x=>x.status==='PASS'),JSON.stringify({folder,failures:report.results.filter(x=>x.status!=='PASS')}));
 assert(axe.every(x=>!x.violations.length));
 summary.sites.push({folder,checks:report.results.length,axeScans:axe.length,axeViolations:0,screenshots:report.screenshots,header:report.results.find(x=>x.check.startsWith('Header spacing')).evidence.map(x=>({width:x.width,fullNavigation:x.navVisible,gap:x.gap})),titleWidths:report.results.find(x=>x.check.startsWith('Full Myth')).evidence.map(x=>x.width)});
}
const parity=[];
for(const n of [35,36,37,38]){
 const base=path.join('Dentist',`microsite-dentist-${n}-${n<37?'male':'female'}`);
 for(const file of ['styles/style.css','script/visit-explorer.js','script/header-fit.js','script/digidr-dentist-myths.js']){assert.equal(fs.readFileSync(path.join(base,file),'utf8'),fs.readFileSync(path.join(parameterizedFolder(base),file),'utf8'));parity.push(`${n}: ${file}`);}
 for(const siteFolder of [base, parameterizedFolder(base)])for(const page of ['index.html','myth-busters.html']){const html=fs.readFileSync(path.join(siteFolder,page),'utf8');assert.equal((html.match(/src="[^"]*header-fit\.js/g)||[]).length,1);if(page==='index.html')assert.equal((html.match(/src="[^"]*visit-explorer\.js/g)||[]).length,1);}
}
summary.parityChecks=parity;
fs.writeFileSync(path.join(root,'SUMMARY.json'),JSON.stringify(summary,null,2));
const checks=summary.sites.reduce((s,x)=>s+x.checks,0),scans=summary.sites.reduce((s,x)=>s+x.axeScans,0);
const report=`# Dentist 35–38: interactive visit guide and responsive refinements

Date: 4 December 2026. Scope: Dentist 35, 36, 37 and 38, source and parameterized versions. This is a focused refinement of the photographic designs documented in [the previous report](../dentist-35-38-v2/REPORT.md), preserving their palettes and section ownership.

## Delivered changes

- Each visit-preparation section now has Prepare / Discuss / Plan controls. Selection changes the illustration, highlights the corresponding advice and announces the selected information to assistive technology. The original three advice blocks stay visible. Clipboard checks and calendar confirmation draw in with short, finite animations; the Discuss step uses the practice’s existing dental illustration. Controls support keyboard activation and arrow/Home/End navigation. Reduced-motion preferences cancel motion. Without JavaScript, the original image and advice remain visible.
- Header links have equal padding and an 8px gap, including the disabled Research label. A measured layout replaces the fixed breakpoint when JavaScript is available: the complete doctor identity, navigation, visible booking action and a small safety margin determine whether desktop navigation fits. Resize, font loading, name/content changes and booking visibility trigger remeasurement. This keeps navigation visible at 1280px and 1300px in the tested normal records, including widths similar to the browser-sidebar example. Very long names correctly use compact navigation sooner. The CSS breakpoint remains a no-JavaScript fallback.
- Dentist 37’s main portrait uses a six-sided frame with opposing cut corners instead of the arch. The original portrait and its single Hero ownership remain intact on desktop and phone.
- Myth Busters sizes its wordmark against the intro column rather than the whole widget. The mascot scales on narrow phones, and space is reserved for the animated final S. The supplied deck layout, medical content, replay and voting behavior remain unchanged. The revised script has a content-hash URL for cache refresh.

## Verification results

All ${stat.length} preservation/contrast assertions, ${checks} focused browser checks and ${parity.length} source/template file comparisons passed. ${scans} automated WCAG A/AA scans reported zero violations. This is automated evidence, not complete accessibility certification.

| Area | Evidence |
|---|---|
| Header fit and spacing | 15 widths from 320 to 1900px, including 1280/1300 and both sides of the previous breakpoint; source and parameterized records. Full navigation visible where it fits; mobile menu opens and closes through its links. |
| Long names and booking unavailable | Six widths per state, including a long unbroken name and hidden CTA. No horizontal overflow, clipped name or overlap. |
| Interactive infographic | All three selections; retained advice; stable figure height; visible selected state; native keyboard and arrow/Home/End handling; animations finish; reduced-motion disables motion; 15.39px control text. |
| Progressive fallback | Separate JavaScript-disabled browser context: original three notes and original illustration remain visible. |
| Portrait | Dentist 37 computed polygon shape and desktop/phone screenshots. |
| Wordmark | 14 widths from 320 to 1900px. Final letter stays within its intro column. Celebration sampled throughout at 320, 375 and 1440px. |
| Accessibility | Home, both additional infographic selections and Myth Busters at 375 and 1440px for all eight sites. |
| Preservation | Shared Myth Busters behavior unchanged after excluding its CSS constant; booking, chat, analytics, legal wording, template flags/loops and original field vocabulary retained. |
| Files and requests | Source/template styles and scripts match; a single loader per new component; no unexpected browser errors or failed requests in final focused runs. |

## Evidence

SUMMARY.json selects the final passing results. Each N-base/ and N-param/ folder contains browser-refine.json, refine-a11y.json, refined-home-WIDTH.jpg, refined-visit-WIDTH.jpg, refined-myths-WIDTH.jpg and the three visit-step screenshots. The current browser-refine.json supersedes exploratory animation-margin and fallback-capture failures. Desktop and phone examples of the changed areas were visually inspected; automated geometry covers all listed widths. Prior whole-page, booking and typography evidence remains in the previous revision’s folder.

Reproduce with scripts/dentist-35-38/build.cjs, prepare-qa.cjs, run-qa.cjs refine, static-audit.cjs and finalize-v3.cjs. The two new components are separate scripts; no booking or analytics logic was added to them. Inline SVG artwork is local code and introduces no third-party asset dependency.

## Limits

Tests used local Chrome with synthetic API fixtures and real CDN font loading. Physical devices, native browser sidebars, Safari/Firefox, real patient bookings and production-origin caching were not tested. Sidebar behavior was reproduced by resizing the content viewport. There is no Lighthouse or field-performance claim. This refinement has not been pushed or deployed.
`;
fs.writeFileSync(path.join(root,'REPORT.md'),report);
console.log(JSON.stringify({staticChecks:stat.length,browserChecks:checks,parityChecks:parity.length,axeScans:scans}));
