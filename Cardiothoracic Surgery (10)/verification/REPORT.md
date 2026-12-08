# Cardiothoracic Surgery microsite verification

8 December 2026 · Local Google Chrome · Ten standalone practices and their corresponding Mustache templates

[Desktop heroes](desktop-heroes.jpg) · [Tablet heroes](tablet-heroes.jpg) · [Phone heroes](phone-heroes.jpg) · [Services](services.jpg) · [Biographies](biographies.jpg) · [Patient guides](consultation-guides.jpg) · [Contact layouts](contacts.jpg) · [Booking and chat](interactive-states.jpg)

| Item | Status | Evidence and observations |
|---|---|---|
| Page and viewport coverage | PASS | 480 of 480 checks passed across all 80 pages at 320, 375, 768, 1024, 1440 and 1900 CSS pixels. Full-page captures are named `index-375.jpg`, `privacy-policy-768.jpg`, and so on in the individual evidence folders. |
| Appointment booking | PASS | 40 complete online and in-clinic booking tests passed, including required fields, calendar and timeslot, consent, submission and confirmation. Tests used synthetic identities and intercepted all appointment submissions. |
| Widgets and configurable sections | PASS | Tests exercised active, absent, expired and future banners, Facebook feed states, chat replies, social controls, FAQ, gallery keyboard operation, articles, videos, and conditional modes. |
| Accessibility and contrast | PASS | 160 axe page or dialog states. Lowest hero text-to-background sample **6.67:1** across 925 text runs. Each sampled hero has an accompanying contrast JSON. |
| Typography and font delivery | PASS | 12,580 font-size measurements, including widths immediately around responsive thresholds. Chrome requested and loaded the practice fonts and the regular, solid and brand icon faces from their CDN URLs. |
| Motion and responsive navigation | PASS | Reduced-motion mode was exercised on a phone viewport. Measured home layouts, desktop and hamburger navigation, gallery, booking, consent, and chat were checked in the browser. |
| Template and asset integrity | PASS | Four shared-footer checks per practice variant, retained template field inventory, multipart request fields compared with the live implementation, and unique hashes for specialty photography. [Static audit](static-audit.json) |
| Browser console, HTTP and request failures | PASS | 0 builds reported errors. The per-build logs contain browser errors, failed requests and response codes. |

**1161 of 1161 recorded browser checks passed.**

During visual review the Estuary credential panel and desktop statistics were adjusted for legibility. The service grids were revised to give long copy wider spans and to fill the final row. A duplicate relative research-image path was corrected. [2-base final asset check](2-base/final-visual.json)

The final evidence folders include the visit planner’s keyboard and touch selection, the selected-count announcement built into the markup, current desktop/phone service screens and contrast samples taken against the final photographs.

## Initial findings and final retests

The [initial failure log](initial-findings.json) records five checks from the first Estuary and Oxide runs. On the final Estuary rerun, check **Desktop and phone menu, Myth Busters coming soon, overlay hiding** in the [source results](1-base/browser-release.json) and [rendered results](1-param/browser-release.json). The latter also contains **Contact and rail destinations sync; share clipboard fallback**. The revised copy-feedback test captures the two-second confirmation at the time it appears. Check **No browser errors, missing files or failed requests** in the final Estuary source results, and **Final source and template asset, font and runtime errors** in the [Oxide retest](2-base/final-visual.json). The counts above use the last result for each of these findings.

## Practice evidence

