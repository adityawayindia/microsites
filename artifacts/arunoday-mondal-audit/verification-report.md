# Dr. Arunoday Mondal · Verification report
22 December 2026 · Codex · Chrome 159.0.8154.113 · Local review of the standalone site and the rendered Mustache template
**Release decision — pending.** Neither site passes every verification requirement. The template passes the tested field and booking contracts locally. Section 4c still requires an agreed staging or live appointment, a matching backend entry and confirmation email. No patient data was sent and no real appointment was requested.
The standalone folder is microsite-arunoday-mondal and the template is microsite-arunoday-mondal-param. [Verification checklist](../../verification.md) · [Parameterization playbook](../../parameterization.md) · [Build rules](../../AGENTS.md). File and line pairs below give the standalone reference first and the template second.
**No design or implementation changes.** SHA-256 manifests for all 72 files match [before](before.csv) and [after](after.csv). The audit evidence lives outside the two sites. No files were published, committed or pushed. Findings are recorded for review. No fixes were applied or retested as changes.

## Findings affecting sign-off

| Scope | Status | Evidence and impact | Fix applied |
|---|---|---|---|
| Both · accessibility | FAIL | axe-core 4.14.1 found label-content-name-mismatch at all three widths. The Bengali control reads বাংলা but announces Read profile in Bengali. The chat button reads Ask Doctor but announces Open Assistant. See index.html:183 / index.html:191 and script/chatbot.js:86 / script/chatbot.js:86. X and LinkedIn fallback glyphs and deck controls also need review. | None |
| Both · social feed E2 | FAIL on mixed feed | Post 0 had no #DigiDr in either text or message. Both clients displayed it. Video 1 and old post 2 were correctly excluded. Five fallback links worked. script/index.js:1544 / script/index.js:1541. Server-side filtering is unverified. | None |
| Both · analytics S2–S4 | FAIL | The ceremony, official award, Sujan, story and directions links lack data-ga-event. See index.html:252 / index.html:267 and index.html:409 / index.html:409. Report uploads include the file type, which §4c permits. The clinic success event uses offline per §4c while S3 says clinic. Confirm the reporting contract. | None |
| Standalone · analytics S1 | FAIL | The four pages define the gtag queue but load zero GA4 measurement scripts. See index.html:20. The rendered template uses the test measurement ID once on each page. | None |
| Both · external link policy 57 | FAIL | Dr Login opens in the same tab without the requested new-tab attributes. index.html:104 / index.html:111. | None |
| Both · naming 58 | Exception | The requested named root folders lack the standard gender suffix and specialty directory. The -param suffix is present. Existing names were preserved. | None |
| Template · delivery | UNVERIFIED | Real profile, public slug, storage objects, actual analytics and visitor IDs, production chat and email delivery need the deployment environment. The example profile is test data. | None |

## Parameterization checklist
The playbook’s local checks and release checks are separate. A successful mock submission cannot establish delivery.

