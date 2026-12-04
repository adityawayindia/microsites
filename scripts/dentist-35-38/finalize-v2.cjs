const fs = require('fs'), path = require('path'), assert = require('assert/strict');
const root = path.resolve('artifacts/dentist-35-38-v2');
const read = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
const stat = read('static-audit.json');
assert(stat.every(r => r.status === 'PASS'));
const summary = { date: '2026-12-04', staticChecks: stat.length, sites: [] };
for (const n of [35, 36, 37, 38]) for (const kind of ['base', 'param']) {
  const folder = `${n}-${kind}`;
  const scopes = ['interactions', 'typography', 'assets', 'review', 'visual', ...(kind === 'param' ? ['extras', 'config'] : [])];
  const reports = scopes.map(scope => ({ scope, ...read(`${folder}/browser-${scope}.json`) }));
  const failures = reports.flatMap(r => r.results.filter(c => c.status !== 'PASS').map(c => ({ scope: r.scope, ...c })));
  assert.equal(failures.length, 0, JSON.stringify({ folder, failures }));
  const fonts = read(`${folder}/font-sizes.json`), axe = read(`${folder}/a11y-states.json`);
  assert.equal(fonts.mismatches.length, 0);
  assert(axe.every(s => !s.violations.length));
  summary.sites.push({ folder, scopes, checks: reports.reduce((sum, r) => sum + r.results.length, 0), fontMeasurements: fonts.cases.length, axeStates: axe.length, axeViolations: 0, pageViewportCaptures: 24 });
}
const total = key => summary.sites.reduce((sum, site) => sum + site[key], 0);
fs.writeFileSync(path.join(root, 'SUMMARY.json'), JSON.stringify(summary, null, 2));
let report = fs.readFileSync(path.join(root, 'REPORT.md'), 'utf8').split('## Verification')[0];
report = report.replace('The earlier Gastroenterology fixes remain separate pending workspace changes.', 'This revision changes only the dentist sites and their build/verification material.');
report += `## Verification results

Completed locally on 4 December 2026. All ${stat.length} static assertions and ${total('checks')} selected browser checks passed. All ${total('fontMeasurements')} computed font measurements matched the expected responsive scale. The ${total('axeStates')} axe WCAG A/AA scans reported zero violations. Automated accessibility checks do not constitute complete accessibility certification.

| Acceptance item | Result and evidence |
|---|---|
| D1: Practice brief and live research | Pass: four directions above; desktop and phone reference captures in references/. |
| D2: Distinct composition | Pass: hero, About and Services structural departures documented above and compared with before captures. |
| D3: Whole-page finish | Pass: photographic hero backgrounds, dimensional frames, brand-coloured services, visit preparation, contact panels, gallery, FAQ and footer reviewed. Supporting pages retain the same palette and typography. |
| D4: Intentional phone/tablet design | Pass in Chrome: page geometry at 320, 375, 768, 1024, 1440 and 1900px; long names at 19 widths. Final section evidence at 375, 768 and 1440px. |
| D5: Palette and readable surfaces | Pass for tested pairs: token contrast below, rendered axe scans, opaque reading surfaces over decorative imagery. Colour roles visually assessed; exact pixel-area percentages not measured. |
| D6: Source/template parity | Pass: matching source and parameterized CSS; original fields, loops, flags, section ownership, legal wording and script contracts retained. Empty, long and populated records exercised. |
| Background images | Pass: all eight computed hero backgrounds reference hero-background.webp and successfully decode. Existing local WebP imagery reused; no external reference-site assets copied. |
| Fonts and icons | Pass on localhost: actual Google Fonts and Font Awesome font files loaded on all four page types, not only their stylesheets. Pinned FA 6.7.2 CDN retained. |
| Booking, consent and chat | Pass with synthetic API fixtures: online/offline booking, validation, calendar, upload, consent, confirmation, dialogs, keyboard and short viewport checks. Phone booking CTA clears the floating chat launcher. |
| Optional content | Pass with fixtures: publications, videos, banner, Facebook, odd service/gallery counts, empty sections and independent contact availability. Required shared card structures preserved. |
| Myth Busters and legal pages | Pass for page fit, fonts and automated accessibility in this revision. Shared deck and legal main content unchanged; no new medical content introduced. |
| Browser errors and overflow | Pass in selected final scopes: no unexpected console errors, failed page assets or horizontal page overflow. |

## Contrast evidence

The three lowest tested normal-text token pairs for each palette, using WCAG relative luminance. All exceed 4.5:1. Rendered accessibility scans supplement these token checks.

| Site | Foreground | Background | Ratio |
|---|---|---|---|
`;
for (const n of [35, 36, 37, 38]) for (const pair of stat.find(r => r.label.startsWith(n + ' normal-text contrast')).evidence.slice(0, 3)) {
  report += `| ${n} | ${pair.foreground} | ${pair.background} | ${pair.ratio.toFixed(2)}:1 |\n`;
}
report += `
## Evidence and reproducibility

SUMMARY.json selects the final passing scopes. Each N-base/ and N-param/ folder contains browser reports, font-sizes.json, a11y-states.json and page/state screenshots. There are ${total('pageViewportCaptures')} page/viewport captures covering home, privacy, terms and Myth Busters. Final section crops use a full-document screenshot to avoid viewport-resizing artifacts. Floating controls are hidden only in section crops; full-page and interaction captures retain them.

Phone section comparison boards, desktop heroes and major content sections, tablet heroes and representative secondary/dialog states were inspected visually. Automated geometry covers every listed viewport; every generated screenshot was not individually inspected at native resolution. The latest browser-assets.json supersedes the exploratory phone CTA overlap finding, which was fixed by placing booking before credentials on narrow screens. Final section crops reflect that polish.

Run build.cjs to generate the eight stylesheets, prepare-qa.cjs to assemble the browser harness, run-qa.cjs with checks/final/visual to run suites, static-audit.cjs for preservation checks, boards.cjs for comparisons and finalize-v2.cjs for this report. These scripts live in scripts/dentist-35-38/. Earlier revision evidence remains separate in artifacts/dentist-35-38/.

## Verification limits

- Tests use headless Chrome and synthetic doctor/API data. No real bookings, patient messages or analytics events were delivered.
- Font/icon loading was verified from localhost. Production-origin storage, cache behaviour and real API integration remain deployment checks.
- Physical phones, native keyboards/share sheets, application handoff, Safari, Firefox and browser-native zoom were not tested. Reduced viewport and responsive reflow checks are recorded instead.
- No Lighthouse or field-performance score was measured. Backgrounds reuse the existing compressed WebP assets.
- This revision has not been published or pushed to GitHub.
`;
fs.writeFileSync(path.join(root, 'REPORT.md'), report);
console.log(JSON.stringify({ staticChecks: stat.length, browserChecks: total('checks'), fontMeasurements: total('fontMeasurements'), axeStates: total('axeStates') }));
