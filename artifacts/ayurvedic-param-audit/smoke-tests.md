# Ayurvedic template fixes and smoke tests

**37 of 37 unassigned templates passed the local checks.** Codex ran the tests on 17 December 2026 against the local working tree. Assigned sites 1, 3 and 16 were excluded. No source microsites were changed by this repair.

[Parameterization guide](../../parameterization.md) · [Original findings](audit.md) · [Per-site results and checksums](smoke-results.json)

## Repairs

- Corrected the specialty in the 17 affected profiles. Both Home and Myth Busters now report Ayurvedic medicine for all 37 practices. Structured profile data picks up decoded names, images, addresses and contact details from each doctor's rendered values.
- Updated consent routes on sites 21–40. Their decorative images now use slug-based storage URLs on the hero, with CSS variables for the backgrounds. Contact and legal pages handle missing phone codes, registration details and partial addresses. Language counts display NA for missing or invalid data.
- Gave each homepage one gallery loop and one FAQ loop. The homepage footer uses the results of those loops. Secondary pages keep their own availability checks.
- Matched the appointment and chatbot code to §§4a–4c. The date picker and modal stop before initialization when no user ID is available. The availability response updates labels without exposing invalid booking actions. Updated script and stylesheet versions on all four pages.
- A test at multiple widths exposed an issue in the previous 21–40 layouts. Read Less could disappear after a long biography expanded and the page recalculated its height. The expanded biography now retains its control through a resize.

## Test coverage

| Check | Result |
|---|---|
| Mustache vocabulary, section balance, conditional text, image URLs, legal URLs, required scripts and SEO drafts | All 37 passed. Each homepage has one loop for each of services, gallery, research, FAQs and videos. |
| Unresolved template fields | Zero hits in 1,036 sample renders. Four sets of data covered four HTML pages and three SEO files per template. |
| Browser checks | 1,184 page, data and viewport combinations. The test used 1440 and 390 CSS pixels and included full, empty, partial and long-name profiles. |
| Interaction checks | Every site passed mobile navigation, FAQ expansion, gallery lightbox and booking dialog tests. Missing and invalid data were tested separately. |
| Consultation modes | Both, online only, clinic only and neither. The “1 mode” fallback remained visible when the lookup failed or returned incomplete settings. A missing doctor ID did not trigger booking lookup requests. |
| Booking submissions | 74 simulated bookings with calendar, allowed weekdays, slots, consent blocking, form data, correct confirmation and one analytics event each. The clinic scenario included a test PDF. |
| Videos | 185 cases with 0, 1, 3, 4 and 6 items. Checked initial limits, optional channel, expansion, local player hand-off and collapse. |
| Long biography | 111 expand and collapse checks at 1440, 768 and 375 pixels. |
| Static integrity | 351 scripts parsed. The changed scripts and stylesheets have matching version hashes. No verification directories exist inside the tested microsites. |

I visually reviewed the updated hero backgrounds and mode labels for [sites 21–30](hero-21-30.jpg) and [sites 31–40](hero-31-40.jpg) at 1440 and 390 pixels. The image requests used the rendered slug and the assets were served from the matching local template.

## Individual results

The pages column counts browser observations. The two bookings are for online and in-clinic consultations. The final column includes the video and long-biography tests.

| Template | Renders | Pages | Unresolved tags | Bookings | Additional checks |
|---|---:|---:|---:|---:|---|
| [microsite-ayurvedic-2-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-2-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-4-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-4-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-5-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-5-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-6-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-6-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-7-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-7-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-8-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-8-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-9-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-9-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-10-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-10-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-11-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-11-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-12-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-12-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-13-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-13-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-14-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-14-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-15-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-15-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-17-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-17-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-18-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-18-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-19-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-19-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-20-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-20-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-21-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-21-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-22-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-22-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-23-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-23-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-24-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-24-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-25-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-25-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-26-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-26-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-27-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-27-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-28-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-28-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-29-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-29-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-30-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-30-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-31-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-31-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-32-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-32-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-33-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-33-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-34-male-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-34-male-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-35-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-35-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-36-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-36-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-37-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-37-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-38-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-38-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-39-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-39-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |
| [microsite-ayurvedic-40-female-param](../../Ayurvedic%20%2840%29/microsite-ayurvedic-40-female-param/index.html) | 28 | 32 | 0 | 2/2 | 8/8 |

## Boundaries of the checks

The browser ran locally with synthetic doctor data and simulated service responses. Background and content image URLs were checked against packaged assets. Deployed bucket permissions, real appointment delivery, emails, chat replies, the hosted template engine, external video playback and analytics delivery remain unverified. No patient data or appointments were sent to a live service.

Git flags trailing spaces on a blank line at line 321 of the shared chatbot. That line is preserved to keep the file identical to the required §4a block.
