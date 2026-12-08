# Anaesthesiology microsites — verification

8 December 2026 · Local Chromium/Chrome · Ten source sites and ten rendered Mustache templates.

The collection contains six male and four female fictional practice profiles. Each practice has four pages, two distinct licensed clinical photographs and its own portrait treatment. Myth Busters displays **Coming soon** on all twenty builds.

[Desktop comparison](hero-base-1440.jpg) · [Tablet comparison](hero-base-768.jpg) · [Phone comparison](hero-base-375.jpg) · [Supporting sections](page-base-1440.jpg) · [Booking and chat](interaction-states.jpg)

## Motion and patient-guide follow-up

Each practice has a different three-stroke portrait frame and entrance motion. The patient guide lets visitors select discussion topics for the current page. The selected count is announced to assistive technology. Long legal pages have a reading-progress line in browsers that support scroll-driven animations. [Portrait animation comparison](portrait-motion.webp)

Local Chrome checks passed on all ten source sites and all ten rendered templates at 320, 375, 768 and 1440 CSS pixels. The checks covered keyboard selection, touch input, multiple selections, clearing selections, one-time section entrances, mobile navigation, booking and chat opening, both legal pages, and the Myth Busters placeholder. The new guide controls measured at least 11.56:1 text contrast and 44 CSS pixels in height. The final run loaded the CDN typefaces and Font Awesome fonts. Switching to reduced motion removed the new portrait, photo and title animations while keeping the complete frame and checklist available. I also repeated the online and offline booking flows on the Tidal source and the rendered Kiln template. All four test bookings passed validation, consent, submission and confirmation against the local fixture. With JavaScript disabled, both pages still displayed the three patient-guide topics.

## Results

| Check | Result | Evidence and fixes |
|---|---|---|
| Layout and navigation | Passed | All 80 pages at 320, 375, 768, 1024, 1440 and 1900 CSS px. The home-page geometry check also covers 640, 920, 921 and 1200 px. |
| Booking | Passed | 40 online/offline submissions across the source/template pairs. 20 additional submissions exercised file upload, weekly availability and the confirmation dialog. Every booking request used a synthetic identity and an intercepted response. |
| Accessibility and contrast | Passed | 180 page or dialog states checked. The dial-code button now announces its visible dial code and selected country. The lowest sampled hero text/background contrast was **5.98:1** across 862 text runs. |
| Responsive type | Passed | 12,580 computed font measurements. The dynamically inserted success heading, message and OK button were measured while open. |
| Configurable content | Passed in fixture | Enabled and disabled appointment modes, banner schedules, Facebook feed, sparse and populated FAQ/gallery/research/video records, gallery order, service counts 4–7, long names and escaped text. |
| Media and integrations | Checked locally | Each build loaded browser font files from Google Fonts and Font Awesome. The source poster uses a per-practice photograph. The video check verifies click-to-embed behavior. Facebook SDK rendering, chat responses, API requests and analytics callbacks used fixtures. |
| Architecture | Passed | The [static audit](static-audit.json) checks file inventory, identical footers within each build, canonical routes, retained template fields, image mappings, and multipart field names against the live booking implementation. |

### Results by practice

