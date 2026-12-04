# Dentist 35–38 redesign and verification

Date: 4 December 2026. Scope: four existing source sites and their matching `-param` sites; local changes only.

## Design briefs

All four practices serve patients seeking understandable dental consultations and an accessible appointment action. Each retains its own doctor, portrait, content and data contracts. Neutral surfaces dominate, substantial brand sections establish identity, and contrasting accent colours are reserved for actions and small states. Body text follows the required .855 scale.

| Practice | Direction and patient purpose | Desktop composition | Phone adaptation |
|---|---|---|---|
| 35 — Dr. Ishaan Khanna | Glacier: cool mineral teal, icy neutrals and plum actions; calm, precise and approachable | A translucent three-pane workspace puts credentials, a tall portrait and statistics in separate readable areas. The biography has a full-width heading above its image and text. Services form a continuous dark matrix. Contact is a frosted sheet beside its introduction. | Glass enclosure and arched portrait remain. Statistics become a compact two-column group; services become separated rows with aligned titles and descriptions. |
| 36 — Dr. Rishi Malhotra | Folio: ink blue, paper white and berry actions; a clear editorial identity | A ruled full-width name masthead precedes a flush portrait and profile details. Biography reverses the page tone. Services are a three-part index, with icon, heading and explanation on each row. Contact uses two joined contrasting surfaces. | The ruled masthead stays; a broad portrait and profile follow. Service descriptions stay aligned under their headings; dark biography remains a distinct chapter. |
| 37 — Dr. Anika Shah | Atelier: warm chalk, clay brown and petrol actions, reflecting the existing warm practice imagery | An architectural arch bridges light and dark hero surfaces. Biography sits as an opaque reading sheet over a broad practice photograph. Services use two open columns; a narrow image and stacked preparation notes lead into an open dark Contact section. | The portrait keeps its arch and dark frame. Biography steps over the photograph edge without covering its subject. Services become open rows and Contact retains its unboxed dark treatment. |
| 38 — Dr. Leena Iyer | Conservatory: pale botanical neutrals, pine and muted plum actions; relaxed but structured | Centered doctor identity leads into an offset framed portrait and a separate information column. A dark biography is followed by staggered frosted service panels beside an introduction. Gallery has a lateral heading; Contact has a broad address panel and smaller action panel. | The centered identity and offset portrait remain, service panels flatten into a natural sequence, and the asymmetric corner treatment carries into Contact and the footer. |

## Live design research

Reviewed desktop (1440px) and phone (375px) on 4 December 2026 using Chrome. Captures are in `references/`.

