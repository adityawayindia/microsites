# Dr. Arunoday Mondal · Verification and parameterization
23 December 2026 · Local audit by Codex · Chromium 151.0.7922.34

**Both builds fail the full checklist. The parameterized build is not release-verified.** The work was limited to verification. The two site directories are unchanged. Evidence is stored beside this report. Earlier reports describe earlier builds.

## Findings to resolve

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| HQR1, QR1–QR8, §5c | FAIL both | Home rails at index.html 116 / 123 and Myth Busters rails at myth-busters.html 118 / 125 expose only Share, Call and WhatsApp. Neither folder includes profile-qr.css or profile-qr.js. Supplying a query-bearing PNG URL as qrcode to the template produced no binding or card. The source has no demo QR. See [template observations](param/extra.json). | None. Add both QR modules, bind the hosted field and test exports and scans separately. |
| E2 · Facebook eligibility | FAIL both | script/index.js 1553–1556 checks video and age but omits the whole-hashtag check. The mocked untagged post /posts/0 occupied one of five slots. [Source](source/accessibility.json) · [Template](param/accessibility.json) | None. Check message before sorting and limiting. |
| 8–9 · §2 decision 11, §3.4, §6 | FAIL template | index.html 324 has the correct fixed fa-stethoscope. script/practice.js 298–303 replaces it after rendering. Four rows yielded zero fixed icons. The titles and descriptions are still dynamic. | None. Restoring the fixed icon would change the current artwork. |
| 15–25 · §4c exact code | FAIL template | [Comparison](param/playbook-static.json) matches all four §4b operations, helpers and the consent guard. The larger date and modal blocks have additional non-analytics differences, including phone UI settings at script/index.js 324, cancellation at 369 and 1090, date-window logic at 429–431 and optional chaining at 531. §4c lines 2814–2819 only allow analytics differences after normalization. | None. Review the differences against the approved reference before replacing working safeguards. |
| 26–29, 50, 56 · Hit areas | FAIL both | At 375px the Home footer About and FAQ links measured 43×44 and 29×44 CSS px. The brand was 36px high and the skip link 41px high. See index.html 820/824 and 768/772 and the targets arrays below. The project minimum is 44×44. | None. Increase interactive area while retaining the typography. |
| 30, 56 · Accessible names | FAIL both | index.html 183 / 191 displays বাংলা with a different accessible name. script/chatbot.js 86–88 displays Ask Doctor with the accessible name Open Assistant. Axe also flagged Myth Busters and fallback social glyphs. Recheck the latter with the actual CDN faces. | None. Match the visible labels in both languages. |
| 42a · Copy | FAIL both | script/specialty-myths.js 237 renders “Trusted sources.” The site-wide trust wording rule covers this text. | None. Align with the shared deck owner. |
| 29a, S1 · Registration and tracking | FAIL standalone | Empty data-micrositeid at Home 82, Myth Busters 84 and both legal pages 58. The standalone GA stub at index.html 19–20 has no measurement loader or configuration. The appointment preview has no userid (index.html 643). Template values are bound and passed fixture checks. | None. Production IDs must come from the registered practice. |
| 34 · Effective date | UNVERIFIED standalone | privacy-policy.html 74 and terms-of-service.html 73 use 22 December 2026. Approval for replacing the appendix placeholder was not established. The template uses date at lines 81 and 80. | None. Confirm date authority before release. |
| 55 · Page title | FAIL both | Home index.html 23 / 30 repeats General Physician in the rendered title instead of providing the short description in §3.1. | None. |
| 13, D3 · Gallery thumbnail | FAIL template for tested portrait | The tall portrait fixture loses the top of the head in the centre-cropped thumbnail. Compare [source](source/index1440.jpg) with [template](param/index1440.jpg). The lightbox advances correctly. | None. Check focal position for portrait-oriented uploads. |

## Verification ledger