| Practice | Source and template | Evidence | Checks | Lowest sampled hero contrast |
|---|---|---|---:|---:|
| 1. Dr. Arjun Dev | [Source](../microsite-anaesthesiology-1-male/index.html) · [Template](../microsite-anaesthesiology-1-male-param/index.html) | [base](1-base/browser-release.json) · [forms](1-base/browser-integration.json) / [param](1-param/browser-release.json) · [forms](1-param/browser-integration.json) | 96 | 6.54:1 |
| 2. Dr. Vikram Sen | [Source](../microsite-anaesthesiology-2-male/index.html) · [Template](../microsite-anaesthesiology-2-male-param/index.html) | [base](2-base/browser-release.json) · [forms](2-base/browser-integration.json) / [param](2-param/browser-release.json) · [forms](2-param/browser-integration.json) | 96 | 7.94:1 |
| 3. Dr. Kabir Suri | [Source](../microsite-anaesthesiology-3-male/index.html) · [Template](../microsite-anaesthesiology-3-male-param/index.html) | [base](3-base/browser-release.json) · [forms](3-base/browser-integration.json) / [param](3-param/browser-release.json) · [forms](3-param/browser-integration.json) | 96 | 7.84:1 |
| 4. Dr. Neil Varma | [Source](../microsite-anaesthesiology-4-male/index.html) · [Template](../microsite-anaesthesiology-4-male-param/index.html) | [base](4-base/browser-release.json) · [forms](4-base/browser-integration.json) / [param](4-param/browser-release.json) · [forms](4-param/browser-integration.json) | 96 | 7.05:1 |
| 5. Dr. Rahul Iyer | [Source](../microsite-anaesthesiology-5-male/index.html) · [Template](../microsite-anaesthesiology-5-male-param/index.html) | [base](5-base/browser-release.json) · [forms](5-base/browser-integration.json) / [param](5-param/browser-release.json) · [forms](5-param/browser-integration.json) | 96 | 6.25:1 |
| 6. Dr. Aditya Rao | [Source](../microsite-anaesthesiology-6-male/index.html) · [Template](../microsite-anaesthesiology-6-male-param/index.html) | [base](6-base/browser-release.json) · [forms](6-base/browser-integration.json) / [param](6-param/browser-release.json) · [forms](6-param/browser-integration.json) | 96 | 6.84:1 |
| 7. Dr. Meera Shah | [Source](../microsite-anaesthesiology-7-female/index.html) · [Template](../microsite-anaesthesiology-7-female-param/index.html) | [base](7-base/browser-release.json) · [forms](7-base/browser-integration.json) / [param](7-param/browser-release.json) · [forms](7-param/browser-integration.json) | 96 | 5.98:1 |
| 8. Dr. Ananya Menon | [Source](../microsite-anaesthesiology-8-female/index.html) · [Template](../microsite-anaesthesiology-8-female-param/index.html) | [base](8-base/browser-release.json) · [forms](8-base/browser-integration.json) / [param](8-param/browser-release.json) · [forms](8-param/browser-integration.json) | 96 | 6.19:1 |
| 9. Dr. Ira Mukherjee | [Source](../microsite-anaesthesiology-9-female/index.html) · [Template](../microsite-anaesthesiology-9-female-param/index.html) | [base](9-base/browser-release.json) · [forms](9-base/browser-integration.json) / [param](9-param/browser-release.json) · [forms](9-param/browser-integration.json) | 96 | 7.49:1 |
| 10. Dr. Tara Desai | [Source](../microsite-anaesthesiology-10-female/index.html) · [Template](../microsite-anaesthesiology-10-female-param/index.html) | [base](10-base/browser-release.json) · [forms](10-base/browser-integration.json) / [param](10-param/browser-release.json) · [forms](10-param/browser-integration.json) | 96 | 7.06:1 |

The `base` and `param` evidence folders also contain full-page screenshots at 375, 768 and 1440 px, legal and Myth Busters screens, the mobile menu and gallery, and both booking modes. `booking-accessibility-final.json` records the country-selector and confirmation retests. `hero-contrast-*.json` contains luminance ratios sampled behind actual text positions, with overlay controls temporarily hidden for background sampling. `font-sizes.json` records each responsive measurement.

## Design briefs and structural comparisons

The intended audience is patients preparing for anaesthesia and their families. Each composition keeps the doctor, appointment action, consultation modes and language information visible. The specialty folder initially contained only `.gitkeep`. The build uses the previously verified Dentist 35 source/template pair for shared interaction markup. Its reference home pages show the original hero, biography and services at [desktop](../../artifacts/dentist-35-38/35-base/index-1440.jpg) and [phone](../../artifacts/dentist-35-38/35-base/index-375.jpg).

### 1. Tidal — Dr. Arjun Dev

An oval at the edge of a theatre panorama leaves the name and appointment action on the deep teal side. DM Serif Text and DM Sans sit on #f4faf7, with #0d5058 for brand areas, #c4e6df for secondary surfaces and #9b422e for primary actions.

| Section | Composition |
|---|---|
| About | A broad image precedes a narrower biography. |
| Services and supporting sections | Three equally weighted service columns lead to a horizontal preparation guide. |
| Phone | A right-aligned oval separates the dark masthead from the booking block. |

