# Microsite Verification Prompt

Use this after generating a microsite (built to AGENTS.md). Paste the prompt below into
the agent and replace `<PATH>` with the new microsite folder.

---

Audit the microsite at `<PATH>` against the content and behaviour in [AGENTS.md](AGENTS.md) and the field contracts in [parameterization.md](parameterization.md). Verify the rendered design of this site on its own terms. Columns, visual order and decorative shapes can vary. The responsive font sizes in AGENTS.md §0.1–§0.2 are acceptance criteria alongside content, ownership, accessibility, interactions and analytics.

**Unique, luxurious, ultra-premium and professional design.** Apply the [AGENTS.md Design Standard](AGENTS.md#design-standard). Every new site or requested redesign must have its own composition, with one or two considered, somewhat unorthodox visual decisions suited to the practice. In the report, include the design brief, link the live websites consulted, record the date viewed and explain the specific ideas adapted. Compare the rendered hero and at least two later sections with the closest existing microsite variant, including another variant in the same specialty when available. Identify at least three structural differences: one in the hero and one in each of the two later sections. A reused arrangement with only new colours, fonts, copy, photographs or a mirrored hero fails the originality check. Run the [design originality and finish checks](#design-originality-and-finish) on desktop and phone. For a narrow maintenance task, inspect the affected design without requiring an unrelated redesign.

**Bland sections require redesign.** During the visual review, flag bland-looking parts as design failures, redesign the affected areas and inspect them again on desktop and phone. A functional section still needs a distinctive, considered presentation. Apply this within the requested scope and preserve the shared design boundaries below.

**Shared design boundaries.** The source and its own `-param` template share the same design. The shared Myth Busters page preserves its supplied layout and adapts its colours under AGENTS.md §46 and section V below. Publication and YouTube cards retain their required structures. Assess originality in the surrounding page composition and sections that permit it; do not redesign these shared components to satisfy a difference count.

**CDN fonts and icons.** Verify every page uses the official Google Fonts CDN and a reputable, version-pinned CDN for icon libraries, including widgets and both source and `-param` variants. Fail local or storage-bucket font/icon-font dependencies. Check the actual font requests and loaded font faces, not only CSS status or pseudo-element content. When a deployed URL is available, verify it from its real origin for CORS errors, 404s and fallback fonts; local same-origin checks do not establish deployment readiness.

**Required visual evidence.** Open every delivered page in a browser, including the source and rendered `-param` version when available. Scroll through every section at 320, 375, 768, 1024, 1440 and 1900 CSS pixels. Inspect the screenshots at readable scale. Record the browser, page, viewport, fixture, screenshot path and an observation for each width. Capture full-page views and detailed views of the portrait, navigation and open overlays. Include a short landscape phone viewport, the on-screen keyboard for forms/chat, and widths immediately around layout transitions. Fix visual failures and inspect the affected views again. An uninspected view is **UNVERIFIED (needs browser)**.

**Completeness and section ownership.** Compare both versions against [AGENTS.md §21](AGENTS.md#21-section-inventory) and the practice’s approved design. Record each section as present, omitted by its data rule, missing or unverified. Check doctor facts, statistics and actions in Hero, biography in About, services, contact details, gallery images, publications, videos, FAQs, footer and booking values in their own sections. Fail displaced, duplicated or unresolved fields.

- **Standalone.** Open the delivered non-param site without backend profile data. Require every designed section to be populated and usable, including Research & Articles, videos, Gallery, FAQ and the practice’s custom sections. A hidden shell or empty heading fails. Check that examples are clearly identified, that press coverage is correctly attributed and that preview material makes no false claims about the doctor. Run empty-state tests in a temporary copy and confirm the delivered preview remains populated.
- **Rendered template.** Use the same populated content where possible to compare layout and interactions. Then test missing, blank, mixed, long and uneven records, and a second doctor. Check individual visibility rules, associated navigation and required fallbacks. Fail preview content leaking into the template, leftover spacing or links to absent sections. Exercise booking, campaigns and the Facebook feed using their documented states.
- **Evidence.** Record the fixture, section and navigation results for each build. Capture the full standalone preview and populated and empty template states, including the open mobile menu and footer.

**The site must be fully mobile-responsive.** Every page (index, myth-busters, privacy-policy, terms-of-service)
and every element (header and menu, hero, all sections, booking modal, consent panel, chatbot,
footer) must work from 320px to 1440px+ on phones, tablets and desktops. There must be no
horizontal scroll, clipped or overlapping content, or unreadable text, and tap targets must be at
least 44px. Check this throughout the audit, not only in section R.

Sections A–N organise this audit by component. Visit the sections in the reading order chosen for the site. Check optional modules when present and verify that absent modules leave no orphaned shortcuts or gaps.

## RULES FOR THE AUDIT

Complete the [mandatory per-microsite compliance gate](#mandatory-per-microsite-compliance-gate) for each source and template pair.

- Verify by reading the actual files (index.html, myth-busters.html, privacy-policy.html,
  terms-of-service.html, styles/style.css, styles/profile-qr.css, script/index.js, script/profile-share.js, script/profile-qr.js and the Myth Busters assets
  listed in section V). Use `rg` and diffs. Do not rely on memory of what you wrote.
- For every item, record PASS or FAIL with file:line evidence.
- For anything that needs runtime behaviour (modal flow, tooltip, chatbot layout, URL hash),
  open the page in a browser at 1440px, 768px and 375px and test it. If you can't, mark the item
  "UNVERIFIED (needs browser)". Never mark it PASS. Do the browser-only items last.
- Fix every FAIL, then re-verify. Follow Appendix A where the build rules require its markup
  or text. For the static specialty sections, apply AGENTS.md §39 and items 10–11 below.
- Do not commit or push unless told to.
- **Specialty sections.** Require both Care Philosophy and Consultation Journey. Accept custom designs that preserve the fields, counts and behaviour. Apply item 11 to both and to any additional specialty sections.
- Assess the chosen visual design of each section. Keep required text, field bindings, interactive hooks and accessible behaviour. For FAQ, run item 14 with actual rendered data.
- Finish with a table: Item | Status | Evidence | Fix applied. List unverified items separately.

---

## Mandatory per-microsite compliance gate

Run this gate on **each final standalone and rendered `-param` pair before starting the next microsite**, including the last or only site. Run the full audit below and every applicable requirement in [parameterization.md](parameterization.md), including its §6 checklist. Use the current playbook for template fields, shared scripts and routes if an example or copied site differs. The checks below highlight recurring failures and supplement the full audit.

### Before implementation

- Read the current guides. List the required sections, field names, flags, loops, fallbacks and script hooks by page and owning section. Check any donor template or generator against this list before reuse. A previous site's result cannot count as evidence for this site.
- Work on one pair at a time. Do not generate later sites in advance, in parallel or while checks are pending. For a scoped audit or repair, respect the requested edit boundaries and report any blocking findings outside them.

### Required checks on the delivered files

Run automated checks on the actual files and assembled templates, then test the rendered behaviour in a browser. Record each result separately.

1. **Source and template parity.** Compare Home, Myth Busters, Privacy Policy and Terms of Service in both versions. Verify the standalone preview stays populated without backend data. Match the populated template to it section by section, including kickers, navigation, footer, assets and actions. Check the complete §1 vocabulary, exact spellings, scope, balanced tags, field order, counts and every `has`/`no` pair. Reject invented keys, leaked demo data and unresolved tokens in rendered text, attributes, metadata or structured data.
2. **Philosophy and Process.** Require the Philosophy title, subtitle and three pillar pairs, including the backend spellings for pillar 2. Require `#process` with its title, subtitle and exactly four ordered steps in both versions. Check all ten Process fields and their matching `has_` and `no_` branches in the template. Render distinct values for each field, then omit them and compare the fallbacks with the source. Keep both sets of bindings when using a custom design.
3. **Loops and navigation.** Count opening and closing tags after assembling the homepage, including shared footers. Require exactly one `{{#images}}` loop inside `#gallery` and one `{{#doctorfaq}}` loop inside `#faq`. Fail extra copies in attributes, menus or footers. Derive homepage shortcuts from valid rendered items and check secondary shortcuts separately. Test Services, Research, videos, Gallery and FAQ with valid, empty, mixed and disabled data as applicable. Verify order, counts, interactions and removal of unavailable sections and links under §§5d–5h.
4. **Routes, assets and metadata.** Verify all cross-page and consent links on Home and Myth Busters use the current slug in templates, including `/{{slug}}/privacy-policy` and `/{{slug}}/terms-of-service`, without `.html`. Check §0 static image URLs, dynamic portrait, QR and gallery bindings, and `{{path}}` for local styles and scripts. Render two different doctor names, specialties, slugs, profile and social image URLs. Verify canonical URLs, Open Graph, Twitter, JSON-LD, GA4 and Clarity. Where metadata names the specialty, use `{{speciality}}`. Legal descriptions must describe their own pages. Check all three SEO drafts against §3.3, including the combined `Sitemap: https://digidr.app/sitemap.xml` in `robots.txt`.
5. **Shared code.** Run `node --check` on the delivered booking and chatbot scripts. Compare the template chatbot verbatim with §4a and all four booking blocks in their correct scopes with §§4b–4c, allowing only the differences documented there. Fail missing, altered or duplicate handlers. Check the phone CSS, JavaScript and utilities load from the jsDelivr URLs pinned to the version specified in §4c in the required order. Verify actual font and icon loads, chatbot interaction and the remaining shared integrations.
6. **Booking and consultation modes.** Use synthetic records and intercepted requests for the §4c tests on Home and Myth Busters. With a missing doctor ID, verify no availability, slot or booking request is sent. Exercise both modes, each alone and neither. Check missing, zero, one and two initial modes. A count of one must retain `1 mode` on a failed or incomplete response until both boolean settings are confirmed. Verify calendar restrictions, slots, validation, consent refusal and acceptance, upload, exactly one correctly formed submission and the appropriate confirmation for each mode.
7. **Browser evidence.** Run the full viewport matrix above and the §0 placeholder checks at desktop and 390px. Exercise populated, empty, partial, mixed, long and second-doctor records. Check for console errors, broken assets, clipping, contrast failures and displaced labels or controls. Record real browser observations alongside the automated results.

### Decision before advancing

- Give each pair its own dated report with the reviewer, both folder paths, tested revision or file hashes, checklist item, expected and actual result, status, file and line, fixture, viewport, test output or screenshot, fix and retest. Mark a genuinely conditional item **N/A** only with its documented reason. Missing data must still exercise the fallback.
- **BLOCKED** if any required build check fails, is skipped, lacks evidence or remains unverified. Fix the cause, rerun the checks on the final files and record the new results. If a shared defect is found, stop propagation, correct the reusable source within scope and recheck every affected pair in the current batch. If blocked, report the outstanding check and stop before the next site.
- **PASS** only when every required build check has passed for this pair with evidence. Only then may work begin on the next site. Reopen the audit after any later edit. A batch summary, sample site, screenshot or successful smoke test alone cannot establish compliance.
- Record deployment-only checks separately. Local results cannot establish live storage, deployed CDN access, real booking acceptance or email delivery. Keep release verification pending until the required checks, including the authorized §4c pre-release booking, pass. Never submit live bookings or messages as part of a local audit.

---

# PART 1: PAGE SECTIONS (in page order)

## A. HEADER
**Full doctor name — mandatory:** the complete doctor name must remain visible in
the header on source and `-param` sites. FAIL ellipsis, clipping, line clamping or
hidden name text at any breakpoint. Allow wrapping and automatic header height;
do not shrink text solely to force a name onto one line. Test the actual name and
a 50+ character name (including a long single word) at 320px, 375px, 768px, 1200px,
just above the menu breakpoint, and 1440px. Check that all name text is visible and
the portrait, navigation, appointment button and menu do not overlap. A tooltip
with the full name does not satisfy this requirement.

1. The header shows a circular frame with the doctor's professional portrait
   (`border-radius: 50%`, `object-fit: cover`, a real image that exists in assets/).
2. Check the full header on Home and Myth Busters in desktop view and with the mobile menu open, including the separate primary action. The table gives the populated order. Without research data, Mythbuster immediately follows Contact and the remaining items move up.

   | Position | Visible label | Expected behaviour |
   |---|---|---|
   | 1 | Services | Lands on the current doctor’s `#services` section. |
   | 2 | Contact | Lands on `#contact-us`. |
   | 3 | Research | Exactly one working `#research-papers` link when a titled card is displayed. Omit the item entirely when no titled card is displayed. |
   | 4 | Mythbuster | Opens this doctor’s Myth Busters page. Check `myth-busters.html` on the static site, `/{{slug}}/myth-busters` after slug substitution on the rendered site, and `aria-current="page"` on the destination. The page and link are required for new builds and Myth Busters additions; run section V. |
   | 5 | Dr Login | Opens `https://web.digidr.app/`. Verify the visible label and a computed font weight of at least 700, heavier than its neighbours, in the desktop header and open mobile menu. |
   | 6 | Book Appointment | Primary action opens the existing booking dialog when enabled. Check this full label at 320px and 375px too. Exercise the existing booking-availability rule. |

   Open the mobile menu with the keyboard, choose a section and verify it closes. Confirm section navigation lands below the sticky header, clears the hash, and works from secondary pages for the same doctor. Check footer destinations separately and preserve Back to Home on legal pages.

### Header quick-action rail

Run HQR1–HQR6 on the source and rendered parameterized home pages. Repeat on their Myth Busters pages when present. Run the [adaptive QR card checks](#adaptive-qr-card) on the same pages. Repeat HQR7 and QR8 after publishing. Use [AGENTS.md §3.3](AGENTS.md#33-profile-quick-action-rail) for design and [parameterization.md §5c](parameterization.md#5c-profile-quick-action-rail) for inputs. Record viewport, browser, availability and observed result.

- **HQR1 — Placement and layout.** On desktop, phone and short touch-landscape screens, verify the same Share, QR (when supplied), Call and WhatsApp controls remain discoverable when the menu is closed. Check readable mobile labels, adequate spacing, minimum 44px targets, unobscured controls and no sideways scroll. Inspect placement while scrolling and with an overlay open.
- **HQR2 — Navigation and accessibility.** Tab through Share, QR, Call and WhatsApp in order. Skip QR when absent. Each control has a name, visible focus, and a legible tooltip on desktop hover and focus. On mobile, check that all rendered action names stay visible and disabled actions expose “Not Enabled” on focus. Verify the usual button colours in enabled and disabled states. At 200% zoom, open the hamburger, booking/consent dialogs, gallery lightbox and chatbot in turn. Check that the rail neither obscures their controls nor receives clicks through a modal backdrop. Check reduced-motion mode.
- **HQR3 — Native profile-link Share.** In a browser offering native sharing (for example, Safari on HTTPS), activate Share by pointer and keyboard. Verify one system sheet with the doctor’s title and public profile URL. Repeat rapidly while the sheet is open, cancel, then try again. Cancellation must leave the page usable without copying or opening another sheet. Check the console for unhandled rejections. A file preview, unresolved placeholder, credential-bearing URL or tracking query must never reach the sheet. Record an actual browser/OS sheet check separately from mocked API results.
- **HQR4 — Profile-link Share fallbacks.** Test a browser without Web Share, such as desktop Firefox with the API unavailable. Also exercise `canShare` returning false and a native failure other than cancellation.
  - On clipboard success, check the copied URL and the visible **Profile link copied.** live message above the desktop rail or below the mobile strip. The Share glyph crossfades to the copy-and-check icon over 160ms. After two seconds, the message clears and the original glyph returns. A second successful copy restarts the interval. The button size and compact **Share** label stay stable.
  - With reduced motion, both glyph changes are immediate. Native success, cancellation and failed clipboard writes leave the Share glyph in place.
  - Block clipboard access. The read-only field should open with the profile URL selected. Escape returns focus to Share. Leaving the field dismisses it. When no valid public profile URL is available, check for the visible unavailable message and zero native or clipboard calls.
- **HQR5 — Contact destinations and missing data.** Render the distinct-number fixture in §5c. Inspect the actual `href` values and verify the enabled controls hand off to the dialer and the practice's direct WhatsApp chat (a link inspection or intercepted navigation is sufficient). Test Call-only, WhatsApp-only and neither. Also test an empty country code with a populated phone, an invalid phone, a false WhatsApp flag with a saved number, and a true flag with malformed WhatsApp digits. Expect four controls with a configured QR and three without one. Vary contacts independently of QR. Each unavailable action has no `href`, displays “Not Enabled” on hover/focus, and does nothing on click or Enter. The other actions still work.
- **HQR6 — Analytics.** Use the S4 listener checks. Each rail Share activation sends one `profile_share_click`. Enabled Call and WhatsApp activations send one `phone_number_click` and one `whatsapp_contact_click`, respectively. The rail Call event label is `Call practice`; inspect its payload for accidental phone digits. Include clicks on the Share glyph during copy confirmation. Disabled contacts and the automatic icon reset send zero events. Test both layouts. Check the separate QR events in QR7.
- **HQR7 — Published script and Call parity.** With the browser cache enabled, revisit the published home and Myth Busters pages. In Network, inspect the exact `profile-share.js?v=…` request used by each page. Also inspect the versioned `profile-qr.css` and `profile-qr.js` requests (QR8). Check that both pages load the release version of `profile-share.js` and its response reads `data-call-code` and `data-call-phone`. Inspect the live DOM after initialization. For a valid pair, the home and Myth Busters Call destinations must both equal the home Contact link, digit for digit. Check desktop hover and keyboard focus for **Call Doctor** and the mobile strip for **Call**. If Contact works but the rail shows **Not Enabled**, compare the rendered fields and the loaded script version before changing the doctor's data.

For HQR1, HQR3 and HQR5, use two doctor profiles in the same browser tab. Render the [§5c fixture](parameterization.md#5c-profile-quick-action-rail) first, then a second profile with a different slug, QR image URL, calling number and WhatsApp number. Record these values before and after resizing from desktop to mobile:

| Check | Expected result on each profile |
|---|---|
| Header controls | One `[data-side-rail]` with **Share / QR / Call / WhatsApp** when configured, **Share / Call / WhatsApp** otherwise. Resizing preserves node identities and order. |
| Share payload | The URL in the system sheet or clipboard belongs to the current doctor, including when the page was opened with a query string or fragment. |
| QR payload | The image, avatar, name, specialty and the destination decoded from the exported PNG all belong to the current doctor. A missing QR leaves no button, dialog, slot or request. |
| Call destination | Both rail pages receive Contact’s `{{code}}` and `{{phone}}` and produce its exact `tel:` link. Removing either field disables the rail even if the other field contains enough digits to resemble a complete number. |
| WhatsApp destination | The rail and the current doctor’s WhatsApp social icon have the exact same direct-chat URL. Clearing only WhatsApp disables both WhatsApp controls and preserves Call. |

Run this console check on each rendered parameterized rail page with both valid and missing-number fixtures. Set `expectQR` to match the supplied fixture. Run after initialization. This check does not place calls or print the number.

```js
(() => {
  const call = document.querySelector('[data-profile-call]');
  const { callCode, callPhone } = call.dataset;
  const rail = document.querySelector('[data-side-rail]');
  // Set this from the fixture before running the check.
  const expectQR = true;
  const actions = [...rail.querySelectorAll(':scope > .share-action')];
  const order = ['[data-profile-share]', ...(expectQR ? ['[data-profile-qr]'] : []),
    '[data-profile-call]', '.whatsapp-share'];
  console.assert(document.querySelectorAll('[data-side-rail]').length === 1 &&
    actions.length === order.length && actions.every((el, i) => el.matches(order[i])), 'Rail order');
  console.assert(document.querySelectorAll('#profile-qr').length === Number(expectQR), 'QR dialog count');
  const valid = /^[1-9]\d{0,2}$/.test(callCode) && /^\d+$/.test(callPhone)
    && /^\d{6,15}$/.test(callCode + callPhone);
  const expected = valid ? 'tel:+' + callCode + callPhone : null;
  console.assert(call.getAttribute('href') === expected, 'Rail dial link');
  console.assert(call.querySelector('[data-disabled-label]').textContent ===
    (valid ? 'Call Doctor' : 'Not Enabled'), 'Desktop tooltip');
  console.assert(call.querySelector('.compact-label').textContent === 'Call', 'Mobile label');
  console.assert(call.getAttribute('data-ga-event') ===
    (valid ? 'phone_number_click' : null), 'Call analytics');
  const contact = document.querySelector('[data-contact-phone]');
  if (valid && document.querySelector('[data-contact-info]')) {
    console.assert(contact?.getAttribute('href') === expected, 'Home Contact and rail match');
  }
})();
```

### Adaptive QR card

Use [AGENTS.md A.2b](AGENTS.md#a2b-adaptive-qr-card) and [parameterization.md §5c](parameterization.md#5c-profile-quick-action-rail). Check source and rendered `-param` versions of Home and Myth Busters. Use the practice's real palette and two distinct test doctors. Record the browser, viewport, fixture, observed result and evidence for each check. Separate simulated API tests from native device results. Mark untested device, scan or published checks **UNVERIFIED**.

**QR1 — Binding and isolation.** Open the standalone page directly and over HTTP. Use its local demo asset. On hosted pages supply a PNG URL, including a query string. Compare the DOM value with the supplied URL and verify the response decodes. The thumbnail invitation may reuse the portrait. No QR image request or export should occur before QR opens. Check the second doctor after navigating in the same tab. Verify QR is absent with no value, whitespace, `null`, `undefined`, an unresolved tag or an unsupported scheme. No fallback to a demo or previous doctor. Rail Share, Call and WhatsApp retain their own destinations. Legal pages retain only their existing Back-to-Home header.

**QR2 — Layout and interaction.** Compare screenshots before and after at 1440, 768 and 375px. Include 320 × 568, short touch landscape and 200% zoom. Verify the fixed right rail, mobile strip, invitation and focus labels stay clear of the menu, booking and chatbot. Measure targets at least 44 × 44px. Check long names, specialties and translated labels. No clipping, horizontal scrolling or overlap. On short screens keep every action reachable by scrolling within the card. Confirm the first invitation stops on interaction, can reappear on hover or focus and opens the same dialog as the icon.

**QR3 — Card and motion.** Verify the QR symbol on the reverse, pulse above the title, subtle grid and no leftover decorative emblem. Check the exact three lines from A.2b, the white QR panel with clear margins, portrait, name and specialty. Measure equal button widths and heights with filled Share first and outlined Download second. Initially no size dropdown or format list is visible. Both buttons open the same five illustrated choices inside the current card, with the correct action heading and the same smooth slide, fade and height adjustment. Back and Escape return to the previous screen and its invoking button. Try reversing mid-transition. Respect reduced motion, keep inactive controls out of the tab order, and verify Close, backdrop dismissal and Escape from the main view restore launcher focus. Reopen with no stale state, duplicate dialog or duplicate export.

**QR4 — Colour and contrast.** Inspect computed `--qr-*` colours, launcher, invitation, subtitle, action fills, outlines and format illustrations. Compare the card and exported PNG against each practice's own primary, secondary and action colours. Check tinted regions of the gradients behind text. Measure at least 4.5:1 for normal text, including muted labels, white button text, outline text, hover and feedback states. Keep visible focus indicators. Exercise a dark theme, a light or amber CTA and a legacy palette without global `--brand` values. Use QR-scoped overrides when needed. Compare non-QR navigation, booking, FAQ, research, footer and legal screens for unintended colour or layout changes.

**QR5 — Export matrix.** Exercise both Share and Download for every row. Compare the illustrated ratio, label and actual PNG dimensions. Only the chosen format should be encoded. Confirm the file contains the complete branded card, with no buttons, picker, close icon, backdrop or browser UI. Preserve the supplied code, white quiet zone and square modules. Scan each PNG at its intended display size with an independent reader, then compare the decoded profile URL with the expected doctor. Verify both pages lead to the doctor's home profile.

| Choice | Ratio | Expected pixels | Inspect |
|---|---|---|---|
| Square | 1:1 | 1080 × 1080 | Complete doctor identity in the chat preview |
| Portrait | 4:5 | 1080 × 1350 | Readable title and bottom identity |
| Story / Status | 9:16 | 1080 × 1920 | Top and bottom clear of app overlays |
| Pin | 2:3 | 1080 × 1620 | Centered code with white margins |
| Wide | 1.91:1 | 1200 × 628 | Text on left and QR on right without collision |

**QR6 — File handling and failures.** On HTTPS check a supported native share sheet receives one `image/png` file, then cancel without sending. On unsupported browsers verify PNG clipboard fallback and the message directing the user to Download when copying is unavailable. Confirm that Download produces one PNG with the chosen format in its name. Check repeated taps, Back or Close during preparation, denied clipboard permission, missing portrait, corrupt or unavailable QR, and cross-origin hosts with and without CORS for each image. Require visible loading or failure feedback, no blank or partial exports and recovery after retry or reopen. Verify an image that only permits display remains scannable when available. Direct file previews must use current matching photo and QR bytes.

**QR7 — Analytics.** Use S4. Verify one `profile_qr_click` per launcher activation, one `profile_qr_share` or `profile_qr_download` per respective action, and no duplicate action events when picking a format, cancelling, returning or resizing. These events record intent. Verify the export separately. No image URLs, phone numbers or encoded bytes in event labels. QR interactions must not fire `profile_share_click` or the WhatsApp contact event.

**QR8 — Release parity.** With caching enabled, check both published pages load matching release versions of the stylesheet and scripts in the documented order. Verify the hosted QR and avatar CORS responses and export from the deployed origin. Check that `profile-qr-local.js` and the demo QR are never requested by the hosted module. Recheck the disabled-contact fixture and another doctor after a warm reload.


## B. HERO
3. In Hero, identify Qualification, Medical Regd. No., optional Fellowship and Languages in the documented reading order. Check icons, field labels, long values and the correct behaviour when data is absent.
4. Find three labelled statistics in Hero in the specified reading order. Check Practising Since, Languages and Consultation Modes against the supplied data. Numeric values animate once and respect reduced motion. Run the mode-state tests below.
5. Check the eight Hero social actions in the documented reading order. Available actions have the correct destination and accessible name. Unavailable actions stay discoverable and inert. The group adapts to the available width.
6. No redundant text or secondary descriptions. Remove extra taglines and duplicate paragraphs;
   keep the h1, the profile lines, the stats, the socials and the CTA. The hero image is eager-loaded
   and is a real image.
   **FAIL an extra promotional heading or supporting descriptive paragraph**, for example
   “Growing up, together.” and “From first smiles to new school days…”. Inspect both the
   rendered hero and its markup for `.hero-message`, `.hero-description` or equivalent
   marketing blocks. They must be omitted, with no empty space reserved for them, on both
   standalone and `-param` sites. Unique specialty wording or a custom hero design does not
   exempt these blocks. Preserve the doctor's name, specialty, profile details, statistics, social links and appointment action.
   **Inspect the large portrait in its designated Hero or About section.** At each viewport check that the doctor's face is immediately recognisable, in focus and free of cropping through the face, distortion, badges or overlapping controls. It must have real visual prominence on phones as well as desktops. Fail an avatar-sized main portrait, a portrait hidden on mobile or a duplicate large profile in both sections. Record the section, displayed dimensions and screenshot. Header and footer avatars are separate.
    **Measure the hero kicker above the doctor's name (AGENTS.md §4).** On the source and rendered template, check 12.825px at 375px and 640px, and 13.68px at 641px, 768px and 1440px, with weight 600. Verify a long specialty wraps inside its surface, reads against the actual background at 4.5:1 or better, and leaves the name visually dominant.
6a. **Profile-image badges stay short and compact (AGENTS.md §4).** If present, use one
    brief factual label (2–3 words) with an optional small icon, at **15.39px**. FAIL long
    slogans, stacked heading-and-description blocks, or wide text banners. Inspect the
    rendered portrait at 1440px, 768px, 375px and 320px: the badge must not cover the
    doctor's face or body, obscure the image, clip its text, or overflow. Prefer a
    content-sized badge beside or below the image in normal flow, with `8px 14px`
    padding and an `18–20px` icon. Check standalone and `-param` versions, including
    representative rendered template values; allow wrapping and auto height as needed.

6b. **Hero profile details are semibold (AGENTS.md §4).** On source and rendered `-param`
    pages at 320px, 375px, 768px and 1440px, check qualification/education, registration,
    fellowship when present and languages. Their labels and nested text values must compute
    to `font-weight: 600` and **15.39px**, with the 600 font weight loaded from the CDN.
    Inspect long values for natural wrapping and verify at least **4.5:1** contrast against
    the actual hero background. Exclude icon glyphs from the weight check. Fail lighter
    nested text or breakpoint overrides that undo the semibold styling; record computed
    weights, sizes and contrast in the report. Preserve the separate name, specialty,
    statistics and button roles.

### Consultation modes card

Test the [source hero card](AGENTS.md#a3a-consultation-modes-card) and the [rendered doctor template](parameterization.md#5g-hero-consultation-modes). Use controlled responses for the existing `getappointment` request so all four combinations can be reproduced.

| `online` | `offline` | Visible hero value after the response | Booking check |
|---|---|---|---|
| true | true | **Online** on the first line, **Offline** on the next | Both Online Consultation and Clinic Visit tabs are available. |
| true | false | **Online** | Only Online Consultation is available and selected. |
| false | true | **Offline** | Only Clinic Visit is available and selected. |
| false | false | **Not Enabled** | Both booking tabs and the appointment CTAs are hidden. |

- Check the rendered profile with a delayed response. The template count of one displays **1 mode** initially. Once both booleans arrive, the number disappears, exactly the expected text remains, and the **Consultation Modes** caption stays visible. Use a count of `1` for both single-mode cases to catch code that guesses the mode from the number.
- Try a missing doctor ID, an HTTP error, and an incomplete response such as `{"online":false}`. The card retains its initial availability display. With no usable count, verify **Not Enabled**. Confirm the source demo’s initial two rows when it has no doctor ID.
- Compare two profiles with different settings. In the network log, each home page makes one availability request with its booking form's `userid`. A page with no doctor ID skips that request. The hero and modal consume the same successful result.
- At 1440px, 768px and 320px, confirm the two modes occupy separate lines, in order, with room for their icons. Hidden rows leave no gap and are absent from the accessibility tree. **Not Enabled** uses the same value styling as neighbouring stats. Only numeric values run through the counter animation.

## C. ABOUT
7. The Read More / Read Less toggle follows AGENTS.md §24 verbatim: 7-line clamp, auto-hides when
   the text fits. It is styled as a subtle text link or secondary element (transparent background,
   no filled button, not the primary CTA style), with a chevron.

## D. SERVICES
8. Test Services with 4, 5, 6 and 7 entries and long descriptions. Inspect reading order, heading/description pairing and how uneven totals use the available space across viewports.
9. The services count and card content are real and specific to the doctor's specialty. Card
   headings (h3) are bolder and larger than the card text, and no card is nested inside another card.

## E. SOCIAL MEDIA WIDGET ("From My Social Media")

See AGENTS.md §30, §30.1 and Appendix A.4 for the optional Social Media widget. Include this section if the
microsite has the Facebook-posts carousel. If it doesn't, it must be absent cleanly: no empty band,
no dead nav link, no leftover carousel markup or script errors.

**E1. Placement and markup**
- The posts belong to the Social Media section with `id="social-media"`.
- Header: a kicker with a share icon ("Latest Updates"), an h2 ("From My Social Media") and a
  one-line subtitle. The wording is generic and fits the specialty.
- Structure: `.social-media-carousel-wrap` containing the prev and next buttons
  (`.social-carousel-prev` / `.social-carousel-next`, each with an aria-label) and
  `#socialMediaCarousel` > `#socialMediaTrack` (cards are filled in by JS).

**E2. Behaviour (AGENTS.md §30.1)**
- The doctor's slug is read from `<body data-slug>`, not hardcoded in the JS.
- At most 5 cards are shown. Video posts are excluded, only posts from the last 183 days (about 6
  months) whose text carries the `#DigiDr` hashtag are shown (`MAX_POST_AGE_DAYS = 183`,
  `POSTS_PER_ACCOUNT = 50`), and posts from all Facebook accounts are merged, newest first.
- Skeleton cards show while the feed loads (3 placeholders, shimmer disabled under
  `prefers-reduced-motion`, `aria-busy` on the track), and each real card has a skeleton behind
  the embed until Facebook paints.
- The whole section is hidden (no blank band, no empty-state text) when: the slug is missing, no
  Facebook feed is connected, there are no qualifying posts, the API fails, or there is no answer
  within 7 seconds. A late reply must not bring it back.
- The Facebook SDK loads lazily, once. Each post is a real `<div class="fb-post">` with a
  fallback link inside (`fb-xfbml-parse-ignore`). Cards are never cloned or re-parented.
- Test over `http(s)`, not `file://`.

**E3. Embedded posts**
- Inspect rendered posts on desktop and phone. The frame suits the site's palette, the embedded width fits, and long posts stay contained without an inner scrollbar that traps touch gestures. Verify the fallback link when an embed is unavailable.

**E4. Alignment and button visibility (AGENTS.md §30)**
- The track uses `justify-content: safe center` (never plain `center`), with
  `width: max-content; min-width: 100%; max-width: none`.
- `syncButtons()` sets `prevBtn.hidden` and `nextBtn.hidden` to
  `carousel.scrollWidth <= carousel.clientWidth + 1`.
- The stylesheet contains `.social-carousel-prev[hidden], .social-carousel-next[hidden] { display: none; }`.
- Test with 2 posts (cards centred, no buttons) and with 5+ posts (first card left-aligned beside
  the prev button, buttons visible, Next pages by whole visible cards) at desktop and 900px and below.
  The first card must never be cut off at the left edge.

**E5. Responsive and accessibility**
- No horizontal page overflow at 320–1440px. Swiping inside the carousel works on touch devices.
- Prev/next buttons are keyboard operable and at least 44px, and the section has a sensible heading
  order (one h2).
- No console errors if the Facebook SDK is blocked: the fallback links remain visible.

## F. STATIC SPECIALTY SECTIONS

10. Record the Philosophy and Process headings. Check the three pillars and four ordered steps against the [required checks](#required-checks-on-the-delivered-files) in both versions. For any additional section, identify the patient question it answers and check that it adds information beyond Services and FAQ. Verify that navigation, mobile menu and footer links match the visible sections and reach their intended targets.

## G. VISUAL REVIEW OF THE STATIC SPECIALTY SECTIONS

11. At **1440px, 768px and 375px**, scroll into and out of each chosen static section. For each width, record the section heading
    and a concrete visual observation in the audit evidence. Check each of the following.

    - The section has a clear focal point, the heading stands out from the supporting details,
      and related text and imagery are grouped together. Any imagery or icons help explain the topic.
    - Compare the section edges, heading sizes, colours, spacing and surfaces with Services and
      Contact. Look for aligned margins and consistent styling at the transition into and out of
      the section. Flag a mismatched typeface, an unexplained gap or a panel that repeats the
      Services grid without adding information.
    - At tablet and phone widths, the reading order is clear, 15.39px body text wraps naturally, and meaningful
      image details remain visible. Check for stranded columns, excessive gaps, overlap and
      clipping. Confirm the text/background contrast in item 44.

    Record `UNVERIFIED (needs browser)` for any width you could not inspect.

## H. CONTACT
12. A Contact section exists with:
    - the clinic's full address,
    - phone and email links (`tel:` and `mailto:`) for available values, and
    - a Book Appointment button that opens the modal.
    Check each field missing separately and both missing together. The address and both rows
    stay visible. A missing value appears as plain text (`Phone number: NA` or `Email: NA`).
    Icons as in AGENTS.md Appendix A.7: `fa-location-dot` for the address, `fa-phone` for the
    contact details.

### Research and articles

Use the [source example](AGENTS.md#a7a-research-and-articles) and the [parameter contract and test payload](parameterization.md#5d-research-and-articles). Check the rendered DOM, keyboard order and visible page. The default standalone site must show populated cards between Contact and Videos. Verify the empty case separately by temporarily clearing the standalone publication source. Check the following cases on the rendered template as well.

<details>
<summary>Expected HTML of one populated publication card</summary>

```html
<li class="research-item">
  <article class="research-card">
    <div class="research-marker" aria-hidden="true"><i class="fa-solid fa-book-open"></i></div>
    <div class="research-content">
      <div class="research-meta">
        <span class="research-year"><i class="fa-regular fa-calendar" aria-hidden="true"></i> <span data-paper-value>2022</span></span>
        <p class="research-journal"><strong>Journal:</strong> <span data-paper-value>European Heart Journal – Case Reports</span></p>
      </div>
      <h3>A Case Report of Pseudoaneurysm of Coronary Artery Within a Month of Percutaneous Coronary Intervention</h3>
      <div class="research-card-bottom">
        <p class="research-coauthor"><strong>Co-author:</strong> <span data-paper-value>Raghav Sharma</span></p>
        <a class="research-link" href="https://pubmed.ncbi.nlm.nih.gov/35528126/" target="_blank" rel="noopener noreferrer"
           aria-label="View A Case Report of Pseudoaneurysm of Coronary Artery Within a Month of Percutaneous Coronary Intervention (opens in a new tab)"
           data-ga-event="research_publication_click" data-ga-label="A Case Report of Pseudoaneurysm of Coronary Artery Within a Month of Percutaneous Coronary Intervention">View <i class="fa-solid fa-book-open" aria-hidden="true"></i></a>
      </div>
    </div>
  </article>
</li>
```

</details>

| Check | Expected result |
|---|---|
| No research | On the standalone test copy, try an empty list and a list with only whitespace titles. On the template, omit `hasresearchpaper`, set it false with a populated list, then set it true with a missing list, an empty list, null records, or only blank or unresolved titles. Expect zero sections, Research links, disabled labels, empty list items, gaps, focus stops or Research click events. |
| All navigation surfaces | Repeat populated and empty cases on Home and Myth Busters in the desktop header and expanded mobile menu. Check every footer, including Privacy Policy and Terms of Service. Expect exactly one Research link per applicable navigation area when populated and zero otherwise. Check the legal Back-to-Home header remains unchanged. |
| Data fidelity | Render a full record, a title-only record and a blank-title record. Exactly two cards appear in backend order. Compare their titles and supplied fields against the payload, including punctuation and an ampersand. No raw template markers, empty badges, metadata labels or empty bottom dividers appear. |
| Publication links | Valid absolute HTTP(S) URLs produce one **View** link with the book icon, a descriptive accessible name, visible keyboard focus, a new tab and `rel="noopener noreferrer"`. Empty, relative, unresolved and non-HTTP(S) URLs produce no link. Clicking a valid link emits one `research_publication_click` with its publication title. |
| Layout and theme | Test one, two, three and five publications, including a long title and journal. Above 1100px expect two equal-height cards per row. A single publication aligns left. With three or more publications, centre an unpaired final card. From 1100px down expect one per row. Inspect the opaque surface, 46px dark book marker, year pill, journal, two-line title and divided footer with the View action aligned right. At 640px and below the marker disappears, the padding is 20px and the footer stacks left. Use the browser check below. Check contrast and focus with optional imagery disabled. |
| Navigation | Activate **Research** on Home and from each secondary page. Verify the same doctor’s heading after Contact clears the sticky header and mobile action strip. Check menu closure, keyboard focus, and exactly one `nav_link_click` or `footer_nav_link_click` with label `Research` per activation. Repeat with another doctor’s slug. |

### YouTube videos

**Single-card sizing.** Compare the non-param preview and the rendered `-param` page with the same video, caption and viewport. Their card and poster dimensions should match within 2 CSS pixels. Repeat with three videos. The first card must keep its width. Check both sides of the 640px and 1100px breakpoints. A lone card should sit at the left edge of the full-width list below the heading. Check for overrides in the practice stylesheet as well as the shared component.

Test the [source example](AGENTS.md#a7b-youtube-videos) and the [rendered doctor video template](parameterization.md#5f-youtube-videos). Count visible cards after initialization, in backend order. An inert `<template>` in each card holds its iframe until the user activates the poster. Compare the caption, poster and control with this rendered card example.

<details>
<summary>Expected HTML of one playable YouTube card before activation</summary>

```html
<li class="video-widget" data-video-id="_sd3OiqAAVI">
  <div class="video-screen">
    <template class="video-embed">
      <iframe src="https://www.youtube-nocookie.com/embed/_sd3OiqAAVI?autoplay=1&amp;controls=1&amp;fs=1&amp;playsinline=1"
              title="How the heart works"
              loading="lazy"
              style="width:100%; aspect-ratio:16/9; border:0;"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen></iframe>
    </template>
    <a class="video-poster" href="https://www.youtube.com/watch?v=_sd3OiqAAVI" aria-label="Watch Video — How the heart works" data-ga-label="How the heart works" target="_blank" rel="noopener noreferrer" data-ga-event="youtube_video_click">
      <img class="video-thumbnail" src="https://i.ytimg.com/vi/_sd3OiqAAVI/mqdefault.jpg" alt="" width="320" height="180" loading="lazy">
      <img class="video-logo" src="assets/youtube-play.svg" alt="" width="160" height="110">
    </a>
  </div>
  <div class="video-caption">
    <small class="video-date">25 March 2026</small>
    <h3>How the heart works</h3>
    <p class="video-description">Follow the path of blood through the heart in this British Heart Foundation animation.</p>
  </div>
</li>
```

</details>

| Playable videos | Expected result |
|---|---|
| 0 | `document.querySelector('#heart-videos')` returns `null`. Test a missing or false flag with a populated list, and a true flag with a missing list, an empty list or only unusable records. Repeat with a channel URL present. |
| 1–3 | All cards are visible. The toggle is hidden and outside the tab order. |
| 4–6 | Exactly three cards are visible initially. **View more** reveals the remaining one to three cards in order. **View less** restores the first three. Repeat the cycle and check for duplicates. |
| Mixed or excess input | Place an invalid record among the first three and confirm the next playable card takes its place. The A.7b reference handles an oversized fixture by keeping the first six playable records. |

- **Layout.** Inspect the section at 1440px, 768px, 390px and 320px with both even and odd video counts. Expect three, two and one card per row at desktop (>1100px), tablet (641–1100px) and phone (≤640px). A single video and even visible counts align left. Odd counts of three or more centre the final row. Verify both states after expanding and collapsing the list. Check the 16:9 full-bleed poster, centred red play mark (48–64px), 12px × 16px caption padding, date when supplied and two-line title and description. Expand and collapse with the keyboard and check for horizontal page scrolling.
- **Controls and accessibility.** Use Tab and Enter on a poster and Enter or Space on the toggle. Check its accessible name, `aria-controls` and `aria-expanded`. Expansion moves focus to the fourth poster. Initially and after collapse, extra cards are absent from the tab order.
- **Player and analytics.** On HTTP(S), confirm there are no live video iframes before activation. Activate a poster and check that one titled YouTube iframe replaces it. Starting another restores the previous poster. Collapse while an extra card is playing and confirm its iframe is removed. Check that one `youtube_video_click` with the video title fires per poster activation. On a served site with an embeddable video, check playback, sound and fullscreen. In a local-file preview or with a modified click, check the watch-link destination.
- **Optional fields.** Check the supplied channel, a missing or disabled channel and an invalid channel URL. Only the valid, enabled link displays **Visit YT Channel**. Exercise ID-only, embed-only and watch-only records, missing or broken thumbnails, and empty dates and descriptions. Confirm readable labels and no raw template markers or console exceptions.

#### Browser check for both card layouts

Use a source fixture and a rendered template with three titled publications and five playable videos. Repeat with two publications and four videos, then with a single publication and a single video. Include a long title in each section. After fonts and images load, paste this into the browser console at 1440px, 768px, 600px, 390px and 320px. At 600px the capped video card width makes left and centre placement visible in the single-column layout. Run it with the videos collapsed and again after **View more**. Capture each section for visual review. Then test playback and keyboard behaviour using the checks above.

```js
(() => {
  // Use one of the populated fixtures described above. Run before starting a player.
  const papers = [...document.querySelectorAll('.research-list .research-card')].filter(card => card.getClientRects().length);
  const videos = [...document.querySelectorAll('#heart-videos .video-widget')];
  const visible = videos.filter(card => card.getClientRects().length);
  const expanded = document.querySelector('.video-toggle')?.getAttribute('aria-expanded') === 'true';
  const rect = el => el.getBoundingClientRect();
  const same = (a, b) => Math.abs(a - b) < 2;
  const rowCount = cards => cards.filter(el => same(rect(el).top, rect(cards[0]).top)).length;
  const alignedLastRow = (cards, list) => {
    const last = rect(cards.at(-1));
    const first = rect(cards.find(el => same(rect(el).top, last.top)));
    return cards.length === 1 || cards.length % 2 === 0 ? same(first.left, rect(list).left) : same(first.left + last.right, rect(list).left + rect(list).right);
  };
  const check = (ok, message) => { if (!ok) throw new Error(message); };
  const phone = matchMedia('(max-width: 640px)').matches;
  const desktop = !matchMedia('(max-width: 1100px)').matches;
  check((papers.length === 3 && videos.length === 5) || (papers.length === 2 && videos.length === 4) || (papers.length === 1 && videos.length === 1), 'Load a card alignment fixture');
  check(visible.length === (expanded ? videos.length : Math.min(3, videos.length)), 'Visible video count');
  check(rowCount(papers) === Math.min(papers.length, desktop ? 2 : 1), 'Publication columns');
  check(papers.every(el => same(rect(el).height, rect(papers[0]).height)), 'Publication card heights');
  check(alignedLastRow(papers, papers[0].closest('ol')), 'Last publication row alignment');
  for (const card of papers) {
    const marker = card.querySelector('.research-marker');
    check(phone ? !marker.getClientRects().length : same(rect(marker).width, 46), 'Publication marker');
    check(getComputedStyle(card.querySelector('h3')).webkitLineClamp === '2', 'Publication title clamp');
  }
  check(rowCount(visible) === Math.min(visible.length, phone ? 1 : desktop ? 3 : 2), 'Video columns');
  const list = visible[0].closest('.video-list');
  const container = list.parentElement;
  const style = getComputedStyle(container);
  const available = container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const expectedWidth = phone ? Math.min(available, 480) : desktop ? (available - 28) / 3 : (available - 14) / 2;
  check(same(rect(list).width, available), 'Video list must span its container');
  check(visible.every(card => same(rect(card).width, expectedWidth)), 'Video card must occupy one column even when alone');
  check(alignedLastRow(visible, visible[0].closest('ul')), 'Last video row alignment');
  check(!document.querySelector('#heart-videos iframe'), 'Player mounted before activation');
  for (const card of visible) {
    const screen = rect(card.querySelector('.video-screen'));
    const play = rect(card.querySelector('.video-logo'));
    check(same(screen.height, screen.width * 9 / 16), 'Poster aspect ratio');
    check(same(play.left + play.width / 2, screen.left + screen.width / 2) &&
          same(play.top + play.height / 2, screen.top + screen.height / 2), 'Play mark alignment');
    check(play.width >= 48 && play.width <= 64, 'Play mark width');
  }
  check(document.documentElement.scrollWidth <= document.documentElement.clientWidth, 'Page overflows');
  return 'Publication and video card layout passed';
})();
```

## I. GALLERY
Check that the standalone gallery and a populated template test fixture contain exactly
three images unless a different count was requested. With no valid template images, verify
the gallery, lightbox and gallery shortcuts are absent. Run the additional grid stress checks below.

13. The Gallery displays real images with meaningful alt text and accessible lightbox triggers. Check for unwanted captions or overlays. Test 4, 5, 6 and 7 images on desktop, tablet and phone. Inspect the crops and reading order, open the first and last images, navigate with the arrow keys and close with Escape. Below-the-fold images use lazy loading. In a rendered template verify the images belong to the current doctor.

## J. FAQ

### Gallery and FAQ live rendering

- Inspect the assembled parameterized homepage template before substitution, including the header and footer. Count one `{{#images}}` opening tag inside `#gallery` and one `{{#doctorfaq}}` opening tag inside `#faq`. Count tags in attributes and HTML comments too, since they reach the server renderer.
- At release, open a public doctor profile with known gallery and FAQ records. Compare the **HTML response** with the supplied records. Each valid image URL must appear in a gallery item and each complete question and answer in an FAQ item, in order. Literal `{{image}}`, `{{faqquestion}}` or `{{faqanswer}}` in those items is a failure even if a footer link has the correct data.
- In the initialized page, verify the counts and content again, open a gallery image and expand an FAQ answer. Check each homepage footer shortcut against its own section. Repeat with gallery-only, FAQ-only and empty data in the rendered fixtures. Inspect the desktop header and the expanded mobile menu for unintended About, Gallery or FAQ links.

14. Check the standalone demo’s specialty FAQs against AGENTS.md §39. For a parameterized site, render the following fixtures and inspect the DOM after initialization.

    | Supplied data | Expected result |
    |---|---|
    | Missing or false `hasdoctorfaq`, including false with a populated list | No `#faq` section or FAQ navigation shortcut. |
    | True flag with missing or empty `doctorfaq`, or only blank or incomplete pairs | No FAQ section, heading, empty space, or fallback questions. |
    | One complete pair | Exactly one card showing the supplied question and answer. |
    | Multiple pairs mixed with incomplete rows | Only complete pairs appear, in backend order. Include an ampersand and literal HTML in a field and confirm they render as text. |

    With cards present, check that the first valid question starts open. Click another question and test Enter and Space. Only one answer can be open at a time, and the button’s `aria-expanded`, its controlled panel and the visible answer agree. Check long answers on mobile. Any FAQ shortcuts must land on the rendered section.

# PART 1 (continued): MODAL, FOOTER, CHATBOT AND LEGAL PAGES

## K. APPOINTMENT MODAL & BOOKING FORM
15. An "i" info icon sits next to the Online Consultation toggle.
16. Hovering or focusing the icon shows a tooltip with the exact text from AGENTS.md §37 ("Online
    consultations are governed by the Telemedicine Practice Guidelines, 2020. They are not for
    emergencies, and the doctor may advise an in-person visit where an examination is needed."). It
    must also work on keyboard focus and on tap for mobile.
17. Ticking the consent checkbox opens a "Patient Consent & Data Privacy" panel inside the modal.
    The patient must scroll to the bottom before the "I agree" button enables. Clicking it closes
    the panel and leaves the checkbox ticked. Closing without agreeing leaves the checkbox unticked.
    Compare the markup with AGENTS.md Appendix A.10 and the JS with the booking-modal IIFE in
    AGENTS.md Appendix A.18 (C).
18. The primary brand colour is reserved for primary actions only (e.g. Submit/Review). The toggle,
    upload button, close button and secondary controls use neutral or outline styles.
19. The text "Try the appointment form. This is a sample clinic; your request stays in this browser
    and is not sent." is absent (grep for "sample clinic" and "not sent").
20. The consent label text is exactly as in AGENTS.md §11, with the correct doctor name.
21. The phone input uses intl-tel-input v29.2.2 via the jsDelivr CDN, `initialCountry: "in"`, and
    `iti.isValidNumber()` gated on `phoneUtilsReady`. Invalid and empty numbers show an error.
22. The full name field accepts only letters, spaces, apostrophes and hyphens, and is sanitised
    live on input.
23. The date picker blocks past dates. Required fields are validated. File upload accepts
    PDF/JPG/PNG up to 5MB and shows a friendly error otherwise.
24. Toggling Clinic visit / Online consultation updates form state and labels. The submit flow works
    end to end (review step → confirmation). Escape and backdrop click close the modal, focus is
    trapped inside, and focus returns to the trigger on close. The body doesn't scroll behind the
    modal.
    - On a profile with both modes enabled, open the dialog on the home and Myth Busters pages of the source and rendered `-param` site. At phone, tablet and desktop widths, switch in both directions. Visible rows should brighten smoothly from top to bottom while the form stays in place. The initial open and a click on the selected tab should leave the rows at rest.
    - Type a name, select an available date and time, then switch modes. The name should persist and the date and time selections should clear. Switch back before the reveal finishes and check for flicker. Click × during the reveal and verify the dialog closes and focus returns to the booking trigger.
    - With reduced motion enabled, switch modes and check that every visible row immediately has full opacity. Enabling reduced motion during a reveal should also end it immediately.

    To inspect the timing, open the dialog with both modes available and run this in the browser console. It switches to the other mode and samples the animations in the same frame. With ordinary motion, expect one entry per visible group in form order, each lasting 210ms, with delays of 0ms, 24ms, 48ms and so on. With reduced motion, expect an empty table.

    ```js
    {
      const modal = document.querySelector('#bookingModal.is-open');
      modal.querySelector('[role="tab"][aria-selected="false"]').click();
      const form = modal.querySelector('#bookingForm');
      const reveals = form.getAnimations({ subtree: true })
        .filter(animation => animation.id === 'booking-row-reveal');
      console.table(reveals.map(({ effect }) => ({
        group: effect.target.querySelector('label')?.textContent.trim() || effect.target.className,
        delay: effect.getTiming().delay,
        duration: effect.getTiming().duration
      })));
    }
    ```

25. Computed-style check with `getComputedStyle`: button labels wrapped in `<span>` are white on
    coloured buttons (the global `span { color }` reset gotcha). Nested widget inputs aren't broken
    by `.booking-field input` padding. Widget dropdowns aren't collapsed by `max-width: 100%`.

## L. FOOTER
26. Check the site's footer contains the required identity, social actions, navigation, legal links, live visitor count, copyright and disclaimer.
27. Compare Home, Myth Busters, Privacy Policy and Terms of Service for the same profile.
    Verify consistent footer content, styling and available links across all four pages.
    Check static secondary links against `index.html#...` and rendered links against the
    current slug. Repeat with and without Research, Gallery and FAQ data. Their footer
    links must follow the matching home sections independently.
28. Inspect all footer groups at desktop, tablet and phone widths. Links stay reachable and distinct, long labels wrap, and the footer reflows without clipping or unintentional gaps.
28a. At each audit width check that `.footer-disclaimer` and its nested text and links compute to **11.97px** with line-height `1.5` on the home and legal pages. Footer navigation and copyright compute to **15.39px**. Verify the wording and at least 4.5:1 contrast.
29. There are no image credits for free or copyright-free images.
29a. The footer visitor counter is live (AGENTS.md §44): on **all three pages** (index,
    privacy-policy, terms-of-service) the `.footer-visitor-badge` count element has
    `id="visitorCount"`, the page ends with the inline visit-API script
    (`POST https://digidrapi.digidr.app/api/Microsite/${micrositeId}/visit`, verbatim from §44),
    and `<body data-micrositeid>` is set (`{{micrositeId}}` on param sites, the registered
    backend ID on non-param sites). A folder-only rename must preserve the existing ID.
    FAIL if any page lacks the script or the id, if the count is hard-coded
    (e.g. "500"), or if the localStorage placeholder is the only source. `style.css` must contain
    the `.footer-visitor-badge` rules.

## M. CHATBOT
30. Open the chat panel on desktop, tablet and phone. Test landscape and the visible viewport with the keyboard open. Header, avatar, messages, input, send button and disclaimer stay usable. Only the messages area scrolls as the conversation grows.
30a. **No chatbot suggestions**, on standalone or `-param` sites. Inspect the source and live
     DOM for `chatbot.suggestions`, `.chatbot-suggestions`, `#chatbotSuggestions`, suggestion
     wrappers, quick-reply chips and their arrows. FAIL any created/injected suggestion UI
     or empty reserved suggestion band. Repeat after opening the chat and sending a message.
     Unused legacy variables in the shared backend script do not require suggestion UI.
31. The footer note reads exactly: "Informational only, not medical advice." then a line break, then
    "Consult your doctor." (two lines).
32. The launcher opens and closes the panel, and typed-message replies are on-topic for
    this specialty. Input and send button work with Enter. The panel scrolls to the latest message,
    has a close button, and is keyboard accessible (aria-label, `aria-live` on the message area).
33. Chatbot replies contain no leftover text from the source template and no real medical advice. They point to
    booking or "consult your doctor".

## N. PRIVACY POLICY & TERMS OF SERVICE
34. The body content of both pages is identical to the text in AGENTS.md §41 (repeated in the
    Appendix below), with only the doctor name, clinic and contact details swapped. Diff against the
    Appendix text and list any differences that aren't doctor-specific data.
35. A visible Back button or link exists on both pages (to index.html), styled as in AGENTS.md
    Appendix A.12 (`.blog-detail-back-link`).

---

# PART 2: SITE-WIDE CHECKS

## O. PROJECT STRUCTURE & COMPLETENESS
36. The folder contains index.html, myth-busters.html, privacy-policy.html, terms-of-service.html,
    robots.txt, sitemap.xml, llms.txt, styles/style.css, script/index.js and assets/, plus the
    shared component files in AGENTS.md §20. Include styles/profile-qr.css, script/profile-share.js, script/profile-qr.js, styles/gastro-myths.css,
    script/myths-invitation.js and the appropriate specialty's deck bundle for Myth Busters.
    Keep component CSS/JS in their documented files. Keep the source-only QR preview helper out of hosted builds. No inline page layout styles and no inline
    scripts, apart from the existing documented analytics and shared integration snippets.
37. Check the page against the §21 inventory and the site's chosen reading order. Each required section is present and each data field renders in its owning section. Check optional modules against their flags, all anchor destinations and keyboard reading order.
38. robots.txt, sitemap.xml and llms.txt follow AGENTS.md §29 and Appendix A.15. URLs and doctor
    details match this microsite, with no leftover text from the source template or another specialty.
39. Inspect every full header in the source and `-param` files, including Myth Busters. Verify that the Blog anchor and its analytics attributes remain inside an HTML comment between Mythbuster and Dr Login. On both the static and rendered pages, confirm that the desktop header and open mobile menu contain no Blog link in the DOM, accessibility tree or keyboard tab order.
40. No leftover strings from the source template. grep for its doctor name(s) and specialty wording
    (for example "ENT" when the source was an ENT site), "Lorem", "TODO", "example.com", "[Doctor",
    "[Insert" (outside the legal-page placeholders the doctor will fill) and any `{{ }}` template tags.

## P. CONTENT ACCURACY & SPECIALTY FIT
41. All copy, services, FAQs, static specialty sections, chatbot replies and alt text match this doctor's
    specialty. Check gender, pronouns (use "Dr." and the correct he/she), qualifications and clinic
    details for consistency across hero, about, footer, legal pages, modal consent label, chatbot
    and meta tags.
42. There are no medical claims such as guaranteed cures, and no unverifiable "20+ years" claims
    outside h1, paragraphs, list items and the footer. Sub-headings, badges and kickers stay generic.
42a. No "trust" wording anywhere (AGENTS.md §42): run
    `grep -inE "trust|reliab|dependab|rely on|count on" index.html privacy-policy.html terms-of-service.html llms.txt`.
    Any hit in page text, `<title>`, meta/Open Graph tags, alt text, JSON-LD, the chatbot welcome
    text or the legal pages is a FAIL (trust, trusted, trusting, trustworthy, entrust, reliable,
    reliability, dependable, rely on, count on). Hits inside code comments, class names or URLs are
    not page text and don't count. The Privacy Policy line is "Service providers, including DigiDr…",
    not "Trusted service providers".
42b. **No “Trusted Doctor” or “Verified Doctor” wording anywhere (AGENTS.md §42).** Search
    all site HTML, JS and text files case-insensitively, including hyphenated/plural forms,
    then inspect rendered text for phrases split across elements or generated dynamically.
    FAIL either label in any section/page, badge, tooltip, accessibility label, alt text,
    metadata, structured data, chatbot copy or `llms.txt`. Check standalone and `-param`
    versions, including template values and fallbacks. Remove the label or use a short
    factual specialty label; a replacement trust or verification claim is also a FAIL.
    Source scan: `rg -n -i '(trusted|verified)[\s-]+doctors?\b' <PATH> -g '*.html' -g '*.js' -g '*.txt'`.

## Q. BRANDING, COLOUR & LAYOUT (AGENTS.md §1.1, §2, §6, §11, §15)
43. Review the full page for a unique, luxurious, ultra-premium appearance with considered, somewhat unorthodox composition and professional clarity. Run D1–D6 below; working functionality alone does not establish a design pass. Identify where the site's colour choices complement the imagery, distinguish a section or draw attention to a patient action. A colourful treatment is welcome where it serves that purpose. Check the neutral, brand and accent roles in §1.1–§1.2, including the 60/30/10 balance and small icon accents.
44. Every text/background pair meets WCAG AA 4.5:1, including text on coloured surfaces, buttons,
    badges, the footer and the chatbot. Compute the ratios and list the lowest three.
44a. **Rendered dynamic-content contrast regression check (mandatory).** Check source and
    populated `-param` pages at 375px, 768px and 1440px. For every dark, coloured, glass or
    image-backed text panel, inspect the actual text nodes and their computed foreground
    against the effective background, including inherited colours, transparency and overlays.
    A passing palette-token calculation or one white introductory paragraph is insufficient.
    In About, exercise a long biography with multiple paragraphs, direct text nodes, nested
    `div`/`span` wrappers, `strong`/`em`, lists and links. Where the publisher supports sanitized
    rich text, include its normal exported markup and hardcoded foreground/background styles;
    otherwise retain escaped text and simulate wrappers only in the browser QA fixture.
    Do not enable unescaped HTML merely to pass this check. Open **Read More**, inspect the
    middle and final paragraphs, then collapse it and check again. All visible normal text
    must meet 4.5:1, including links in hover/focus states. Run axe plus computed-colour checks
    and visually inspect screenshots; record any untestable image/gradient pairing for manual
    review instead of counting it as a pass. Record viewport, content state, failing selector
    or text node, foreground, effective background and ratio. Fail dark-on-dark, light-on-light,
    mixed-contrast paragraphs, or a source/template mismatch, and add a regression fixture
    before marking the issue fixed. Repeat for populated credentials, registration, services,
    contact and footer values when their owning surfaces are changed.
45. Inspect spacing **within and between sections** at every audit width. In the screenshots, follow a heading to its content, a label to its value and the last visible item of one section to the next heading. Flag excessive gaps that detach related elements or leave an unexplained empty band. Pay particular attention where adjacent sections both add padding, columns stack on mobile or an optional section is hidden. Keep intentional breathing room around focal points and enough space to tap controls. For each failure, record the two elements or sections, the viewport and the screenshot, then visually recheck the fix.
46. Check long text at small and large widths for comfortable reading length, natural wrapping and unobscured links.
47. **Verify the standard responsive font sizes.** Compare each text role with [AGENTS.md §0.2](AGENTS.md#02-typography-size-reference-all-font-sizes-in-one-place) at the six audit widths. Check both source and rendered `-param` pages. For a fluid role, evaluate the formula at that viewport width. At a type breakpoint, also check the widths immediately to either side. The reference is [microsite-aditya-ruia](microsite-aditya-ruia/index.html).

    Read `getComputedStyle(element).fontSize` at 100% browser zoom. Record the page, component, viewport, expected and actual CSS pixels, and pass/fail in the verification report. Compare unrounded values with a 0.01px tolerance for browser rounding. Pair the measurements with a visual inspection of the same state.

    | Representative role | At 375px | At 768px | At 1440px |
    |---|---:|---:|---:|
    | Hero doctor name | 37.62 | 47.0592 | 61.56 |
    | Main section heading | 26.505 | 32.49 | 32.49 |
    | Body, navigation links, profile-image badges | 15.39 | 15.39 | 15.39 |
    | Hero kicker above the doctor's name | 12.825 | 13.68 | 13.68 |
    | Ordinary section kickers | 15.39 | 15.39 | 15.39 |
    | Publication title | 17.955 | 18.81 | 18.81 |
    | YouTube card title | 18 | 18 | 22 |
    | Booking input and chatbot input | 13.68 | 13.68 | 13.68 |
    | Legal content subheading | 16.245 | 16.245 | 18.81 |
    | Bottom footer disclaimer | 11.97 | 11.97 | 11.97 |

    Inspect a biography, service description, open FAQ answer and legal paragraph on the source and rendered template. Each ordinary passage should compute to weight 500. Confirm the body font's 500 face loads from the CDN, inline emphasis is distinguishable, and longer paragraphs wrap without clipping.

    Cover the header and footer, hero specialty and stats, CTA labels, cards and FAQs, populated optional sections, booking validation, consent, confirmation, open chatbot and legal pages. Inspect wrapping, clipping, legibility and tap targets with the practice's own fonts. Flag an unscaled or double-scaled role even if the root declares the correct multiplier.
48. Card h3/h4 headings are visibly bolder and larger than the card body text everywhere (services,
    static specialty sections, contact). No card is nested inside another card.
49. Cards, hover states and focus states are consistent. Focus rings are visible, and animations
    respect `prefers-reduced-motion`.

### Design originality and finish

Use these checks for item 43. Record PASS, FAIL or **UNVERIFIED (needs browser)**
with concrete observations and screenshot paths. Inspect the hero and at least
two later sections in matched desktop and phone views; also review the complete
page at the six required widths. A code diff or a description of intent is not
visual evidence.

| Item | Acceptance evidence |
|---|---|
| D1 — Design direction and research | The report names the practice and audience, mood, composition, palette roles, portrait treatment, one or two distinctive decisions and phone adaptation. Record live reference URLs, dates viewed and ideas adapted. The rendered result visibly implements the brief. |
| D2 — Distinct composition | Name the closest existing variant and compare matched screenshots of its hero and two later sections. Record at least three structural differences, one per compared section, explaining the changed arrangement or relationship of elements. Colour, font, photo, copy and radius changes do not count; a mirrored hero alone does not count. If no comparable microsite exists, document the repository search and compare with the chosen layout references. Preserve the shared components identified above. |
| D3 — Luxurious finish throughout | Inspect image resolution and crops, deliberate proportions, alignment, spacing, text wrapping, surfaces, borders and restrained motion. The portrait is prominent; later sections and the footer are as carefully composed as the hero. Flag accidental gaps, repetitive card stacks, decorative clutter, inconsistent details and weak visual hierarchy. Verify the prescribed type sizes and contrast separately under items 44 and 47. |
| D4 — Unorthodox yet professional | Identify one or two intentional unconventional decisions in the screenshots and explain how they support the practice's identity or content. Check that patients can immediately identify the doctor, read the services, find contact details and book. Fail hidden actions, confusing reading order, obscured information or novelty that impairs keyboard, touch or reduced-motion use. |
| D5 — Mobile composition | Compare the desktop idea with tablet and phone views. Its distinctive alignment, portrait treatment, rhythm or details remain recognisable after reflow. Check purposeful spacing, natural reading order, readable content and accessible actions in long-content and open-overlay states. A polished desktop with an unresolved mobile layout fails. |
| D6 — Coherent practice identity | Follow the palette, imagery and visual details through the home page, legal pages and secondary-page shells. Verify that the rendered `-param` version matches its source with real data and documented fallbacks. Keep the Myth Busters layout and required publication/video structures intact while applying the site's permitted theming. |
| D7 — Kicker icons and styling | Inspect every kicker in the standalone and rendered `-param` pages at all six required widths. Record each label, its icon and its visual treatment. Apply the [kicker checks below](#kicker-icons-and-styling) and recheck any fixes. |

For D2, include a compact comparison table:

| Compared section | Reference site and screenshot | New site and screenshot | Structural difference and purpose |
|---|---|---|---|
| Hero | Record path and viewport | Record path and viewport | Explain portrait/profile/stat relationships |
| Later section 1 — name it | Record path and viewport | Record path and viewport | Explain content grouping or composition |
| Later section 2 — name it | Record path and viewport | Record path and viewport | Explain content grouping or composition |

Repeat the comparison for desktop and phone. A failed D check requires a fix and
visual recheck before declaring a new design complete. On maintenance-only tasks,
record the limited scope and assess the affected surfaces; do not trigger a
whole-site redesign to satisfy this comparison.

#### Kicker icons and styling

- Look for the short label above or beside each heading, regardless of its CSS class. Include the hero, custom sections, secondary pages and optional sections with populated data. When a section is omitted, its kicker should disappear with it.
- Give every kicker a small, relevant icon beside the text. A decorative dot or line alone fails this check. Confirm the icon actually renders, including where a section stylesheet might hide it. Hide decorative icons from assistive technology with `aria-hidden="true"` and keep the label readable on its own.
- Give the icon and label a subtle treatment that fits the practice, such as a lightly tinted pill, a fine outlined capsule or a small icon tile beside a label with a short rule. Keep the heading dominant and make the label visually distinct from buttons.
- Check icon alignment, padding, spacing and long labels on light, dark and photographic backgrounds. Allow wrapping without clipping, shrinking the icon or separating it from the first line. Keep the prescribed kicker sizes in item 47, text contrast of at least 4.5:1 and icon contrast per item 57a.
- Record missing, hidden or broken icons and plain, undifferentiated labels as **FAIL**. Fix both versions and inspect the affected widths again. Link the corrected screenshots in the report.

## R. RESPONSIVENESS & STRESS TESTS
50. Visually inspect the pages at all six widths in the visual evidence requirement above. Use screenshots to check portrait prominence, reading order, wrapping, cropping, overlap and clipping. Also measure horizontal overflow. A `scrollWidth` check alone cannot establish a visual pass.
51. Stress test: set a very long doctor name (50+ characters), a long specialty/qualification
    string, a long address and a long email. Nothing overflows, nothing is cut off, cards grow.
52. The mobile menu, modals (booking and consent), chatbot, carousel and footer all work and look
    right at 320px and 375px, and tap targets are at least 44px.
53. Images are optimised: width/height or aspect ratio set, below-the-fold images use
    `loading="lazy"`, the hero image is eager. No image is over about 500KB, and none is a
    placeholder.
53a. **People-in-images rule (AGENTS.md §17).** Visually inspect every new/generated or
     selected image, including hero backgrounds, About, static specialty sections, gallery and banners,
     and verify the same assets in the `-param` copy. Only the doctor's portrait may include
     an adult, and it must show only that doctor. Pediatrician sites may additionally use
     children-only images; no parents, caregivers, staff or other adults may appear in them.
     Every remaining image must be people-free. Check generation prompts as well as the
     actual pixels. FAIL each noncompliant image with its path and section; if an image cannot
     be inspected, mark it UNVERIFIED instead of inferring compliance from its filename/alt text.

## S. ANALYTICS VERIFICATION: GOOGLE ANALYTICS (GA4) + MICROSOFT CLARITY

Reference for analytics: AGENTS.md §40 and Appendix A.14 (`script/analytics.js`), the
`data-ga-event` attributes listed in S2, and the consent/booking/upload calls in the booking-modal
IIFE (AGENTS.md Appendix A.18 (C)).

**S1. Setup on every page, including Myth Busters when present**
- The GA4 gtag.js snippet is in `<head>` and loads exactly once per page, with a Measurement ID
  that belongs to this microsite. A leftover `G-XXXXXXXXXX` is a FAIL unless the build is still a
  template.
- `script/analytics.js` is loaded before `script/index.js` on every page that uses events.
  `window.trackEvent(name, params)` sends `gtag("event", ...)` with `page_path` and also
  `clarity("event", name)`. Both calls are guarded with `typeof ... === "function"`.
- A delegated click listener reads `data-ga-event` (and an optional `data-ga-label`, falling back to
  `aria-label`, then the first 60 characters of the text).
- Clarity: the snippet is copied verbatim from AGENTS.md §27, with project ID `ymqvcvdc4v` only, on
  every page. The `microsite` tag matches the slug and the `specialty` tag comes from the canonical
  §20 table, set right after the snippet. No new per-site Clarity ID.
- No page loads GA4 or Clarity twice, and there are no console errors if an ad-blocker blocks
  either script (the guards must prevent crashes).

**S2. Declarative events on the rendered page, including dynamically inserted QR controls**

| Element | `data-ga-event` | Expected count / label |
|---|---|---|
| Header nav links (Services, Contact, Research when available, Mythbuster, Dr Login) | `nav_link_click` | one per rendered link, label = link name. Zero Research events when absent. |
| Header "Book Appointment" CTA | `book_appointment_click` | label "Navbar"; every other Book CTA on the page also carries it with its own label |
| Hero social icons | `hero_social_link_click` | one per social icon (8) |
| About Read More button | `read_more_click` | 1 |
| Contact section phone link | `phone_number_click` | one in Contact when linked (count the rail separately) |
| Rail Share | `profile_share_click` | one Share control |
| Rail QR | `profile_qr_click` | one launcher when a QR URL is configured, zero otherwise |
| Card Share | `profile_qr_share` | one in the QR dialog when present |
| Card Download | `profile_qr_download` | one in the QR dialog when present |
| Rail Call | `phone_number_click` | one when enabled, with the fixed label `Call practice`; zero when disabled |
| Rail WhatsApp | `whatsapp_contact_click` | one when enabled, zero when disabled |
| Home-page Myth Busters invitation | `myth_busters_card_click` | one per CTA activation, labeled `Floating invitation` or `In-page invitation`. Dismissing the card gives zero CTA clicks. |
| Revealed myth’s evidence link | `myth_busters_source_click` | one per activation, labeled with the curated myth ID, including when the link is inside a shadow root |
| Contact email link | `email_click` | 1 |
| Booking tab: Clinic Visit | `clinic_visit_tab_click` | 1 |
| Booking tab: Online Consultation | `online_consult_tab_click` | 1 |
| Report upload button | `upload_report_click` | 1 |
| Footer link columns | `footer_nav_link_click` | one per footer nav link |
| Footer social icons | `footer_social_link_click` | one per footer social icon |

**S3. Programmatic events (fired from `script/index.js`)**

| Event | Fires when | Params |
|---|---|---|
| `consent_checkbox_click` | the consent checkbox is toggled | `checked` (true/false) |
| `consent_modal_open` | the Patient Consent & Data Privacy panel opens | none |
| `consent_scrolled_to_bottom` | the patient scrolls to the bottom of the consent text (once) | none |
| `consent_agreed` / `consent_dismissed` | the panel closes via "I Agree" / via close, backdrop or Escape | `method` (`agree_button`, `close_button`, `backdrop`, `escape_key`) and `scrolled_to_bottom` (true/false) |
| `report_uploaded` | a valid report file is chosen | none |
| `booking_submitted` | the booking form is submitted successfully | `appointment_type` (clinic/online) |

**Myth Busters.** On a rendered profile, use the same `googleanalyticsid` on the home and Myth Busters pages. Check one configuration and one automatic page view per page load. Open the floating invitation with pointer and keyboard in separate runs. On the destination page, check the following in the event stream.

| Interaction | Expected result |
|---|---|
| Move to another myth by button, keyboard or swipe | One `myth_busters_navigate` with the destination `myth_id` and one-based `myth_position`. Selecting the current myth gives zero navigation events. |
| Reveal the answer and open its source | One `myth_busters_reveal` followed by one `myth_busters_source_click` for that myth. |
| Add and remove an upvote | Two `myth_busters_vote` events for the same myth, with `vote_state` values `added` then `removed`. |
| Submit an invalid question, then save a valid one | Only the successful save emits `myth_busters_submission`. Its custom payload includes the delivery mode and excludes question text and submission IDs. |

**S4. How to verify**
1. Static: check the markup and `script/profile-qr.js` for every `data-ga-event` and `trackEvent`/`trackConsentEvent` call. Diff the list
   against the S2 and S3 tables. Report events that are missing, renamed, duplicated or misspelled. Every nav,
   social, footer and CTA element needs a `data-ga-event`, including any added or removed by this
   microsite's design. Two events have no element of their own and are easy to lose, so check
   them explicitly:
   - `booking_submitted`: the booking code only calls `window.__trackBookingSuccess?.(type)`.
     `index.js` must also define `window.__trackBookingSuccess` (AGENTS.md Appendix A.13);
     without it the event is silently never sent. FAIL if the definition is missing.
   - `consent_checkbox_click`: the consent checkbox `change` listener must call
     `window.trackEvent?.("consent_checkbox_click", { checked: … })` after its `isTrusted` guard
     (AGENTS.md Appendix A.18 (C)). FAIL if the listener only has the guard.
2. Runtime: open the page with DevTools and the Network tab filtered to `collect` (GA4), or GA
   DebugView / Tag Assistant, plus a console hook such as
   `const g = window.gtag; window.gtag = (...a) => { console.log("gtag", ...a); return g(...a); }`.
   Click or perform every action in S2 and S3 and confirm each one produces exactly one event with
   the correct name, label and `page_path` (no double-firing, no missing events). Check that
   `clarity("event", ...)` is called too, and that the Clarity tags (`microsite`, `specialty`) are
   visible in the Clarity dashboard or via `window.clarity` calls.
3. Edge cases: the "I Agree" button starts disabled, so `consent_scrolled_to_bottom` must fire once
   when it enables (no repeats on further scrolling). Closing the consent panel without agreeing
   must fire `consent_dismissed`, not `consent_agreed`. Disabled social icons (no link) must not
   fire events or navigate. Events from links that open in a new tab must still be sent.
4. Legal pages: they load analytics.js and the Clarity snippet, and clicking their links or Back
   button must not throw. Their footer links still fire the footer events if they carry the
   attributes.
5. Privacy: no event carries patient-entered data (name, phone, email, symptoms or file names).
   Params are limited to the fields listed above.

**S5. Report**
Add a table: Event | Trigger | Found in code (file:line) | Fired at runtime (yes/no) | Notes. List
events in S2/S3 that are missing here, and events here that aren't in S2/S3.

## T. SEO, ACCESSIBILITY & GLOBAL REGRESSION
54. The §22 global CSS block is present once. There is no `nowrap` on dynamic text, no fixed
    heights on cards, `min-width: 0` on flex/grid children, and `flex-wrap` on all social rows.
    Verify AA contrast and the body, disclaimer and widget sizes against item 47 on the delivered pages.
55. Each page has a unique title and meta description, a canonical URL, Open Graph/Twitter tags, a
    single h1 and a logical heading order. JSON-LD (`Physician`, AGENTS.md Appendix A.1) is present
    on index.html with correct data.
56. Accessibility: every image has alt text (decorative ones `alt=""`), every icon-only link/button
    has an aria-label, form fields have labels, the modal has `role="dialog"` and `aria-modal`,
    any skip link works, and the page is fully keyboard navigable. Run a quick
    axe/Lighthouse pass and report the scores.
57. No broken links, no missing assets, no console errors or warnings, no 404s in the network tab,
    no mixed content. External links use `rel="noopener noreferrer"` and `target="_blank"`. Internal
    links are relative.
57a. **Icon visibility (AGENTS.md §45).** On every delivered page at 1440px, 768px and 375px, every icon
    renders and is clearly visible: header, hero (profile-line, stat, social and decorative icons),
    services, static specialty sections, contact, FAQ chevrons, carousel and lightbox controls, booking
    modal (close, info "i", calendar arrows, date/select/upload icons), consent panel, footer social
    icons and visitor badge, legal Back arrow, and the chatbot (FAB logo, avatar, close, send). Check:
    - Include [every kicker](#kicker-icons-and-styling) in the visual check. Flag missing icons even when no icon element exists in the markup.
    - Each `<i>` glyph loads: Font Awesome 6.7.2 is linked on the page, the class exists in FA 6 with
      the right family (`fa-brands` / `fa-solid`), and
      `getComputedStyle(i, "::before").content` is not `"none"` or empty. No empty boxes.
    - Icon colour vs its background meets 3:1 (4.5:1 for meaning-carrying icons such as social,
      close, send, info). Compute it from `getComputedStyle(icon).color` and the background, not a
      screenshot. Watch the `span`/`a` colour-reset gotcha: an icon inheriting `--text` on a dark
      fill is a FAIL.
    - No icon is hidden (`opacity: 0`, `visibility: hidden`, `display: none`), clipped by
      `overflow: hidden`, or squashed to 0 width; icon boxes keep their specified sizes.
    - Hover and focus states keep the icon visible; disabled social icons are dimmed but visible,
      with a readable "Not Enabled" tooltip; the chatbot send icon is visible on its button.
    - **Social tooltips (hero AND footer rows):** hover/focus every disabled social icon in both
      rows. The tooltip must be one horizontal line, never a vertical letter-per-line strip.
      Verify `getComputedStyle(icon, "::after")`: `white-space` is `nowrap`, `max-width` is
      `none`, and its width is greater than its height. FAIL if any tooltip wraps (AGENTS.md
      §26 #4).
    List every failing icon with its selector, page and width.

## U. WORKSPACE HYGIENE
58. If this is a new specialty, it is added to the AGENTS.md §20 table in the same change. Folder
    naming follows `<Specialty>/microsite-<specialty>-<n>-<gender>/`, using lowercase
    `male` or `female`; the matching template ends in `-<gender>-param`. Keep any
    `-assigned` suffix after `-param`, preserve numbering, and confirm source/template
    genders agree. Follow AGENTS.md §20 for existing unnumbered names. Leave all folders
    inside `live microsites` unchanged. Check renamed paths, destination collisions,
    and file preservation; do not change backend IDs, public slugs or storage URLs.
59. No existing files were deleted without an explicit user request, and no other microsite was modified unintentionally
    (`git status` / `git diff --stat`).

---

## V. MYTH BUSTERS PAGE AND BOTTOM-ATTACHED HOME INVITATION

Apply [AGENTS.md §46](AGENTS.md#46-myth-busters-page-and-bottom-attached-home-invitation)
to every new build and every Myth Busters addition, including its rendered `-param`
counterpart. The three required deliverables are **a dedicated page with a header
navlink, a floating home-page card rooted to the bottom of the screen, and the
site's colours with the supplied Myth Busters layout preserved**. Check both pages;
an in-page invitation alone does not satisfy this requirement.

Use [Gastroenterology 23 male](Gastroenterology/microsite-gastroenterology-23-male/)
as the integration reference. Its [home page](Gastroenterology/microsite-gastroenterology-23-male/index.html),
[Myth Busters page](Gastroenterology/microsite-gastroenterology-23-male/myth-busters.html),
[stylesheet](Gastroenterology/microsite-gastroenterology-23-male/styles/gastro-myths.css),
[invitation script](Gastroenterology/microsite-gastroenterology-23-male/script/myths-invitation.js)
and [deck bundle](Gastroenterology/microsite-gastroenterology-23-male/script/digidr-gastroenterology-myths.js)
are the source. [AGENTS.md Appendix A.20](AGENTS.md#a20-myth-busters-integration-46)
stores the complete integration code. Use the destination specialty's approved
catalogue and bundle when the practice is not Gastroenterology.

| Item | Acceptance check |
|---|---|
| MB1 — Page and navigation | `myth-busters.html` exists and loads without missing assets or console errors. **Mythbuster** appears before Dr Login in desktop and mobile navigation, immediately after Research when present or Contact otherwise. Home header, invitation and footer open the same practice’s page. Its header link has `aria-current="page"`. Back to profile and home-section links return to the correct home page or anchor. |
| MB2 — Source and template | The source uses `myth-busters.html`; the rendered template resolves `/{{slug}}/myth-busters` and `{{path}}` assets correctly. No reference doctor, raw placeholder or hardcoded unrelated slug remains. Widget `storage-key` is unique to this practice, using `{{slug}}` in the template. |
| MB3 — Home card and trigger | Exactly one `.myths-peek` exists on `index.html`, outside its sections and initially `hidden`. It appears after the hero passes under the sticky header, hides when returning to the hero and recalculates when the header resizes. It is absent on the Myth Busters and legal pages. |
| MB4 — Rooted bottom edge | At rest, during and after hover/focus, the visible card reaches the viewport bottom with no strip of page showing beneath it. Preserve negative `bottom` plus compensating padding, square bottom corners, safe-area spacing and mobile rules. Run the measurement helper below after the arrival animation settles; also inspect a screenshot. |
| MB5 — Dismissal and keyboard | The CTA works with pointer and Enter; its stretched hit area does not intercept the separate 44px dismiss button. Tab focus is visible. Dismiss hides the card without navigating or emitting `myth_busters_card_click`; scrolling and header resizing do not bring it back during that page view. Reload restores the normal trigger. |
| MB6 — Mobile and overlays | At 320, 375, 768, 1024, 1440 and 1900px, plus a short landscape phone, inspect both pages. The compact card, title, arrow and close control remain usable; the chatbot stays separately reachable, including with its expanded label at ≤400px. The invitation is hidden while booking, consent, chat, gallery, confirmation or mobile navigation is open. Reduced motion disables its animation and lift transition. |
| MB7 — Colours, unchanged layout | Compare the destination deck with the approved reference at the same viewport and content state. Preserve its columns, card dimensions, spacing, typography, responsive transitions and control order. Inspect shadow-root styles: brand, accent, surfaces, borders and ink use the destination site's tokens, with no leftover reference palette. Check text contrast in default, hover, focus and disabled states. The existing home-page sections keep their layout. |
| MB8 — Deck interactions and content | Browse the complete specialty catalogue in order; reveal answers, follow evidence links and exercise navigation, tabs, votes, motion controls and the question form with keyboard and pointer. Check persistence after reload and isolation between two practice storage keys. Check the supported local/live mode and failure feedback without inventing a backend connection. Displayed counts, titles and metadata match the actual catalogue. |
| MB9 — Shared services | Match this practice's header, quick-action rail, footer, booking/consent flow, chatbot, visitor counter, identity and endpoints. There is one chatbot mount. Check the widget's main heading and no-JavaScript fallback, unique metadata/canonical URL and discovery-file entry. |
| MB10 — Analytics and privacy | Run section S: one page-view configuration; header `nav_link_click`, invitation `myth_busters_card_click` with `Floating invitation`, footer `footer_nav_link_click`, and the deck's navigate/reveal/source/vote/submission events. Preserve `data-clarity-mask="true"`; question text and other private input do not enter analytics payloads. Dismissal emits no invitation event. |

**Reference code to check against.** These excerpts come from Gastroenterology 23
male; the storage key is the only placeholder below. They identify required hooks
and bottom-attachment geometry, not a replacement for the full implementation in
Appendix A.20. Inspect the full mobile and overlay rules too.

```html
<!-- Header; add aria-current="page" on the destination -->
<a href="myth-busters.html" data-ga-event="nav_link_click" data-ga-label="Mythbuster">Mythbuster</a>
<!-- Home invitation CTA, inside the complete .myths-peek aside -->
<a class="myths-peek-link" href="myth-busters.html" data-ga-event="myth_busters_card_click" data-ga-label="Floating invitation">
  <span class="myths-peek-title"><span class="myths-peek-verb">Explore </span>Myth Busters</span>
  <span class="myths-peek-action">Flip a card</span>
</a>
<!-- Dedicated page, inside .myths-page -->
<digidr-gastroenterology-myths storage-key="[practice-slug]" data-clarity-mask="true"></digidr-gastroenterology-myths>
```

```css
/* Excerpt: retain the complete stylesheet from Appendix A.20. */
.myths-peek {
  --peek-bottom-padding: calc(12px + env(safe-area-inset-bottom));
  --peek-hover-lift: 32px;
  position: fixed;
  z-index: 90;
  bottom: calc(0px - var(--peek-hover-lift));
  padding: 20px 15px calc(var(--peek-bottom-padding) + var(--peek-hover-lift));
  border-bottom: 0;
  border-radius: 18px 18px 0 0;
  background: var(--brand);
  color: white;
}
.myths-peek[hidden] { display: none; }
.myths-peek:has(:focus-visible) { bottom: 0; }
@media (hover: hover) and (pointer: fine) {
  .myths-peek:hover { bottom: 0; }
}
@media (max-width: 640px) {
  .myths-peek {
    --peek-bottom-padding: env(safe-area-inset-bottom);
    --peek-hover-lift: 16px;
    padding: 0 0 calc(var(--peek-bottom-padding) + var(--peek-hover-lift));
    border-radius: 16px 16px 0 0;
  }
}
```

The deck's shadow-root theme uses the host site's tokens; these internal mixes
must retain the same layout declarations around them:

```css
:host {
  --myth-wash: color-mix(in srgb, var(--brand-light) 44%, var(--surface));
  --myth-highlight: color-mix(in srgb, var(--accent) 32%, var(--surface));
  --myth-accent-wash: color-mix(in srgb, var(--accent) 7%, var(--surface));
  --myth-accent-border: color-mix(in srgb, var(--accent) 40%, var(--surface));
  background: var(--bg);
  color: var(--text);
}
```

**Browser measurement helper for MB4.** On the home page, scroll past the hero,
close overlays and let the arrival animation finish. Run this in the browser
console at rest and again with hover/keyboard focus active. The padded base may
extend below the viewport; it must never end above it. This helper checks only
the card's geometry, not the other acceptance cases or visual quality.

```js
(() => {
  const card = document.querySelector('.myths-peek');
  if (!card) throw new Error('Missing home-page Myth Busters invitation');
  const css = getComputedStyle(card);
  const rect = card.getBoundingClientRect();
  const visible = !card.hidden && css.display !== 'none' &&
    css.visibility === 'visible' && Number(css.opacity) > 0 &&
    rect.width > 0 && rect.height > 0 && rect.top < innerHeight && rect.bottom > 0;
  const result = {
    visible,
    fixed: css.position === 'fixed',
    bottomGapPx: Math.max(0, innerHeight - rect.bottom),
    withinViewportWidth: rect.left >= -1 && rect.right <= innerWidth + 1,
    squareBottomCorners: parseFloat(css.borderBottomLeftRadius) === 0 &&
      parseFloat(css.borderBottomRightRadius) === 0
  };
  console.table(result);
  if (!result.visible || !result.fixed || result.bottomGapPx > 1 ||
      !result.withinViewportWidth || !result.squareBottomCorners) {
    throw new Error('Myth Busters bottom-attachment check failed');
  }
  return result;
})();
```

Record screenshot paths for the unchanged deck layout on desktop/tablet/phone,
the home invitation at rest and on hover/focus, mobile chatbot coexistence, and an
open overlay with the invitation hidden. Record browser, viewport, source/template
fixture, routes, palette/contrast evidence and MB1–MB10 results. Mark untested
runtime cases **UNVERIFIED (needs browser)**.

---

## OUTPUT

Begin each site's report with its [decision before advancing](#decision-before-advancing), unresolved build checks and separate release status. Preserve the evidence for each pair when summarising a batch.

Give the results table (Item | Status | Evidence | Fix applied), the item 47 computed font-size comparison, the design brief, reference links, D1–D6 results and structural comparison table, and the screenshot evidence by page, viewport and state. Identify the fixes that were visually rechecked. List missing evidence and unverified views separately. For a maintenance-only task, state which design checks were outside its scope.

---

## APPENDIX: REFERENCE TEXT FOR THE LEGAL PAGES (items 34 and 35)

This is the exact legal text from AGENTS.md §41. Compare the generated pages against it word for
word. Allowed differences: replace `[Doctor/Clinic Name]` with the doctor's name, fill in the contact
card (email, phone, address), and in Privacy Policy section 1 replace `[Qualifications]`,
`[Registration No.]` and `[Council]` with this doctor's own details. "Effective Date" stays as
`[Insert Date]` unless told otherwise. Anything else that differs is a FAIL.

Both pages share this structure: a "Back to Home" link (arrow icon, links to `index.html`), the
small label "Legal Information", the h1 title, a lead sentence, the effective date line, then the
body. Headings are h2 and lists use the `legal-list` class. The contact section uses a
`legal-contact-card`.

### Appendix A: Privacy Policy

**Title (h1):** Privacy Policy

**Lead:** We respect patient privacy and handle personal information with care, transparency, and
appropriate safeguards.

**Effective Date:** [Insert Date]

This Privacy Policy explains how personal information is collected, used, stored, and protected when
you use this website and its consultation and appointment services.

**1) Who We Are**

This is the personal microsite of **[Doctor/Clinic Name]**, [Qualifications], Registration No.
[Registration No.], [Council]. It is hosted on technology provided by DigiDr (digidr.app).

[Doctor/Clinic Name] decides why and how your details are used for your consultation and is the Data
Fiduciary under the Digital Personal Data Protection Act, 2023 ("DPDP Act"). DigiDr provides the
technology and handles your details only on the doctor's instructions. DigiDr is not a healthcare
provider.

**2) Information We Collect**

We may collect the following categories of information:
- Contact details (name, email, phone number)
- Appointment details (preferred date and time, reason for visit)
- Documents you upload through forms (for example, reports and prescriptions)
- Website usage data (browser type, pages viewed, device and basic analytics)

Please share only what is needed for your visit. Do not upload government ID numbers or payment card
details through the forms.

**3) How We Use Your Information, and Your Consent**

Your information is used to:
- Schedule and manage appointments
- Respond to inquiries and provide support
- Send messages about your appointment
- Improve the website using anonymous, combined usage data
- Meet legal, medical, and regulatory obligations

When you submit a booking or inquiry form, you consent to your details being used to arrange and
provide your consultation. You can withdraw your consent at any time by writing to us. Withdrawal
does not affect use made before you withdrew, and we may keep records that the law requires. We send
no promotional messages without your separate consent. Your submitted health details are never used
to improve the website.

**4) Medical Privacy**

We treat all health-related information with strict confidentiality. Any data shared through this
website is handled with appropriate safeguards and is accessed only by authorised personnel as
needed for care, administration, or legal compliance. DigiDr personnel can access it only where
needed to run, secure, or support the service.

**5) AI-Assisted Content**

Where health education on this site is drafted with AI, it is reviewed and approved by
[Doctor/Clinic Name] before publication and labelled as AI-assisted. Details you submit in forms or
documents are not used to create public content.

**6) Sharing of Information**

We do not sell personal data and we do not use it for advertising. We may share information only when
necessary with:
- Authorised staff and healthcare professionals involved in your care
- Service providers, including DigiDr as the technology provider, and hosting, appointment,
  or communication tools
- Government or legal authorities when required by law

Where a service provider stores data outside India, this is done in line with the DPDP Act.

**7) Data Retention**

We retain personal information only for as long as required to provide services, maintain records,
and comply with applicable laws and medical record policies. When data is no longer needed and no law
requires us to keep it, it is deleted or made anonymous.

**8) Data Security**

We use reasonable technical and organisational measures to protect personal information. However, no
website or transmission method is completely secure, and absolute security cannot be guaranteed. If a
personal data breach affects you, we will inform you and the Data Protection Board of India as the
law requires.

**9) Cookies and Analytics**

This website may use cookies or analytics tools to understand usage patterns and improve
functionality. You can change your browser settings to control cookie preferences.

**10) Your Rights**

Under the DPDP Act, you have the right to:
- Get a summary of the personal data we hold about you
- Correct or update your data
- Ask for your data to be erased
- Withdraw your consent
- Have your grievance addressed
- Nominate another person to exercise your rights if you die or cannot act

To use any of these rights, write to [Doctor/Clinic Name] using the details below, or to DigiDr at
info@digidr.app (mailto link). If your grievance is not resolved, you may complain to the Data
Protection Board of India.

**11) Children**

If the patient is under 18, the booking must be made by a parent or lawful guardian, who gives
consent for the child. We do not track or target children with advertising.

**12) Third-Party Links**

Our site may contain links to third-party platforms. We are not responsible for the privacy practices
of external sites and recommend reviewing their policies separately.

**13) Updates to This Policy**

We may update this Privacy Policy periodically. The latest version will always be posted on this page
with the effective date. For changes that affect how your details are used, we will tell you where we
hold your contact details.

**14) Contact Us**

Contact card:
- [Doctor/Clinic Name] (bold)
- Email: [Insert Email]
- Phone: [Insert Phone Number]
- Address: [Insert Clinic Address]

To report an error or a concern about this site, or to raise a privacy grievance with DigiDr, write to
info@digidr.app (mailto link).

### Appendix B: Terms of Service

**Title (h1):** Terms of Service

**Lead:** These terms describe how visitors may use this website and clarify medical-service
limitations.

**Effective Date:** [Insert Date]

These Terms of Service ("Terms") govern your use of the website and services provided by
**[Doctor/Clinic Name]** ("we", "our", "us"). By using this website, you agree to these Terms.

**1) Website Purpose**

This website is intended to provide general information about medical services, clinic details,
educational content, and appointment request options.

**2) No Emergency Service**

This website is not an emergency platform. If you are facing a medical emergency, call local
emergency services or visit the nearest emergency facility immediately.

**3) Medical Disclaimer**