File references list standalone first, then template. A single line applies to both when shared. PASS is limited to the local checks named. UNVERIFIED means a required part is still open. See also the findings above.

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| 1–2, HQR2–6 · Header and actions | PASS locally except QR and target sizes | index.html 116 / 123. Keyboard menu, sticky anchor clearance, long brand and share simulations passed. Native success, cancellation, duplicate click, failed sharing, copy and manual fallback used test doubles. [Source](source/share.json) · [Template](param/share.json) | None |
| 3–6b · Profile | PASS locally | index.html 179 / 187. Single large portrait, qualification, verified registration for the owner, language and modes. Invalid and missing values, secondary identity, counters and social flags exercised. [Fields](param/fields-settled.json) · [Rail](param/playbook-rail.json) | None |
| 7, 44a · About | PASS for field tests | index.html 260 / 275. Long introduction, nested styles and both Read More states at three widths in the rendered template. [Expanded](param/settled-bio-expanded375.jpg) | None |
| 8–9 · Service content | PASS locally for data | index.html 288 / 301. Four standalone services. Lists of 4, 5, 6 and 7 with extended descriptions passed layout tests. Fixed icon issue above. | None |
| E1–E4 · Feed | FAIL | index.html 333. Section hidden with no feed. Five fallback links appeared with mocked data. Tag exclusion failed. Live SDK and delayed network behaviour unverified. | None |
| 10–11 · Static sections | PASS locally | index.html 360 and 387. Care that fits daily life uses a photo with three principles. Your visit, step by step uses four steps. [Care](param/care768.jpg) · [Home](source/index375.jpg) | None |
| 12 · Contact | PASS locally | index.html 403. Bangur Health Clinic appears once. Partial and missing address cases and independent call/chat flags tested. [Clinic](param/clinic-checks.json) | None |
| Research | PASS locally | index.html 438 / 439. Two attributed press items in source. Template tested filled, mixed, blank, empty, absent and false flags. Header and footer links tested on all pages. The heading cleared the header and the hash was cleared. [Source](source/results.json) · [Template](param/results.json) | None |
| Videos | PASS for local list | index.html 466 / 472. Tested 0, 1, 3, 4 and 6 entries, expansion and collapse. External playback unverified. | None |
| 13–14 · Gallery and FAQ | PASS for visibility and navigation | index.html 545/577 and 510/545. One loop per section. Mixed and empty cases tested separately including links. [Gallery](param/gallery-open375.jpg) · [Empty template](param/empty375.jpg) | None |
| 15–25 · Appointment | PASS for simulated flow, UNVERIFIED live | index.html 643 / 584. Weekday gating, type-specific slots, consent lock, report add/remove, rejection and reset, multipart body and confirmation tested with test data. Standalone backend tests inject a fixture ID. Exact CDN phone utilities and all tooltip states remain unverified. [Source](source/booking-checks.json) · [Template](param/booking-checks.json) · [Attachments](param/validation.json) | None |
| 26–29a · Footer | FAIL | index.html 775 / 716. Target and standalone visitor findings above. Sample ID produced the expected visitor request. | None |
| 30–33 · Chat | FAIL on name, PASS on tested interactions | script/chatbot.js 86–88. Panel and footer shown. Mocked chat reply and slug checked. [Chat](param/chat375.jpg) · [Landscape](source/landscape-chat.jpg) | None |
| 34–35 · Legal | PASS for normalized body text | privacy-policy.html 74 / 81 and terms-of-service.html 73 / 80. Appendix comparison through contact, headings, contact details and grievance links passed. Date caveat above. [Source](source/deep.json) · [Template](param/deep.json) | None |
| 36–39 · Inventory, SEO files, navigation | FAIL for QR | Both contain four HTML pages plus robots.txt, sitemap.xml, llms.txt and the shared booking files. No missing local static template asset identified. Canonical, clean paths and Open Graph checks passed. | None |
| 40–42b · Content | FAIL on trust wording | Specialty is general medicine. Second identity removed Dr. Mondal’s custom recognition and clinic content. Registration icon is specific to the matching record. Independent medical content validation is outside this audit. | None |
| 43–49 · Visual and contrast | UNVERIFIED in full | Item 47 below. No automatic colour-contrast failure detected in tested states. Gradients, embedded content and every interactive state still need manual contrast review. | None |
| 50–53a · Screens and stress | FAIL for targets and portrait crop | 56 full-page combinations at seven viewport sizes. No horizontal document overflow. Additional checks around 355, 425, 740, 768, 880, 1024, 1050, 1230 and 1440. Long name and large lists exercised. | None |
| S1–S3 · Analytics | FAIL source, UNVERIFIED live | Template index.html 26 and equivalent tags on all four pages. GA loader and config each resolved once. Local event hooks checked navigation, booking and myths. No proof of dashboard receipt. [Events](param/events.json) | None |
| 54–57a · SEO, accessibility, links | FAIL | Findings above. All JavaScript files passed node --check. No reported page exceptions in final local runs. External destinations, font files and production icon rendering unverified. | None |
| 58–59 · Workspace | PASS | Existing specialty. File hashes before and after the audit matched. No site edits, commit, push or deployment. | None |

