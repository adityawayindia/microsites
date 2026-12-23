# Dr. Arunoday Mondal | Design and verification

## General medicine update · 23 December 2026

The current desktop and mobile layouts replace the river and cutout treatments in the earlier notes. The local Dr. Ruia cardiology reference pairs an anatomical model with a moving rhythm trace. Dr. Mondal’s design uses a custom stethoscope with sound rings beside the original portrait. The profile, registration and booking controls remain readable with motion disabled. The examination room and service photographs are illustrative assets from the General Physician collection. They do not document Dr. Mondal’s clinic.

The review of [One Medical](https://www.onemedical.com/) on 23 December informed the emphasis on individual reasons to visit. The site uses Dr. Mondal’s own service descriptions. Keyboard focus and pointer movement update the adjacent photograph. Each service has its own thumbnail on small screens.

Local browser verification covered 320, 375, 740, 741, 768, 880, 1024, 1150, 1440 and 1900 pixels. The standalone site passed 27 layout and loading checks and 13 interaction checks. The rendered template passed 24 and 16 respectively. Checks included the booking dialog opening, language switching, reduced motion, reordered and empty services, and an alternate profile. The tests used local assets, fallback fonts and simulated API responses. Published CDN files and real submissions remain outside this review.

[Desktop](../artifacts/mondal-design-review/source/desktop.jpg) · [Mobile](../artifacts/mondal-design-review/source/mobile.jpg) · [Services](../artifacts/mondal-design-review/source/services1440.jpg) · [Template](../artifacts/mondal-design-review/param/desktop.jpg)

## Earlier verification

22 December 2026 · General practice in Kolkata and the Sundarbans

## Booking modal comparison

The phone notice was removed on Home and Myth Busters in both builds. At 375, 768 and 1440 pixels, the linked template opens the full booking form from all appointment buttons. The standalone dialog uses the same Book Appointment submit button, time selector, consent and validation as the clinic-only template. The [visual comparison](../artifacts/arunoday-mondal-review/liquid/booking-views.json) found no pixel differences above the tolerance in the central form region at the three sampled widths.

| Local fixture | Dr. Mondal | General Physician 23 | Dr. Ruia |
|---|---|---|---|
| Both modes offered | Both tabs | Both tabs | Both tabs |
| Only one mode offered | Matching tab | Matching tab | Matching tab |
| Neither offered | Booking buttons hidden | Booking buttons hidden | Booking buttons hidden |
| No doctor ID | Booking buttons hidden | Booking buttons hidden | Modal available without slots |
| Empty weekday list | Future dates selectable within booking window | No selectable dates | Future dates selectable |

In all three linked templates the tested form field IDs, initial consent lock, appointment type and doctor ID sent for slot lookup matched. Switching from Clinic Visit to Online cleared the date and slot. Dr. Mondal’s calendar retains the 30-day booking window and follows the playbook’s weekday fallback. Selecting a date still requires a returned time slot before submission.

The four mandatory booking blocks match sections 4b and 4c of the playbook. All 21 checks also passed over a local HTTP connection. The loopback server decoded the synthetic multipart form data and test PDF, and simulated both confirmation responses. Only the test copy used a local API URL. No live patient appointment was created. Backend acceptance and email delivery remain unverified.

[Comparison results](../artifacts/arunoday-mondal-review/liquid/param/modal-parity.json) · [Local HTTP results](../artifacts/arunoday-mondal-review/liquid/param/booking-http.json) · [Desktop modal](../artifacts/arunoday-mondal-review/liquid/param/booking1440.jpg) · [Mobile modal](../artifacts/arunoday-mondal-review/liquid/param/booking375.jpg)

## Clinic and appointment update

Bangur Health Clinic is the only listed appointment location. Both versions open the shared booking form from the header, hero and contact section, and from Myth Busters. The template uses the supplied clinic fields. The Bangur schedule is restricted to this doctor's matching clinic.

Without a booking ID, the standalone site keeps the appointment form available for preview and shows No Slots Available after date selection. The parameterized site hides the booking buttons when no account is linked. Neither sends booking requests in that state. A linked account receives the availability, time slots and submission flow. Phone and desktop testing covered the booking buttons, both languages, date picker, consent dialog, closing the form, and the absence of booking requests without an ID. All 210 assertions passed in this additional suite.

[Clinic](../artifacts/arunoday-mondal-review/liquid/source/contact-us1440.jpg) · [Standard dialog](../artifacts/arunoday-mondal-review/liquid/source/booking1440.jpg) · [Rendered dialog with a test account](../artifacts/arunoday-mondal-review/liquid/param/booking1440.jpg) · [Standard tests](../artifacts/arunoday-mondal-review/liquid/source/clinic-checks.json) · [Template tests](../artifacts/arunoday-mondal-review/liquid/param/clinic-checks.json)

## Parameterization audit

22 December 2026 · Codex · **All five reported issues fixed locally.** The checks below cover the two versions and the current [parameterization.md](../parameterization.md).

| Item | Result | Verification |
|---|---|---|
| §4 Hero statistics | Pass | The shared initializer runs before the counter. Missing, zero and invalid language counts display NA. Both previous failures passed at 390 and 1440 pixels. |
| §5g Consultation modes | Pass | Online has a video camera and Offline has a clinic icon. Both fit at the eight sampled widths from 320 to 1440 pixels, with space for the fixed contact rail. [Phone](../artifacts/arunoday-mondal-review/liquid/param/both-modes-320.jpg) · [Tablet](../artifacts/arunoday-mondal-review/liquid/param/both-modes-768.jpg) · [Desktop](../artifacts/arunoday-mondal-review/liquid/param/both-modes-1440.jpg) |
| §§4b–4c Booking | Pass for the four required blocks and mock flows | The weekday loader, availability handler, slot handler and submit handler match the shared blocks. The consent guard remains. The surrounding calendar and modal retain site-specific controls, including keyboard focus, cancellation of stale requests, upload checks and handling failures without clearing the form. The standalone preview does not submit patient details when no account is linked. |
| §§3.1 and 5c Quick actions | Pass | Home and Myth Busters load the same version of the sharing script before the chatbot. The version comes from the script contents. |
| §5b Visitor count | Pass | Each page ends with the inline script. The old shared request was removed. Browser tests recorded a single visit request on each rendered page with a sample ID. The standalone version skips the request if the ID is blank. |

The supplementary suite passed 140 of 140 assertions. The additional booking and layout cases passed 24 of 24 assertions. All 163 distinct template names matched the vocabulary. Pages rendered with populated and missing values without stray placeholders. There is one gallery loop and one FAQ loop on Home. No verification directory is inside either site.

[Fix checks](../artifacts/arunoday-mondal-review/liquid/fixes.json) · [Reference checks](../artifacts/arunoday-mondal-review/liquid/param/playbook-static.json) · [Page and stat cases](../artifacts/arunoday-mondal-review/liquid/param/playbook-browser.json) · [Contact and counter cases](../artifacts/arunoday-mondal-review/liquid/param/playbook-rail.json) · [Standard site edge cases](../artifacts/arunoday-mondal-review/liquid/source/booking-edges.json) · [Rendered template edge cases](../artifacts/arunoday-mondal-review/liquid/param/booking-edges.json)

The full date picker and modal differ from the reference outside the four required blocks because they include the safeguards and interface controls described above. Live checks are listed under Remaining verification and publishing decisions.

## Design brief

Give patients an immediate view of Dr. Mondal, his credentials and the route to an appointment. Restore the open landscape. The portrait is an AI adaptation of the supplied photograph. Place it against a watercolour of the Sundarbans with a warm wash under the name. On a phone the portrait follows the name, then the credentials and actions. A dark translucent panel carries the three profile facts. A gold lotus introduces the compact Padma Shri section with the official record and a link to the ceremony on YouTube.

Keep medical information still and easy to scan. Use light, depth, spacing and grouped icons to separate sections. Keep service titles beside descriptions at desktop widths, with the fixed General Physician icon required by the template. Use a glass water lily to introduce the practice philosophy, followed by four illustrated visit steps. Group the clinic hours with the address and directions. Retain the shared publication, video and Myth Busters patterns.

A pointer shifts the river and portrait by a few pixels in opposite directions. Service icons tilt in response to position. Sections enter once, with no scroll override. Moving effects respect reduced motion and content stays visible if browser animation APIs are absent.

## References

Reviewed 22 December 2026, including the earlier desktop and phone review in this project.

- [Aman](https://www.aman.com/) keeps Reserve available beside the menu. Keep appointment access independent of menu state.
- [Stripe Press](https://stripe.press/) gives the title and supporting information different rhythms. Use a restrained serif name and compact metadata, with a numbered service index that reflows for phones.
- [Dribbble physician profile](https://dribbble.com/shots/27971184-Doctor-Website-Design-for-a-Gastroenterologist) gives the portrait prominence. Use a distinctive silhouette and let the supporting identity line carry the award.
- [Awwwards health collection](https://www.awwwards.com/websites/health-fitness/) and [mobile guidance](https://www.awwwards.com/mobile-excellence-guidelines.pdf) informed the mobile reading sequence and minimum action sizes.


- [Apple](https://www.apple.com/os/) informed the use of translucent controls with highlights and a simpler backing for reading text.
- [Awwwards animation collection](https://www.awwwards.com/websites/animation/) informed the restrained depth on hover and short, staggered arrivals.


## Verification record

Codex · 22 December 2026 · Chrome 159.0.8154.113 · Mustache 4.2.0

The standard site and rendered template were tested independently. 352 design and functional assertions passed in the suites below. These include repeated checks across widths and records. The count covers only the suites in the table.

| Results | Passed | Failed |
|---|---:|---:|
| [source/review.json](../artifacts/arunoday-mondal-review/liquid/source/review.json) | 63 | 0 |
| [source/booking-checks.json](../artifacts/arunoday-mondal-review/liquid/source/booking-checks.json) | 21 | 0 |
| [param/review.json](../artifacts/arunoday-mondal-review/liquid/param/review.json) | 66 | 0 |
| [param/booking-checks.json](../artifacts/arunoday-mondal-review/liquid/param/booking-checks.json) | 21 | 0 |
| [param/fields.json](../artifacts/arunoday-mondal-review/liquid/param/fields.json) | 83 | 0 |
| [param/features.json](../artifacts/arunoday-mondal-review/liquid/param/features.json) | 48 | 0 |
| [source/motion.json](../artifacts/arunoday-mondal-review/liquid/source/motion.json) | 25 | 0 |
| [param/motion.json](../artifacts/arunoday-mondal-review/liquid/param/motion.json) | 25 | 0 |

## Motion and YouTube links

For each version, 25 checks covered motion, reduced motion, portrait framing, social clearance and video controls. At 375 and 1440 pixels the award button and the matching video poster opened the correct YouTube watch URL in a new tab. Other videos still played through their inline controls with the network intercepted. External playback was not tested.

## Source and template findings

Locations refer to the two sibling site folders. The rows group related checks from verification.md. PASS is limited to the states described in the evidence column.

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| 1–2 · Header and sharing | PASS locally | Template index.html:105, Template index.html:134 | Kept sticky actions, separate WhatsApp and phone numbers, full names, disabled states and compact menu. |
| 3–6b · Hero | PASS locally | Template index.html:193, Template index.html:208, Template index.html:247 | Reformatted the rendered name without replacing it. Added protected fellowship tags, mode labels and icons and an unframed portrait. Verified badge is limited to the matched record and number. |
| 7 · About | PASS locally | Template index.html:286, Template styles/practice.css:315 | Kept escaped biography text. Tested the reading colours with nested test markup, clicked Read More and Read Less. |
| 8–9 · Services | PASS locally | Template index.html:312, Template styles/practice.css:582 | A single translucent surface groups the numbered services with the required specialty icon. Four to seven items and long text tested. |
| E · Social feed | UNVERIFIED live | Template index.html:344 | Kept the optional widget hidden for empty responses. No real feed was loaded. |
| 10–11 · Practice sections | PASS locally | Template index.html:354, Template index.html:381 | Three principles and four visit steps are editable. Tested all 18 substitutions and fallbacks, including the backend spellings for pillar two. Kept Sujan separate. |
| 12 · Contact | PASS locally | Template index.html:408, Template script/index.js:14 | Clinic hours, city fallback, conditional punctuation and independent phone and email. The primary map follows the supplied address. |
| Research and video | PASS locally | Template index.html:435, Template index.html:468 | Kept shared cards and disabled Research when there are no titles. Tested zero, one, three, four and six videos, expansion, collapse and iframe activation. |
| 13–14 · Gallery and FAQs | PASS locally | Template index.html:514, Template index.html:545 | One loop per home section. Checked a single photo, mixed, empty and uneven records, lightbox, complete FAQ pairs and shortcuts. The source uses the supplied physician FAQs. No ceremony photos are bundled. |
| 15–25 · Appointments | PASS with mock API | Template index.html:574, Template script/index.js:427, Template script/index.js:1270 | Empty or failed weekday requests fall back to the booking window. A nonempty response restricts weekdays. Tested date, slot, consent gating, single multipart submission, PDF and both confirmations. No patient contact or backend write. |
| 26–29a · Footer | PASS locally | Template index.html:750, Template index.html:780 | Four pages use the common shell. The template uses a mocked visitor total. No real count was requested. |
| 30–33 · Assistant | PASS with mock API | Template script/chatbot.js:4, Template script/index.js:2040 | Copied the shared script from §4a. Removed mount overrides, kept close and image fallbacks, verified Enter and one reply without suggestion chips. |
| 34–35 · Legal | PASS for navigation and substitutions | Template privacy-policy.html:90, Template terms-of-service.html:153 | Retained legal prose and Back to Home. Missing contact data no longer leaves punctuation or empty links. |
| 36–39 · Pages and SEO | PASS locally | Template robots.txt:10, Template llms.txt:11, Template index.html:110 | Restored root merge notes, domain sitemap target, per-page sitemap entries and dynamic metadata. Blog stays commented. |
| 40–42b · Content | PASS for template isolation | Template script/practice.js:5, Template index.html:258 | Other test records do not receive the award, clinic hours, translation switch or verification mark. See owner checks below. |
| 43–49 · Visual system | PASS for sampled states | Template styles/practice.css:408, Template styles/type-scale.css:3 | Adjusted mode contrast, award action clearance and the tablet launcher. Added protected reading colours and responsive typography. |
| 50–53a · Reflow and imagery | PASS for measured layouts | Template index.html:196, Template styles/practice.css:467 | Replaced the boatman illustration with an unoccupied boat. Tested 320–1900px, landscape, long fields, navigation transitions and open controls. |
| S · Event integration | PASS for markup only | Template index.html:20, Template script/analytics.js:7 | Template emits one GA loader and configuration per page. Shared Clarity tags retained. No live ingestion tested. |
| 54–57a · Page integrity | PASS for tested local resources | Template styles/style.css:4, Template index.html:197 | All four pages rendered with one h1, no visible template tokens, broken visible anchors or horizontal overflow at the measured widths. No locally hosted font files. |
| 58–59 · Project scope | PASS | Source index.html:185 | Preserved the requested named root folders. No edits to other practices, publishing, Git commit or push. |
| V · Myth Busters | PASS for sampled flows | Template myth-busters.html:144, Template index.html:801 | Retained the supplied deck. Tested invitation, reveal and next at 375, 768 and 1440px. The first random myth can vary between captures. |
| Banner | PASS with fixtures | Template index.html:158, Template index.html:787 | Source defaults to inactive. Template honours the supplied window without inheriting the shared demo dates. Tested absent, current, expired and undated campaigns. |

## Design acceptance

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| D1 · Direction | PASS | Research and brief above | A river portrait and a direct appointment route lead the page. |
| D2 · Composition | PASS | Matched comparisons below | Three structural changes separate the design from General Physician 23. |
| D3 · Finish | PASS for reviewed views | [Source overview](../artifacts/arunoday-mondal-review/liquid/source/views-index.jpg) | Adjusted small-screen social rows, landscape fade, flow and section rhythm. |
| D4 · Usability | PASS locally | [Desktop](../artifacts/arunoday-mondal-review/liquid/param/hero1440.jpg) | The appointment stays prominent and profile text sits on a pale wash. |
| D5 · Mobile | PASS in emulation | [Phone controls](../artifacts/arunoday-mondal-review/liquid/param/controls.jpg) | Stacked credentials, a single clinic entry and vertical visit sequence. |
| D6 · Consistency | PASS locally | [Rendered overview](../artifacts/arunoday-mondal-review/liquid/param/views-index.jpg), [comparison](../artifacts/arunoday-mondal-review/liquid/comparison.json) | Both versions share the home layout and reading styles. The profile, contact and gallery slots remain in their own sections. |

| Section | General Physician 23 | Dr. Mondal | Structural change |
|---|---|---|---|
| Hero | [1440](../artifacts/arunoday-mondal-review/edition/gp/hero1440.jpg) · [375](../artifacts/arunoday-mondal-review/edition/gp/hero375.jpg) | [1440](../artifacts/arunoday-mondal-review/liquid/param/hero1440.jpg) · [375](../artifacts/arunoday-mondal-review/liquid/param/hero375.jpg) | A cutout portrait shares the sky with the profile. Statistics sit on a translucent surface across the river. On mobile the name leads into the image. |
| Services | [1440](../artifacts/arunoday-mondal-review/edition/gp/services1440.jpg) · [375](../artifacts/arunoday-mondal-review/edition/gp/services375.jpg) | [1440](../artifacts/arunoday-mondal-review/liquid/param/services1440.jpg) · [375](../artifacts/arunoday-mondal-review/liquid/param/services375.jpg) | A shared introduction precedes a single glass panel for service names and descriptions. Mobile descriptions fall below their titles. |
| Contact | [1440](../artifacts/arunoday-mondal-review/edition/gp/contact-us1440.jpg) · [375](../artifacts/arunoday-mondal-review/edition/gp/contact-us375.jpg) | [1440](../artifacts/arunoday-mondal-review/liquid/param/contact-us1440.jpg) · [375](../artifacts/arunoday-mondal-review/liquid/param/contact-us375.jpg) | Clinic hours sit alongside the address and directions. Phone and email follow in the same panel. |

## Item 47 · Computed CSS pixels

Source and template matched the prescribed sizes in the sampled roles. Publication headings were tested in a populated template fixture. Biography, service, FAQ and legal body samples computed to weight 500.

| Role | 375px | 768px | 1440px |
|---|---:|---:|---:|
| Name | 37.62 | 47.0592 | 61.56 |
| Section title | 26.505 | 32.49 | 32.49 |
| Profile detail and body | 15.39 | 15.39 | 15.39 |
| Hero kicker | 12.825 | 13.68 | 13.68 |
| Publication | 17.955 | 18.81 | 18.81 |
| Video title | 18 | 18 | 22 |
| Booking and chat input | 13.68 | 13.68 | 13.68 |
| Legal subheading | 16.245 | 16.245 | 18.81 |
| Disclaimer | 11.97 | 11.97 | 11.97 |

Biography stress tests used nested markup inserted after rendering. The template itself escapes publisher text. Reading text #40565a and links #155b91 on white exceed 4.5 to 1. The mode label uses gold #f6d39b over deep teal. The appointment action uses white text over a copper gradient.

## Evidence by page and viewport

The source uses local files and the standard appointment form. The rendered fixture uses the example profile with simulated account values and clinic-only availability. The page comparison captures use a 900px viewport height, a 0.75 device scale and reduced motion. Browser networking was intercepted. Bucket requests used matching local files. The comparison file lists source height, rendered height and percentage of pixels with summed RGB differences over 85. It does not measure visual quality.

| Width | Source | Rendered | Observation |
|---|---|---|---|
| 320 | [Home](../artifacts/arunoday-mondal-review/liquid/source/index320.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/source/myth-busters320.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/source/privacy-policy320.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/source/terms-of-service320.jpg) | [Home](../artifacts/arunoday-mondal-review/liquid/param/index320.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/param/myth-busters320.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/param/privacy-policy320.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/param/terms-of-service320.jpg) | Wrapped name and compact booking. The myth title fits. |
| 375 | [Home](../artifacts/arunoday-mondal-review/liquid/source/index375.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/source/myth-busters375.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/source/privacy-policy375.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/source/terms-of-service375.jpg) | [Home](../artifacts/arunoday-mondal-review/liquid/param/index375.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/param/myth-busters375.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/param/privacy-policy375.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/param/terms-of-service375.jpg) | Portrait above credentials, two social rows and vertical visit guide. |
| 768 | [Home](../artifacts/arunoday-mondal-review/liquid/source/index768.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/source/myth-busters768.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/source/privacy-policy768.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/source/terms-of-service768.jpg) | [Home](../artifacts/arunoday-mondal-review/liquid/param/index768.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/param/myth-busters768.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/param/privacy-policy768.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/param/terms-of-service768.jpg) | Compact navigation, statistics below the portrait and two-column visit guide. |
| 1024 | [Home](../artifacts/arunoday-mondal-review/liquid/source/index1024.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/source/myth-busters1024.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/source/privacy-policy1024.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/source/terms-of-service1024.jpg) | [Home](../artifacts/arunoday-mondal-review/liquid/param/index1024.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/param/myth-busters1024.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/param/privacy-policy1024.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/param/terms-of-service1024.jpg) | Desktop navigation and paired profile columns. The award action follows its text. |
| 1440 | [Home](../artifacts/arunoday-mondal-review/liquid/source/index1440.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/source/myth-busters1440.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/source/privacy-policy1440.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/source/terms-of-service1440.jpg) | [Home](../artifacts/arunoday-mondal-review/liquid/param/index1440.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/param/myth-busters1440.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/param/privacy-policy1440.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/param/terms-of-service1440.jpg) | Full landscape and portrait, horizontal service entries and timetable. |
| 1900 | [Home](../artifacts/arunoday-mondal-review/liquid/source/index1900.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/source/myth-busters1900.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/source/privacy-policy1900.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/source/terms-of-service1900.jpg) | [Home](../artifacts/arunoday-mondal-review/liquid/param/index1900.jpg) · [Myths](../artifacts/arunoday-mondal-review/liquid/param/myth-busters1900.jpg) · [Privacy](../artifacts/arunoday-mondal-review/liquid/param/privacy-policy1900.jpg) · [Terms](../artifacts/arunoday-mondal-review/liquid/param/terms-of-service1900.jpg) | Centered reading widths and generous margins. The legal articles stay narrow. |

**Source states**

[award375](../artifacts/arunoday-mondal-review/liquid/source/award375.jpg) · [award1440](../artifacts/arunoday-mondal-review/liquid/source/award1440.jpg) · [menu375](../artifacts/arunoday-mondal-review/liquid/source/menu375.jpg) · [landscape](../artifacts/arunoday-mondal-review/liquid/source/landscape.jpg) · [chat375](../artifacts/arunoday-mondal-review/liquid/source/chat375.jpg) · [chat768](../artifacts/arunoday-mondal-review/liquid/source/chat768.jpg) · [chat1440](../artifacts/arunoday-mondal-review/liquid/source/chat1440.jpg) · [booking375](../artifacts/arunoday-mondal-review/liquid/source/booking375.jpg) · [booking768](../artifacts/arunoday-mondal-review/liquid/source/booking768.jpg) · [booking1440](../artifacts/arunoday-mondal-review/liquid/source/booking1440.jpg) · [bn375](../artifacts/arunoday-mondal-review/liquid/source/bn375.jpg) · [bn768](../artifacts/arunoday-mondal-review/liquid/source/bn768.jpg) · [bn1440](../artifacts/arunoday-mondal-review/liquid/source/bn1440.jpg) · [calendar-offline](../artifacts/arunoday-mondal-review/liquid/source/calendar-offline.jpg) · [success-offline](../artifacts/arunoday-mondal-review/liquid/source/success-offline.jpg) · [success-online](../artifacts/arunoday-mondal-review/liquid/source/success-online.jpg)

**Template states**

[award375](../artifacts/arunoday-mondal-review/liquid/param/award375.jpg) · [award1440](../artifacts/arunoday-mondal-review/liquid/param/award1440.jpg) · [menu375](../artifacts/arunoday-mondal-review/liquid/param/menu375.jpg) · [landscape](../artifacts/arunoday-mondal-review/liquid/param/landscape.jpg) · [chat375](../artifacts/arunoday-mondal-review/liquid/param/chat375.jpg) · [chat768](../artifacts/arunoday-mondal-review/liquid/param/chat768.jpg) · [chat1440](../artifacts/arunoday-mondal-review/liquid/param/chat1440.jpg) · [booking375](../artifacts/arunoday-mondal-review/liquid/param/booking375.jpg) · [booking768](../artifacts/arunoday-mondal-review/liquid/param/booking768.jpg) · [booking1440](../artifacts/arunoday-mondal-review/liquid/param/booking1440.jpg) · [bn375](../artifacts/arunoday-mondal-review/liquid/param/bn375.jpg) · [bn768](../artifacts/arunoday-mondal-review/liquid/param/bn768.jpg) · [bn1440](../artifacts/arunoday-mondal-review/liquid/param/bn1440.jpg) · [calendar-offline](../artifacts/arunoday-mondal-review/liquid/param/calendar-offline.jpg) · [success-offline](../artifacts/arunoday-mondal-review/liquid/param/success-offline.jpg) · [success-online](../artifacts/arunoday-mondal-review/liquid/param/success-online.jpg) · [consent375](../artifacts/arunoday-mondal-review/liquid/param/consent375.jpg) · [consent768](../artifacts/arunoday-mondal-review/liquid/param/consent768.jpg) · [consent1440](../artifacts/arunoday-mondal-review/liquid/param/consent1440.jpg) · [bio-collapsed375](../artifacts/arunoday-mondal-review/liquid/param/bio-collapsed375.jpg) · [bio-expanded375](../artifacts/arunoday-mondal-review/liquid/param/bio-expanded375.jpg) · [bio-collapsed768](../artifacts/arunoday-mondal-review/liquid/param/bio-collapsed768.jpg) · [bio-expanded768](../artifacts/arunoday-mondal-review/liquid/param/bio-expanded768.jpg) · [bio-collapsed1440](../artifacts/arunoday-mondal-review/liquid/param/bio-collapsed1440.jpg) · [bio-expanded1440](../artifacts/arunoday-mondal-review/liquid/param/bio-expanded1440.jpg)

## Remaining verification and publishing decisions

- **UNVERIFIED on the deployed origin.** No production URL or doctor account was supplied. Verify the storage objects, Google Fonts, Font Awesome binaries, phone utilities, actual social preview, live chat and Facebook feed, video playback, visitor count and GA4 and Clarity delivery. Local review used fallback faces and icons. Supply the real user ID, analytics ID, microsite ID, public slug, profile and preview URLs. The JSON example is a local fixture.
- **UNVERIFIED with a real appointment.** Both builds use the standard Book Appointment button. For the booking test only, the local renderer provided a test ID. The tests used intercepted requests and a local HTTP server. No live appointment, email or notification was sent. Confirm a staging booking and email before release.
- **UNVERIFIED on physical devices.** Screenshots and measurements cover the listed emulated views. Overview review and detailed spot checks do not establish exhaustive visual inspection of every paragraph or overlay at every width. Real keyboards, assistive technology, all focus paths, all icon states, third-party handoffs, Lighthouse, complete analytics event traffic, legal text equivalence and a full Myth Busters interaction audit remain unverified.
- **Owner review.** The supplied public spelling is Arunoday Mondal. The council screenshot reads Arunaday Mandal. The registration symbol reflects the supplied confirmation and 41002, without an independent council lookup. Confirm spelling, the inferred 1982 practice start, the AI-adapted portrait, the Bengali translation and the Bangur clinic schedule. Shared legal, booking, chat and Myth Busters content is in English. The schedule and special honours are specific to this named profile. The gallery stays empty until the doctor record receives pictures.
- [Government of India award list](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1600572&reg=48&lang=2), [Sujan](https://sujan-sundarban.org/) and [community profile](https://thebetterindia.com/336663/padma-shri-doctor-arunoday-mondal-sujan-free-medical-centre-sundarbans-west-bengal/) informed the existing biography and citation.
