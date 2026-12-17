# ENT

17 December 2026 · [Open review gallery](index.html) · [Originals](before.jpg) · [Redesigns](overview.jpg) · [Glass studies](sculptures.jpg) · [Other pages](secondary.jpg)

## Scope and evidence

The review covers the 22 unassigned ENT microsites numbered 2 through 23 and their 22 parameterized versions. The assigned first site was excluded. Sites 2 and 3 retain the same sample doctor with independent designs. The rendered examples use sample records, including extra qualifications, contact data and videos to exercise the templates. All services, booking responses, tracking and submissions in the browser tests were simulated locally.

| Check | Observed result |
| --- | --- |
| Visual inspection | Reviewed the 22 practice comparisons individually at 1440, 768 and 375 px, including their mobile portraits, service layouts, contact, publications, gallery and FAQs. [Compare](index.html) |
| Layout and interactions | 572 home page checks. Tested both versions at 320, 375, 480, 641, 721, 768, 844 landscape, 1024, 1111, 1201, 1260, 1440 and 1900 px. Checked menus, opening booking, the consultation guide, gallery, FAQ, asset loading and text overflow. [Measurements](typography.csv) |
| Portraits | Used circular, clipped, diagonal and balanced corner treatments without top arches. Checked all four computed corner radii for each version at every home page width. [Measurements](hero-corners.csv) |
| Legal and Myth Busters | 396 checks across 132 pages at three widths, with the widget heading and controls inside its shadow root. Checked the specialty widget for embedded fonts. |
| Parameterization | Tested 154 files with four records per template, giving 616 renders. The homepage has 25 override pairs. Checks cover conditional fields, data loops, file paths, SEO, structured data, analytics, the shared chatbot and unresolved braces. [Template audit](parameter-audit.csv) |
| Browser states | 704 combinations of practice, page, record and viewport. Tested populated, empty, partial and alternative records including a long name. Checked the rendered document, metadata, URLs, attributes and specialty widget. |
| Appointments | 22 online and 22 clinic scenarios with test data. Checked availability, slots, keyboard upload, consent blocking, confirmation and the simulated submission event. Final adjustments to the profile spacing and icon contrast were checked again in the layout pass. |
| Contrast | Sampled text against the rendered backgrounds of the populated templates at 1440 and 390 px. 11,628 points, lowest sampled ratio 5.70 to 1. The sample covers visible labels and prose. |
| Status | No outstanding failures in the recorded checks. [Per-site results](checks.csv) |

## Visual refinements

Corrected the booking upload preview, profile slug and FAQ shortcuts for 2 and 3. Improved the contrast of small credential icons on 19 and closed the space between the name and appointment on 22. Each design has its own rendered glass object. The motion follows the reduced motion setting. Static and parameterized versions use matching main stylesheets and maintain separate left-aligned publications and video sections.

## Test boundaries

Git flags one whitespace-only line in each of the four newly synchronized chatbot scripts for 2 and 3. These scripts preserve the verbatim code required by section 4a of parameterization.md. The archive verification files use a descriptive label for the old storage example.

Headless Chrome on Windows with responsive viewport sizes. Most runs use a local cache of the CDN responses. 6 direct font checks loaded font binaries from a local page through the CDNs. Deployed origins, production patient records, external video streams, live analytics, real appointment delivery, Safari, Firefox and physical devices are outside these results.

The new photographs are illustrative stock images. Existing physician images were preserved. The example doctor portraits are illustrative. The glass ornaments are rendered from three-dimensional geometry into transparent WebP files. The images in this gallery include sample data, and the booking screens include fictitious test details.

## Design briefs and comparisons

References were viewed on desktop and mobile on 17 December 2026. Each comparison identifies another practice with a related composition, then compares the hero, biography and services.

## 02 · Dr. Arjun Mehta · Resonance

[Full comparison](2/pair.webp) · [Other pages](2/pages.webp) · [Booking](2/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-2-male/assets/PHOTO-CREDITS.md)

The wide credential panel keeps registration and language information together for a first visit.

**On a phone**  Name, portrait and appointment, then the credentials. The ornament stays at the portrait edge.