## Parameterization decision

**Incomplete.** The QR binding, fixed service icon, title and strict booking comparison fail. The published checks are outstanding. No patient appointment was sent. The static scan found 163 distinct recognized template names and no unknown ones. All four templates rendered with sample values. A local bucket alias mapped static requests to files in the template folder. Resolving a file locally does not confirm that it exists in Cloud Storage.

| Playbook | Result | Evidence |
|---|---|---|
| §§0–2 · Field ownership and flags | PASS for exercised values | [Substitution and stress](param/fields-settled.json), [page permutations](param/playbook-browser.json), [independent toggles](param/playbook-rail.json). Introductory text, all 18 editorial pairs, credentials, clinic, social flags, dates and alternate doctor. |
| §3 · Metadata and paths | FAIL on duplicate title | [Static inventory](param/playbook-static.json). Distinct profile and social preview images tested. Specialty tag general-medicine. Local static paths match the bucket pattern. |
| §4 and §4a · Counters and chatbot | PASS locally | The counter, statistic initialization and chatbot match their snippets. Tracked chat requests used the supplied slug. [Features](param/features.json) |
| §4b–c · Booking | FAIL exact comparison | All four API operations match. Date and modal blocks differ. Simulated online, clinic-only, neither, invalid and incomplete configurations covered. Real booking acceptance and email unverified. |
| §§5–5b · Scripts, WhatsApp, visitor | PASS for sampled integration | [Browser permutations](param/playbook-browser.json). The caller and WhatsApp numbers were varied independently. Campaign active, expired and absent tested. Live counters unverified. |
| §5c · Sharing and QR | FAIL | Missing QR. Share, calls and messaging exercised independently. [Rail](param/playbook-rail.json) |
| §§5d–5h · Research, FAQ, videos, consultation modes and gallery | PASS for local conditional cases | [Conditional sections](param/results.json), [fallbacks](param/extra.json), [lists](param/fields-settled.json). Failed booking lookup preserved 1 mode for count one and Not Enabled for missing count. No live template assembly or third-party video verification. |
| §6 and Appendix P | INCOMPLETE | Refer to the findings and open evidence below. No verification folder was placed inside either site. |

## Design and Myth Busters

