# microsite-dentist-37-female — source

Verified locally on **3 December 2026**, using Google Chrome through Playwright at 100% zoom. 47 recorded browser checks passed in this folder. See the linked JSON for individual assertions, routes, payloads and screenshots.

These are illustrative profiles. The source has no fabricated live doctor ID. The parameterized version renders supplied practice fields and uses the existing API/booking implementation. API reads/writes, chat, analytics destinations and Facebook SDK are intercepted during QA; no appointment was sent to a practice. Google Fonts and Font Awesome were loaded from their real CDNs.

## Design brief and research

**Dr. Anika Shah / Atelier Dental.** The audience is patients finding a dentist, reviewing care and arranging a consultation. Warm, tactile and welcoming. Cream neutrals, clay and umber brand surfaces, burnt-sienna actions. Heading font: 'Plus Jakarta Sans',sans-serif; body font: 'DM Sans',sans-serif, weight 450. A tall oval with a layered warm sculptural surround. Name, oval portrait, booking action and facts; broad About photograph above the biography; compact horizontal service cards.

Live reference viewed on desktop and phone on 3 December 2026: [https://www.aman.com/](https://www.aman.com/). Adapted idea: Broad landscape imagery, breathing room and an immediately identifiable reservation action. Screenshots: [desktop](./reference-aman-1440.jpg) / [phone](./reference-aman-375.jpg). The source layouts and patient content are original; shared interaction components retain their established structure.

The hero uses a slightly faded, original dental background with its subject away from the portrait. Rounded cards and CSS depth continue the identity through later sections. No decorative divider treatment was introduced into the custom sections. The approved Myth Busters and publication/video structures retain their required internal layout. Neutral surfaces dominate, brand colour defines selected sections, and action colour is limited to controls and small accents; this is a visual balance assessment, not a measured pixel-area ratio.

## Originality and finish

Closest comparison: **Dentist 36**. The comparison covers desktop and phone.

| Section | Comparison site | New composition |
|---|---|---|
| Hero | Portrait and a right-hand identity panel | A centered name spans three columns; the oval portrait is flanked by facts and a vertical statistics stack |
| About | Contained image and biography side by side | A panoramic photograph spans above two separate introduction and biography columns |
| Services | Heading aside a two-column card grid | Full-width rounded rows align icon, title and description in three columns |

Matched evidence: [comparison desktop](../../microsite-dentist-36-male/verification/index-1440.jpg), [comparison phone](../../microsite-dentist-36-male/verification/index-375.jpg); [new desktop](index-1440.jpg), [new phone](index-375.jpg).

| Check | Status | Evidence / observation |
|---|---|---|
| D1 — Direction and research | PASS | Brief and live references above; distinctive palette and composition implemented |
| D2 — Composition | PASS | Three structural changes above; no reliance on a palette swap or simple mirror |
| D3 — Finish | PASS in reviewed views | Full home review at 375, 768 and 1440px; clean crops, consistent rounded surfaces and readable headings |
| D4 — Professional novelty | PASS | Sculptural portrait framing supports recognition; named doctor, services, contact and appointment actions remain explicit |
| D5 — Mobile adaptation | PASS in Chromium | Purposeful reflow, 320px minimum width, long-name fixtures, phone landscape and open booking/chat states |
| D6 — Coherent identity | PASS | Source/template CSS match; matching four-page footer, themed legal pages and approved Dentist Myth Busters deck |

## Verification results

| Item | Status | Evidence | Fix / implementation |
|---|---|---|
| Navigation, anchors and four-page footer | PASS | [browser-final.json](browser-final.json), [browser-interactions.json](browser-interactions.json) | Correct source/template destinations; footer repeated consistently |
| Desktop, tablet and phone geometry | PASS | [browser-layout.json](browser-layout.json) | 320, 375, 768, 1024, 1440 and 1900px; no horizontal overflow or broken images |
| Online and offline booking | PASS with test API | [browser-interactions.json](browser-interactions.json) | Invalid/valid fields, consent gate, submission payload and confirmation; existing booking code retained |
| Upload, consent dismissal, keyboard and compact overlays | PASS with test API | [../../microsite-dentist-37-female-param/verification/browser-extras.json](../../microsite-dentist-37-female-param/verification/browser-extras.json) | File type/size handling, retained form state, focus tooltip and short viewport |
| Chatbot | PASS with test reply | [browser-final.json](browser-final.json) | Dental greeting, reply, input and close; phone and landscape layout |
| Configurable fields, flags and order | PASS | [static-audit.json](static-audit.json), [../../microsite-dentist-37-female-param/verification/browser-config.json](../../microsite-dentist-37-female-param/verification/browser-config.json) | All reference template tokens and section ownership preserved; service counts 4–7 and missing-content states |
| Research and YouTube | PASS with fixture records | [../../microsite-dentist-37-female-param/verification/browser-content-visual.json](../../microsite-dentist-37-female-param/verification/browser-content-visual.json) and [../../microsite-dentist-37-female-param/verification/browser-interactions.json](../../microsite-dentist-37-female-param/verification/browser-interactions.json) | Full and title-only publications, configured thumbnails, three initial videos and View more/less; natural card height on phones |
| Banner and Facebook feed | PASS with fixture responses | [../../microsite-dentist-37-female-param/verification/browser-interactions.json](../../microsite-dentist-37-female-param/verification/browser-interactions.json) | Banner off/active/future/expired, empty/populated feed and carousel |
| Gallery and FAQ | PASS | [browser-interactions.json](browser-interactions.json), [browser-faq-visual.json](browser-faq-visual.json) | Three ordered gallery images; keyboard lightbox; matching source/template FAQ heading treatment |
| Fonts and icons | PASS with real CDNs | [browser-assets.json](browser-assets.json) | Google Fonts + cdnjs Font Awesome 6.7.2; loaded font faces and glyph content on all four pages; no local font files |
| Hero appointment action | PASS at tested phone widths | [browser-assets.json](browser-assets.json) | Full button rectangle checked against the chat launcher at 320, 375 and 640px |
| Syntax, images, metadata and discovery | PASS | [static-audit.json](static-audit.json) | JS parse checks; unique hero/About/feature assets; raster files under 500 KB; robots/sitemap/llms entries |
| Browser errors and failed assets | PASS | All browser JSON files | No observed console errors, failed requests or HTTP errors in the controlled runs |

Research and videos are configurable optional sections in the parameterized template. The illustrative source does not claim unverified publications or videos; fixture records exist only in the QA renderer. Static specialty visit-planning copy remains in its own section.

### Contrast, accessibility and computed type

The tested palette pairs have a minimum contrast ratio of **5.95:1**. [static-audit.json](static-audit.json) lists all six tested pairs. Browser axe checks complement this palette calculation; they do not certify every dynamic state or third-party iframe.

| Axe scan | Passed rules | Violations |
|---|---:|---:|
| [axe-home.json](axe-home.json) | 24 | 0 |

Item 47: **647 computed-size comparisons**, no missing roles or mismatches. The full [font-size comparison](../../microsite-dentist-37-female-param/verification/font-sizes.json) records page, role, viewport, expected/actual CSS pixels and status, including breakpoint neighbours and confirmation states. Source and parameterized CSS are byte-identical.

| Page / role | Viewport | Expected px | Actual px | Status |
|---|---:|---:|---:|---|
| home / hero name | 375 | 37.62 | 37.62 | PASS |
| home / hero name | 1440 | 61.56 | 61.56 | PASS |
| home / body text | 375 | 15.39 | 15.39 | PASS |
| home / body text | 1440 | 15.39 | 15.39 | PASS |
| home / section title | 375 | 26.505 | 26.505 | PASS |
| home / section title | 1440 | 32.49 | 32.49 | PASS |
| home / footer disclaimer | 375 | 11.97 | 11.97 | PASS |
| home / footer disclaimer | 1440 | 11.97 | 11.97 | PASS |
| home / booking label | 375 | 13.68 | 13.68 | PASS |
| home / booking label | 1440 | 13.68 | 13.68 | PASS |
| home / chat input | 375 | 13.68 | 13.68 | PASS |
| home / chat input | 1440 | 13.68 | 13.68 | PASS |
| confirmation / confirmation heading | 375 | 18.81 | 18.81 | PASS |
| confirmation / confirmation heading | 1440 | 18.81 | 18.81 | PASS |

### Myth Busters (MB1–MB10)

| Requirement | Result / evidence |
|---|---|
| MB1–2: dedicated page, navigation, routes and template | PASS: [browser-final.json](browser-final.json), [static-audit.json](static-audit.json) |
| MB3–5: home trigger, bottom attachment, hover and dismissal | PASS: [browser-myths.json](browser-myths.json); card reaches the bottom at rest and on hover |
| MB6: responsive page and overlays | Six-width geometry PASS; selected phone/tablet/desktop views reviewed. Full physical-device coverage remains unverified |
| MB7: site theme, approved layout | PASS in reviewed views; original Dentist deck layout retained, palette themed and fonts loaded from CDN |
| MB8: catalogue, evidence, vote and saved question | PASS locally: all 11 answers and evidence links, vote, local submission and reload persistence. No live backend configured |
| MB9: shared services | Matching header, rail, footer, booking and chat assets; navigation checks PASS |
| MB10: analytics and masking | Existing event bridge and masking retained; complete per-event runtime matrix and production delivery unverified |

### Analytics evidence

The existing analytics adapter and booking scripts are retained. Booking and consent callbacks reached both test GA4 and Clarity sinks. Remaining events are inventoried in [analytics-inventory.md](analytics-inventory.md); an unobserved event is not counted as a runtime pass. Production GA4/Clarity collection was not contacted.

## Screenshot evidence

Home was manually inspected on desktop, tablet and phone for the source; rendered parameterized home was also reviewed on desktop and phone. Further visual review covered booking, consent, confirmation, chatbot, research/video cards and Myth Busters, with legal-page spot checks. Every listed width has captured evidence and automated geometry checks; this does not imply every screenshot/state received a separate manual inspection.

| Page | Captured widths / links |
|---|---|
| Home | [320](index-320.jpg) / [375](index-375.jpg) / [768](index-768.jpg) / [1024](index-1024.jpg) / [1440](index-1440.jpg) / [1900](index-1900.jpg) |
| Privacy | [320](privacy-policy-320.jpg) / [375](privacy-policy-375.jpg) / [768](privacy-policy-768.jpg) / [1024](privacy-policy-1024.jpg) / [1440](privacy-policy-1440.jpg) / [1900](privacy-policy-1900.jpg) |
| Terms | [320](terms-of-service-320.jpg) / [375](terms-of-service-375.jpg) / [768](terms-of-service-768.jpg) / [1024](terms-of-service-1024.jpg) / [1440](terms-of-service-1440.jpg) / [1900](terms-of-service-1900.jpg) |
| Myth Busters | [320](myths-page-320.jpg) / [375](myths-page-375.jpg) / [768](myths-page-768.jpg) / [1024](myths-page-1024.jpg) / [1440](myths-page-1440.jpg) / [1900](myths-page-1900.jpg) |

Interaction evidence: [booking-online](../../microsite-dentist-37-female-param/verification/booking-online.jpg), [booking-offline](../../microsite-dentist-37-female-param/verification/booking-offline.jpg), [consent-online](../../microsite-dentist-37-female-param/verification/consent-online.jpg), [confirmation-online](../../microsite-dentist-37-female-param/verification/confirmation-online.jpg), [confirmation-offline](../../microsite-dentist-37-female-param/verification/confirmation-offline.jpg), [chatbot-mobile](../../microsite-dentist-37-female-param/verification/chatbot-mobile.jpg), [chatbot-landscape](../../microsite-dentist-37-female-param/verification/chatbot-landscape.jpg), [facebook-populated](../../microsite-dentist-37-female-param/verification/facebook-populated.jpg), [banner-active](../../microsite-dentist-37-female-param/verification/banner-active.jpg), [gallery-lightbox](../../microsite-dentist-37-female-param/verification/gallery-lightbox.jpg).

Rechecked fixes: [FAQ phone](faq-375.jpg) and [FAQ desktop](faq-1440.jpg) restore the source/template heading treatment; [research phone](../../microsite-dentist-37-female-param/verification/research-375.jpg) confirms natural title-only card height. Sites 35 and 37 put the mobile hero appointment action before the facts to clear the chat launcher; final home captures and the full-rectangle overlap assertion verify the change.

## Limits and deployment-dependent checks

- Live appointment delivery, confirmation email/SMS, genuine availability, payment and production API credentials were not tested. The existing booking logic is unchanged; test API responses exercised both flows.
- Facebook SDK rendering and API states were simulated. Real Facebook embeds and configured YouTube playback on the deployment origin need real account/media data and network access.
- Native share sheets, dialer/WhatsApp handoff, physical phone keyboard, Safari/WebKit and device safe areas were not tested. Clipboard fallback, generated destinations and Chromium compact/landscape states were checked.
- Lighthouse performance scores, exhaustive interactive-state contrast, complete per-event analytics firing, cross-practice Myth Busters storage isolation and manual inspection of every captured width remain unverified. No claim of a production audit is made.
- New profiles have not been deployed. Source addresses, registration and practice identity are illustrative until real fields are supplied. No existing site was edited by this build. Concurrent Gynaecology changes were observed and left untouched.

## Assets and reproduction

See [image provenance](../assets/IMAGE-SOURCES.txt). Hero and About images are new AI-generated decorative dental scenes; feature artwork is original. These images differ across all four designs. Portraits and the three gallery images are reused from existing Dentist sites as permitted.

Shared local tooling lives in `Dentist/microsite-dentist-35-male/verification/`. `build.py --number 37 --kind source|param` builds only the selected new site; `qa.cjs 37 base|param SCOPE` runs local browser fixtures. The harness uses the installed Playwright/Chrome, Mustache and axe dependencies noted in its imports. `static_audit.py` verifies all eight new folders. `report.py` assembles these reports. Do not deploy the verification fixtures as doctor data.

### Recorded browser runs

| Run | Passed checks | Evidence |
|---|---:|---|
| assets | 3 | [browser-assets.json](browser-assets.json) |
| faq-visual | 4 | [browser-faq-visual.json](browser-faq-visual.json) |
| final | 4 | [browser-final.json](browser-final.json) |
| interactions | 7 | [browser-interactions.json](browser-interactions.json) |
| layout | 20 | [browser-layout.json](browser-layout.json) |
| myths | 9 | [browser-myths.json](browser-myths.json) |
