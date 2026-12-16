# Cardiology 1–4 · Design and verification

[Compare the four practices](index.html) · [Original layouts](before.jpg) · [Final review](#final-review)

## Design briefs

The baseline for each redesign is the previous site for the same doctor. I reviewed the references on 16 December 2026 at 1440 and 390 CSS pixels. The palette order below is ink, brand, tint, complementary surface and action. On phones the portrait and name share the opening with booking before the longer profile details.

### 1 · Dr. Arjun Mehta · Current

Adults comparing interventional care need to find credentials quickly. The portrait’s pale blue shirt suggested a cool, precise clinical palette. A cyan arc separates the image from the longer qualifications. Booking sits directly below those qualifications on wide screens. The square portrait leads. A red heart sits just inside its lower rim, level with the experience and language panel across the page. Overlap the white biography panel with a panoramic pressure gauge photograph. A numbered index sets the instruments beside the introduction, above six open entries.

[stripe.com](https://stripe.com/) · Keep the diagonal move of colour at the edge of the headline. On phones, carry it through the corner of the photograph.

#082e45 · #005a78 · #8addf6 · #b0edf6 · #b91f45

### 2 · Dr. Aarav Kulkarni · Heirloom

A calmer page for Pune families bringing earlier records. The ivory type and deep mulberry ground bring the cool portrait forward. Two interlinked contours echo the relationship between generations. The doctor occupies the centre arch. Family history introduces the biography. A narrow stack of facts balances the booking column. A high central still life divides a short introduction from the longer biography. The services read down one side of a deep berry panel with a large photograph.

[www.eightsleep.com](https://www.eightsleep.com/) · Use a quiet dark field to support one high-contrast serif headline and reduce the line length on phones.

#431429 · #7f2346 · #febfcf · #f1cf95 · #952045

### 3 · Dr. Rishabh Menon · Tempo

For patients tracking changes in heart rhythm, a single sculpted wave suggests a trace over time. Blue-violet and apricot pick up the doctor’s open collar and the light behind him. The trace moves down to the portrait corner on phones. A wide title opens a modular lilac spread. A continuous indigo trace divides the details and the portrait, and a full-width fact strip closes the composition. Set an upright image on the right of the story with a ruled lede. Line up each service with its description as a full-width list, alternating tinted rows.

[www.headspace.com](https://www.headspace.com/) · Use different scales of coloured blocks to group text with its illustration and give the action a clear place when stacked.

#17154a · #3434bb · #b8bdff · #fac492 · #3630b6

### 4 · Dr. Devansh Kapoor · Atrium

For readers comparing valve reports, green on parchment recalls the quiet of the study behind the doctor. The left column pairs the portrait with a delicate three-leaf object. A chestnut action stays distinct from the reading surfaces. Set the valve above a framed portrait. The name spans the top right and an independent column carries visit facts. Booking follows the credentials. A full-width study leads into separate title and text columns. A wide first service leads a two-column catalogue with a distinct last row.

[www.apple.com](https://www.apple.com/watch/) · Keep generous margins around a small sculptural object and put the functional grouping of facts within one scan on mobile.

#143b30 · #23624c · #bddb97 · #f3dd97 · #99402a

## Final review

I reviewed both versions of the four unassigned practices in Cardiology (53). Existing redesigns 5–53, assigned folders and archive files remain unchanged. The [comparison viewer](index.html) starts at the four current sites. Select a portrait, then switch between the original, redesign and a rendered template with sample data. Click **Open site** on the overview for the interactive static page.

[All four covers](preview.jpg) · [References at two sizes](research.jpg) · [Photographs](photography.jpg) · [Original 3D studies](sculptures.jpg) · [Test results](results.json)

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| D1 · Direction | Reviewed | [Briefs and reference URLs](#design-briefs) · [References](research.jpg) | Chose a different composition, palette and sculptural study for each doctor. |
| D2 · Composition | Reviewed | [Before](before.jpg) · [After](preview.jpg) · [Section comparisons](#structural-comparison) | Reorganised the hierarchy of credentials, appointments and visit facts. Rebuilt Services and at least one other supporting section per practice. |
| D3 · Finish | Reviewed | [About and Services](details.jpg) · [Gallery and FAQ](galleries.jpg) | Rechecked the portrait crops, spacing around the central photograph on 2, image alignment, FAQ headings and open and closed chevrons. |
| D4 · Use and interaction | Passed locally | 8 home interaction runs, 8 mock appointment submissions and [dialog screenshots](dialogs.jpg) | Kept the appointment action, accessible menu, contact strip and keyboard close controls. Decorative motion respects reduced motion. |
| D5 · Responsive design | Passed locally | [Phone portraits](phone480.jpg) · [Reflow](reflow-1.jpg) · [Intermediate sizes](intermediate.json) | Moved the ruby heart up on phones, checked the full name and placed booking ahead of detailed credentials on narrow screens. |
| D6 · Identity across pages | Reviewed | [Secondary pages](secondary.jpg) · 56 Myth Busters layout checks | Carried the type and colours through legal and Myth Busters pages. Kept the shared card structures and the Myth Busters component. |
| A–D, F–H · Home, content and contact | Passed locally | 104 viewport runs and 108 long-name cases. [Results](results.json) | Replaced three unresolved counters on the first static site. Used 18+ years from the existing biography, the three listed languages and the two named consultation modes. The template retains its data-driven year and counts. |
| E, H · Optional content and media | Passed locally | 20 video cases with 0, 1, 3, 4 and 6 entries, plus 12 biography cases | Separated Research & Articles from Videos. Left-aligned the cards underneath their headings and checked identical first-card widths in both versions. Rechecked Read More and Read Less across resizes. |
| I–J · Gallery and FAQ | Passed locally | 32 measurements · [Screenshots](galleries.jpg) · [Grid 1](1/layout.json) · [Grid 2](2/layout.json) · [Grid 3](3/layout.json) · [Grid 4](4/layout.json) | Replaced empty static gallery entries with local photographs, kept record order in the templates and checked incomplete final rows for 4–7 items. |
| K–N · Booking, footer and secondary pages | Passed locally | [States](dialogs.jpg) · [Pages](secondary.jpg) · Individual logs below | Checked consultation modes, calendar dates, slots, file upload, consent, confirmation and submission data with simulated endpoints. Retained the shared chatbot script. |
| O–P, T · Parameters and files | Passed locally | 112 Mustache renders, 128 browser loads. [Integrity checks](integrity.json) cover 82 scripts, 576 asset references and 181 static links. | Checked documented field names, paired flags, image and FAQ loops, section ownership, slug URLs, consent and contact data. No raw or encoded template markers remained in the tested renders. |
| Q, 44 · Contrast | Passed sampled checks | [Pixel samples](contrast.json) · 754 text lines at desktop and phone widths. Minimum sampled ratio 5.43 to 1. | Rechecked the brighter icons and the light figures on the second practice’s translucent panel against the actual backgrounds. |
| Q, 47 · Typography | Passed measured selectors | 4760 expected and computed sizes across 544 page and width combinations. [Font requests](intermediate.json) | Used the shared scale. Replaced packaged fonts with Google Fonts and pinned Font Awesome links, then checked actual file responses on each local template. |
| R · Responsive states | Passed locally | 192 main comparison captures across four pages and six widths, plus open dialogs and original captures | Checked wrapping, header fit, empty and long records, single items, alternate contacts and one or two consultation modes. |
| S · Analytics | Local only | The booking logs below check the submission event. | Kept GA and Clarity integrations. External analytics delivery was blocked during testing. |
| U–V · Scope and Myth Busters | Reviewed | [Secondary pages](secondary.jpg) · Git working tree | Limited site changes to the eight target folders. Reviewed the wordmark, relative links and active navigation. |

### Structural comparison

Each row compares the previous version of that doctor's page with the redesign at the same 1440 CSS pixel width.

| Practice | Hero | Services | Another section |
|---|---|---|---|
| Dr. Arjun Mehta · [before](1/before1440.jpg) · [after](1/base-index1440.jpg) | The old left column stacked the name, counters and links beside a right portrait. Credentials and booking now form one column with an uninterrupted facts bar beside the portrait. | Six boxed tiles become a two-column numbered index under a photograph and introduction. | About changes from a centred text block to a biography panel that overlaps the gauge photograph. |
| Dr. Aarav Kulkarni · [before](2/before1440.jpg) · [after](2/base-index1440.jpg) | The old arch sat on the right with all three facts under the name. The arch is now central, with booking on the left and visit facts on the right. | Three cards plus a wide last entry become a vertical list next to a separate photographic introduction. | A central still life separates the biography introduction from the full text. Previously the image sat beside the entire biography. |
| Dr. Rishabh Menon · [before](3/before1440.jpg) · [after](3/base-index1440.jpg) | The name and tightly grouped facts once occupied a single side. A two-column headline and an independent rhythm trace separate the credentials and portrait. | The staggered three-plus-two grid becomes a list of full-width rows with aligned description columns. | Four visit steps move from a two-by-two list to a single staggered sequence below the title. |
| Dr. Devansh Kapoor · [before](4/before1440.jpg) · [after](4/base-index1440.jpg) | The right-hand oval and three cards below the name give way to a portrait and valve on a shared axis, a wide title and a vertical facts panel. | The six equal tiles become a leading full-width service, paired middle rows and a closing entry. | The small image beside About becomes a wide tracing over two separate text columns. |

### Item 47 · Computed type in CSS pixels

Each cell gives expected / actual values for site 1’s source pages. The same tests covered both versions. Each practice’s matrix below includes the exact expected and computed pair for each measured selector, version, page and width. The tolerance is 0.01 CSS pixels. A row with no problems passed. The six standard widths were augmented with checks either side of the typography breakpoints.

| Role | 320 | 375 | 768 | 1024 | 1440 | 1900 |
|---|---|---|---|---|---|---|
| Header name | 13.68 / 13.68 | 13.68 / 13.68 | 14.535 / 14.535 | 14.535 / 14.535 | 15.39 / 15.39 | 15.39 / 15.39 |
| Booking CTA | 11.115 / 11.115 | 11.115 / 11.115 | 12.825 / 12.825 | 12.825 / 12.825 | 15.39 / 15.39 | 15.39 / 15.39 |
| Hero name | 37.62 / 37.62 | 37.62 / 37.62 | 47.0592 / 47.0592 | 53.6256 / 53.6256 | 61.56 / 61.56 | 61.56 / 61.56 |
| Hero kicker | 12.825 / 12.825 | 12.825 / 12.825 | 13.68 / 13.68 | 13.68 / 13.68 | 13.68 / 13.68 | 13.68 / 13.68 |
| Section title | 26.505 / 26.505 | 26.505 / 26.505 | 32.49 / 32.49 | 32.49 / 32.49 | 32.49 / 32.49 | 32.49 / 32.49 |
| Service heading | 19.665 / 19.665 | 19.665 / 19.665 | 20.52 / 20.52 | 20.52 / 20.52 | 20.52 / 20.52 | 20.52 / 20.52 |
| Body | 15.39 / 15.39 | 15.39 / 15.39 | 15.39 / 15.39 | 15.39 / 15.39 | 15.39 / 15.39 | 15.39 / 15.39 |
| Question | 17.955 / 17.955 | 17.955 / 17.955 | 19.665 / 19.665 | 19.665 / 19.665 | 19.665 / 19.665 | 19.665 / 19.665 |
| Disclaimer | 11.97 / 11.97 | 11.97 / 11.97 | 11.97 / 11.97 | 11.97 / 11.97 | 11.97 / 11.97 | 11.97 / 11.97 |
| Publication | 17.955 / 17.955 | 17.955 / 17.955 | 18.81 / 18.81 | 18.81 / 18.81 | 18.81 / 18.81 | 18.81 / 18.81 |
| Video | 18 / 18 | 18 / 18 | 18 / 18 | 18 / 18 | 22 / 22 | 22 / 22 |
| Legal title | 30.78 / 30.78 | 30.78 / 30.78 | 30.78 / 30.78 | 30.78 / 30.78 | 30.78 / 30.78 | 30.78 / 30.78 |
| Legal subheading | 16.245 / 16.245 | 16.245 / 16.245 | 16.245 / 16.245 | 18.81 / 18.81 | 18.81 / 18.81 | 18.81 / 18.81 |

### Evidence by practice

The [gallery](index.html) provides the six widths for each available version of Home, Myth Busters, Privacy and Terms. The page selector applies to both current versions. The original profile is captured at 375 and 1440. In each matrix, the file field gives the matching screenshot relative to that practice’s evidence folder. Full pages over 1024 pixels wide are scaled for storage. The viewport measurements use the browser’s original CSS pixels.

| Practice | Populated home | Booking states | Other pages | Data and interactions |
|---|---|---|---|---|
| 1 | [1440](1/param-index1440.jpg) · [768](1/param-index768.jpg) · [375](1/param-index375.jpg) | [appointment](1/appointment.jpg) · [consent](1/consent.jpg) · [confirmation](1/confirmation.jpg) | [Myths](1/param-myth-busters375.jpg) · [Privacy](1/param-privacy-policy375.jpg) · [Terms](1/param-terms-of-service375.jpg) | [Sizes](1/matrix.json) · [Home](1/checks.json) · [Tags](1/audit.json) · [Booking](1/check.json) · [Header](1/stress.json) · [Media](1/media.json) · [Fonts](1/finish.json) · [FAQ](1/closing.json) |
| 2 | [1440](2/param-index1440.jpg) · [768](2/param-index768.jpg) · [375](2/param-index375.jpg) | [appointment](2/appointment.jpg) · [consent](2/consent.jpg) · [confirmation](2/confirmation.jpg) | [Myths](2/param-myth-busters375.jpg) · [Privacy](2/param-privacy-policy375.jpg) · [Terms](2/param-terms-of-service375.jpg) | [Sizes](2/matrix.json) · [Home](2/checks.json) · [Tags](2/audit.json) · [Booking](2/check.json) · [Header](2/stress.json) · [Media](2/media.json) · [Fonts](2/finish.json) · [FAQ](2/closing.json) |
| 3 | [1440](3/param-index1440.jpg) · [768](3/param-index768.jpg) · [375](3/param-index375.jpg) | [appointment](3/appointment.jpg) · [consent](3/consent.jpg) · [confirmation](3/confirmation.jpg) | [Myths](3/param-myth-busters375.jpg) · [Privacy](3/param-privacy-policy375.jpg) · [Terms](3/param-terms-of-service375.jpg) | [Sizes](3/matrix.json) · [Home](3/checks.json) · [Tags](3/audit.json) · [Booking](3/check.json) · [Header](3/stress.json) · [Media](3/media.json) · [Fonts](3/finish.json) · [FAQ](3/closing.json) |
| 4 | [1440](4/param-index1440.jpg) · [768](4/param-index768.jpg) · [375](4/param-index375.jpg) | [appointment](4/appointment.jpg) · [consent](4/consent.jpg) · [confirmation](4/confirmation.jpg) | [Myths](4/param-myth-busters375.jpg) · [Privacy](4/param-privacy-policy375.jpg) · [Terms](4/param-terms-of-service375.jpg) | [Sizes](4/matrix.json) · [Home](4/checks.json) · [Tags](4/audit.json) · [Booking](4/check.json) · [Header](4/stress.json) · [Media](4/media.json) · [Fonts](4/finish.json) · [FAQ](4/closing.json) |


### Photography and 3D work

The four existing portraits illustrate the sample profiles. I created the [transparent glass studies](sculptures.jpg) separately for each practice. The 16 distinct clinical and equipment photographs come from [Pexels](https://www.pexels.com/license/), reviewed on 16 December 2026. Each assets folder includes a PHOTO-CREDITS.md file. Photographs illustrate the subject, without implying that they show the named doctor's actual premises. Gallery records replace these static examples in the templates.

- **Current** · [Sunlit chairs in a waiting room](https://www.pexels.com/photo/modern-waiting-room-with-natural-light-34002026/) · [Pressure gauge and cuff on a dark tabletop](https://www.pexels.com/photo/close-up-of-medical-sphygmomanometer-in-clinic-31092685/) · [Black and silver stethoscope on blue](https://www.pexels.com/photo/close-up-shot-of-a-stethoscope-12585206/) · [Electrocardiogram printed on ruled paper](https://www.pexels.com/photo/an-ecg-paper-on-a-table-with-a-heart-monitor-16450237/) · [A cardiac monitor and its leads](https://www.pexels.com/photo/ecg-monitor-in-hospital-5875565/) · [Close view of a stethoscope on white](https://www.pexels.com/photo/stethoscope-on-white-surface-6753427/) · [Sunlight at a reception desk](https://www.pexels.com/photo/waiting-room-in-office-17572159/) · [Clinical monitoring equipment](https://www.pexels.com/photo/a-white-medical-equipment-10987487/) · [Electronic blood pressure cuff and readings](https://www.pexels.com/photo/blood-pressure-monitor-and-medical-equipment-close-up-32417921/) · [Gold stethoscope beside a paper heart](https://www.pexels.com/photo/medical-stethoscope-with-red-paper-heart-on-white-surface-4386467/)
- **Heirloom** · [Sunlight at a reception desk](https://www.pexels.com/photo/waiting-room-in-office-17572159/) · [Heart illustration, stethoscope and cup beside a book](https://www.pexels.com/photo/a-stethoscope-and-a-cup-of-tea-10052087/) · [Electrocardiogram printed on ruled paper](https://www.pexels.com/photo/an-ecg-paper-on-a-table-with-a-heart-monitor-16450237/) · [Gold stethoscope beside a paper heart](https://www.pexels.com/photo/medical-stethoscope-with-red-paper-heart-on-white-surface-4386467/) · [Ultrasound machine in an examination room](https://www.pexels.com/photo/equipment-at-hospital-13697732/) · [Pressure gauge and cuff on a dark tabletop](https://www.pexels.com/photo/close-up-of-medical-sphygmomanometer-in-clinic-31092685/) · [Stethoscope on a wooden desk](https://www.pexels.com/photo/stethoscope-on-wooden-table-12344248/)
- **Tempo** · [Vital signs monitor against a blue wall](https://www.pexels.com/photo/hospital-monitor-displaying-heart-rate-6291261/) · [A cardiac monitor and its leads](https://www.pexels.com/photo/ecg-monitor-in-hospital-5875565/) · [Stethoscope and a notebook on blue](https://www.pexels.com/photo/a-stethoscope-and-a-bandage-on-a-blue-surface-13105347/) · [Black and silver stethoscope on blue](https://www.pexels.com/photo/close-up-shot-of-a-stethoscope-12585206/) · [Clinical monitoring equipment](https://www.pexels.com/photo/a-white-medical-equipment-10987487/) · [Sunlit chairs in a waiting room](https://www.pexels.com/photo/modern-waiting-room-with-natural-light-34002026/) · [Blood pressure log and monitor](https://www.pexels.com/photo/digital-blood-pressure-monitor-with-medication-32292593/)
- **Atrium** · [Stethoscope on a wooden desk](https://www.pexels.com/photo/stethoscope-on-wooden-table-12344248/) · [Electrocardiogram printed on ruled paper](https://www.pexels.com/photo/an-ecg-paper-on-a-table-with-a-heart-monitor-16450237/) · [Ultrasound machine in an examination room](https://www.pexels.com/photo/equipment-at-hospital-13697732/) · [Close view of a stethoscope on white](https://www.pexels.com/photo/stethoscope-on-white-surface-6753427/) · [Sunlight at a reception desk](https://www.pexels.com/photo/waiting-room-in-office-17572159/) · [Vital signs monitor against a blue wall](https://www.pexels.com/photo/hospital-monitor-displaying-heart-rate-6291261/) · [Pressure gauge and cuff on a dark tabletop](https://www.pexels.com/photo/close-up-of-medical-sphygmomanometer-in-clinic-31092685/)

### Scope of the evidence

Tests ran in desktop Chrome on Windows with emulated viewport sizes, local pages, sample Mustache data and intercepted service and media requests. I reviewed the full-page compositions at representative desktop, tablet and phone sizes, plus contact sheets for secondary pages, transitions between widths and booking states. The automated checks cover more combinations than the individually inspected screenshots. Live CDN tests fetched font files from Google and cdnjs on the local page origin. Repeated tests used cached fonts. Contrast measurements sampled three positions per text line against a capture with glyphs hidden, alongside computed-colour checks on solid surfaces.

### Unverified views and external services

- Production domains, deployed storage permissions, live patient records and physical devices were outside the local test. Safari, Firefox, device-specific gestures, screen reader sessions and a complete accessibility audit remain unverified.
- No appointments, messages or uploads went to real services. External playback, analytics delivery, chat delivery and live social feeds were not tested end to end. The video fixtures use local images to make layout tests repeatable.
- These tests check presentation and data handling. They do not validate medical claims, sample credentials, illustrative contacts or the clinical accuracy of inherited content.