The brief was to help patients in Kolkata and the Sundarbans identify the physician, see registration and reach booking quickly. The local Dr. Ruia reference uses a cardiac illustration. This design pairs a listening instrument with a framed portrait, a deep teal field, gold booking action and pale statistics panel. The earlier design review on 23 December 2026 cited [One Medical](https://www.onemedical.com/) for service discovery. This audit preserved that design.

| Check | Result | Comparison with [General Physician 23](gp/index-overview.jpg) |
|---|---|---|
| D1, D2 · Hero | PASS | GP23 groups the name and metadata in stacked panels. Mondal uses one wide profile with an overlapping statistics strip. |
| D2 · Services | PASS | GP23 has a grid of equal cards. Mondal pairs a single changing photograph with a list, then uses individual mobile thumbnails. |
| D2 · Care philosophy | PASS | GP23 has three horizontal panels. Mondal places a consultation photograph beside three vertically arranged principles. |
| D3 · Finish | FAIL for tall gallery image | The first thumbnail in the portrait fixture crops the face. |
| D4–D5 · Composition | PASS for inspected hero | The instrument overlaps the frame while keeping credentials visible. The portrait moves between the specialty and profile facts on mobile. |
| D6 · Consistency | UNVERIFIED in full | The palette carries into the shared controls and footer. Live type and icon rendering remain open. |

| Myth check | Result | Evidence |
|---|---|---|
| MB1–2 | PASS for local routes | myth-busters.html 118 / 125. Navigation and rendered links checked. |
| MB3–5 | PASS locally | index.html 863 / 811. Hidden on entry, bottom positioning, keyboard activation, dismissal and reload. [Source](source/invitation.json) · [Template](param/invitation.json) |
| MB6 | PASS for overlays | Invitation suppressed for booking, consent and chat. Touch keyboard unverified. |
| MB7–8 | UNVERIFIED in full | Reveal, next, voting, source link, submission and invalid case tested. Every card and every device combination has not been independently verified. |
| MB9 | FAIL | Shared QR card absent. Booking markup and consent controls present. |
| MB10 | UNVERIFIED live | Local event counts in [deep checks](param/deep.json). No production event delivery asserted. |

## Item 47 · Computed font sizes

Home, 100% zoom. Each cell gives expected / standalone / rendered CSS pixels. Tolerance 0.01 px. Computed sizes do not establish CDN delivery. Video heading measurements come from extra.json, other roles from pages.json.



| Role | 375 | 768 | 1440 | Result |
|---|---|---|---|---|
| Name | 37.62 / 37.62 / 37.62 | 47.0592 / 47.0592 / 47.0592 | 61.56 / 61.56 / 61.56 | PASS |
| Section heading | 26.505 / 26.505 / 26.505 | 32.49 / 32.49 / 32.49 | 32.49 / 32.49 / 32.49 | PASS |
| Body | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | PASS |
| Navigation | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | 15.39 / 15.39 / 15.39 | PASS |
| Kicker | 12.825 / 12.825 / 12.825 | 13.68 / 13.68 / 13.68 | 13.68 / 13.68 / 13.68 | PASS |
| Publication | 17.955 / 17.955 / 17.955 | 18.81 / 18.81 / 18.81 | 18.81 / 18.81 / 18.81 | PASS |
| YouTube | 18 / 18 / 18 | 18 / 18 / 18 | 22 / 22 / 22 | PASS |
| Booking input | 13.68 / 13.68 / 13.68 | 13.68 / 13.68 / 13.68 | 13.68 / 13.68 / 13.68 | PASS |
| Chat input | 13.68 / 13.68 / 13.68 | 13.68 / 13.68 / 13.68 | 13.68 / 13.68 / 13.68 | PASS |

## Screenshot index and per-view observations

The source used its own data. The rendered fixture used profile-example.json with one titled article, three gallery images and a supplied test QR URL. Screenshots use fallback fonts and blocked remote media. Full-page overview sheets were inspected alongside selected detail views. The measurements below are automated. Exhaustive readable-scale review of every detail remains UNVERIFIED.

### Standalone

[Home overview](source/index-overview.jpg) · [Secondary pages](source/other-overview.jpg) · [Measurements](source/pages.json) · [Accessibility](source/accessibility.json)

| Page | CSS viewport | Observation |
|---|---|---|
| [index](source/index375.jpg) | 375 × 844 | 0 px overflow, 4 small target candidates, 0 missing local anchors. Compact menu. |
| [index](source/index768.jpg) | 768 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [index](source/index1440.jpg) | 1440 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [index](source/index320.jpg) | 320 × 844 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [index](source/index1024.jpg) | 1024 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [index](source/index1900.jpg) | 1900 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [index](source/index812.jpg) | 812 × 375 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [myth-busters](source/myth-busters375.jpg) | 375 × 844 | 0 px overflow, 4 small target candidates, 0 missing local anchors. Compact menu. |
| [myth-busters](source/myth-busters768.jpg) | 768 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [myth-busters](source/myth-busters1440.jpg) | 1440 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [myth-busters](source/myth-busters320.jpg) | 320 × 844 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [myth-busters](source/myth-busters1024.jpg) | 1024 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [myth-busters](source/myth-busters1900.jpg) | 1900 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [myth-busters](source/myth-busters812.jpg) | 812 × 375 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [privacy-policy](source/privacy-policy375.jpg) | 375 × 844 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](source/privacy-policy768.jpg) | 768 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](source/privacy-policy1440.jpg) | 1440 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](source/privacy-policy320.jpg) | 320 × 844 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](source/privacy-policy1024.jpg) | 1024 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](source/privacy-policy1900.jpg) | 1900 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](source/privacy-policy812.jpg) | 812 × 375 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](source/terms-of-service375.jpg) | 375 × 844 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](source/terms-of-service768.jpg) | 768 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](source/terms-of-service1440.jpg) | 1440 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](source/terms-of-service320.jpg) | 320 × 844 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](source/terms-of-service1024.jpg) | 1024 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](source/terms-of-service1900.jpg) | 1900 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](source/terms-of-service812.jpg) | 812 × 375 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |

- 375 px · [portrait](source/portrait375.jpg) · [nav](source/nav375.jpg) · [booking](source/booking375.jpg) · [consent](source/consent375.jpg) · [chat](source/chat375.jpg) · [gallery-open](source/gallery-open375.jpg) · [service](source/service375.jpg) · [care](source/care375.jpg)
- 768 px · [portrait](source/portrait768.jpg) · [nav](source/nav768.jpg) · [booking](source/booking768.jpg) · [consent](source/consent768.jpg) · [chat](source/chat768.jpg) · [gallery-open](source/gallery-open768.jpg) · [service](source/service768.jpg) · [care](source/care768.jpg)
- 1440 px · [portrait](source/portrait1440.jpg) · [booking](source/booking1440.jpg) · [consent](source/consent1440.jpg) · [chat](source/chat1440.jpg) · [gallery-open](source/gallery-open1440.jpg) · [service](source/service1440.jpg) · [care](source/care1440.jpg)
- Landscape · [Booking](source/landscape-booking.jpg) · [Chat](source/landscape-chat.jpg)