- [Apple iOS](https://www.apple.com/os/ios/): restrained translucent controls, clear separation of foreground and background and composed imagery across widths. Adapted to 35's glass workspace and 38's frosted service surfaces; no Apple assets copied.
- [Stripe Press](https://stripe.press/): fine rules, strong relationships between titles and metadata, and deliberate large visual anchors. Adapted to 36's masthead, service index and flush portrait.
- [Aman](https://www.aman.com/): photographic breathing room, warm quiet surfaces and a persistent reservation action. Adapted to 37's architectural biography and 38's image/text pacing. Unobscured desktop and phone views are recorded in `references/aman-top-*` and `references/aman-content-*`.
- Aesop was attempted but its browser security challenge prevented visual inspection. It is not counted as visual research evidence.

## Closest prior compositions

The closest references are each site's pre-edit version (captured as `references/before-N-WIDTH.jpg`), alongside the other three dentist variants. Their common sculptural shapes and rounded cards have been removed from rendered markup. Source/template pairs intentionally share the same design.

| Site | Hero structural departure | About structural departure | Services structural departure |
|---|---|---|---|
| 35 | Previously split hero with resources below; now three panes with a vertical statistics column | Previously side-by-side image and complete biography; now heading spans both columns, followed by image and body | Previously inset dark pavilion containing white cards; now a continuous dark matrix without nested cards |
| 36 | Previously portrait left and floating identity card right; now full-width ruled masthead above the profile | Previously text/image in a single white rounded card; now broad dark reading column plus narrow photograph | Previously alternating cards; now one continuous index with separate icon, title and body columns |
| 37 | Previously centered portrait between profile details and resources; now portrait crosses a split architectural field | Previously broad image above text; now reading sheet overlaps the image edge | Previously wide service rows; now paired open columns, with a retained icon/title alignment on phones |
| 38 | Previously organic portrait beside profile with resources spanning below; now full-width centered identity, offset portrait and resources within the information column | Previously title beside image and body; now dark image/biography diptych | Previously irregular wide cards; now a side introduction and stepped frosted panels, recomposed as single panels on phones |

## Verification results

Local implementation and verification completed on 4 December 2026. All 104 static assertions and 468 selected browser checks passed. All 4896 computed font measurements matched their expected sizes. The 88 axe WCAG A/AA scans reported zero violations. These are automated results, not a claim of complete accessibility certification.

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
| 35 | #475d69 | #e9f1f5 | 6.05:1 |
| 35 | #475d69 | #f6f9fb | 6.54:1 |
| 35 | #175b9c | #f6f9fb | 6.59:1 |
| 36 | #505b6e | #edf0f5 | 6.00:1 |
| 36 | #505b6e | #fafbfc | 6.62:1 |
| 36 | #175b9c | #fafbfc | 6.73:1 |
| 37 | #754b3f | #eadbd2 | 5.49:1 |
| 37 | #67584f | #f0e9e2 | 5.66:1 |
| 37 | #67584f | #fbf8f4 | 6.43:1 |
| 38 | #506054 | #eaf0e9 | 5.77:1 |
| 38 | #335d4d | #dce9e1 | 5.97:1 |
| 38 | #506054 | #f8faf7 | 6.37:1 |

## Evidence index and review notes

Each N-base/ and N-param/ folder contains final-PAGE-WIDTH.jpg for home (index), privacy-policy, terms-of-service and myth-busters at all six required widths: 192 final page/viewport captures total. Section crops at 375, 768 and 1440px are named final-SECTION-WIDTH.jpg. They are cropped from a full document capture to avoid Chrome's element-screenshot viewport resizing artifacts. Floating controls are hidden only in these section crops; full-page evidence retains the actual page controls.

The eight phone section comparison boards in boards/ were visually inspected for both source and parameterized content. Desktop hero/About/Services/Contact and tablet hero compositions were inspected for all four directions. Full-page phone, secondary-page and dialog examples supplement that review. Automated geometry and screenshot capture cover every listed viewport; this does not imply every generated screenshot was individually inspected at native resolution.

The final reports selected in SUMMARY.json supersede exploratory runs. In particular, browser-review.json supersedes earlier browser-stress.json results, browser-bio.json verifies the final resize fix, and browser-visual.json records the corrected screenshot capture method. Earlier raw evidence is retained for traceability.

Computed font evidence lists hidden or unavailable selectors separately. Confirmation and optional publication/video states are additionally exercised in the interaction and populated-content runs. Code and evidence are reproducible with scripts/dentist-35-38/; prepare-qa.cjs reads the archived original harness, build.cjs applies the four compositions, and run-qa.cjs selects the browser suites. Existing unrelated workspace changes were left untouched.

## Unverified deployment and device checks

- Local synthetic API fixtures; no production booking or delivery test.
- CDN fonts loaded from localhost; production-origin CORS, storage assets and cache behavior still require deployment checks.
- Headless Chrome responsive viewports; no physical phone keyboard, native share sheet, Safari, Firefox or actual browser zoom test.
- No Lighthouse score or field performance measurement.
- Reduced viewport reflow was checked as a zoom approximation, not a substitute for physical-device or browser-native zoom verification.
- Native operating-system share completion and WhatsApp/telephone application handoff were not executed; browser URLs, fallback, disabled states and feedback were verified.
- Browser API endpoints, Facebook SDK and analytics delivery were intercepted using synthetic data; no real patient records or bookings were submitted.
- The sites have not been published. Production-origin font and icon loading, storage-bucket asset availability, caching and real API integration remain post-deployment checks.