| Practice | Local pages | Browser evidence | Lowest hero contrast |
|---|---|---|---:|
| 1. Dr. Samar Kulkarni · Estuary | [Source](../microsite-cardiothoracic-surgery-1-male/index.html) · [Template](../microsite-cardiothoracic-surgery-1-male-param/index.html) | [Source results](1-base/browser-release.json) · [Rendered results](1-param/browser-release.json) | 6.67:1 |
| 2. Dr. Rohan Basu · Oxide | [Source](../microsite-cardiothoracic-surgery-2-male/index.html) · [Template](../microsite-cardiothoracic-surgery-2-male-param/index.html) | [Source results](2-base/browser-release.json) · [Rendered results](2-param/browser-release.json) | 7.10:1 |
| 3. Dr. Ishaan Khanna · Sounding | [Source](../microsite-cardiothoracic-surgery-3-male/index.html) · [Template](../microsite-cardiothoracic-surgery-3-male-param/index.html) | [Source results](3-base/browser-release.json) · [Rendered results](3-param/browser-release.json) | 7.72:1 |
| 4. Dr. Manav Pillai · Banyan | [Source](../microsite-cardiothoracic-surgery-4-male/index.html) · [Template](../microsite-cardiothoracic-surgery-4-male-param/index.html) | [Source results](4-base/browser-release.json) · [Rendered results](4-param/browser-release.json) | 7.52:1 |
| 5. Dr. Devansh Rao · Axon | [Source](../microsite-cardiothoracic-surgery-5-male/index.html) · [Template](../microsite-cardiothoracic-surgery-5-male-param/index.html) | [Source results](5-base/browser-release.json) · [Rendered results](5-param/browser-release.json) | 7.49:1 |
| 6. Dr. Nikhil Shetty · Cinnabar | [Source](../microsite-cardiothoracic-surgery-6-male/index.html) · [Template](../microsite-cardiothoracic-surgery-6-male-param/index.html) | [Source results](6-base/browser-release.json) · [Rendered results](6-param/browser-release.json) | 7.81:1 |
| 7. Dr. Aditi Krishnan · Cobalt | [Source](../microsite-cardiothoracic-surgery-7-female/index.html) · [Template](../microsite-cardiothoracic-surgery-7-female-param/index.html) | [Source results](7-base/browser-release.json) · [Rendered results](7-param/browser-release.json) | 7.73:1 |
| 8. Dr. Leela Banerjee · Saffron | [Source](../microsite-cardiothoracic-surgery-8-female/index.html) · [Template](../microsite-cardiothoracic-surgery-8-female-param/index.html) | [Source results](8-base/browser-release.json) · [Rendered results](8-param/browser-release.json) | 8.32:1 |
| 9. Dr. Naina Dutta · Iris | [Source](../microsite-cardiothoracic-surgery-9-female/index.html) · [Template](../microsite-cardiothoracic-surgery-9-female-param/index.html) | [Source results](9-base/browser-release.json) · [Rendered results](9-param/browser-release.json) | 7.19:1 |
| 10. Dr. Saira Mirza · Porcelain | [Source](../microsite-cardiothoracic-surgery-10-female/index.html) · [Template](../microsite-cardiothoracic-surgery-10-female-param/index.html) | [Source results](10-base/browser-release.json) · [Rendered results](10-param/browser-release.json) | 7.00:1 |

## Composition review

The desktop and phone evidence below records the new visual hierarchy for each practice. The reference collection is the matching [Anaesthesiology source and template family](../../Anaesthesiology/verification/REPORT.md). The photographs are credited with each practice’s assets.

### 1. Estuary · Dr. Samar Kulkarni

Coronary bypass consultations. Gloock headings and DM Sans body text use #07584f for the primary brand and #a03b27 for actions. The dark text area and the portrait share an uninterrupted photograph. A full-width white strip carries the consultation details below. In Services, long and short cards alternate across three complete rows. The biography sits beside a clinical examination photo, and the patient guide keeps three topics beside the introduction. On the phone it reads name → portrait → credentials and booking → consultation modes and social links. The portrait measures 265 × 265 CSS pixels on desktop.

In the biography the desktop grid reads biography / clinical photograph. The desktop service rows contain 2, 2, 2 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](1-base/composition.json). [Desktop](1-base/index-1440.jpg) · [Phone](1-base/index-375.jpg) · [Rendered phone](1-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-1-male/assets/IMAGE-SOURCES.txt).

### 2. Oxide · Dr. Rohan Basu

Valve surgery consultations. Archivo Narrow headings and Source Sans 3 body text use #793b28 for the primary brand and #375c77 for actions. The portrait sits on the left over dark surgical photography. The name and qualifications form two light and rust-coloured panels on the right. The services heading and surgical still occupy their own column. In the biography, the title panel and narrative stack beside a photograph that crosses both rows. On the phone it reads name → portrait → credentials and booking → consultation modes and social links. The portrait measures 320 × 360 CSS pixels on desktop.

In the biography the desktop grid reads biolead / clinical photograph → bionote / clinical photograph. The desktop service rows contain 2, 1, 2, 1 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](2-base/composition.json). [Desktop](2-base/index-1440.jpg) · [Phone](2-base/index-375.jpg) · [Rendered phone](2-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-2-male/assets/IMAGE-SOURCES.txt).

