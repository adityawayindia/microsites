# Gastroenterology design review

17 December 2026 · [Comparison gallery](index.html) · [All profiles](overview.jpg) · [Original pages](before.jpg) · [Glass studies](sculptures.jpg) · [Legal and Myth Busters](secondary.jpg)

The 23 unassigned practices span sites 1–22 and 24. Site 23 and its template are unchanged. Each preview pairs the source with a rendered example using test records. Content and section counts can differ between these two records.

## Browser verification

| Item | Result | Evidence and corrections |
| --- | --- | --- |
| Profiles and services | Reviewed each pair | [Home page comparisons](index.html) cover 1440, 768 and 375 px. Reworked sites 8, 14, 19, 21 and 22 after review to improve portrait crops, action placement and separation from neighboring designs. |
| Responsive layout | Passed 598 home page checks | Both versions ran at widths of 320, 375, 480, 641, 721, 768, 844 landscape, 1024, 1111, 1201, 1260, 1440 and 1900 px. Restored the main wrapper and header booking trigger in 1 and 2. Corrected the compact contact labels and Share control for 24. |
| Secondary pages | Passed 414 viewport checks | Both versions of Privacy Policy, Terms of Service and Myth Busters at 1440, 768 and 375 px. The widget owns the page heading in its shadow DOM. A separate browser check located that heading and controls in all 46 copies. |
| Data and fallbacks | Passed 644 renders | [Template audit](parameter-audit.csv) covers 4 HTML and 3 SEO files per practice. Checked supported field names, 5 loops, section overrides and fallbacks, social flags, asset URLs, routes and agreement with the chatbot in §4a. No unresolved tags found. Site 24 retains follow-up notes and omits the four-step journey. |
| Page states | Passed 736 browser cases | [Results by practice](checks.csv) cover 4 page types at 1440 and 390 px with full, empty, partial and alternate records including a long name. Checked visible text, attributes and structured data. Checked the widget separately to distinguish ordinary closing CSS braces from template fields. |
| Patient actions | Passed local simulations | Checked mobile menus, consultation guides, FAQ, gallery and booking. Simulated online and in-clinic appointment requests on all 23 templates, including consent blocking, date and slot, attachment in the clinic flow, confirmation and booking event. No appointment reached the live service. |
| Type and sampled contrast | Passed sampled checks | Refreshed the light journey headings in 4, 6, 8, 11, 13, 15, 18, 20 and 22. Reviewed the new crops. The minimum sampled ratio was 5.67 to 1 across 12294 background samples on rendered home pages. |

### Computed typography

CSS pixels in Chrome at 100% zoom. The sizes below match §0.2 for the sampled roles. [Full measurements and loaded fonts](typography.csv).

| Width | Name | Hero label | About heading | Service title | Body | FAQ | Disclaimer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 | 61.56 | 13.68 | 32.49 | 20.52 | 15.39 | 19.665 | 11.97 |
| 768 | 47.0592 | 13.68 | 32.49 | 20.52 | 15.39 | 19.665 | 11.97 |
| 375 | 37.62 | 12.825 | 26.505 | 19.665 | 15.39 | 17.955 | 11.97 |

### Scope and limitations

The review used desktop Chrome with simulated screen sizes. Some long screenshots were recaptured at full document height to include offscreen glass panels. Fixed controls can appear lower in those images. The interaction tests used ordinary viewport heights. API, storage, analytics, social and video requests used local fixtures. The colored glass objects are custom 3D renders with reduced-motion support. The source portraits are the existing examples. The additional real photos illustrate settings and equipment. Photo links are available on each gallery card. The guide requires the static legal date placeholder where a date has not been supplied. The parameterized pages use the record date.

Most tests used cached CDN responses. Direct requests from the local preview of sites 1, 2 and 3 also returned HTTP 200 for Google font and Font Awesome files, covering all four typefaces and both icon families. Deployment, production-origin cache behavior, live API calls, the complete Myth Busters voting and submission matrix, physical devices, other browser engines, every possible text color, screen reader behavior and Lighthouse scores remain unverified.

## Site studies at 1440 and 390 pixels

