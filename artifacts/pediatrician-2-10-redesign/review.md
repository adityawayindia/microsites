# Pediatrician redesign review

Design review, 7 December 2026

Site 8 is excluded because its parameterized site is assigned. Site 5 has one existing work-pending source. The other seven practices have both versions.

## References

- [Active Theory on Awwwards](https://www.awwwards.com/sites/active-theory-v5) informed the use of a foreground subject against a deeper scene. Here the camera stays fixed so families can read and book comfortably.
- [Pediatric Clinic on Dribbble](https://dribbble.com/shots/26625338-Pediatric-Clinic-Children-s-Family-Doctor-Medical-WordPress) informed the proximity of doctor identity, credentials and booking.
- [Fernanda Mosqueira on Behance](https://www.behance.net/gallery/200231447/Dra-Fernanda-Mosqueira-Pediatrician-Brand-Identity) informed the use of saturated child-friendly colours around calm reading surfaces.
- [Lovevery](https://lovevery.com/) informed the use of familiar developmental objects at photographic scale.

## Design decisions

### 2 — The playroom table

Dr. Arjun Mehta’s introduction leads with family care. Set a cream paper panel beside a full-height photograph of pediatric tools. Keep his portrait with the biography. Use a framed biography and a two-column clinical index with horizontal entries. Stack the photograph above the introduction and keep the social strip below it.

Its old centred headline and repeating pattern gave way to an off-centre reading panel with the photo filling the other side.

### 3 — Lavender portrait studio

Give the doctor a layered lilac portrait mount in front of photographed pastel pencils. Place his credentials on a straight-edged paper sheet beside it. Use inset biography photography and a ruled service ledger. Bring the credentials forward and stack the portrait and stats ribbon.

Compared with site 4, the portrait stands in a separate curved mount, the statistics have their own ribbon, and services run across the page in ruled rows.

### 4 — Outdoor field notes

Carry the daylight and movement of the outdoor photograph into a sky-coloured hero with an inset practitioner ID. Pair it with a three-column services catalogue and an illustrated horizontal journey. Crop the outdoor scene into a short panorama above the profile.

Compared with site 3, this is a photographic panorama with the identity set along its lower edge and independent three-column service entries.

### 5 — Night-light

A moon-and-star still life and an orbital portrait make a gentle setting for parents with younger children. Give the statistics their own shelf, set services into alternating panels, and arrange the journey on facing rows. Seat the portrait and stat shelf below a compact introduction.

Compared with site 3, a moonlit still life and portrait sit opposite the introduction. The statistics sit below the portrait and the journey uses paired steps.

### 6 — The garden room

Present the practice interior at architectural scale. Dock the doctor's portrait, identity and booking details in a wide desk-like panel below the photograph. Give the biography a captioned side column and build a paired services directory. Retain the panoramic opening and group the profile into a single reading column.

Compared with site 7, the clinic interior takes the entire opening. The portrait, credentials and practice message share a low, horizontal panel.

### 7 — Woodland handbook

Frame a family guide like an open book, with a sage cover, a paper reading column and a photograph of developmental toys. Carry the spine into About and let services read as successive ruled entries. Collapse the spread into a single page and keep the binding visible.

Compared with site 9, the identity and counters share a bound-paper column. The services introduction occupies its own column next to the service list.

### 9 — Counting house

Use the colours and rhythm of the photographed abacus to connect developmental care with everyday play. Separate the stats in a horizontal band, use offset colour fields behind the portrait and pair the service cards in rows. Bring the counters beneath the identity, and wrap naturally around long labels.

Compared with site 7, the stats span the whole hero. Circular portrait layers and coloured side borders tie together the hero and paired service cards.

### 10 — Terracotta gallery

Set the portrait and credentials in a low gallery label across a warm photographic spread. Continue the clay-coloured rules through a wide About spread and a vertical catalogue of services. Retain a photographic opening and a compact, stacked caption below.

Compared with site 9, the photo opens above a gallery label containing the portrait and stats. A horizontal About spread leads into a single-column service catalogue.

## Rendered review

[Desktop comparison](desktop-overview.jpg) · [Per-page browser measurements](browser-results.json)

| Practice | Versions | Visual evidence | Lowest expanded biography sample |
|---|---:|---|---:|
| 2 | 2 | [Desktop](2-source-1440.jpg) · [Phone](2-source-375.jpg) · [Full page](layout-2.jpg) · [Rendered template](2-param-1440.jpg) | 8.60:1 |
| 3 | 2 | [Desktop](3-source-1440.jpg) · [Phone](3-source-375.jpg) · [Full page](layout-3.jpg) · [Rendered template](3-param-1440.jpg) | 8.65:1 |
| 4 | 2 | [Desktop](4-source-1440.jpg) · [Phone](4-source-375.jpg) · [Full page](layout-4.jpg) · [Rendered template](4-param-1440.jpg) | 8.94:1 |
| 5 | 1 | [Desktop](5-source-1440.jpg) · [Phone](5-source-375.jpg) · [Full page](layout-5.jpg) | 8.53:1 |
| 6 | 2 | [Desktop](6-source-1440.jpg) · [Phone](6-source-375.jpg) · [Full page](layout-6.jpg) · [Rendered template](6-param-1440.jpg) | 8.79:1 |
| 7 | 2 | [Desktop](7-source-1440.jpg) · [Phone](7-source-375.jpg) · [Full page](layout-7.jpg) · [Rendered template](7-param-1440.jpg) | 8.58:1 |
| 9 | 2 | [Desktop](9-source-1440.jpg) · [Phone](9-source-375.jpg) · [Full page](layout-9.jpg) · [Rendered template](9-param-1440.jpg) | 8.94:1 |
| 10 | 2 | [Desktop](10-source-1440.jpg) · [Phone](10-source-375.jpg) · [Full page](layout-10.jpg) · [Rendered template](10-param-1440.jpg) | 8.62:1 |

The source sites run as static HTML. The seven templates were rendered with Mustache and populated doctor records. Local asset routing reproduced the documented slug-based bucket paths. Google Fonts and Font Awesome files loaded from their public CDNs in Chrome. The phone reference check on Lovevery showed how a wide photograph can lead into a separate, legible text panel. Sites 2, 4, 6 and 10 adapt that sequence.

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| Home, Myth Busters, Privacy Policy and Terms | PASS | 15 versions × 4 pages × 3 widths. No automated text-contrast violations or document overflow at 375, 768 or 1440 CSS px. | Scoped practice colours, responsive type and separate reading surfaces. |
| Text on photos and coloured backgrounds | PASS for sampled text | 4045 rendered text samples in Hero, About, Services, Philosophy, Journey, Contact and the footer. The test sampled the underlying pixel with the glyph hidden and blended foreground opacity before applying the 4.5:1 threshold. | Darkened an About statistic and the services link, corrected footer text and gave the booking CTA an opaque surface. |
| Expanded About and mobile menu | PASS | Simulated rich-text wrappers in the live DOM of all 15 versions, including direct text, emphasis, lists, links and exported inline colours. Reviewed open menus at 375px. | Scoped colours and underline within biography content, including nested link text. |
| Long names, card counts and viewport fit | PASS | 105 additional viewport checks from 320 to 1920px. Rendered the seven templates with 0, 4, 5, 6 and 7 services. Checked document overflow and visible header-name, hero-title and service-title text bounds. | Responsive columns, full-name wrapping, revised mobile counters and group alignment. |
| Booking dialog, gallery and FAQ | PASS where present | Opened the form, switched available modes, checked that entered text persisted, inspected open-dialog contrast and closed with ×. Opened and closed gallery images. Tested visible FAQ controls. | Preserved existing interaction hooks. Source sites 3 and 4 already have their FAQ commented out. Their rendered FAQ sections were exercised with data. |
| Myth Busters | PASS | Opened the myth reveal and scanned the resulting view on each version at the three review widths. | Practice palette flows through the original widget. The chat launcher respects reduced motion. |
| Images and section ownership | PASS | Full-page screenshots and the source/template inventory. | Optimized local practice and play photographs, replaced unrelated stock-gallery entries in the older source demos, retained gallery loops in templates, and retained the doctor portrait in its existing section. |

A final 320px and 375px check on sites 6, 7, 9 and 10 confirmed that the consultation-mode labels fit after moving the modes onto a full-width row. The checked pages had no horizontal overflow or automated contrast failures.

### Verification boundaries

The checks used local source and fixture-rendered templates. Production bucket uploads, live patient submissions, analytics receipt and deployed-origin CDN access were outside this local redesign review. The contrast sampling covers tested text positions and states. The project retains the existing booking, consent and clinical-data contracts.

## Motion and typography follow-up

Across the eight practices and their existing parameterized versions, each home page now has a short hero entrance and one-time reveals on visible service cards and care steps. Reduced-motion preferences disable the added effects immediately. The gallery responds to hover and keyboard focus.

Chrome checks covered all 15 versions. At widths of 320, 375, 768, 1024 and 1440 CSS pixels, we measured typography, checked the stat groups for broken words and tested header alignment. Whenever compact navigation appeared, Appointment sat to the left of the menu on the same row and the menu measured at least 44px wide. Desktop and mobile checks also covered rendered long names and variable service counts.

We verified animation progression across browser frames, switched reduced motion on during playback, opened and closed menus and booking dialogs, and measured booking labels and fields at three widths. Automated contrast checks on home, Myth Busters and both legal pages reported no failures or horizontal overflow across 180 page and viewport combinations. The measurements and per-site results are in [browser-results.json](browser-results.json).

## Hero portrait sizing

Enlarged the existing Hero portraits on practices 3, 4, 5, 6, 7, 9 and 10. Each phone layout leads with the portrait. Practice 2 already has a large portrait in About, its designated section.

Chrome measurements covered all thirteen changed versions at ten widths between 320 and 1900 CSS pixels and a separate 740 by 375 landscape view. At 375px, the portraits measured 276 to 339px wide. Checked the doctor name against the portrait bounds, horizontal overflow, image loading, long names, and text contrast on the three principal screen sizes. The desktop and phone screenshots linked above show the updated compositions.

## Hero kicker size

The text labels in the hero now use the 15.39px body size and tighter spacing. Chrome checks covered the eight practices and all seven existing parameterized counterparts at 320, 375, 768, 1024, 1440 and 1900px. The labels fit, and the main headings retained their responsive sizes. Automated home-page contrast checks passed at 375, 768 and 1440px.

## Campaign banner placement

An active campaign has its own row directly below the sticky header and mobile action strip. The hero photograph and profile begin below that row. A disabled, expired or unconfigured campaign takes up no space.

Chrome checks covered all 15 source and fixture-rendered versions at 320, 375, 768, 1024 and 1440px. We measured the banner and hero boundaries, toggled a campaign on and off, checked the schedule and the template without a campaign, and verified that the mobile and desktop picture sources loaded. See the [phone preview](3-source-banner-375.jpg) and [desktop preview](3-source-banner-1440.jpg).
