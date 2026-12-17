# Endocrinology and Diabetology

17 December 2026 · [Open review gallery](index.html) · [Originals](before.jpg) · [Glass studies](sculptures.jpg) · [Other pages](secondary.jpg)

## Scope and evidence

The review covers the 30 unassigned practices numbered 1 through 30 and their 30 parameterized versions. The source sites retain the existing portraits and section order. The rendered examples use sample records, including extra qualifications, contact data and videos to exercise the templates. All services, booking responses, tracking and submissions in the browser tests were simulated locally.

| Check | Observed result |
| --- | --- |
| Visual inspection | Reviewed the 30 practice comparisons individually at 1440, 768 and 375 px, including their mobile portraits, service layouts, contact, publications, gallery and FAQs. [Compare](index.html) |
| Layout and interactions | 780 home page checks. Tested both versions at 320, 375, 480, 641, 721, 768, 844 landscape, 1024, 1111, 1201, 1260, 1440 and 1900 px. Checked menus, opening booking, the consultation guide, gallery, FAQ, asset loading and text overflow. [Measurements](typography.csv) |
| Portraits | Replaced the arch in 1, 15, 21 and 30. Checked all four computed corner radii for each version at every home page width. [Measurements](hero-corners.csv) |
| Legal and Myth Busters | 540 checks across 180 pages at three widths, with the widget heading and controls inside its shadow root. Replaced embedded widget fonts with the practice fonts from the Google Fonts CDN. |
| Parameterization | Tested 210 files with four records per template, giving 840 renders. The homepage has 25 override pairs. Checks cover conditional fields, data loops, file paths, SEO, structured data, analytics, the shared chatbot and unresolved braces. [Template audit](parameter-audit.csv) |
| Browser states | 960 combinations of practice, page, record and viewport. Tested populated, empty, partial and alternative records including a long name. Checked the rendered document, metadata, URLs, attributes and specialty widget. |
| Appointments | 30 online and 30 clinic scenarios with test data. Checked availability, slots, keyboard upload, consent blocking, confirmation and the simulated submission event. The design pass after booking tests changed presentation and the Myth Busters font loader. |
| Contrast | Sampled text against the rendered backgrounds of the populated templates at 1440 and 390 px. 16,173 points, lowest sampled ratio 5.53 to 1. The sample covers visible labels and prose. |
| Status | No outstanding failures in the recorded checks. [Per-site results](checks.csv) |

## Visual refinements

Separated the qualification icons from their text, corrected circular crops, enlarged the service illustrations on 10 and 16 and rebalanced the photo, appointment and social links on 27. Several journey sections now use light translucent steps with an emphasized first or final step. Each design has its own rendered glass object. The motion follows the reduced motion setting. Static and parameterized versions use matching main stylesheets and maintain separate left-aligned publications and video sections.

## Test boundaries

Headless Chrome on Windows with responsive viewport sizes. Most runs use a local cache of the CDN responses. 6 direct font checks loaded font binaries from a local page through the CDNs. Deployed origins, production patient records, external video streams, live analytics, real appointment delivery, Safari, Firefox and physical devices are outside these results.

The new photographs are illustrative stock images. Existing physician images were preserved. A few sample records share portraits. The glass ornaments are rendered from three-dimensional geometry into transparent WebP files. The images in this gallery include sample data, and the booking screens include fictitious test details.

## Design briefs and comparisons

References were viewed on desktop and mobile on 17 December 2026. Each comparison identifies another practice with a related composition, then compares the hero, biography and services.

## 01 · Dr. Siddharth Shah · Tidal