[Desktop](./1-base/index-1440.jpg) · [Tablet](./1-base/index-768.jpg) · [Phone](./1-base/index-375.jpg) · [Rendered template](./1-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-1-male/assets/IMAGE-SOURCES.txt)

### 2. Lantern — Dr. Vikram Sen

A clipped brass-coloured portrait fills the tall left column. Credentials and availability stack on the right. Barlow Condensed and Barlow sit on #fffbf4, with #754225 for brand areas, #f3d7a9 for secondary surfaces and #50458d for primary actions.

| Section | Composition |
|---|---|
| About | The photograph follows the biography and has alternating corner cuts. |
| Services and supporting sections | The section introduction occupies its own margin beside a two-column directory. |
| Phone | The portrait leads. The title overlaps its lower margin on an opaque panel. |

[Desktop](./2-base/index-1440.jpg) · [Tablet](./2-base/index-768.jpg) · [Phone](./2-base/index-375.jpg) · [Rendered template](./2-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-2-male/assets/IMAGE-SOURCES.txt)

### 3. Meridian — Dr. Kabir Suri

An octagonal portrait separates the identity from a fact column, recalling the faces of clinical instruments. Archivo Narrow and Work Sans sit on #f6f8fd, with #294593 for brand areas, #dce7fb for secondary surfaces and #8b3158 for primary actions.

| Section | Composition |
|---|---|
| About | A vertical rule divides the photograph from a broad reading column. |
| Services and supporting sections | Each entry has a dedicated title and description column in a full-width ruled list. |
| Phone | The ruled title spans the phone width. A second row pairs the octagonal portrait and credentials, with availability below. |

[Desktop](./3-base/index-1440.jpg) · [Tablet](./3-base/index-768.jpg) · [Phone](./3-base/index-375.jpg) · [Rendered template](./3-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-3-male/assets/IMAGE-SOURCES.txt)

### 4. Canopy — Dr. Neil Varma

A leaf-shaped portrait leans into a field of green. The reading panel keeps the name legible over the oximeter. Young Serif and Source Sans 3 sit on #f8faf2, with #355c32 for brand areas, #e1edc6 for secondary surfaces and #8e3d46 for primary actions.

| Section | Composition |
|---|---|
| About | The image and biography meet on separate, leaf-shaped tinted surfaces. |
| Services and supporting sections | Alternating leafy tiles lead into stacked guide notes and a split contact section. |
| Phone | A large portrait precedes the name. The biography and alternate service entries retain the green paper treatment. |

[Desktop](./4-base/index-1440.jpg) · [Tablet](./4-base/index-768.jpg) · [Phone](./4-base/index-375.jpg) · [Rendered template](./4-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-4-male/assets/IMAGE-SOURCES.txt)

### 5. Signal — Dr. Rahul Iyer

A wide title rule and dark operating-room panorama bracket separate portrait and monitoring panels. Space Mono and Instrument Sans sit on #f5f8fa, with #344454 for brand areas, #d3e1e9 for secondary surfaces and #a23925 for primary actions.

| Section | Composition |
|---|---|
| About | A heavy baseline anchors the photograph next to the biography. |
| Services and supporting sections | Four-sided panels share a thin grid, followed by a three-part theatre guide. |
| Phone | The title keeps its red edge, with the consultation facts on a pale blue-grey panel. |

[Desktop](./5-base/index-1440.jpg) · [Tablet](./5-base/index-768.jpg) · [Phone](./5-base/index-375.jpg) · [Rendered template](./5-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-5-male/assets/IMAGE-SOURCES.txt)

### 6. Aubergine — Dr. Aditya Rao

A centered masthead sits above a tapered cameo, with credentials and availability in separate side columns. Baskervville and Mulish sit on #fbf7fa, with #5d355a for brand areas, #edddeb for secondary surfaces and #216464 for primary actions.

| Section | Composition |
|---|---|
| About | A shallow panoramic photo crosses the full text spread. Biography and introduction occupy different columns. |
| Services and supporting sections | Bordered columns resemble a journal contents page. Contact details sit beside their introduction. |
| Phone | The title is centered above the cameo. The full-width biography image becomes a shallow strip. |