Content on this website is for informational purposes only and does not replace professional medical
advice, diagnosis, or treatment. Always consult a qualified healthcare professional for personal
medical concerns.

**4) Appointment Requests**

Appointment forms and contact requests do not guarantee confirmed appointments. Confirmation is
subject to availability and direct communication from the clinic.

**5) User Responsibilities**

When using this site, you agree to:
- Provide accurate and complete information
- Not submit false, misleading, or harmful content
- Not attempt unauthorised access, data extraction, or misuse of website systems
- Use the website only for lawful purposes

**6) Intellectual Property**

Unless stated otherwise, all website content (text, graphics, branding, and layout) belongs to
[Doctor/Clinic Name] and is protected by applicable intellectual property laws. Reproduction or
commercial use requires prior written permission.

**7) Third-Party Tools and Links**

This website may use third-party services (for example, analytics, communication tools, maps, or
social platforms) and may contain external links. We are not responsible for third-party content,
terms, or privacy practices.

**8) Limitation of Liability**

To the extent permitted by law, [Doctor/Clinic Name] is not liable for any direct, indirect,
incidental, or consequential losses arising from use of this website, reliance on its content, or
inability to access services.

**9) Privacy**

Your use of this site is also governed by our Privacy Policy. Please review it to understand how
personal information is collected and handled.

**10) Changes to Terms**

We may revise these Terms from time to time. Updated terms will be posted on this page with a new
effective date. Continued use of the website means acceptance of the revised Terms.

**11) Governing Law**

These Terms are governed by the laws applicable in the jurisdiction where the clinic operates, unless
otherwise required by local regulations.

**12) Contact Details**

Contact card:
- [Doctor/Clinic Name] (bold)
- Email: [Insert Email]
- Phone: [Insert Phone Number]
- Address: [Insert Clinic Address]