| Section | Result | Evidence |
|---|---|---|
| 0 and 1 · names and structure | PASS locally with naming exception | All 163 distinct template names are recognized. No stray tokens, missing visible anchors or horizontal overflow in the six-width matrix. [playbook-static](param/playbook-static.json) · [review](param/review.json) |
| 2 and 6 · fields and decisions | PASS in fixtures | Profile, qualifications, institution, registration fallback, long names, omissions, independent contact values, all 18 philosophy and process substitutions, and lists with four to seven items. Service entries use the fixed stethoscope icon. [fields-settled](param/fields-settled.json) · index.html:312 |
| 3 · metadata and discoverability | PASS locally | Distinct OG and profile URLs, canonical URLs, slug routes, GA loader/config and social flags checked. Robots and llms use domain merge instructions. Home repeats General Physician in the title, an editorial issue. [playbook-browser](param/playbook-browser.json) |
| 3 · storage | UNVERIFIED remotely | Static images use the slug bucket path. Browser routes served the corresponding local files. Only the deployment can verify the actual objects. |
| 4 and 4a · counters and assistant | PASS locally | Shared counter, hero initializer and chatbot match the reference. Tested missing, zero and invalid values and mocked replies. [features](param/features.json) · [reference comparisons](fixes.json) |
| 4b and 4c · appointments | PASS locally | Four prescribed blocks match once each and the consent guard is present. Full calendar and modal wrappers differ from the reference. Checked named controls, slot ordering, upload rejection, no consent, one clinic, both booking modes and responses. [booking-edges](param/booking-edges.json) · [booking-http](param/booking-http.json) |
| 4c · pre-release booking | REQUIRED | A staging or agreed live account is needed to verify one booking in the backend and receipt of email. The standalone form has no live account. For positive tests only, a local copy received a synthetic ID. |
| 5 through 5c · campaigns, visits and contacts | PASS in fixtures | Expired, active and absent banners, one visit per configured page, independent Call and WhatsApp flags, share URLs and the hashed rail script. [playbook-rail](param/playbook-rail.json) |
| 5d–5h · optional content | PASS in fixtures | Research, FAQ and gallery absence, complete and mixed rows, preview and lightbox, video lists of 0, 1, 3, 4 and 6, and optional consultation modes. One FAQ loop and one gallery loop. Direct ceremony link opens YouTube. [motion](param/motion.json) |
| 6 · doctor-specific elements | PASS in sample records | The name test scopes honours and Bengali content. The badge also requires 41002. The timetable checks Bangur. A substituted doctor did not inherit these elements. script/practice.js:5. Alternate spellings can suppress the special content. |
| Final step | PASS | Neither site contains a verification directory. The evidence folder is separate. |

## Verification by item
PASS refers to the local scope stated in each row. Partial means additional scenarios remain unverified. Detailed assertion logs follow.

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| 1–2 · header and navigation | PASS sampled | Keyboard menu, Services anchor clearance, long brand and login weight 800. index.html:98 / index.html:105 | None |
| 3–6b · hero and quick actions | PASS sampled | Portrait, hero details, responsive statistics, paired social controls, mobile actions and contact combinations. index.html:185 / index.html:193 | None |
| 7–9 · biography and services | PASS sampled | About expansion and reading colours tested. Service rows wrap at phone widths. index.html:256 / index.html:271 · index.html:284 / index.html:297 | None |
| E1–E4 · posts | FAIL E2, partial E3–E4 | Mixed feed test above. A blocked SDK shows links. Live Facebook embeds, drag and touch remain unverified. | None |
| 10–11 · specialty sections | PASS sampled | Three philosophy pillars, illustrated visit steps and scoped community story. index.html:350 / index.html:350 · index.html:377 / index.html:377 | None |
| 12 · contact, research and video | PASS sampled | One Bangur appointment location, optional research and direct ceremony link. index.html:393 / index.html:393 · index.html:252 / index.html:267 | None |
| 13–14 · gallery and FAQ | PASS sampled | The current gallery is empty. Mock images opened in the lightbox and FAQ expansion worked. index.html:514 · index.html:545 | None |
| 15–16 · online info | Partial | Icon, text and handlers present at index.html:597 / index.html:571 and script/index.js:872 / script/index.js:874. Full hover, keyboard and tap matrix unverified. | None |
| 17–25 · booking | PASS flow, partial widget checks | Home and Myth Busters use the standard appointment dialog. No call-only button or phone notice. Preferred date, slot, consent and synthetic PDF were checked. index.html:600 / index.html:574 | None |
| 26–29a · footer | PASS locally | Shared footer and visitor integration. Live totals unverified. index.html:799 / index.html:780 | None |
| 30–33 · chatbot | Partial | Opened at three widths. Simulated replies in the template. Accessible name mismatch and live service remain open. script/chatbot.js:86 / script/chatbot.js:86 | None |
| 34–35 · legal | PASS text | Normalized paragraph text matched both appendices after substitution, including the privacy grievance text. Fourteen and twelve section headings. Both contact cards use Bangur Health Clinic. privacy-policy.html:188 / privacy-policy.html:195 · terms-of-service.html:142 / terms-of-service.html:149 | None |
| 36–39 · project pages | PASS locally | Four pages, distinct metadata, discovery drafts, internal routes and commented Blog link. index.html:103 / index.html:110 · sitemap.xml, robots.txt and llms.txt. | None |
| 40–42b · accuracy | Owner review | The prior record notes Arunaday Mandal on the registration image and Arunoday Mondal on the profile. Confirm spelling, 1982 start year, hours, portrait adaptation and Bengali copy before release. The badge uses supplied confirmation. No new council check. | None |
| 43–49 · finish and type | Partial | Design and type tables below. Actual CDN fonts and complete colour contrast remain unverified. styles/type-scale.css:20 / styles/type-scale.css:20 | None |
| 50–53a · responsive behaviour | PASS sampled | Six widths, intermediate navigation transitions, long fields and landscape. script/header-fit.js:19 / script/header-fit.js:19 | None |
| S1–S5 · measurement | FAIL | See event inventory and missing labels above. script/analytics.js:11 / script/analytics.js:11 | None |
| 54–55 · global CSS and metadata | Partial | No horizontal overflow, one h1 per page, four distinct descriptions. Full AA contrast and every heading transition remain unverified. index.html:54 / index.html:61 | None |
| 56 · accessibility | FAIL | See axe results below. No Lighthouse score was obtained. | None |
| 57–57a · resources and icons | FAIL and partial | Dr Login link policy exception. Fallback fonts and icons were inspected. Live asset availability remains unverified. | None |
| 58–59 · workspace | Exception on 58, PASS 59 | No folder renames or edits to either site. Before and after hashes match. | None |