[Desktop](./6-base/index-1440.jpg) · [Tablet](./6-base/index-768.jpg) · [Phone](./6-base/index-375.jpg) · [Rendered template](./6-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-6-male/assets/IMAGE-SOURCES.txt)

### 7. Ochre — Dr. Meera Shah

A shield-shaped portrait sits below the ochre title. A separate availability panel sits above the appointment details. Bricolage Grotesque and DM Sans sit on #fffcf3, with #755115 for brand areas, #f5e4b7 for secondary surfaces and #1d5867 for primary actions.

| Section | Composition |
|---|---|
| About | The picture shifts to the far side of the text, which carries a bottom rule. |
| Services and supporting sections | Alternating ochre surfaces form a two-column index. A three-part preparation guide leads to a two-tone contact card. |
| Phone | The title spans the phone width, with the shield portrait and warm booking panel alongside each other from 370 px. Alternate directory entries retain tinted surfaces. |

[Desktop](./7-base/index-1440.jpg) · [Tablet](./7-base/index-768.jpg) · [Phone](./7-base/index-375.jpg) · [Rendered template](./7-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-7-female/assets/IMAGE-SOURCES.txt)

### 8. Cerulean — Dr. Ananya Menon

A wide lens-shaped portrait sits opposite the masthead and facts. A separate dark band holds credentials and the booking action. Fahkwang and Kantumruy Pro sit on #f5fbfc, with #185775 for brand areas, #d3ebf3 for secondary surfaces and #7e3c52 for primary actions.

| Section | Composition |
|---|---|
| About | Photography occupies the larger of two columns with a single rounded lower corner. |
| Services and supporting sections | Two parallel service lists use icons in the margin. Preparation notes are stacked beside the guide heading. |
| Phone | The lens remains broad while the blue portrait and availability surfaces soften at opposite corners. |

[Desktop](./8-base/index-1440.jpg) · [Tablet](./8-base/index-768.jpg) · [Phone](./8-base/index-375.jpg) · [Rendered template](./8-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-8-female/assets/IMAGE-SOURCES.txt)

### 9. Carmine — Dr. Ira Mukherjee

The folio portrait sits beside a wide masthead. Credentials and practice facts form two adjoining panels underneath. Gloock and Rethink Sans sit on #fff9f6, with #853a45 for brand areas, #f4d9d5 for secondary surfaces and #345947 for primary actions.

| Section | Composition |
|---|---|
| About | Horizontal rules frame the reading column and a smaller image sits at its outer edge. |
| Services and supporting sections | A broad service directory sits to the right of its editorial introduction. |
| Phone | The folio portrait leads into a dark red title block, followed by a ruled one-column service directory. |

[Desktop](./9-base/index-1440.jpg) · [Tablet](./9-base/index-768.jpg) · [Phone](./9-base/index-375.jpg) · [Rendered template](./9-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-9-female/assets/IMAGE-SOURCES.txt)

### 10. Kiln — Dr. Tara Desai

A beveled portrait and stone-coloured inset title sit above separate credentials and availability blocks. Chivo and Spectral sit on #fbfaf7, with #5c5549 for brand areas, #e5ded3 for secondary surfaces and #834026 for primary actions.

| Section | Composition |
|---|---|
| About | The biography sits on its own paper surface beside an asymmetric image. |
| Services and supporting sections | Small icon-and-text entries form a two-column register. Contact details occupy the wider side of the final spread. |
| Phone | From 370 px, credentials sit beside the beveled portrait. The inset biography and offset availability border continue down the phone layout. |

[Desktop](./10-base/index-1440.jpg) · [Tablet](./10-base/index-768.jpg) · [Phone](./10-base/index-375.jpg) · [Rendered template](./10-param/index-1440.jpg) · [Image credits](../microsite-anaesthesiology-10-female/assets/IMAGE-SOURCES.txt)

## Research and review

Live references reviewed on 8 December 2026. The desktop and phone render comparison covers Aman, Stripe Press, Vitsœ and Awwwards.