**Type and color**  Plus Jakarta Sans with DM Sans. Ink, brand, primary tint, second tint and action use #0f2347, #164687, #80dffd, #cae2ff, #b0314d, respectively.

**Design reference**  [www.lumafield.com](https://www.lumafield.com/) on desktop and phone, 17 December 2026. The contrast of white type and compact controls on a dark graduated image informed the hero background and translucent surfaces. The actions remain grouped on a phone.

| Area | Resonance | Comparison with 19 · Sounding |
| --- | --- | --- |
| Hero | A navy panel pairs a large right portrait with a compact glass spiral and a left column for booking | A diagonal portrait on the right faces a narrow column of figures and light credentials on deep navy. A bright acoustic motif and matching icons bring attention to the short profile. |
| About | A broad photograph alongside the lead with the biography below | Heading over three columns for the image, lead and biography |
| Services | A three-column collection below a compact heading and image | Ruled pairs of services below a three-part masthead |

Minimum sampled contrast 6.18 to 1.

## 03 · Dr. Arjun Mehta · Pearwood

[Full comparison](3/pair.webp) · [Other pages](3/pages.webp) · [Booking](3/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-3-male/assets/PHOTO-CREDITS.md)

A continuous base for practice figures lets visitors compare consultation modes before booking.

**On a phone**  A thin column of social controls runs down the left side of the photo and title. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #40291a, #75522a, #f5c384, #f5e6ce, #a2371b, respectively.

**Design reference**  [stripe.press](https://stripe.press/) on desktop and phone, 17 December 2026. The gap between a book illustration, title and publication details suggested a separate object and a compact set of credentials. These elements stack around the portrait at smaller widths.

| Area | Pearwood | Comparison with 6 · Linden |
| --- | --- | --- |
| Hero | A warm tuning fork divides a left portrait from a serif introduction | A folded green background connects a left-hand portrait to a wide name panel with a separate vertical column of social controls. The dark final block highlights the consultation options. |
| About | An image between the heading and lead, above the biography | The image separates title and lead from the longer text |
| Services | A single list with a photo and heading to the right | Two columns below a photograph set between the title and description |

Minimum sampled contrast 5.74 to 1.

## 04 · Dr. Aarav Menon · Sonata

[Full comparison](4/pair.webp) · [Other pages](4/pages.webp) · [Booking](4/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-4-male/assets/PHOTO-CREDITS.md)

The appointment bar sits directly under the qualifications to make it easy to find during a quick scan.

**On a phone**  The appointment follows the name and precedes the photo. The ornament stays at the portrait edge.

**Type and color**  Lora with DM Sans. Ink, brand, primary tint, second tint and action use #312639, #604a6d, #dbc8ee, #ffe0bf, #864365, respectively.

**Design reference**  [www.apple.com](https://www.apple.com/airpods-pro/) on desktop and phone, 17 December 2026. The single large object and sparse surrounding type informed the contrast between a prominent portrait and a smaller sound study. The small object moves to the photo on mobile.

| Area | Sonata | Comparison with 9 · Seaglass |
| --- | --- | --- |
| Hero | An acoustic waveform precedes the name and a circular portrait on a pearl background | A circular portrait anchors one edge of a sea-green layout and social controls occupy a slim column on the other. The central glass coil draws the eye back to the appointment area. |
| About | Wide introduction followed by writing on the left and an image on the right | Photo and lead stacked together beside the long text |
| Services | Ruled pairs of services below a three-part masthead | Three cards per row under a split introduction |

Minimum sampled contrast 6.16 to 1.

## 05 · Dr. Kabir Sethi · Deepwater

[Full comparison](5/pair.webp) · [Other pages](5/pages.webp) · [Booking](5/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-5-male/assets/PHOTO-CREDITS.md)

Visitors can read the practice history without looking through the booking controls.

**On a phone**  Portrait, title and credentials sit above booking and the statistics. The ornament stays at the portrait edge.

**Type and color**  Manrope with DM Sans. Ink, brand, primary tint, second tint and action use #071d3b, #124274, #61c5e9, #d9f4ff, #a0342c, respectively.

**Design reference**  [www.ideo.com](https://www.ideo.com/) on desktop and phone, 17 December 2026. The broad image with a narrow edge and offset title informed the arrangement of the photo and name. The phone layout brings them into a shorter reading sequence.

| Area | Deepwater | Comparison with 13 · Stereo |
| --- | --- | --- |
| Hero | A cut-corner portrait divides the booking area from a tall statistical panel against deep blue | A central portrait sits between a compact name column and tall practice statistics beside a slim social rail. A pair of glass forms and concentric waves pick up the hearing theme without interfering with the text. |
| About | A long image between the title and two columns of prose | An image on the right alongside the heading and both text blocks |
| Services | One highlighted service before paired cards | A single list with a photo and heading to the right |

Minimum sampled contrast 6.99 to 1.

## 06 · Dr. Neel Shah · Linden

[Full comparison](6/pair.webp) · [Other pages](6/pages.webp) · [Booking](6/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-6-male/assets/PHOTO-CREDITS.md)

The dark final block highlights the consultation options.

**On a phone**  A slim line of controls sits left of the title and image. Statistics precede credentials. The ornament stays at the portrait edge.

**Type and color**  Outfit with DM Sans. Ink, brand, primary tint, second tint and action use #25321e, #3b5a34, #dff09b, #f1e9c6, #8b3b18, respectively.

**Design reference**  [www.otoset.com](https://www.otoset.com/) on desktop and phone, 17 December 2026. The warm field and edge portrait on the All Ears landing page informed the placement of the accent colour and face. The mobile crop keeps the doctor in view.

| Area | Linden | Comparison with 3 · Pearwood |
| --- | --- | --- |
| Hero | A folded green background connects a left-hand portrait to a wide name panel with a separate vertical column of social controls | A warm tuning fork divides a left portrait from a serif introduction. A continuous base for practice figures lets visitors compare consultation modes before booking. |
| About | The image separates title and lead from the longer text | An image between the heading and lead, above the biography |
| Services | Two columns below a photograph set between the title and description | A single list with a photo and heading to the right |

Minimum sampled contrast 6.43 to 1.

## 07 · Dr. Rohan Iyer · Frequency

[Full comparison](7/pair.webp) · [Other pages](7/pages.webp) · [Booking](7/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-7-male/assets/PHOTO-CREDITS.md)

The open pale background around the qualifications keeps the central text easy to read.

**On a phone**  Portrait, introduction and appointment first. The statistics close the section. The ornament stays at the portrait edge.

**Type and color**  Sora with DM Sans. Ink, brand, primary tint, second tint and action use #1c2833, #305263, #a3d7e0, #dedfec, #b13725, respectively.

**Design reference**  [www.pentagram.com](https://www.pentagram.com/) on desktop and phone, 17 December 2026. The variation in editorial image sizes informed the sequence of portrait, clinical photography and gallery. The image sequence becomes vertical on phones.

| Area | Frequency | Comparison with 13 · Stereo |
| --- | --- | --- |
| Hero | A square portrait opens the layout followed by the doctor name and a separate right column of statistics | A central portrait sits between a compact name column and tall practice statistics beside a slim social rail. A pair of glass forms and concentric waves pick up the hearing theme without interfering with the text. |
| About | The picture heads a short introduction beside a longer reading column | An image on the right alongside the heading and both text blocks |
| Services | One column of services alongside the introduction and photo | A single list with a photo and heading to the right |

Minimum sampled contrast 6.14 to 1.

## 08 · Dr. Vivaan Deshmukh · Bordeaux

[Full comparison](8/pair.webp) · [Other pages](8/pages.webp) · [Booking](8/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-8-male/assets/PHOTO-CREDITS.md)

The contrasting credential strip helps separate the appointment button from the profile details.

**On a phone**  The portrait leads, followed by the name and action, with the social controls at right. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #421429, #782846, #fdb4c7, #f6e0d8, #a33242, respectively.

**Design reference**  [www.phonak.com](https://www.phonak.com/en-us) on desktop and phone, 17 December 2026. The luminous portrait against a deep field informed the bright profile against the dark section. The header condenses into a menu at narrow widths.

| Area | Bordeaux | Comparison with 11 · Ultraviolet |
| --- | --- | --- |
| Hero | A rose glass knot balances a translucent name panel on burgundy opposite a curved portrait | A violet glass hourglass sits between the portrait and a bright name panel with an action below. Qualifications span the area under the sculpture so that longer entries have room to wrap. |
| About | A narrower image to the left of the full introduction | A wide photograph with a compact reading column on the right |
| Services | Paired cards beside a tall introduction | A full-width photo over a table of services |

Minimum sampled contrast 6.75 to 1.

## 09 · Dr. Advaith Rao · Seaglass

[Full comparison](9/pair.webp) · [Other pages](9/pages.webp) · [Booking](9/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-9-male/assets/PHOTO-CREDITS.md)

The central glass coil draws the eye back to the appointment area.

**On a phone**  The portrait separates the name from the qualifications and booking. The ornament stays at the portrait edge.

**Type and color**  Manrope with DM Sans. Ink, brand, primary tint, second tint and action use #0d393a, #08635c, #72edcf, #d2f3e2, #125b6d, respectively.

**Design reference**  [www.headspace.com](https://www.headspace.com/) on desktop and phone, 17 December 2026. The unequal tinted panels and light navigation suggested different surface areas for facts and actions. The mobile layout stacks the panels.

| Area | Seaglass | Comparison with 4 · Sonata |
| --- | --- | --- |
| Hero | A circular portrait anchors one edge of a sea-green layout and social controls occupy a slim column on the other | An acoustic waveform precedes the name and a circular portrait on a pearl background. The appointment bar sits directly under the qualifications to make it easy to find during a quick scan. |
| About | Photo and lead stacked together beside the long text | Wide introduction followed by writing on the left and an image on the right |
| Services | Three cards per row under a split introduction | Ruled pairs of services below a three-part masthead |

Minimum sampled contrast 6.06 to 1.

## 10 · Dr. Kartik Banerjee · Chamber

[Full comparison](10/pair.webp) · [Other pages](10/pages.webp) · [Booking](10/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-10-male/assets/PHOTO-CREDITS.md)

Placing the name and appointment together gives repeat visitors a short path to booking.

**On a phone**  The portrait follows the title with the social controls on the right. The ornament stays at the portrait edge.

**Type and color**  Lora with DM Sans. Ink, brand, primary tint, second tint and action use #351923, #7e333f, #f7c0a6, #ffefd4, #793139, respectively.

**Design reference**  [stripe.press](https://stripe.press/) on desktop and phone, 17 December 2026. The gap between a book illustration, title and publication details suggested a separate object and a compact set of credentials. These elements stack around the portrait at smaller widths.

| Area | Chamber | Comparison with 4 · Sonata |
| --- | --- | --- |
| Hero | An angled frame faces two text columns with a small coil below the qualifications | An acoustic waveform precedes the name and a circular portrait on a pearl background. The appointment bar sits directly under the qualifications to make it easy to find during a quick scan. |
| About | Heading over three columns for the image, lead and biography | Wide introduction followed by writing on the left and an image on the right |
| Services | A wide clinical photo followed by rows with aligned headings and descriptions | Ruled pairs of services below a three-part masthead |

Minimum sampled contrast 7.19 to 1.

## 11 · Dr. Dhruv Mehta · Ultraviolet

[Full comparison](11/pair.webp) · [Other pages](11/pages.webp) · [Booking](11/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-11-male/assets/PHOTO-CREDITS.md)

Qualifications span the area under the sculpture so that longer entries have room to wrap.

**On a phone**  The appointment sits between the portrait and name. The header always identifies the doctor. The ornament stays at the portrait edge.

**Type and color**  Sora with DM Sans. Ink, brand, primary tint, second tint and action use #21173d, #493184, #d3b1ff, #c6dafa, #823477, respectively.

**Design reference**  [www.lumafield.com](https://www.lumafield.com/) on desktop and phone, 17 December 2026. The contrast of white type and compact controls on a dark graduated image informed the hero background and translucent surfaces. The actions remain grouped on a phone.

| Area | Ultraviolet | Comparison with 8 · Bordeaux |
| --- | --- | --- |
| Hero | A violet glass hourglass sits between the portrait and a bright name panel with an action below | A rose glass knot balances a translucent name panel on burgundy opposite a curved portrait. The contrasting credential strip helps separate the appointment button from the profile details. |
| About | A wide photograph with a compact reading column on the right | A narrower image to the left of the full introduction |
| Services | A full-width photo over a table of services | Paired cards beside a tall introduction |

Minimum sampled contrast 6.18 to 1.

## 12 · Dr. Arnav Joshi · Marigold

[Full comparison](12/pair.webp) · [Other pages](12/pages.webp) · [Booking](12/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-12-male/assets/PHOTO-CREDITS.md)

The profile figures end at the portrait edge to keep the controls separate.

**On a phone**  Name and qualifications precede the portrait and action. The ornament stays at the portrait edge.

**Type and color**  Plus Jakarta Sans with DM Sans. Ink, brand, primary tint, second tint and action use #3a291b, #78501f, #ffce64, #ffe5c9, #94361b, respectively.

**Design reference**  [www.otoset.com](https://www.otoset.com/) on desktop and phone, 17 December 2026. The warm field and edge portrait on the All Ears landing page informed the placement of the accent colour and face. The mobile crop keeps the doctor in view.

| Area | Marigold | Comparison with 20 · Saffron |
| --- | --- | --- |
| Hero | A warm sunlit portrait sits between the booking column and a glass fan with the social buttons below it | A long horizontal specialty label leads to a central gold-framed portrait and a separate faceted ornament. The left text treatment keeps the qualifications close to the booking control. |
| About | Photo and title aligned above the lead and biography | A long image between the title and two columns of prose |
| Services | Two columns of short entries beside a photo and heading | Paired cards beside a tall introduction |

Minimum sampled contrast 5.97 to 1.

## 13 · Dr. Siddharth Nair · Stereo

[Full comparison](13/pair.webp) · [Other pages](13/pages.webp) · [Booking](13/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-13-male/assets/PHOTO-CREDITS.md)

A pair of glass forms and concentric waves pick up the hearing theme without interfering with the text.

**On a phone**  The appointment follows the name and precedes the photo. The ornament stays at the portrait edge.

**Type and color**  Outfit with DM Sans. Ink, brand, primary tint, second tint and action use #12314b, #2b5483, #99cdfb, #cff7f5, #1d5481, respectively.

**Design reference**  [www.apple.com](https://www.apple.com/airpods-pro/) on desktop and phone, 17 December 2026. The single large object and sparse surrounding type informed the contrast between a prominent portrait and a smaller sound study. The small object moves to the photo on mobile.

| Area | Stereo | Comparison with 5 · Deepwater |
| --- | --- | --- |
| Hero | A central portrait sits between a compact name column and tall practice statistics beside a slim social rail | A cut-corner portrait divides the booking area from a tall statistical panel against deep blue. Visitors can read the practice history without looking through the booking controls. |
| About | An image on the right alongside the heading and both text blocks | A long image between the title and two columns of prose |
| Services | A single list with a photo and heading to the right | One highlighted service before paired cards |

Minimum sampled contrast 6.28 to 1.

## 14 · Dr. Pranav Kulkarni · Terracotta

[Full comparison](14/pair.webp) · [Other pages](14/pages.webp) · [Booking](14/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-14-male/assets/PHOTO-CREDITS.md)

A continuous dark band makes the three consultation figures easy to compare.

**On a phone**  Portrait, title and credentials sit above booking and the statistics. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #45221d, #903c28, #ffb291, #f8dfc7, #983034, respectively.

**Design reference**  [www.pentagram.com](https://www.pentagram.com/) on desktop and phone, 17 December 2026. The variation in editorial image sizes informed the sequence of portrait, clinical photography and gallery. The image sequence becomes vertical on phones.

| Area | Terracotta | Comparison with 20 · Saffron |
| --- | --- | --- |
| Hero | A broad portrait crosses a terracotta diagonal with a small sound sculpture and controls to its right | A long horizontal specialty label leads to a central gold-framed portrait and a separate faceted ornament. The left text treatment keeps the qualifications close to the booking control. |
| About | The image separates title and lead from the longer text | A long image between the title and two columns of prose |
| Services | A three-column collection below a compact heading and image | Paired cards beside a tall introduction |

Minimum sampled contrast 5.85 to 1.

## 15 · Dr. Yash Malhotra · Horizon

[Full comparison](15/pair.webp) · [Other pages](15/pages.webp) · [Booking](15/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-15-male/assets/PHOTO-CREDITS.md)

The appointment action spans the width of the qualifications for a clear reading order.

**On a phone**  Portrait, introduction and appointment first. The statistics close the section. The ornament stays at the portrait edge.

**Type and color**  Plus Jakarta Sans with DM Sans. Ink, brand, primary tint, second tint and action use #0a3129, #125448, #8be0ae, #dce7b4, #a13720, respectively.

**Design reference**  [www.ideo.com](https://www.ideo.com/) on desktop and phone, 17 December 2026. The broad image with a narrow edge and offset title informed the arrangement of the photo and name. The phone layout brings them into a shorter reading sequence.

| Area | Horizon | Comparison with 7 · Frequency |
| --- | --- | --- |
| Hero | A green circular portrait sits beside a full line for the name above separate columns for credentials, a glass motif and practice figures | A square portrait opens the layout followed by the doctor name and a separate right column of statistics. The open pale background around the qualifications keeps the central text easy to read. |
| About | An image between the heading and lead, above the biography | The picture heads a short introduction beside a longer reading column |
| Services | One highlighted service before paired cards | One column of services alongside the introduction and photo |

Minimum sampled contrast 6.81 to 1.

## 16 · Dr. Ishaan Patel · Carbon

[Full comparison](16/pair.webp) · [Other pages](16/pages.webp) · [Booking](16/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-16-male/assets/PHOTO-CREDITS.md)

The compact booking area lets returning patients reach it without scrolling past the profile.

**On a phone**  The portrait leads, followed by the name and action, with the social controls at right. The ornament stays at the portrait edge.

**Type and color**  Sora with DM Sans. Ink, brand, primary tint, second tint and action use #152836, #334d60, #b1cadd, #ffd4c8, #9c311c, respectively.

**Design reference**  [www.apple.com](https://www.apple.com/airpods-pro/) on desktop and phone, 17 December 2026. The single large object and sparse surrounding type informed the contrast between a prominent portrait and a smaller sound study. The small object moves to the photo on mobile.

| Area | Carbon | Comparison with 5 · Deepwater |
| --- | --- | --- |
| Hero | Practice figures open the layout to the left of a chamfered photograph and a large dark name on the right | A cut-corner portrait divides the booking area from a tall statistical panel against deep blue. Visitors can read the practice history without looking through the booking controls. |
| About | Wide introduction followed by writing on the left and an image on the right | A long image between the title and two columns of prose |
| Services | One column of services alongside the introduction and photo | One highlighted service before paired cards |

Minimum sampled contrast 7.15 to 1.

## 17 · Dr. Samar Reddy · Merlot

[Full comparison](17/pair.webp) · [Other pages](17/pages.webp) · [Booking](17/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-17-male/assets/PHOTO-CREDITS.md)

Related information stays grouped with a continuous dark statistics panel below.

**On a phone**  A slim line of controls sits left of the title and image. Statistics precede credentials. The ornament stays at the portrait edge.

**Type and color**  Lora with DM Sans. Ink, brand, primary tint, second tint and action use #381e31, #743357, #f7bdd4, #eed6e8, #8e2856, respectively.

**Design reference**  [stripe.press](https://stripe.press/) on desktop and phone, 17 December 2026. The gap between a book illustration, title and publication details suggested a separate object and a compact set of credentials. These elements stack around the portrait at smaller widths.

| Area | Merlot | Comparison with 3 · Pearwood |
| --- | --- | --- |
| Hero | A large framed photograph opens a row of separate name and credential panels ending in a rose glass knot | A warm tuning fork divides a left portrait from a serif introduction. A continuous base for practice figures lets visitors compare consultation modes before booking. |
| About | A broad photograph alongside the lead with the biography below | An image between the heading and lead, above the biography |
| Services | Two columns below a photograph set between the title and description | A single list with a photo and heading to the right |

Minimum sampled contrast 6.66 to 1.

## 18 · Dr. Meera Srinivasan · Blush

[Full comparison](18/pair.webp) · [Other pages](18/pages.webp) · [Booking](18/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-18-female/assets/PHOTO-CREDITS.md)

The social links sit under the full-width figures so the appointment stays prominent.

**On a phone**  Name, portrait and appointment, then the credentials. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #472732, #844359, #ffc2b8, #f8e8d1, #9d2647, respectively.

**Design reference**  [www.headspace.com](https://www.headspace.com/) on desktop and phone, 17 December 2026. The unequal tinted panels and light navigation suggested different surface areas for facts and actions. The mobile layout stacks the panels.

| Area | Blush | Comparison with 9 · Seaglass |
| --- | --- | --- |
| Hero | A softly lit central round photograph separates the left credentials and ornament from the right name and action | A circular portrait anchors one edge of a sea-green layout and social controls occupy a slim column on the other. The central glass coil draws the eye back to the appointment area. |
| About | An image on the right alongside the heading and both text blocks | Photo and lead stacked together beside the long text |
| Services | Two columns of short entries beside a photo and heading | Three cards per row under a split introduction |

Minimum sampled contrast 5.70 to 1.

## 19 · Dr. Anika Verma · Sounding

[Full comparison](19/pair.webp) · [Other pages](19/pages.webp) · [Booking](19/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-19-female/assets/PHOTO-CREDITS.md)

A bright acoustic motif and matching icons bring attention to the short profile.

**On a phone**  The portrait separates the name from the qualifications and booking. The ornament stays at the portrait edge.

**Type and color**  Outfit with DM Sans. Ink, brand, primary tint, second tint and action use #102945, #115476, #9addf9, #d6f7f0, #9b3b31, respectively.

**Design reference**  [www.phonak.com](https://www.phonak.com/en-us) on desktop and phone, 17 December 2026. The luminous portrait against a deep field informed the bright profile against the dark section. The header condenses into a menu at narrow widths.

| Area | Sounding | Comparison with 2 · Resonance |
| --- | --- | --- |
| Hero | A diagonal portrait on the right faces a narrow column of figures and light credentials on deep navy | A navy panel pairs a large right portrait with a compact glass spiral and a left column for booking. The wide credential panel keeps registration and language information together for a first visit. |
| About | Heading over three columns for the image, lead and biography | A broad photograph alongside the lead with the biography below |
| Services | Ruled pairs of services below a three-part masthead | A three-column collection below a compact heading and image |

Minimum sampled contrast 6.01 to 1.

## 20 · Dr. Riya Desai · Saffron

[Full comparison](20/pair.webp) · [Other pages](20/pages.webp) · [Booking](20/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-20-female/assets/PHOTO-CREDITS.md)

The left text treatment keeps the qualifications close to the booking control.

**On a phone**  A thin column of social controls runs down the left side of the photo and title. The ornament stays at the portrait edge.

**Type and color**  Plus Jakarta Sans with DM Sans. Ink, brand, primary tint, second tint and action use #482516, #77411c, #ffb557, #ffe4be, #833525, respectively.

**Design reference**  [www.otoset.com](https://www.otoset.com/) on desktop and phone, 17 December 2026. The warm field and edge portrait on the All Ears landing page informed the placement of the accent colour and face. The mobile crop keeps the doctor in view.

| Area | Saffron | Comparison with 12 · Marigold |
| --- | --- | --- |
| Hero | A long horizontal specialty label leads to a central gold-framed portrait and a separate faceted ornament | A warm sunlit portrait sits between the booking column and a glass fan with the social buttons below it. The profile figures end at the portrait edge to keep the controls separate. |
| About | A long image between the title and two columns of prose | Photo and title aligned above the lead and biography |
| Services | Paired cards beside a tall introduction | Two columns of short entries beside a photo and heading |

Minimum sampled contrast 6.50 to 1.

## 21 · Dr. Nandita Sen · Lilac

[Full comparison](21/pair.webp) · [Other pages](21/pages.webp) · [Booking](21/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-21-female/assets/PHOTO-CREDITS.md)

Distinct surfaces help a visitor find the available modes before reading the longer profile.

**On a phone**  Name and qualifications precede the portrait and action. The ornament stays at the portrait edge.

**Type and color**  Manrope with DM Sans. Ink, brand, primary tint, second tint and action use #312143, #64458a, #d2b5ff, #f0d7fb, #723989, respectively.

**Design reference**  [www.headspace.com](https://www.headspace.com/) on desktop and phone, 17 December 2026. The unequal tinted panels and light navigation suggested different surface areas for facts and actions. The mobile layout stacks the panels.

| Area | Lilac | Comparison with 7 · Frequency |
| --- | --- | --- |
| Hero | Three separate tinted statistic blocks connect a curved left portrait to the name and booking area | A square portrait opens the layout followed by the doctor name and a separate right column of statistics. The open pale background around the qualifications keeps the central text easy to read. |
| About | A narrower image to the left of the full introduction | The picture heads a short introduction beside a longer reading column |
| Services | Three cards per row under a split introduction | One column of services alongside the introduction and photo |

Minimum sampled contrast 6.11 to 1.

## 22 · Dr. Kavya Balan · Reed

[Full comparison](22/pair.webp) · [Other pages](22/pages.webp) · [Booking](22/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-22-female/assets/PHOTO-CREDITS.md)

The appointment sits directly below the name so visitors have a clear next step.

**On a phone**  The portrait follows the title with the social controls on the right. The ornament stays at the portrait edge.

**Type and color**  Lora with DM Sans. Ink, brand, primary tint, second tint and action use #2c321e, #50582b, #dae68a, #f7e5ca, #88343c, respectively.

**Design reference**  [www.pentagram.com](https://www.pentagram.com/) on desktop and phone, 17 December 2026. The variation in editorial image sizes informed the sequence of portrait, clinical photography and gallery. The image sequence becomes vertical on phones.

| Area | Reed | Comparison with 18 · Blush |
| --- | --- | --- |
| Hero | An angular portrait faces a serif name, a narrow column of glass reeds and social links, and a separate credential panel | A softly lit central round photograph separates the left credentials and ornament from the right name and action. The social links sit under the full-width figures so the appointment stays prominent. |
| About | The picture heads a short introduction beside a longer reading column | An image on the right alongside the heading and both text blocks |
| Services | A wide clinical photo followed by rows with aligned headings and descriptions | Two columns of short entries beside a photo and heading |

Minimum sampled contrast 6.44 to 1.

## 23 · Dr. Tara Kapoor · Silverline

[Full comparison](23/pair.webp) · [Other pages](23/pages.webp) · [Booking](23/booking.webp) · [Photo credits](../../ENT%20%2822%29/microsite-ent-23-female/assets/PHOTO-CREDITS.md)

The small ripple in the lower corner keeps the top of the profile uncluttered.

**On a phone**  The appointment sits between the portrait and name. The header always identifies the doctor. The ornament stays at the portrait edge.

**Type and color**  Sora with DM Sans. Ink, brand, primary tint, second tint and action use #172637, #304b67, #b0d4ee, #e0dfeb, #633f89, respectively.

**Design reference**  [www.lumafield.com](https://www.lumafield.com/) on desktop and phone, 17 December 2026. The contrast of white type and compact controls on a dark graduated image informed the hero background and translucent surfaces. The actions remain grouped on a phone.

| Area | Silverline | Comparison with 8 · Bordeaux |
| --- | --- | --- |
| Hero | A slim social column divides a large slate portrait and wide frosted profile panels above a shorter statistics strip | A rose glass knot balances a translucent name panel on burgundy opposite a curved portrait. The contrasting credential strip helps separate the appointment button from the profile details. |
| About | Photo and lead stacked together beside the long text | A narrower image to the left of the full introduction |
| Services | A full-width photo over a table of services | Paired cards beside a tall introduction |

Minimum sampled contrast 6.47 to 1.