- [1 · www.functionhealth.com](https://www.functionhealth.com/) — Keep the primary appointment action in the same visual group as the name, even when the image moves.
- [2 · www.apple.com](https://www.apple.com/health/) — Keep clear space around the central portrait and let colour sweep in from the edges.
- [3 · www.headspace.com](https://www.headspace.com/) — Stack discrete coloured areas into a short sequence and maintain a clear primary action.
- [4 · www.ideo.com](https://www.ideo.com/) — Use a clinical photograph as a wide opening to the editorial story. Keep the crop generous when it drops below the title.
- [5 · stripe.press](https://stripe.press/) — Separate the name and the short factual lines with a change of image scale.
- [6 · stripe.com](https://stripe.com/) — Set a strong diagonal against clear text, compressing the colour into an edge on small screens.
- [7 · www.apple.com](https://www.apple.com/watch/) — Collect patient actions into compact groups to give the longer copy room.
- [8 · www.eightsleep.com](https://www.eightsleep.com/) — Light a glass object against a deep, low-contrast field and carry that atmosphere into the appointment view.
- [9 · www.pentagram.com](https://www.pentagram.com/) — Use an offset picture grid to separate introductions from index entries on desktop and retain a strong crop on phones.
- [10 · www.oma.com](https://www.oma.com/) — Use the photographer’s negative space as a backdrop for independent pieces of information. Return copy to the grid on narrow screens.

## Individual design reviews

Each comparison covers the three structural changes, portrait, palette, phone order and live design reference. The gallery includes desktop, tablet and phone comparisons, selected secondary views and three booking states for every practice. Research and video cards keep the shared structure beneath separate headings.

### 1 · Dr. Arjun Mehta · Lagoon

For patients exploring digestive health and endoscopy, use a quieter, print-inspired introduction. Use #112f39 for text, #0a6470 for brand areas, #89dfcf and #c5e6fd for glass and #b43822 for actions.

Phone composition · phone layout · name, anatomical illustration, booking, credentials and then the figures. Stack discrete coloured areas into a short sequence and maintain a clear primary action. [www.headspace.com](https://www.headspace.com/)

| Section | This practice | Compared with 3 · Juniper |
| --- | --- | --- |
| Profile | A glass stomach fills a circular window above the figures. The doctor appears with his biography, so the first two sections introduce the specialty and physician in turn. | The tall green arch anchors the center. The patient can scan credentials and book on the left before reading the figures below. |
| Biography | A tall image beside a heading and a shaded biography inset | A photograph followed by a caption beside a raised reading panel |
| Services | A wide featured first service followed by paired entries | Two columns of numbered entries under a horizontal photo heading |

[Compare source and template](1/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-1-male/index.html) · [Legal and Myth Busters](1/pages.webp) · [Booking states](1/booking.webp)

Sampled minimum contrast 5.67 to 1.

### 2 · Dr. Sarah Jenkins · Azalea

For patients exploring digestive health and endoscopy, use a bright, open profile. A folded asymmetrical corner with a second plane keeps the physician prominent. Use #381c32 for text, #862b55 for brand areas, #f4bbcb and #e9ddc2 for glass and #075a60 for actions.

Phone layout · social rail to the left of the portrait with the heading below. Separate the name and the short factual lines with a change of image scale. [stripe.press](https://stripe.press/)

| Section | This practice | Compared with 10 · Banyan |
| --- | --- | --- |
| Profile | The portrait and appointment sit on opposite sides of a column of qualifications. A folded frame picks up the pink glass cube. | A round portrait faces a cluster of pink prisms. The name and appointment occupy the other side of a narrow ledger of qualifications. |
| Biography | A full-height central image separating the introduction from the biography | A lede above a left-hand narrative with a stepped image on the right |
| Services | Vertical picture on the left beside a two-column catalogue | Numbered strips beneath a wide photographic panorama |

[Compare source and template](2/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-2-female/index.html) · [Legal and Myth Busters](2/pages.webp) · [Booking states](2/booking.webp)

Sampled minimum contrast 6.86 to 1.

### 3 · Dr. Ishaan Gokhale · Juniper

For patients exploring “Digestive symptoms and investigations”, use a bright, open profile. A tall arch rising out of a stepped base keeps the physician prominent. Use #12312e for text, #17604b for brand areas, #addec1 and #f9d3a1 for glass and #9b3318 for actions.

Phone composition · phone layout · portrait first, followed by name, appointment and credentials. Keep clear space around the central portrait and let colour sweep in from the edges. [www.apple.com](https://www.apple.com/health/)

| Section | This practice | Compared with 1 · Lagoon |
| --- | --- | --- |
| Profile | The tall green arch anchors the center. The patient can scan credentials and book on the left before reading the figures below. | A glass stomach fills a circular window above the figures. The doctor appears with his biography, so the first two sections introduce the specialty and physician in turn. |
| Biography | A photograph followed by a caption beside a raised reading panel | A tall image beside a heading and a shaded biography inset |
| Services | Two columns of numbered entries under a horizontal photo heading | A wide featured first service followed by paired entries |

[Compare source and template](3/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-3-male/index.html) · [Legal and Myth Busters](3/pages.webp) · [Booking states](3/booking.webp)

Sampled minimum contrast 6.27 to 1.

### 4 · Dr. Devansh Nair · Nocturne

For patients exploring “Endoscopy and follow-up visits”, use a low-light editorial introduction. A full-height panel with offset inset lines keeps the physician prominent. Use #201e45 for text, #343474 for brand areas, #cdc8ff and #fad799 for glass and #b13228 for actions.

Phone composition · phone layout · name above a left social rail and portrait with booking below. Collect patient actions into compact groups to give the longer copy room. [www.apple.com](https://www.apple.com/watch/)

| Section | This practice | Compared with 7 · Hearth |
| --- | --- | --- |
| Profile | Three stacked tiles separate the framed portrait from the name. Each holds a single fact, with the action placed just below the credentials. | The cropped corners echo the glazed ribs. Facts sit between a large portrait and a shorter consultation summary. |
| Biography | A framed introduction on the left of a photograph with the narrative below | Panoramic photograph between introductory copy and the biography |
| Services | Numbered strips beneath a wide photographic panorama | Full-width ruled rows beneath a centred masthead and photo |

[Compare source and template](4/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-4-male/index.html) · [Legal and Myth Busters](4/pages.webp) · [Booking states](4/booking.webp)

Sampled minimum contrast 6.25 to 1.

### 5 · Dr. Anirudh Sen · Amalfi

For patients exploring “Food, reflux and digestion”, use a bright, open profile. A swept edge over a rounded colour field keeps the physician prominent. Use #102953 for text, #1f5397 for brand areas, #b3dafa and #f9eca0 for glass and #953311 for actions.

Phone composition · phone layout · name and booking above the portrait, followed by details. Use the photographer’s negative space as a backdrop for independent pieces of information. Return copy to the grid on narrow screens. [www.oma.com](https://www.oma.com/)

| Section | This practice | Compared with 12 · Mauve |
| --- | --- | --- |
| Profile | A spiral balances the sloped right edge of the portrait. The figures stop at the photograph so the image extends alongside the whole profile. | The violet medallion frames the portrait on the right. Three facts stack at left with booking directly below. |
| Biography | The heading and lede flank a round image above the full narrative | A large clinical image with the introduction crossing its edge |
| Services | A two-column directory under a banner with the photo between title and summary | Offset rows of three below a left-aligned image and a right-hand introduction |

[Compare source and template](5/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-5-male/index.html) · [Legal and Myth Busters](5/pages.webp) · [Booking states](5/booking.webp)

Sampled minimum contrast 6.52 to 1.

### 6 · Dr. Kiran Hegde · Saffron

For patients exploring “Liver and digestive reviews”, use a bright, open profile. A diagonal cut aligned to the portrait keeps the physician prominent. Use #341d1a for text, #923d1b for brand areas, #ffc69a and #f3e2be for glass and #006057 for actions.

Phone composition · phone layout · name and credentials above the portrait and booking. Light a glass object against a deep, low-contrast field and carry that atmosphere into the appointment view. [www.eightsleep.com](https://www.eightsleep.com/)

| Section | This practice | Compared with 19 · Rowan |
| --- | --- | --- |
| Profile | A narrow vertical stack of numbers and a copper helix divide the wide name from the booking line. An angled portrait repeats the slant. | An angled portrait rises beside a blue glass vessel. The facts group sits below the appointment button. |
| Biography | A horizontal picture over the opening copy, with a tall narrative opposite | A large clinical image with the introduction crossing its edge |
| Services | Compact service list with photography and title on the right | Numbered strips beneath a wide photographic panorama |

[Compare source and template](6/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-6-male/index.html) · [Legal and Myth Busters](6/pages.webp) · [Booking states](6/booking.webp)

Sampled minimum contrast 5.96 to 1.

### 7 · Dr. Raghav Bhatia · Hearth

For patients exploring “Bowel health in context”, use a quieter, print-inspired introduction. A square crop with clipped opposite corners keeps the physician prominent. Use #482517 for text, #743725 for brand areas, #f0cb94 and #f0cfcd for glass and #6339a3 for actions.

Phone composition · phone layout · profile heading over the portrait, social icons running along its right edge. Use a clinical photograph as a wide opening to the editorial story. Keep the crop generous when it drops below the title. [www.ideo.com](https://www.ideo.com/)

| Section | This practice | Compared with 20 · Porcelain |
| --- | --- | --- |
| Profile | The cropped corners echo the glazed ribs. Facts sit between a large portrait and a shorter consultation summary. | A broad portrait with folded corners faces two separate columns for the doctor and practice. A small blush droplet rests on the frame. |
| Biography | Panoramic photograph between introductory copy and the biography | A full-height central image separating the introduction from the biography |
| Services | Full-width ruled rows beneath a centred masthead and photo | Offset rows of three below a left-aligned image and a right-hand introduction |

[Compare source and template](7/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-7-male/index.html) · [Legal and Myth Busters](7/pages.webp) · [Booking states](7/booking.webp)

Sampled minimum contrast 6.63 to 1.

### 8 · Dr. Mihir Dalal · Delft

For patients exploring “Scans, symptoms and next steps”, use a low-light editorial introduction. An offset print with a rectangular colour tab keeps the physician prominent. Use #102b35 for text, #1e5968 for brand areas, #a7d2e1 and #e5f4c0 for glass and #9e371a for actions.

Phone composition · phone layout · portrait and immediate booking above the name and profile details. Keep the primary appointment action in the same visual group as the name, even when the image moves. [www.functionhealth.com](https://www.functionhealth.com/)

| Section | This practice | Compared with 22 · Mulberry |
| --- | --- | --- |
| Profile | A drop suspended over three rings gives the upper corner a focal point. A low band divides the practice facts from the external links. | A vertical panel of translucent figures separates the photograph and name. A pink molecular study sits underneath the figures. |
| Biography | A full-width heading above a photo and a pair of text columns | A portrait-format photo at the far right of an editorial text block |
| Services | Three columns beside a full-width introduction with the photo at the right | A wide featured first service followed by paired entries |

[Compare source and template](8/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-8-male/index.html) · [Legal and Myth Busters](8/pages.webp) · [Booking states](8/booking.webp)

Sampled minimum contrast 6.39 to 1.

### 9 · Dr. Aditya Kulkarni · Lapis

For patients exploring “Consultations for the whole digestive tract”, use a low-light editorial introduction. A full-height panel with offset inset lines keeps the physician prominent. Use #151e46 for text, #23488c for brand areas, #b3cdfb and #dacbf3 for glass and #b22a49 for actions.

Phone composition · phone layout · portrait, name and profile facts followed by the booking action. Keep clear space around the central portrait and let colour sweep in from the edges. [www.apple.com](https://www.apple.com/health/)

| Section | This practice | Compared with 15 · Sundial |
| --- | --- | --- |
| Profile | The small links form a slim outer column alongside the name. A cross overlaps the portrait margin, clear of the face. | A cut-corner photograph and small glass clock share the right edge. Figures introduce the reader to the practice before the central name and booking. |
| Biography | A masthead over an offset photo and a narrow biography | A framed introduction on the left of a photograph with the narrative below |
| Services | A narrow introductory column next to stacked service panels | Compact service list with photography and title on the right |

[Compare source and template](9/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-9-male/index.html) · [Legal and Myth Busters](9/pages.webp) · [Booking states](9/booking.webp)

Sampled minimum contrast 6.37 to 1.

### 10 · Dr. Arvind Menon · Banyan

For patients exploring “Liver consultations and continuing care”, use a quieter, print-inspired introduction. A circular portrait in concentric rings keeps the physician prominent. Use #381c30 for text, #7e3a54 for brand areas, #fac7cc and #fce3a0 for glass and #20545b for actions.

Phone composition · phone layout · tall image with a right social rail above the name and action. Stack discrete coloured areas into a short sequence and maintain a clear primary action. [www.headspace.com](https://www.headspace.com/)

| Section | This practice | Compared with 2 · Azalea |
| --- | --- | --- |
| Profile | A round portrait faces a cluster of pink prisms. The name and appointment occupy the other side of a narrow ledger of qualifications. | The portrait and appointment sit on opposite sides of a column of qualifications. A folded frame picks up the pink glass cube. |
| Biography | A lede above a left-hand narrative with a stepped image on the right | A full-height central image separating the introduction from the biography |
| Services | Numbered strips beneath a wide photographic panorama | Vertical picture on the left beside a two-column catalogue |

[Compare source and template](10/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-10-male/index.html) · [Legal and Myth Busters](10/pages.webp) · [Booking states](10/booking.webp)

Sampled minimum contrast 6.79 to 1.

### 11 · Dr. Neel Rajan · Traverse

For patients exploring “Reflux and upper digestive care”, use a bright, open profile. An offset print with a rectangular colour tab keeps the physician prominent. Use #1a2841 for text, #2c4c7b for brand areas, #bdcbea and #ecae96 for glass and #902352 for actions.

Phone composition · phone layout · name over the portrait with credentials before the appointment action. Use an offset picture grid to separate introductions from index entries on desktop and retain a strong crop on phones. [www.pentagram.com](https://www.pentagram.com/)

| Section | This practice | Compared with 14 · Boreal |
| --- | --- | --- |
| Profile | The name runs above a cropped portrait and a separate column of facts. The glass loop fits alongside the introduction. | An arched portrait sits opposite an upper row of name, appointment and glass coil. A short line of facts ends at the frame. |
| Biography | A portrait-format photo at the far right of an editorial text block | A horizontal picture over the opening copy, with a tall narrative opposite |
| Services | A two-column directory under a banner with the photo between title and summary | Offset rows of three below a left-aligned image and a right-hand introduction |

[Compare source and template](11/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-11-male/index.html) · [Legal and Myth Busters](11/pages.webp) · [Booking states](11/booking.webp)

Sampled minimum contrast 6.17 to 1.

### 12 · Dr. Pranav Sethi · Mauve

For patients exploring “Care after an acute illness”, use a low-light editorial introduction. An oval lens with a translucent surround keeps the physician prominent. Use #2b2045 for text, #543588 for brand areas, #d5baf4 and #c2e1eb for glass and #985009 for actions.

Phone layout · social rail to the left of the portrait with the heading below. Set a strong diagonal against clear text, compressing the colour into an edge on small screens. [stripe.com](https://stripe.com/)

| Section | This practice | Compared with 5 · Amalfi |
| --- | --- | --- |
| Profile | The violet medallion frames the portrait on the right. Three facts stack at left with booking directly below. | A spiral balances the sloped right edge of the portrait. The figures stop at the photograph so the image extends alongside the whole profile. |
| Biography | A large clinical image with the introduction crossing its edge | The heading and lede flank a round image above the full narrative |
| Services | Offset rows of three below a left-aligned image and a right-hand introduction | A two-column directory under a banner with the photo between title and summary |

[Compare source and template](12/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-12-male/index.html) · [Legal and Myth Busters](12/pages.webp) · [Booking states](12/booking.webp)

Sampled minimum contrast 6.02 to 1.

### 13 · Dr. Omkar Naik · Estuary

For patients exploring “Abdominal symptoms and nutrition”, use a bright, open profile. A swept edge over a rounded colour field keeps the physician prominent. Use #103439 for text, #055e5e for brand areas, #99e1de and #f4b39e for glass and #973519 for actions.

Phone composition · phone layout · portrait first, followed by name, appointment and credentials. Keep the primary appointment action in the same visual group as the name, even when the image moves. [www.functionhealth.com](https://www.functionhealth.com/)

| Section | This practice | Compared with 24 · Fig |
| --- | --- | --- |
| Profile | A sail-shaped portrait divides the name and the consultation details. An aqua leaf cluster sits beneath the name. | A glass flower and the portrait sit beneath the name. A tall stack at right keeps consultation options together. The follow-up notes stay in their own section. |
| Biography | The heading and lede flank a round image above the full narrative | A photograph followed by a caption beside a raised reading panel |
| Services | Three columns beside a full-width introduction with the photo at the right | Two-column list with the title and image in an inset left column |

[Compare source and template](13/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-13-male/index.html) · [Legal and Myth Busters](13/pages.webp) · [Booking states](13/booking.webp)

Sampled minimum contrast 5.80 to 1.

### 14 · Dr. Samar Vaid · Boreal

For patients exploring “Bowel assessment and screening”, use a low-light editorial introduction. A tall arch rising out of a stepped base keeps the physician prominent. Use #2f1a31 for text, #633c5e for brand areas, #e2bdce and #c7d9ba for glass and #006252 for actions.

Phone composition · phone layout · portrait, name and profile facts followed by the booking action. Use a clinical photograph as a wide opening to the editorial story. Keep the crop generous when it drops below the title. [www.ideo.com](https://www.ideo.com/)

| Section | This practice | Compared with 22 · Mulberry |
| --- | --- | --- |
| Profile | An arched portrait sits opposite an upper row of name, appointment and glass coil. A short line of facts ends at the frame. | A vertical panel of translucent figures separates the photograph and name. A pink molecular study sits underneath the figures. |
| Biography | A horizontal picture over the opening copy, with a tall narrative opposite | A portrait-format photo at the far right of an editorial text block |
| Services | Offset rows of three below a left-aligned image and a right-hand introduction | A wide featured first service followed by paired entries |

[Compare source and template](14/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-14-male/index.html) · [Legal and Myth Busters](14/pages.webp) · [Booking states](14/booking.webp)

Sampled minimum contrast 7.18 to 1.

### 15 · Dr. Varun Prabhu · Sundial

For patients exploring “Inflammatory bowel care”, use a bright, open profile. A square crop with clipped opposite corners keeps the physician prominent. Use #2a321a for text, #465c29 for brand areas, #d3e496 and #f4d6b9 for glass and #9c3520 for actions.

Phone layout · name and booking above the portrait, followed by details. Set a strong diagonal against clear text, compressing the colour into an edge on small screens. [stripe.com](https://stripe.com/)

| Section | This practice | Compared with 9 · Lapis |
| --- | --- | --- |
| Profile | A cut-corner photograph and small glass clock share the right edge. Figures introduce the reader to the practice before the central name and booking. | The small links form a slim outer column alongside the name. A cross overlaps the portrait margin, clear of the face. |
| Biography | A framed introduction on the left of a photograph with the narrative below | A masthead over an offset photo and a narrow biography |
| Services | Compact service list with photography and title on the right | A narrow introductory column next to stacked service panels |

[Compare source and template](15/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-15-male/index.html) · [Legal and Myth Busters](15/pages.webp) · [Booking states](15/booking.webp)

Sampled minimum contrast 6.38 to 1.

### 16 · Dr. Naveen Pillai · Iris

For patients exploring “Liver tests and digestive assessment”, use a bright, open profile. A full-height panel with offset inset lines keeps the physician prominent. Use #202348 for text, #464a86 for brand areas, #c7c5ff and #f9cebd for glass and #912442 for actions.

Phone composition · phone layout · profile heading over the portrait, social icons running along its right edge. Collect patient actions into compact groups to give the longer copy room. [www.apple.com](https://www.apple.com/watch/)

| Section | This practice | Compared with 14 · Boreal |
| --- | --- | --- |
| Profile | The appointment sits beside a small violet shell. The name spans the credentials and action, above a short strip of facts. | An arched portrait sits opposite an upper row of name, appointment and glass coil. A short line of facts ends at the frame. |
| Biography | A full-width heading above a photo and a pair of text columns | A horizontal picture over the opening copy, with a tall narrative opposite |
| Services | Vertical picture on the left beside a two-column catalogue | Offset rows of three below a left-aligned image and a right-hand introduction |

[Compare source and template](16/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-16-male/index.html) · [Legal and Myth Busters](16/pages.webp) · [Booking states](16/booking.webp)

Sampled minimum contrast 6.62 to 1.

### 17 · Dr. Tara Basu · Persimmon

For patients exploring “Recurring symptoms and review”, use a quieter, print-inspired introduction. A tall arch rising out of a stepped base keeps the physician prominent. Use #3d1c19 for text, #8b3634 for brand areas, #f8b59a and #fce2bd for glass and #1b5266 for actions.

Phone layout · name over the portrait with credentials before the appointment action. Separate the name and the short factual lines with a change of image scale. [stripe.press](https://stripe.press/)

| Section | This practice | Compared with 24 · Fig |
| --- | --- | --- |
| Profile | A stem of rose glass marks the left margin. The doctor sits at the center of a tall arch, with the appointment group to its right. | A glass flower and the portrait sit beneath the name. A tall stack at right keeps consultation options together. The follow-up notes stay in their own section. |
| Biography | A lede above a left-hand narrative with a stepped image on the right | A photograph followed by a caption beside a raised reading panel |
| Services | Three columns beside a full-width introduction with the photo at the right | Two-column list with the title and image in an inset left column |

[Compare source and template](17/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-17-female/index.html) · [Legal and Myth Busters](17/pages.webp) · [Booking states](17/booking.webp)

Sampled minimum contrast 6.31 to 1.

### 18 · Dr. Meera Gadgil · Frost

For patients exploring “Procedures and preparation”, use a bright, open profile. A circular portrait in concentric rings keeps the physician prominent. Use #16304a for text, #1d4e78 for brand areas, #b9dcf2 and #bcecdd for glass and #984121 for actions.

Phone composition · phone layout · tall image with a right social rail above the name and action. Use an offset picture grid to separate introductions from index entries on desktop and retain a strong crop on phones. [www.pentagram.com](https://www.pentagram.com/)

| Section | This practice | Compared with 13 · Estuary |
| --- | --- | --- |
| Profile | The circular crop and a small translucent arch are held on a diagonal field. The booking button sits directly below the name. | A sail-shaped portrait divides the name and the consultation details. An aqua leaf cluster sits beneath the name. |
| Biography | A tall image beside a heading and a shaded biography inset | The heading and lede flank a round image above the full narrative |
| Services | Two columns of numbered entries under a horizontal photo heading | Three columns beside a full-width introduction with the photo at the right |

[Compare source and template](18/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-18-female/index.html) · [Legal and Myth Busters](18/pages.webp) · [Booking states](18/booking.webp)

Sampled minimum contrast 6.11 to 1.

### 19 · Dr. Leela Krishnan · Rowan

For patients exploring “Liver imaging and assessment”, use a low-light editorial introduction. A diagonal cut aligned to the portrait keeps the physician prominent. Use #162939 for text, #165470 for brand areas, #abd5e9 and #f5bfb1 for glass and #982d21 for actions.

Phone composition · phone layout · social rail to the left of the portrait with the heading below. Use the photographer’s negative space as a backdrop for independent pieces of information. Return copy to the grid on narrow screens. [www.oma.com](https://www.oma.com/)

| Section | This practice | Compared with 6 · Saffron |
| --- | --- | --- |
| Profile | An angled portrait rises beside a blue glass vessel. The facts group sits below the appointment button. | A narrow vertical stack of numbers and a copper helix divide the wide name from the booking line. An angled portrait repeats the slant. |
| Biography | A large clinical image with the introduction crossing its edge | A horizontal picture over the opening copy, with a tall narrative opposite |
| Services | Numbered strips beneath a wide photographic panorama | Compact service list with photography and title on the right |

[Compare source and template](19/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-19-female/index.html) · [Legal and Myth Busters](19/pages.webp) · [Booking states](19/booking.webp)

Sampled minimum contrast 6.59 to 1.

### 20 · Dr. Ananya Rao · Porcelain

For patients exploring “Swallowing and upper GI visits”, use a quieter, print-inspired introduction. A folded asymmetrical corner with a second plane keeps the physician prominent. Use #422637 for text, #653852 for brand areas, #f4d3c4 and #c3dafa for glass and #0b5859 for actions.

Phone composition · phone layout · name, portrait, booking, credentials and then the figures. Use a clinical photograph as a wide opening to the editorial story. Keep the crop generous when it drops below the title. [www.ideo.com](https://www.ideo.com/)

| Section | This practice | Compared with 7 · Hearth |
| --- | --- | --- |
| Profile | A broad portrait with folded corners faces two separate columns for the doctor and practice. A small blush droplet rests on the frame. | The cropped corners echo the glazed ribs. Facts sit between a large portrait and a shorter consultation summary. |
| Biography | A full-height central image separating the introduction from the biography | Panoramic photograph between introductory copy and the biography |
| Services | Offset rows of three below a left-aligned image and a right-hand introduction | Full-width ruled rows beneath a centred masthead and photo |

[Compare source and template](20/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-20-female/index.html) · [Legal and Myth Busters](20/pages.webp) · [Booking states](20/booking.webp)

Sampled minimum contrast 7.35 to 1.

### 21 · Dr. Rhea Desai · Seagrass

For patients exploring “Bowel symptoms and follow-up”, use a bright, open profile. An oval lens with a translucent surround keeps the physician prominent. Use #0e3432 for text, #145a54 for brand areas, #97e5d1 and #e3eca2 for glass and #943146 for actions.

Phone composition · phone layout · portrait first, followed by name, appointment and credentials. Light a glass object against a deep, low-contrast field and carry that atmosphere into the appointment view. [www.eightsleep.com](https://www.eightsleep.com/)

| Section | This practice | Compared with 3 · Juniper |
| --- | --- | --- |
| Profile | Practice facts form a column next to a circular portrait. Qualifications and the action share the right-hand edge. | The tall green arch anchors the center. The patient can scan credentials and book on the left before reading the figures below. |
| Biography | A masthead over an offset photo and a narrow biography | A photograph followed by a caption beside a raised reading panel |
| Services | Full-width ruled rows beneath a centred masthead and photo | Two columns of numbered entries under a horizontal photo heading |

[Compare source and template](21/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-21-female/index.html) · [Legal and Myth Busters](21/pages.webp) · [Booking states](21/booking.webp)

Sampled minimum contrast 6.13 to 1.

### 22 · Dr. Nandita Sarin · Mulberry

For patients exploring “Gallbladder and pancreas reviews”, use a low-light editorial introduction. An offset print with a rectangular colour tab keeps the physician prominent. Use #391629 for text, #6e203c for brand areas, #e9b2ca and #f0cc9a for glass and #00605a for actions.

Phone composition · phone layout · portrait and immediate booking above the name and profile details. Keep the primary appointment action in the same visual group as the name, even when the image moves. [www.functionhealth.com](https://www.functionhealth.com/)

| Section | This practice | Compared with 14 · Boreal |
| --- | --- | --- |
| Profile | A vertical panel of translucent figures separates the photograph and name. A pink molecular study sits underneath the figures. | An arched portrait sits opposite an upper row of name, appointment and glass coil. A short line of facts ends at the frame. |
| Biography | A portrait-format photo at the far right of an editorial text block | A horizontal picture over the opening copy, with a tall narrative opposite |
| Services | A wide featured first service followed by paired entries | Offset rows of three below a left-aligned image and a right-hand introduction |

[Compare source and template](22/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-22-female/index.html) · [Legal and Myth Busters](22/pages.webp) · [Booking states](22/booking.webp)

Sampled minimum contrast 6.84 to 1.

### 24 · Dr. Mira Kapoor · Fig

For patients exploring “What brings you in?”, use a quieter, print-inspired introduction. A swept edge over a rounded colour field keeps the physician prominent. Use #341e3a for text, #613762 for brand areas, #eac7dc and #f9cea5 for glass and #08595e for actions.

Phone composition · phone layout · name above a left social rail and portrait with booking below. Keep clear space around the central portrait and let colour sweep in from the edges. [www.apple.com](https://www.apple.com/health/)

| Section | This practice | Compared with 13 · Estuary |
| --- | --- | --- |
| Profile | A glass flower and the portrait sit beneath the name. A tall stack at right keeps consultation options together. The follow-up notes stay in their own section. | A sail-shaped portrait divides the name and the consultation details. An aqua leaf cluster sits beneath the name. |
| Biography | A photograph followed by a caption beside a raised reading panel | The heading and lede flank a round image above the full narrative |
| Services | Two-column list with the title and image in an inset left column | Three columns beside a full-width introduction with the photo at the right |

[Compare source and template](24/pair.webp) · [Open source](../../Gastroenterology%20(24)/microsite-gastroenterology-24-female/index.html) · [Legal and Myth Busters](24/pages.webp) · [Booking states](24/booking.webp)

Sampled minimum contrast 6.72 to 1.