- The reservation action stays accessible above the imagery. The mobile version uses a wide booking control. [Aman](https://www.aman.com/)
- A title, cover and author line occupy distinct planes. On mobile a single cover fills the space between its captions. [Stripe Press](https://stripe.press/)
- A wide photograph carries the feature beside a narrow description. The mobile layout places its title immediately beneath the image. [Vitsœ](https://www.vitsoe.com/us)
- The wide filter strip reflows into phone columns. This informed compact availability and language groups. [Awwwards architecture directory](https://www.awwwards.com/websites/architecture/)
- The architecture-led clinic hero and procedure matrix informed Canopy’s relationship between imagery and services. [Dorf Doktorin on Dribbble](https://dribbble.com/shots/27661826-Dorf-Doktorin-Medical-Clinic-Healthcare-Web-Design)
- The three colour-coded stages informed the arrangement of patient guidance and contact sections. [VITTA branding and wayfinding on Behance](https://www.behance.net/gallery/124832011/VITTA-Branding-e-Wayfinding)

The designs preserve the shared publication and YouTube components. Per-practice image credit files identify all twenty editorial photographs and their original sources. The demo portraits and gallery are documented generated repository assets. The shared chatbot mark, telephone-country flags and video play control retain their application identities. [Pexels License](https://www.pexels.com/license/)

The static patient material covers preparing for a discussion, monitoring and recovery. The bundled FAQ PDF has no Anaesthesiology section. Static examples use original specialty questions, and templates continue to render the configured doctor FAQ pairs. The publication and video credit the outside authors. [Royal College of Anaesthetists patient information](https://www.rcoa.ac.uk/patients/patient-information-resources/patient-information-leaflets-video-resources/you-your-anaesthetic) · [WHO-WFSA publication](https://pubmed.ncbi.nlm.nih.gov/29734240/) · [Anaesthesia explained](https://www.youtube.com/watch?v=C2-TJ01oeQw)

## Design acceptance checks

| Check | Observed evidence |
|---|---|
| D1 · Direction | The ten briefs above connect portrait shapes, imagery and colour roles to patient-facing information. |
| D2 · Composition | Each brief compares three structural choices. The supplied comparison boards show their effect across the collection. |
| D3 · Finish | Photo paths, country-selector labels, lower-contrast photo regions, tablet statistics and the mobile booking label were corrected and rechecked. |
| D4 · Usability | Each design retains visible booking, the ordered navigation, profile actions and recognizable contact information. |
| D5 · Mobile | Tablet statistics have room for complete labels. The full header appointment label and long doctor names were measured at 320, 375, 390, 480 and 640 px in 200 combinations. |
| D6 · Consistency | Paired stylesheets and static editorial photographs match. Footer markup is identical across the four pages of each build. |

The final header screenshots are `phone-entry.jpg` inside each evidence folder. Detailed measurements are in `header-wrap.json` and `browser-responsive.json`.

## Representative computed text sizes

| Role | 375 px | 768 px | 1440 px |
|---|---:|---:|---:|
| hero name | 37.620 | 47.059 | 61.560 |
| doctor specialty | 25.650 | 25.650 | 30.780 |
| section title | 26.505 | 32.490 | 32.490 |
| body text | 15.390 | 15.390 | 15.390 |
| service name | 19.665 | 20.520 | 20.520 |
| FAQ question | 17.955 | 19.665 | 19.665 |
| header CTA | 11.115 | 12.825 | 15.390 |
| booking field | 13.680 | 13.680 | 13.680 |
| chat input | 13.680 | 13.680 | 13.680 |
| footer disclaimer | 11.970 | 11.970 | 11.970 |

## Verification boundaries

The builds are local. The GCS asset URLs, analytics and production account provisioning need the deployed doctor slug and credentials. The test server rendered real Mustache templates and served the matching local asset files for storage requests. It intercepted DigiDr writes, Facebook SDK responses, video player documents and analytics delivery. External provider playback, real appointment creation or notifications, deployed-origin font loading and live analytics ingestion remain unverified. The viewport tests used desktop Chromium emulation. Native phone keyboards, physical-device assistive technology and other browser engines were outside this run. A formal Lighthouse or manual screen-reader audit was not performed.

