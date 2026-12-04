# Dentist 35–38 — photographic redesign

Date: 4 December 2026. Scope: four existing dentist microsites and their source/parameterized home, legal and Myth Busters shells. This revision changes only the dentist sites and their build/verification material.

## Design direction

The audience is patients looking for the doctor, consultation details and a clear booking action. This revision replaces the previous quiet, mostly flat compositions with full photographic hero backgrounds, more substantial colour areas and tactile frames. Existing dental still-life assets provide the requested subtle 3D imagery without suggesting that an illustration is a photograph of the actual clinic. Doctor portraits, clinical text, field ownership and shared cards remain intact.

| Practice | Composition and purpose | Colour and depth | Phone adaptation |
|---|---|---|---|
| 35 — Dr. Ishaan Khanna, Botanical Gallery | Exposed dental still life at left; a suspended identity/credential sheet in the middle; faceted portrait at right; dark information ribbon below. Makes the specialty immediately apparent and gives the doctor a defined place within the scene. | Forest green, warm ivory, sage and muted plum actions; layered portrait frame and raised service surfaces. | Full identity sheet, portrait offset to the right with the scene visible beside it, a separate credentials sheet and compact dark statistics ribbon. |
| 36 — Dr. Rishi Malhotra, Prism Studio | Large left portrait raised on a blue stepped frame; identity and credentials on a glazed sheet; shared information plinth below. The glass dental scene establishes precision without clinical clutter. | Cobalt, ice blue, pale cyan and coral actions; crisp geometry, stepped edges and offset biography panel. | Portrait rests on the left of the scene; full-width identity and credential sheets; stacked service panels with large icon alignment. |
| 37 — Dr. Anika Shah, Terracotta Salon | A central portrait arch separates identity and consultation information, with a terracotta dental scene behind. Biography pairs a reading column with a curved photograph; services become an open index beside a dark introduction. | Wine, clay, warm chalk and teal actions; architectural arches and plaster-like surfaces. | Centered arch remains the anchor, with the consultation sheet below. Service rows retain aligned icons and text; visit preparation becomes a sequence of warm panels. |
| 38 — Dr. Leena Iyer, Iridescent | Wide title above a circular portrait and offset credentials; lilac dental sculpture remains exposed at right. Biography is a three-part editorial spread; services pair a photographic introduction with raised panels. | Aubergine, lilac, cool mist and teal actions; pearlescent portrait ring, softer curved surfaces and varied pastel brand tones. | Circular portrait sits left of the background sculpture; independent credential panel and coloured statistics tiles follow. Biography becomes title/image/body in natural reading order. |

Neutral surfaces remain the dominant reading surfaces, brand colours define substantial sections and components, and the contrasting accent belongs to interactive controls. Text retains the required .855 responsive scale. Depth is static: no scroll hijacking, pointer tracking or animation required to access content.

## Live references

Viewed on 4 December 2026 at 1440px and 375px; screenshots in references/.

- [Apple AirPods Pro](https://www.apple.com/airpods-pro/): dimensional objects against quiet surroundings and compact actions separate from imagery. Adapted to the dental still lives and stepped blue frame for 36, plus the circular layered portrait for 38.
- [Stripe Press](https://stripe.press/): a photographic stage with a prominent object and carefully placed title/metadata. Adapted to 35's composed scene and 38's editorial biography, without copying assets or interaction patterns.
- [Aman](https://www.aman.com/): warm architectural imagery, composed image/text relationships and visible reservation access. Adapted to 37's central arch and warm biography framing. The hero video buffered; additional static content was inspected separately.

## Structural comparison against the previous revision

Closest references are the four pre-edit microsites captured in references/before-N-WIDTH.jpg. The previous verification report remains in ../dentist-35-38/.

| Site | Hero departure | About departure | Services departure |
|---|---|---|---|
| 35 | Three enclosed glass panes become an open photographic scene with middle sheet, angled right portrait and full-width bottom ribbon | Full-width heading above image/body becomes a contained reading column beside a raised framed photograph | Continuous dark matrix becomes individually raised, alternating brand-tone panels on a dark field |
| 36 | Full-width ruled masthead is replaced by a large stepped portrait opposite the identity sheet | Separate dark biography and narrow image become an overlapping dark reading panel over a broad image | Single service index becomes a two-column field of icon/title/body panels |
| 37 | Right portrait over a split background becomes a central arch between two separate profile blocks | Reading sheet over broad photo becomes a reading column beside an asymmetrically curved image | Two open columns become a single continuous service index beside a dark introduction |
| 38 | Centered identity over an offset rectangular portrait becomes left-aligned identity above a circular portrait and exposed sculptural scene | Dark image/body diptych becomes a three-part title/image/biography spread | Stepped panels beside plain introduction become paired panels with a dedicated photographic introduction on a dark field |

## Verification results

Completed locally on 4 December 2026. All 104 static assertions and 288 selected browser checks passed. All 4896 computed font measurements matched the expected responsive scale. The 88 axe WCAG A/AA scans reported zero violations. Automated accessibility checks do not constitute complete accessibility certification.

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
| 35 | #4b5e4f | #edf0e6 | 6.04:1 |
| 35 | #2d5745 | #dfe9d9 | 6.56:1 |
| 35 | #4b5e4f | #fafbf7 | 6.71:1 |
| 36 | #455875 | #eaf0fa | 6.31:1 |
| 36 | #ffffff | #a13d38 | 6.48:1 |
| 36 | #175b9c | #f8faff | 6.67:1 |
| 37 | #813f38 | #f2ddd0 | 5.93:1 |
| 37 | #68504a | #f3e9de | 6.18:1 |
| 37 | #175b9c | #fffaf5 | 6.72:1 |
| 38 | #5f506e | #f0eaf7 | 6.23:1 |
| 38 | #63417b | #eadef4 | 6.32:1 |
| 38 | #ffffff | #20666b | 6.62:1 |

## Evidence and reproducibility

SUMMARY.json selects the final passing scopes. Each N-base/ and N-param/ folder contains browser reports, font-sizes.json, a11y-states.json and page/state screenshots. There are 192 page/viewport captures covering home, privacy, terms and Myth Busters. Final section crops use a full-document screenshot to avoid viewport-resizing artifacts. Floating controls are hidden only in section crops; full-page and interaction captures retain them.

Phone section comparison boards, desktop heroes and major content sections, tablet heroes and representative secondary/dialog states were inspected visually. Automated geometry covers every listed viewport; every generated screenshot was not individually inspected at native resolution. The latest browser-assets.json supersedes the exploratory phone CTA overlap finding, which was fixed by placing booking before credentials on narrow screens. Final section crops reflect that polish.

Run build.cjs to generate the eight stylesheets, prepare-qa.cjs to assemble the browser harness, run-qa.cjs with checks/final/visual to run suites, static-audit.cjs for preservation checks, boards.cjs for comparisons and finalize-v2.cjs for this report. These scripts live in scripts/dentist-35-38/. Earlier revision evidence remains separate in artifacts/dentist-35-38/.

## Verification limits

- Tests use headless Chrome and synthetic doctor/API data. No real bookings, patient messages or analytics events were delivered.
- Font/icon loading was verified from localhost. Production-origin storage, cache behaviour and real API integration remain deployment checks.
- Physical phones, native keyboards/share sheets, application handoff, Safari, Firefox and browser-native zoom were not tested. Reduced viewport and responsive reflow checks are recorded instead.
- No Lighthouse or field-performance score was measured. Backgrounds reuse the existing compressed WebP assets.
- This revision has not been published or pushed to GitHub.
