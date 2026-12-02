# Microsite Verification Prompt

Use this after generating a microsite (built to AGENTS.md). Paste the prompt below into
the agent and replace `<PATH>` with the new microsite folder.

---

You have just generated the microsite at `<PATH>`. Audit it against the checklist below,
using AGENTS.md (the rules, plus the reference markup, CSS, JS and text in its Appendix A,
including the booking and consent JavaScript in A.18). No other microsite or document
is needed as a reference: where this checklist says "the reference", it means those sections.

**The design may differ slightly from the reference code, but the required elements must remain.** Do not fail
a microsite for small visual differences (layout details, spacing, imagery, section styling,
wording). Fail it when a required element, section, behaviour or event is missing or broken: any
item in this checklist that isn't marked as allowed to vary.

**The site must be fully mobile-responsive.** Every page (index, privacy-policy, terms-of-service)
and every element (header and menu, hero, all sections, booking modal, consent panel, chatbot,
footer) must work from 320px to 1440px+ on phones, tablets and desktops. There must be no
horizontal scroll, clipped or overlapping content, or unreadable text, and tap targets must be at
least 44px. Check this throughout the audit, not only in section R.

**The checklist follows the page, top to bottom.** Sections A to N are in the order they appear
on the home page (Header → Hero → About → Services → optional Social Media → static specialty
sections → Contact → Gallery → FAQ), followed by the Booking Modal, Footer, Chatbot
and the legal pages. Sections O to U are the site-wide checks. Items are numbered in one running
sequence. The Social Media and Analytics sections use their own labels (E1–E5, S1–S5).

## RULES FOR THE AUDIT

- Verify by reading the actual files (index.html, privacy-policy.html, terms-of-service.html,
  styles/style.css, script/index.js). Use grep and diffs. Do not rely on memory of what you wrote.
- For every item, record PASS or FAIL with file:line evidence.
- For anything that needs runtime behaviour (modal flow, tooltip, chatbot layout, URL hash),
  open the page in a browser at 1440px, 768px and 375px and test it. If you can't, mark the item
  "UNVERIFIED (needs browser)". Never mark it PASS. Do the browser-only items last.
- Fix every FAIL, then re-verify. Follow Appendix A where the build rules require its markup
  or text. For the static specialty sections, apply AGENTS.md §39 and items 10–11 below.
- Do not commit or push unless told to.
- **Static specialty sections.** Accept both defaults, either default with a replacement, or one
  or more replacements for both. Either retained section can also have a custom design. Apply
  the visual review in item 11 to each section actually shown. Other custom designs still follow
  their section's content, behaviour and accessibility requirements.