### 3. Sounding · Dr. Ishaan Khanna

Thoracic surgical opinions. Space Mono headings and Inter body text use #253d82 for the primary brand and #834020 for actions. The title crosses the first two columns, leaving the right-hand edge for a clipped portrait. A full-width service opens the list and another closes it. The biography places the heading and narrative above a panoramic photograph. The guide places the selection count opposite the heading and offers three topics along the bottom. On the phone it reads name → credentials and booking → portrait → consultation modes and social links. The portrait measures 275 × 335 CSS pixels on desktop.

In the biography the desktop grid reads biolead / bionote → clinical photograph. The desktop service rows contain 1, 2, 2, 1 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](3-base/composition.json). [Desktop](3-base/index-1440.jpg) · [Phone](3-base/index-375.jpg) · [Rendered phone](3-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-3-male/assets/IMAGE-SOURCES.txt).

### 4. Banyan · Dr. Manav Pillai

Heart and lung surgery. Spectral headings and Nunito body text use #485621 for the primary brand and #8c384f for actions. The portrait stands over the consultation facts. A wide medical image sits beside a two-part biography, with a pale green reading area separate from the title. Broad opening and closing service cards enclose two pairs. The three preparation topics step down across the guide. On the phone it reads name → portrait → credentials and booking → consultation modes and social links. The portrait measures 300 × 300 CSS pixels on desktop.

In the biography the desktop grid reads clinical photograph / biolead → clinical photograph / bionote. The desktop service rows contain 1, 2, 2, 1 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](4-base/composition.json). [Desktop](4-base/index-1440.jpg) · [Phone](4-base/index-375.jpg) · [Rendered phone](4-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-4-male/assets/IMAGE-SOURCES.txt).

### 5. Axon · Dr. Devansh Rao

Aortic surgery consultations. Barlow Condensed headings and IBM Plex Mono body text use #364958 for the primary brand and #854224 for actions. The dark name panel shares a row with the consultation summary, while the credentials opposite the portrait close the hero. Services fall into two broad cards, three smaller cards and a full-width closing entry. The biography runs its title and lede across the top of a photograph and blue reading panel. On the phone it reads name → portrait → credentials and booking → consultation modes and social links. The portrait measures 245 × 288 CSS pixels on desktop.

In the biography the desktop grid reads biolead → clinical photograph / bionote. The desktop service rows contain 2, 3, 1 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](5-base/composition.json). [Desktop](5-base/index-1440.jpg) · [Phone](5-base/index-375.jpg) · [Rendered phone](5-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-5-male/assets/IMAGE-SOURCES.txt).

### 6. Cinnabar · Dr. Nikhil Shetty

Surgical second opinions. Playfair Display headings and Work Sans body text use #862e3a for the primary brand and #385a39 for actions. The title extends over the right of the hero, above the credentials and consultation summary. A surgical still aligns the services introduction with the main column. A centred biography heading introduces the photograph and narrative below. The guide uses a centred instruction above three independently selectable topics. On the phone it reads name → credentials and booking → portrait → consultation modes and social links. The portrait measures 279 × 358 CSS pixels on desktop.

In the biography the desktop grid reads biolead → clinical photograph / bionote. The desktop service rows contain 1, 2, 2, 1 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](6-base/composition.json). [Desktop](6-base/index-1440.jpg) · [Phone](6-base/index-375.jpg) · [Rendered phone](6-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-6-male/assets/IMAGE-SOURCES.txt).

### 7. Cobalt · Dr. Aditi Krishnan

Thoracic surgery consultations. Fahkwang headings and Instrument Sans body text use #244d76 for the primary brand and #8d3638 for actions. The title crosses above the portrait and credentials while consultation modes sit in a separate block on the right. The biography places the photograph beside the headline and uses a broad reading panel below. An enlarged guide topic sits beside two vertically stacked choices. On the phone it reads name → portrait → credentials and booking → consultation modes and social links. The portrait measures 232 × 232 CSS pixels on desktop.

In the biography the desktop grid reads clinical photograph / biolead → bionote. The desktop service rows contain 2, 2, 2 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](7-base/composition.json). [Desktop](7-base/index-1440.jpg) · [Phone](7-base/index-375.jpg) · [Rendered phone](7-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-7-female/assets/IMAGE-SOURCES.txt).