## Design brief and references
The earlier project review recorded these references on 22 December 2026. This maintenance pass inspected the current screens without repeating the external design research. The site serves Kolkata and Sundarbans patients. Cream, river green and a warm red booking action keep clinical information legible. The name leads the mobile layout, followed by the portrait and credentials. The supplied portrait was adapted in the existing design.
- [Aman](https://www.aman.com/) keeps Reserve available beside the menu. Keep appointment access independent of menu state.
- [Stripe Press](https://stripe.press/) gives the title and supporting information different rhythms. Use a restrained serif name and compact metadata, with a numbered service index that reflows for phones.
- [Dribbble physician profile](https://dribbble.com/shots/27971184-Doctor-Website-Design-for-a-Gastroenterologist) gives the portrait prominence. Use a distinctive silhouette and let the supporting identity line carry the award.
- [Awwwards health collection](https://www.awwwards.com/websites/health-fitness/) and [mobile guidance](https://www.awwwards.com/mobile-excellence-guidelines.pdf) informed the mobile reading sequence and minimum action sizes.
- [Apple](https://www.apple.com/os/) informed the use of translucent controls with highlights and a simpler backing for reading text.
- [Awwwards animation collection](https://www.awwwards.com/websites/animation/) informed the restrained depth on hover and short, staggered arrivals.

| Check | Result | Observation |
|---|---|---|
| D1 · direction | PASS recorded | Patient identity, credentials and booking take priority. The existing design references are listed above. |
| D2 · composition | PASS sampled | The three comparisons below show structural differences from General Physician 23. |
| D3 · finish | Partial | The river and portrait blend across the opening. The narrow screen preserves space for actions. Motion and reduced-motion tests passed. Final webfont and icon rendering remain open. |
| D4 · distinctive decisions | PASS sampled | The landscape connects the portrait to the Sundarbans. A small gold lotus introduces the award without displacing the booking controls. |
| D5 · reflow | PASS sampled | At 375 the name precedes the portrait. At 1440 both sit alongside each other. The three statistics remain together. |
| D6 · identity | PASS locally | Page heights matched for all 24 source/template pairs. Shared legal and deck shells retain the practice colours. The largest measured pixel difference was 0.27% using an RGB channel difference sum above 85. [Details](comparison.json) |

| Section | GP23 at 375 and 1440 | Dr. Mondal at 375 and 1440 | Structural difference |
|---|---|---|---|
| hero | [375](gp/hero375.jpg) · [1440](gp/hero1440.jpg) | [375](param/hero375.jpg) · [1440](param/hero1440.jpg) | A continuous river scene carries the portrait, with the three facts spanning its base. GP23 splits portrait and identity into separate panels. |
| services | [375](gp/services375.jpg) · [1440](gp/services1440.jpg) | [375](param/services375.jpg) · [1440](param/services1440.jpg) | A single list pairs each service name with its explanation. GP23 uses individual cards in rows. |
| contact-us | [375](gp/contact-us375.jpg) · [1440](gp/contact-us1440.jpg) | [375](param/contact-us375.jpg) · [1440](param/contact-us1440.jpg) | Hours, location and directions share a panel, followed by contact links. GP23 separates the address and contact columns over photography. |

GP23 served as a visual reference only. Its two automated checks flagged disabled social elements against Dr. Mondal’s local selectors. Those results are excluded from both site totals.

## Item 47 · Computed font sizes
Values are CSS pixels at 375 / 768 / 1440, in that order. Measurements use 100% browser zoom and a 0.01 px tolerance. Publication data exists only in the optional template fixture. An early 88 ms resize sample read 18.81 at 375. The isolated check and the repeated five-item fixture with 460 ms settling both measured 17.955. [fields](param/fields.json) · [fields-settled](param/fields-settled.json)

| Page and role | Expected | Source | Template | Result |
|---|---|---|---|---|
| Home · name | 37.62 / 47.0592 / 61.56 | 37.62 / 47.0592 / 61.56 | 37.62 / 47.0592 / 61.56 | PASS |
| Home · section heading | 26.505 / 32.49 / 32.49 | 26.505 / 32.49 / 32.49 | 26.505 / 32.49 / 32.49 | PASS |
| Home · body | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | PASS |
| Home · credentials | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | PASS |
| Home · navigation | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | PASS |
| Home · kicker | 12.825 / 13.68 / 13.68 | 12.825 / 13.68 / 13.68 | 12.825 / 13.68 / 13.68 | PASS |
| Home · publication | 17.955 / 18.81 / 18.81 | Absent | 17.955 / 18.81 / 18.81 | PASS |
| Home · video | 18 / 18 / 22 | 18 / 18 / 22 | 18 / 18 / 22 | PASS |
| Home · booking | 13.68 / 13.68 / 13.68 | 13.68 / 13.68 / 13.68 | 13.68 / 13.68 / 13.68 | PASS |
| Home · chat | 13.68 / 13.68 / 13.68 | 13.68 / 13.68 / 13.68 | 13.68 / 13.68 / 13.68 | PASS |
| Privacy · heading | 16.245 / 16.245 / 18.81 | 16.245 / 16.245 / 18.81 | 16.245 / 16.245 / 18.81 | PASS |
| Terms · heading | 16.245 / 16.245 / 18.81 | 16.245 / 16.245 / 18.81 | 16.245 / 16.245 / 18.81 | PASS |
| Home · disclaimer | 11.97 / 11.97 / 11.97 | 11.97 / 11.97 / 11.97 | 11.97 / 11.97 / 11.97 | PASS |

The biography, service, FAQ and legal paragraph selectors computed to weight 500. A separate face-load test timed out. Measurements verify CSS settings with local fallbacks. They cannot confirm the delivered font binaries.

## Accessibility and event evidence
Local axe-core 4.14.1 checks covered WCAG A and AA tags through 2.2. Each count is a node occurrence for that viewport, including repeated site controls. The only violation rule returned was label-content-name-mismatch. Automated review flags and contrast over pictures need manual assessment.

| Build | Page | Violations at 375 / 768 / 1440 | Passed rules at 375 / 768 / 1440 | Evidence |
|---|---|---|---|---|
| source | index | 6 / 6 / 6 | 30 / 30 / 30 | [accessibility](source/accessibility.json) |
| source | myth-busters | 9 / 9 / 9 | 28 / 28 / 28 | [accessibility](source/accessibility.json) |
| source | privacy-policy | 3 / 3 / 3 | 26 / 26 / 26 | [accessibility](source/accessibility.json) |
| source | terms-of-service | 3 / 3 / 3 | 25 / 25 / 25 | [accessibility](source/accessibility.json) |
| param | index | 6 / 6 / 6 | 31 / 30 / 30 | [accessibility](param/accessibility.json) |
| param | myth-busters | 9 / 9 / 9 | 28 / 28 / 28 | [accessibility](param/accessibility.json) |
| param | privacy-policy | 3 / 3 / 3 | 26 / 26 / 26 | [accessibility](param/accessibility.json) |
| param | terms-of-service | 3 / 3 / 3 | 25 / 25 / 25 | [accessibility](param/accessibility.json) |

### S5 · Analytics
The harness recorded local GA and Clarity calls. Delegated link checks dispatched cancelable clicks with navigation suppressed. The appointment and deck flows used browser controls. No external analytics receipt is claimed. The log references point to the first occurrence in the template. The expected S2 and S3 names exist. The observed call for unchecking consent had checked set to false. Consent agreement emits its own event. No typed patient or question details appeared in sampled payloads.

| Event | Trigger | Found in code | Runtime source / template | Notes |
|---|---|---|---|---|
| nav_link_click | Navigation | index.html:106 | Yes / Yes | Local hook |
| book_appointment_click | Book Appointment | index.html:115 | Yes / Yes | Local hook |
| hero_social_link_click | Hero social | index.html:216 | Yes / Yes | Local hook |
| read_more_click | Read More | index.html:288 | Yes / Yes | Local hook |
| phone_number_click | Contact and rail | index.html:134 | Yes / Yes | Local hook |
| profile_share_click | Share | index.html:124 | Yes / Yes | Local hook |
| whatsapp_contact_click | WhatsApp | index.html:135 | Yes / Yes | Local hook |
| myth_busters_card_click | Invitation | index.html:818 | Yes / Yes | Local hook |
| myth_busters_source_click | Evidence link | script/myths-events.js:31 | Yes / Yes | Local deck |
| email_click | Email | index.html:416 | Yes / Yes | Local hook |
| clinic_visit_tab_click | Clinic tab | index.html:568 | Yes / Yes | Local hook |
| online_consult_tab_click | Online tab | index.html:569 | Yes / Yes | Local hook |
| upload_report_click | Upload button | index.html:640 | Yes / Yes | Local hook |
| footer_nav_link_click | Footer navigation | index.html:758 | Yes / Yes | Local hook |
| footer_social_link_click | Footer social | index.html:721 | Yes / Yes | Local hook |
| consent_checkbox_click | Uncheck consent | script/index.js:541 | Yes / Yes | Test record |
| consent_modal_open | Open notice | script/index.js:739 | Yes / Yes | Test record |
| consent_scrolled_to_bottom | Reach the bottom | script/index.js:710 | Yes / Yes | Test record |
| consent_agreed | Agree | script/index.js:749 | Yes / Yes | Test record |
| consent_dismissed | Dismiss by Escape | script/index.js:749 | Yes / Yes | Test record |
| report_uploaded | Attach PDF | script/index.js:1002 | Yes / Yes | Test record |
| booking_submitted | Confirmed fixture | script/index.js:1395 | Yes / Yes | Test record |
| myth_busters_navigate | Next myth | script/myths-events.js:12 | Yes / Yes | Local deck |
| myth_busters_reveal | Reveal answer | script/myths-events.js:15 | Yes / Yes | Local deck |
| myth_busters_vote | Vote and remove | script/myths-events.js:18 | Yes / Yes | Local deck |
| myth_busters_submission | Save valid question | script/myths-events.js:21 | Yes / Yes | Local deck |
| research_publication_click | Publication link | index.html:450 | Unverified / Unverified | Additional event |
| youtube_channel_click | Channel link | index.html:466 | Unverified / Unverified | Additional event |
| youtube_video_click | Video poster | index.html:481 | Yes / Yes | Additional event |
| faq_open | Expand FAQ | script/index.js:1995 | Unverified / Unverified | Additional event |
| faq_close | Collapse FAQ | script/index.js:1995 | Unverified / Unverified | Additional event |

## Myth Busters
SHA-256 comparisons confirmed identical invitation logic, deck bundle, event adapter and Myth Busters stylesheet in the two builds. The source completed the additional invitation geometry run. The template produced phone screenshots before an automatic approval review blocked further execution over possible Visual Studio telemetry. That transmission was unnecessary. The incomplete extended run is excluded from the template totals. The template’s separate feature, appointment and deck runs completed.

| Item | Result | Evidence |
|---|---|---|
| MB1–2 | PASS in local markup | Navigation, active link, rendered path and profile-specific storage key. myth-busters.html:137 / myth-busters.html:144 |
| MB3–5 | PASS source, partial template | The source passed geometry, focus, hover, Enter, pointer and dismissal checks at six widths and short landscape. Template visibility tested at the three standard widths. [invitation](source/invitation.json) · [features](param/features.json) |
| MB6 | Partial | Source checked separately against chat, appointment and consent overlays. Full gallery, confirmation, navigation and real-device coverage remains open. |
| MB7 | Partial | Practitioner colours and deck layout sampled. Exact reference alignment and every contrast state unverified. |
| MB8 | Partial | Next, reveal, evidence, upvote, removal, invalid and valid local question checked. Full catalogue, swipe, two-key isolation and reload persistence unverified. |
| MB9 | PASS locally | One heading, shared shell, booking and assistant present. External APIs and JavaScript-disabled rendering unverified. |
| MB10 | Partial | The sampled deck events used myth IDs, vote state and delivery mode. Mask attribute present. No private question in the recorded events. Live analytics delivery unverified. |

## Test logs
The standalone suites passed 341 of 341 assertions. The template suites passed 573 of 573. Counts refer to assertions in each completed run. Some repeat a flow with different data. The separate accessibility, social-feed and static findings above determine the overall result.

| Build | Run | Passed / checked | Browser errors |
|---|---|---|---|
| source | [review](source/review.json) | 63 / 63 | 0 exceptions |
| source | [clinic-checks](source/clinic-checks.json) | 102 / 102 | 0 exceptions |
| source | [booking-checks](source/booking-checks.json) | 21 / 21 | 0 exceptions |
| source | [booking-edges](source/booking-edges.json) | 12 / 12 | 0 exceptions |
| source | [motion](source/motion.json) | 25 / 25 | 0 exceptions |
| source | [deep](source/deep.json) | 25 / 25 | 0 exceptions |
| source | [invitation](source/invitation.json) | 72 / 72 | 0 exceptions |
| source | [events](source/events.json) | 21 / 21 | 0 exceptions |
| param | [review](param/review.json) | 66 / 66 | 0 exceptions |
| param | [clinic-checks](param/clinic-checks.json) | 108 / 108 | 0 exceptions |
| param | [booking-checks](param/booking-checks.json) | 21 / 21 | 0 exceptions |
| param | [booking-edges](param/booking-edges.json) | 12 / 12 | 0 exceptions |
| param | [motion](param/motion.json) | 25 / 25 | 0 exceptions |
| param | [deep](param/deep.json) | 28 / 28 | 0 exceptions |
| param | invitation | Unverified | Incomplete run |
| param | [events](param/events.json) | 21 / 21 | 0 exceptions |
| param | [fields-settled](param/fields-settled.json) | 83 / 83 | 0 exceptions |
| param | [features](param/features.json) | 48 / 48 | 0 exceptions |
| param | [playbook-browser](param/playbook-browser.json) | 118 / 118 | 0 exceptions |
| param | [playbook-rail](param/playbook-rail.json) | 22 / 22 | 0 exceptions |
| param | [booking-http](param/booking-http.json) | 21 / 21 | 0 exceptions |

The 22 site scripts passed node --check. The chatbot, banner, analytics and sharing scripts also matched across builds. [Clinic form comparison](booking-views.json) found no pixels above the comparison threshold in the central form area at three widths. [modal-parity](param/modal-parity.json) compares the templates against GP23 and Ruia. With no weekdays configured, Dr. Mondal and Ruia permit dates subject to returned slots. GP23 disables all dates. With no user ID the template hides booking like GP23. The standalone build keeps the dialog visible without real slots.

## Screenshot evidence
The local routes are /index.html, /myth-busters.html, /privacy-policy.html and /terms-of-service.html. The template used profile-example.json with synthetic IDs, audit slug and distinct portrait and preview URLs. The images document browser emulation with device scale 0.75 for the page matrix. Automated checks covered the matrix. Visual inspection used overviews and selected details.

| Page | Build | 320 | 375 | 768 | 1024 | 1440 | 1900 | Overview |
|---|---|---|---|---|---|---|---|---|
| index | source | [320](source/index320.jpg) | [375](source/index375.jpg) | [768](source/index768.jpg) | [1024](source/index1024.jpg) | [1440](source/index1440.jpg) | [1900](source/index1900.jpg) | [All widths](source/views-index.jpg) |
| myth-busters | source | [320](source/myth-busters320.jpg) | [375](source/myth-busters375.jpg) | [768](source/myth-busters768.jpg) | [1024](source/myth-busters1024.jpg) | [1440](source/myth-busters1440.jpg) | [1900](source/myth-busters1900.jpg) | [All widths](source/views-myth-busters.jpg) |
| privacy-policy | source | [320](source/privacy-policy320.jpg) | [375](source/privacy-policy375.jpg) | [768](source/privacy-policy768.jpg) | [1024](source/privacy-policy1024.jpg) | [1440](source/privacy-policy1440.jpg) | [1900](source/privacy-policy1900.jpg) | [All widths](source/views-privacy-policy.jpg) |
| terms-of-service | source | [320](source/terms-of-service320.jpg) | [375](source/terms-of-service375.jpg) | [768](source/terms-of-service768.jpg) | [1024](source/terms-of-service1024.jpg) | [1440](source/terms-of-service1440.jpg) | [1900](source/terms-of-service1900.jpg) | [All widths](source/views-terms-of-service.jpg) |
| index | param | [320](param/index320.jpg) | [375](param/index375.jpg) | [768](param/index768.jpg) | [1024](param/index1024.jpg) | [1440](param/index1440.jpg) | [1900](param/index1900.jpg) | [All widths](param/views-index.jpg) |
| myth-busters | param | [320](param/myth-busters320.jpg) | [375](param/myth-busters375.jpg) | [768](param/myth-busters768.jpg) | [1024](param/myth-busters1024.jpg) | [1440](param/myth-busters1440.jpg) | [1900](param/myth-busters1900.jpg) | [All widths](param/views-myth-busters.jpg) |
| privacy-policy | param | [320](param/privacy-policy320.jpg) | [375](param/privacy-policy375.jpg) | [768](param/privacy-policy768.jpg) | [1024](param/privacy-policy1024.jpg) | [1440](param/privacy-policy1440.jpg) | [1900](param/privacy-policy1900.jpg) | [All widths](param/views-privacy-policy.jpg) |
| terms-of-service | param | [320](param/terms-of-service320.jpg) | [375](param/terms-of-service375.jpg) | [768](param/terms-of-service768.jpg) | [1024](param/terms-of-service1024.jpg) | [1440](param/terms-of-service1440.jpg) | [1900](param/terms-of-service1900.jpg) | [All widths](param/views-terms-of-service.jpg) |

| Interaction or section | Standalone | Template |
|---|---|---|
| hero | [375](source/hero375.jpg) · [768](source/hero768.jpg) · [1440](source/hero1440.jpg) | [375](param/hero375.jpg) · [768](param/hero768.jpg) · [1440](param/hero1440.jpg) |
| award | [375](source/award375.jpg) · [1440](source/award1440.jpg) | [375](param/award375.jpg) · [1440](param/award1440.jpg) |
| about | [375](source/about375.jpg) · [1440](source/about1440.jpg) | [375](param/about375.jpg) · [1440](param/about1440.jpg) |
| services | [375](source/services375.jpg) · [1440](source/services1440.jpg) | [375](param/services375.jpg) · [1440](param/services1440.jpg) |
| philosophy | [375](source/philosophy375.jpg) · [1440](source/philosophy1440.jpg) | [375](param/philosophy375.jpg) · [1440](param/philosophy1440.jpg) |
| sujan | [375](source/sujan375.jpg) · [1440](source/sujan1440.jpg) | [375](param/sujan375.jpg) · [1440](param/sujan1440.jpg) |
| process | [375](source/process375.jpg) · [1440](source/process1440.jpg) | [375](param/process375.jpg) · [1440](param/process1440.jpg) |
| contact-us | [375](source/contact-us375.jpg) · [1440](source/contact-us1440.jpg) | [375](param/contact-us375.jpg) · [1440](param/contact-us1440.jpg) |
| faq | [375](source/faq375.jpg) · [1440](source/faq1440.jpg) | [375](param/faq375.jpg) · [1440](param/faq1440.jpg) |
| menu | [375](source/menu375.jpg) · [768](source/menu768.jpg) | [375](param/menu375.jpg) · [768](param/menu768.jpg) |
| bn | [375](source/bn375.jpg) · [768](source/bn768.jpg) · [1440](source/bn1440.jpg) | [375](param/bn375.jpg) · [768](param/bn768.jpg) · [1440](param/bn1440.jpg) |
| booking | [375](source/booking375.jpg) · [768](source/booking768.jpg) · [1440](source/booking1440.jpg) | [375](param/booking375.jpg) · [768](param/booking768.jpg) · [1440](param/booking1440.jpg) |
| consent | No capture | [375](param/consent375.jpg) · [768](param/consent768.jpg) · [1440](param/consent1440.jpg) |
| chat | [375](source/chat375.jpg) · [768](source/chat768.jpg) · [1440](source/chat1440.jpg) | [375](param/chat375.jpg) · [768](param/chat768.jpg) · [1440](param/chat1440.jpg) |
| invite-rest | [375](source/invite-rest375.jpg) · [768](source/invite-rest768.jpg) · [812](source/invite-rest812.jpg) · [1440](source/invite-rest1440.jpg) | [375](param/invite-rest375.jpg) |
| invite-focus | [375](source/invite-focus375.jpg) · [768](source/invite-focus768.jpg) · [812](source/invite-focus812.jpg) · [1440](source/invite-focus1440.jpg) | [375](param/invite-focus375.jpg) |
| invite-hover | [375](source/invite-hover375.jpg) · [768](source/invite-hover768.jpg) · [812](source/invite-hover812.jpg) · [1440](source/invite-hover1440.jpg) | [375](param/invite-hover375.jpg) |
| invite-overlay | [375](source/invite-overlay375.jpg) · [768](source/invite-overlay768.jpg) · [1440](source/invite-overlay1440.jpg) | [375](param/invite-overlay375.jpg) |
| bio-collapsed | No capture | [375](param/bio-collapsed375.jpg) · [768](param/bio-collapsed768.jpg) · [1440](param/bio-collapsed1440.jpg) |
| bio-expanded | No capture | [375](param/bio-expanded375.jpg) · [768](param/bio-expanded768.jpg) · [1440](param/bio-expanded1440.jpg) |
| publication | No capture | [375](param/publication375.jpg) · [768](param/publication768.jpg) · [1440](param/publication1440.jpg) |

**source** · [controls](source/controls.jpg) · [landscape](source/landscape.jpg) · [reveal](source/reveal.jpg) · [calendar-offline](source/calendar-offline.jpg) · [calendar-online](source/calendar-online.jpg) · [success-offline](source/success-offline.jpg) · [success-online](source/success-online.jpg) · [both-modes-320](source/both-modes-320.jpg) · [both-modes-768](source/both-modes-768.jpg) · [both-modes-1440](source/both-modes-1440.jpg)

**param** · [controls](param/controls.jpg) · [landscape](param/landscape.jpg) · [reveal](param/reveal.jpg) · [calendar-offline](param/calendar-offline.jpg) · [calendar-online](param/calendar-online.jpg) · [success-offline](param/success-offline.jpg) · [success-online](param/success-online.jpg) · [both-modes-320](param/both-modes-320.jpg) · [both-modes-768](param/both-modes-768.jpg) · [both-modes-1440](param/both-modes-1440.jpg)

## Remaining evidence
No deployed credentials, agreed test account, or staging inbox were used. Storage objects, live SDKs, phone utilities, video streaming, analytics dashboards, browser-native sharing, actual social embeds and email receipt remain unverified. The external stylesheet test timed out. Axe used fallback fonts. Real devices, all keyboard paths, tooltip tap behaviour, full overlay contrast and every individual icon state remain unverified. No new design direction, stock asset research, publishing or medical credential lookup was part of this check.