### Rendered template

[Home overview](param/index-overview.jpg) · [Secondary pages](param/other-overview.jpg) · [Measurements](param/pages.json) · [Accessibility](param/accessibility.json)

| Page | CSS viewport | Observation |
|---|---|---|
| [index](param/index375.jpg) | 375 × 844 | 0 px overflow, 4 small target candidates, 0 missing local anchors. Compact menu. |
| [index](param/index768.jpg) | 768 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [index](param/index1440.jpg) | 1440 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [index](param/index320.jpg) | 320 × 844 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [index](param/index1024.jpg) | 1024 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [index](param/index1900.jpg) | 1900 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [index](param/index812.jpg) | 812 × 375 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [myth-busters](param/myth-busters375.jpg) | 375 × 844 | 0 px overflow, 4 small target candidates, 0 missing local anchors. Compact menu. |
| [myth-busters](param/myth-busters768.jpg) | 768 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [myth-busters](param/myth-busters1440.jpg) | 1440 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [myth-busters](param/myth-busters320.jpg) | 320 × 844 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [myth-busters](param/myth-busters1024.jpg) | 1024 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [myth-busters](param/myth-busters1900.jpg) | 1900 × 920 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Wide navigation. |
| [myth-busters](param/myth-busters812.jpg) | 812 × 375 | 0 px overflow, 3 small target candidates, 0 missing local anchors. Compact menu. |
| [privacy-policy](param/privacy-policy375.jpg) | 375 × 844 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](param/privacy-policy768.jpg) | 768 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](param/privacy-policy1440.jpg) | 1440 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](param/privacy-policy320.jpg) | 320 × 844 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](param/privacy-policy1024.jpg) | 1024 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](param/privacy-policy1900.jpg) | 1900 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [privacy-policy](param/privacy-policy812.jpg) | 812 × 375 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](param/terms-of-service375.jpg) | 375 × 844 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](param/terms-of-service768.jpg) | 768 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](param/terms-of-service1440.jpg) | 1440 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](param/terms-of-service320.jpg) | 320 × 844 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](param/terms-of-service1024.jpg) | 1024 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](param/terms-of-service1900.jpg) | 1900 × 920 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |
| [terms-of-service](param/terms-of-service812.jpg) | 812 × 375 | 0 px overflow, 2 small target candidates, 0 missing local anchors. Legal header. |

- 375 px · [portrait](param/portrait375.jpg) · [nav](param/nav375.jpg) · [booking](param/booking375.jpg) · [consent](param/consent375.jpg) · [chat](param/chat375.jpg) · [gallery-open](param/gallery-open375.jpg) · [service](param/service375.jpg) · [care](param/care375.jpg)
- 768 px · [portrait](param/portrait768.jpg) · [nav](param/nav768.jpg) · [booking](param/booking768.jpg) · [consent](param/consent768.jpg) · [chat](param/chat768.jpg) · [gallery-open](param/gallery-open768.jpg) · [service](param/service768.jpg) · [care](param/care768.jpg)
- 1440 px · [portrait](param/portrait1440.jpg) · [booking](param/booking1440.jpg) · [consent](param/consent1440.jpg) · [chat](param/chat1440.jpg) · [gallery-open](param/gallery-open1440.jpg) · [service](param/service1440.jpg) · [care](param/care1440.jpg)
- Landscape · [Booking](param/landscape-booking.jpg) · [Chat](param/landscape-chat.jpg)

[Second doctor without optional content at 375](param/empty375.jpg) · [1440](param/empty1440.jpg)

## Unverified release checks

- Actual CDN fonts, icon files, country-picker utilities, Google Cloud Storage objects, published routing, backend assembly, visitor counts and analytics delivery.
- Staging booking, recorded backend appointment, email and actual attachment delivery. No live forms were sent.
- Native sharing on real devices, QR scans and exports, touch keyboards, 200% zoom and cross-browser testing.
- Live social embeds and videos, detailed inspection of all contrast states, exhaustive manual checks of every page and approval of the standalone legal dates.