### 8. Saffron · Dr. Leela Banerjee

Heart valve and coronary care. DM Serif Text headings and Rethink Sans body text use #765216 for the primary brand and #5c427c for actions. The title and consultation facts occupy the left of the hero, paired with the portrait on the right. A dark booking band crosses the bottom. The biography uses two connected pale blocks to hold the heading and text next to a patient-care photograph. A wide closing topic completes the visit planner. On the phone it reads name → portrait → credentials and booking → consultation modes and social links. The portrait measures 288 × 316 CSS pixels on desktop.

In the biography the desktop grid reads biolead / clinical photograph → bionote / clinical photograph. The desktop service rows contain 2, 1, 2, 1 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](8-base/composition.json). [Desktop](8-base/index-1440.jpg) · [Phone](8-base/index-375.jpg) · [Rendered phone](8-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-8-female/assets/IMAGE-SOURCES.txt).

### 9. Iris · Dr. Naina Dutta

Recovery after chest surgery. Bricolage Grotesque headings and Mulish body text use #654674 for the primary brand and #216064 for actions. The cropped portrait separates the name from the qualifications. A wide white consultation strip anchors the bottom of the hero. Three service cards lead into two wider cards and a closing full-width consultation. The preparation checklist sits to the left of its title and selection summary. On the phone it reads name → credentials and booking → portrait → consultation modes and social links. The portrait measures 260 × 277 CSS pixels on desktop.

In the biography the desktop grid reads clinical photograph / biolead → clinical photograph / bionote. The desktop service rows contain 3, 2, 1 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](9-base/composition.json). [Desktop](9-base/index-1440.jpg) · [Phone](9-base/index-375.jpg) · [Rendered phone](9-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-9-female/assets/IMAGE-SOURCES.txt).

### 10. Porcelain · Dr. Saira Mirza

Cardiac surgery planning. Old Standard TT headings and Kantumruy Pro body text use #27555a for the primary brand and #8e4333 for actions. A long masthead crosses the hero. The portrait and qualifications sit at different heights below it. The biography opens with the title above a surgical-tray photograph, while the narrative occupies an offset light panel. A smaller clinical still separates the service introduction from its consultation cards. On the phone it reads name → portrait → credentials and booking → consultation modes and social links. The portrait measures 300 × 353 CSS pixels on desktop.

In the biography the desktop grid reads biolead / bionote → clinical photograph / bionote. The desktop service rows contain 1, 2, 2, 1 entries in order. Geometry, card surfaces and portrait contours are stored in the [composition measurements](10-base/composition.json). [Desktop](10-base/index-1440.jpg) · [Phone](10-base/index-375.jpg) · [Rendered phone](10-param/index-375.jpg) · [Image credits](../microsite-cardiothoracic-surgery-10-female/assets/IMAGE-SOURCES.txt).

## Dialog inspection

On desktop the clinic-visit form stays centred with the practice visible behind the backdrop. The phone consent panel has its own scroll area and keeps the agreement action below the notice. The confirmation dialog fits the phone viewport with its OK action visible. In short landscape the chat history can scroll while the input remains available. The mobile menu and the Myth Busters page retain access to booking. [Dialog and menu screenshots](interactive-states.jpg)

The visit planner preserves the topics’ reading order and announces the current selection count through its output element. Keyboard space and a touch selection were exercised in the browser. The comparison sheets hide fixed overlays while photographing individual sections. Cinnabar uses Playfair Display for headings and Saffron uses Rethink Sans for body text. The [Cinnabar font check](6-base/final-visual.json) and [Saffron font check](8-base/final-visual.json) record the computed names and loaded font faces. Full-page and interaction evidence keeps the original page chrome.

## Local fixtures and deployment checks

The browser served each source site directly and rendered each parameterized page from a synthetic doctor record. Google Fonts and Font Awesome were requested from the public CDNs. Template-owned storage image URLs were fulfilled from the corresponding local asset. Booking, chat, Facebook, analytics and availability services used test responses. Appointment and consent payloads recorded here contain fictional data only.

Production-origin storage permissions, live Facebook credentials, published CDN response headers, analytics collection, genuine appointment delivery, physical-device keyboards, native share sheets and assistive-technology announcements need verification on the deployed site. The mobile viewport and short landscape checks simulate available space in desktop Chrome.


[Live design and patient-information references](design-references.md)