[Full comparison](1/pair.webp) · [Other pages](1/pages.webp) · [Booking](1/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-1-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. A long line of figures ties it back to the name and leaves booking in the first column.

**On a phone**  Name, portrait and appointment, then the credentials. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #072e3b, #075e65, #8ae6ce, #cbeefa, #a33825, respectively.

**Design reference**  [www.dexcom.com](https://www.dexcom.com/en-us) on desktop and phone, 17 December 2026. Dexcom places a clear text panel beside a portrait. The narrow version gives the text its own row.

| Area | Tidal | Comparison with 21 · Arc |
| --- | --- | --- |
| Hero | A sea-glass thyroid sits beyond the evenly rounded portrait | The name and open glass ring share the center between the diagonally rounded photograph and appointment details. The blue background connects all three columns. |
| About | A narrower image to the left of the full introduction | The picture heads a short introduction beside a longer reading column |
| Services | Paired cards beside a tall introduction | A wide clinical photo followed by rows with aligned headings and descriptions |

Minimum sampled contrast 6.36 to 1.

## 02 · Dr. Kunal Kapur · Nocturne

[Full comparison](2/pair.webp) · [Other pages](2/pages.webp) · [Booking](2/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-2-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The social links descend at the far right, outside the wide block for qualifications and the berry appointment action.

**On a phone**  A thin column of social controls runs down the left side of the photo and title. The ornament stays at the portrait edge.

**Type and color**  Outfit with DM Sans. Ink, brand, primary tint, second tint and action use #101b3a, #304983, #9cb7ff, #d5e9fb, #ae3058, respectively.

**Design reference**  [www.levels.com](https://www.levels.com/) on desktop and phone, 17 December 2026. Levels uses a strong contrast between the primary action and the surrounding image. The action stays prominent as the image narrows.

| Area | Nocturne | Comparison with 19 · Orchid |
| --- | --- | --- |
| Hero | A navy field holds the photograph on the left | The name, credential rule and action align in a column between the diagonal image and a single line of social controls on the right. |
| About | An image on the right alongside the heading and both text blocks | The image separates title and lead from the longer text |
| Services | A wide clinical photo followed by rows with aligned headings and descriptions | A single list with a photo and heading to the right |

Minimum sampled contrast 6.27 to 1.

## 03 · Dr. Vikram Das · Citrus

[Full comparison](3/pair.webp) · [Other pages](3/pages.webp) · [Booking](3/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-3-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The name sits between that column and the folded photograph, so the booking button is easy to find in the middle.

**On a phone**  The appointment follows the name and precedes the photo. The ornament stays at the portrait edge.

**Type and color**  Manrope with DM Sans. Ink, brand, primary tint, second tint and action use #392916, #745019, #ffcc60, #fce2af, #96401b, respectively.

**Design reference**  [www.headspace.com](https://www.headspace.com/) on desktop and phone, 17 December 2026. Headspace uses unequal color panels to distinguish content. The panels become a single reading sequence on mobile.

| Area | Citrus | Comparison with 9 · Willow |
| --- | --- | --- |
| Hero | The amber molecule occupies its own column with the social links below | A translucent plant sits between the introduction and the photo. The dark green field keeps the appointment and the alternating light and dark statistics readable. |
| About | Wide introduction followed by writing on the left and an image on the right | A long image between the title and two columns of prose |
| Services | One highlighted service before paired cards | Two columns of short entries beside a photo and heading |

Minimum sampled contrast 6.11 to 1.

## 04 · Dr. Mihir Bedi · Graphite

[Full comparison](4/pair.webp) · [Other pages](4/pages.webp) · [Booking](4/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-4-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The square photograph and compact title sit alongside it, followed by a short stack of actions.

**On a phone**  Portrait, title and credentials sit above booking and the statistics. The ornament stays at the portrait edge.

**Type and color**  Plus Jakarta Sans with DM Sans. Ink, brand, primary tint, second tint and action use #192c34, #335363, #a7cbce, #fae2d6, #9a392a, respectively.

**Design reference**  [www.ideo.com](https://www.ideo.com/) on desktop and phone, 17 December 2026. IDEO separates its images and text with fine rules. The mobile design retains the edge alignment.

| Area | Graphite | Comparison with 29 · Indigo |
| --- | --- | --- |
| Hero | The slim practice record stands at the right like a margin note | Three linked rings sit on the diagonal corner of a portrait which fills the left column. The facts form a short independent stack beside the qualifications. |
| About | An image between the heading and lead, above the biography | A narrower image to the left of the full introduction |
| Services | Ruled pairs of services below a three-part masthead | A wide clinical photo followed by rows with aligned headings and descriptions |

Minimum sampled contrast 6.58 to 1.

## 05 · Dr. Aditya Bose · Bloom

[Full comparison](5/pair.webp) · [Other pages](5/pages.webp) · [Booking](5/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-5-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The social links share the credentials row, leaving a clean path from name to appointment.

**On a phone**  The portrait follows the title with the social controls on the right. The ornament stays at the portrait edge.

**Type and color**  Lora with DM Sans. Ink, brand, primary tint, second tint and action use #412540, #764469, #eabbdc, #fae2c8, #8d2558, respectively.

**Design reference**  [ouraring.com](https://ouraring.com/) on desktop and phone, 17 December 2026. Oura pairs a warm background with a close crop. A tighter crop on the narrow screen preserves the focal point.

| Area | Bloom | Comparison with 14 · Fig |
| --- | --- | --- |
| Hero | A single rule links the specialty to the curved portrait | Twin drops are suspended above a long frosted panel. Both the qualifications and title reach across the space to the right of the portrait. |
| About | A broad photograph alongside the lead with the biography below | Photo and title aligned above the lead and biography |
| Services | A three-column collection below a compact heading and image | One highlighted service before paired cards |

Minimum sampled contrast 6.12 to 1.

## 06 · Dr. Neel Khanna · Current

[Full comparison](6/pair.webp) · [Other pages](6/pages.webp) · [Booking](6/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-6-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The width on the right lets the qualifications sit in two columns above the appointment.

**On a phone**  Portrait, introduction and appointment first. The statistics close the section. The ornament stays at the portrait edge.

**Type and color**  Sora with DM Sans. Ink, brand, primary tint, second tint and action use #0b2935, #09505e, #96e7f6, #c4f6e7, #9b3936, respectively.

**Design reference**  [www.functionhealth.com](https://www.functionhealth.com/) on desktop and phone, 17 December 2026. Function Health keeps supporting facts beside the introduction, then stacks them under the image at smaller sizes.

| Area | Current | Comparison with 24 · Vector |
| --- | --- | --- |
| Hero | A vertical line of controls introduces the clipped portrait | A narrow column of links leads into a sloping image. The wave sits in its own space to the right of the name, with an appointment line spanning both. |
| About | A wide photograph with a compact reading column on the right | Wide introduction followed by writing on the left and an image on the right |
| Services | Two columns below a photograph set between the title and description | Paired cards beside a tall introduction |

Minimum sampled contrast 6.84 to 1.

## 07 · Dr. Riya Nair · Amethyst

[Full comparison](7/pair.webp) · [Other pages](7/pages.webp) · [Booking](7/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-7-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The molecular study rests at the bottom of the image, leaving more room for the first two lines of the profile.

**On a phone**  The portrait separates the name from the qualifications and booking. The ornament stays at the portrait edge.

**Type and color**  Manrope with DM Sans. Ink, brand, primary tint, second tint and action use #312546, #63449f, #c7bbff, #e1dbff, #703199, respectively.

**Design reference**  [www.apple.com](https://www.apple.com/health/) on desktop and phone, 17 December 2026. Apple Health groups small details around a central graphic. The details form shorter groups on a phone.

| Area | Amethyst | Comparison with 26 · Azure |
| --- | --- | --- |
| Hero | A tall strip of practice facts sits beside the oval photograph | A circular glass spiral sits between the text and portrait. A thin vertical line of controls separates the photo from the navy practice record. |
| About | The image separates title and lead from the longer text | Photo and lead stacked together beside the long text |
| Services | Three cards per row under a split introduction | A three-column collection below a compact heading and image |

Minimum sampled contrast 5.94 to 1.

## 08 · Dr. Sana Rao · Dawn

[Full comparison](8/pair.webp) · [Other pages](8/pages.webp) · [Booking](8/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-8-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. A wide appointment line below aligns with the short practice record.

**On a phone**  The portrait leads, followed by the name and action, with the social controls at right. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #472522, #8f4035, #ffc9b3, #fde6bc, #a22e3b, respectively.

**Design reference**  [ouraring.com](https://ouraring.com/) on desktop and phone, 17 December 2026. Oura pairs a warm background with a close crop. A tighter crop on the narrow screen preserves the focal point.

| Area | Dawn | Comparison with 14 · Fig |
| --- | --- | --- |
| Hero | A circular portrait and a peach droplet flank the centered title | Twin drops are suspended above a long frosted panel. Both the qualifications and title reach across the space to the right of the portrait. |
| About | Heading over three columns for the image, lead and biography | Photo and title aligned above the lead and biography |
| Services | One column of services alongside the introduction and photo | One highlighted service before paired cards |

Minimum sampled contrast 6.07 to 1.

## 09 · Dr. Aditi Verma · Willow

[Full comparison](9/pair.webp) · [Other pages](9/pages.webp) · [Booking](9/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-9-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The dark green field keeps the appointment and the alternating light and dark statistics readable.

**On a phone**  Name and qualifications precede the portrait and action. The ornament stays at the portrait edge.

**Type and color**  Plus Jakarta Sans with DM Sans. Ink, brand, primary tint, second tint and action use #0c302c, #155448, #afe4b6, #f2f0be, #903a29, respectively.

**Design reference**  [www.eightsleep.com](https://www.eightsleep.com/) on desktop and phone, 17 December 2026. Eight Sleep contrasts a dark field with a strong title. Narrow layouts keep the title and its action together.

| Area | Willow | Comparison with 3 · Citrus |
| --- | --- | --- |
| Hero | A translucent plant sits between the introduction and the photo | The amber molecule occupies its own column with the social links below. The name sits between that column and the folded photograph, so the booking button is easy to find in the middle. |
| About | A long image between the title and two columns of prose | Wide introduction followed by writing on the left and an image on the right |
| Services | Two columns of short entries beside a photo and heading | One highlighted service before paired cards |

Minimum sampled contrast 6.18 to 1.

## 10 · Dr. Anika Kulkarni · Prism

[Full comparison](10/pair.webp) · [Other pages](10/pages.webp) · [Booking](10/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-10-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. Social links sit on a line below the whole introduction so the booking action can stand alone.

**On a phone**  The appointment sits between the portrait and name. The header always identifies the doctor. The ornament stays at the portrait edge.

**Type and color**  Outfit with DM Sans. Ink, brand, primary tint, second tint and action use #262343, #453c8a, #b9d4ff, #ffd7cd, #5835a0, respectively.

**Design reference**  [www.pentagram.com](https://www.pentagram.com/) on desktop and phone, 17 December 2026. Pentagram sets a large title against a hard crop. The mobile crop keeps the main subject in view.

| Area | Prism | Comparison with 20 · Estuary |
| --- | --- | --- |
| Hero | The left edge breaks into three separate tiles next to a diagonal photograph | A droplet and its ripples sit on the lower left of the photo. Three detached facts line the right margin, above a horizontal run of social controls. |
| About | Photo and title aligned above the lead and biography | A narrower image to the left of the full introduction |
| Services | A full-width photo over a table of services | One column of services alongside the introduction and photo |

Minimum sampled contrast 6.46 to 1.

## 11 · Dr. Zubin Thakur · Copper

[Full comparison](11/pair.webp) · [Other pages](11/pages.webp) · [Booking](11/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-11-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. A slim left rule aligns the text with the name, keeping the portrait and booking areas clear.

**On a phone**  Name, portrait and appointment, then the credentials. The ornament stays at the portrait edge.

**Type and color**  Lora with DM Sans. Ink, brand, primary tint, second tint and action use #3f241c, #704434, #f8b98f, #d4e7e1, #853719, respectively.

**Design reference**  [stripe.press](https://stripe.press/) on desktop and phone, 17 December 2026. Stripe Press gives titles and metadata different widths. The small layout keeps the title above those details.

| Area | Copper | Comparison with 22 · Solar |
| --- | --- | --- |
| Hero | A long rule follows the specialty above the copper knot | A ribbed gold sphere floats beside the name. The wide fact panel and action share an edge with a large rectangular photo. |
| About | Photo and lead stacked together beside the long text | A broad photograph alongside the lead with the biography below |
| Services | A single list with a photo and heading to the right | Two columns below a photograph set between the title and description |

Minimum sampled contrast 5.53 to 1.

## 12 · Dr. Ayaan Anand · Radian

[Full comparison](12/pair.webp) · [Other pages](12/pages.webp) · [Booking](12/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-12-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. Booking comes directly under the clock, with the facts continuing to the right of the portrait.

**On a phone**  A slim line of controls sits left of the title and image. Statistics precede credentials. The ornament stays at the portrait edge.

**Type and color**  Sora with DM Sans. Ink, brand, primary tint, second tint and action use #192244, #324775, #97e3ff, #ffdeb4, #8e315e, respectively.

**Design reference**  [www.levels.com](https://www.levels.com/) on desktop and phone, 17 December 2026. Levels uses a strong contrast between the primary action and the surrounding image. The action stays prominent as the image narrows.

| Area | Radian | Comparison with 28 · Grove |
| --- | --- | --- |
| Hero | The glass clock sits between a circular portrait and the credentials | A round image and a line of controls fill the left edge. The sculpture leads into the title, with a short line of facts under the appointment. |
| About | The picture heads a short introduction beside a longer reading column | Heading over three columns for the image, lead and biography |
| Services | Two columns below a photograph set between the title and description | A single list with a photo and heading to the right |

Minimum sampled contrast 7.22 to 1.

## 13 · Dr. Advait Sood · Moraine

[Full comparison](13/pair.webp) · [Other pages](13/pages.webp) · [Booking](13/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-13-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The sculpture anchors one side while the facts end before the links on the right.

**On a phone**  Portrait, title and credentials sit above booking and the statistics. The ornament stays at the portrait edge.

**Type and color**  Manrope with DM Sans. Ink, brand, primary tint, second tint and action use #173434, #275c59, #b4d9da, #dde9bc, #12604d, respectively.

**Design reference**  [www.ideo.com](https://www.ideo.com/) on desktop and phone, 17 December 2026. IDEO separates its images and text with fine rules. The mobile design retains the edge alignment.

| Area | Moraine | Comparison with 11 · Copper |
| --- | --- | --- |
| Hero | The central photograph extends through the introduction | A long rule follows the specialty above the copper knot. A slim left rule aligns the text with the name, keeping the portrait and booking areas clear. |
| About | Wide introduction followed by writing on the left and an image on the right | Photo and lead stacked together beside the long text |
| Services | Ruled pairs of services below a three-part masthead | A single list with a photo and heading to the right |

Minimum sampled contrast 6.34 to 1.

## 14 · Dr. Tarun Chandran · Fig

[Full comparison](14/pair.webp) · [Other pages](14/pages.webp) · [Booking](14/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-14-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. Both the qualifications and title reach across the space to the right of the portrait.

**On a phone**  Portrait, introduction and appointment first. The statistics close the section. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #382231, #683851, #dfb0bc, #ffdfaf, #932949, respectively.

**Design reference**  [www.dexcom.com](https://www.dexcom.com/en-us) on desktop and phone, 17 December 2026. Dexcom places a clear text panel beside a portrait. The narrow version gives the text its own row.

| Area | Fig | Comparison with 8 · Dawn |
| --- | --- | --- |
| Hero | Twin drops are suspended above a long frosted panel | A circular portrait and a peach droplet flank the centered title. A wide appointment line below aligns with the short practice record. |
| About | Photo and title aligned above the lead and biography | Heading over three columns for the image, lead and biography |
| Services | One highlighted service before paired cards | One column of services alongside the introduction and photo |

Minimum sampled contrast 7.00 to 1.

## 15 · Dr. Raghav Shetty · Bluehour

[Full comparison](15/pair.webp) · [Other pages](15/pages.webp) · [Booking](15/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-15-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. A blue helix marks its lower edge and the action follows the qualifications.

**On a phone**  A thin column of social controls runs down the left side of the photo and title. The ornament stays at the portrait edge.

**Type and color**  Outfit with DM Sans. Ink, brand, primary tint, second tint and action use #0d284a, #254f8e, #94cafd, #b8f1eb, #1e548c, respectively.

**Design reference**  [www.functionhealth.com](https://www.functionhealth.com/) on desktop and phone, 17 December 2026. Function Health keeps supporting facts beside the introduction, then stacks them under the image at smaller sizes.

| Area | Bluehour | Comparison with 4 · Graphite |
| --- | --- | --- |
| Hero | An indigo strip carries the three profile facts next to a photograph with four clipped corners | The slim practice record stands at the right like a margin note. The square photograph and compact title sit alongside it, followed by a short stack of actions. |
| About | A wide photograph with a compact reading column on the right | An image between the heading and lead, above the biography |
| Services | Two columns of short entries beside a photo and heading | Ruled pairs of services below a three-part masthead |

Minimum sampled contrast 5.82 to 1.

## 16 · Dr. Rajat Gokhale · Mineral

[Full comparison](16/pair.webp) · [Other pages](16/pages.webp) · [Booking](16/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-16-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The links form a discrete block at the far edge above a full row of facts.

**On a phone**  The appointment follows the name and precedes the photo. The ornament stays at the portrait edge.

**Type and color**  Plus Jakarta Sans with DM Sans. Ink, brand, primary tint, second tint and action use #243623, #476330, #d0e7a1, #f3e8c8, #943f16, respectively.

**Design reference**  [www.pentagram.com](https://www.pentagram.com/) on desktop and phone, 17 December 2026. Pentagram sets a large title against a hard crop. The mobile crop keeps the main subject in view.

| Area | Mineral | Comparison with 22 · Solar |
| --- | --- | --- |
| Hero | The angled photo and olive crystal point toward a compact introduction | A ribbed gold sphere floats beside the name. The wide fact panel and action share an edge with a large rectangular photo. |
| About | Heading over three columns for the image, lead and biography | A broad photograph alongside the lead with the biography below |
| Services | A full-width photo over a table of services | Two columns below a photograph set between the title and description |

Minimum sampled contrast 5.91 to 1.

## 17 · Dr. Mansi Saran · Lotus

[Full comparison](17/pair.webp) · [Other pages](17/pages.webp) · [Booking](17/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-17-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. Name and social links balance credentials and booking on opposite sides.

**On a phone**  The portrait follows the title with the social controls on the right. The ornament stays at the portrait edge.

**Type and color**  Lora with DM Sans. Ink, brand, primary tint, second tint and action use #4a2441, #813667, #ffb7d0, #ded5fa, #8c2255, respectively.

**Design reference**  [www.headspace.com](https://www.headspace.com/) on desktop and phone, 17 December 2026. Headspace uses unequal color panels to distinguish content. The panels become a single reading sequence on mobile.

| Area | Lotus | Comparison with 7 · Amethyst |
| --- | --- | --- |
| Hero | The specialty forms a horizontal title above the centered portrait | A tall strip of practice facts sits beside the oval photograph. The molecular study rests at the bottom of the image, leaving more room for the first two lines of the profile. |
| About | An image on the right alongside the heading and both text blocks | The image separates title and lead from the longer text |
| Services | Three cards per row under a split introduction | Three cards per row under a split introduction |

Minimum sampled contrast 6.48 to 1.

## 18 · Dr. Nandita Mirza · Nebula

[Full comparison](18/pair.webp) · [Other pages](18/pages.webp) · [Booking](18/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-18-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The appointment spans the entire profile column next to a circular image.

**On a phone**  A slim line of controls sits left of the title and image. Statistics precede credentials. The ornament stays at the portrait edge.

**Type and color**  Sora with DM Sans. Ink, brand, primary tint, second tint and action use #231742, #4d347d, #d2b8ff, #bde4ff, #6c32a4, respectively.

**Design reference**  [www.apple.com](https://www.apple.com/health/) on desktop and phone, 17 December 2026. Apple Health groups small details around a central graphic. The details form shorter groups on a phone.

| Area | Nebula | Comparison with 9 · Willow |
| --- | --- | --- |
| Hero | A glass atom fills the gap between the left edge and the narrow line of social controls | A translucent plant sits between the introduction and the photo. The dark green field keeps the appointment and the alternating light and dark statistics readable. |
| About | An image between the heading and lead, above the biography | A long image between the title and two columns of prose |
| Services | A three-column collection below a compact heading and image | Two columns of short entries beside a photo and heading |

Minimum sampled contrast 7.85 to 1.

## 19 · Dr. Anusha Roy · Orchid

[Full comparison](19/pair.webp) · [Other pages](19/pages.webp) · [Booking](19/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-19-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation.

**On a phone**  Name and qualifications precede the portrait and action. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #421e2a, #833745, #f7c3bf, #fbf1c7, #9b2c43, respectively.

**Design reference**  [stripe.press](https://stripe.press/) on desktop and phone, 17 December 2026. Stripe Press gives titles and metadata different widths. The small layout keeps the title above those details.

| Area | Orchid | Comparison with 2 · Nocturne |
| --- | --- | --- |
| Hero | The name, credential rule and action align in a column between the diagonal image and a single line of social controls on the right. | A navy field holds the photograph on the left. The social links descend at the far right, outside the wide block for qualifications and the berry appointment action. |
| About | The image separates title and lead from the longer text | An image on the right alongside the heading and both text blocks |
| Services | A single list with a photo and heading to the right | A wide clinical photo followed by rows with aligned headings and descriptions |

Minimum sampled contrast 5.93 to 1.

## 20 · Dr. Devika Reddy · Estuary

[Full comparison](20/pair.webp) · [Other pages](20/pages.webp) · [Booking](20/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-20-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. Three detached facts line the right margin, above a horizontal run of social controls.

**On a phone**  The portrait separates the name from the qualifications and booking. The ornament stays at the portrait edge.

**Type and color**  Outfit with DM Sans. Ink, brand, primary tint, second tint and action use #0b3739, #086265, #92e0db, #cfdeff, #075858, respectively.

**Design reference**  [ouraring.com](https://ouraring.com/) on desktop and phone, 17 December 2026. Oura pairs a warm background with a close crop. A tighter crop on the narrow screen preserves the focal point.

| Area | Estuary | Comparison with 10 · Prism |
| --- | --- | --- |
| Hero | A droplet and its ripples sit on the lower left of the photo | The left edge breaks into three separate tiles next to a diagonal photograph. Social links sit on a line below the whole introduction so the booking action can stand alone. |
| About | A narrower image to the left of the full introduction | Photo and title aligned above the lead and biography |
| Services | One column of services alongside the introduction and photo | A full-width photo over a table of services |

Minimum sampled contrast 6.00 to 1.

## 21 · Dr. Naveen Vaidya · Arc

[Full comparison](21/pair.webp) · [Other pages](21/pages.webp) · [Booking](21/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-21-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The blue background connects all three columns.

**On a phone**  The appointment sits between the portrait and name. The header always identifies the doctor. The ornament stays at the portrait edge.

**Type and color**  Plus Jakarta Sans with DM Sans. Ink, brand, primary tint, second tint and action use #122843, #284569, #9fd1ef, #d4efce, #a13523, respectively.

**Design reference**  [www.eightsleep.com](https://www.eightsleep.com/) on desktop and phone, 17 December 2026. Eight Sleep contrasts a dark field with a strong title. Narrow layouts keep the title and its action together.

| Area | Arc | Comparison with 1 · Tidal |
| --- | --- | --- |
| Hero | The name and open glass ring share the center between the diagonally rounded photograph and appointment details | A sea-glass thyroid sits beyond the evenly rounded portrait. A long line of figures ties it back to the name and leaves booking in the first column. |
| About | The picture heads a short introduction beside a longer reading column | A narrower image to the left of the full introduction |
| Services | A wide clinical photo followed by rows with aligned headings and descriptions | Paired cards beside a tall introduction |

Minimum sampled contrast 6.93 to 1.

## 22 · Dr. Deepak Banerjee · Solar

[Full comparison](22/pair.webp) · [Other pages](22/pages.webp) · [Booking](22/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-22-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The wide fact panel and action share an edge with a large rectangular photo.

**On a phone**  Name, portrait and appointment, then the credentials. The ornament stays at the portrait edge.

**Type and color**  Manrope with DM Sans. Ink, brand, primary tint, second tint and action use #392b18, #76522a, #ffd465, #fee4c4, #9a3915, respectively.

**Design reference**  [www.pentagram.com](https://www.pentagram.com/) on desktop and phone, 17 December 2026. Pentagram sets a large title against a hard crop. The mobile crop keeps the main subject in view.

| Area | Solar | Comparison with 11 · Copper |
| --- | --- | --- |
| Hero | A ribbed gold sphere floats beside the name | A long rule follows the specialty above the copper knot. A slim left rule aligns the text with the name, keeping the portrait and booking areas clear. |
| About | A broad photograph alongside the lead with the biography below | Photo and lead stacked together beside the long text |
| Services | Two columns below a photograph set between the title and description | A single list with a photo and heading to the right |

Minimum sampled contrast 5.93 to 1.

## 23 · Dr. Gautam Sen · Claret

[Full comparison](23/pair.webp) · [Other pages](23/pages.webp) · [Booking](23/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-23-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. A separate band of statistics starts at the photo edge and keeps booking visible below the header.

**On a phone**  A thin column of social controls runs down the left side of the photo and title. The ornament stays at the portrait edge.

**Type and color**  Lora with DM Sans. Ink, brand, primary tint, second tint and action use #431a28, #7c2c40, #ffb3b5, #fff0d1, #962441, respectively.

**Design reference**  [www.functionhealth.com](https://www.functionhealth.com/) on desktop and phone, 17 December 2026. Function Health keeps supporting facts beside the introduction, then stacks them under the image at smaller sizes.

| Area | Claret | Comparison with 14 · Fig |
| --- | --- | --- |
| Hero | A short glass chain sits over the portrait, level with the name | Twin drops are suspended above a long frosted panel. Both the qualifications and title reach across the space to the right of the portrait. |
| About | A long image between the title and two columns of prose | Photo and title aligned above the lead and biography |
| Services | Ruled pairs of services below a three-part masthead | One highlighted service before paired cards |

Minimum sampled contrast 6.12 to 1.

## 24 · Dr. Lalit Soman · Vector

[Full comparison](24/pair.webp) · [Other pages](24/pages.webp) · [Booking](24/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-24-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The wave sits in its own space to the right of the name, with an appointment line spanning both.

**On a phone**  Portrait, introduction and appointment first. The statistics close the section. The ornament stays at the portrait edge.

**Type and color**  Sora with DM Sans. Ink, brand, primary tint, second tint and action use #202c3a, #33566c, #95dace, #dcecf9, #085f71, respectively.

**Design reference**  [www.ideo.com](https://www.ideo.com/) on desktop and phone, 17 December 2026. IDEO separates its images and text with fine rules. The mobile design retains the edge alignment.

| Area | Vector | Comparison with 6 · Current |
| --- | --- | --- |
| Hero | A narrow column of links leads into a sloping image | A vertical line of controls introduces the clipped portrait. The width on the right lets the qualifications sit in two columns above the appointment. |
| About | Wide introduction followed by writing on the left and an image on the right | A wide photograph with a compact reading column on the right |
| Services | Paired cards beside a tall introduction | Two columns below a photograph set between the title and description |

Minimum sampled contrast 6.49 to 1.

## 25 · Dr. Anup Hegde · Vine

[Full comparison](25/pair.webp) · [Other pages](25/pages.webp) · [Booking](25/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-25-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The leaves sit below the name alongside the qualifications.

**On a phone**  The portrait leads, followed by the name and action, with the social controls at right. The ornament stays at the portrait edge.

**Type and color**  Outfit with DM Sans. Ink, brand, primary tint, second tint and action use #25321e, #475d2b, #c9df86, #f5ded1, #8a3a1d, respectively.

**Design reference**  [www.headspace.com](https://www.headspace.com/) on desktop and phone, 17 December 2026. Headspace uses unequal color panels to distinguish content. The panels become a single reading sequence on mobile.

| Area | Vine | Comparison with 8 · Dawn |
| --- | --- | --- |
| Hero | The full-width specialty rule on the right opens into a folded portrait and a small leaf sculpture | A circular portrait and a peach droplet flank the centered title. A wide appointment line below aligns with the short practice record. |
| About | A wide photograph with a compact reading column on the right | Heading over three columns for the image, lead and biography |
| Services | One highlighted service before paired cards | One column of services alongside the introduction and photo |

Minimum sampled contrast 6.25 to 1.

## 26 · Dr. Siddharth Bendre · Azure

[Full comparison](26/pair.webp) · [Other pages](26/pages.webp) · [Booking](26/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-26-male/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. A thin vertical line of controls separates the photo from the navy practice record.

**On a phone**  Portrait, title and credentials sit above booking and the statistics. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #123251, #245a89, #accffb, #e3dfef, #923548, respectively.

**Design reference**  [stripe.press](https://stripe.press/) on desktop and phone, 17 December 2026. Stripe Press gives titles and metadata different widths. The small layout keeps the title above those details.

| Area | Azure | Comparison with 7 · Amethyst |
| --- | --- | --- |
| Hero | A circular glass spiral sits between the text and portrait | A tall strip of practice facts sits beside the oval photograph. The molecular study rests at the bottom of the image, leaving more room for the first two lines of the profile. |
| About | Photo and lead stacked together beside the long text | The image separates title and lead from the longer text |
| Services | A three-column collection below a compact heading and image | Three cards per row under a split introduction |

Minimum sampled contrast 6.00 to 1.

## 27 · Dr. Madhura Iyer · Sorbet

[Full comparison](27/pair.webp) · [Other pages](27/pages.webp) · [Booking](27/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-27-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The clipped photograph sits under the title, next to qualifications and the booking action.

**On a phone**  The portrait follows the title with the social controls on the right. The ornament stays at the portrait edge.

**Type and color**  Plus Jakarta Sans with DM Sans. Ink, brand, primary tint, second tint and action use #43253c, #854166, #f4b7e2, #ffe4aa, #8b2151, respectively.

**Design reference**  [www.dexcom.com](https://www.dexcom.com/en-us) on desktop and phone, 17 December 2026. Dexcom places a clear text panel beside a portrait. The narrow version gives the text its own row.

| Area | Sorbet | Comparison with 25 · Vine |
| --- | --- | --- |
| Hero | The doctor’s name takes the upper row alongside a glass blossom | The full-width specialty rule on the right opens into a folded portrait and a small leaf sculpture. The leaves sit below the name alongside the qualifications. |
| About | Photo and title aligned above the lead and biography | A wide photograph with a compact reading column on the right |
| Services | Three cards per row under a split introduction | One highlighted service before paired cards |

Minimum sampled contrast 5.74 to 1.

## 28 · Dr. Meera Vaidya · Grove

[Full comparison](28/pair.webp) · [Other pages](28/pages.webp) · [Booking](28/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-28-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The sculpture leads into the title, with a short line of facts under the appointment.

**On a phone**  The appointment follows the name and precedes the photo. The ornament stays at the portrait edge.

**Type and color**  Manrope with DM Sans. Ink, brand, primary tint, second tint and action use #143337, #20565e, #98e5d2, #dff1bf, #12564b, respectively.

**Design reference**  [www.apple.com](https://www.apple.com/health/) on desktop and phone, 17 December 2026. Apple Health groups small details around a central graphic. The details form shorter groups on a phone.

| Area | Grove | Comparison with 12 · Radian |
| --- | --- | --- |
| Hero | A round image and a line of controls fill the left edge | The glass clock sits between a circular portrait and the credentials. Booking comes directly under the clock, with the facts continuing to the right of the portrait. |
| About | Heading over three columns for the image, lead and biography | The picture heads a short introduction beside a longer reading column |
| Services | A single list with a photo and heading to the right | Two columns below a photograph set between the title and description |

Minimum sampled contrast 6.58 to 1.

## 29 · Dr. Shalini Banerjee · Indigo

[Full comparison](29/pair.webp) · [Other pages](29/pages.webp) · [Booking](29/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-29-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. The facts form a short independent stack beside the qualifications.

**On a phone**  The portrait separates the name from the qualifications and booking. The ornament stays at the portrait edge.

**Type and color**  Lora with DM Sans. Ink, brand, primary tint, second tint and action use #211b43, #423572, #d4c1ff, #cbe0f6, #6133a0, respectively.

**Design reference**  [www.eightsleep.com](https://www.eightsleep.com/) on desktop and phone, 17 December 2026. Eight Sleep contrasts a dark field with a strong title. Narrow layouts keep the title and its action together.

| Area | Indigo | Comparison with 4 · Graphite |
| --- | --- | --- |
| Hero | Three linked rings sit on the diagonal corner of a portrait which fills the left column | The slim practice record stands at the right like a margin note. The square photograph and compact title sit alongside it, followed by a short stack of actions. |
| About | A narrower image to the left of the full introduction | An image between the heading and lead, above the biography |
| Services | A wide clinical photo followed by rows with aligned headings and descriptions | Ruled pairs of services below a three-part masthead |

Minimum sampled contrast 7.86 to 1.

## 30 · Dr. Smita Sen · Pearl

[Full comparison](30/pair.webp) · [Other pages](30/pages.webp) · [Booking](30/booking.webp) · [Photo credits](../../Endocrinology%20and%20Diabetology%20%2830%29/microsite-endocrinology-and-diabetology-30-female/assets/PHOTO-CREDITS.md)

The desktop introduction keeps booking beside the profile for visitors planning an endocrine or diabetes consultation. A fine tilted outline offsets four evenly curved corners and keeps the action separate from the details.

**On a phone**  Name and qualifications precede the portrait and action. The ornament stays at the portrait edge.

**Type and color**  Fraunces with DM Sans. Ink, brand, primary tint, second tint and action use #342832, #68465c, #f4c8c4, #c7ecdc, #8f3351, respectively.

**Design reference**  [www.levels.com](https://www.levels.com/) on desktop and phone, 17 December 2026. Levels uses a strong contrast between the primary action and the surrounding image. The action stays prominent as the image narrows.

| Area | Pearl | Comparison with 26 · Azure |
| --- | --- | --- |
| Hero | The soft square is centered between the name and the practice record | A circular glass spiral sits between the text and portrait. A thin vertical line of controls separates the photo from the navy practice record. |
| About | An image on the right alongside the heading and both text blocks | Photo and lead stacked together beside the long text |
| Services | Two columns of short entries beside a photo and heading | A three-column collection below a compact heading and image |

Minimum sampled contrast 6.50 to 1.