- **Default designs.** Apply the corresponding reference below only when the site uses that
  default design (AGENTS.md §39 and Appendix A.5, A.6 and A.9). Item 14 and the FAQ requirements
  in §39 apply to every microsite.
  - *Care Philosophy* (`section.philosophy-section#philosophy`): a split-screen layout inside
    `.container.philosophy-layout`. The left side (`.philosophy-visual`) has a framed photo
    (`.philosophy-img-frame`, lazy-loaded, descriptive alt text) with a small badge on it
    (`.philosophy-badge`: round icon, bold line, short second line). The right side
    (`.philosophy-content`) has a kicker with an icon and the text "Care Philosophy", an h2 title, a
    one-line subtitle, and three pillars (`.philosophy-pillar`). Each pillar has a round icon with a
    small index number (01, 02, 03), an h3 heading and a one-sentence description.
  - *Consultation Journey* (`section.process-section#process`): a background layer
    (`.process-bg`, decorative, `aria-hidden`), then a centred header with a kicker (route icon and
    the text "Consultation Journey"), an h2 title ("What to Expect") and a one-line subtitle. Below
    it is a vertical, alternating (zig-zag) timeline of exactly 4 steps (`.process-step`). Each
    step has a round marker with an icon and a card with a large step number (01–04), an h3 heading
    and a one-sentence description. The four steps are: 1) Appointment Booking, 2) a diagnostic or
    evaluation step, 3) a personalised treatment plan, 4) recovery and follow-up.
  - For each default design in use, check its layout, classes, icons, element order and counts.
    The photo, badge text, kicker, titles, subtitles, headings and descriptions
    are rewritten for the doctor's specialty, and no wording from another specialty is left over. The kickers stay generic
    (no doctor names or "20+ years" claims). Check source FAQs against the specialty and parameterized FAQs against the doctor's supplied text.
  - *FAQ* (`section.faq-section#faq`, placed straight after the Gallery on the home page): a header
    with an h2 ("Frequently Asked Questions") and a one-line subtitle, then an accordion
    (`.faq-list`) of questions (`.faq-item`). Each item has a button (`.faq-question`, with the
    question text and a chevron icon, `aria-expanded` set) and a collapsible answer
    (`.faq-answer` > `.faq-answer-inner` > `p`). The first item is open by default
    (`is-active`). Clicking an item opens it and closes the others, and the chevron rotates.
    Follow AGENTS.md Appendix A.13 for the standalone demo and [the doctor FAQ contract](parameterization.md#5e-doctor-faqs) for the rendered template.
- Finish with a table: Item | Status | Evidence | Fix applied. List unverified items separately.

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
2. Clicking nav links must not leave `#home`, `#about`, `#gallery` etc. in the URL. Check the JS:
   `preventDefault`, smooth `scrollIntoView`, and `history.replaceState` to strip the hash. The
   logo link and footer links must behave the same way. The header (portrait + nav + CTA) collapses
   properly on mobile: the menu opens and closes, traps nothing, and closes on link click.
   In phone view the header Book Appointment button reads "Appointment" (two spans, AGENTS.md §32:
   `.cta-text-desktop` "Book Appointment" and `.cta-text-mobile` "Appointment", swapped at the
   mobile-menu breakpoint). Check at 375px and 320px: the label is "Appointment", it is white on the
   button (the span colour gotcha), and it does not wrap or overflow the header. On desktop it still
   reads "Book Appointment".

### Header quick-action rail

Run HQR1–HQR6 on the source and rendered parameterized home pages. Repeat on their Myth Busters pages when present. Run HQR7 on the published rail pages after a release. Use [AGENTS.md §3.3](AGENTS.md#33-profile-quick-action-rail) for design and [parameterization.md §5c](parameterization.md#5c-profile-quick-action-rail) for inputs. Record viewport, browser, availability and observed result.

- **HQR1 — Placement and layout.** At 1440px and just above 640px, find one right-aligned vertical group in Share → Call → WhatsApp order. Scroll and verify it stays vertically centered, with three adjoining 48px targets and rounded outer left corners. At 640px, 390px and 320px, verify the same controls form one translucent row beneath the navbar, even with the menu closed. Test a short landscape touch viewport (e.g. 844 × 390, coarse pointer). Verify the two outer spaces and both spaces between buttons are equal. Check that separators do not shift the labels. Check the 44px minimum mobile targets, matching mobile glyph sizes, readable contrast and no sideways scroll.
- **HQR2 — Navigation and accessibility.** Tab through Share, Call and WhatsApp in order. Each control has a name, visible focus, and a legible tooltip on desktop hover and focus. On mobile, check that the three action names stay visible and disabled actions expose “Not Enabled” on focus. Verify the usual button colours in enabled and disabled states. At 200% zoom, open the hamburger, booking/consent dialogs, gallery lightbox and chatbot in turn. Check that the rail neither obscures their controls nor receives clicks through a modal backdrop. Check reduced-motion mode.
- **HQR3 — Native Share.** In a browser offering native sharing (for example, Safari on HTTPS), activate Share by pointer and keyboard. Verify one system sheet with the doctor’s title and public profile URL. Repeat rapidly while the sheet is open, cancel, then try again. Cancellation must leave the page usable without copying or opening another sheet. Check the console for unhandled rejections. A file preview, unresolved placeholder, credential-bearing URL or tracking query must never reach the sheet. Record an actual browser/OS sheet check separately from mocked API results.
- **HQR4 — Share fallbacks.** Test a browser without Web Share, such as desktop Firefox with the API unavailable. Also exercise `canShare` returning false and a native failure other than cancellation.
  - On clipboard success, check the copied URL and the visible **Profile link copied.** live message above the desktop rail or below the mobile strip. The Share glyph crossfades to the copy-and-check icon over 160ms. After two seconds, the message clears and the original glyph returns. A second successful copy restarts the interval. The button size and compact **Share** label stay stable.
  - With reduced motion, both glyph changes are immediate. Native success, cancellation and failed clipboard writes leave the Share glyph in place.
  - Block clipboard access. The read-only field should open with the profile URL selected. Escape returns focus to Share. Leaving the field dismisses it. When no valid public profile URL is available, check for the visible unavailable message and zero native or clipboard calls.
- **HQR5 — Contact destinations and missing data.** Render the distinct-number fixture in §5c. Inspect the actual `href` values and verify the enabled controls hand off to the dialer and the practice's direct WhatsApp chat (a link inspection or intercepted navigation is sufficient). Test Call-only, WhatsApp-only and neither. Also test an empty country code with a populated phone, an invalid phone, a false WhatsApp flag with a saved number, and a true flag with malformed WhatsApp digits. Expect exactly three controls in every case. Each unavailable action has no `href`, displays “Not Enabled” on hover/focus, and does nothing on click or Enter. The other actions still work.
- **HQR6 — Analytics.** Use the S4 listener checks. Each Share activation sends one `profile_share_click`. Enabled Call and WhatsApp activations send one `phone_number_click` and one `whatsapp_contact_click`, respectively. The rail Call event label is `Call practice`; inspect its payload for accidental phone digits. Include clicks on the Share glyph during copy confirmation. Disabled contacts and the automatic icon reset send zero events. Test both layouts.
- **HQR7 — Published script and Call parity.** With the browser cache enabled, revisit the published home and Myth Busters pages. In Network, inspect the exact `profile-share.js?v=…` request used by each page. Check that both load the release version and its response reads `data-call-code` and `data-call-phone`. Inspect the live DOM after initialization. For a valid pair, the home and Myth Busters Call destinations must both equal the home Contact link, digit for digit. Check desktop hover and keyboard focus for **Call Doctor** and the mobile strip for **Call**. If Contact works but the rail shows **Not Enabled**, compare the rendered fields and the loaded script version before changing the doctor's data.

For HQR1, HQR3 and HQR5, use two doctor profiles in the same browser tab. Render the [§5c fixture](parameterization.md#5c-profile-quick-action-rail) first, then a second profile with a different slug, calling number and WhatsApp number. Record these values before and after resizing from desktop to mobile:

| Check | Expected result on each profile |
|---|---|
| Header controls | One `[data-side-rail]` group with three `.share-action` elements. Resizing keeps the same three DOM nodes and their order. |
| Share payload | The URL in the system sheet or clipboard belongs to the current doctor, including when the page was opened with a query string or fragment. |
| Call destination | Both rail pages receive Contact’s `{{code}}` and `{{phone}}` and produce its exact `tel:` link. Removing either field disables the rail even if the other field contains enough digits to resemble a complete number. |
| WhatsApp destination | The rail and the current doctor’s WhatsApp social icon have the exact same direct-chat URL. Clearing only WhatsApp disables both WhatsApp controls and preserves Call. |

Run this console check on each rendered parameterized rail page with both valid and missing-number fixtures. It inspects the link without placing a call or printing the number.

```js
(() => {
  const call = document.querySelector('[data-profile-call]');
  const { callCode, callPhone } = call.dataset;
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

## B. HERO
3. The profile details are four separate lines, each with an icon, in this order: Qualification,
   Medical Regd. No. (label must be "Medical Regd. No.", not "MCI"), Fellowship
   (`<p class="hero-credentials">`, no inner span; skip only if the doctor has none), Languages.
4. There are exactly three stat cards: Practising Since (year only), Languages (count),
   Consultation Modes (enabled modes, with the states checked below). Numbers animate as counters (IntersectionObserver, once only,
   `prefers-reduced-motion` respected, suffixes preserved).
5. The social row contains these icons in this order: FB Profile, FB Page, Instagram, X, LinkedIn,
   Website, WhatsApp, YouTube. It has `flex-wrap: wrap`, and every link has a real href and an
   aria-label.
6. No redundant text or secondary descriptions. Remove extra taglines and duplicate paragraphs;
   keep the h1, the profile lines, the stats, the socials and the CTA. The hero image is eager-loaded
   and is a real image.
   **FAIL an extra promotional heading or supporting descriptive paragraph**, for example
   “Growing up, together.” and “From first smiles to new school days…”. Inspect both the
   rendered hero and its markup for `.hero-message`, `.hero-description` or equivalent
   marketing blocks. They must be omitted, with no empty space reserved for them, on both
   standalone and `-param` sites. Unique specialty wording or a custom hero design does not
   exempt these blocks. Preserve the doctor's name, specialty, profile details, portrait,
   statistics, social links and appointment action.
6a. **Profile-image badges stay short and compact (AGENTS.md §4).** If present, use one
    brief factual label (2–3 words) with an optional small icon, at **18px**. FAIL long
    slogans, stacked heading-and-description blocks, or wide text banners. Inspect the
    rendered portrait at 1440px, 768px, 375px and 320px: the badge must not cover the
    doctor's face or body, obscure the image, clip its text, or overflow. Prefer a
    content-sized badge beside or below the image in normal flow, with `8px 14px`
    padding and an `18–20px` icon. Check standalone and `-param` versions, including
    representative rendered template values; allow wrapping and auto height as needed.

### Consultation modes card

Test the [source hero card](AGENTS.md#a3a-consultation-modes-card) and the [rendered doctor template](parameterization.md#5g-hero-consultation-modes). Use controlled responses for the existing `getappointment` request so all four combinations can be reproduced.

| `online` | `offline` | Visible hero value after the response | Booking check |
|---|---|---|---|
| true | true | **Online** on the first line, **Offline** on the next | Both Online Consultation and Clinic Visit tabs are available. |
| true | false | **Online** | Only Online Consultation is available and selected. |
| false | true | **Offline** | Only Clinic Visit is available and selected. |
| false | false | **Not Enabled** | Both booking tabs and the appointment CTAs are hidden. |

- Check the rendered profile with a delayed response. The numeric template value appears initially. Once both booleans arrive, the number disappears, exactly the expected text remains, and the **Consultation Modes** caption stays visible. Use a count of `1` for both single-mode cases to catch code that guesses the mode from the number.
- Try a missing doctor ID, an HTTP error, and an incomplete response such as `{"online":false}`. The rendered card retains its supplied count. An unavailable response must not announce **Not Enabled**. Confirm the source demo’s initial two rows when it has no doctor ID.
- Compare two profiles with different settings. In the network log, each home page makes one availability request with its booking form's `userid`. A page with no doctor ID skips that request. The hero and modal consume the same successful result.
- At 1440px, 768px and 320px, confirm the two modes occupy separate lines, in order, with room for their icons. Hidden rows leave no gap and are absent from the accessibility tree. **Not Enabled** uses the same value styling as neighbouring stats. Only numeric values run through the counter animation.

## C. ABOUT
7. The Read More / Read Less toggle follows AGENTS.md §24 verbatim: 7-line clamp, auto-hides when
   the text fits. It is styled as a subtle text link or secondary element (transparent background,
   no filled button, not the primary CTA style), with a chevron.

## D. SERVICES
8. The Services grid uses the 12-track system (AGENTS.md §23): 3 per row on desktop, 2 per row at
   1200px and below, 1 per row at 640px and below. Test with 4, 5, 6 and 7 cards: an incomplete
   last row must be centred.
9. The services count and card content are real and specific to the doctor's specialty. Card
   headings (h3) are bolder and larger than the card text, and no card is nested inside another card.

## E. SOCIAL MEDIA WIDGET ("From My Social Media")

Comes straight after Services. Reference: AGENTS.md §30, §30.1 and Appendix A.4
(`section.social-media-section#social-media`: markup, CSS and JS). Include this section if the
microsite has the Facebook-posts carousel. If it doesn't, it must be absent cleanly: no empty band,
no dead nav link, no leftover carousel markup or script errors.

**E1. Placement and markup**
- The section sits between Services and the first static specialty section, with `id="social-media"`.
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

**E3. Card look (identical on every microsite, never remapped to the local theme)**
- Card size: 300 × 400px on desktop and tablet, 280 × 375px at 640px and below. Gap 30px.
- Radius 24px, white surface, `1px solid hsl(155, 18%, 85%)` border,
  `0 4px 18px hsla(168, 40%, 18%, 0.10)` shadow.
- The post is clipped, never scrolled: `overflow: hidden` on the card and on `.fb-post`, a 44px fade
  at the bottom, and a fixed card height (`height: var(--post-card-height) !important`). No inner
  scrollbar and no "View on Facebook" button over the card.
- The section header, buttons and background band follow the microsite's own palette.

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

10. Record the headings of the sections between Social Media (or Services when Social Media is
    absent) and Contact. For each replacement, name the patient question it answers and check
    that the copy adds information beyond Services and FAQ. Check that any navigation links
    match the visible headings and land on the intended sections, including from the mobile
    menu and footer. Original IDs, pillar counts and timeline steps apply only to their default
    designs. When a `-param` preview exists, verify that it shows the same selection.

## G. VISUAL REVIEW OF THE STATIC SPECIALTY SECTIONS

11. At **1440px, 768px and 375px**, scroll from the preceding section through each chosen
    section and into Contact on the rendered page. For each width, record the section heading
    and a concrete visual observation in the audit evidence. Check each of the following.

    - The section has a clear focal point, the heading stands out from the supporting details,
      and related text and imagery are grouped together. Any imagery or icons help explain the topic.
    - Compare the section edges, heading sizes, colours, spacing and surfaces with Services and
      Contact. Look for aligned margins and consistent styling at the transition into and out of
      the section. Flag a mismatched typeface, an unexplained gap or a panel that repeats the
      Services grid without adding information.
    - At tablet and phone widths, the reading order is clear, 18px body text wraps naturally, and meaningful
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

Use the [source example](AGENTS.md#a7a-research-and-articles) and the [parameter contract and test payload](parameterization.md#5d-research-and-articles). Check the rendered DOM as well as the visible page.

| Check | Expected result |
|---|---|
| No research | With the flag omitted or false, the section and Research shortcuts are absent. With the flag true and a missing or empty list, or only blank titles, confirm the same result after initialization. Check the home header and footer and each secondary-page shortcut. |
| Data fidelity | Render a full record, a title-only record and a blank-title record. Exactly two cards appear in backend order. Compare their titles and supplied fields against the payload, including punctuation and an ampersand. No raw template markers, empty badges, metadata labels or empty bottom dividers appear. |
| Publication links | Valid absolute HTTP(S) URLs produce one **View** link with the book icon, a descriptive accessible name, visible keyboard focus, a new tab and `rel="noopener noreferrer"`. Empty, relative, unresolved and non-HTTP(S) URLs produce no link. Clicking a valid link emits one `research_publication_click` with its publication title. |
| Layout and theme | At 1440px, test one, two, three and five titles, including a long title and journal. Cards have equal heights, at most two columns and a centered final odd card. At 1100px and below, cards stack. At 320px and 390px the title clamps to two lines, the View icon stays visible and content fits without horizontal scrolling. The card text, backgrounds and focus outlines remain legible with the site's chosen theme and with the optional image disabled. |
| Navigation | Click **Research** on the home page and from a secondary page. Both land on the visible heading after Contact, clear of the sticky header. Repeat with another doctor's slug to catch cross-profile links. |

### YouTube videos

Test the [source example](AGENTS.md#a7b-youtube-videos) and the [rendered doctor video template](parameterization.md#5f-youtube-videos). Count visible cards after initialization, in backend order.

| Playable videos | Expected result |
|---|---|
| 0 | `document.querySelector('#heart-videos')` returns `null`. Test a missing or false flag with a populated list, and a true flag with a missing list, an empty list or only unusable records. Repeat with a channel URL present. |
| 1–3 | All cards are visible. The toggle is hidden and outside the tab order. |
| 4–6 | Exactly three cards are visible initially. **View more** reveals the remaining one to three cards in order. **View less** restores the first three. Repeat the cycle and check for duplicates. |
| Mixed or excess input | Place an invalid record among the first three and confirm the next playable card takes its place. The A.7b reference handles an oversized fixture by keeping the first six playable records. |

- **Layout.** At 1440px, 768px and 390px, check three, two and one column respectively. Check centered incomplete rows and no horizontal scrolling at 320px. The poster fills its frame, the dark overlay leaves the thumbnail visible, the play icon stays centered, and long titles and descriptions truncate after two lines.
- **Controls and accessibility.** Use Tab and Enter on a poster and Enter or Space on the toggle. Check its accessible name, `aria-controls` and `aria-expanded`. Expansion moves focus to the fourth poster. Initially and after collapse, extra cards are absent from the tab order.
- **Player and analytics.** On HTTP(S), confirm there are no live video iframes before activation. Activate a poster and check that one titled YouTube iframe replaces it. Starting another restores the previous poster. Collapse while an extra card is playing and confirm its iframe is removed. Check that one `youtube_video_click` with the video title fires per poster activation. On a served site with an embeddable video, check playback, sound and fullscreen. In a local-file preview or with a modified click, check the watch-link destination.
- **Optional fields.** Check the supplied channel, a missing or disabled channel and an invalid channel URL. Only the valid, enabled link displays **Visit YT Channel**. Exercise ID-only, embed-only and watch-only records, missing or broken thumbnails, and empty dates and descriptions. Confirm readable labels and no raw template markers or console exceptions.

## I. GALLERY
Check that the default standalone gallery and parameterized preview contain exactly
three images unless a different count was requested. Preserve support for configured
gallery counts and run the additional grid stress checks below.

13. The gallery is an image grid only. There are no captions, titles, overlays or descriptive text
    on the items. Keep meaningful alt text. Images are real, not placeholders, and below-the-fold
    images use `loading="lazy"`. The grid is centred for 4/5/7 images, and the lightbox works.
    **Every gallery item must have the same width and height at the current breakpoint.**
    Test 4, 5, 6 and 7 images: a lone fourth/seventh image stays the normal card size and
    is centered, never widened to fill the row or span two cards. On desktop, use
    `5 / span 4` for a lone leftover; at `≤1100px`, keep all items `span 6` and center
    an odd leftover at `4 / span 6`. Verify equal dimensions on source and `-param`
    sites at desktop, tablet and phone widths, preserving the 4:3 image ratio.

## J. FAQ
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
25. Computed-style check with `getComputedStyle`: button labels wrapped in `<span>` are white on
    coloured buttons (the global `span { color }` reset gotcha). Nested widget inputs aren't broken
    by `.booking-field input` padding. Widget dropdowns aren't collapsed by `max-width: 100%`.

## L. FOOTER
26. The footer layout and hierarchy match AGENTS.md §12, §36 and Appendix A.11 exactly (column
    structure, order, classes).
27. The footer is the same on all three pages (index, privacy-policy, terms-of-service): identical
    markup, content, links and styling, differing only in link targets (in-page anchors resolve to
    `index.html#...` on the legal pages). Diff the footer block across the three files.
28. The footer is compact, per AGENTS.md §36: the padding, spacing and font sizes of §12 and
    Appendix A.11, and only the rows in Appendix A.11 (brand column with tagline and social icons,
    Quick Links, Legal, visitor badge, copyright row, disclaimer). It adds no extra rows, large
    blocks or tall padding. Measure the rendered footer at 1440px, 768px and 375px. It must also
    stay compact on mobile (stacked columns with tight spacing, no oversized gaps).
28a. The bottom footer disclaimer is **small: 14px**, line-height `1.5`, on the homepage and
     both legal pages, at desktop, tablet and mobile widths. Inspect `getComputedStyle` on
     `.footer-disclaimer` and any nested text/links at 1440px, 768px and 375px. FAIL if global
     18px typography enlarges it. Preserve its wording and at least 4.5:1 contrast; footer
     navigation and copyright retain their normal sizes. This is the explicit §0.1 exception.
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
30. The chat panel stays **compact like the existing microsites**, per AGENTS.md §13.2.
    Measure its computed width/height at 1440px, 768px, 375px and 320px: desktop uses **340px
    width and 420px height** (shrinks for short viewports, maximum height 440px); tablet uses
    up to 400px width and 580px height; phones fit the inset wrapper and cap height at 580px
    or the available viewport height, whichever is smaller. FAIL oversized later CSS
    overrides or a window stretched to fill a tall phone screen. Test landscape and the
    visible viewport with the keyboard open. Header, avatar, messages, input, send button and
    disclaimer remain visible; only the messages area scrolls as the conversation grows.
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
36. The folder contains exactly: index.html, privacy-policy.html, terms-of-service.html,
    robots.txt, sitemap.xml, llms.txt, styles/style.css, script/index.js and assets/. All CSS is in
    style.css and all JS in index.js (plus chatbot.js, banner-module.js, analytics.js and profile-share.js). No inline
    layout styles and no inline scripts, apart from the Clarity and GA4 snippets.
37. The index.html section order is: Header/Nav → Hero → About → Services → Social Media widget
    (only if present, see section E) → static specialty sections (item 10) → Contact → Practice
    Gallery → FAQ (when supplied on parameterized sites) → Booking Modal → Footer. Every nav
    link's target id exists. Section designs may differ from the default designs
    (see the rule above).
38. robots.txt, sitemap.xml and llms.txt follow AGENTS.md §29 and Appendix A.15. URLs and doctor
    details match this microsite, with no leftover text from the source template or another specialty.
39. No blog pages, links or files exist (blog was removed project-wide). grep for "blog" in the
    HTML and nav.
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
43. The colour split follows 60% neutral / 30% brand / 10% accent. The accent is used only on CTAs
    and key links.
44. Every text/background pair meets WCAG AA 4.5:1, including text on coloured surfaces, buttons,
    badges, the footer and the chatbot. Compute the ratios and list the lowest three.
45. Top-level sections alternate backgrounds (white/off-white ↔ brand tint). Section padding is
    `20px 0` with no separate mobile override.
46. The container is 1440–1600px wide, not 1280px, and text blocks keep a 65–75ch measure.
47. Typography: h2 is 32–38px and bold (600+); h3 is 22px (20px at ≤480px); p, li and a are 18px
    with dark text; badges are 18px; line-height 1.5–1.6; the 1400px media query caps at 18px.
    Fonts are Google Fonts (Inter, Roboto or Outfit). The bottom footer disclaimer is the
    **14px exception** (item 28a); chatbot text keeps the scale in AGENTS.md §13.
48. Card h3/h4 headings are visibly bolder and larger than the card body text everywhere (services,
    static specialty sections, contact). No card is nested inside another card.
49. Cards, hover states and focus states are consistent. Focus rings are visible, and animations
    respect `prefers-reduced-motion`.

## R. RESPONSIVENESS & STRESS TESTS
50. No horizontal scroll and nothing clipped at 320, 375, 768, 1024, 1440 and 1900px. Take
    screenshots or measure `scrollWidth`.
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

**S2. Declarative events (must exist in index.html with these exact names)**

| Element | `data-ga-event` | Expected count / label |
|---|---|---|
| Header nav links (About, Services, Contact, Gallery, FAQ) | `nav_link_click` | one per link, label = link name |
| Header "Book Appointment" CTA | `book_appointment_click` | label "Navbar"; every other Book CTA on the page also carries it with its own label |
| Hero social icons | `hero_social_link_click` | one per social icon (8) |
| About Read More button | `read_more_click` | 1 |
| Contact section phone link | `phone_number_click` | one in Contact when linked (count the rail separately) |
| Rail Share | `profile_share_click` | one Share control |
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
1. Static: grep every `data-ga-event` and `trackEvent`/`trackConsentEvent` call. Diff the list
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
    p/li/a are 18px, with AA contrast, except the 14px bottom footer disclaimer and the
    explicitly specified chatbot text scale (AGENTS.md §0.1, §12, §13).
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
57a. **Icon visibility (AGENTS.md §45).** On all three pages at 1440px, 768px and 375px, every icon
    renders and is clearly visible: header, hero (profile-line, stat, social and decorative icons),
    services, static specialty sections, contact, FAQ chevrons, carousel and lightbox controls, booking
    modal (close, info "i", calendar arrows, date/select/upload icons), consent panel, footer social
    icons and visitor badge, legal Back arrow, and the chatbot (FAB logo, avatar, close, send). Check:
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

## OUTPUT

Give the results table (Item | Status | Evidence | Fix applied), then a short list of the fixes you
made. List any item you couldn't verify separately.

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
