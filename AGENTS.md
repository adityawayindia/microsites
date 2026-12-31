# DigiDr Microsites — Design and Implementation Guide

**Mandatory before the next microsite.** Build and verify one standalone and `-param` pair at a time. Before implementation, read the current [parameterization.md](parameterization.md) and [verification.md](verification.md). Apply the [per-microsite compliance gate](verification.md#mandatory-per-microsite-compliance-gate) to every pair, including the last or only one. Do not start another pair or declare completion until the current pair has a documented **PASS**. A failed, missing or unverified required build check blocks progression. Fix and retest before continuing.

For `-param` fields, shared scripts, asset paths and routes, [parameterization.md](parameterization.md) governs over copied templates and illustrative examples in this guide. Preserve its contracts through every design change.

**Every microsite must have a unique, luxurious, ultra-premium design that is somewhat unorthodox yet unmistakably professional.** Give each practice its own visual identity and composition, including variants in the same specialty. Use confident, unexpected arrangements with the clarity and restraint appropriate to a medical practice. Draw colour from the portrait or specialty imagery where it suits the practice. A richer combination of brand hues can bring a section to life or guide the eye to the appointment action. Carry the chosen colours through the site and check contrast on every surface (§1.1). A colour, font or image swap on an existing layout is insufficient. The layouts, CSS dimensions, decorative details and breakpoints below illustrate possible designs. Accessibility, the responsive font sizes in §0.1–§0.2, content, data and interaction requirements apply to every design.

**Redesign bland sections.** Treat any bland-looking part within the site being built or redesigned as unfinished work. Improve its composition, visual hierarchy, surfaces, imagery or details until it feels distinctive, modern and consistent with the practice's premium identity. Review every section, including contact areas and supporting content. Preserve readability, accessibility, required shared component structures and working interactions; keep source and `-param` versions aligned.

**Always use CDNs for fonts and icon libraries.** Load Google Fonts through the official Google Fonts CDN and Font Awesome through a reputable, version-pinned CDN such as cdnjs or jsDelivr. Apply this to every page and to source and `-param` variants. Do not bundle or serve font binaries or icon-font libraries from the microsite folder or its storage bucket. This includes specialty widgets and secondary pages. Keep system font fallbacks, and verify that the actual font files load successfully from the deployed page origin; a loaded stylesheet alone does not prove icons work.

**Research before designing.** Review current, live examples of exceptional websites for each new design. A curated collection such as [Siteinspire](https://www.siteinspire.com/) can help find recent work. Look at the actual sites, including how the design adapts on a phone. For example, study the relationship between imagery and booking at [Aman](https://www.aman.com/) or between titles and metadata at [Stripe Press](https://stripe.press/). Record the URLs, date viewed and specific ideas adapted in the build’s verification report. Translate those ideas into an original composition suited to this doctor. A supplied screenshot can illustrate portrait prominence, colour or visual hierarchy without determining the next site's layout or copy.

**Keep parameterized elements in the sections that own them.** The source and its rendered `-param` counterpart share the same design and section ownership. Preserve the fields, loops, flags, documented fallbacks, counts and data order in [parameterization.md](parameterization.md). Keep working anchor IDs, keyboard behaviour, booking and consent, legal wording, analytics and selectors used by scripts. Within each section, group and position the elements to suit the site. The large doctor portrait appears once in its designated Hero or About section. Header and footer avatars are separate.

**Standalone and parameterized sites.** Every new non-param site is a complete working preview. Populate every designed section in the [section inventory](#21-section-inventory), including Research & Articles, videos, Gallery and FAQ. Keep the full preview available even when the doctor’s backend record is empty. In `-param`, render optional content and its navigation from the current doctor’s data. Required sections and their documented fallbacks remain in place.

**Website translation.** Before adding or updating translation on any microsite, read and follow [TRANSLATION_MODULE.md](TRANSLATION_MODULE.md). Check whether DigiDr already supplies the translation runtime on the rendered site. Use the target practice’s own ID, public content and language catalogs. Keep the source and `-param` versions aligned, and treat the doctor’s spoken languages separately from the website’s available translations.

**Translation scope and identity.** Follow the [inventory rules](TRANSLATION_MODULE.md#inventory-and-scope) before editing. Group siblings within the same parent, account for status suffixes and track each physical copy by full path. For unassigned work, exclude both siblings if either is live or assigned. Verify aliases and exclude test fixtures. Record missing counterparts and distinguish interactive pages, redirects, placeholders and missing routes. Preserve existing behavior in a scoped repair. Check for duplicate hooks and runtimes. Keep standalone preview IDs unique, use English only without reviewed targets and resolve assets with the actual base URL. Keep config, runtime and catalogs under DigiDr control in managed templates. No test markers, example identities or preview manifests may enter those templates.

**Mandatory translation coverage.** Every new or updated translation integration must translate the [doctor’s name and specialty](TRANSLATION_MODULE.md#required-doctor-name-and-specialty) wherever they appear and [all public Myth Busters content](TRANSLATION_MODULE.md#required-myth-busters-coverage) in every enabled website language. Apply this to the source and rendered `-param` pages. Require matching `display_facts.doctor_name` and `display_facts.speciality` entries in the English and target doctor catalogs. Verify the reviewed name spelling or transliteration and specialty in the header, hero, footer, secondary pages and accessible text.

Include the home invitation, every public question and answer, explanations, warnings, controls and announcements. Export the full specialty catalog even when the widget shows a random subset. Translate its shadow DOM with the module adapter or inside the widget. Exclude private submissions, saved personal questions and typed input. Keep language availability under DigiDr control.

**Mandatory translation audit.** Follow the [public text inventory](TRANSLATION_MODULE.md#public-text-inventory), [dynamic export instructions](TRANSLATION_MODULE.md#exporting-dynamic-labels) and [coverage audit](TRANSLATION_MODULE.md#coverage-audit) for every practice. Check source and rendered `-param` pages individually with populated, empty and disabled states. Bind the exact text and accessible attributes that remain after scripts run. Include split names, distinct footer and legal specialties, registration labels, service and FAQ content, publications, video play labels, numbered gallery controls, contact fallbacks, Share and QR, booking and consent, upload and validation states, calendar, chat controls, disclaimers and legal pages. Export public JavaScript-only strings and conditional fallbacks even when the corresponding branch is hidden. Verify the actual exported keys.

**Myth Busters and privacy.** Run the [complete widget checks](TRANSLATION_MODULE.md#required-myth-busters-coverage) on both the normal rotating selection and every underlying card by ID. Check the invitation, both faces, warnings, analysis, takeaways, sources, animated wordmark, captions, counts, vote ranks, navigation, announcements, browse, add, saved and about dialogs. Exercise preview, connected and error states, plus community, inbox and follow-up labels where available. Include the distinct privacy notices. Test with synthetic data only. Preserve saved questions in headings, paragraphs and textareas, private context, replies, chat history, typed values and files, even if a value matches a translatable phrase. Do not submit real forms, votes or messages during checks.

**Generated controls and widget variants.** Follow [generated practice controls](TRANSLATION_MODULE.md#generated-practice-controls) and [widget text and phone layout](TRANSLATION_MODULE.md#generated-widget-text-and-phone-layout). Export practice-guide topic labels and counts, the actual fixed welcome at creation, QR messages, generated confirmation and media labels, full voting explanations in preview and connected modes, both privacy notices, count-dependent browse titles, combined safety and verdict announcements, dated review labels and public SVG scene descriptions. Preserve checkboxes, dates, private values and animation slots. Fit overflowing translated wordmarks on phones and restore the original size on English and desktop.

**Verification banner on mobile.** Apply the [stacked header fix](TRANSLATION_MODULE.md#mobile-verification-banner) whenever the verification strip and picker share a sticky wrapper. Keep the language bar below a visible strip during scroll, resize, focus and tap. Verify switching both ways at 320px, 360px and 640px, crossing 641px and returning. Preserve the strip's original action and normal scrolling when the strip is absent.

**Required translation icon and animation.** On every translated page in both source and `-param` sites, use the exact **A / अ** speech-bubble SVG and animation from [the shared picker in §3](TRANSLATION_MODULE.md#3-add-the-picker). Reuse the module’s picker JavaScript and CSS together, preserving the icon sizes, keyframes and timing. At 640px and below, show the top language bar with its once-per-session introduction. Above 640px, animate the two bubbles and trace the dropdown button’s border with a subtle clockwise glow once on page load. Keep the button, label and background still. Respect reduced motion and allow immediate interaction.

**Translation button and dropdown.** Above 640px, use the [Option A button and menu in §3](TRANSLATION_MODULE.md#3-add-the-picker) on every translated page in both source and `-param` sites. Keep the pill shape, transparent border, chevron, 44px minimum height and visible keyboard focus ring. Match the menu’s outer width to the current language button and align their right edges. Only widen the menu when a longer option needs more space, up to 166px. If the button itself is wider than 166px, match its width. Wrap longer labels without clipping the checkmark or adding horizontal scrolling.

**Desktop translation and booking spacing.** On every new or updated translation integration, follow [the desktop spacing rule in §3](TRANSLATION_MODULE.md#desktop-booking-gap). In both source and rendered `-param` headers, place the translate button immediately before Book Appointment with exactly **12 CSS px** between their visible edges whenever both appear in the desktop layout. Keep spare space around the navigation links. Use the site's own desktop breakpoint and preserve tablet and mobile spacing. Leave no reserved gap if either control is absent.

**Header variants.** Follow [the header checks](TRANSLATION_MODULE.md#header-variants) separately on each page. Home and Myth Busters can use different class prefixes. Check the actual booking trigger, flex or grid placement, `display: contents`, hidden controls and the compact breakpoint. Include the picker width and booking gap once in measured headers and recalculate after font, label and visibility changes. Keep legal Back links usable.

**Mandatory adaptive translation colours.** For every new or updated integration, follow [the picker colour rules in §3](TRANSLATION_MODULE.md#adaptive-dropdown-colours). Bind `--read-bg` and `--read-surface` on the picker to the target site’s dark brand and light surface colours in both source and `-param`. Verify the tokens resolve in the header and on legal pages. Derive the pill fills, text, A / अ icon, chevron, focus rings, clockwise glow, menu surface, border, shadow, hover and selected states and checkmark from those colours. Never copy another practice’s palette or hard-code a fixed hue. Keep the shared sizing, animations and mobile bar behaviour.

**Safari language selection.** Keep the module’s outside-click and focus handling. A `focusout` event with no destination can fire before WebKit delivers an option click. Leave the menu open through that event and let DigiDr confirm the selected language. Preserve Escape, focus return and keyboard navigation.

**Translation visibility.** Start with the picker hidden in the HTML on all four pages. If the backend disables translation, the language list is unresolved or unavailable, or only English is usable, never show a button, dropdown, mobile bar, loading placeholder or empty space, even for one frame. A config alone, a saved preference and the doctor’s spoken languages do not establish eligibility. Show the control immediately when the backend confirms English and at least one selectable non-English language. Never wait for a timer, the page load event, fonts, images or animations.

**Independent translation glow.** Keep the glow independent of the icon and mobile bar animations. Clicks anywhere, tapping, scrolling, keyboard input, opening or closing the dropdown and switching languages must neither cancel nor restart its single 2.4-second pass. Honour reduced motion and keep the glow clear of pointer and keyboard interaction.

**Translation recheck.** Run the [independent second pass](TRANSLATION_MODULE.md#independent-second-pass) on the saved files of every entry, including the last. Use a fresh browser context and compare the final hashes. Recheck sparse records, switching and restoration, all card IDs and narrow-screen overflow against the original English layout. Rerun both passes after fixes. Report automated, visual and language review separately. The per-microsite gate still applies. Respect explicit edit boundaries and obtain separate authorization for publication.

Use the publication and YouTube card components in [A.7a](#a7a-research-and-articles) and [A.7b](#a7b-youtube-videos) for both static examples and rendered doctor records. Keep their card structure and responsive behaviour as you adapt the surrounding sections to each practice.

Start with §20 (folders), §21 (section inventory) and §28 (build checklist). Use [verification.md](verification.md) to review the rendered pages visually on desktop, tablet and phone.

## Design Standard

Apply this standard to every new microsite and every requested redesign. A narrow
maintenance task preserves the site's established composition unless a redesign
is requested. Each practice's home page, legal pages and surrounding secondary-page
shells must feel like one coherent identity; its source and rendered `-param` site
must share that identity.

**Choose a design direction before implementation.** Record a short brief in the
build's verification report: the practice and audience, the intended mood, the
composition, palette roles, portrait treatment, one or two distinctive visual
decisions, and how those decisions adapt on a phone. Base the brief on the live
research above and comparison with the closest existing microsite. Explain how
each decision serves this practice; adjectives alone do not constitute a design.

| Quality | Required design treatment |
|---|---|
| Unique composition | Make at least three visible structural departures from the closest existing variant: one in the hero and one in each of two later sections. Vary the relationships between portrait, profile facts and statistics; the arrangement of service or biography content; and the rhythm between sections. Preserve section ownership and any mandated component structures. Recolouring, changing corner radii, swapping photographs or simply mirroring a hero does not establish a new design. |
| Luxurious finish | Use deliberate proportions, high-quality imagery, precise alignment, purposeful breathing room, carefully composed text and restrained details. Balance quiet surfaces with confident brand areas. Every border, shadow, crop and transition should have a clear role. Keep the prescribed font sizes; create hierarchy through composition, weight and contrast. |
| Professional originality | Include one or two considered departures from a conventional template, such as an offset editorial grid, an asymmetric portrait frame, a numbered service index or an unexpected section boundary. These are possibilities, not a recipe to repeat. Keep medical information easy to scan, the doctor recognisable and booking easy to find. |
| Practice-specific identity | Choose a palette and visual language suited to the doctor, imagery and specialty. Develop them across several sections and all page states. Avoid applying one black-and-gold palette, repeated gradient treatment or identical rounded-card grid to every practice. Colour roles and contrast still follow §1.1–§1.2. |
| Intentional mobile design | Recompose the chosen visual idea for narrow screens. Preserve its character through alignment, image crop, rhythm and detail while keeping a natural reading order, prominent portrait and usable actions. Review tablet and phone compositions as carefully as desktop. |
| Professional usability | Keep familiar navigation, visible labels, readable text, keyboard access, minimum touch targets and reduced-motion support. Unusual composition must not obscure content, hide booking, introduce scroll hijacking or require decorative animation to access information. |

**Review the whole page, not only the hero.** The About, Services, static specialty
sections, Contact and footer must carry the same design decisions with enough
variation to avoid a repeated stack of interchangeable cards. Check populated,
empty, long-content and open-dialog states for the same level of finish.

**Preserve shared component contracts.** The Myth Busters page retains its supplied
layout and receives the practice's colours (§46); publication and YouTube cards
retain their required structures (A.7a–A.7b). Keep booking, consent, legal wording,
analytics and parameterization behaviour intact. Achieve originality in the
surrounding composition and sections that permit it. These shared components and
the source/`-param` pair are not separate designs that must differ from one another.

Use the [design acceptance checks in verification.md](verification.md#design-originality-and-finish)
to record the brief, reference comparison and visual evidence. A functioning site
with a reused composition or unfinished visual details does not pass this standard.

**Contents:** [Design Standard](#design-standard) · [0. Breakpoints](#0-canonical-breakpoint-scale) · [0.1 Global Body
Text](#01-global-body-text-rule) · [0.2 Typography Size Reference](#02-typography-size-reference-all-font-sizes-in-one-place)
· [1. Global Tokens](#1-global-tokens) · [1.1 Colour & Contrast](#11-colour-proportion--contrast-rule-hard-bound-mandatory)
· [2. Container](#2-container--page-grid) ·
[3. Header](#3-header--navigation) · [3.3 Quick-action rail](#33-profile-quick-action-rail) · [A.2b Adaptive QR card](#a2b-adaptive-qr-card) · [4. Hero](#4-hero-section) · [5. About](#5-about-section)
· [6. Services](#6-services-section) · [7. Philosophy](#7-care-philosophy-split-screen)
· [8. Journey](#8-consultation-journey-4-step-timeline) · [9. Testimonials (removed)](#9-testimonials-removed)
· [10. Gallery](#10-practice-gallery) · [11. Booking Modal](#11-booking-modal) ·
[12. Footer](#12-footer) · [13. Chatbot](#13-chatbot-widget) · [14. Banner Module](#14-banner-module-promotional-hero-banner)
· [15. Buttons](#15-button-standards-unified-scale) · [16. Overlays](#16-overlay--backdrop-colors-unified)
· [17. Images/Lighthouse](#17-images--lighthouse--performance-checklist) · [18. Structural
Additions](#18-two-structural-additions-beyond-the-original-10-section-list-contact--lightbox)
· [18.1 Contact Spec](#181-contact-section--full-spec) · [19. Section Padding](#19-section-vertical-rhythm-summary) · [20. Folder Structure](#20-project-folder-structure--file-conventions)
· [20.1 Text Rule Rationale](#201-why-the-responsive-text-rules-exist-and-their-exceptions)
· [21. Section Inventory](#21-section-inventory) · [22. Global
CSS Block](#22-mandatory-global-css-block-copy-paste) · [23. Grid Centering
Code](#23-grid-centering-copy-paste-code-services--gallery) · [24. Read More
Code](#24-read-more-toggle-copy-paste-code) · [25. Phone Input](#25-phone-input-standard-intl-tel-input-copy-paste)
· [26. CSS Gotchas](#26-known-css-gotchas) · [27. Clarity](#27-microsoft-clarity-analytics-standard-shared-project-mandatory)
· [28. New Microsite Checklist](#28-new-microsite-build-checklist) · [29–45](#29-robotstxt-sitemapxml--llmstxt-per-microsite-draft-mandatory)
· [46. Myth Busters](#46-myth-busters-page-and-bottom-attached-home-invitation) · [Appendix A. Reference Code](#appendix-a-reference-code-copy-paste)

---

## 0. Canonical Breakpoint Scale

Choose breakpoints where this site's content stops fitting or becomes hard to read. The widths used in §31 and verification.md are test viewports. A change of column count, alignment or menu state can happen at a different width on each site.

**The header/hamburger breakpoint is content-dependent, not a fixed constant** — see
§3.2 for why. `1200px` is what a typical header (5–6 nav links + the full "Book
Appointment" label) requires; a lighter header (fewer links, shorter CTA) could safely use a lower
number, and a heavier one might need higher. Verify empirically per microsite rather
than copying `1200px` blindly.

### 0.1 Global Body Text Rule

Use the `microsite-aditya-ruia` responsive font sizes for every new or edited microsite, including the source and rendered `-param` pages. Each practice chooses its own typefaces, weights, colours and layouts. Apply the scale to text sizes throughout the home page, legal pages, optional sections, booking and consent dialogs, confirmation states and chatbot. Preserve readable line heights, natural wrapping, AA contrast and the existing touch-target dimensions. In component examples, nominal icon-font glyph sizes also use the multiplier. The icon boxes retain their stated dimensions. [Cardiology reference stylesheet](microsite-aditya-ruia/styles/style.css)

Set `--type-scale: .855` once on `:root` (§1). Multiply each base font size by it once, including the whole expression for fluid sizes and the size slot of a `font` shorthand. An inherited size or a token that already includes the multiplier is ready to use. Leave layout dimensions, spacing, browser zoom and image sizes independent of this multiplier.

Body paragraphs, ordinary links and list items use an 18px base and **render at 15.39px**. Use **500 (medium)** for ordinary reading text, including service descriptions, biographies, FAQ answers and legal prose. Load the 500 weight of the body font from the CDN and preserve stronger inline emphasis. Profile facts, ordinary section kickers, profile-image badges, navigation and footer links also use the body size. The hero kicker has its own smaller size below. The bottom footer disclaimer and its nested text and links render at **11.97px** at every width. Buttons, headings, form controls and widgets use their own roles below.

### 0.2 Typography Size Reference (all font-sizes, in one place)

The middle column gives **base CSS sizes before multiplication by .855**. Use the stated width thresholds for typography even when the site's navigation or columns reflow elsewhere. The last column shows representative computed font sizes in CSS pixels. For example, `font-size: calc(clamp(44px, 32px + 3vw, 72px) * var(--type-scale))` gives the doctor's name its responsive size.

| Text role | Base CSS size | Rendered size |
|---|---|---|
| Body, metadata, profile-image badges, ordinary section kickers, stat labels, navigation, Read More, footer links | 18px | 15.39px |
| Hero kicker above the doctor's name | 16px, 15px at ≤640px, weight 600 | 13.68px, 12.825px on phones |
| Doctor name in the hero | `clamp(44px, 32px + 3vw, 72px)` | 37.62px at 375px, 47.0592px at 768px, 61.56px at 1440px |
| Hero specialty heading | `clamp(30px, 2.5vw, 40px)` | 25.65px at 375px, 30.78px at 1440px |
| Hero stat numbers | 36px, 30px at ≤640px | 30.78px, 25.65px |
| Online and Offline mode names | `clamp(22px, 2vw, 26px)` | 18.81–22.23px |
| Main section headings, including About, Services, Contact, Research, Gallery and FAQ | 38px, 31px at ≤640px | 32.49px, 26.505px |
| Videos and Facebook feed section headings | `clamp(30px, 3.3vw, 38px)` | 25.65–32.49px |
| About lede and service card headings | 24px, 22px for the lede and 23px for service headings at ≤640px | 20.52px desktop, 18.81px and 19.665px on phones |
| Specialty feature, journey and contact item headings | 23px, 22px at ≤640px | 19.665px, 18.81px |
| FAQ questions | 23px, 21px at ≤640px | 19.665px, 17.955px |
| Publication titles | 22px, 21px at ≤640px | 18.81px, 17.955px |
| YouTube publication date | 15px | 12.825px |
| YouTube video card titles | Use `clamp(18px, 1.55vw, 22px)` directly, as in the reference | 18–22px |
| Header and footer brand name / role | 18px / 18px, 17px / 15px at ≤1200px, 16px / 14px at ≤480px | 15.39 / 15.39px, 14.535 / 12.825px, 13.68 / 11.97px |
| Header booking CTA | 18px, 15px at ≤1200px, 13px at ≤480px | 15.39px, 12.825px, 11.115px |
| Other primary CTAs, upload, submit and consent agreement | 18px | 15.39px |
| Booking labels, tabs, inputs, errors, calendar, tooltip and confirmation body/OK | 16px | 13.68px |
| Confirmation heading | 22px | 18.81px |
| Consent title / subheading | 26px / 20px, 22px / 19px at ≤640px | 22.23 / 17.1px, 18.81 / 16.245px |
| Consent body / scroll hint | 18px / 16px, hint 15px at ≤640px | 15.39 / 13.68px, hint 12.825px on phones |
| Footer group headings / bottom disclaimer | 20px / 14px | 17.1px / 11.97px |
| Chat launcher, name, bubbles, timestamps and input | 16px | 13.68px |
| Chat footer | 16px, 14px at ≥769px | 13.68px, 11.97px |
| Legal page title / content subheadings | 36px / 22px, subheadings 19px at ≤768px | 30.78 / 18.81px, subheadings 16.245px on phones and tablets |

For a role outside the table, use the corresponding component in the cardiology reference at the same viewport. Verify the computed size and inspect the result with the site's own font and content. [Legal styles](microsite-aditya-ruia/styles/legal.css) · [Chatbot styles](microsite-aditya-ruia/styles/chatbot.css)

---

## 1. Global Tokens

Use the token names below so shared components inherit the site's palette. Set the hues, surfaces, radii and shadows to suit this design. Apply §1.1 for colour roles and contrast.

```css
:root {
  --type-scale: .855;
  --type-body: calc(18px * var(--type-scale));
  --type-section-title: calc(38px * var(--type-scale));
  --type-item-title: calc(23px * var(--type-scale));
  --type-faq-question: calc(23px * var(--type-scale));

  /* Neutral base (60%) — placeholder values, pick per specialty */
  --bg: hsl(<brand-hue>, <low-sat>%, <96-98>%);
  --bg-2: hsl(<brand-hue>, <low-sat>%, <93-95>%);
  --bg-3: hsl(<secondary-hue>, <mid-sat>%, <95-97>%);   /* alternate section tint, §11 alternating bands */
  --surface: #ffffff;
  --surface-2: hsl(<brand-hue>, <low-sat>%, 99%);
  --border: hsl(<brand-hue>, <low-mid-sat>%, <83-87>%);
  --border-light: hsl(<brand-hue>, <low-mid-sat>%, <89-92>%);

  /* Text — dark charcoal role, never pure black, must hit AA 4.5:1 on --bg/--surface */
  --text: hsl(<brand-hue>, <20-35>%, <10-14>%);
  --muted: hsl(<brand-hue>, <10-18>%, <28-32>%);

  /* Brand (30%) — placeholder hue(s), specialty-appropriate; curated HSL, avoid plain red/blue/green */
  --brand: hsl(<brand-hue>, <mid-high-sat>%, <22-30>%);
  --brand-dark: hsl(<brand-hue>, <mid-high-sat>%, <13-18>%);
  --brand-light: hsl(<brand-hue>, <mid-sat>%, <88-92>%);
  --brand-2: hsl(<secondary-hue>, <mid-sat>%, <30-38>%);
  --brand-2-dark: hsl(<secondary-hue>, <mid-sat>%, <20-25>%);
  --brand-2-light: hsl(<secondary-hue>, <mid-sat>%, <89-93>%);

  /* Accent (10%, interactive only — see §1.2) — placeholder hue, must contrast AA against --surface */
  --accent: hsl(<accent-hue>, <high-sat>%, <40-48>%);
  --accent-dark: hsl(<accent-hue>, <high-sat>%, <32-38>%);
  --accent-light: hsl(<accent-hue>, <mid-sat>%, <94-96>%);
  --accent-rgb: <r>, <g>, <b>;   /* --accent as an RGB triplet, for rgba() tints (chatbot.css, A.6) */
  --button: var(--accent);
  --button-hover: var(--accent-dark);

  /* Example radius values for one visual treatment */
  --radius-xl: 28px;   /* cards: service, philosophy image frame, popups */
  --radius-lg: 20px;   /* hero-stat-box, gallery items, philosophy badge */
  --radius-md: 16px;
  --radius-sm: 12px;
  --radius-pill: 999px; /* all buttons/pills/badges */

  /* Example shadows, tinted with this site's hues */
  --shadow-card: 0 4px 18px hsla(<brand-hue>, 40%, 18%, .10);
  --shadow-hover: 0 12px 30px hsla(<brand-hue>, 40%, 18%, .16);
  --shadow-brand: 0 16px 36px hsla(<brand-hue>, 55%, 16%, .24);
  --shadow-accent: 0 14px 30px hsla(<accent-hue>, 65%, 35%, .30);
  --shadow-brand-2: 0 14px 30px hsla(<secondary-hue>, 40%, 22%, .24);

  --font-heading: 'Outfit', 'Inter', sans-serif;   /* Google Fonts only — Inter, Roboto, or Outfit preferred */
  --font-body: 'Inter', sans-serif;
}
@media (max-width: 640px) {
  :root {
    --type-section-title: calc(31px * var(--type-scale));
    --type-item-title: calc(22px * var(--type-scale));
    --type-faq-question: calc(21px * var(--type-scale));
  }
}
```

Pick real hue/saturation/lightness numbers per specialty; verify every text/background
pairing against WCAG AA 4.5:1 (§1.1) once real values are chosen — don't ship
the placeholder ranges above as literal CSS.

### 1.1 Colour Proportion & Contrast Rule (Hard-Bound, Mandatory)

This rule is hard-bound and non-negotiable — it applies to every microsite, every page,
and every future edit. Don't override it based on visual preference or a specific brand
ask; reconcile the brand palette to fit these constraints instead.

**The 60-30-10 rule.** Every page's colour usage breaks down as:
- **60% — Neutral base:** white, off-white, or light gray for main backgrounds.
- **30% — Brand colour:** the specialty's primary brand colour(s), used for headers,
  cards, and sub-elements — push this further than just section accents (§11): section
  backgrounds, card surfaces, headings, and dividers should all carry brand colour, not
  just a couple of buttons on an otherwise all-white page.
- **10% — Accent colour:** a bold, contrasting colour used strictly for interactive
  elements — CTA buttons and important links (see §1.2 for the one carved-out
  exception: small icon/badge accents). Never spread it into large decorative fills.

**Semantic colours stay fixed** regardless of brand palette: green = success, red =
error, blue = clickable link (unless already styled as a CTA button per §15).

**Text & readability:**
- Dark charcoal (`--text`, e.g. `#333`/`#222`-range) instead of pure black, on light
  backgrounds.
- Use the rendered sizes in §0.2 for body text, widget text and the bottom disclaimer. Check AA contrast for each role.
- Line-height 1.5–1.6× for body copy.
- Every text/background pairing must meet **WCAG AA — 4.5:1 minimum** contrast for
  normal text. Verify with the WebAIM contrast-checker logic (or equivalent) before
  finalizing any brand/accent colour, especially text on brand- or accent-coloured
  surfaces.

**How to apply:** assign the 60/30/10 roles first, then pick HSL values that satisfy
the contrast requirement — not the other way around. When adding a new CTA, badge, or
link colour, check it isn't silently expanding the 10% accent share into a background
or card fill. If an existing microsite's palette drifts from this ratio or fails
contrast, fix it as part of any styling work touching that area — don't leave a known
contrast failure in place.

### 1.2 Accent-color scope (the one exception to "CTAs only")

In practice `--accent` is used more broadly than CTAs alone: service-card
icon backgrounds, philosophy pillar icons, contact-item icons, step-circle fills,
calendar selected-date state, footer top border, hero decorative bars. **This broader
usage is the accepted standard** — read §1.1's "accent strictly for CTAs" as meaning
*don't use accent as a large background fill or section-wide decorative wash*; small
icon accents, badges, and state indicators are fine and are how the 30% brand / 10%
accent balance actually reads on the page. What is **not** acceptable: accent color as
a full card background, a full section background, or body text color.

(For the booking modal specifically, §37 is stricter: the brand colour is reserved for
primary actions there; tabs, upload, and close use neutral or outline styling.)

---

## 2. Container & Page Grid

Choose content widths and gutters that support the composition at each viewport. Full-width imagery and narrower reading columns can coexist. Give long text a comfortable line length and use consistent alignment where sections belong together.

---

## 3. Header / Navigation

With publications, the full header order is **Services → Contact → Research → Mythbuster → Dr Login → Book Appointment**. Without publications, **Mythbuster** follows **Contact** directly. Apply the same order on Home, Myth Busters and every other page with full navigation, including the mobile menu. Book Appointment is the primary action and follows the existing booking rules. Legal pages retain their Back-to-Home header.

| Label | Destination or action |
|---|---|
| Services | `#services` |
| Contact | `#contact-us` |
| Research | Include one link to the current doctor’s `#research-papers` section only when it displays at least one nonblank publication title. Otherwise omit the entire item in the full header, mobile menu and every footer (§12). |
| Mythbuster | Create the current practice’s Myth Busters page and link it here (§46). Use `myth-busters.html` in static sites and `/{{slug}}/myth-busters` in templates. Mark the link `aria-current="page"` on the destination. |
| Dr Login | `https://web.digidr.app/`. Give this link a heavier weight than the neighbouring links in both desktop and mobile navigation. |
| Book Appointment | Primary `#openBookingBtn` booking trigger. Follow the existing appointment-availability rules. |

Keep the **Blog** anchor commented out between Mythbuster and Dr Login in every full header, including Myth Busters, in both source and `-param` files. Preserve its markup and analytics attributes inside the HTML comment shown in A.2. Blog must stay out of the desktop navigation, mobile menu and keyboard tab order.

Keep About, Gallery and FAQ out of the desktop header and mobile menu. Their sections retain their anchor IDs. Footer shortcuts for Gallery and FAQ follow the rendered availability of each section.

On a secondary page, qualify each available section URL with the home page of the same doctor. Footer shortcuts have their own inventory. See [A.2 for the header markup](#a2-header).

The measurements below illustrate one header. Fit the doctor's complete name, navigation and actions to the site's own composition.
| Element | Value |
|---|---|
| Header position | `sticky; top:0; z-index:500` |
| Header shadow | `0 2px 20px hsla(<brand-hue>,45%,25%,.08)` — tint with the site's own brand hue, static (not scroll-triggered) |
| `.navbar` padding | `10px` top/bottom, `20px` gap between brand/nav/actions (rendered header height ≈78px, governed by the two-line brand-text block, not the 46px avatar) |
| `.avatar` (logo circle) | `46px × 46px`, `2px solid var(--brand-dark)` border |
| `.brand-name` | §0.2 responsive brand-name size, weight 700; full name always visible, wrapping onto additional lines when needed |
| `.brand-role` | §0.2 responsive brand-role size |
| `.nav-links a` | Body size, padding `8px 14px`, pill hover background, gap `6px` between links |
| Header CTA (`.cta-btn`) | padding `9px 18px`, §0.2 header CTA size, pill radius, `--shadow-accent` |
| Hamburger icon | `24px × 2px` bars, `5px` gap, `6px` padding |

**The doctor's header name must never be truncated.** Do not apply ellipsis, line
clamping, `white-space: nowrap`, hidden overflow, or character-count width caps to
`.brand-name`, including in mobile overrides. Use `white-space: normal`,
`overflow-wrap: anywhere`, and `min-width: 0` on its flex/grid ancestors. Let the
header grow in height to show the complete name; keep the portrait, navigation,
appointment button and menu usable without overlap. A tooltip or `title` attribute
does not replace displaying the full name. Apply this to source and `-param` sites.

Switch to compact navigation before the full name, links and booking action compete for space (§3.2). Choose a reflow that suits the header and preserves the minimum 44px tap targets.

<a id="31-nav-links-auto-shift-when-the-cta-is-hidden-mandatory"></a>

### 3.1 Navigation when the booking CTA is hidden

`.nav-links` carries `margin-left: auto` on desktop. In a flex `.navbar` (brand →
nav-links → nav-actions), an auto left-margin on `nav-links` absorbs all free space
*before* it, pushing nav-links and everything after it flush to the right edge as one
group — with no `:has()`, JS, or extra wrapper markup required.

**Why this matters:** if a microsite's CTA (`.cta-btn` / "Book Appointment") is removed
from the DOM or hidden (`<a id="openBookingBtn" hidden>` — see the accompanying
`.cta-btn[hidden] { display: none; }` override, needed because the class's own
`display: inline-flex` would otherwise beat the browser's default `[hidden]` styling),
`nav-actions` collapses to zero visible width on desktop. Because `nav-links` already
owns the auto-margin, it automatically becomes the rightmost element and hugs the right
edge — it does **not** stay stranded in the middle of the header the way it would under
a plain `justify-content: space-between` layout (where a 3-item flex row keeps the
middle item roughly centered regardless of the last item's width).

Reset `margin-left: 0` on `.nav-links` inside the mobile dropdown breakpoint (`≤1200px`,
or whatever value §3.2's measurement gives) — once
`.nav-links` becomes `position: absolute; left:0; right:0`, the auto margin is
irrelevant to layout but should be neutralized for clarity.

If using another header composition, verify that navigation still uses the available space when the booking CTA is hidden.

### 3.2 The desktop-nav crush zone (bug class — verify on every microsite)

**Definition:** a "crush zone" (or dead zone) is a range of viewport widths, strictly
between the full-desktop layout and the hamburger breakpoint, where the header is
broken in a third way that's neither the desktop nor the mobile design — not a
hamburger-menu bug, not a full-desktop bug.

**Symptom:** somewhere in that range, the doctor's name shrinks to a sliver (e.g.
"D...") while the nav links sit crammed right next to it.

**Root cause:** `.navbar` is a flex row of `brand` → `nav-links` → `nav-actions`.
`nav-links`'s links are `white-space: nowrap`, so that box can't shrink below its
intrinsic content width. `.nav-actions` is explicitly `flex-shrink: 0`. That leaves
`.brand` — which has no `min-width` and default `flex-shrink: 1` — as the *only* item
absorbing 100% of any shortfall. As the viewport narrows past the point where the full
row still fits, `.brand`'s box (and therefore `.brand-name`'s truncated text) gets
squeezed continuously smaller, all the way down to a few px, before the hamburger
breakpoint finally rescues it. With 6 nav links and the full "Book Appointment" label, this
crush zone measured **1030px–1180px**, so a hamburger breakpoint set at `1030px` sat
comfortably inside its own crush zone rather than above it.

**Fix:** the hamburger/mobile breakpoint must sit *above* this crush zone, not at an
arbitrary round number. Measure it, don't guess it:

1. Load the page at full desktop width and shrink the viewport in ~10–15px steps.
2. Watch `.brand-name`'s rendered width (or just watch for the name visibly shrinking
   while nav-links stays full width) — note the width where it first starts shrinking
   below its natural size.
3. Set the hamburger breakpoint at least ~20px above that measured point, as a safety
   margin. In the example above the crush started at `1180px`, so the breakpoint goes
   to `1200px`, which eliminates the crush zone entirely — the header snaps cleanly
   from full-width desktop nav directly to the compact mobile/hamburger layout with no
   in-between crushed state.
4. Re-test with a longer doctor name (50+ characters, including a long single word) — a heavier
   name or a nav with more links pushes the crush zone's start wider still, so the
   safe breakpoint number is specific to each microsite's actual header content, not a
   fixed constant to copy without re-checking.

This is a structural class of bug, not a one-time fix — check for it on every new or
edited microsite header, especially ones with more nav links, a longer brand name, or
a wider CTA label than the example above.

---

### 3.3 Profile quick-action rail

Build one **Share / QR / Call / WhatsApp** group immediately after the navbar inside the sticky header. Use it on Home and Myth Busters in both source and `-param` sites. The same nodes form the mobile strip when the hamburger is closed. Keep hero social icons separate and preserve the legal pages’ Back-to-Home layout.

**Share** sends the public profile link. **QR** opens KYD-QR Studio to share or download a branded PNG. [A.2b](#a2b-adaptive-qr-card) inserts QR after Share only when the rail supplies a QR image URL. Without it, keep **Share / Call / WhatsApp** with no empty slot. Contact availability never controls QR. A missing phone or WhatsApp number keeps that contact visible and disabled.

The table shows one way to present the shared controls. Keep the section ownership, action order, contact states, live feedback and overlay behaviour when adapting the appearance.

| Detail | Desktop rail example | Mobile header example |
|---|---|---|
| Placement | Fixed, flush right, vertically centered with `top:50%` and `translateY(-50%)`. One column, zero gap, 48 × 48px targets. Round the two outer left corners to 15px and add a soft shadow. | At ≤640px, or on a coarse pointer in landscape at ≤480px high, place a full-width row beneath the navbar in normal header flow. Minimum target 44 × 44px. |
| Spacing and icons | Use Font Awesome share-nodes, phone and WhatsApp plus the inline QR SVG from A.2b. Center each glyph in a 22px box. Nominal glyphs are 20px for Share/Call and 23px for WhatsApp, before applying the §0.1 type scale. | Show **Share**, **QR** when available, **Call** and **WhatsApp**. Keep the QR symbol legible alongside the 18px contact glyphs. Stack icons above labels on narrow strips if needed. Use a 5px icon/label gap and `justify-content:space-evenly` with zero horizontal padding so outer and inner spaces match. |
| Colour | Share uses the brand fill and contrasting ink. QR uses the practice’s dark and action colours with a light scanner symbol. Call uses a light brand tint and dark handset (cardiology uses rose `#efc9d1` with burgundy ink). WhatsApp uses `#25d366` and dark green ink. Disabled controls keep their respective colours. | Use a slightly translucent dark brand background (92% opacity, 10px backdrop blur) with light labels/icons. Keep the space between targets clear. |
| Labels and layers | On hover or keyboard focus, show **Share Profile**, the **View QR code** portrait invitation, **Call Doctor** or **WhatsApp** to the left. An unavailable contact shows **Not Enabled**. Keep the rail below open overlays. | Keep each rendered action name visible, including **QR** when present. Show disabled tooltips beneath their control on focus or hover. Preserve room for a second row if manual copying is needed. |
| Copy confirmation | After the profile URL is copied to the clipboard, show **Profile link copied.** above the rail. Crossfade the Share glyph to a copy-and-check icon over 160ms. Restore the Share glyph and clear the message after two seconds. | Place the same live message below the strip. Keep the button size and **Share** label stable. With reduced motion enabled the glyphs switch instantly at both breakpoints. |

Use [A.2a](#a2a-quick-action-rail) for the base rail and [A.2b](#a2b-adaptive-qr-card) for the adaptive card, launcher and PNG renderer. Rail Share opens the browser/system share sheet from a user click, with clipboard and manual-copy fallbacks. Call opens the dialer. WhatsApp opens the same direct practice chat as the WhatsApp social icon. Missing contacts stay visible, keyboard discoverable and inert. Use the existing analytics listener (§40). See [verification.md, rail checks](verification.md#header-quick-action-rail) and [parameterization.md, rail fields](parameterization.md#5c-profile-quick-action-rail).

## 4. Hero Section

**Keep the hero kicker compact.** When the specialty appears as a short label above the doctor's name, style it with the §0.2 hero kicker size and the body's semibold face. Use content-sized padding and let a long specialty wrap. The doctor's name should lead the hierarchy on phones and desktops. Use the larger specialty heading size only for a separate heading.

**No extra promotional heading or descriptive paragraph.** Do not add a slogan heading
such as “Growing up, together.” or a supporting marketing paragraph such as “From first
smiles to new school days…”. These are not required hero elements and must be omitted,
including from custom hero designs and `-param` versions. Keep the doctor's name, specialty/profile details, statistics, social links and appointment action (§33). Preserve the large portrait in its designated section.

**Keep profile-image badges short and compact.** Use at most one brief, factual label
(2–3 words, e.g. “Pediatric care”) with an optional small icon. Do not use long slogans,
stacked heading-and-description text, or wide banner-like badges around the portrait.
Use the **15.39px** badge size. Shorten the wording or adjust the padding to fit. Prefer content-sized badges with `8px 14px` padding and an `18–20px` icon,
placed beside or below the image in normal flow. A badge must not cover the doctor's
face or body, obscure the profile image, or overflow at any breakpoint. Allow wrapping
and auto height when needed; never clip or truncate a label to make it fit. Apply this
to custom heroes and `-param` versions too. The wording restrictions in §42 also apply.

**Make the doctor portrait a major visual element.** Give it enough space and source resolution for the patient to recognise the doctor's face immediately on desktop, tablet and phone. Choose the crop, aspect ratio, placement and loading priority for the rendered composition. Keep the face clear of text, controls and decorative layers. At narrow widths, recompose the surrounding content so the photograph stays prominent and the appointment action remains easy to find. A compact header avatar cannot fulfil this requirement.

Design the hero around the name, profile facts, three statistics, social actions and appointment action (§33). An editorial layout could place the portrait beside an oversized name and run the statistics beneath both. Another could group the profile details beside a broad portrait. Choose a treatment for this site and preserve the template's portrait owner.

**Hero profile details use semibold text.** Set qualification/education, medical registration,
fellowship (when supplied) and language lines to `font-weight: 600`, including their labels
and nested text values. Keep the §0.2 body size of **15.39px** at every viewport, natural
wrapping and at least **4.5:1** contrast against the actual hero surface. Load the 600 weight
or a variable range containing it through the font CDN. Apply this to source and rendered
`-param` versions. Preserve the separate typography roles for the doctor's name, specialty,
stat numbers and buttons; do not override icon-library font weights.

Stat numbers **must** animate as live counters (IntersectionObserver threshold `0.4`,
`1400ms` cubic-ease-out, triggers once, respects `prefers-reduced-motion`, preserves
`+`/`%`/`k` suffixes) — this is non-negotiable. Use the shared counter in Appendix A.13:
mark each number with `data-counter`, and the script reads the target and suffix from the
element's own text (`15+`, `20k+`, `20,000+`). Don't use `data-count-to` / `data-suffix`
attributes: they show the wrong number once the page is templated (parameterization.md §4).

Hero markup: Appendix A.3.

---

## 5. About Section

Keep the doctor's biography in About and provide an appropriate line length for reading. If this section owns the large profile portrait, apply §4's portrait guidance here. A site, including a Rays Medical site, may place the text and image in any arrangement that preserves their reading order and reflows well.

**Read More toggle** — copy the code in §24 verbatim. Clamp value: `7` lines via
`-webkit-line-clamp`. The toggle uses the §0.1 body size.

---

## 6. Services Section

**Avoid plain divider grids.** For services, consultations and similar sections, avoid the pattern of equal columns on a single flat background, each marked by a long hairline and the same icon. Use the content to guide the composition. For example, when services follow stages of care, group them into preparation, procedure and recovery, and give each group a distinct visual cue that also works when stacked on a phone. Preserve the configured service order. Use dividers sparingly where they help readers follow a group.

Keep each service's heading, description and specialty icon together within Services. Choose the presentation for the practice. A typographic list, illustrated groups or a grid can all work. Make each heading clear and check uneven totals and long descriptions on wide and narrow screens. §23 includes one optional grid implementation.

---

## 7. Care Philosophy (Split-Screen)

These dimensions apply to the default Care Philosophy design. See §39 for custom designs that preserve the required fields.

| Element | Value |
|---|---|
| Section padding | `20px 0` |
| Layout | grid `0.9fr 1.1fr`, `gap:56px` → 1 column at `≤1100px` |
| Image frame | `max-width:460px`, fixed `height:440px`, `5px solid var(--brand-dark)` border, `--radius-xl` |
| Floating credential badge | padding `14px 18px`, `--radius-lg`; icon `40px × 40px` (`16px` glyph); both labels use the §0.1 body size |
| Pillars list | `gap:26px`, `margin-top:30px`; connecting rail `2px` dashed via `repeating-linear-gradient` |
| Pillar icon | `52px × 52px` circle, `19px` glyph; index badge `20px × 20px`, 8.55px numeral |
| Pillar heading and copy | §0.2 specialty item heading and body sizes |

---

## 8. Consultation Journey (4-Step Timeline)

These dimensions apply to the default Consultation Journey design. See §39 for custom designs that preserve the required fields.

| Element | Value |
|---|---|
| Section padding | `20px 0`; header `margin-bottom:56px` |
| Timeline container | `max-width:900px`; connecting line `2px` |
| Step grid | `1fr 84px 1fr`, `column-gap:32px`; steps stack with `margin-top:44px` between them |
| Step-number chip | `26px × 26px` circle, 11.115px numeral |
| Step circle (main icon) | `64px × 64px`, `3px` border, `24px` glyph |
| Hover animation | `transform: scale(1.06)` on the step circle — **no rotation/glow**, despite earlier design notes describing "rotate and glow on hover." Treat scale-only as the accepted implementation unless a specific microsite wants to add a rotating dotted ring instead. |
| Step heading and copy | §0.2 journey item heading and body sizes |

**Breakpoint `≤900px`** (one cutoff, per §0 — not a separate 760px one): rail
moves to `left:27px`; grid becomes `56px 1fr`, `column-gap:20px`; step gap tightens to
`36px`; step circle shrinks to `56px` (glyph `20px`).

Accent color: set the step colour once (Appendix A.6 uses `--accent` for every step), or
genuinely vary it per step (e.g. alternate `--accent`/`--brand`). Don't write duplicate
per-`nth-child` rules that all resolve to the same value — that is dead code.

Markup and CSS for the default Journey design: Appendix A.6. Care Philosophy (§7): Appendix A.5.

---

## 9. Testimonials (removed)

**No microsite has a Testimonials section.** Do not add one, and do not add a
"Testimonials" link to the header, mobile menu, or footer nav. The section number is kept
only so existing cross-references (§N) stay stable. Parameterized builds must not emit
`{{#testimonials}}`, `testimonial_title`, or `testimonial_subtitle`.

---

## 10. Practice Gallery

On a parameterized homepage, use exactly one `{{#images}}` loop, inside `#gallery`. The homepage footer checks the rendered thumbnails. Repeating the loop in a shortcut can leave the gallery empty on the live profile. See [conditional gallery markup](parameterization.md#5h-conditional-gallery).

**Default gallery count: three images.** New microsites ship with exactly three
selected gallery images unless another count is explicitly requested. Use three
images in parameterized preview/sample data too; retain the backend `images` loop
so configured galleries can support other counts. Do not add a fourth default image.

Choose a gallery composition that works with the supplied images, including uneven totals and different crops. Preserve the image order, meaningful alt text, lazy loading and the keyboard-accessible lightbox. Visitors must be able to open each image, move in either direction and close with Escape or the visible close control. Keep the image and controls within the visible viewport and use the shared overlay token (§16).

`dvh` above means **dynamic viewport height** — like `vh`, but it recalculates when a
mobile browser's address bar/toolbar shows or hides, so a modal sized with `dvh` won't
be clipped or leave a gap as the browser chrome appears/disappears. Prefer `dvh` over
`vh` for any full-height overlay; only fall back to `vh` inside an `@supports not
(height: 1dvh)` block for older browsers (see §13.2 for that fallback pattern).

---

## 11. Booking Modal

When a patient switches between **Clinic Visit** and **Online Consultation** in an open dialog, reveal the visible form rows from top to bottom. Apply the same behaviour on the home and Myth Busters pages in both source and rendered `-param` sites. Use the working `animateModeChange()` example in Appendix A.18(C), inside the existing `setActiveTab()` handler.

Fade each row from 25% to full opacity over 210ms with `ease-out`, starting successive rows 24ms apart. Keep the layout still, the fields interactive and the close button reachable throughout. A rapid switch continues each row from its current opacity. Opening the dialog or selecting the active tab leaves the rows at rest. With reduced motion enabled, show all fields immediately and cancel any reveal in progress. Preserve entered patient details and the existing mode-specific date and time reset.

The following measurements describe the reference dialog. Choose dimensions that keep all fields, validation messages and actions usable on this site's screens.

| Element | Reference value |
|---|---|
| Overlay z-index | `700`; padding around dialog `20px` |
| Dialog | `width:min(600px,96vw)`, `max-height:90dvh`, `radius:20px` |
| Header | sticky, padding `20px 32px 0`, `2px solid var(--border)` bottom border |
| Close (×) | `28px` glyph, icon-only hit area |
| Tabs (Clinic Visit / Online) | padding `10px 20px`, 13.68px type |
| Form body | `gap:12px`, padding `0 32px 32px` |
| Inputs/selects/textarea | padding `11px 14px`, `1.5px` border, `10px` radius, 13.68px type |
| Error text | 13.68px, fixed semantic error red (e.g. `#dc2626`) — semantic colors don't vary by brand palette, per §1.1 |
| Calendar popover | `radius:14px`, padding `14px`, `min-width:280px`; day cells `aspect-ratio:1/1`, 13.68px type; nav buttons `30px × 30px` |
| Upload button | padding `9px 18px`, pill, 15.39px type |
| Upload preview thumb/icon | `42px × 42px`; remove button `30px × 30px` |
| Consent checkbox | `18px × 18px` |
| **Submit button** | full width, padding `14px`, pill, 15.39px type, weight 700 |
| Loader spinner | `46px × 46px`, `4px` border |
| Confirmation popup | width `380px`, padding `34px 30px`, `--radius-xl`; icon `52px`; 18.81px heading, 13.68px body and OK label, OK button padding `11px 34px` |

Use the booking and consent roles in §0.2, including dynamically inserted confirmation messages.

Reflow the form before labels or controls become crowded. Test the date picker, consent panel and action buttons with the phone keyboard open.

**Font must match the site, not the browser's default UI font (mandatory).** `input`,
`select`, `textarea`, and `button` do **not** inherit `font-family` from `body` by
default in any browser — without an explicit override they silently render in the
OS/browser's UI font instead of `var(--font-heading)`/`var(--font-body)`, which reads
as a jarring, obviously-wrong font swap the moment a user clicks into a field. Every
form control and button inside the booking modal (`.booking-field input/select/
textarea`, `.booking-tab`, `.booking-submit-btn`, `.booking-upload-btn`, the calendar
nav buttons) must carry `font-family: inherit;` so it picks up the body's font. The
Appendix A.10 CSS does this — keep it that way on every new field
or button added to the form, since it's the kind of omission that's invisible in a
design mock and only shows up once real text is typed into a live input.

**Consent checkbox label (mandatory, exact wording).** Every microsite's booking modal
— on `index.html` — uses this label, verbatim:

```html
<label for="consentCheckbox">I agree to the Privacy Policy and consent to Dr. {{full_name}} and DigiDr using my details to provide my consultation. I can withdraw consent or request data deletion at info@digidr.app.</label>
```

- The doctor name follows the page's own convention: `Dr. {{full_name}}` on param/live
  builds, the site's hardcoded `Dr. <Name>` on non-param sites, `Dr. [Doctor Name]` in
  the Appendix A.10 reference markup. Never use a name different from the one in the page's
  `.brand-name`.
- Do not reintroduce the old "I consent to share my provided details with the doctor."
  wording or the longer "technology provider … corrected or erased" variant.
- "Privacy Policy" is plain text (no link) unless a link is requested explicitly.
- Keep the `consentCheckbox` id and the `if (!consentGiven)` validation in
  `script/index.js` untouched — only the label text changes.

---

## 12. Footer

Design one footer for the microsite and reuse it across its home and legal pages (§36). Keep the brand identity and small portrait, tagline, social links, quick and legal links, visitor count, copyright and bottom disclaimer together here. Choose the grouping, alignment and responsive treatment for the site. Preserve the footer disclaimer wording and its 11.97px type with AA contrast on every page. Footer navigation and copyright use the §0.1 body size.

Include **Research** once in Quick Links on every page, including Myth Busters and both legal pages, only while the same doctor’s home page displays a titled publication. Otherwise omit the link, label and wrapper completely. Leave no gap, disabled substitute, focus stop or click event. Use the same availability decision as the header and mobile menu. See [A.7a](#a7a-research-and-articles) and [parameterization.md §5d](parameterization.md#5d-research-and-articles).

---

## 13. Chatbot Widget

Full spec below. The complete stylesheet is Appendix A.16 and the script (`chatbot.js`,
identical on every microsite) is Appendix A.19. Chatbot colors follow the same
placeholder rule as §1: define
`--chatbot-primary: var(--accent)` and `--chatbot-primary-hover: var(--accent-dark)` so
the widget automatically inherits that site's own accent hue rather than hardcoding one.

**No chatbot suggestions (mandatory for both standalone and `-param` sites).** Do not
create `chatbot.suggestions`, `.chatbot-suggestions`, `#chatbotSuggestions`, suggestion
wrappers, quick-reply chips or their navigation arrows. Do not add code that injects or
activates them, and do not leave an empty band for them. The window contains its header,
message history, message input/send controls and disclaimer only. Legacy unused suggestion
variables in the shared backend script are not permission to build suggestion UI.

### 13.1 Collapsed bubble (FAB)

| Element | Value |
|---|---|
| Position | `fixed; bottom:40px; right:28px; z-index:9999` |
| Expanded-label state | `min-width:100px`, `height:50px`, padding `7px 16px 7px 10px`, pill radius |
| Icon-only collapsed state | `54px × 54px`, padding `5px` |
| FAB image | `32px × 32px` (expanded) / `36px × 36px` (collapsed icon-only) |
| Label text | 13.68px |
| Notification badge | `18px × 18px` circle, 7.695px numeral, fixed alert-red background (not brand-tinted — a notification dot should read as "new/urgent" consistently across every microsite) |

Desktop (`≥769px`): nudge right edge to `right:44px`.
Mobile (`≤480px`): wrap positioned `left/right:16px; bottom:28px`; expanded-label state
`min-width:98px`, `height:52px`; collapsed icon-only `56px × 56px`.

### 13.2 Expanded chat window

Example dimensions for a compact window:

| Breakpoint | Width | Height |
|---|---|---|
| Base / tablet default (`481–768px`) | `400px` (max `calc(100vw - 24px)`) | `min(580px, calc(100dvh - 110px))`; max-height uses the same cap |
| `≥769px` (desktop) | `340px` | `min(420px, calc(100dvh - 110px))`, max `440px` |
| `≤480px` | `100%` of the inset wrapper | `min(580px, calc(100dvh - 96px))`, radius `20px 20px 8px 8px` |
| Landscape phone (`max-height:500px and max-width:480px`) | — | `calc(100dvh - 84px)` |

Keep the chat window compact and within the visible viewport, including in landscape and with the keyboard open. Let the message list scroll while the input, send and close controls stay reachable. Use dynamic viewport sizing with an appropriate fallback.

### 13.3 Chat window internals

| Element | Value |
|---|---|
| Header padding | `16px 18px` (base) → `10px 14px` (desktop) → `10px 16px` (landscape mobile) |
| Header accent underline | `3px` |
| Header avatar | `44px × 44px` (base) → `40px × 40px` (landscape mobile) |
| Bot/agent name | 13.68px |
| Close button | `36px × 36px`, `22px` glyph |
| Message area padding | `20px 18px 12px`, `gap:14px` |
| Message avatar | `32px × 32px` |
| Message bubble | padding `12px 16px`, `20px` radius (near corner `6px`), 13.68px type, line-height `1.5` |
| Timestamp | 13.68px |
| Typing indicator dots | `6px × 6px` |
| Input wrap | padding `10px 16px`, `16px` radius, `min-height:48px` |
| Textarea | 13.68px type, `max-height:100px` |
| Send button | `44px × 44px`, `14px` radius, `18px × 18px` icon |
| Footer/disclaimer | 13.68px through 768px, 11.97px from 769px, padding `4px 16px 12px` (base) → `2px 14px 8px` (desktop) |

**Contrast note:** bot and user message bubbles both use a white `#ffffff` fill,
distinguished only by text color (`var(--text)` bot vs `var(--accent-dark)` user) and a
subtle shadow/border tint, relying on left/right alignment as the primary visual cue.
Acceptable as-is (alignment is a valid distinguishing signal), but if a future
microsite's chat messages don't have a strong left/right alignment split, give bot vs.
user bubbles distinct background tints instead of relying on text color alone.

**Font must match the site, not the browser's default UI font (mandatory).** The
chatbot is a separately-authored module (`chatbot.css`) layered on top of the page, so
it's easy for it to quietly drift onto a generic sans-serif instead of the specialty's
own type. Same root cause as the booking modal above: `<button>` and `<textarea>` don't
inherit `font-family` from `body`. The Appendix A.16 stylesheet gets this right, and the
pattern must be kept exactly:
- Plain text elements inside the widget (header name, timestamps, footer disclaimer)
  inherit correctly already, since they're `<p>`/`<span>`/`<div>` — no action needed.
- Every **interactive, text-bearing** element needs an explicit override:
  `.chatbot-fab { font-family: inherit; }` (a `<button>`), and
  `.chatbot-msg-bubble` and `.chatbot-input` both set
  `font-family: var(--font-body, 'Inter', sans-serif);` — the `var(...)` form (rather
  than plain `inherit`) is deliberate here because the message bubbles can be
  generated/re-parented by the chat script after initial load, so tying them directly
  to the site's font token (with a same-family fallback) is more robust than relying on
  inheritance from whatever happens to be their DOM parent at that moment.
- Icon-only controls (`.chatbot-send-btn`, `.chatbot-header-close`) carry no text, so
  they don't need a font-family override — don't add one just for completeness.

---

## 14. Banner Module (Promotional Hero Banner)

`banner-module.css`/`banner-module.js` inject a
single promotional image directly above the hero content, driven by data attributes on
the container (`data-banner-active`, `data-banner-start`/`-end` for scheduling,
`data-banner-src`/`-src-mobile`, `data-banner-href`).

| Element | Value |
|---|---|
| Desktop image | `16 / 2.5` aspect-ratio |
| Mobile image (`≤768px`) | `16 / 5` aspect-ratio, separate `<source>` swapped via `<picture>` |
| Container padding/radius | reduced at `≤768px` (site's standard `.container` gutters apply) |

**Integration pattern (keep exactly):**
- Use `<picture>` with a `media="(max-width:768px)"` `<source>` pointing at the
  mobile-specific image, falling back to the desktop `<img>` — never rely on CSS
  `object-fit` alone to adapt a single asset across that aspect-ratio change.
- `data-banner-active="false"` hides the banner entirely (no active campaign) —
  every microsite should ship with a working inactive state, not just an active demo.
- `loading="eager"` on the banner image (it's above-the-fold, unlike gallery/about
  images which should stay `loading="lazy"`).

Markup, `banner-module.css` and `banner-module.js`: Appendix A.17.

---

## 15. Button Standards (Unified Scale)

> **Superseded in part by §34 and §37 (latest rules win):** primary actions (CTAs, Submit /
> Review, I Agree) keep the solid fill below. Secondary controls (the booking-modal tabs,
> upload button, and close button) use neutral or outline styling, and the About Read More
> toggle is a subtle text link. Wherever this section says "every button is solid", read it as
> "every *primary* button is solid".

**Every button uses the primary/accent color as a solid background — no outline-only or
ghost-button variants, anywhere.** That includes the hero's "secondary" CTA: it is a solid
`--button` fill, not a transparent/outline button that fills in only on hover. There is
no visually distinct "secondary" button style; if a page needs two buttons
side by side with different emphasis, differentiate with size/placement (e.g. a filled
primary next to a smaller filled button), not with fill-vs-outline.

Don't let CTA buttons drift into many different padding pairs and font sizes. Use this
scale — **every row below is a solid `--button`-background fill**:

| Button role | Padding | Font-size | Radius | Example |
|---|---|---|---|---|
| Primary CTA (large) | `14px 30px` | 15.39px | pill | Hero CTA, contact CTA |
| Header/nav CTA | `9px 18px` | §0.2 header CTA size | pill | "Book Appointment" in header |
| Modal/dialog primary button | `14px` (full width) | 15.39px | pill | Booking submit |
| Small/inline button | `9px 18px` | 15.39px | pill | Upload button |
| Compact dialog button | `11px 34px` | 13.68px | pill | Confirmation-popup OK (small secondary dialog only) |

Use the responsive header CTA size for navigation and the primary or compact dialog size for the corresponding action (§0.2).

All buttons share the same fill/hover pattern: `--button`/`--button-hover` solid
background, white text, with `--shadow-accent`-family shadow, `3px` lift + shadow
deepen on hover (hover darkens to `--button-hover`, it never inverts to
outline/transparent).

**Known gotcha reminder** (§26): if a button label is wrapped in a
`<span>` (e.g. `<span class="cta-text-desktop">`), the global reset's `span { color: ...
}` rule beats inherited button text color — always add an explicit
`.your-btn-class span { color: #fff; }` override and verify with `getComputedStyle`.

---

## 16. Overlay / Backdrop Colors (Unified)

Don't give different full-screen overlays different backdrop colors. **Use one token,
defined in `:root` with the §1 tokens, everywhere:**

```css
--overlay-backdrop: rgba(<near-black-or-brand-dark>, 0.7);
```

This is a neutral dark overlay independent of the specialty's brand palette — a
near-black or a very dark tint of `--brand-dark` both work; opacity around `0.7` is the
target (anywhere between `.6` and `.85` reads fine, but pick one). Use this single token
for the booking-modal backdrop, the gallery-lightbox backdrop, and any future
full-screen overlay (confirmation popups, image viewers). Don't let different
components on the same page invent their own overlay darkness.

---

## 17. Images & Lighthouse / Performance Checklist

**People in images — mandatory for future image generation and selection.** Only the
doctor's portrait may include an adult, and that portrait must show only the doctor.
For **pediatrician microsites only**, non-portrait images may also show children, with
**no adults**: no parents, caregivers, staff or doctors in those scenes. All other
images must be **people-free**, including About, Care Philosophy, gallery, banner and
background imagery. Use empty clinic interiors, equipment, objects, nature or abstract
specialty imagery as appropriate. Apply this to new/replacement images and to images
carried into a new `-param` copy. State the restriction in generation prompts and visually
inspect every result before use; a suitable alt text does not make a noncompliant image pass.

Apply to every microsite:

1. **Local assets over hotlinked images.** Portrait, about, philosophy and gallery photos
   are served from `assets/`. Don't hotlink stock photos (e.g. Unsplash URLs with
   query-string sizing such as `?w=1400&q=80`); download them and serve them locally — hotlinking
   a third party is a Lighthouse and reliability risk (no caching control, dependent on
   an external host staying up, no control over compression).
2. **Explicit dimensions or `aspect-ratio`.** Every content image needs either
   width/height attributes or a CSS `aspect-ratio` (as gallery/about/philosophy frames
   already do) to prevent layout shift (CLS) while loading.
3. **`loading="lazy"` on everything below the fold** (about photo, philosophy photo,
   gallery images). The hero
   portrait and the promotional banner image are above-the-fold and should stay
   `loading="eager"` (or omit the attribute, which defaults to eager).
4. **Compress and size-match before upload.** Don't ship a 1400px-wide source image
   into a 460px display frame (as the philosophy image frame does) — generate/export at
   roughly the largest size the layout will ever display it at (accounting for standard
   2x/3x pixel-density variants only where the design genuinely needs crispness on
   retina, e.g. the hero portrait).
5. **Prefer modern formats** (WebP/AVIF) with a JPEG/PNG fallback where the target
   browser support requires it; this workspace currently ships plain PNG/JPG — flag as
   a future improvement rather than a blocking requirement for now.
6. **Always load Google Fonts via the official CDN.** On every microsite page,
   including parameterized templates, link the stylesheet from `fonts.googleapis.com/css2`
   with `display=swap`, preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`
   as in Appendix A.1, and include a system fallback in each font stack.
7. **No placeholder or broken external image URLs** — generate real images per
   the existing "No Placeholders" rule (generate real images, never a placeholder
   URL); this checklist just adds the
   performance dimension on top of that content rule.

---

## 18. Two Structural Additions Beyond the Original 10-Section List (Contact & Lightbox)

Keep the clinic's address, phone, email and appointment action in Contact (`#contact-us`). Every displayed Gallery has click-to-enlarge images with keyboard navigation (§10).

### 18.1 Contact Section — Full Spec

Group the clinic address, contact details and booking action so patients can locate and use them quickly. Choose the composition and alignment for the site. Test long addresses, email addresses and the missing-value states in §35 without losing the association between labels and values.

---

## 19. Section Vertical Rhythm Summary

Keep related elements close enough to read as a group. A label should sit closer to its value than to the next field, and a heading should visibly introduce the content beneath it. Use more space where a new topic begins or where the portrait needs breathing room. At section boundaries, judge the *combined* gap from the last visible element to the next heading. Bottom and top padding can each look reasonable in isolation and still leave an oversized empty band.

Check those relationships again when columns stack on a phone and when optional content disappears. Collapse empty wrappers and adjust margins or padding where gaps interrupt reading. Preserve comfortable line spacing and room to tap controls. Choose the spacing that works for the composition at each width.

---

## 20. Project Folder Structure & File Conventions

Specialty folders in this workspace — this table is the **single canonical list**
of specialties. `Tag slug` is the exact string used as the Clarity
`clarity('set', 'specialty', '<slug>')` value (§27) — always reuse the slug below for
a given specialty, never invent a new spelling/casing for the same specialty. `Services icon`
is the one Font Awesome icon (`fa-solid <icon>`) used on every Services card for that
specialty (§6; parameterization.md §1 "Loops"):

| Folder | Specialty | Tag slug | Services icon |
|---|---|---|---|
| `microsite-ayurvedic` | Ayurvedic Medicine | `ayurvedic` | `fa-leaf` |
| `microsite-cardiology` | Cardiology | `cardiology` | `fa-heart-pulse` |
| `microsite-cardiothoracic-surgery` | Cardiothoracic Surgery | `cardiothoracic-surgery` | `fa-heart-pulse` |
| `microsite-dentist` | Dentistry | `dentist` | `fa-tooth` |
| `microsite-ent` | ENT (Ear, Nose & Throat) | `ent` | `fa-ear-listen` |
| `microsite-gastroenterology` | Gastroenterology | `gastroenterology` | `fa-pills` |
| `microsite-general-medicine` | General Medicine | `general-medicine` | `fa-stethoscope` |
| `microsite-general-physician` | General Physician | `general-medicine` | `fa-stethoscope` |
| `microsite-homeopathy` | Homeopathy | `homeopathy` | `fa-mortar-pestle` |
| `microsite-intensivist` | Intensivist / Critical Care | `intensivist` | `fa-heart-circle-bolt` |
| `microsite-neurology` | Neurology | `neurology` | `fa-brain` |
| `microsite-oncology` | Oncology | `oncology` | `fa-ribbon` |
| `microsite-orthopedics` | Orthopedics | `orthopedics` | `fa-bone` |
| `microsite-pediatrician` | Pediatrics | `pediatrician` | `fa-child-reaching` |
| `microsite-plastic-surgery` | Plastic & Cosmetic Surgery | `plastic-surgery` | `fa-wand-magic-sparkles` |
| `microsite-radiology` | Radiology | `radiology` | `fa-x-ray` |
| `microsite-urology` | Urology | `urology` | `fa-droplet` |
| `Pediatric Dentistry` | Pediatric Dentistry | `pediatric-dentistry` | `fa-tooth` |
| `Oncology - Breast Cancer` | Breast Oncology | `breast-oncology` | `fa-ribbon` |
| `Endocrinology and Diabetology` | Endocrinology / Diabetology | `endocrinology-diabetology` | `fa-stethoscope` |
| `Dermatology` | Dermatology | `dermatology` | `fa-hand-dots` |
| `Ophthalmology` | Ophthalmology | `ophthalmology` | `fa-eye` |
| `Pulmonology` | Pulmonology | `pulmonology` | `fa-lungs` |
| `Rheumatology` | Rheumatology | `rheumatology` | `fa-bone` |
| `Unani` | Unani Medicine | `unani` | `fa-leaf` |
| `Nephrology` | Nephrology | `nephrology` | `fa-droplet` |
| `Neuropsychiatry` | Neuropsychiatry | `neuropsychiatry` | `fa-brain` |
| `Anaesthesiology` | Anaesthesiology | `anaesthesiology` | `fa-stethoscope` |
| `Cardiothoracic Surgery` | Cardiothoracic Surgery | `cardiothoracic-surgery` | `fa-heart-pulse` |
| `Clinical Psychology` | Clinical Psychology | `clinical-psychology` | `fa-comments` |
| `General Surgery` | General Surgery | `general-surgery` | `fa-user-doctor` |
| `Geriatrics` | Geriatrics | `geriatrics` | `fa-person-cane` |
| `Haematology` | Haematology | `haematology` | `fa-droplet` |
| `Neurosurgery` | Neurosurgery | `neurosurgery` | `fa-brain` |
| `Nuclear Medicine` | Nuclear Medicine | `nuclear-medicine` | `fa-atom` |
| `Obstetrics` | Obstetrics | `obstetrics` | `fa-person-pregnant` |
| `Pathology` | Pathology | `pathology` | `fa-microscope` |
| `Psychiatry` | Psychiatry | `psychiatry` | `fa-brain` |
| `Surgical Oncology` | Surgical Oncology | `surgical-oncology` | `fa-ribbon` |
| `Vascular Surgery` | Vascular Surgery | `vascular-surgery` | `fa-heart-pulse` |

When adding a brand-new specialty not listed above: add it to this table first (folder
name, display name, a lowercase-hyphenated tag slug and a Services icon), in the same commit
that adds the folder — don't let a new specialty slug get invented ad hoc in a microsite's code.

Each specialty lives in its own folder, one subfolder per microsite variant:

```
<Specialty>/microsite-<specialty>-<n>-<gender>/
  index.html
  myth-busters.html    ← dedicated Myth Busters page (§46, Appendix A.20)
  privacy-policy.html
  terms-of-service.html
  robots.txt           ← SEO draft, see §29
  sitemap.xml           ← SEO draft, see §29
  llms.txt              ← LLM-discovery draft, see §29
  styles/
    style.css        ← main site CSS, no inline layout styles
    profile-qr.css    ← adaptive QR card and launcher (A.2b)
    gastro-myths.css  ← reference Myth Busters integration styles (§46, Appendix A.20)
    chatbot.css       ← chatbot widget styles (§13, Appendix A.16), separate file
    banner-module.css ← promotional banner styles (§14, Appendix A.17), separate file
    legal.css         ← legal-page styles (§41, Appendix A.12), loaded only by the legal pages
  script/
    index.js          ← main site JS (counters, carousel, modal, grid logic, read-more)
    myths-invitation.js ← home-page bottom-attached invitation (§46, Appendix A.20)
    digidr-<specialty>-myths.js ← approved specialty deck, loaded on myth-busters.html
    profile-share.js  ← quick-action rail on home and Myth Busters pages (§3.3, Appendix A.2a)
    profile-qr.js      ← QR dialog, format picker and PNG export (A.2b)
    profile-qr-local.js ← generated for direct file previews in the source only
    chatbot.js
    banner-module.js
    analytics.js      ← GA4 + Clarity event tracking (§40), loaded before index.js
  assets/              ← images and media (doctor photo, about/philosophy photos, icons)
```

**Gender in folder names (mandatory).** Use lowercase `male` or `female` for the
doctor represented by the microsite. The source and its parameterized version must
use the same specialty, number and gender:

- Source: `microsite-dentist-4-male`
- Parameterized: `microsite-dentist-4-male-param`
- Female example: `microsite-dentist-9-female` and `microsite-dentist-9-female-param`
- Assigned variants: `microsite-<specialty>-<n>-<gender>-assigned` and
  `microsite-<specialty>-<n>-<gender>-param-assigned`
- Keep other existing status labels after the gender, for example
  `microsite-pediatrician-5-male (work pending)`.

Continue numbering across both genders within each specialty; do not start separate
male/female sequences. When renaming existing folders, only insert the gender:
preserve the parent folder, existing number (or unnumbered name), and status suffixes.
**Leave every folder inside `live microsites` unchanged**, including its name and
contents, unless explicitly asked to change that live site. The generic Default Template
has been removed; do not recreate it as part of the naming migration.
Check doctor/profile text and image-generation records; parameterized
copies inherit their source template's gender. Do not guess from the specialty or
colour palette. If a template has no identifiable doctor gender, clarify its intended
classification before assigning a gender suffix.

**Folder names and deployed identifiers are separate.** A folder-only rename must
not rewrite existing backend `data-micrositeid` values, booking doctor IDs, published
slugs, analytics tags, canonical URLs or cloud-storage keys. Keep `{{slug}}`,
`{{micrositeId}}` and other template placeholders intact. Update actual local path
references and tools that parse folder names; check for destination collisions and
verify that every existing file survives the rename. No automatic commit or push.

- CSS lives exclusively in `styles/style.css` (plus the separately-loaded
  `chatbot.css`/`banner-module.css`/`legal.css`/`profile-qr.css` module files) — never inline
  `style="..."` for page layout. A.2b computes only the miniature aspect-ratio dimensions from its export sizes.
- JS lives in `script/index.js` and the `chatbot.js`, `banner-module.js`, `analytics.js`, `profile-share.js` and `profile-qr.js` modules. A.2b covers the source-only preview helper.
  The only inline `<script>` blocks allowed are the Clarity and GA4 snippets in `<head>` (§27, §40).
- Internal links between pages use relative paths (`privacy-policy.html`, `index.html#about`),
  never absolute URLs.
- Doctor/clinic images go in `assets/`; prefer local assets over hotlinked images (§17).
- **Never delete a file without explicit user approval.**
- **Never automatically commit changes or push to GitHub.** Keep changes local and
  uncommitted unless the user explicitly requests a commit or push. Completing a build,
  verification, parameterization or bulk update does not authorize either action.
- Test every new/edited layout with long doctor names and long specialty text before
  calling it done (this is what surfaces bugs like the header crush zone in §3.2).

### 20.1 Why the Responsive-Text Rules Exist, and Their Exceptions

Doctor names, clinic addresses, badge text, and service descriptions are dynamic and
can be long. Without the four rules below (baked into the §22 global CSS block), long
text overflows containers, breaks layouts, or causes horizontal scrollbars — especially
on mobile. Each rule defends against a specific failure mode:

- **Rule 1 — No Hard Text Overflow.** Never apply `white-space: nowrap` to any heading,
  badge, pill, chip, name, or paragraph that could contain dynamic/long content — use
  `overflow-wrap: break-word; word-break: break-word; white-space: normal;` instead.
  **Sole exception:** the fixed-label social tooltip `::after` (§26 #4) must keep `nowrap`.
  `nowrap` is only acceptable for single-line UI labels where content length is
  guaranteed short (see exceptions table below).
- **Rule 2 — Flex & Grid Child Shrink Defense.** All flex/grid children need
  `min-width: 0` so they can shrink below their content size instead of overflowing
  their parent. Without it, a flex child with long text pushes siblings out of frame
  instead of wrapping internally — this is the same mechanism behind the header crush
  zone in §3.2, just manifesting as a sideways overflow instead of a squeeze.
  `min-width: 0` on some elements and *not* others is exactly how that crush zone bug
  happens — the goal here is unbounded shrink where wrapping is fine, not everywhere.
- **Rule 3 — Auto-Height Parent Containers.** Cards, hero elements, badges, and chips
  must expand vertically when content wraps — never a fixed height. Use
  `height: auto !important; min-height: fit-content; max-width: 100%;`.
- **Rule 4 — Social Icon Rows Must Wrap.** Any row of social icons (header, hero,
  footer) is a flex container and must include `flex-wrap: wrap`, or the row silently
  overflows its pill/card container on narrow viewports instead of dropping icons to a
  second line.

**Special cases & exceptions** — situations where the rules above deliberately don't
apply:

| Situation | Exception |
|---|---|
| Hero `h1` with a doctor's name that must stay on one line on desktop only | Apply `white-space: nowrap` **only** in the desktop base style; the mobile media query must reset it to `white-space: normal` so it wraps on small screens. |
| Icon-only buttons or nav items | `white-space: nowrap` is fine — content is a fixed icon, not dynamic text. |
| Code snippets / `<pre>` / `<code>` blocks | `word-break`/`overflow-wrap` don't apply — use `overflow-x: auto` instead. |
| Fixed-height decorative elements (background blobs, SVG shapes) | Fixed heights are acceptable **only** for purely decorative, non-text elements. |

---

<a id="21-standard-page-section-order-full-build-list"></a>

## 21. Section Inventory

Use the following inventory to keep content in its named section. The numbering illustrates a reading sequence. Choose the composition and flow for the site while preserving navigation and documented dependencies.

- **Standalone preview.** Build and populate every section in the chosen design, including the practice’s custom sections. Prefer supplied material. Where content is missing, use clearly identified, relevant examples for review. Never invent a doctor’s publications, qualifications, patient stories or endorsements. Label third-party coverage as such. Use three gallery images by default unless a different count was requested. Keep real interactions working, including article links, video controls, the gallery lightbox and FAQ accordion.
- **Parameterized site.** Keep the same layout and interactions when populated. Gate optional sections and their shortcuts by each section’s data contract. Remove empty headings, wrappers and navigation gaps. Never copy preview records into patient-facing fallbacks. Preserve required sections and documented fallback values.
- **Live integrations.** Keep the designed integration points in both versions. Campaigns, the live Facebook feed and booking availability still follow their own activation rules. Use fixtures during review without fabricating live posts or appointment slots.

| # | Section | Purpose | Spec |
|---|---|---|---|
| 1 | Header / Nav | Sticky header, doctor identity, nav links, booking CTA and profile quick-action rail with adaptive QR | §3, §3.3, §32, A.2–A.2b |
| 2 | Hero | Doctor identity, credentials, statistics, languages, social links and appointment action. Large portrait when Hero owns it. | §4, §33, A.3 |
| 3 | About | Doctor biography, Read More toggle if long and large portrait when About owns it. | §5, §24 |
| 4 | Services | Core clinical services with their titles, descriptions and specialty icons | §6, §23 |
| 5 | Social Media widget | Optional Facebook-posts carousel, hidden when there are no qualifying posts | §30, §30.1, A.4 |
| 6–7 | Static specialty sections | Care Philosophy with three pillars and Consultation Journey with four steps are required. Additional specialty content may supplement them. | §39 (content and design), §7/A.5 and §8/A.6 (defaults) |
| 8 | Contact | Dedicated address/phone/email card (mandatory section) | §18.1, §35, A.7 |
| 8a | Research & Articles | After Contact. Populate the standalone preview. In the template, require a titled publication. All Research links follow section availability. | [A.7a](#a7a-research-and-articles) |
| 8b | YouTube videos | Playable standalone examples. In the template, show only valid supplied videos, with expansion from three to six. | [A.7b](#a7b-youtube-videos) |
| 9 | Practice Gallery | Practice images and accessible lightbox | §10, §23, A.8 |
| 10 | FAQ | Accessible accordion in `#faq`. Source demos use specialty FAQs. Parameterized sites show the doctor's complete pairs when supplied. | §39, A.9 |
| 11 | Booking Modal | Popup form: date/time, file upload, phone input, consent | §11, §25, §37, A.10 |
| 12 | Footer | Branding, social links, quick/legal links, visitor badge, copyright | §12, §36, §44, A.11 |

"A.n" is the reference markup and CSS in Appendix A.

Shared components outside the section flow include the
**Chatbot widget** (§13) and, only on the homepage hero, the optional **promotional
banner module** (§14).

Also include the **Myth Busters page, header link and bottom-attached home invitation**
(§46, Appendix A.20). The invitation is a fixed overlay on `index.html`, shown after
the hero scrolls past the header; it does not replace or reorder a home-page section.

Every page also needs: a unique `<title>`, `<meta name="description">`, exactly one
`<h1>`, and semantic HTML5 elements throughout (`<header>`, `<section>`, `<article>`,
`<footer>`, `<nav>`) — this applies to `privacy-policy.html` and `terms-of-service.html` too, not just `index.html`.

---

## 22. Mandatory Global CSS Block (Copy-Paste)

Every microsite's `styles/style.css` must include this block near the top, immediately
after the `:root { }` token declarations (§1). Search for the `DigiDr Global` comment
marker before adding it to an existing site — skip if already present, never duplicate.

```css
/* ==========================================================================
   DigiDr Global — Responsive Text & Auto-Height Container Rules
   Apply to ALL microsites. Do not remove or override these.
   ========================================================================== */

*, *::before, *::after {
  box-sizing: border-box;
}

/* Rule 1: Universal Word Break & Text Wrapping */
h1, h2, h3, h4, h5, h6, p, span, a, li, button, label, div, strong, cite {
  overflow-wrap: break-word;
  word-break: break-word;
  max-width: 100%;
}

/* Default body role. Component selectors apply their own §0.2 size. */
body, p, li, a { font-size: var(--type-body); }
.hero-section h1 { font-size: calc(clamp(44px, 32px + 3vw, 72px) * var(--type-scale)); }
.section-heading h2, .about-title { font-size: var(--type-section-title); }
#heart-videos-title, .social-media-section .social-media-title {
  font-size: calc(clamp(30px, 3.3vw, 38px) * var(--type-scale));
}

/* Rule 1.5: Line Height & Body Text Readability */
h1, h2, h3, h4, h5, h6 {
  line-height: 1.2;
  letter-spacing: -0.01em;
}

p, li, span, a, button, label {
  line-height: 1.6;
  color: var(--text);
}

.about-section p,
.about-intro p,
.about-story p,
.about-story-new p {
  text-align: justify;
  line-height: 1.8;
  color: var(--text);
  hyphens: auto;
}

/* Rule 2: Flex & Grid Child Shrink Defense — add every new component class
   used as a flex/grid child to this list */
.hero-content, .hero-visual, .hero-topbar, .hero-stats, .hero-stat, .hero-actions,
.about-aside, .about-content, .service-card, .service-body, .contact-card,
.contact-item, .brand-text, .navbar,
.container, .nav-links, .nav-actions {
  min-width: 0;
}

/* Rule 3: Parent Container Auto-Height Expansion — add every new card/badge/
   chip class to this list */
.hero-badge, .hero-reg, .hero-title, .hero-subtitle, .hero-stats, .hero-stat,
.hero-chip, .service-card, .contact-card, .about-story,
.card, article, aside {
  height: auto !important;
  min-height: fit-content;
  max-width: 100%;
}
```

**Rule 4 (social icon rows)** isn't a single reusable block since each site names its
social wrapper differently — but every such container, whatever its class name (footer
social row, hero social row, header social row) must include:

```css
.footer-social, .social-links, .hero-social {
  display: flex;
  flex-wrap: wrap; /* required — prevents overflow at narrow viewport widths */
  gap: 10px;
}
```

---

## 23. Grid Centering — Copy-Paste Code (Services & Gallery)

These optional examples centre incomplete rows in a particular grid design. Their resets depend on CSS source order. Other designs may organise the same services and gallery images differently.

**Services (§6):**

```css
.services-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 26px;
  align-items: stretch;
  justify-content: center;
}

.service-card {
  grid-column: span 4;
  min-width: 0;
}

/* Final row holds ONE leftover card (total count leaves remainder 1 when
   divided by 3): widen it to two
   card-widths (span 8 = 2x4 tracks + the gap between) and centre it. */
.service-card:last-child:nth-child(3n + 1) {
  grid-column: 3 / span 8;
}

/* Final row holds TWO leftover cards (total count leaves remainder 2 when
   divided by 3): keep both at normal
   card width and shift the pair inward so it centres on the row. */
.service-card:nth-last-child(2):nth-child(3n + 1) {
  grid-column: 3 / span 4;
}
.service-card:last-child:nth-child(3n + 2) {
  grid-column: 7 / span 4;
}

@media (max-width: 1100px) {
  /* 2 per row — reset the desktop leftover rules back to a plain half-row span. */
  .service-card,
  .service-card:last-child:nth-child(3n + 1),
  .service-card:nth-last-child(2):nth-child(3n + 1),
  .service-card:last-child:nth-child(3n + 2) {
    grid-column: span 6;
  }

  /* 2 per row means a lone last card happens exactly when the total is odd. */
  .service-card:last-child:nth-child(odd) {
    grid-column: 4 / span 6;
  }
}

@media (max-width: 640px) {
  /* 1 per row (Services only — Gallery stays 2-column, see §10) */
  .service-card,
  .service-card:last-child:nth-child(odd),
  .service-card:last-child:nth-child(3n + 1),
  .service-card:nth-last-child(2):nth-child(3n + 1),
  .service-card:last-child:nth-child(3n + 2) {
    grid-column: 1 / -1;
  }
}
```

**Gallery (§10): equal-size images, including the fourth or seventh image.** Keep
two columns below 1100px, including phones; center incomplete rows without enlarging
any item.

```css
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 18px;
  align-items: stretch;
}
.gallery-item {
  grid-column: span 4;
  min-width: 0;
  aspect-ratio: 4 / 3;
}
.gallery-item:last-child:nth-child(3n + 1) {
  grid-column: 5 / span 4;
}
.gallery-item:nth-last-child(2):nth-child(3n + 1) {
  grid-column: 3 / span 4;
}
.gallery-item:last-child:nth-child(3n + 2) {
  grid-column: 7 / span 4;
}
@media (max-width: 1100px) {
  .gallery-item,
  .gallery-item:last-child:nth-child(3n + 1),
  .gallery-item:nth-last-child(2):nth-child(3n + 1),
  .gallery-item:last-child:nth-child(3n + 2) {
    grid-column: span 6;
  }
  .gallery-item:last-child:nth-child(odd) {
    grid-column: 4 / span 6;
  }
}
```

Card content centering (pairs with the Services grid above — needed because `align-items:
stretch` gives every card in a row equal height):

```css
.service-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 12px;
}
.service-card .service-icon { margin: 0 auto; }
.service-card-title, .service-card-desc { text-align: center; }
```

Verify against totals of **4, 5, 6, and 7** cards/images before shipping — the leftover
rules are dormant at 6 (an even multiple of the row size) and a regression is invisible
there.

---

## 24. Read More Toggle — Copy-Paste Code

Add to any About-section bio long enough to plausibly exceed 7 lines. Before adding,
search `styles/style.css` for the `Read More toggle` comment marker and `script/index.js`
for `DigiDrReadMore` — skip if already present.

**HTML** (wrap the existing bio paragraph(s), don't alter the bio text itself):

```html
<div class="about-story-new read-more-wrap">
  <div class="read-more-content">
    <p>...existing bio paragraph(s), unchanged...</p>
  </div>
  <button type="button" class="read-more-btn" aria-expanded="false" data-ga-event="read_more_click">
    <span>Read More</span>
    <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
  </button>
</div>
```

**CSS** (swap `--button`/`--button-hover` if the site uses different variable names):

```css
/* Read More toggle (About section) */
.read-more-wrap .read-more-content {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 7;
  overflow: hidden;
}
.read-more-wrap.is-expanded .read-more-content {
  display: block;
  -webkit-line-clamp: unset;
  overflow: visible;
}
.read-more-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--button, #0f766e);
  font-family: inherit;
  font-weight: 600;
  font-size: calc(18px * var(--type-scale)); /* same computed size as body text (§0.1) */
}
.read-more-btn span { color: var(--button, #0f766e); }
.read-more-btn i { transition: transform 0.3s ease; }
.read-more-btn:hover span,
.read-more-btn:hover i,
.read-more-btn:hover { color: var(--button-hover, #0f766e); }
.read-more-wrap.is-expanded .read-more-btn i { transform: rotate(180deg); }
```

**JS** (a self-contained IIFE — an "Immediately Invoked Function Expression," a
function wrapped in parens and called right away so its variables stay private and
don't leak into or collide with anything else in `index.js` — append verbatim to the
end of `script/index.js`, don't
rewrite or inline it elsewhere):

```js
(function () {
  function checkTruncation(wrap) {
    var btn = wrap.querySelector(".read-more-btn");
    var content = wrap.querySelector(".read-more-content");
    if (!btn || !content) return;
    var isTruncated = content.scrollHeight > content.clientHeight + 2;
    btn.style.display = isTruncated ? "" : "none";
  }
  function bindToggle(wrap) {
    var btn = wrap.querySelector(".read-more-btn");
    var label = btn && btn.querySelector("span");
    if (!btn || btn.dataset.bound) return;
    btn.dataset.bound = "true";
    btn.addEventListener("click", function () {
      var expanded = wrap.classList.toggle("is-expanded");
      btn.setAttribute("aria-expanded", expanded ? "true" : "false");
      if (label) label.textContent = expanded ? "Read Less" : "Read More";
    });
  }
  function initReadMore(root) {
    (root || document).querySelectorAll(".read-more-wrap").forEach(function (wrap) {
      bindToggle(wrap);
      checkTruncation(wrap);
    });
  }
  window.DigiDrReadMore = { init: initReadMore, check: checkTruncation };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { initReadMore(); });
  } else {
    initReadMore();
  }
  function debounce(fn, wait) {
    var t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, wait);
    };
  }
  window.addEventListener("resize", debounce(function () { initReadMore(); }, 200));
})();
```

Behavior notes: the button **auto-hides** if the bio already fits in 7 lines
(`scrollHeight` vs `clientHeight` check) — test with both a short bio (button should
NOT appear) and a long one (button should appear and toggle). Re-checks on resize
(debounced 200ms). If multiple bio paragraphs exist, keep them all inside the single
`.read-more-content` wrapper — don't create one wrapper per paragraph.

---

## 25. Phone Input Standard (intl-tel-input, Copy-Paste)

Every booking-modal phone field uses **intl-tel-input v29.2.2** via jsDelivr CDN — no
bundler, plain `<script>`/`<link>` tags.

**HTML** (load the library's CSS/JS before `styles/style.css`/`script/index.js` so site
overrides win the cascade; the phone field itself stays a plain input):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/css/intlTelInput.css" />
<script src="https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/js/intlTelInput.min.js"></script>

<input type="tel" id="phone" name="phone" placeholder="Enter mobile number" autocomplete="tel" required />
```

**JS** (inside the booking-modal logic in `script/index.js`):

```js
iti = window.intlTelInput(form.phone, {
  initialCountry: "in",
  countryOrder: ["in"],        // pins India to the top of the list
  separateDialCode: true,
  loadUtils: () => import("https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/js/utils.js"),
});
iti.promise.then(() => { phoneUtilsReady = true; });
```

- Validate with `iti.isValidNumber()` / `iti.getValidationError()` (real per-country
  rules via libphonenumber, not a hand-rolled regex) — guard every call behind
  `phoneUtilsReady` since utils load asynchronously.
- In the form's `submit` handler, `await iti.promise` before the final validation pass
  so a fast submit can't race the utils download.
- `strictMode` (on by default) already blocks non-digit keystrokes.
- On `form.reset`, call `iti.setNumber(""); iti.setSelectedCountry("in");`.

**Required CSS** (adapt `--border`/`--surface` to the site's own tokens):

```css
.iti { display: block; width: 100%; --iti-border-color: var(--border); --iti-country-selector-bg: var(--surface); }
.iti__country-selector { border-radius: 12px; max-width: none; }        /* see §26 gotcha #1 */
.iti__dial-code { font-size: calc(15px * var(--type-scale)); }
.booking-field .iti__search-input { padding-left: calc(1em + 24px); padding-right: 14px; padding-top: 8px; padding-bottom: 8px; } /* see §26 gotcha #3 */
.booking-field .iti__tel-input.is-invalid { border-color: #dc2626; box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15); }
```

**Full Name field** in the same form is letters-only (sanitized live, apostrophes/
hyphens/spaces allowed):

```js
form.fullName?.addEventListener("input", () => {
  const el = form.fullName;
  const sanitized = el.value.replace(/[^A-Za-z\s.'-]/g, "");
  if (sanitized !== el.value) el.value = sanitized;
});
```
paired with: `if (!/^[A-Za-z\s.'-]+$/.test(value)) return "Name should contain only letters.";`

---

## 26. Known CSS Gotchas

The §22 global reset applies to *every* element of a given tag type, including ones a
JS widget injects or nests inside an already-styled component. Three recurring failure
modes, in order of how often they bite. (Two of them turn on **CSS specificity** — the
browser's rule for which of two conflicting selectors wins, scored as three numbers:
`(ID count, class/attribute count, element-tag count)`; a higher first number always
wins, then the second, then the third. `.foo` scores `(0,1,0)`; `.foo input` scores
`(0,1,1)` and beats it, regardless of which rule appears later in the file.)

1. **`max-width: 100%` collapses absolutely-positioned widget panels.** Any `<div>` a
   library positions `absolute` inside an auto-width parent gets its width squashed
   back to the parent's shrink-wrapped size, because percentage `max-width` resolves
   against that ancestor. Symptom: a dropdown/panel renders ~1 character wide. Fix:
   `.iti__country-selector { max-width: none; }` — a single-class selector beats the
   reset's element-type selector, no `!important` needed.
2. **`<span>` text inside a colored button renders in the wrong color.** `color: #fff`
   on a button only sets it by inheritance on child `<span>`s; the reset's
   `span { color: var(--text) }` directly matches the span and wins (a directly-matched
   rule beats a merely-inherited value at equal specificity). Any button/pill whose
   label is wrapped in a `<span>` needs an explicit override:
   `.your-btn-class span { color: #ffffff; }`. Verify with
   `getComputedStyle(span).color`, not just the button's own computed color — they can
   legitimately differ.
3. **`.booking-field input { padding }` collides with a nested widget input** (e.g. a
   search box with a left-aligned icon). The `.booking-field input` selector
   (specificity 0,1,1) beats a widget's own single-class padding rule (0,1,0). Fix with
   a more specific override, e.g. `.booking-field .iti__search-input { padding-left:
   ...; padding-right: ...; }` (see §25).

4. **Social "Not Enabled" / name tooltips collapse into a vertical letter strip.** The
   tooltip is an absolutely-positioned `::after` inside a 28–46px icon. It inherits the
   reset's `word-break: break-word`, and its shrink-to-fit width is capped by the icon, so if
   `white-space: nowrap` is missing, removed (e.g. by the "no nowrap" rule in §22) or
   overridden, the text wraps one character per line (N-o-t-E-n-a-b-l-e-d stacked). Fix: on
   the tooltip `::after` set `white-space: nowrap; width: max-content; max-width: none;
   word-break: normal; overflow-wrap: normal;` — this is the **one sanctioned `nowrap`**
   (fixed short labels only, never dynamic text). Copy the block from parameterization.md
   §1.1. **Check in both the hero and the footer social rows** (the footer is the one most
   often missed): hover each disabled icon and confirm the tooltip is a single horizontal
   line, via `getComputedStyle(icon, '::after')` → `white-space: nowrap`, and width
   greater than height.

**Takeaway:** whenever integrating a third-party widget or adding a new colored button,
check rendered results with actual computed styles, not just a screenshot mid-transition
— the global reset can silently override sub-elements even when the outer container
looks correct.

---

## 27. Microsoft Clarity Analytics Standard (Shared Project, Mandatory)

All microsites share **one** Microsoft Clarity project ("DigiDr Microsites", project ID
`ymqvcvdc4v`) rather than a separate Clarity project per microsite. At 1000+ microsites,
one-project-per-site does not scale (no bulk/API project creation in Clarity); instead,
every microsite loads the same project ID and self-identifies via two custom tags.

**Snippet** (place in `<head>`, immediately after the Clarity IIFE's closing
`</script>`):

```html
<!-- Microsoft Clarity -->
<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "ymqvcvdc4v");
</script>
<script>
    if (typeof clarity === "function") {
      clarity('set', 'microsite', '{{slug}}');
      clarity('set', 'specialty', '<tag-slug-from-§20-table>');
    }
</script>
```

- **Never** generate or hardcode a new per-site Clarity project ID (no more
  `CLARITY_ID_<DOCTOR_NAME>` placeholders) — always the single shared ID above.
- `microsite` tag value: should be the templated `{{slug}}` variable (already available
  on `<body data-slug="{{slug}}">` in every page). **Current exception:** the backend
  does not yet resolve `{{slug}}` for already-deployed live microsites, so for those,
  hardcode the site's actual live URL slug instead (e.g. `https://digidr.app/drraj` →
  `clarity('set', 'microsite', 'drraj')`) — note the live slug can differ from the
  folder name. Switch back to `{{slug}}` once the backend resolves it for these pages.
- `specialty` tag value: must be one of the exact tag slugs in the §20 specialty table
  (e.g. `dentist`, `ent`, `oncology`) — never invent a new spelling for an existing
  specialty, and add new specialties to that table first (§20).
- Apply to every page that loads Clarity (`index.html`, `privacy-policy.html`,
  and `terms-of-service.html`).
- This reuses Clarity's built-in Filters panel for per-site and per-specialty session
  filtering/rollups inside the one shared project — no additional dashboard setup
  required.

---

## 28. New Microsite Build Checklist

Begin with current web references and the [Design Standard](#design-standard).
Record the practice-specific design brief and identify the hero and two later
sections that will differ structurally from the closest existing variant before
implementation. Verify those differences in the rendered desktop and phone views.

1. Create the folder structure (§20) and the page shell (Appendix A.1), including the shared
   Clarity snippet + `microsite`/`specialty` tags on every page (§27).
   If the site includes translation, follow [TRANSLATION_MODULE.md](TRANSLATION_MODULE.md) and verify language switching and English fallback on Home, Myth Busters, Privacy Policy and Terms of Service.
   For each enabled language, record the displayed doctor’s name and specialty and the count of fully translated public Myth Busters cards against the full inventory. Verify new cards, revealed answers, navigation, reload and return to English on desktop and mobile. Report missing or unverified coverage as pending until the current catalogs and rendered content pass §7 of the translation module.
   Complete the [coverage audit](TRANSLATION_MODULE.md#coverage-audit) with isolated marker catalogs and visual checks on desktop, tablet and phone. Record page and dialog results, missed strings, intentional exclusions, screenshots, English restoration and privacy checks. Identify absent or placeholder pages separately. A marker pass verifies bindings only. Keep real language coverage pending until the rendered wording and published catalogs have been checked for that practice. Keep test data out of release assets and obtain explicit authorization before publishing.
   Check [each header variant](TRANSLATION_MODULE.md#header-variants), [generated controls](TRANSLATION_MODULE.md#generated-practice-controls), [public scene and voting text](TRANSLATION_MODULE.md#generated-widget-text-and-phone-layout) and [both passes](TRANSLATION_MODULE.md#independent-second-pass). Record any inherited issues separately.

   Run the [translation checks in §7](TRANSLATION_MODULE.md#7-release-and-verify) on the source and rendered `-param` pages. Verify the A / अ icon and animation on mobile, tablet and desktop, including the 640px and 641px boundary, reduced motion and language selection during the introduction in WebKit and Chromium.
   On all four pages, check the button and menu colours in the source and rendered `-param` site. In a local browser session, temporarily swap the theme tokens and confirm every state follows, including the glow. Restore the practice’s theme and verify at least 4.5:1 text contrast and clearly visible focus and selection.
   On Home and Myth Busters, measure the 12px gap between the translate and Book Appointment buttons at the narrowest full desktop width and on a wide desktop. Repeat after language changes and reload. Verify hidden controls leave no empty slot and the compact header retains its spacing.
   On tablet and desktop, compare the open menu and button widths and right edges before and after switching languages. Test a long option for expansion up to 166px and wrapping, and a button wider than 166px for equal menu width.
   In WebKit and Chromium, click a different language and switch back. Confirm that the page content, document language, button label and checkmark agree. Reload to verify the saved choice. Check translated profile rows for readable text and qualification wrapping under the label.
   Check every frame of a cold load with a delayed language list. Verify zero flashes on disabled and English-only pages, and immediate visibility once a second language is ready. During the glow, click outside the picker, scroll, press a key and switch languages. Verify one animation start, one finish and no cancellation or replay.
2. Set the §1 type tokens and the §0.2 responsive font sizes. Choose colours for the palette tokens and verify AA 4.5:1 contrast.
3. Add the mandatory global CSS block (§22) right after the `:root` block.
4. Design the container and header (§2–§3). Check navigation with the CTA hidden (§3.1), measure the menu breakpoint (§3.2) and include the responsive quick actions (§3.3, A.2a–A.2b). Test both QR states, the practice palette and the exported files against [the QR checks](verification.md#adaptive-qr-card).
5. Build the chosen layout with the sections and data described in §21. Use the shared page JavaScript (Appendix A.13) in `script/index.js` and preserve the hooks it reads.
6. Exercise Services and Gallery with 4, 5, 6 and 7 entries. Check sparse and full layouts at each viewport.
7. Add the Read More toggle to the About bio if it's long enough (§24).
8. Build the Booking Modal (§11, Appendix A.10) with the phone input standard (§25). Its
   JavaScript is Appendix A.18 (A)–(C), copied verbatim.
9. Add the Chatbot widget (§13: `chatbot.js` from Appendix A.19, `chatbot.css` from
   Appendix A.16) and the promotional Banner Module (§14, Appendix A.17), inactive unless a
   campaign is running.
10. Apply the unified Button Standard (§15) and the unified Overlay token (§16) across
    every button/modal/lightbox on the site.
11. Run the Images/Lighthouse checklist (§17).
12. Test: long doctor names and long specialty text everywhere: full responsive range
    320px–1440px (§0); the header crush zone specifically (§3.2); grid counts of
    4/5/6/7 (§6, §10, §23); Read More with both a short and long bio (§24); form-field
    and chatbot fonts actually match the site font, not the browser default (§11, §13);
    check for the known gotchas (§26) on every third-party widget and colored button; every
    icon renders and is visible on its background at every width (§45).
13. Add `robots.txt`, `sitemap.xml`, and `llms.txt` at the microsite folder root (§29,
    Appendix A.15).
14. Apply the mobile-responsiveness mandate (§31) while building every section, and the
    header, hero, about, contact, and gallery content rules (§32–§35).
15. Reuse the site's footer across its home and legal pages (§36), with the live visitor counter (§44).
16. Add the booking-modal info tooltip, consent panel, and button-colour rules (§37, Appendix
    A.10), and the chatbot layout and two-line footer note (§38).
17. Review the static specialty sections in context and implement the FAQ content, keyboard controls and conditional rendering in §39.
18. Add GA4 + `analytics.js` (Appendix A.14) and every event in §40 (on top of Clarity, §27).
19. Copy the exact Privacy Policy and Terms of Service text, with the Back button (§41,
    page markup and `legal.css` in Appendix A.12).
20. Add the Myth Busters page, its header link and the bottom-attached invitation on
    `index.html` (§46, Appendix A.20). Use the site's colours without changing the
    supplied Myth Busters layout or the existing home-page layout. Verify section V
    of `verification.md` for both the source and rendered `-param` site.
21. Check content accuracy and template hygiene (§42), then run the audit in
    `verification.md` (§43).
22. Complete the [mandatory compliance gate](verification.md#mandatory-per-microsite-compliance-gate) and record a separate decision for this pair before starting the next microsite.

---

## 29. robots.txt, sitemap.xml & llms.txt (Per-Microsite Draft, Mandatory)

Every microsite folder root ships three plain-text/XML files, copied from Appendix A.15 and
adjusted only where noted below.
These are **drafts**, not final production files: at 1000+ microsites there is no
per-microsite domain — every microsite is served as a path under one shared domain
(`digidr.app/{{slug}}/`), and `robots.txt`/`sitemap.xml`/`llms.txt` only take effect
when served at that domain's root. The backend team is responsible for merging every
microsite's draft into one combined file served at `digidr.app/robots.txt`,
`digidr.app/sitemap.xml`, and `digidr.app/llms.txt`.

- Base domain is **`digidr.app`** — never invent a different domain or a
  per-microsite subdomain.
- Use the **`{{slug}}`** placeholder in place of the real slug, exactly like
  `index.html`/`privacy-policy.html`/etc. — the backend's template resolver applies to
  every served file, not just HTML pages, so `robots.txt`/`sitemap.xml`/`llms.txt`
  render with the real slug the same way `data-slug="{{slug}}"` does. **Exception:**
  already-deployed live microsites hardcode the real
  resolved slug instead, matching the same live-site exception already documented for
  the Clarity `microsite` tag (§27) — because the backend does not yet re-render those
  pages from source.
- `llms.txt` follows the [llmstxt.org](https://llmstxt.org) convention: an H1 with the
  doctor's name, a one-line blockquote summary, then an `## Pages` section linking the
  profile, privacy policy, and terms of service.
- Every file carries a top comment explaining the draft/merge caveat above — keep that
  comment intact when copying to a new microsite so it isn't lost.
- **robots.txt:**
  ```
  User-agent: *
  Allow: /

  Sitemap: https://digidr.app/sitemap.xml
  ```
- **sitemap.xml:** one `<url>` per live page (home, privacy policy, terms of service),
  `changefreq`/`priority` as in Appendix A.15
  (home: monthly/1.0, legal pages: yearly/0.3).
- **llms.txt:** pull `{{full_name}}`/`{{speciality}}` from the same placeholders already
  used in `index.html`'s `<title>`/meta tags — don't invent new copy.

---

## 30. Social Media Carousel — Alignment & Button Visibility (Mandatory)

Applies to the "From My Social Media" Facebook-embed carousel
(`.social-media-track`, `.social-carousel-prev`/`-next`). The alignment and button
visibility rule below is mandatory for every microsite; the complete widget logic
(API, filters, SDK, card look, skeletons, hide-when-empty) is in §30.1 below, and the full
markup, CSS and JavaScript are in Appendix A.4.

- **Cards fit** → centred, prev/next buttons **hidden**.
  **Cards overflow** → left-aligned (first card beside the prev button), buttons
  **shown**.
- **Alignment (CSS):** `.social-media-track` uses `justify-content: safe center;` —
  never plain `center`. Keep `width: max-content; min-width: 100%; max-width: none;`.
- **Visibility (JS):** at the top of `syncButtons()` in `script/index.js`:
  ```js
  // Nothing to page through when every card already fits.
  const fits = carousel.scrollWidth <= carousel.clientWidth + 1;
  prevBtn.hidden = fits;
  nextBtn.hidden = fits;
  ```
  Leave the existing `disabled` logic below it untouched.
- **Required CSS** (the prev/next button class — `.social-carousel-btn` in Appendix A.4, or
  an older shared `.carousel-btn` — is `display: flex`, which would otherwise defeat `[hidden]`):
  ```css
  .social-carousel-prev[hidden],
  .social-carousel-next[hidden] { display: none; }
  ```
- Test with 2 posts and with 5+ posts, at desktop and ≤900px.

### 30.1 Facebook Post Widget — Full Logic (Single Doctor)

Portable notes on how to render a carousel of live Facebook post embeds for **one
specific doctor**, identified by a `slug` passed in directly (no doctor-list lookup).
The complete implementation that follows these rules is Appendix A.4.

**Goal.** Given a single known `slug`, fetch that doctor's Facebook posts from the
per-doctor API, filter/sort them, and render up to N cards as live embeds via the
official Facebook JS SDK (`FB.XFBML.parse`), with manual prev/next paging — without
ever breaking an already-rendered embed.

#### APIs involved

Base URL: `https://digidrapi.digidr.app`

| # | Endpoint | Used by | Purpose |
|---|----------|---------|---------|
| 1 | `GET /api/MicrositeSocialFeed` | Multi-doctor version only | Lists all doctors with a connected social feed. **Not used** in this single-doctor variant. |
| 2 | `GET /api/MicrositeSocialFeed/{slug}?limit={n}` | This variant | Returns one doctor's Facebook post feed(s), given their `slug`. This is the only API this widget calls. |

Example request for API #2:
```
GET https://digidrapi.digidr.app/api/MicrositeSocialFeed/dr-jane-doe?limit=3
```

Expected shape (fields actually used by the widget; `message` is the post text, used
for the #DigiDr filter in rule 4a):
```json
{
  "success": true,
  "feeds": [
    {
      "platform": "facebook",
      "accountName": "Dr. Jane Doe Clinic",
      "posts": [
        { "permalink": "https://www.facebook.com/.../posts/123", "message": "New clinic hours #DigiDr", "createdAt": "2026-09-10T12:00:00Z" },
        { "permalink": "https://www.facebook.com/.../videos/456", "message": "Watch our video", "createdAt": "2026-09-05T09:00:00Z" }
      ]
    }
  ]
}
```
A doctor can have more than one `feeds` entry (multiple connected accounts); only
entries with `platform === "facebook"` are used.

#### Key difference from the multi-doctor version

The original widget calls a **list API** (`/api/MicrositeSocialFeed`) to discover many
doctors, then fetches one post from each. This variant skips that entirely: the `slug`
is a fixed config value (hardcoded, from a URL param, from page data — whatever fits
the app), and only the **per-doctor API** is called:

```js
const DOCTOR_SLUG = 'dr-jane-doe'; // <-- set this per deployment/page

const url = API_BASE + '/api/MicrositeSocialFeed/' +
    encodeURIComponent(DOCTOR_SLUG) + '?limit=' + POSTS_PER_ACCOUNT;
```

**On the DigiDr live microsites** the slug comes from the page, never a hardcoded
string: only the HTML pages are templated (see `parameterization.md`), so a literal
`{{slug}}` inside `script/index.js` would never be replaced. Read it from
`<body data-slug="{{slug}}">` instead, and treat an unreplaced placeholder as unset:

```js
const RAW_SLUG = (document.body.dataset.slug || "").trim();
const DOCTOR_SLUG = RAW_SLUG.includes("{{") ? "" : RAW_SLUG;
```

The slug is the microsite's real URL slug, which often differs from the folder name
(e.g. a folder `jane-doe` served at `drjane`, `jane-doe-3` or `dr-jane-doe`).
`GET /api/MicrositeSocialFeed` lists them all.

Since there's only one doctor, "one post per owner" no longer applies — instead, show
that doctor's **N most recent qualifying posts** (across all their connected Facebook
accounts, if they have more than one).

#### Core rules

1. **No doctor-list step — the slug is given, not discovered.**
   Do not call the list endpoint at all. Fail fast (hide the section — see rule 11) if
   `DOCTOR_SLUG` is unset/blank, rather than silently calling an API with an empty
   slug.

2. **Cap the number of cards shown at once.**
   `MAX_CARDS = 5` (tune as needed) — the doctor's N most recent posts across all
   their Facebook accounts, not one-per-account. Keeps the embed count (and
   SDK/iframe cost) bounded even if a doctor has many accounts or a very active feed.

3. **Block video posts entirely.**
   Facebook video posts autoplay inside Facebook's own cross-origin iframe, which the
   host page cannot mute, pause, or control. Rather than show an autoplaying video in
   a small carousel card, video permalinks are filtered out before rendering:
   ```js
   function isVideoPermalink(url) {
       return /\/videos\//i.test(url);
   }
   ```
   Detection is done by URL shape (`/videos/` vs `/posts/` in the permalink) since the
   API response has no explicit post-type field.

4. **Only show recent posts.**
   Posts older than a window (`MAX_POST_AGE_DAYS = 183`, about 6 months) are dropped
   so the feed never looks abandoned. A missing or unparseable `createdAt` is treated
   as "too old" rather than shown blindly (fail closed, not open).

4a. **Only show posts tagged #DigiDr.**
   A post qualifies only if its `message` contains the hashtag `#DigiDr` in any
   casing (`#digidr`, `#DIGIDR`, …). It is matched as a whole hashtag, so `#DigiDrX`
   and a bare "DigiDr" without the `#` do not count. A missing `message` fails
   closed. This is an internal filter on the API data — there is no filter button or
   any other UI for it.
   ```js
   const DIGIDR_TAG = /#digidr(?!\w)/i;
   function hasDigiDrTag(message) {
       return typeof message === 'string' && DIGIDR_TAG.test(message);
   }
   // inside the post loop, after the isRecent() check:
   if (!hasDigiDrTag(post.message)) return;
   ```
   Because the tag and age filters discard most posts, request a deeper page from the
   API: `POSTS_PER_ACCOUNT = 50` (the server caps it; `limit` is per connected
   account).

5. **Merge posts across the doctor's accounts, then sort newest-first.**
   A doctor can have more than one connected Facebook account (multiple `feeds`
   entries in the API response). Flatten all `platform === 'facebook'` posts from
   every account into one list, filter (video / stale), sort by `createdAt`
   descending, then slice to `MAX_CARDS`:
   ```js
   function fetchDoctorPosts(slug) {
       const url = API_BASE + '/api/MicrositeSocialFeed/' +
           encodeURIComponent(slug) + '?limit=' + POSTS_PER_ACCOUNT;

       return fetchJson(url).then(function (data) {
           if (!data || data.success === false || !Array.isArray(data.feeds)) return [];

           const entries = [];
           data.feeds.forEach(function (feed) {
               if (!feed || feed.platform !== 'facebook' || !Array.isArray(feed.posts)) return;
               feed.posts.forEach(function (post) {
                   if (!post || !post.permalink) return;
                   if (isVideoPermalink(post.permalink)) return;
                   if (!isRecent(post.createdAt)) return;
                   if (!hasDigiDrTag(post.message)) return;
                   entries.push({
                       accountName: (feed.accountName || '').trim(),
                       permalink: post.permalink,
                       createdAt: post.createdAt || ''
                   });
               });
           });

           entries.sort(function (a, b) {
               return new Date(b.createdAt) - new Date(a.createdAt);
           });
           return entries.slice(0, MAX_CARDS);
       }).catch(function () {
           return []; // API/network failure -> empty state, not a crash
       });
   }
   ```

6. **Never clone or re-parent a rendered embed.**
   Once `FB.XFBML.parse()` builds an iframe for a `.fb-post` div, cloning that node
   renders blank, and re-parenting it reloads/breaks the iframe. So: build the full
   card DOM once, append it, and never touch it again. Any carousel paging must
   operate on the *container* (e.g. `scrollLeft`/transform), never on the individual
   cards:
   ```js
   // Posts Carousel — manual, button-driven paging.
   // Cards hold live Facebook embeds, which must never be cloned (a cloned embed
   // renders blank) nor re-parented (that reloads the iframe). So the DOM is built
   // once and left alone: paging only changes the container's scrollLeft, which
   // the browser handles natively without touching any card.
   ```

7. **Lazy-load the Facebook SDK, once, only when needed.**
   The SDK script (`connect.facebook.net/.../sdk.js`) is only injected when the
   carousel is about to be used, and only once (`fbSdkPromise` memoized). Loading is
   deferred until the carousel nears the viewport via `IntersectionObserver`
   (`rootMargin: '400px 0px'`), so it doesn't cost anything on pages/users who never
   scroll to it. The paint watchdog (`watchCards()`) starts with the SDK, not when
   the cards are built — otherwise its deadline would expire before a slow scroller
   ever reaches the section and every card would turn into a fallback link. Only the
   SDK is lazy: the small feed request runs at page load (rule 11).

8. **Pin the Graph API version explicitly, and don't let it go stale.**
   ```js
   window.FB.init({ xfbml: false, version: FB_GRAPH_VERSION }); // e.g. 'v23.0'
   ```
   Deprecated Graph API versions don't fail loudly — the SDK still builds iframes,
   but Facebook redirects the request to a login page, so every embed silently
   renders blank. If embeds go blank with no console error, check this version first.
   `xfbml: false` at init time is intentional: parsing is triggered manually later
   (`FB.XFBML.parse(carousel)`) after the cards exist in the DOM, not automatically
   on page load.

9. **Build each embed with a real `<div class="fb-post">`, not an iframe src.**
   The Facebook plugin URL responds with `X-Frame-Options: DENY`, so it can never be
   used as a direct iframe `src`. The only supported path is the SDK's XFBML div
   (`data-href`, `data-width`, `data-show-text`), parsed by `FB.XFBML.parse()`.

10. **Always render a non-JS fallback link inside the embed div.**
    A `<blockquote class="fb-xfbml-parse-ignore">` with a plain link to the post is
    nested inside the `.fb-post` div. If the SDK fails to load or is blocked (ad
    blockers, cookie restrictions), the fallback link is what's left visible instead
    of an empty box.

11. **Show the section only when there are posts; otherwise hide it entirely.**
    - The feed is fetched **at page load** (not when the section scrolls into view),
      so the show/hide decision is normally made before the visitor gets there and
      the section never collapses under them mid-read.
    - `fetchJson` retries a failed request once after a short delay (network blips
      are common on mobile).
    - Wait up to **`FEED_TIMEOUT_MS = 7000`** (7 s) for an answer, showing the
      skeleton cards meanwhile.
    - **Hide the whole section** (`hideSection()`: `hidden` + inline
      `display: none`, since templates may set `display` on `<section>`) when: the
      slug is unset, no Facebook feed is connected, the feed has zero qualifying
      posts after filtering (all videos / older than `MAX_POST_AGE_DAYS` / not
      tagged #DigiDr), the API fails, or there is no answer within 7 s.
    - The decision is **final**: a reply that arrives after the 7 s timeout is
      ignored and the section stays hidden (no late pop-in / layout shift).
    - There is no "Posts are taking a moment to load…" empty-state message any more
      — a doctor without posts simply has no social section.

12. **Read the embed width from CSS, not a hardcoded constant.**
    ```js
    const raw = getComputedStyle(carousel).getPropertyValue('--post-card-width');
    ```
    So the pixel width the SDK needs (`data-width`) always matches the actual card
    size defined in CSS, with a sane fallback (`300`) if the custom property is
    missing.

13. **Manual carousel paging moves by whole visible "pages", not one card.**
    Step size = (card width + gap) × number of fully-visible cards, so a click never
    leaves a card half-cut-off at the edge:
    ```js
    function stepSize() {
        const card = items[0];
        const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
        const span = card.offsetWidth + gap;
        const perPage = Math.max(1, Math.floor(carousel.clientWidth / span));
        return span * perPage;
    }
    ```

14. **Theme the post frames for this site.** Choose the size, spacing, border and surface in context. Match the SDK width to the rendered frame and respect the embed's minimum width. Bound tall embeds, preserve swipe navigation, and keep the fallback link usable when an embed fails.

    The card height is deliberately fixed (`height: var(--post-card-height)
    !important`), overriding the global auto-height rule: Facebook sizes its iframe to
    the post's content (one long post measured ~3700px), so an auto-height card would
    stretch the whole row. Do **not** add an inner scrollbar (it traps swipes on
    mobile inside a horizontal carousel) and do **not** add a "View on Facebook"
    button over the card.

15. **Skeleton loading — never a blank card or an empty band.**
    Loading is shown in two phases, both using the same skeleton that mirrors a
    Facebook post (round 44px avatar + two name lines, a large image block, two text
    lines), shimmering between `hsl(150, 24%, 94%)` and `hsl(150, 25%, 99%)`:

    1. **Before the API responds:** `showSkeletons()` fills the track with 3
       placeholder cards (`.social-post-card.is-placeholder`) and sets
       `aria-busy="true"` on the track. It runs at init, together with the feed
       request, and stays up for at most 7 s (rule 11) before the section either
       shows its posts or is hidden.
    2. **After the cards are built, until Facebook paints:** each real card gets the
       same skeleton (`buildSkeleton()`) as an absolutely positioned layer *behind*
       the `.fb-post` (`z-index: 0`). It is hidden with
       `.social-post-card.is-loaded .social-post-skeleton { display: none; }` when
       the card settles — the card DOM is still built once and never cloned or
       re-parented (rule 6).

    `renderPosts()` clears the placeholders (`track.innerHTML = ""`) immediately
    before inserting the real cards and removes `aria-busy`. Skeletons are
    `aria-hidden="true"`, and the shimmer animation is disabled under
    `prefers-reduced-motion: reduce`.

16. **Integrating into a microsite whose CSS has a global reset — gotchas.**
    - The DigiDr global reset sets `div { max-width: 100% }`. The track uses
      `width: max-content; min-width: 100%; justify-content: safe center` (centred
      while the posts fit, left-aligned once they overflow — never plain `center`,
      see rule 17), so it **must** also set `max-width: none` — otherwise the track
      is capped at the carousel width and centring pushes the first cards off the
      left edge, where they can never be scrolled to.
    - A stylesheet you start from may still carry CSS for an old mock social section
      (`.social-post-card` hover lift, flex layout,
      `.social-media-carousel { overflow: hidden }`) and `index.js` an old "Social Media
      Carousel" JS IIFE. Append the widget CSS at the **end** of `style.css`, scope
      card rules under `.social-media-section`, and reset
      `transform`/`transition`/hover. The old IIFE is harmless (it exits when the
      track has no cards at load).
    - Give the prev/next buttons their own class (`.social-carousel-btn`) instead of
      reusing a generic `.carousel-btn` (any left over from the removed testimonials
      carousel), whose rules differ per template.
    - Facebook embeds don't load from `file://` (unique origin) — test over
      `http(s)`.

17. **Alignment and prev/next visibility follow whether the cards fit.**
    (This is the mandatory §30 rule above, restated with its rationale.)
    - Posts fit the carousel → cards are **centred** and the prev/next buttons are
      **hidden**. Posts overflow → cards are **left-aligned** (first card next to the
      prev button) and the buttons are **shown**.
    - Alignment is pure CSS: `.social-media-track { justify-content: safe center; }`.
      `safe` makes the browser fall back to start alignment on overflow; plain
      `center` must not be used.
    - Visibility is JS, inside `syncButtons()` (runs after the SDK loads, on scroll
      and on resize):
      ```js
      const fits = carousel.scrollWidth <= carousel.clientWidth + 1;
      prevBtn.hidden = fits;
      nextBtn.hidden = fits;
      ```
      The `+ 1` absorbs sub-pixel rounding. Keep the existing `disabled` logic after
      it.
    - `.carousel-btn` sets `display: flex`, which defeats `[hidden]`, so the
      stylesheet must also contain:
      ```css
      .social-carousel-prev[hidden],
      .social-carousel-next[hidden] { display: none; }
      ```
    - Test with 2 posts (centred, no buttons) **and** 5+ posts (left-aligned, buttons
      visible), at desktop and ≤900px.

#### Order of operations (summary)

1. At page load: validate `DOCTOR_SLUG` (unset → hide the section, stop).
2. Show 3 skeleton placeholder cards (`aria-busy="true"`), start the 7 s timeout, and
   call the per-doctor API directly (`/api/MicrositeSocialFeed/{slug}`) — no list API
   involved.
3. Flatten posts across all of that doctor's Facebook accounts → drop videos → drop
   stale posts → sort newest-first → slice to `MAX_CARDS`.
4. Zero posts, API failure or the 7 s timeout → hide the section (final). Otherwise
   clear the placeholders and build DOM for each card (skeleton layer + embed div +
   fallback link), insert once.
5. `IntersectionObserver` sees the section near the viewport → start the paint
   watchdog → lazy-load Facebook SDK (memoized) → `FB.init` with a pinned version →
   `FB.XFBML.parse(container)`.
6. Init manual carousel paging (container-level scroll only, cards untouched).

#### Porting checklist

- [ ] Supply `DOCTOR_SLUG` from your config/route/page data — validate it's non-empty
      before calling the API.
- [ ] Set `MAX_CARDS`, `MAX_POST_AGE_DAYS` (183), `POSTS_PER_ACCOUNT` (50) for your
      case.
- [ ] Keep the #DigiDr hashtag filter (rule 4a) — posts without the tag must not
      render.
- [ ] Keep the video-permalink filter (or equivalent) if autoplay-without-control is
      unacceptable in your layout.
- [ ] Memoize SDK loading; gate it behind `IntersectionObserver` if the widget isn't
      always above the fold.
- [ ] Pin `FB_GRAPH_VERSION` and note it needs periodic bumping.
- [ ] Never clone/re-parent a card holding a parsed `.fb-post` embed.
- [ ] Always include the `fb-xfbml-parse-ignore` fallback link.
- [ ] Hide the whole section — never a blank or empty band — on missing slug, no
      connected feed, zero qualifying posts, API failure, or no answer within 7 s; a
      late reply must not bring it back (rule 11).
- [ ] Fetch the feed at page load; keep only the SDK behind `IntersectionObserver`.
- [ ] Slug read from `<body data-slug="{{slug}}">`, not hardcoded in the JS.
- [ ] Post frames use the site's theme and fit the rendered embeds. Check long posts and touch swiping.
- [ ] Skeleton loading in both phases (rule 15); test with a slow network.
- [ ] Track has `max-width: none` (rule 16); test with 5 posts, not just 2 — the
      clipping bug is invisible when the posts fit.
- [ ] Verify over `http(s)` at 1440px and 390px: cards render, Next pages the
      carousel, no horizontal page overflow.
- [ ] Track uses `justify-content: safe center`, buttons hide via `hidden` when the
      cards fit, and the `[hidden]` CSS rule is present (rule 17); test with 2 posts
      and with 5+.

---

## 31. Mobile Responsiveness (Mandatory, Applies to Everything)

Every microsite must be fully mobile-responsive. This covers every page (`index.html`,
`privacy-policy.html`, `terms-of-service.html`) and every element: header and mobile menu,
hero, every section, booking modal, consent panel, chatbot, and footer.

- Works from **320px to 1440px+** on phones, tablets, and desktops (breakpoints per §0).
- No horizontal scroll, no clipped or overlapping content, no unreadable text at any width.
- Tap targets are at least **44px** high and wide.
- Build mobile behaviour as you build each section, not as a final pass. Test every new
  section at 320, 375, 768, 1024, 1440, and 1900px before moving on.
- Stress-test with a very long doctor name (50+ characters), long qualification and specialty
  text, a long address, and a long email: nothing may overflow, and cards must grow.

---

## 32. Header Additions (Portrait & Clean URLs)

- **Circular portrait.** The header shows the doctor's professional portrait in a circular frame
  (`border-radius: 50%`, `object-fit: cover`), using a real image from `assets/` (never a
  placeholder). It reuses the header `.avatar` element (see §12 for the shared size).
- **No hash in the URL.** Navigating with header links must not leave `#home`, `#about`,
  `#gallery`, etc. in the address bar. In `script/index.js`, intercept nav-link clicks:
  `preventDefault()`, scroll smoothly with `scrollIntoView({ behavior: "smooth" })` to the target
  section, then `history.replaceState(null, "", location.pathname + location.search)` to strip the
  hash. Apply the same behaviour to the logo link, the mobile-menu links, and the footer
  quick links. Keep each link's `href="#section"` so it still works without JavaScript.
- **Booking label on phones.** Keep the complete **Book Appointment** label on the primary action at every width. Fit the header at 320px by adjusting spacing or wrapping the doctor name. Keep the button and menu usable. See [A.2](#a2-header).

---

## 33. Hero Content Rules

Keep the hero focused on the doctor and the appointment action. Follow §4 for the portrait and preserve the following content and accessible reading order in the site's chosen composition.

**Omit promotional headline-and-paragraph blocks.** In particular, do not introduce a
second heading such as “Growing up, together.” or its explanatory marketing paragraph
below the doctor's profile. This applies even when the wording is unique to the specialty;
it is not an allowed custom-design addition. Do not render `.hero-message`,
`.hero-description` or equivalent elements for this purpose, and do not leave empty
spacing reserved for them. Apply the same rule to standalone and parameterized sites.

**Profile details.** Keep each value identifiable with its icon and label. Use this reading order and preserve the template's availability conditions.

| # | Line | Notes |
|---|---|---|
| 1 | Qualification | graduation-cap icon |
| 2 | **Medical Regd. No.** | label is exactly "Medical Regd. No." (never "MCI") |
| 3 | Fellowship | optional, see the fellowship rule in §4; skip the line entirely if the doctor has none |
| 4 | Languages | language icon |

**Hero statistics.** Keep these three labelled values in this reading order. The grouping, size and visual treatment are chosen per site.
1. **Practising Since**: the year only (e.g. `2009`)
2. **Languages**: a count
3. **Consultation Modes**: list the enabled modes on separate lines, or show **Not Enabled** when both are disabled ([A.3a](#a3a-consultation-modes-card)).

Numeric values animate as specified in §4. The mode names and **Not Enabled** are text.

**Social icons.** Keep Facebook Profile, Facebook Page, Instagram, X, LinkedIn, Website, WhatsApp and YouTube in that reading order. Give each an accessible name, preserve its enabled or disabled state and allow the group to wrap.

**Content cleanup**: no redundant text. Do not add extra taglines, secondary descriptions, or
duplicate paragraphs. The hero contains the doctor name (h1), the profile lines, the stats, the
social row, and the call-to-action buttons.
Any optional portrait badge follows §4's compact-label rule; it must never become a large
text panel covering the profile image.

---

## 34. About "Read More" Styling

The Read More / Read Less toggle uses the code in §24 verbatim, with this styling rule: it is
a **subtle text link or secondary element** (transparent background, no fill, no pill, a
chevron icon), clearly distinct from the primary call-to-action button design. It must never
look like a primary button. Auto-hide behaviour stays as in §24.

---

## 35. Contact & Gallery Content Rules

**Contact section** (`#contact-us`) contains exactly:
- **Address**: the clinic's full address, shown in whatever form the doctor supplies it.
- **Contact details**: phone number (`tel:` link) and email address (`mailto:` link).
- **Action**: a "Book Appointment" button that opens the booking modal.

No WhatsApp number or other extra contact items in this section.

**Gallery section** (§10) presents the practice images. Omit captions, titles and descriptive overlays on the items. Keep meaningful `alt` text on every image, use real
images (no placeholders), and keep the lightbox from §10. Free, copyright-free images need no
image credits anywhere on the page.

---

## 36. Footer Consistency & Compactness

- Compose the footer for the individual site. Appendix A.11 supplies a working example.
- Use the site's footer consistently on the home, privacy and terms pages, including the groups listed in §12, legal wording, social states and live count. Resolve each link to the correct destination from its page.
- Keep the groups easy to scan and all links reachable as the footer reflows. Choose the number of columns, order of visual groups and spacing for this design.
- **Small bottom disclaimer.** `.footer-disclaimer` and any nested text/links compute to
  **11.97px**, with line-height `1.5`, on every page and at every breakpoint. Preserve the wording and AA contrast.
- No image credits line.

---

## 37. Booking Modal Additions (Info Tooltip, Consent Panel, Button Colours)

These additions sit on top of §11 and §25.

**Online Consultation info icon and tooltip.** Place an "i" info icon inside the Online
Consultation tab. Hovering or keyboard-focusing it shows a tooltip with this exact text (also
opens on tap for mobile):

> Online consultations are governed by the Telemedicine Practice Guidelines, 2020. They are not for emergencies, and the doctor may advise an in-person visit where an examination is needed.

Use the Appendix A.10 markup: `.booking-tab-info` inside the tab, a `.booking-tab-tip` element
with `role="tooltip"` and `hidden`, and `aria-describedby` on the tab.

**Patient Consent & Data Privacy panel.** Ticking the consent checkbox opens a
"Patient Consent & Data Privacy" panel inside the modal flow (`#consentModal`; markup and CSS in
Appendix A.10, JS in the booking-modal IIFE of Appendix A.18 (C)):
- The panel's dialog scrolls. The **I Agree** button starts **disabled**, with the hint
  "Please read the full notice to continue", and enables only once the patient has scrolled to the
  bottom (8px slack).
- Clicking **I Agree** closes the panel and returns to the booking form with the checkbox
  ticked. Closing the panel in any other way returns to the form with the checkbox unticked.
  Entered form data is preserved and the form is never reset.
- The panel contains the notice sections "How we protect your information", "Your rights",
  "Questions or Complaints" (Compliance Officer, DigiDr.app, `info@digidr.app`), the closing
  confirmation sentence, and links to the Privacy Policy and Terms. The full text is in the
  Appendix A.10 markup; copy it verbatim.

**Button colours.** The primary brand colour is reserved for primary actions only (for
example the Submit / Review button and I Agree). The tabs, upload button, close button, and
other secondary controls use neutral or outline styles (see §1.1 and §1.2).

**Removed text.** Do not include the demo line "Try the appointment form. This is a sample
clinic; your request stays in this browser and is not sent." anywhere.

The consent label wording stays exactly as defined in §11.

---

## 38. Chatbot Layout & Footer Note

The chatbot follows §13 with these additions:
- **Layout and size must be fully visible at every width** (1440, 768, and 375px). Nothing
  clipped: header, avatar, message bubbles, input, and
  send button. The panel stays inside the viewport (`max-height` with `overflow-y: auto` on the
  messages area) and adapts to the available space (§13.2).
- **No suggestions.** No `chatbot.suggestions`, `.chatbot-suggestions`, quick-reply chips,
  suggestion arrows or empty suggestion area, on standalone or parameterized sites.
- **Footer note.** The text at the bottom of the chat window is exactly two lines:

  > Informational only, not medical advice.
  > Consult your doctor.

  Build it with a line break: `Informational only, not medical advice.<br>Consult your doctor.`
- Replies are on-topic for the doctor's specialty, never give medical advice, and point visitors
  to booking or "consult your doctor". No other doctor's or specialty's wording.

---

## 39. Care Philosophy, Consultation Journey & FAQ: Static Sections and Default Designs

**FAQ content for standalone source demos.** Read
`DigiDr_FAQ_6_Sets_22_Specialities.pdf` from this workspace before writing FAQs.
Identify the doctor's specialty and take both questions and their corresponding
answers from that specialty's section in the PDF. Do not invent replacement FAQs,
use generic appointment FAQs, or copy FAQs from an unrelated specialty when the
PDF covers the required specialty. Use six question-and-answer pairs; the PDF permits
one complete set or reshuffling pairs across its six sets. Preserve an existing
valid selection. For a new numbered draft without an assigned selection, use its
matching set number (1–6). General Medicine
and General Physician map to General Medicine / Family Physician; Pediatrician to
Paediatrics; Orthopedics to Orthopaedics; Dentist to Dentistry; Intensivist to Critical
Care; Urologist to Urology; Plastic Surgery to Plastic and Cosmetic Surgery.
The PDF has **no Ayurveda, Homeopathy, or Radiology sets**: retain those specialties'
existing FAQs unless another source is supplied. Never substitute a different
specialty's set. Run `node scripts/audit-faqs.cjs` (requires Poppler `pdftotext`) to
check local FAQ content; results are saved in `faq-audit.json`. This content audit
also flags commented-out sections, but does not verify rendered accordion behavior.

**Doctor FAQs in parameterized sites.** Gate the entire section with `{{#hasdoctorfaq}}` and render one accordion item per complete `{{#doctorfaq}}` record, in backend order. Display `{{faqquestion}}` and `{{faqanswer}}` as escaped plain text. A single complete pair is sufficient. When the flag is false or missing, or there are zero complete pairs, omit the section and any links to it. The source demo’s FAQs are for that demo only. See the [template and accordion initializer](parameterization.md#5e-doctor-faqs).

Use exactly one `{{#doctorfaq}}` loop on the parameterized homepage, inside `#faq`. Determine whether to show a homepage footer shortcut from the complete FAQ items rendered there.

**Section placement and FAQ design.** Keep each specialty topic in its own section and each FAQ pair in `#faq`. Design the FAQ heading, groups, widths and surfaces to fit the site. Each question must operate its own accessible answer panel, with a clear expanded state and a sensible reading order on phones.

**Required specialty sections.** Keep Care Philosophy and Consultation Journey in both versions.
Their layouts and headings may vary. Preserve the title, subtitle and three pillar pairs for
Philosophy and the title, subtitle and four ordered step pairs for Process. Bind the exact
fields and fallback flags from [parameterization.md](parameterization.md) §1 in their owning
sections. Custom content may supplement these sections. Choose a topic that answers a
patient question the surrounding sections leave open. For example, an orthopaedic site might
show which prior scans and reports to bring, while a dental site might use a captioned
instrument photograph to explain a first examination. Use accurate content specific to the
practice (§42) and carry the chosen sections through to its `-param` template. Give additional sections
descriptive headings and IDs, and update any header, mobile menu or footer links to them.

**Designing a premium section.** Give the reader a clear focal point and use the §0.2 type
scale to lead from the heading to the supporting details. Align text and visuals to the same
container as the neighbouring sections. Reuse the site's palette, spacing and surface treatments.
Choose a composition that suits the content, such as a compact checklist beside an annotated
image. Follow §17 for imagery. At narrow widths, preserve the reading order, keep image details
legible and close any gaps left by stacked columns. Check the rendered result using items 10–11
in `verification.md`.

**Optional examples.** Appendix A.5, A.6 and A.9 illustrate the following treatments. Their compositions, decoration and item arrangements can change. Preserve the content rules, FAQ behaviour and hooks used by the implementation.
Kickers stay generic (no doctor names or "20+ years" claims).

- **Care Philosophy**: `section.philosophy-section#philosophy`. Split-screen layout inside
  `.container.philosophy-layout`.
  - Left (`.philosophy-visual`): a framed photo (`.philosophy-img-frame`, lazy-loaded,
    descriptive alt text) with a small badge on it (`.philosophy-badge`: round icon, bold line,
    short second line).
  - Right (`.philosophy-content`): a kicker with an icon and the text "Care Philosophy", an h2
    title, a one-line subtitle, and **three** pillars (`.philosophy-pillar`). Each pillar has a
    round icon with a small index number (01, 02, 03), an h3 heading, and a one-sentence
    description.
- **Consultation Journey**: `section.process-section#process`. A decorative background layer
  (`.process-bg`, `aria-hidden`), then a centred header with a kicker (route icon and the text
  "Consultation Journey"), an h2 ("What to Expect"), and a one-line subtitle. Below it, a
  vertical alternating (zig-zag) timeline of exactly **four** steps (`.process-step`). Each step
  has a round marker with an icon and a card with a large step number (01–04), an h3 heading,
  and a one-sentence description. The steps are: 1) Appointment Booking, 2) a diagnostic or
  evaluation step, 3) a personalised treatment plan, 4) recovery and follow-up.
- **FAQ**: within `#faq`, group the section title and the required question/answer pairs. The reference accordion renders one item per complete pair
  (`.faq-item`). Each item has a button (`.faq-question`: question text plus a chevron icon,
  `aria-expanded` set) and a collapsible answer (`.faq-answer` > `.faq-answer-inner` > `p`). The
  first item is open by default (`is-active`). Opening an item closes the others and rotates the
  chevron, and it works with Enter/Space. Use Appendix A.13 for the static demo and the [doctor FAQ initializer](parameterization.md#5e-doctor-faqs) for the parameterized accordion.

---

## 40. Analytics: Google Analytics (GA4) + Microsoft Clarity Events

Clarity follows §27. GA4 is added on top of it.

**Setup for every page, including Myth Busters when present**
- Add the GA4 `gtag.js` snippet in `<head>` once per page, with the microsite's own Measurement
  ID. Never leave `G-XXXXXXXXXX` in a finished microsite.
- Add `script/analytics.js` (Appendix A.14, verbatim) and load it
  **before** `script/index.js`. It defines `window.trackEvent(name, params)`, which sends
  `gtag("event", …)` with `page_path` and also `clarity("event", name)`, each guarded with
  `typeof … === "function"` so an ad-blocker never causes errors. It also installs a delegated
  click listener for `data-ga-event` (label from `data-ga-label`, else `aria-label`, else the first
  60 characters of the text).
- Load GA4 and Clarity exactly once per page.

**Declarative events**: add these `data-ga-event` attributes in `index.html` and on the corresponding shared controls in Myth Busters, including controls created at runtime (give every element
a `data-ga-label` where several elements share an event):

| Element | `data-ga-event` |
|---|---|
| Header nav links (Services, Contact, Research when available, Mythbuster, Dr Login) | `nav_link_click` |
| Header "Book Appointment" CTA, and every other Book CTA | `book_appointment_click` |
| Hero social icons | `hero_social_link_click` |
| About Read More button | `read_more_click` |
| Contact phone link | `phone_number_click` |
| Rail Share | `profile_share_click` |
| Rail QR launcher | `profile_qr_click` |
| QR card Share | `profile_qr_share` |
| QR card Download | `profile_qr_download` |
| Rail Call, when enabled | `phone_number_click` with `data-ga-label="Call practice"` |
| Rail WhatsApp, when enabled | `whatsapp_contact_click` |
| Home-page Myth Busters invitation link | `myth_busters_card_click` with label `Floating invitation` or `In-page invitation` |
| Evidence link inside a revealed myth | `myth_busters_source_click` with the curated myth ID as its label |
| Contact email link | `email_click` |
| Booking tab: Clinic Visit | `clinic_visit_tab_click` |
| Booking tab: Online Consultation | `online_consult_tab_click` |
| Report upload button | `upload_report_click` |
| Footer link columns | `footer_nav_link_click` |
| Footer social icons | `footer_social_link_click` |

**Programmatic events**: fired from `script/index.js` through `window.trackEvent?.()`
(consent events use a small `trackConsentEvent` helper that sends the same GA4 + Clarity pair):

| Event | Fires when | Params |
|---|---|---|
| `consent_checkbox_click` | the consent checkbox is toggled | `checked` |
| `consent_modal_open` | the consent panel opens | none |
| `consent_scrolled_to_bottom` | the patient reaches the bottom of the notice (once) | none |
| `consent_agreed` / `consent_dismissed` | the panel closes via I Agree / any other way | `method` (`agree_button`, `close_button`, `backdrop`, `escape_key`), `scrolled_to_bottom` |
| `report_uploaded` | a valid report file is chosen | none |
| `booking_submitted` | the booking form is submitted successfully | `appointment_type` |

On the Myth Busters page, the normal GA4 configuration records the page view. The helper in [Appendix A.14](#a14-scriptanalyticsjs-40) listens on the `.myths-page` wrapper for the widget’s completed actions. It sends `myth_busters_navigate` with the curated `myth_id` and one-based `myth_position`, `myth_busters_reveal` with `myth_id`, and `myth_busters_vote` with `myth_id` and `vote_state` (`added` or `removed`). A successful question save sends `myth_busters_submission` with only the delivery `mode` (`local` or `live`). Set the evidence link’s tracking attributes inside the widget and the invitation attributes on the home-page CTA itself. This keeps dismissals and header or footer navigation distinct from invitation clicks.

**Rules:** one event per action (no double-firing); disabled social icons (no link) never fire an
event or navigate; no event may carry patient-entered data (name, phone, email, symptoms, file
names); the legal pages load analytics too and must not throw.

---

## 41. Privacy Policy & Terms of Service (Exact Text)

Both legal pages use the exact text below, with only these changes: replace
`[Doctor/Clinic Name]` with the doctor's name, fill in the contact card (email, phone, address),
and in Privacy Policy section 1 replace `[Qualifications]`, `[Registration No.]` and `[Council]`
with this doctor's own details (e.g. "MBBS, MD, Registration No. 12345, Karnataka Medical
Council"). The effective date stays `[Insert Date]` unless told otherwise.

Page structure (both pages): a visible **"Back to Home" link** at the top of the article (arrow
icon, links to `index.html`, class `blog-detail-back-link`), the small label "Legal Information",
the h1 title, a lead sentence, the effective-date line, then the body. Headings are h2 and lists
use the `legal-list` class. The contact section uses a `legal-contact-card`. Both pages use the
shared footer (§36) and carry the Clarity and GA4 snippets (§27, §40). Page markup and
`styles/legal.css`: Appendix A.12.

### 41.1 Privacy Policy text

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

### 41.2 Terms of Service text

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

---

## 42. Content Accuracy, Specialty Fit & Template Hygiene

- All copy (services, FAQs, journey steps, chatbot replies, alt text, meta tags) matches the
  doctor's specialty. Keep the doctor's name, gender and pronouns ("Dr." and the correct
  he/she), qualification, registration number, and clinic details consistent across the hero,
  about, footer, legal pages, booking consent label, chatbot, and meta tags.
- No medical claims such as guaranteed cures, and no unverifiable "20+ years" claims outside the
  h1, paragraphs, list items, and footer. Sub-headings, badges, and kickers stay generic.
- **No “Trusted Doctor” or “Verified Doctor” wording anywhere on the website.** Do not
  use these labels in any casing, plural or hyphenated form, including text split across
  HTML elements. This applies to every section and page, portrait badges, tooltips,
  accessibility labels, image alt text, metadata, structured data, chatbot copy and
  `llms.txt`, including standalone sites and parameterized values/fallbacks. Remove the
  label or replace it with a short factual specialty label; do not substitute a similar
  trust or verification claim. Check both source files and rendered text.
- **No "trust" wording (mandatory, every page, no exceptions).** Never use *trust*, *trusted*,
  *trusting*, *trustworthy*, *entrust*, *reliable*, *reliability*, *dependable*, *rely on* or
  *count on* (any casing or form) anywhere in a microsite's visible or indexed text: headings,
  kickers, badges, body copy, services, FAQ, journey steps, CTAs, alt text, `<title>`, meta and
  Open Graph descriptions, JSON-LD, `llms.txt`, the chatbot welcome text, and the legal pages.
  Phrases like "care you can trust", "a trusted name", "reliable diagnosis" or "a doctor you can
  count on" are the typical offenders: say what the doctor does instead (e.g. "Expert
  orthopaedic care, clinic visits and online consultations"). Code comments and class names are
  not page text and are exempt. Check with
  `grep -inE "trust|reliab|dependab|rely on|count on" *.html llms.txt` before finishing.
- When building from an existing microsite, remove all of its leftover wording: its doctor
  name(s) and specialty terms, plus "Lorem", "TODO", "example.com" and every unreplaced `[…]`
  placeholder from Appendix A (the legal-page `[Insert …]` fields excepted until the doctor
  supplies them). Each section link must resolve to an existing ID.
- Keep the header’s **Blog** anchor commented out as shown in A.2. A Blog page and route are unnecessary.
- Accessibility: every image has alt text (decorative ones `alt=""`), every icon-only
  link/button has an `aria-label`, form fields have labels, the booking and consent modals have
  `role="dialog"` and `aria-modal`, and the page is fully keyboard navigable. External links use
  `rel="noopener noreferrer"` and `target="_blank"`; internal links are relative.
- No console errors, no 404s, no mixed content.
- If the microsite is a new specialty, add it to the §20 table in the same change.

---

## 43. Post-Build Verification

After building or editing a microsite, run [verification.md](verification.md), including the [mandatory per-site decision](verification.md#decision-before-advancing). Review the rendered pages and interactive states across the viewport matrix, including the rendered template when available. Record visual evidence and recheck fixes before marking the build verified.

---

## 44. Visitor Counter — Live Backend (Mandatory, All Pages)

The footer "No. of Visitor" badge must show the real count from the DigiDr API — never the
localStorage placeholder, never a hard-coded number (e.g. "500"). Put this inline script before
`</body>` on **`index.html`, `privacy-policy.html` and `terms-of-service.html`** (every page whose
footer has the badge), verbatim:

```html
<script>
  (function () {
    const micrositeId = document.body.dataset.micrositeid;
    const el = document.getElementById("visitorCount");
    if (!micrositeId || !el) return;

    fetch(`https://digidrapi.digidr.app/api/Microsite/${micrositeId}/visit`, {
      method: "POST"
    })
      .then(res => res.ok ? res.json() : Promise.reject(res.status))
      .then(data => {
        el.textContent = data.visitorCount.toLocaleString();
      })
      .catch(err => console.error("Visitor count error:", err));
  })();
</script>
```

Requirements:
- `<body data-micrositeid="…">`: `{{micrositeId}}` on parameterized sites; on non-parameterized
  copies use the ID the backend knows. New drafts may use their gender-qualified folder
  name (`microsite-<specialty>-<n>-<gender>`) when registered under that ID. Preserve an
  existing ID during a folder-only rename; the backend ID does not change automatically.
- The count element carries `id="visitorCount"` (initial text `0`), inside
  `.footer-visitor-badge`:
  `<strong|span class="footer-visitor-badge-count" id="visitorCount">0</strong>`.
- Badge markup is static in the HTML, and `style.css` must contain the `.footer-visitor-badge`
  rules (markup and CSS in Appendix A.11). New sites have no other visitor-count code. If an
  older `script/index.js` still has the localStorage visitor placeholder, it must return early
  when `.footer-visitor-badge` exists, or it injects its own styles and overwrites the real count.
- Legal pages need the script too — a badge without it stays at 0.

---

## 45. Icon Visibility (Mandatory, Every Page)

Every icon must actually render and be clearly visible on its background, at every width
(320–1440px+). Check this on every new or edited microsite, on all three pages. It covers:
header (avatar, hamburger), hero (credential/registration/fellowship/language icons, stat-tile
icons, social icons, floating decorative icons), Services, the chosen static specialty sections
(including pillar and step icons when used), Contact items, FAQ chevrons, the Facebook carousel prev/next buttons, gallery
lightbox controls, the booking modal (close ×, info "i", calendar arrows, date and select
icons, upload/preview icons), the consent panel, the footer social icons and visitor badge, the
legal-page Back arrow, and the chatbot (FAB logo, avatar, close ×, send icon).

- **The glyph must load.** Font Awesome 6.7.2 (`all.min.css`, §A.1) is linked on every page, and
  every class is a real FA 6 icon in the right family (`fa-brands` for social networks,
  `fa-solid` for the rest). A wrong or missing class renders as an empty box or nothing; there
  is no console error, so check by eye and with `getComputedStyle(i, '::before').content`
  (must not be `"none"`/empty).
- **Contrast.** Icon colour vs its own background must meet **3:1** (WCAG 1.4.11, non-text
  contrast); icons that carry meaning on their own (social, close, send, info) should aim for
  4.5:1. Watch white icons on light tints, brand-coloured icons on brand-coloured circles, and
  icons on dark bands (Journey, footer).
- **The colour reset gotcha (§26).** The global reset colours `span`/`a`/`p` with `var(--text)`.
  An `<i>` inside a coloured circle, button or link can inherit dark text colour and vanish on a
  dark fill. Set the icon colour explicitly on the icon (`.contact-item-icon i { color: #fff; }`),
  as Appendix A does, and verify with `getComputedStyle(icon).color`.
- **Not hidden, clipped or squashed.** No `opacity: 0`, `visibility: hidden` or `display: none`
  left on a visible state; not cut off by `overflow: hidden` parents; not shrunk to 0 by flex
  (`flex-shrink: 0` on icon boxes). Icon boxes keep their §-specified sizes (e.g. 46px hero
  social, 36px footer social, 52px contact).
- **Disabled social icons** (param sites) are dimmed but still visible (glyph opacity ~0.4, not
  0), and their "Not Enabled" tooltip is readable — one horizontal line, not a vertical
  letter-per-line strip — in **both the hero and the footer** social rows (§26 #4).
- **Hover and focus states** keep the icon visible (an icon that turns the same colour as its
  hover background is a FAIL).
- **SVG icons** (chatbot send icon, decorative SVGs) use `currentColor` or a colour that
  contrasts with their button; the chatbot send icon needs the §A.16 `stroke: currentColor` fix
  on a white button.
- Decorative icons carry `aria-hidden="true"`; icon-only buttons/links carry an `aria-label`.

---

## 46. Myth Busters Page and Bottom-Attached Home Invitation

For every new microsite, and whenever adding Myth Busters to an existing microsite,
deliver all three parts in the source and its `-param` counterpart:

1. Create `myth-busters.html` and add **Mythbuster** to the desktop and mobile header
   navigation before Dr Login, immediately after Research when present or Contact otherwise (§3).
   Use the same practice header,
   quick-action rail, booking and consent dialogs, chatbot and footer on this page.
   Home-section links on the secondary page must return to the matching home anchors.
2. Add the floating **Myth Busters invitation card to `index.html`, rooted to the
   bottom of the viewport**. Keep its bottom edge attached even while it lifts on
   hover or keyboard focus. It belongs outside the home sections, near the end of
   `<body>`. An optional in-page invitation cannot replace this card.
3. Apply the **current site's colours without changing the Myth Busters page's
   layout**. Preserve the supplied deck composition, card dimensions, spacing,
   responsive rules, typography and interactions. Keep the existing home-page
   composition too; adding the invitation must not rearrange its sections.

The implementation reference is
[`Gastroenterology/microsite-gastroenterology-23-male`](Gastroenterology/microsite-gastroenterology-23-male/).
[Appendix A.20](#a20-myth-busters-integration-46) stores its integration markup,
stylesheet and invitation JavaScript. Use the approved deck for the destination
specialty; do not copy digestive-health content to an unrelated practice. Keep the
catalogue order, evidence links, voting, question form and local/live delivery
behaviour. Derive any displayed myth count from the actual catalogue; do not copy
a stale count from a reference page's title, description or invitation.

**Layout preservation is intentional for this shared component.** The general
requirement to design an original microsite does not require redesigning the
Myth Busters deck. Reuse its layout and change its palette. The surrounding site
shell retains the practice's design and applicable typography/accessibility rules.

| Integration | Required behaviour |
|---|---|
| Routes | Static links use `myth-busters.html`; templates use `/{{slug}}/myth-busters`. The destination header link has `aria-current="page"`. Back to profile uses `index.html` or `/{{slug}}` respectively. Add the matching footer link. |
| Assets and identity | Load `styles/gastro-myths.css` after the site styles on both pages; load `script/myths-invitation.js` only on the home page and the specialty deck bundle only on the Myth Busters page. Template assets use `{{path}}`. Give the deck a practice-specific `storage-key` (`{{slug}}` in templates), never the reference doctor's identity or a shared `default`. Preserve `data-clarity-mask="true"`. |
| Bottom attachment | Reference `.myths-peek` uses `position: fixed`, a negative `bottom` equal to the lift, extra bottom padding equal to that lift, and square lower corners. Hover/focus brings `bottom` to `0`, so no gap opens beneath the card. Safe-area padding and the mobile version remain intact. |
| Appearance and dismissal | Start with `hidden`; show only after `.hero-section` has passed beneath `.site-header`. Recompute the header height on resize. Returning to the hero hides it. Dismissal disconnects both observers and keeps it hidden for the current page view; it may return after reload. |
| Other controls | Preserve the separate 44px dismiss target above the stretched invitation link. Hide the card while booking, consent, chat, gallery, confirmation or the mobile menu is open. Keep the chatbot reachable beside the compact mobile card. Preserve reduced-motion handling. |
| Shared page services | Keep the same practice identity, GA4 configuration, Clarity tags, visitor counter and booking/chat endpoints. Supply a unique title, description, canonical URL and discovery-file entry for the new page. Preserve the widget's heading hierarchy and its no-JavaScript fallback. |
| Analytics | Header: `nav_link_click` / `Mythbuster`; invitation CTA: `myth_busters_card_click` / `Floating invitation`; footer: `footer_nav_link_click` / `Myth Busters`. Dismissal must not count as an invitation click. Retain the `.myths-page` event bridge in Appendix A.14 for deck actions (§40). |

**Theme through tokens, including inside the shadow root.** The reference's bundled
deck already uses the host site's `--brand`, `--brand-dark`, `--brand-light`,
`--accent`, `--accent-dark`, `--bg`, `--surface`, `--border`, `--text` and `--muted`.
Supply those existing site tokens rather than copying Gastroenterology 23's hex
palette. Its internal colour mixes are included in Appendix A.20. External
descendant selectors cannot style the internals of this shadow-root widget. If a
different specialty's approved bundle still hardcodes its palette, map its colour
declarations to the same site tokens in the widget source and rebuild with its
own build instructions; leave its structural rules and behaviour unchanged.
Verify AA contrast in all states, including white invitation text on `--brand`.

Run [verification.md section V](verification.md#v-myth-busters-page-and-bottom-attached-home-invitation)
on the source and rendered template, including desktop, tablet and phone screenshots.

---

## Appendix A. Reference Code (Copy-Paste)

These examples provide working markup, CSS, JavaScript and shared modules. Adapt their visual structure to the site's design, except for the shared Myth Busters layout, which is preserved under §46. Preserve the section that owns each field, IDs and selectors consumed by integrations, exact required text and accessible behaviour.

How to use it:
- **Markup** uses bracketed placeholders: `[Doctor Name]`, `[Specialty]`, `[Qualifications]`,
  `[Registration No.]`, `[Languages]`, `[Clinic Name]`, `[Address]`, `[Phone]`, `[Email]`,
  `[specialty-icon]` (the §20 table's Services icon), `<tag-slug>` (the §20 tag slug), and so on.
  Replace every one; §42 and verification.md check that none are left. Doctor-specific wording in
  the default sections (Philosophy, Journey, FAQ) is written as `[…]` prompts: write real,
  specialty-specific copy there.
- **CSS** uses only the §1 token names (`--brand`, `--brand-dark`, `--brand-2`, `--accent`,
  `--accent-rgb`, `--bg`, `--bg-2`, `--bg-3`, `--surface`, `--border`, `--text`, `--muted`, the
  radius and shadow scales, `--overlay-backdrop` from §16). Set the tokens per site. Preserve the class names, IDs and `data-*` hooks used by JavaScript. A static replacement in §39 can use its own markup.
- **JavaScript** goes into `script/index.js` in this order: the booking helpers and the phone/date
  picker (A.18 (A) and (B)), the A.13 page blocks, the gallery lightbox (A.8),
  the booking-modal IIFE (A.18 (C), which also runs the consent panel and the
  Online Consultation tooltip), the Read More toggle (§24), the FAQ accordion (A.13), the contact
  cleanup (A.13), the booking-success event hook (A.13), the Facebook posts carousel (A.4), and the hero year/fellowship script (A.13).
  `index.js` declares `const API_BASE` once at the top (part of A.18 (A)).

---

### A.1 Page shell (`index.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Microsoft Clarity (§27) -->
  <script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "ymqvcvdc4v");
  </script>
  <script>
    if (typeof clarity === "function") {
      clarity('set', 'microsite', '{{slug}}');
      clarity('set', 'specialty', '<tag-slug>');
    }
  </script>

  <!-- Google tag (gtag.js) (§40) — replace G-XXXXXXXXXX with this microsite's GA4 Measurement ID -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  </script>

  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dr. [Doctor Name] | [Specialty] — [Short practice description]</title>
  <meta name="description" content="[One or two sentences: the doctor, the specialty and the main services.]" />
  <link rel="icon" type="image/svg+xml" href="[favicon: an SVG data URI or assets/favicon.svg]" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://digidr.app/{{slug}}/" />

  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Dr. [Doctor Name] | [Specialty]" />
  <meta property="og:description" content="Dr. [Doctor Name], [Specialty]." />
  <meta property="og:image" content="assets/[doctor-photo].jpg" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:alt" content="Dr. [Doctor Name], [Specialty]" />
  <meta property="og:locale" content="en_US" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Dr. [Doctor Name] | [Specialty]" />
  <meta name="twitter:description" content="Dr. [Doctor Name], [Specialty]." />
  <meta name="twitter:image" content="assets/[doctor-photo].jpg" />

  <!-- Fonts (§1, §17 item 6) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
    integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
    crossorigin="anonymous" referrerpolicy="no-referrer" />

  <!-- Library CSS before site CSS so site overrides win (§25) -->
  <link rel="stylesheet" href="./styles/banner-module.css" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/css/intlTelInput.css" />
  <link rel="stylesheet" href="./styles/style.css" />
  <link rel="stylesheet" href="./styles/chatbot.css" id="chatbot-css" />
  <link rel="stylesheet" href="./styles/profile-qr.css?v=kyd-motion-8" />

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Physician",
    "name": "Dr. [Doctor Name]",
    "medicalSpecialty": "[schema.org MedicalSpecialty, e.g. Dermatologic]",
    "image": "https://digidr.app/{{slug}}/assets/[doctor-photo].jpg",
    "url": "https://digidr.app/{{slug}}/",
    "telephone": "+91-[Phone]",
    "email": "[Email]",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "[Street address]",
      "addressLocality": "[City]",
      "addressRegion": "[State]",
      "postalCode": "[Pincode]",
      "addressCountry": "IN"
    }
  }
  </script>
</head>
<body data-micrositeid="microsite-<specialty>-<n>-<gender>" data-slug="{{slug}}">

  <!-- Header (A.2) · Hero (A.3) · About (§5, §24) · Services (§6, §23) · Social Media (A.4)
       · Static specialty sections (§39) · Contact (A.7) · Gallery + lightbox (A.8)
       · FAQ (A.9) · Booking + consent modals (A.10) · Footer (A.11) -->

  <script src="./script/banner-module.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/js/intlTelInput.min.js"></script>
  <script src="./script/analytics.js"></script>
  <script src="./script/index.js"></script>
  <script src="./script/profile-share.js?v=e3e60bb6"></script>
  <script src="./script/profile-qr.js?v=kyd-motion-9"></script>
  <script src="./script/chatbot.js" defer></script>
  <!-- Visitor counter: the §44 inline script, verbatim, goes here, last -->
</body>
</html>
```

`data-micrositeid` is the backend-registered ID on a non-parameterized site (§44); a local
folder rename does not change an existing ID. The legal pages use the
same `<head>` with their own `<title>`/description, `<meta name="robots" content="noindex, follow" />`,
a canonical of `https://digidr.app/{{slug}}/privacy-policy.html` (or `terms-of-service.html`), no
JSON-LD and no banner/intl-tel-input files, plus `./styles/legal.css` after `style.css` (A.12).

### A.2 Header

```html
<header class="site-header">
  <div class="container navbar">
    <a href="#home" class="brand" aria-label="Dr. [Doctor Name]">
      <span class="avatar">
        <img src="assets/[doctor-photo].jpg" alt="Dr. [Doctor Name]" />
      </span>
      <span class="brand-text">
        <span class="brand-name" title="Dr. [Doctor Name]">Dr. [Doctor Name]</span>
        <span class="brand-role">[Specialty]</span>
      </span>
    </a>

    <nav class="nav-links" id="mainNav" aria-label="Main Navigation">
      <a href="#services" data-ga-event="nav_link_click" data-ga-label="Services">Services</a>
      <a href="#contact-us" data-ga-event="nav_link_click" data-ga-label="Contact">Contact</a>
      <!-- Populated example. Omit this anchor when there are no titled publications. -->
      <a href="#research-papers" data-ga-event="nav_link_click" data-ga-label="Research">Research</a>
      <a href="myth-busters.html" data-ga-event="nav_link_click" data-ga-label="Mythbuster">Mythbuster</a>
      <!-- <a href="#" data-ga-event="nav_link_click" data-ga-label="Blog">Blog</a> -->
      <a class="doc-login" href="https://web.digidr.app/" target="_blank" rel="noopener noreferrer" data-ga-event="nav_link_click" data-ga-label="Dr Login">Dr Login</a>
    </nav>

    <div class="nav-actions">
      <a href="#" class="cta-btn" id="openBookingBtn" data-ga-event="book_appointment_click" data-ga-label="Navbar">
        Book Appointment
      </a>
      <button class="menu-toggle" id="menuToggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mainNav">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
  <!-- Insert the profile quick-action group from A.2a here. A.2b inserts QR after Share. -->
</header>
```

Use this rule for Dr Login in both menu states.

```css
.nav-links a.doc-login { font-weight: 700; }
```

The static example assumes a populated Research section. Derive the header, mobile and footer links from the same publication list as the cards. If the list has no usable title, omit each link and any surrounding list item. For templates, use the [conditional links in §5d](parameterization.md#5d-research-and-articles).

Insert the A.2a group between the closing navbar `</div>` and `</header>`. Sizes and breakpoints: §3, §3.1–§3.3, §32. The mobile menu adds `.open` to `#mainNav` (A.13).
Every element with class `cta-btn` opens the booking modal.

### A.2a Quick-action rail

Insert this group once per header as described in §3.3. On a source site, set `data-profile-url` to the public home profile URL on both pages. Call reads the existing `[data-contact-phone]` link. On a source page without Contact, give the rail anchor the same valid `tel:` href as the home page when available. Use the Font Awesome solid and brands icons loaded by A.1.

Set `data-qrcode` on the group. The example uses the supplied standalone preview image. For a hosted site use `data-qrcode="{{qrcode}}"` as shown in [§5c](parameterization.md#5c-profile-quick-action-rail). Load [A.2b](#a2b-adaptive-qr-card) once. It creates the button and dialog, so leave the insertion point empty.

```html
<div class="profile-side-rail" data-side-rail data-with-whatsapp data-share-scope
     data-qrcode="./assets/qr%20code.webp"
     role="group" aria-label="Profile quick actions">
  <button type="button" class="share-action" data-profile-share data-profile-url=""
          aria-label="Share profile" data-ga-event="profile_share_click">
    <i class="fa-solid fa-share-nodes" aria-hidden="true">
      <svg class="share-copy-check" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">
        <path d="M6 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/>
        <rect x="7" y="7" width="15" height="15" rx="3"/>
        <path d="m10.5 14.5 2.5 2.5 5-5.5"/>
      </svg>
    </i>
    <span class="share-label"><span>Share Profile</span><span class="compact-label">Share</span></span>
  </button>
  <!-- profile-qr.js inserts [data-profile-qr] here when a QR image is available. -->
  <a class="share-action call-action" data-profile-call aria-label="Call practice"
     data-ga-event="phone_number_click" data-ga-label="Call practice">
    <i class="fa-solid fa-phone" aria-hidden="true"></i>
    <span class="share-label"><span data-disabled-label="Not Enabled">Call Doctor</span><span class="compact-label">Call</span></span>
  </a>
  <span class="share-action whatsapp-share" role="link" tabindex="0"
        aria-disabled="true" aria-label="WhatsApp not enabled">
    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
    <span class="share-label"><span>Not Enabled</span><span class="compact-label">WhatsApp</span></span>
  </span>
  <label data-profile-copy hidden>Copy profile link
    <input type="text" aria-label="Profile link" readonly>
  </label>
  <span data-profile-share-status role="status" aria-live="polite"></span>
</div>
```

For a source profile with WhatsApp enabled, replace the disabled WhatsApp span above with this anchor. Copy the exact direct-chat destination from that doctor's WhatsApp social icon. Call resolves separately from the profile's `[data-contact-phone]` link. The complete backend-bound group is in [parameterization.md §5c](parameterization.md#5c-profile-quick-action-rail).

```html
<a class="share-action whatsapp-share" data-profile-whatsapp
   href="https://wa.me/91[whatsapp-number]" target="_blank" rel="noopener noreferrer"
   aria-label="Message the practice on WhatsApp" data-ga-event="whatsapp_contact_click">
  <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
  <span class="share-label"><span data-disabled-label="Not Enabled">WhatsApp</span><span class="compact-label">WhatsApp</span></span>
</a>
```

Add these rules to `styles/style.css`. Set `--rail-call-fill` and `--rail-call-ink` to the specialty's light tint and contrasting brand ink when needed. Keep the header above ordinary page content and its dropdown usable above the strip. The modal backdrop and dialog must cover the rail.

```css
.site-header > .profile-side-rail {
  position: fixed;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  display: grid;
  width: 48px;
  border-radius: 15px 0 0 15px;
  box-shadow: 0 3px 14px rgb(0 0 0 / 15%);
}
.profile-side-rail .share-action {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: var(--brand);
  color: white;
  font: 600 calc(18px * var(--type-scale))/1.2 var(--font-body);
  text-decoration: none;
  cursor: pointer;
}
.profile-side-rail .share-action:first-child { border-top-left-radius: inherit; }
.profile-side-rail .call-action {
  background: var(--rail-call-fill, var(--brand-light));
  color: var(--rail-call-ink, var(--brand-dark));
}
.profile-side-rail .whatsapp-share {
  border-bottom-left-radius: inherit;
  background: #25d366;
  color: #083a24;
}
.profile-side-rail .share-action i {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  color: inherit;
  font-size: calc(20px * var(--type-scale));
  text-align: center;
}
.profile-side-rail .whatsapp-share i { font-size: calc(23px * var(--type-scale)); }
.profile-side-rail [data-profile-share] i { position: relative; }
.profile-side-rail .share-copy-check {
  position: absolute;
  inset: 0;
  width: 1em;
  height: 1em;
  margin: auto;
  opacity: 0;
  pointer-events: none;
}
.profile-side-rail .is-copied .fa-share-nodes::before { opacity: 0; }
.profile-side-rail .is-copied .share-copy-check { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  .profile-side-rail .fa-share-nodes::before,
  .profile-side-rail .share-copy-check { transition: opacity 160ms ease, transform 160ms ease; }
  .profile-side-rail .share-copy-check,
  .profile-side-rail .is-copied .fa-share-nodes::before { transform: scale(.85); }
  .profile-side-rail .is-copied .share-copy-check { transform: scale(1); }
}
.profile-side-rail [aria-disabled="true"] { cursor: default; }
.profile-side-rail .share-action:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
.profile-side-rail .share-label {
  position: absolute;
  right: calc(100% + 5px);
  width: max-content;
  max-width: calc(100vw - 70px);
  padding: 5px 10px;
  border-radius: 8px;
  background: var(--brand-dark);
  color: white;
  opacity: 0;
  pointer-events: none;
}
.profile-side-rail .share-action:is(:hover, :focus-visible) > .share-label { opacity: 1; }
.profile-side-rail .share-label > span { color: inherit; font: inherit; }
.profile-side-rail .compact-label, .profile-side-rail [hidden] { display: none; }
.profile-side-rail [data-profile-copy] {
  position: absolute;
  right: calc(100% + 6px);
  top: 0;
  width: min(250px, calc(100vw - 65px));
  padding: 10px;
  border-radius: 10px;
  background: var(--surface);
  color: var(--text);
}
.profile-side-rail input { box-sizing: border-box; width: 100%; min-height: 44px; font: inherit; }
.profile-side-rail [data-profile-share-status] {
  position: absolute; right: 6px; bottom: calc(100% + 8px);
  width: max-content; max-width: calc(100vw - 16px); pointer-events: none;
}
.profile-side-rail [data-profile-share-status]:not(:empty) {
  padding: 6px 12px; border-radius: 8px; background: var(--brand-dark);
  color: white; box-shadow: var(--shadow-card);
}
@media (min-width: 641px) and (hover: hover) and (pointer: fine) {
  .profile-side-rail [data-profile-share]:hover { background: var(--brand-dark); }
  .profile-side-rail .call-action[href]:hover { background: var(--rail-call-hover, var(--rail-call-fill, var(--brand-light))); }
  .profile-side-rail .whatsapp-share[href]:hover { background: #20c15d; }
}
@media (max-width: 640px), (pointer: coarse) and (orientation: landscape) and (max-height: 480px) {
  .site-header > .profile-side-rail {
    position: relative; inset: auto; transform: none;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-evenly;
    width: 100%; padding-inline: 0; border-radius: 0; box-shadow: none;
    background: var(--brand-dark);
    background: color-mix(in srgb, var(--brand-dark) 92%, transparent);
    backdrop-filter: blur(10px);
  }
  .profile-side-rail .share-action {
    min-width: 44px; min-height: 44px; gap: 5px;
    background: transparent; color: white;
  }
  .profile-side-rail .share-action i { width: 20px; height: 20px; font-size: calc(18px * var(--type-scale)); }
  .profile-side-rail .share-label {
    position: static; width: auto; padding: 0; opacity: 1; background: transparent; color: inherit;
  }
  .profile-side-rail .share-label > :first-child { display: none; }
  .profile-side-rail .compact-label { display: inline; }
  .profile-side-rail [aria-disabled="true"]:is(:hover, :focus-visible) .share-label > :first-child {
    display: block; position: absolute; top: 100%; right: 0; width: max-content;
    padding: 5px 10px; border-radius: 8px; background: var(--brand-dark); color: white;
  }
  .profile-side-rail [data-profile-copy] { position: static; flex-basis: 100%; margin: 8px; }
  .profile-side-rail [data-profile-share-status] { inset: calc(100% + 6px) auto auto 8px; }
}
```

Save the following as `script/profile-share.js` and load it once at the end of each page containing the rail. Use the same versioned script URL on both pages. The identifier in A.1 is an example from the cardiology release. Update it whenever the script changes. See [parameterization.md §5c](parameterization.md#5c-profile-quick-action-rail). Invoke Web Share directly from the user’s click when supported. Rail Share goes directly to the native sheet. Only the QR card opens the image format picker. Cancelling it ends the action. Clipboard success confirms the copy visually and through the live region. A blocked clipboard exposes the selected profile URL for manual copying. The A.14 listener handles analytics.

```js
(() => {
  const rail = document.querySelector('[data-side-rail]');
  if (!rail) return;
  const share = rail.querySelector('[data-profile-share]');
  const call = rail.querySelector('[data-profile-call]');
  const whatsapp = rail.querySelector('[data-profile-whatsapp]');
  const copy = rail.querySelector('[data-profile-copy]');
  const input = copy.querySelector('input');
  const status = rail.querySelector('[data-profile-share-status]');

  function setContact(link, href, label) {
    if (!link) return; // The template may already have rendered a disabled span.
    if (href) {
      link.setAttribute('href', href);
      return;
    }
    link.removeAttribute('href');
    link.removeAttribute('data-ga-event');
    link.setAttribute('role', 'link');
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute('aria-label', label + ' not enabled');
    link.tabIndex = 0;
    const tooltip = link.querySelector('[data-disabled-label]') || link.querySelector('.share-label');
    if (tooltip) tooltip.textContent = 'Not Enabled';
  }

  // Template inputs are separate so a missing country code cannot yield a plausible dial link.
  let phone = call?.getAttribute('href') || document.querySelector('[data-contact-phone]')?.getAttribute('href') || '';
  if (call && call.hasAttribute('data-call-code')) {
    const { callCode, callPhone } = call.dataset;
    phone = /^[1-9]\d{0,2}$/.test(callCode) && /^\d+$/.test(callPhone)
      ? 'tel:+' + callCode + callPhone : '';
  }
  setContact(call, /^tel:\+[1-9]\d{5,14}$/.test(phone) ? phone : '', 'Call');
  const chat = whatsapp?.getAttribute('href') || '';
  setContact(whatsapp, /^https:\/\/wa\.me\/91\d{10}$/.test(chat) ? chat : '', 'WhatsApp');

  function publicUrl(raw) {
    if (!raw || /[{}]|%7[bd]/i.test(raw)) return '';
    try {
      const url = new URL(raw);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return '';
      if (url.hostname === 'digidr.app' && url.pathname === '/') return '';
      url.search = '';
      url.hash = '';
      return url.href;
    } catch { return ''; }
  }
  const configuredUrl = share.dataset.profileUrl;
  const url = configuredUrl ? publicUrl(configuredUrl) :
    publicUrl(document.querySelector('link[rel="canonical"]')?.href) || publicUrl(location.href);
  const title = document.querySelector('.hero-section h1')?.textContent.trim() || document.title;
  let sharing = false;
  let feedbackTimer;
  function resetFeedback() {
    clearTimeout(feedbackTimer);
    share.classList.remove('is-copied');
    status.textContent = '';
  }
  function showFeedback(message, duration) {
    status.textContent = message;
    feedbackTimer = setTimeout(resetFeedback, duration);
  }
  function closeManualCopy() {
    copy.hidden = true;
    status.textContent = '';
  }
  input.addEventListener('blur', closeManualCopy);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeManualCopy();
      share.focus();
    }
  });
  share.addEventListener('click', async () => {
    if (sharing) return;
    resetFeedback();
    copy.hidden = true;
    if (!url) {
      showFeedback('A public profile link is not configured yet.', 4000);
      return;
    }
    sharing = true;
    try {
      const data = { title, url };
      try {
        if (window.isSecureContext && typeof navigator.share === 'function' &&
            (!navigator.canShare || navigator.canShare(data))) {
          await navigator.share(data);
          return;
        }
      } catch (error) { if (error.name === 'AbortError') return; }
      try {
        await navigator.clipboard.writeText(url);
        share.classList.add('is-copied');
        showFeedback('Profile link copied.', 2000);
      } catch {
        input.value = url;
        copy.hidden = false;
        input.focus();
        input.select();
        status.textContent = 'Select and copy the profile link.';
      }
    } finally { sharing = false; }
  });
})();
```

### A.2b Adaptive QR card

Use the same module on both rail pages. The reference files are [the shared CSS](Testing/testing-norma-2-param/styles/profile-qr.css), [the hosted script](Testing/testing-norma-2-param/script/profile-qr.js) and [the standalone script](Testing/testing-norma-2/script/profile-qr.js). Keep these examples aligned when the module changes.

#### Integration

1. Use the A.2a rail. Keep `[data-profile-share]`, `[data-profile-share-status]`, `header .avatar img`, `.brand-name` and `.brand-role`. The card reads the current doctor's portrait, name and specialty from the header. The small portrait in the invitation and card does not change the one-large-portrait rule.
2. Load `styles/profile-qr.css` after the theme and `script/profile-qr.js` after `script/profile-share.js` as in A.1. Use [the hosted bindings](parameterization.md#5c-profile-quick-action-rail) on both `-param` pages. Do not put template placeholders in JS or CSS. Keep the page's existing analytics listener. It must handle clicks on dynamically inserted controls, including SVG children.
3. In a standalone preview use the site's own QR asset. The reference uses `assets/qr code.webp`. For hosted profiles, `{{qrcode}}` supplies the complete URL of a PNG for this doctor. The QR image is separate from the profile link, portrait and social preview. Never substitute a sample code for a missing hosted value.
4. Reuse the built-in English labels. For localized sites merge the `home.show_qr`, `home.close_qr`, `home.share` and `home.qr_*` entries from [the example catalog](Testing/testing-norma-2-param/locales/en.json) into each supported locale and its JS equivalent. Apply translations after the controls exist.

#### Card and sharing behaviour

The portrait invitation appears briefly once per page load and returns on hover or keyboard focus. The launcher and invitation open one native modal. Use the QR symbol on the reverse of the card and the small pulse mark above the title on the front. Keep the background clear of the old emblem. Display these three lines in order.

- **KYD-QR Studio**
- **Know Your Doctor - QR Code**
- Your Professional Identity for every touchpoint

Show the supplied QR on white with an unobstructed quiet zone, then the portrait, full name and specialty. Keep **Share** primary and **Download** outlined, side by side with equal dimensions. Only these actions reveal the five illustrated choices inside the same dialog. Both use the same slide, fade and height transition. Back or Escape reverses it without exporting. Honour reduced motion.

| Format | Aspect ratio | PNG pixels | Composition |
|---|---|---|---|
| Square | 1:1 | 1080 × 1080 | Centered for chats and feeds |
| Portrait | 4:5 | 1080 × 1350 | Vertical feed post |
| Story / Status | 9:16 | 1080 × 1920 | Space above and below for app controls |
| Pin | 2:3 | 1080 × 1620 | Tall post with a larger QR |
| Wide | 1.91:1 | 1200 × 628 | Text and doctor on the left, QR on the right |

Load the QR image on opening. Prepare the image sources when a user enters the picker and draw only the chosen format. The browser creates the complete PNG from the practice palette, text, portrait and original code. Share passes that file to the native sheet, where the user can choose an app such as WhatsApp. If native file sharing is unavailable, try copying the PNG, then offer Download if copying is unavailable. Rail WhatsApp still opens the practice chat. Preserve the loading, error, cancellation, retry and focus paths. See [verification.md](verification.md#adaptive-qr-card).

#### Practice colours

Use the existing §1 variables. The CSS defines `--qr-*` colours on the dialog and `--scan-*` on the launcher. The renderer samples the resolved dialog colours each time it opens. Preserve the source QR pixels and white panel. The panel, controls, preview and exported file must remain readable on each practice's actual palette.

For a legacy theme, map existing practice colours **only** on `#profile-qr` and `.profile-side-rail [data-profile-qr]` in `styles/style.css`. Avoid global aliases that would recolour the FAQ, research cards or contact buttons. The following example is for a sky, teal and amber theme. Use the actual tokens of the site being built. Choose a darker local button shade when white on the existing CTA fails 4.5:1.

```css
#profile-qr,
.profile-side-rail [data-profile-qr] {
  --brand: var(--sky);
  --brand-dark: var(--sky-dark);
  --brand-light: var(--sky-light);
  --brand-2: var(--teal);
  --brand-2-light: var(--teal-light);
  --accent-light: var(--amber-light);
  --button: var(--amber-dark);
  --button-hover: color-mix(in srgb, var(--amber-dark) 82%, black);
  --rail-dark: var(--brand-dark);
}
```

<details>
<summary>Shared stylesheet for styles/profile-qr.css</summary>

```css
/* The DOM, QR encoder and PNG renderer share these site-derived colours. */
/* A single clickable target includes the portrait invitation and the rail icon. */
.profile-side-rail .qr-action {
  --scan-light:var(--hero-glow-end,var(--brand-2-light,var(--brand-light,white)));
  --scan-dark:var(--rail-dark,var(--brand-dark));
  --scan-accent:var(--button,var(--accent,var(--brand)));
  background:linear-gradient(140deg,var(--scan-dark) 15%,var(--scan-accent) 150%);
  color:white;isolation:isolate;
}
.qr-beacon {
  position:relative;display:grid;place-items:center;flex:none;width:22px;height:22px;
  color:white;filter:drop-shadow(0 0 5px color-mix(in srgb,var(--scan-light) 38%,transparent));
}
.qr-beacon::before {
  content:"";position:absolute;inset:-6px;border-radius:10px;
  border:1px solid color-mix(in srgb,var(--scan-light) 55%,transparent);
  background:color-mix(in srgb,var(--scan-light) 10%,transparent);z-index:-1;
}
.qr-beacon::after {
  content:"";position:absolute;top:0;left:-3px;right:-3px;height:2px;opacity:0;
  border-radius:2px;background:var(--scan-light);box-shadow:0 0 5px var(--scan-light),0 0 10px var(--scan-light);
}
.profile-side-rail .qr-action .qr-invite {
  display:flex;align-items:center;gap:10px;position:absolute;right:100%;top:50%;
  width:max-content;max-width:min(260px,calc(100vw - 68px));padding:9px 18px 9px 10px;
  color:var(--text,var(--scan-dark));text-align:left;line-height:1.3;
  visibility:hidden;opacity:0;transform:translate(12px,-50%);pointer-events:none;
}
.qr-invite::before,.qr-invite::after {
  content:"";position:absolute;z-index:-1;background:var(--surface,white);
}
.qr-invite::before {
  inset:0 9px 0 0;border-radius:18px;border:1px solid white;
  background:linear-gradient(112deg,var(--brand-light),var(--surface,white) 75%);
  box-shadow:0 8px 24px -6px color-mix(in srgb,var(--scan-dark) 32%,transparent);
}
.qr-invite::after {
  width:10px;height:10px;right:5px;top:calc(50% - 5px);transform:rotate(45deg);
}
.qr-invite img:not([hidden]) {
  display:block;flex:none;width:38px;height:38px;object-fit:cover;object-position:50% 25%;
  border-radius:50%;border:2px solid white;box-shadow:0 2px 6px #0002;
}
.qr-invite strong {display:block;font:800 var(--type-body,15px)/1.3 var(--font-heading,system-ui);letter-spacing:-.03em}
.qr-invite-link {display:flex;align-items:center;gap:5px;color:var(--scan-accent);font:650 var(--type-control,14px)/1.4 var(--font-body,system-ui)}
.profile-side-rail .qr-action:is(.qr-intro,:hover,:focus-visible):not(.qr-dismissed) .qr-invite {
  visibility:visible;opacity:1;transform:translate(0,-50%);pointer-events:auto;
}
@media (max-width:640px), (pointer:coarse) and (orientation:landscape) and (max-height:480px) {
  .site-header .profile-side-rail .qr-action {
    padding-inline:6px;gap:6px;color:var(--scan-light);
    background:linear-gradient(0deg,color-mix(in srgb,var(--scan-light) 17%,transparent),transparent);
    box-shadow:inset 0 -2px var(--scan-light);
  }
  .qr-beacon::before {display:none}
  .profile-side-rail .qr-action .qr-invite {
    left:-52px;right:auto;top:100%;padding:18px 12px 9px 10px;
    max-width:min(238px,calc(100vw - 60px));transform:translateY(-8px);
  }
  .profile-side-rail .qr-action:is(.qr-intro,:hover,:focus-visible):not(.qr-dismissed) .qr-invite {transform:none}
  .qr-invite::before {inset:9px 0 0;background:linear-gradient(145deg,var(--surface,white) 40%,var(--brand-light))}
  .qr-invite::after {top:5px;left:69px;right:auto}
}
@media (prefers-reduced-motion:no-preference) {
  .qr-action .qr-invite {
    transition:opacity .25s ease,transform .35s cubic-bezier(.2,.8,.25,1),visibility 0s .35s;
  }
  .qr-action:is(.qr-intro,:hover,:focus-visible):not(.qr-dismissed) .qr-invite {transition-delay:0s}
  .qr-action:is(.qr-intro,:hover,:focus-visible):not(.qr-dismissed) .qr-beacon::after {
    animation:qr-scan 1.65s ease-in-out 2;
  }
  .qr-action:is(.qr-intro,:hover,:focus-visible):not(.qr-dismissed) .qr-beacon {
    animation:qr-lift 1.65s ease-in-out 2;
  }
  .qr-action:is(.qr-intro,:hover,:focus-visible):not(.qr-dismissed) .qr-invite-link svg {
    animation:qr-nudge 1.3s .22s ease-in-out 3;
  }
}
@keyframes qr-scan {
  0%,85%,100% {opacity:0;transform:translateY(-2px)}
  15%,65% {opacity:1}
  42% {transform:translateY(22px)}
}
@keyframes qr-lift {0%,75%,100% {transform:scale(1)} 35% {transform:scale(1.12)}}
@keyframes qr-nudge {0%,70%,100% {transform:translateX(0)} 36% {transform:translateX(4px)}}
html:has(#profile-qr[open]) {overflow:hidden}
#profile-qr,#profile-qr * {box-sizing:border-box}
#profile-qr {
  --qr-ink:var(--text,var(--ink,CanvasText));
  --qr-muted:var(--muted,var(--qr-ink));
  --qr-dark:var(--brand-dark,var(--qr-ink));
  --qr-brand:var(--brand,var(--qr-dark));
  --qr-action:var(--button,var(--accent,var(--qr-brand)));
  --qr-hover:var(--button-hover,var(--accent-dark,var(--qr-dark)));
  --qr-top:var(--accent-light,var(--bg,white));
  --qr-middle:var(--brand-light,var(--bg-2,white));
  --qr-bottom:var(--bg,var(--surface,white));
  --qr-left:var(--hero-glow-start,color-mix(in srgb,var(--qr-brand) 28%,var(--qr-middle)));
  --qr-right:var(--hero-glow-end,color-mix(in srgb,var(--brand-2,var(--qr-action)) 30%,var(--brand-2-light,white)));
  --qr-shadow:color-mix(in srgb,var(--qr-dark) 22%,transparent);
  --edge-x:max(14px,env(safe-area-inset-left),env(safe-area-inset-right));
  --edge-y:max(14px,env(safe-area-inset-top),env(safe-area-inset-bottom));
  position:fixed;inset:0;margin:auto;width:420px;
  max-width:calc(100% - 2 * var(--edge-x));max-height:calc(100vh - 2 * var(--edge-y));
  max-height:calc(100dvh - 2 * var(--edge-y));padding:0;border:0;
  border-radius:32px;color:var(--qr-ink);background:transparent;overflow:visible;
  font:500 var(--type-body,1rem)/1.45 var(--font-body,system-ui);
}
#profile-qr::backdrop {background:rgb(0 0 0 / 54%);background:color-mix(in srgb,var(--qr-dark) 54%,transparent);backdrop-filter:blur(10px)}
.qr-back,.qr-card {
  border-radius:inherit;backface-visibility:hidden;
  box-shadow:0 40px 100px -24px color-mix(in srgb,var(--qr-dark) 50%,transparent),0 8px 24px var(--qr-shadow);
}
.qr-back {
  display:none;position:absolute;inset:0;place-items:center;pointer-events:none;
  transform:rotateY(180deg);color:white;border:1px solid #ffffff9c;
  background:radial-gradient(ellipse at 100% 100%,var(--qr-right),transparent 55%),
    linear-gradient(135deg,var(--qr-dark),var(--qr-action) 52%,var(--qr-left));
}
.qr-card {
  position:relative;isolation:isolate;overflow:hidden auto;overscroll-behavior:contain;max-height:inherit;text-align:center;
  border:1px solid #fffe;
  background:radial-gradient(ellipse at 105% 46%,var(--qr-right) 0%,transparent 48%),
    radial-gradient(ellipse at 0% 34%,var(--qr-left) 0%,transparent 49%),
    linear-gradient(170deg,var(--qr-top),var(--qr-middle) 55%,var(--qr-bottom) 87%);
}
.qr-card::before {
  content:"";position:absolute;inset:0;z-index:-1;opacity:.46;
  background:linear-gradient(#fff9 1px,transparent 1px),linear-gradient(90deg,#fff9 1px,transparent 1px);
  background-size:36px 36px;background-position:center;mask-image:linear-gradient(transparent,#000 44%,transparent 85%);
}
.qr-close {right:10px}
.qr-close,.qr-return {
  position:absolute;top:10px;z-index:1;width:44px;height:44px;display:grid;place-items:center;
  cursor:pointer;border-radius:50%;border:1px solid white;background:#ffffff82;color:var(--qr-ink);
}
.qr-close:hover,.qr-return:hover {background:white}
.qr-pulse {display:block;margin:0 auto 10px;color:var(--qr-action)}
#qr-title {margin:0;font:800 calc(clamp(30px,8vw,39px) * var(--type-scale,.855))/1.16 var(--font-heading,system-ui);letter-spacing:-.055em}
#qr-subtitle {margin:4px 0 0;font:700 var(--type-item-title,1.2rem)/1.3 var(--font-heading,system-ui);letter-spacing:-.025em;text-wrap:balance;color:var(--qr-brand)}
#qr-prompt {margin:4px auto 0;line-height:1.45;color:var(--qr-muted);text-wrap:balance}
.qr-stage {
  position:relative;display:grid;place-items:center;margin:22px auto 24px;
  width:min(250px,100%);width:min(250px,100%,max(188px,35dvh));aspect-ratio:1;
}
.qr-frame {
  width:100%;padding:6px;border-radius:12%;background:#ffffff60;border:1px solid #fffe;
  box-shadow:inset 0 0 12px #fff9,0 22px 44px -16px var(--qr-shadow),0 4px 10px var(--qr-shadow);
}
.qr-frame > :not([hidden]) {
  display:grid;place-items:center;background:white;border-radius:10%;width:100%;
  aspect-ratio:1;object-fit:contain;padding:5%;color:var(--qr-ink);overflow-wrap:anywhere;
}
.qr-frame > [hidden] {display:none}
.qr-identity {display:flex;align-items:center;justify-content:center;gap:12px;text-align:left;line-height:1.4}
.qr-identity img {flex:none;border:2px solid white;border-radius:50%;object-fit:cover;object-position:50% 25%;box-shadow:0 3px 10px var(--qr-shadow)}
.qr-identity div,.qr-identity :is(strong,span),.qr-actions span {min-width:0;overflow-wrap:anywhere}
.qr-actions svg {flex:none}
.qr-identity strong {display:block;font:800 var(--type-item-title,1.25rem)/1.3 var(--font-heading,system-ui);letter-spacing:-.035em}
.qr-identity span {color:var(--qr-muted);font-size:var(--type-body,1rem)}
@media (prefers-reduced-motion:reduce) {
  #profile-qr .qr-card * {transition:none!important}
}
.qr-main {padding:28px clamp(14px,6vw,36px) 30px}
.qr-formats {padding:20px clamp(12px,5vw,24px) 24px}
.qr-card > [inert] {
  position:absolute;inset:0;overflow:hidden;pointer-events:none;visibility:hidden;opacity:0;
}
.qr-return {left:10px}
#qr-action-title {
  margin:0 36px;font:800 calc(24px * var(--type-scale,.855))/1.3 var(--font-heading,system-ui);
  letter-spacing:-.025em;text-wrap:balance;
}
#qr-format-prompt {margin:4px 0 18px;color:var(--qr-muted);font:inherit}
.qr-options {display:grid;gap:10px}
#profile-qr [data-qr-format] {
  display:grid;grid-template-columns:48px minmax(0,1fr) auto 16px;gap:12px;align-items:center;
  min-height:76px;padding:10px 14px;border-radius:18px;cursor:pointer;text-align:left;
  border:1px solid white;background:#ffffffe8;color:var(--qr-ink);font:inherit;
  box-shadow:0 4px 12px color-mix(in srgb,var(--qr-dark) 7%,transparent);
}
#profile-qr [data-qr-format]:is(:hover,:focus-visible) {border-color:var(--qr-action);background:white}
#profile-qr [data-qr-format]:focus-visible {outline-width:2px;outline-offset:1px}
#profile-qr [data-qr-format]:disabled {cursor:progress;opacity:.7}
.qr-example,.qr-example > span {display:grid;place-items:center;color:var(--qr-action)}
.qr-example > span {
  border-radius:5px;border:1.5px solid currentColor;
  background:linear-gradient(140deg,var(--qr-top),var(--qr-left) 55%,var(--qr-right));
}
.qr-size {display:grid;gap:2px;overflow-wrap:anywhere}
.qr-size strong {font-weight:750}
.qr-size > span {color:var(--qr-muted);font-size:var(--type-control,.875rem)}
.qr-ratio {font-weight:700;color:var(--qr-brand);font-variant-numeric:tabular-nums}
.qr-options button > svg {color:var(--qr-brand)}
@media (max-width:375px), (max-height:600px) {
  .qr-formats {padding:18px 12px 14px}
  #qr-action-title {margin-inline:40px;font-size:var(--type-item-title,1.2rem)}
  #qr-format-prompt {margin:4px 0 12px}
  .qr-options {gap:7px}
  #profile-qr [data-qr-format] {gap:6px;padding:8px;min-height:66px;border-radius:15px}
}
@media (max-height:530px) and (min-width:460px) {
  .qr-formats {padding:10px 12px}
  .qr-options {grid-template-columns:repeat(2,minmax(0,1fr))}
  #qr-format-prompt {margin:0 0 8px}
  #profile-qr [data-qr-format] {min-height:58px;padding:5px 8px;font-size:var(--type-control,.875rem)}
}
@media (max-height:530px) and (min-width:460px) and (max-width:560px) {
  #profile-qr [data-qr-format] {grid-template-columns:42px minmax(0,1fr) auto;gap:4px;padding-inline:5px}
  .qr-options button > svg {display:none}
  .qr-size > span {font-size:calc(14px * var(--type-scale,.855))}
}
.qr-actions {
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;
  container-type:inline-size;max-width:none;margin:22px clamp(-18px,-3vw,-6px) 0;
}
#profile-qr .qr-actions button {
  display:flex;align-items:center;justify-content:center;gap:7px;min-height:50px;min-width:0;
  padding:8px;border-radius:999px;border:1px solid transparent;cursor:pointer;
  font:inherit;font-weight:650;line-height:1.3;text-wrap:balance;
}
#profile-qr .qr-share {
  color:white;background:var(--qr-action);
  box-shadow:inset 0 1px 2px #fff5,0 10px 22px -10px color-mix(in srgb,var(--qr-action) 60%,transparent);
}
#profile-qr .qr-share:hover {background:var(--qr-hover)}
#profile-qr .qr-actions .qr-download {
  color:var(--qr-action);background:white;border-color:currentColor;
}
#profile-qr .qr-actions .qr-download:hover {background:var(--qr-top);color:var(--qr-hover)}
#profile-qr .qr-actions button:disabled {cursor:progress;opacity:.72}
@container (max-width:270px) {
  #profile-qr .qr-actions button {flex-direction:column;gap:3px;padding:7px 3px;border-radius:18px}
}
#profile-qr .qr-feedback,
#profile-qr .qr-error {margin:0 16px 16px;color:var(--qr-ink);font-size:var(--type-control,.875rem)}
#profile-qr :focus-visible {outline:3px solid var(--qr-brand);outline-offset:3px}
@media (max-height:680px), (max-width:360px) {
  .qr-main {padding-block:16px}
  .qr-stage {margin:10px auto}
  .qr-pulse {height:22px;margin:4px auto 10px}
  #qr-subtitle {font-size:var(--type-body,1rem)}
  .qr-actions {margin-top:8px}
  #profile-qr .qr-actions button {min-height:44px}
}
@media (max-height:600px) and (max-width:459px) {
  .qr-main {padding-block:12px}
  .qr-stage {width:min(100%,clamp(162px,30dvh,180px));margin:8px auto}
}
@media (max-height:530px), (max-width:319px) {
  #profile-qr {--edge-y:max(8px,env(safe-area-inset-top),env(safe-area-inset-bottom));border-radius:24px}
  .qr-main {padding:12px 14px}
  .qr-close {top:6px;right:6px}
  .qr-pulse {margin:4px auto 14px}
  #qr-prompt {margin-top:4px;font-size:var(--type-control,.875rem)}
  .qr-stage {margin:10px auto;width:min(100%,clamp(176px,37dvh,210px))}
  .qr-identity {gap:8px}
  .qr-identity img {width:44px;height:44px}
  .qr-identity strong {font-size:calc(20px * var(--type-scale,.855))}
  .qr-identity span {font-size:var(--type-control,.875rem)}
  .qr-actions {margin:10px 0 0}
}
/* Keep the QR and the action visible at the same time on short, wide screens. */
@media (max-height:530px) and (min-width:460px) {
  #profile-qr {width:640px}
  .qr-main {
    display:grid;grid-template-columns:42% minmax(0,1fr);gap:10px clamp(10px,3vw,22px);
    align-items:center;padding:clamp(14px,5dvh,24px) clamp(12px,3vw,22px);
  }
  .qr-pulse {display:none}
  .qr-heading {margin-right:40px}
  .qr-main {row-gap:6px}
  #qr-title {font-size:min(4.2vw,var(--type-consent-title,1.4rem));text-wrap:balance}
  #qr-subtitle {font-size:var(--type-body,1rem);margin-top:2px}
  #qr-prompt,.qr-actions {margin:0}
  .qr-stage {grid-area:1/1/5/2;margin:auto;width:min(100%,clamp(164px,60dvh,240px))}
}
@media (max-height:340px) and (min-width:460px) {
  .qr-main {padding-block:10px;row-gap:4px}
}
@media (max-height:530px) and (min-width:600px) {
  .qr-heading {margin-inline:38px}
}
@media (max-width:360px) {
  .site-header .profile-side-rail:has(.qr-action) .share-action {gap:3px;font-size:var(--type-control,.875rem)}
}
@media (max-width:319px) {
  body .site-header:has(.qr-action) .navbar .avatar {display:none}
  .site-header .profile-side-rail:has(.qr-action) .share-action {flex-direction:column;gap:2px;min-height:52px}
  .profile-side-rail:has(.qr-action) .share-action .compact-label {font-size:calc(14px * var(--type-scale,.855))}
}
@media (prefers-reduced-motion:no-preference) {
  #profile-qr {
    opacity:0;transform:translateY(16px) scale(.95);
    transition:opacity .2s,transform .24s,display .24s allow-discrete,overlay .24s allow-discrete;
  }
  #profile-qr[open] {
    opacity:1;transform:none;transform-style:preserve-3d;transition:none;
    animation:qr-flip .95s both;
  }
  #profile-qr[open] .qr-back {display:grid;animation:qr-fade-in .19s ease-out both}
  #profile-qr::backdrop {opacity:0;transition:opacity .24s,display .24s allow-discrete,overlay .24s allow-discrete}
  #profile-qr[open]::backdrop {opacity:1}
  @starting-style {
    #profile-qr[open]::backdrop {opacity:0}
  }
  #profile-qr[open] .qr-pulse path {stroke-dasharray:1;animation:qr-trace .7s .46s ease both}
  #profile-qr[open] .qr-frame {animation:qr-reveal .55s .4s cubic-bezier(.16,1,.3,1) both}
  #profile-qr[open] :is(.qr-identity,.qr-actions) {animation:qr-rise .42s .54s ease-out both}
  #profile-qr[open] .qr-actions {animation-delay:.61s}
  #profile-qr[open] .qr-card.qr-returned * {animation:none}
  .qr-sliding > :is(.qr-main,.qr-formats) {
    transition:transform .32s cubic-bezier(.22,.75,.24,1),opacity .22s ease-out .10s,visibility 0s;
  }
  .qr-main[inert] {transform:translateX(-28px)}
  .qr-sliding > [inert] {
    transition:transform .2s ease-in,opacity .14s ease-out,visibility 0s .15s;
  }
  .qr-formats[inert] {transform:translateX(28px)}
  .qr-actions button,.qr-actions svg,.qr-close {transition:transform .25s,background-color .25s}
  .qr-close:hover {transform:rotate(90deg)}
  .qr-download:hover svg {transform:translateY(1px)}
}
@keyframes qr-flip {
  0% {transform:perspective(1300px) translateY(24px) rotateY(-180deg) scale(.68);animation-timing-function:ease-in}
  24% {transform:perspective(1300px) translateY(12px) rotateY(-154deg) scale(.79);animation-timing-function:cubic-bezier(.4,.25,.2,1)}
  82% {transform:perspective(1300px) translateY(0) rotateY(3deg) scale(1);animation-timing-function:ease-in-out}
  100% {transform:perspective(1300px) translateY(0) rotateY(0deg) scale(1)}
}
@keyframes qr-fade-in {from {opacity:0} to {opacity:1}}
@keyframes qr-trace {from {stroke-dashoffset:1} to {stroke-dashoffset:0}}
@keyframes qr-reveal {from {opacity:0;transform:perspective(700px) rotateX(14deg) scale(.82)} to {opacity:1;transform:none}}
@keyframes qr-rise {from {opacity:0;transform:translateY(12px)} to {opacity:1;transform:none}}
```

</details>

<details>
<summary>Hosted module for script/profile-qr.js including the launcher, dialog, transitions and PNG renderer</summary>

```js
// The rail supplies the hosted QR image URL for this doctor.
(() => {
  const rail = document.querySelector('[data-side-rail]');
  const share = rail?.querySelector('[data-profile-share]');
  const qrSource = rail?.dataset.qrcode?.trim();
  if (!share || document.getElementById('profile-qr') || !qrSource ||
      /^(null|undefined)$/i.test(qrSource) || qrSource.includes('{{')) return;
  let qrUrl;
  try {
    qrUrl = new URL(qrSource, document.baseURI);
    if (!['https:', 'http:'].includes(qrUrl.protocol)) return;
  } catch {
    return;
  }

  // Lay out each PNG at its final pixel size, independently of the popup.
  const formats = {
    square:   { label: 'Square', ratio: '1:1', width: 1080, height: 1080, frame: 554, gap: 32, inset: 44 },
    portrait: { label: 'Portrait', ratio: '4:5', width: 1080, height: 1350, frame: 640, gap: 48, inset: 84 },
    story:    { label: 'Story / Status', ratio: '9:16', width: 1080, height: 1920, frame: 680, gap: 60, inset: 330 },
    pin:      { label: 'Pin', ratio: '2:3', width: 1080, height: 1620, frame: 720, gap: 72, inset: 110 },
    wide:     { label: 'Wide', ratio: '1.91:1', width: 1200, height: 628, frame: 500, gap: 48, inset: 54 }
  };

  const formatButtons = Object.entries(formats).map(([key, { label, ratio, width, height }]) => {
    const scale = 42 / Math.max(width, height);
    return `<button type="button" data-qr-format="${key}">
      <span class="qr-example" aria-hidden="true">
        <span style="width:${width * scale}px;height:${height * scale}px">
          <svg width="16" height="16" viewBox="0 0 32 32"><use href="#qr-symbol"/></svg>
        </span>
      </span>
      <span class="qr-size"><strong data-l10n="home.qr_${key}">${label}</strong>
        <span>${width} &times; ${height} px</span>
      </span>
      <span class="qr-ratio">${ratio}</span>
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>
    </button>`;
  }).join('');

  // All interpolated doctor data goes through textContent or image.src below.
  share.insertAdjacentHTML('afterend', `
 <button type="button" class="share-action qr-action" data-profile-qr aria-haspopup="dialog" aria-controls="profile-qr" aria-label="Show doctor QR code" data-l10n-aria-label="home.show_qr" data-ga-event="profile_qr_click">
   <span class="qr-beacon" aria-hidden="true">
   <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25">
     <rect x="2.5" y="2.5" width="7" height="7" rx="1.5"/><rect x="14.5" y="2.5" width="7" height="7" rx="1.5"/><rect x="2.5" y="14.5" width="7" height="7" rx="1.5"/>
     <path d="M13.5 14.5h4v4h-4v4m8-9v4m-4 4h5"/>
   </svg>
   </span>
   <span class="compact-label" aria-hidden="true">QR</span>
   <span class="qr-invite" aria-hidden="true">
     <img width="38" height="38" alt="" hidden>
     <span>
       <strong data-l10n="home.qr_title">Know Your Doctor</strong>
       <span class="qr-invite-link"><span data-l10n="home.qr_label">View QR code</span>
         <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13m-5-5 5 5-5 5"/></svg>
       </span>
     </span>
   </span>
 </button>`);
  document.body.insertAdjacentHTML('beforeend', `
<dialog id="profile-qr" aria-labelledby="qr-title" aria-describedby="qr-subtitle qr-prompt">
  <div class="qr-back" aria-hidden="true">
    <svg width="108" height="108" viewBox="0 0 32 32" fill="currentColor">
      <g id="qr-symbol" fill="currentColor">
        <g fill="none" stroke="currentColor" stroke-width="2.5">
          <rect x="3" y="3" width="10" height="10" rx="2"/>
          <rect x="19" y="3" width="10" height="10" rx="2"/>
          <rect x="3" y="19" width="10" height="10" rx="2"/>
        </g>
        <path d="M6 6h4v4H6zM22 6h4v4h-4zM6 22h4v4H6zM18 18h4v4h-4zM26 18h4v8h-4zM22 22h4v8h-8v-4h4zM27 27h3v3h-3z"/>
      </g>
    </svg>
  </div>
  <div class="qr-card">
    <button type="button" class="qr-close" aria-label="Close QR code" data-l10n-aria-label="home.close_qr" autofocus>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
    </button>
    <div class="qr-main">
      <svg class="qr-pulse" width="96" height="28" viewBox="0 0 96 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path pathLength="1" d="M2 15h29l5-6 6 11 6-18 6 24 6-15 4 4h30"/>
      </svg>
      <div class="qr-heading">
        <h2 id="qr-title" data-l10n="home.qr_studio">KYD-QR Studio</h2>
        <p id="qr-subtitle" data-l10n="home.qr_subtitle">Know Your Doctor - QR Code</p>
      </div>
      <p id="qr-prompt" data-l10n="home.qr_prompt">Your Professional Identity for every touchpoint</p>
      <div class="qr-stage">
        <div class="qr-frame">
          <img alt="Doctor profile QR code" data-l10n-alt="home.qr_alt" hidden>
          <span role="status" data-l10n="home.qr_loading">Loading QR code…</span>
          <span role="alert" data-l10n="home.qr_unavailable" hidden>QR code unavailable. Close this window and use Share Profile instead.</span>
        </div>
      </div>
      <div class="qr-identity">
        <img width="50" height="50" alt="">
        <div><strong></strong><span></span></div>
      </div>
      <div class="qr-actions">
        <button type="button" class="qr-share" data-ga-event="profile_qr_share" aria-label="Share QR code" data-l10n-aria-label="home.qr_share">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/></svg>
          <span data-l10n="home.share">Share</span>
        </button>
        <button type="button" class="qr-download" data-ga-event="profile_qr_download" aria-label="Download QR code" data-l10n-aria-label="home.qr_download">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>
          <span data-l10n="home.qr_download_short">Download</span>
        </button>
      </div>
    </div>
    <div class="qr-formats" inert>
      <button type="button" class="qr-return" aria-label="Back to QR code" data-l10n-aria-label="home.qr_back">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>
      </button>
      <h2 id="qr-action-title"></h2>
      <p id="qr-format-prompt" data-l10n="home.qr_format">Choose a format</p>
      <div class="qr-options">${formatButtons}</div>
    </div>
    <p class="qr-feedback" role="status" hidden data-l10n="home.qr_copied">QR image copied. Paste it into your message.</p>
    <p class="qr-feedback" role="alert" hidden data-l10n="home.qr_share_error">Sharing is unavailable. Download the QR code and attach it to your message.</p>
    <p class="qr-error" role="alert" hidden data-l10n="home.qr_error">Couldn’t save the complete card. Check that the photo is available and try again.</p>
  </div>
</dialog>`);

  const status = rail.querySelector('[data-profile-share-status]');
  const qrButton = rail.querySelector('[data-profile-qr]');
  const dialog = document.getElementById('profile-qr');

  // One short invitation. Stop it as soon as the visitor starts interacting.
  function inviteVisitor() {
    const photo = qrButton.querySelector('img');
    const portrait = document.querySelector('header .avatar img, .hero-image');
    if (portrait) {
      photo.addEventListener('load', () => { photo.hidden = false; });
      photo.src = portrait.currentSrc || portrait.src;
    }
    const intro = setTimeout(() => {
      if (!document.hidden && !window.scrollY && !document.querySelector('dialog[open]')) {
        qrButton.classList.add('qr-intro');
      }
    }, 900);
    const end = setTimeout(stop, 5100);
    function stop(event) {
      if (event?.type === 'pointerdown' && qrButton.contains(event.target)) return;
      clearTimeout(intro);
      clearTimeout(end);
      qrButton.classList.remove('qr-intro');
      window.removeEventListener('scroll', stop);
      document.removeEventListener('pointerdown', stop, true);
      document.removeEventListener('keydown', stop);
    }
    window.addEventListener('scroll', stop, { passive: true });
    document.addEventListener('pointerdown', stop, true);
    document.addEventListener('keydown', stop);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && qrButton.matches(':hover,:focus-visible')) {
        qrButton.classList.add('qr-dismissed');
      }
    });
    qrButton.addEventListener('focus', () => qrButton.classList.remove('qr-dismissed'));
    qrButton.addEventListener('pointerenter', () => qrButton.classList.remove('qr-dismissed'));
    qrButton.addEventListener('blur', () => qrButton.classList.remove('qr-dismissed'));
  }
  inviteVisitor();

  // Resolve CSS expressions (including color-mix and HSL) once per opening.
  function readPalette() {
    const probe = document.createElement('span');
    probe.hidden = true;
    dialog.append(probe);
    const sample = document.createElement('canvas');
    sample.width = sample.height = 1;
    const ctx = sample.getContext('2d', { willReadFrequently: true });
    const colors = {};
    try {
      for (const key of ['ink', 'muted', 'brand', 'action', 'dark', 'top', 'middle', 'bottom', 'left', 'right']) {
        probe.style.color = 'var(--qr-' + key + ')';
        ctx.fillStyle = getComputedStyle(probe).color;
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
        colors[key] = 'rgb(' + [r, g, b].join(',') + ')';
      }
    } finally {
      probe.remove();
    }
    return colors;
  }

  function drawProfileCard(dialog, photo, code, colors, format) {
    const { width, height, frame, gap, inset } = formats[format];
    const wide = format === 'wide';
    const compact = wide || format === 'square';
    const card = document.createElement('canvas');
    card.width = width;
    card.height = height;
    const ctx = card.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    const text = selector => dialog.querySelector(selector).textContent.trim();
    const styles = getComputedStyle(dialog);
    const heading = styles.getPropertyValue('--font-heading') || 'system-ui';
    const body = styles.getPropertyValue('--font-body') || 'system-ui';
    const { ink, muted } = colors;

    // Wrap the doctor's details before reserving space for the QR.
    function block(selector, font, lineHeight, maxWidth, color) {
      ctx.font = font;
      const lines = [];
      for (const word of text(selector).split(/\s+/).filter(Boolean)) {
        const last = lines.length - 1;
        const next = lines[last] + ' ' + word;
        if (last >= 0 && ctx.measureText(next).width <= maxWidth) lines[last] = next;
        else lines.push(word);
      }
      return {
        height: lines.length * lineHeight,
        width: Math.min(maxWidth, Math.max(0, ...lines.map(line => ctx.measureText(line).width))),
        draw(x, y, align = 'left') {
          ctx.font = font;
          ctx.fillStyle = color;
          ctx.textAlign = align;
          ctx.textBaseline = 'middle';
          lines.forEach((line, i) => ctx.fillText(line, x, y + (i + .5) * lineHeight, maxWidth));
        }
      };
    }

    const colWidth = wide ? 548 : 940;
    const center = wide ? 328 : width / 2;
    const portrait = wide ? 108 : compact ? 132 : 158;
    const offset = portrait + 28;
    const title = block('#qr-title', '800 ' + (wide ? 62 : compact ? 72 : 82) + 'px ' + heading, wide ? 78 : compact ? 86 : 100, colWidth, ink);
    const subtitle = block('#qr-subtitle', '700 ' + (wide ? 36 : compact ? 42 : 46) + 'px ' + heading, wide ? 48 : 58, colWidth, colors.brand);
    const prompt = block('#qr-prompt', '500 ' + (wide ? 33 : 37) + 'px ' + body, wide ? 43 : 50, wide ? 460 : colWidth, muted);
    const name = block('.qr-identity strong', '800 ' + (wide ? 40 : 53) + 'px ' + heading, wide ? 50 : 64, colWidth - offset, ink);
    const role = block('.qr-identity span', '500 ' + (wide ? 31 : 40) + 'px ' + body, wide ? 40 : 52, colWidth - offset, muted);
    const pulseScale = wide ? 1.6 : compact ? 1.7 : 2.25;
    const titleTop = 28 * pulseScale + (compact ? 10 : 20);
    const subtitleTop = titleTop + title.height + 5;
    const promptTop = subtitleTop + subtitle.height + 6;
    const headerHeight = promptTop + prompt.height;
    const textHeight = name.height + 6 + role.height;
    const identityHeight = Math.max(portrait, textHeight);
    // Scale text groups together for long names. Never shrink or crop the QR.
    const available = height - 2 * inset - (wide ? gap : frame + 2 * gap);
    const fit = Math.min(1, available / (headerHeight + identityHeight));
    const contentHeight = (headerHeight + identityHeight) * fit + (wide ? gap : frame + 2 * gap);
    const top = Math.round((height - contentHeight) / 2);
    const qrTop = wide ? (height - frame) / 2 : Math.round(top + headerHeight * fit + gap);
    const qrLeft = wide ? width - inset - frame : (width - frame) / 2;
    const identityTop = wide ? top + headerHeight * fit + gap : qrTop + frame + gap;

    // Opaque edges avoid dark corners when apps recompress images.
    const base = ctx.createLinearGradient(0, 0, 120, height);
    base.addColorStop(0, colors.top);
    base.addColorStop(.55, colors.middle);
    base.addColorStop(.87, colors.bottom);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, width, height);
    const radius = wide ? 435 : 670;
    for (const [x, y, color] of [[0, qrTop + frame * .25, colors.left], [width, qrTop + frame * .5, colors.right]]) {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, color);
      glow.addColorStop(1, color.replace('rgb(', 'rgba(').replace(')', ',0)'));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    }
    const grid = ctx.createLinearGradient(0, 0, 0, height);
    grid.addColorStop(0, '#ffffff00');
    grid.addColorStop(.5, '#ffffff50');
    grid.addColorStop(.88, '#ffffff00');
    ctx.strokeStyle = grid;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 45; x < width; x += 90) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
    for (let y = 45; y < height; y += 90) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
    ctx.stroke();

    ctx.save();
    ctx.translate(center, top);
    ctx.scale(fit, fit);
    ctx.save();
    ctx.scale(pulseScale, pulseScale);
    ctx.translate(-48, 0);
    ctx.strokeStyle = colors.action;
    ctx.lineWidth = 2.2;
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.stroke(new Path2D(dialog.querySelector('.qr-pulse path').getAttribute('d')));
    ctx.restore();
    title.draw(0, titleTop, 'center');
    subtitle.draw(0, subtitleTop, 'center');
    prompt.draw(0, promptTop, 'center');
    ctx.restore();

    function panel(padding, radius, fill) {
      ctx.beginPath();
      const size = frame - padding * 2;
      if (ctx.roundRect) ctx.roundRect(qrLeft + padding, qrTop + padding, size, size, radius);
      else ctx.rect(qrLeft + padding, qrTop + padding, size, size);
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.save();
    ctx.shadowColor = colors.dark.replace('rgb(', 'rgba(').replace(')', ',.22)');
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 20;
    panel(0, 64, '#ffffff99');
    ctx.restore();
    ctx.strokeStyle = '#fff';
    ctx.stroke();
    panel(14, 50, '#fff');
    // Preserve the source quiet zone and add a white margin on all sides.
    const ratio = (frame - 80) / Math.max(code.naturalWidth, code.naturalHeight);
    const w = Math.round(code.naturalWidth * ratio);
    const h = Math.round(code.naturalHeight * ratio);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(code, qrLeft + Math.round((frame - w) / 2), qrTop + Math.round((frame - h) / 2), w, h);
    ctx.imageSmoothingEnabled = true;

    ctx.save();
    ctx.translate(center, identityTop);
    ctx.scale(fit, fit);
    const left = -(offset + Math.max(name.width, role.width)) / 2;
    const mid = identityHeight / 2;
    const side = Math.min(photo.naturalWidth, photo.naturalHeight);
    ctx.save();
    ctx.beginPath();
    ctx.arc(left + portrait / 2, mid, portrait / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(photo, (photo.naturalWidth - side) / 2, (photo.naturalHeight - side) / 4,
      side, side, left, mid - portrait / 2, portrait, portrait);
    ctx.restore();
    ctx.lineWidth = 5;
    ctx.stroke();
    name.draw(left + offset, mid - textHeight / 2);
    role.draw(left + offset, mid - textHeight / 2 + name.height + 6);
    ctx.restore();
    return card;
  }

  const card = dialog.querySelector('.qr-card');
  const main = card.querySelector('.qr-main');
  const picker = card.querySelector('.qr-formats');
  const back = picker.querySelector('.qr-return');
  const choices = picker.querySelectorAll('[data-qr-format]');
  let action;
  const shareQR = dialog.querySelector('.qr-share');
  const download = dialog.querySelector('.qr-download');
  const copied = dialog.querySelector('[data-l10n="home.qr_copied"]');
  const shareError = dialog.querySelector('[data-l10n="home.qr_share_error"]');
  const error = dialog.querySelector('.qr-error');
  const identity = dialog.querySelector('.qr-identity');
  const avatar = identity.querySelector('img');
  const code = dialog.querySelector('.qr-frame img');
  const loading = dialog.querySelector('.qr-frame [role="status"]');
  const unavailable = dialog.querySelector('.qr-frame [role="alert"]');
  let palette;
  let cardFile;
  let cardImages;
  avatar.addEventListener('error', () => { avatar.hidden = true; });
  qrButton.addEventListener('click', () => {
    qrButton.classList.remove('qr-intro');
    if (status) status.textContent = '';
    palette = readPalette();
    error.hidden = copied.hidden = shareError.hidden = true;
    const portrait = document.querySelector('header .avatar img, .hero-image');
    avatar.hidden = !portrait;
    if (portrait) avatar.src = portrait.currentSrc || portrait.src;
    identity.querySelector('strong').textContent = document.querySelector('header .brand-name, h1')?.textContent.trim() || document.title;
    identity.querySelector('span').textContent = document.querySelector('header .brand-role')?.textContent.trim() || '';
    code.hidden = unavailable.hidden = true;
    loading.hidden = false;
    shareQR.disabled = download.disabled = true;
    card.classList.remove('qr-returned', 'qr-sliding');
    dialog.showModal();
    code.crossOrigin = 'anonymous';
    code.src = qrUrl.href;
  });
  code.addEventListener('load', () => {
    if (!dialog.open) return;
    loading.hidden = true;
    code.hidden = false;
    if (!code.crossOrigin) {
      error.hidden = false;
      return;
    }
    shareQR.disabled = download.disabled = false;
  });
  code.addEventListener('error', () => {
    if (!dialog.open) return;
    // A host may allow scanning the image but deny canvas access.
    if (code.crossOrigin && qrUrl.origin !== location.origin) {
      code.removeAttribute('crossorigin');
      code.src = qrUrl.href;
      return;
    }
    loading.hidden = true;
    unavailable.hidden = false;
  });

  let cardResize;
  function switchScreen(choosing) {
    const animate = dialog.open && matchMedia('(prefers-reduced-motion: no-preference)').matches;
    // Measure the current height first so a quick Back reverses mid-slide.
    const from = animate && card.offsetHeight;
    cardResize?.cancel();
    card.classList.toggle('qr-sliding', animate);
    main.toggleAttribute('inert', choosing);
    picker.toggleAttribute('inert', !choosing);
    card.scrollTop = 0;
    if (animate && card.animate) {
      const to = card.offsetHeight;
      // Let the outgoing controls fade before the card shrinks past them.
      const delay = from > to ? 110 : 0;
      cardResize = card.animate([
        { height: from + 'px', overflowY: 'hidden' },
        { height: to + 'px', overflowY: 'hidden' }
      ], { delay, duration: 340 - delay, fill: 'backwards', easing: 'cubic-bezier(.22,.75,.24,1)' });
    }
  }

  function showFormats(event) {
    action = event.currentTarget;
    error.hidden = copied.hidden = shareError.hidden = true;
    picker.querySelector('#qr-action-title').textContent = action.getAttribute('aria-label');
    dialog.setAttribute('aria-labelledby', 'qr-action-title');
    dialog.setAttribute('aria-describedby', 'qr-format-prompt');
    switchScreen(true);
    choices[0].focus({ preventScroll: true });
    // Decode now, then encode only the format the user chooses.
    getCardImages();
  }

  function showQR() {
    cardFile = null;
    choices.forEach(button => { button.disabled = false; });
    card.classList.add('qr-returned');
    switchScreen(false);
    dialog.setAttribute('aria-labelledby', 'qr-title');
    dialog.setAttribute('aria-describedby', 'qr-subtitle qr-prompt');
    error.hidden = copied.hidden = shareError.hidden = true;
    if (dialog.open) action.focus({ preventScroll: true });
    action = null;
  }

  async function loadCardImages() {
    let photo = avatar;
    if (new URL(avatar.src).origin !== location.origin) {
      photo = new Image();
      photo.crossOrigin = 'anonymous';
      photo.src = avatar.src;
    }
    await Promise.all([photo.decode(), document.fonts.ready]);
    return [photo, code];
  }

  function getCardImages() {
    return cardImages ??= loadCardImages().catch(() => null);
  }

  async function prepareCard(format) {
    const images = getCardImages();
    try {
      const sources = await images;
      if (images !== cardImages || picker.hasAttribute('inert')) return null;
      if (!sources) throw new Error('QR images unavailable');
      const [photo, qr] = sources;
      const card = drawProfileCard(dialog, photo, qr, palette, format);
      const png = await new Promise(resolve => card.toBlob(resolve, 'image/png'));
      if (!png) throw new Error('PNG encoding failed');
      const slug = document.body.dataset.slug?.trim();
      const suffix = /^[a-z0-9_-]+$/i.test(slug || '') ? '-' + slug : '';
      return new File([png], 'know-your-doctor' + suffix + '-' + format + '.png', { type: 'image/png' });
    } catch {
      return null;
    }
  }

  async function exportCard(event) {
    if (!action || cardFile) return;
    const sharing = action === shareQR;
    const choice = event.currentTarget;
    error.hidden = copied.hidden = shareError.hidden = true;
    choices.forEach(button => { button.disabled = true; });
    const pending = cardFile = prepareCard(choice.dataset.qrFormat);
    try {
      const file = await pending;
      if (!dialog.open || pending !== cardFile) return;
      if (!file) {
        cardImages = null;
        error.hidden = false;
        return;
      }
      if (sharing) {
        const data = { files: [file] };
        if (navigator.share && navigator.canShare?.(data)) {
          await navigator.share(data);
        } else if (navigator.clipboard?.write && window.ClipboardItem) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]);
          if (pending === cardFile) {
            showQR();
            copied.hidden = false;
          }
          return;
        } else {
          shareError.hidden = false;
          return;
        }
      } else {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.download = file.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      }
      if (pending === cardFile) showQR();
    } catch (err) {
      if (pending === cardFile && err.name !== 'AbortError') {
        (sharing ? shareError : error).hidden = false;
      }
    } finally {
      if (pending === cardFile) {
        cardFile = null;
        choices.forEach(button => { button.disabled = false; });
        choice.focus({ preventScroll: true });
      }
    }
  }
  shareQR.addEventListener('click', showFormats);
  download.addEventListener('click', showFormats);
  choices.forEach(button => button.addEventListener('click', exportCard));
  back.addEventListener('click', showQR);
  dialog.addEventListener('cancel', event => {
    if (picker.hasAttribute('inert')) return;
    event.preventDefault();
    showQR();
  });
  dialog.querySelector('.qr-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    cardResize?.cancel();
    if (!picker.hasAttribute('inert')) showQR();
    cardImages = null;
    qrButton.focus({ preventScroll: true });
    qrButton.classList.add('qr-dismissed');
  });
})();
```

</details>

#### Standalone previews

Use [the standalone version of profile-qr.js](Testing/testing-norma-2/script/profile-qr.js) in the source folder. It also handles `file://`. When either image is a local file, the browser can block canvas export. The standalone script loads `script/profile-qr-local.js` on demand to read the same image bytes. Use the site's actual asset names and MIME types, including `png` for a PNG. Do not copy the example doctor's encoded images or the local helper into a hosted build.

<details>
<summary>Build the two-image helper for direct file previews</summary>

The example below is [Testing/build-qr-preview.cjs](Testing/build-qr-preview.cjs). Run `node Testing/build-qr-preview.cjs` at the project root for the reference site. For another source site, adapt the site directory and both filenames in a separate build script. Regenerate after either image changes. The two encoded basenames must match the URLs used by the header avatar and the rail.

```js
// Rebuild the standalone file:// preview after changing either image.
const fs = require('node:fs');
const path = require('node:path');

const site = path.join(__dirname, 'testing-norma-2');
const images = {};
for (const [name, type] of [['doctor-portrait.jpg', 'jpeg'], ['qr code.webp', 'webp']]) {
  const bytes = fs.readFileSync(path.join(site, 'assets', name));
  images[encodeURIComponent(name)] = 'data:image/' + type + ';base64,' + bytes.toString('base64');
}
fs.writeFileSync(path.join(site, 'script', 'profile-qr-local.js'),
  '// Generated by Testing/build-qr-preview.cjs for direct file previews only.\n' +
  'window.qrPreviewImages = ' + JSON.stringify(images, null, 2) + ';\n');
```

</details>

### A.3 Hero content

This example uses a portrait on the right. Choose the composition for the individual site and use the large portrait only in its designated Hero or About section. When motion runs behind the profile, give text, controls and statistics a surface that stays legible throughout the animation.

```html
<section class="hero-section" id="home">
  <!-- Optional promotional banner module (§14, A.17) goes first, inside the section -->

  <div class="container hero-layout">
    <div class="hero-content">
      <h1 class="hero-title">Dr. [Doctor Name]</h1>
      <p class="hero-credentials"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> [Qualifications]</p>
      <p class="hero-reg-id"><i class="fa-solid fa-id-card" aria-hidden="true"></i> Medical Regd. No.: [Registration No.]</p>
      <!-- Only if the doctor has fellowships (§4, §33); one plain text node, no inner <span> -->
      <p class="hero-credentials" data-hero-fellowship><i class="fa-solid fa-award" aria-hidden="true"></i> Fellowship: [Fellowship 1; Fellowship 2]</p>
      <p class="languages"><i class="fa-solid fa-language" aria-hidden="true"></i> <strong>Languages:</strong> [English &bull; Hindi]</p>

      <div class="hero-stats-grid">
        <article class="hero-stat-box">
          <i class="fa-solid fa-briefcase-medical" aria-hidden="true"></i>
          <strong class="stat-card-num" data-practising-since data-counter>[2012]</strong>
          <span>Practising since</span>
        </article>
        <article class="hero-stat-box">
          <i class="fa-solid fa-language" aria-hidden="true"></i>
          <strong class="stat-card-num" data-counter>[3]</strong>
          <span>Languages</span>
        </article>
        <article class="hero-stat-box consultation-stat">
          <i class="fa-solid fa-laptop-medical" aria-hidden="true"></i>
          <ul class="consultation-modes" data-consultation-modes aria-label="Available consultation modes">
            <li data-consultation-mode="online"><i class="fa-solid fa-video" aria-hidden="true"></i><strong>Online</strong></li>
            <li data-consultation-mode="offline"><i class="fa-solid fa-house-medical" aria-hidden="true"></i><strong>Offline</strong></li>
          </ul>
          <strong class="stat-card-num consultation-modes-empty" data-consultation-empty hidden>Not Enabled</strong>
          <span class="consultation-stat-label">Consultation Modes</span>
        </article>
      </div>

      <div class="social-links" aria-label="Social media links">
        <a href="[facebook-profile-url]" class="social" aria-label="Facebook Profile" target="_blank" rel="noopener noreferrer" data-ga-event="hero_social_link_click" data-ga-label="Facebook Profile"><i class="fa-brands fa-facebook"></i></a>
        <a href="[facebook-page-url]" class="social" aria-label="Facebook Page" target="_blank" rel="noopener noreferrer" data-ga-event="hero_social_link_click" data-ga-label="Facebook Page"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="[instagram-url]" class="social" aria-label="Instagram" target="_blank" rel="noopener noreferrer" data-ga-event="hero_social_link_click" data-ga-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
        <a href="[x-url]" class="social" aria-label="X" target="_blank" rel="noopener noreferrer" data-ga-event="hero_social_link_click" data-ga-label="X"><i class="fa-brands fa-x-twitter"></i></a>
        <a href="[linkedin-url]" class="social" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" data-ga-event="hero_social_link_click" data-ga-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
        <a href="[website-url]" class="social" aria-label="Website" target="_blank" rel="noopener noreferrer" data-ga-event="hero_social_link_click" data-ga-label="Website"><i class="fa-solid fa-globe"></i></a>
        <a href="https://wa.me/91[whatsapp-number]" class="social" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" data-ga-event="hero_social_link_click" data-ga-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
        <a href="[youtube-url]" class="social" aria-label="YouTube" target="_blank" rel="noopener noreferrer" data-ga-event="hero_social_link_click" data-ga-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
      </div>

      <div class="hero-actions">
        <a href="#" class="cta-btn hero-cta-btn" data-ga-event="book_appointment_click" data-ga-label="Hero">Book Appointment</a>
      </div>
    </div>

    <div class="hero-visual">
      <div class="hero-portrait">
        <img src="assets/[doctor-photo].jpg" alt="Dr. [Doctor Name], [Specialty], portrait" class="hero-image" loading="eager" />
      </div>
      <!-- Optional floating decorative icons (§4): <div class="hero-float-icon" aria-hidden="true">…</div> -->
    </div>
  </div>
</section>
```

The §33 order of profile lines is Qualification, Medical Regd. No., Fellowship, Languages; the
§33 social order is the one above. Numeric values count up via `data-counter` (A.13); the year tile
also carries `data-practising-since`. Values: §4.

### A.3a Consultation modes card

Use the third hero stat card for the doctor’s available booking modes. The source markup in A.3 previews both. Keep **Online** first and **Offline** second, one per line, at every viewport width. Use the neighbouring stat’s value style for **Not Enabled** and retain the **Consultation Modes** caption in all states. The card is informational.

```css
.hero-stat-box.consultation-stat {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
}
.consultation-stat > i { grid-column: 2; grid-row: 1; color: var(--brand); }
.consultation-stat > strong, .consultation-stat .consultation-modes { grid-column: 1; grid-row: 1; }
.consultation-stat .consultation-modes {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  min-width: 0;
}
.consultation-stat .consultation-modes li { display: flex; align-items: center; gap: 7px; }
.consultation-stat .consultation-modes li i { flex: none; width: 20px; font-size: calc(18px * var(--type-scale)); color: var(--brand); }
.consultation-stat .consultation-modes strong { font-size: calc(clamp(22px, 2vw, 26px) * var(--type-scale)); }
.hero-stat-box.consultation-stat > .consultation-stat-label { grid-column: 1 / -1; grid-row: 2; }
.consultation-stat [hidden] { display: none !important; }
```

[Appendix A.18(C)](#c-booking-modal-consent-panel-and-form-validation) updates the card from the booking form's existing appointment-availability response. With two boolean flags, show exactly the enabled modes. Two false flags show **Not Enabled**. For a doctor's rendered profile, see [parameterization.md §5g](parameterization.md#5g-hero-consultation-modes) for the initial count and [verification.md](verification.md#consultation-modes-card) for the four-state check.

### A.4 Social Media widget ("From My Social Media")

Rules for the optional Social Media section appear in §30 and §30.1. Example markup:

```html
<section class="social-media-section" id="social-media">
  <div class="container">
    <div class="services-header social-media-header">
      <span class="services-kicker social-media-kicker">
        <i class="fa-solid fa-share-nodes" aria-hidden="true"></i> Latest Updates
      </span>
      <h2 class="services-title social-media-title">From My Social Media</h2>
      <p class="services-subtitle social-media-subtitle">
        My latest posts and practical health guidance, shared directly from the clinic.
      </p>
    </div>

    <div class="social-media-carousel-wrap">
      <button type="button" class="social-carousel-btn social-carousel-prev" aria-label="Previous posts">
        <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
      </button>
      <button type="button" class="social-carousel-btn social-carousel-next" aria-label="Next posts">
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </button>

      <div class="social-media-carousel" id="socialMediaCarousel">
        <div class="social-media-track" id="socialMediaTrack"></div>
      </div>
    </div>
  </div>
</section>
```

Example CSS for the end of `style.css` (§30.1 rule 16). Adapt the post frames, heading and controls to this site's palette and spacing. Keep the frame width available to the embed script.

```css
/* Social media — live Facebook post embeds (AGENTS.md §30, §30.1) */
.social-media-section { position: relative; padding: 20px 0; background: var(--surface); }
.social-media-section[hidden] { display: none; }
.social-media-header { text-align: center; margin: 0 auto 48px; max-width: 700px; }
.social-media-subtitle { margin-left: auto; margin-right: auto; }

.social-media-carousel-wrap {
  position: relative;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 56px;
  min-width: 0;
}

/* --post-card-width is read by the JS to size the SDK embed (data-width),
   so the iframe Facebook builds always matches the real card width. */
.social-media-carousel {
  --post-card-width: 300px;
  --post-card-height: 400px;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.social-media-carousel::-webkit-scrollbar { display: none; }

/* Centred while the posts fit; scrolls (via the carousel) once they don't.
   max-width: none beats the global div { max-width: 100% } reset — without it
   the track is capped at the carousel width and centring pushes the first
   cards off the left edge, where they can never be scrolled to. */
.social-media-track {
  display: flex;
  gap: 30px;
  align-items: flex-start;
  width: max-content;
  min-width: 100%;
  max-width: none;
  justify-content: safe center;
}

/* Every card is locked to one height. Facebook sizes its iframe to the post's
   own content (one long post measured ~3700px), so the card clips the embed
   instead of growing or scrolling — a deliberate exception to the global
   auto-height rule. */
.social-media-section .social-post-card {
  position: relative;
  flex: 0 0 var(--post-card-width);
  min-width: 0;
  max-width: 100%;
  height: var(--post-card-height) !important;
  min-height: 0;
  background: #ffffff;
  border: 1px solid hsl(155, 18%, 85%);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 4px 18px hsla(168, 40%, 18%, 0.10);
  transform: none;
  transition: none;
}
.social-media-section .social-post-card:hover { transform: none; }

/* Skeleton: placeholder cards before the feed arrives, then the same skeleton
   behind each embed until Facebook paints its iframe. */
.social-post-skeleton {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  background: #ffffff;
}
.social-post-card.is-loaded .social-post-skeleton { display: none; }
.social-post-skeleton .sk {
  display: block;
  border-radius: 8px;
  background: linear-gradient(100deg, hsl(150, 24%, 94%) 30%, hsl(150, 25%, 99%) 50%, hsl(150, 24%, 94%) 70%);
  background-size: 220% 100%;
  animation: social-post-shimmer 1.4s ease-in-out infinite;
}
.social-post-skeleton .sk-head { display: flex; align-items: center; gap: 12px; }
.social-post-skeleton .sk-avatar { flex: 0 0 44px; width: 44px; height: 44px; border-radius: 50%; }
.social-post-skeleton .sk-lines { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.social-post-skeleton .sk-line { height: 12px; width: 100%; }
.social-post-skeleton .sk-w80 { width: 80%; }
.social-post-skeleton .sk-w60 { width: 60%; }
.social-post-skeleton .sk-w40 { width: 40%; }
.social-post-skeleton .sk-media { flex: 1 1 auto; min-height: 0; border-radius: 12px; }
@keyframes social-post-shimmer {
  from { background-position: 180% 0; }
  to   { background-position: -80% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .social-post-skeleton .sk { animation: none; }
}

/* The embed is clipped by the fixed-height card — no scrolling. */
.social-post-card .fb-post { position: relative; z-index: 1; height: 100%; overflow: hidden; }

/* 44px bottom fade makes the cut look deliberate. */
.social-post-card:not(.is-fallback)::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 44px;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0), #ffffff 100%);
  z-index: 2;
  pointer-events: none;
}

/* The SDK writes fixed inline widths onto its own wrappers; cap them. */
.social-post-card .fb-post,
.social-post-card .fb-post span,
.social-post-card .fb-post iframe { max-width: 100% !important; }

/* Link card shown when the embed is blocked or never paints. */
.social-post-fallback {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  height: 100%;
  padding: 24px;
  text-align: center;
  background: var(--bg-2);
}
.social-post-fallback i { font-size: calc(34px * var(--type-scale)); color: var(--brand); }
.social-post-fallback span {
  font-size: calc(18px * var(--type-scale));
  font-weight: 600;
  color: var(--brand-dark);
  overflow-wrap: break-word;
  word-break: break-word;
  white-space: normal;
}
.social-post-fallback:hover span { color: var(--accent-dark); }
.social-post-card .fb-xfbml-parse-ignore { margin: 0; padding: 20px; }
.social-post-card .fb-xfbml-parse-ignore a {
  font-size: calc(18px * var(--type-scale));
  font-weight: 600;
  color: var(--brand-dark);
  overflow-wrap: break-word;
  word-break: break-word;
  white-space: normal;
}

/* Prev/next buttons — their own class, not a shared .carousel-btn (§30.1 rule 16). */
.social-carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--surface);
  border: 2px solid var(--brand);
  color: var(--brand);
  font-size: calc(16px * var(--type-scale));
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}
.social-carousel-prev { left: 0; }
.social-carousel-next { right: 0; }
.social-carousel-btn:hover { border-color: var(--accent); color: var(--accent-dark); }
/* The button class sets display:flex, which would otherwise defeat [hidden]. */
.social-carousel-prev[hidden],
.social-carousel-next[hidden] { display: none; }
.social-carousel-prev:disabled,
.social-carousel-next:disabled { opacity: 0.4; cursor: default; pointer-events: none; }

@media (max-width: 640px) {
  .social-media-carousel { --post-card-width: 280px; --post-card-height: 375px; }
}

@media (max-width: 900px) {
  /* Prev/next move to a row below the track instead of floating over the cards. */
  .social-media-carousel-wrap {
    padding: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      "carousel carousel"
      "prev next";
    justify-items: center;
    row-gap: 18px;
  }
  #socialMediaCarousel { grid-area: carousel; width: 100%; min-width: 0; }
  .social-carousel-prev { grid-area: prev; position: static; transform: none; justify-self: end; margin-right: 8px; }
  .social-carousel-next { grid-area: next; position: static; transform: none; justify-self: start; margin-left: 8px; }
}
```

JavaScript (a self-contained IIFE, append to `script/index.js`; it reads the slug from
`<body data-slug>` and hides the whole section when there is nothing to show):

```javascript
// Facebook Posts Carousel — live embeds from the DigiDr social feed API.
// Cards hold Facebook SDK embeds, which must never be cloned (a cloned embed
// renders blank) nor re-parented (that reloads the iframe). So the DOM is built
// once and left alone: paging only changes the container's scrollLeft, which
// the browser handles natively without touching any card.
(function () {
    // Slug comes from <body data-slug="{{slug}}"> — only HTML pages are templated.
    // An unreplaced "{{slug}}" counts as unset, so the section is hidden.
    const RAW_SLUG = (document.body.dataset.slug || "").trim();
    const DOCTOR_SLUG = RAW_SLUG.includes("{{") ? "" : RAW_SLUG;
    const API_BASE = "https://digidrapi.digidr.app";
    const FB_GRAPH_VERSION = "v23.0"; // Deprecated versions render blank, not errors — bump periodically.
    const MAX_CARDS = 5;
    const MAX_POST_AGE_DAYS = 183; // ~6 months
    const POSTS_PER_ACCOUNT = 50; // The filters below drop most posts, so ask for a deeper page.
    const FEED_TIMEOUT_MS = 7000; // No answer by then → section stays hidden, even if a reply arrives later.

    const section = document.getElementById("social-media");
    const carousel = document.getElementById("socialMediaCarousel");
    const track = document.getElementById("socialMediaTrack");
    const prevBtn = document.querySelector(".social-carousel-prev");
    const nextBtn = document.querySelector(".social-carousel-next");

    if (!section || !carousel || !track) return;

    // The section only shows when the doctor has posts to display. No connected
    // feed, no qualifying posts, an API failure, an unset slug or no answer within
    // FEED_TIMEOUT_MS all hide the whole section, so the page flows straight on.
    function hideSection() {
        section.hidden = true;
        section.style.display = "none"; // Templates may set display on <section>, beating [hidden].
    }

    if (!DOCTOR_SLUG) {
        hideSection();
        return;
    }

    function fetchJson(url) {
        const attempt = () => fetch(url, { credentials: "omit" }).then((r) => {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
        });
        // One retry — short network blips are common on mobile.
        return attempt().catch(
            () => new Promise((res) => setTimeout(res, 800)).then(attempt)
        );
    }

    function isVideoPermalink(url) {
        return /\/videos\//i.test(url);
    }

    function isRecent(createdAt) {
        const t = Date.parse(createdAt);
        if (isNaN(t)) return false; // Fail closed — unknown age is treated as stale.
        return (Date.now() - t) / 86400000 <= MAX_POST_AGE_DAYS;
    }

    // Only posts whose text carries the #DigiDr hashtag (any casing) are shown.
    const DIGIDR_TAG = /#digidr(?!\w)/i;
    function hasDigiDrTag(message) {
        return typeof message === "string" && DIGIDR_TAG.test(message);
    }

    function fetchDoctorPosts(slug) {
        const url = API_BASE + "/api/MicrositeSocialFeed/" +
            encodeURIComponent(slug) + "?limit=" + POSTS_PER_ACCOUNT;

        return fetchJson(url).then((data) => {
            if (!data || data.success === false || !Array.isArray(data.feeds)) return [];

            const entries = [];
            data.feeds.forEach((feed) => {
                if (!feed || feed.platform !== "facebook" || !Array.isArray(feed.posts)) return;
                feed.posts.forEach((post) => {
                    if (!post || !post.permalink) return;
                    if (isVideoPermalink(post.permalink)) return;
                    if (!isRecent(post.createdAt)) return;
                    if (!hasDigiDrTag(post.message)) return;
                    entries.push({
                        accountName: (feed.accountName || "").trim(),
                        permalink: post.permalink,
                        createdAt: post.createdAt || ""
                    });
                });
            });

            entries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            return entries.slice(0, MAX_CARDS);
        }).catch(() => []);
    }

    let fbSdkPromise = null;
    function loadFbSdk() {
        if (fbSdkPromise) return fbSdkPromise;
        fbSdkPromise = new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = "https://connect.facebook.net/en_US/sdk.js";
            s.async = true;
            s.defer = true;
            s.crossOrigin = "anonymous";
            s.onload = () => {
                if (!window.FB) return reject(new Error("FB missing"));
                // xfbml:false — parsing is triggered manually once the cards exist.
                window.FB.init({ xfbml: false, version: FB_GRAPH_VERSION });
                resolve(window.FB);
            };
            s.onerror = () => reject(new Error("SDK blocked"));
            document.body.appendChild(s);
        });
        return fbSdkPromise;
    }

    function embedWidth() {
        const raw = getComputedStyle(carousel).getPropertyValue("--post-card-width");
        return parseInt(raw, 10) || 300;
    }

    // The SDK reports success even when the embed is empty: with the plugin
    // iframe blocked (tracker blockers, third-party-cookie restrictions), it
    // still sets fb-xfbml-state="rendered", fires xfbml.render, AND removes the
    // nested fallback blockquote — leaving a 0px iframe in a blank card. So a
    // card only counts as loaded if its iframe actually has height; otherwise we
    // swap in our own link card, which the SDK cannot strip.
    function settleCard(card) {
        if (card.dataset.settled) return;

        const frame = card.querySelector("iframe");
        if (frame && frame.getBoundingClientRect().height > 40) {
            card.dataset.settled = "1";
            card.classList.add("is-loaded");
            return;
        }
        if (!card.dataset.deadline || Date.now() < +card.dataset.deadline) return;

        card.dataset.settled = "1";
        card.classList.add("is-loaded", "is-fallback");
        card.textContent = "";

        const link = document.createElement("a");
        link.className = "social-post-fallback";
        link.href = card.dataset.permalink || "#";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const icon = document.createElement("i");
        icon.className = "fa-brands fa-facebook";
        icon.setAttribute("aria-hidden", "true");

        const label = document.createElement("span");
        label.textContent = card.dataset.account
            ? "View this post from " + card.dataset.account + " on Facebook"
            : "View this post on Facebook";

        link.append(icon, label);
        card.appendChild(link);
    }

    function settleAll() {
        track.querySelectorAll(".social-post-card").forEach(settleCard);
    }

    // Poll briefly: a blocked embed never fires an event we could listen for.
    function watchCards() {
        const deadline = Date.now() + 6000;
        track.querySelectorAll(".social-post-card").forEach((card) => {
            card.dataset.deadline = String(deadline);
        });
        const timer = setInterval(() => {
            settleAll();
            const pending = track.querySelectorAll(".social-post-card:not([data-settled])");
            if (!pending.length) clearInterval(timer);
        }, 400);
    }

    // Skeleton that mirrors a Facebook post (avatar + name, image, text lines).
    // Used for placeholder cards while the feed loads, and layered behind each
    // real embed until its iframe paints; hidden via .is-loaded, never moved.
    function buildSkeleton() {
        const skel = document.createElement("div");
        skel.className = "social-post-skeleton";
        skel.setAttribute("aria-hidden", "true");
        skel.innerHTML =
            '<div class="sk-head"><span class="sk sk-avatar"></span>' +
            '<span class="sk-lines"><span class="sk sk-line sk-w60"></span>' +
            '<span class="sk sk-line sk-w40"></span></span></div>' +
            '<span class="sk sk-media"></span>' +
            '<span class="sk sk-line"></span>' +
            '<span class="sk sk-line sk-w80"></span>';
        return skel;
    }

    function showSkeletons() {
        track.innerHTML = "";
        track.setAttribute("aria-busy", "true");
        for (let i = 0; i < 3; i++) {
            const card = document.createElement("div");
            card.className = "social-post-card is-placeholder";
            card.appendChild(buildSkeleton());
            track.appendChild(card);
        }
    }

    function buildCard(entry, width) {
        const card = document.createElement("article");
        card.className = "social-post-card";
        card.dataset.permalink = entry.permalink;
        if (entry.accountName) card.dataset.account = entry.accountName;

        const embed = document.createElement("div");
        embed.className = "fb-post";
        embed.setAttribute("data-href", entry.permalink);
        embed.setAttribute("data-width", String(width));
        embed.setAttribute("data-show-text", "true");

        // Visible if the SDK is blocked by an ad blocker or cookie restrictions.
        const fallback = document.createElement("blockquote");
        fallback.className = "fb-xfbml-parse-ignore";
        fallback.setAttribute("cite", entry.permalink);
        const link = document.createElement("a");
        link.href = entry.permalink;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = entry.accountName
            ? "View this post from " + entry.accountName + " on Facebook"
            : "View this post on Facebook";
        fallback.appendChild(link);

        embed.appendChild(fallback);
        card.appendChild(buildSkeleton());
        card.appendChild(embed);
        return card;
    }

    function initPaging() {
        if (!prevBtn || !nextBtn) return;

        function stepSize() {
            const card = track.firstElementChild;
            if (!card) return carousel.clientWidth;
            const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
            const span = card.offsetWidth + gap;
            const perPage = Math.max(1, Math.floor(carousel.clientWidth / span));
            return span * perPage;
        }

        function syncButtons() {
            // Nothing to page through when every card already fits.
            const fits = carousel.scrollWidth <= carousel.clientWidth + 1;
            prevBtn.hidden = fits;
            nextBtn.hidden = fits;
            const maxScroll = carousel.scrollWidth - carousel.clientWidth - 1;
            prevBtn.disabled = carousel.scrollLeft <= 0;
            nextBtn.disabled = carousel.scrollLeft >= maxScroll;
        }

        prevBtn.addEventListener("click", () => {
            carousel.scrollBy({ left: -stepSize(), behavior: "smooth" });
        });
        nextBtn.addEventListener("click", () => {
            carousel.scrollBy({ left: stepSize(), behavior: "smooth" });
        });

        carousel.addEventListener("scroll", syncButtons, { passive: true });
        window.addEventListener("resize", syncButtons);
        syncButtons();
    }

    function embedPosts() {
        watchCards();
        loadFbSdk().then((FB) => {
            FB.Event.subscribe("xfbml.render", settleAll);
            FB.XFBML.parse(track, settleAll);
            initPaging();
        }).catch(() => {
            // SDK never loaded — settle immediately into link cards.
            track.querySelectorAll(".social-post-card").forEach((card) => {
                card.dataset.deadline = "0";
            });
            settleAll();
            initPaging();
        });
    }

    function renderPosts(entries) {
        const width = embedWidth();
        const frag = document.createDocumentFragment();
        entries.forEach((entry) => frag.appendChild(buildCard(entry, width)));
        track.innerHTML = ""; // drop the placeholder skeletons
        track.appendChild(frag);
        track.removeAttribute("aria-busy");

        // The Facebook SDK (and the paint watchdog) still wait until the section
        // nears the viewport; only the small feed request runs at page load.
        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver((seen, obs) => {
                if (seen.some((e) => e.isIntersecting)) {
                    obs.disconnect();
                    embedPosts();
                }
            }, { rootMargin: "400px 0px" });
            io.observe(section);
        } else {
            embedPosts();
        }
    }

    // The feed is fetched at page load, not when the section scrolls into view,
    // so a doctor without posts has the section hidden before the visitor gets
    // there — it never collapses under them mid-read.
    showSkeletons();

    let decided = false;
    const timeout = setTimeout(() => {
        if (decided) return;
        decided = true;
        hideSection();
    }, FEED_TIMEOUT_MS);

    fetchDoctorPosts(DOCTOR_SLUG).then((entries) => {
        if (decided) return; // Late reply — the section is already hidden.
        decided = true;
        clearTimeout(timeout);
        if (!entries.length) {
            hideSection();
            return;
        }
        renderPosts(entries);
    });
})();

```

### A.5 Care Philosophy (default design, §7, §39)

```html
<section class="philosophy-section" id="philosophy">
  <div class="container philosophy-layout">
    <div class="philosophy-visual">
      <div class="philosophy-img-frame">
        <img src="assets/[philosophy-photo].jpg" alt="[Descriptive alt text: what the photo shows, tied to the specialty]" loading="lazy" />
      </div>
      <div class="philosophy-badge">
        <div class="philosophy-badge-icon"><i class="fa-solid fa-stethoscope" aria-hidden="true"></i></div>
        <div class="philosophy-badge-text">
          <strong>[Two-word value, e.g. Evidence-Led]</strong>
          <span>[Short second line, e.g. Diagnosis &amp; Care]</span>
        </div>
      </div>
    </div>

    <div class="philosophy-content">
      <span class="philosophy-kicker">
        <i class="fa-solid fa-heart-pulse" aria-hidden="true"></i> Care Philosophy
      </span>
      <h2 class="philosophy-title">[Title, e.g. A Careful Approach to Every Diagnosis]</h2>
      <p class="philosophy-subtitle">[One-line subtitle for the specialty.]</p>

      <div class="philosophy-pillars">
        <div class="philosophy-pillar">
          <div class="pillar-icon"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><span class="pillar-index">01</span></div>
          <div class="pillar-body">
            <h3>[Pillar 1 heading]</h3>
            <p>[One sentence.]</p>
          </div>
        </div>
        <div class="philosophy-pillar">
          <div class="pillar-icon"><i class="fa-solid fa-book-medical" aria-hidden="true"></i><span class="pillar-index">02</span></div>
          <div class="pillar-body">
            <h3>[Pillar 2 heading]</h3>
            <p>[One sentence.]</p>
          </div>
        </div>
        <div class="philosophy-pillar">
          <div class="pillar-icon"><i class="fa-solid fa-handshake" aria-hidden="true"></i><span class="pillar-index">03</span></div>
          <div class="pillar-body">
            <h3>[Pillar 3 heading]</h3>
            <p>[One sentence.]</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

```css
/* Care Philosophy — image + floating badge left, connected-rail pillars right */
.philosophy-section { padding: 20px 0; background: var(--bg); }
.philosophy-layout {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 56px;
  align-items: center;
}
.philosophy-content { min-width: 0; }

.philosophy-visual { position: relative; min-width: 0; display: flex; justify-content: center; }
.philosophy-img-frame {
  position: relative;
  width: 100%;
  max-width: 460px;
  height: 440px; /* image frame, not a text card: a fixed height is allowed here (§7) */
  border-radius: var(--radius-xl);
  overflow: hidden;
  border: 5px solid var(--brand-dark);
  z-index: 1;
}
.philosophy-img-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }

.philosophy-badge {
  position: absolute;
  right: 6%;
  bottom: -28px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: calc(100% - 24px);
  padding: 14px 18px;
  background: var(--surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card);
}
.philosophy-badge-icon {
  flex-shrink: 0;
  width: 40px; height: 40px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--brand-dark);
  color: #ffffff;
  font-size: calc(16px * var(--type-scale));
}
.philosophy-badge-icon i { color: #ffffff; }
.philosophy-badge-text { min-width: 0; display: flex; flex-direction: column; line-height: 1.3; }
.philosophy-badge-text strong { font-family: var(--font-heading); font-size: calc(18px * var(--type-scale)); font-weight: 700; color: var(--brand-dark); }
.philosophy-badge-text span { font-size: calc(18px * var(--type-scale)); color: var(--muted); }

.philosophy-pillars {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 26px;
  margin-top: 30px;
}
/* Dashed connecting rail behind the icon nodes */
.philosophy-pillars::before {
  content: "";
  position: absolute;
  top: 26px;
  bottom: 26px;
  left: 25px;
  width: 2px;
  background: repeating-linear-gradient(180deg, var(--border) 0 6px, transparent 6px 12px);
  z-index: 0;
}
.philosophy-pillar {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 20px;
  min-width: 0;
  z-index: 1;
}
.philosophy-pillar:nth-child(1) { --pillar-color: var(--brand); }
.philosophy-pillar:nth-child(2) { --pillar-color: var(--brand-2); }
.philosophy-pillar:nth-child(3) { --pillar-color: var(--accent); }
.pillar-icon {
  position: relative;
  width: 52px; height: 52px;
  flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--pillar-color, var(--brand));
  color: #ffffff;
  font-size: calc(19px * var(--type-scale));
}
.pillar-icon i { color: #ffffff; }
.pillar-index {
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 20px; height: 20px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--surface);
  border: 1px solid var(--pillar-color, var(--brand));
  color: var(--pillar-color, var(--brand));
  font-size: calc(10px * var(--type-scale));
  font-weight: 700;
  line-height: 1;
}
.pillar-body { min-width: 0; padding-top: 4px; }
.philosophy-pillar h3 { font-size: var(--type-item-title); font-weight: 700; color: var(--brand-dark); margin: 0 0 6px; }
.philosophy-pillar p { font-size: calc(18px * var(--type-scale)); color: var(--muted); margin: 0; }

@media (max-width: 1100px) {
  .philosophy-layout { grid-template-columns: 1fr; }
  .philosophy-visual { margin-bottom: 44px; }
  .philosophy-badge { right: auto; left: 50%; transform: translateX(-50%); }
}
```

Use the §0.2 specialty item heading and body sizes. Check the index numeral for contrast on its background.

### A.6 Consultation Journey (default design, §8, §39)

```html
<section class="process-section" id="process">
  <div class="process-bg" aria-hidden="true"></div>
  <div class="container">
    <div class="process-header">
      <span class="process-kicker">
        <i class="fa-solid fa-route" aria-hidden="true"></i> Consultation Journey
      </span>
      <h2 class="process-title">What to Expect</h2>
      <p class="process-subtitle">[One line, e.g. A clear, reassuring 4-step process for complete [specialty] care.]</p>
    </div>

    <div class="process-timeline">
      <div class="process-step">
        <div class="process-step-marker">
          <div class="step-circle"><i class="fa-solid fa-calendar-check" aria-hidden="true"></i></div>
        </div>
        <div class="process-step-card">
          <span class="step-number" aria-hidden="true">01</span>
          <h3>Appointment Booking</h3>
          <p>Book online or by phone for a clinic visit or online consultation.</p>
        </div>
      </div>

      <div class="process-step">
        <div class="process-step-marker">
          <div class="step-circle"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></div>
        </div>
        <div class="process-step-card">
          <span class="step-number" aria-hidden="true">02</span>
          <h3>[Diagnostic or evaluation step, e.g. Diagnostic Evaluation]</h3>
          <p>[One sentence naming the specialty's real examinations or tests.]</p>
        </div>
      </div>

      <div class="process-step">
        <div class="process-step-marker">
          <div class="step-circle"><i class="fa-solid fa-clipboard-user" aria-hidden="true"></i></div>
        </div>
        <div class="process-step-card">
          <span class="step-number" aria-hidden="true">03</span>
          <h3>Personalised Treatment Plan</h3>
          <p>[One sentence on the treatment options this specialty offers.]</p>
        </div>
      </div>

      <div class="process-step">
        <div class="process-step-marker">
          <div class="step-circle"><i class="fa-solid fa-circle-check" aria-hidden="true"></i></div>
        </div>
        <div class="process-step-card">
          <span class="step-number" aria-hidden="true">04</span>
          <h3>Recovery &amp; Follow-Up</h3>
          <p>[One sentence on follow-up and long-term support.]</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

```css
/* Consultation Journey — dark brand band, vertical zig-zag timeline */
.process-section { position: relative; padding: 20px 0; background: var(--brand-dark); overflow: hidden; }
.process-header { text-align: center; margin-bottom: 56px; }
.process-header .process-subtitle { max-width: 700px; margin-left: auto; margin-right: auto; }

/* Decorative layer: soft accent/brand glows over a deep brand gradient.
   A site may add a faint specialty line-art pattern as an extra background layer. */
.process-bg {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(ellipse 65% 55% at 12% 15%, rgba(var(--accent-rgb), 0.20), transparent 60%),
    radial-gradient(ellipse 60% 60% at 88% 85%, rgba(255, 255, 255, 0.08), transparent 58%),
    linear-gradient(160deg, var(--brand) 0%, var(--brand-dark) 70%);
  z-index: 0;
}
.process-section .container { position: relative; z-index: 1; }

/* On the dark band, headings and text flip to light ink (check AA 4.5:1). */
.process-section .process-kicker { --kicker-fg: #ffffff; }
.process-section .process-title { color: #ffffff; }
.process-section .process-subtitle { color: rgba(255, 255, 255, 0.88); }

.process-timeline { position: relative; max-width: 900px; margin: 0 auto; }
.process-timeline::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 6px;
  bottom: 6px;
  width: 2px;
  background: hsla(0, 0%, 100%, 0.25);
  transform: translateX(-50%);
  z-index: 0;
}

.process-step {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 84px 1fr;
  align-items: center;
  column-gap: 32px;
  min-width: 0;
  text-align: left;
}
.process-step + .process-step { margin-top: 44px; }
.process-step-marker { grid-column: 2; justify-self: center; z-index: 1; }
.process-step-card { grid-column: 3; min-width: 0; }
.process-step:nth-child(even) .process-step-card { grid-column: 1; grid-row: 1; text-align: right; }
.process-step:nth-child(even) .step-number { margin-left: auto; margin-right: 0; }

.step-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  margin: 0 0 12px;
  border-radius: 50%;
  background: var(--accent);
  color: #ffffff;
  font-size: calc(13px * var(--type-scale));
  font-weight: 700;
  line-height: 1;
}
.step-circle {
  position: relative;
  z-index: 1;
  width: 64px; height: 64px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--accent);
  border: 3px solid #ffffff;
  color: #ffffff;
  font-size: calc(24px * var(--type-scale));
  transition: transform 0.2s ease;
}
.step-circle i { color: #ffffff; }
.process-step:hover .step-circle { transform: scale(1.06); }

.process-step h3 { font-size: var(--type-item-title); font-weight: 700; margin: 0 0 8px; color: #ffffff; }
.process-step p { font-size: calc(18px * var(--type-scale)); color: rgba(255, 255, 255, 0.92); margin: 0; }

@media (prefers-reduced-motion: reduce) {
  .step-circle { transition: none; }
  .process-step:hover .step-circle { transform: none; }
}

/* ≤900px (§8): the zig-zag collapses to one left-aligned column. */
@media (max-width: 900px) {
  .process-timeline::before { left: 27px; transform: none; }
  .process-step { grid-template-columns: 56px 1fr; column-gap: 20px; }
  .process-step + .process-step { margin-top: 36px; }
  .process-step-marker { grid-column: 1; }
  .process-step-card,
  .process-step:nth-child(even) .process-step-card { grid-column: 2; text-align: left; }
  .process-step:nth-child(even) .step-number { margin-left: 0; margin-right: auto; }
  .step-circle { width: 56px; height: 56px; font-size: calc(20px * var(--type-scale)); }
}
```

White text on `--accent` (step numbers and circles) must pass AA 4.5:1; pick an accent that does,
or darken these two fills to `--accent-dark`.

### A.7 Contact

```html
<section class="contact-section" id="contact-us">
  <div class="container">
    <div class="contact-card">
      <div class="contact-header">
        <h2>Contact Us</h2>
        <p>[One line, e.g. Expert [specialty] care, clinic visits and online consultations. Schedule a consultation today.]</p>
      </div>

      <div class="contact-grid">
        <div class="contact-item">
          <div class="contact-item-icon"><i class="fa-solid fa-location-dot" aria-hidden="true"></i></div>
          <h3>Address</h3>
          <p>
            <strong>[Clinic Name]</strong><br />
            [Address line]<br />
            [District], [State] - [Pincode]
          </p>
        </div>

        <div class="contact-divider"></div>

        <div data-contact-info class="contact-item">
          <div class="contact-item-icon"><i class="fa-solid fa-phone" aria-hidden="true"></i></div>
          <h3>Contact Information</h3>
          <p>
            <a data-contact-phone href="tel:+91[Phone]" data-ga-event="phone_number_click">+91-[Phone]</a><br />
            <a data-contact-email href="mailto:[Email]" data-ga-event="email_click">[Email]</a>
          </p>
        </div>
      </div>

      <div class="contact-actions">
        <a href="#" class="cta-btn contact-cta-btn" data-ga-event="book_appointment_click" data-ga-label="Contact">Book Appointment</a>
      </div>
    </div>
  </div>
</section>
```

```css
.contact-section { padding: 20px 0; background: var(--surface); }
.contact-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card);
  padding: 36px 56px;
}
.contact-header { text-align: center; max-width: 640px; margin: 0 auto 28px; }
.contact-header h2 { font-size: var(--type-section-title); font-weight: 700; color: var(--brand-dark); margin: 0 0 12px; }
.contact-header p { color: var(--muted); font-size: calc(18px * var(--type-scale)); margin: 0; }
.contact-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  gap: 24px;
  max-width: 900px;
  margin: 0 auto;
}
.contact-item { text-align: center; padding: 0 4px; min-width: 0; }
.contact-grid .contact-item { flex: 1 1 380px; max-width: 420px; }
.contact-divider { display: none; width: 1px; align-self: stretch; background: var(--border-light); }
.contact-grid:has(.contact-item + .contact-item) .contact-divider { display: block; }
.contact-item-icon {
  width: 52px; height: 52px;
  margin: 0 auto 14px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--accent);
  color: #ffffff;
  font-size: calc(20px * var(--type-scale));
}
.contact-item-icon i { color: #ffffff; }
.contact-item h3 { font-size: var(--type-item-title); font-weight: 700; margin: 0 0 8px; color: var(--brand-dark); }
.contact-item p { font-size: calc(18px * var(--type-scale)); color: var(--muted); margin: 0; }
.contact-item a { font-size: calc(18px * var(--type-scale)); color: var(--brand-dark); font-weight: 700; }
.contact-actions { display: flex; justify-content: center; margin-top: 28px; }

@media (max-width: 1100px) {
  .contact-grid .contact-item { flex-basis: 100%; max-width: 100%; }
}
@media (max-width: 640px) {
  .contact-card { padding: 32px 20px; }
}
```

`.contact-cta-btn` uses the §15 primary CTA size (`14px 30px` padding, 15.39px type). The contact cleanup in A.13
keeps both rows visible. A missing phone displays `Phone number: NA` and a missing email displays `Email: NA`.

### A.7a Research and articles

Place **Research & Articles** after Contact and before Videos. Populate the standalone preview with titled records. Prefer the doctor’s own publications in their supplied order. If none were supplied, use clearly labelled sample cards or verified articles about the doctor, with the publication credited. Distinguish coverage from authorship. Keep all preview-only records out of `-param`.

Use the same filtered list for the cards and every **Research** shortcut. A nonblank title is sufficient even without a URL, year, journal or co-author. Discard blank or unresolved titles. Omit unavailable metadata and its label. Align a single publication to the left. For odd counts of three or more, centre the final publication.

In either version, when zero valid titles remain, omit the section and every Research item from the desktop header, mobile menu and all footers (§3 and §12). This empty state is a test case for the standalone preview. Restore populated examples before delivery. The example below shows one complete publication.

```html
<section class="research-section" id="research-papers" aria-labelledby="research-title">
  <div class="container">
    <div class="section-heading">
      <span class="section-kicker">Publications</span>
      <h2 id="research-title">Research &amp; Articles</h2>
    </div>
    <ol class="research-list" role="list">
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
    </ol>
  </div>
</section>
```

Use `href="#research-papers"` on the home page and `href="index.html#research-papers"` from another static page. Apply the site’s existing sticky-header scroll offset to this anchor, including the mobile contact strip where present. Use the existing `nav_link_click` or `footer_nav_link_click` event for these shortcuts and the shared delegated listener for the publication link.

The CSS below gives publications the same card layout in every specialty. It uses the practice’s colour and type tokens from §1. For a specialty backdrop, save the practice’s own image in `assets/` and set `--research-bg-image: url("../assets/research-backdrop.webp")` on `.research-section` in `styles/style.css`, using the actual filename. The gradient also works without a photo. Load Font Awesome as in A.1 for the book and calendar icons.

```css
.research-section {
  padding-block: 36px;
  background-color: var(--bg-2);
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--bg) 62%, transparent), color-mix(in srgb, var(--bg) 81%, transparent) 52%, color-mix(in srgb, var(--bg) 72%, transparent)), var(--research-bg-image, none);
  background-position: center, right top;
  background-size: cover;
  background-repeat: no-repeat;
}
.research-section .section-heading { max-width: 760px; margin-bottom: 30px; }
.research-section[hidden] { display: none; }
.research-section .section-heading h2 { margin: 0 0 12px; font-size: calc(38px * var(--type-scale, .855)); }
.research-list {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 1fr;
  align-items: stretch; gap: 20px; margin: 0; padding: 0; list-style: none;
}
.research-item { display: flex; grid-column: span 2; min-width: 0; margin: 0; padding: 0; }
.research-list > .research-item[hidden] { display: none; }
@media (width > 1100px) {
  .research-list > :nth-child(2n+3 of .research-item:not([hidden])):nth-last-child(1 of .research-item:not([hidden])) {
    grid-column: 2 / span 2;
  }
}
.research-card {
  flex: 1; display: grid; grid-template-columns: 46px minmax(0, 1fr); gap: 18px;
  min-width: 0; padding: 22px 26px; border: 1px solid var(--border);
  border-radius: 28px; background: #fff; box-shadow: 0 6px 24px rgb(30 35 40 / 3%);
  transition: border-color .2s ease, box-shadow .2s ease;
}
.research-marker {
  display: grid; place-items: center; align-self: start; width: 46px; height: 46px;
  border-radius: 16px 16px 16px 5px; background: var(--brand-dark); color: var(--brand-light);
  font-size: calc(20px * var(--type-scale, .855));
}
.research-marker i, .research-year i { color: inherit; }
.research-content { min-width: 0; display: flex; flex-direction: column; }
.research-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 14px; margin-bottom: 10px; }
.research-year {
  display: inline-flex; align-items: center; gap: 8px; padding: 3px 10px; border: 1px solid var(--border);
  border-radius: var(--radius-pill); background: var(--brand-light); color: var(--brand-dark);
  font-weight: 600; line-height: 1.4;
}
.research-year, .research-journal, .research-coauthor, .research-link { font-size: calc(18px * var(--type-scale, .855)); }
.research-year i { font-size: calc(16px * var(--type-scale, .855)); }
.research-year [data-paper-value] { color: inherit; line-height: inherit; }
.research-card :is(.research-journal, .research-coauthor) { min-width: 0; margin: 0; color: var(--muted); line-height: 1.55; overflow-wrap: anywhere; }
.research-journal { flex: 1 1 280px; }
.research-journal strong, .research-coauthor strong { font-weight: 600; color: var(--brand-dark); }
.research-card h3 {
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2;
  overflow: hidden; overflow-wrap: anywhere; margin: 0 0 14px; color: var(--brand-dark);
  font: 650 calc(22px * var(--type-scale, .855))/1.35 var(--font-heading); letter-spacing: -.02em;
}
.research-card-bottom {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px 20px;
  margin-top: auto; padding-top: 10px; border-top: 1px solid var(--border-light);
}
.research-link {
  display: inline-flex; align-items: center; gap: 10px; margin-left: auto; min-height: 44px; padding-block: 6px;
  color: #165788; font-weight: 600; line-height: 1.5; text-decoration: none;
}
.research-link i { flex: none; font-size: calc(17px * var(--type-scale, .855)); color: inherit; }
.research-link:hover { text-decoration: none; color: #123e65; }
.research-link:focus-visible { outline: 3px solid #146bb3; outline-offset: 5px; border-radius: 4px; }
@media (hover: hover) {
  .research-card:hover { border-color: var(--brand); box-shadow: 0 12px 30px rgb(30 35 40 / 6%); }
}
@media (max-width: 1100px) {
  .research-list { grid-template-columns: minmax(0, 1fr); }
  .research-item { grid-column: 1 / -1; }
}
@media (max-width: 640px) {
  .research-section {
    padding-block: 28px;
    background-image: linear-gradient(180deg, color-mix(in srgb, var(--bg) 68%, transparent), var(--bg) max(250px, 57vw)), var(--research-bg-image, none);
    background-size: 100% 100%, auto max(250px, 57vw);
  }
  .research-section .section-heading h2 { font-size: calc(31px * var(--type-scale, .855)); }
  .research-section .section-heading { margin-bottom: 24px; }
  .research-list { gap: 14px; }
  .research-card { grid-template-columns: minmax(0, 1fr); padding: 20px; gap: 0; border-radius: 24px; }
  .research-marker { display: none; }
  .research-meta { gap: 8px; }
  .research-journal { flex-basis: 100%; }
  .research-card h3 { font-size: calc(21px * var(--type-scale, .855)); line-height: 1.4; }
  .research-card-bottom { flex-direction: column; align-items: flex-start; gap: 4px; }
  .research-link { margin-left: 0; }
}
```

Use [parameterization.md §5d](parameterization.md#5d-research-and-articles) for rendered data and conditional navigation. Run the [research checks](verification.md#research-and-articles) on the source and rendered template.

### A.7b YouTube videos

**Standalone and template sizing.** Use the same full-width `.video-list` and `.video-widget` sizing in the non-param preview and the rendered `-param` site. A single sample video occupies one normal column, left-aligned under the heading. Keep the 14px gap and reserve three columns above 1100px, two at 641–1100px and one capped at 480px at 640px or below. Do not use `:only-child` to enlarge the card, switch the list to block layout or move the heading beside the list. Check [video card sizing](verification.md#youtube-videos) with one and three records.

Place **Videos** after Research (or Contact when Research is absent) and before Gallery. Use the bordered poster-and-caption cards below. Desktop fits three per row, tablet two and phone one. Align a single visible video or an even count to the left. Centre the final row for odd counts of three or more. Count the cards again after expansion or collapse. Apply the practice’s palette and fonts. Test both collapsed and expanded views with long titles.

Use one list item per video, in display order. With one to three playable videos, show them all. With four to six, show three initially and use **View more** and **View less** to expand and collapse the rest. With zero playable videos, omit the whole section, including its heading and channel link. The source example shows one card. Use the doctor's selected videos and channel in a finished site. Include playable sample cards in the standalone site. Save the following as `assets/youtube-play.svg` for both the poster and channel link.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110">
  <path fill="#FF0000" d="M154.3,17.5c-1.8-6.7-7.1-12-13.8-13.8c-12.1-3.3-60.8-3.3-60.8-3.3S31,0.5,18.9,3.8 c-6.7,1.8-12,7.1-13.8,13.8C1.9,29.7,1.9,55,1.9,55s0,25.3,3.3,37.5c1.8,6.7,7.1,12,13.8,13.8c12.1,3.3,60.8,3.3,60.8,3.3 s48.7,0,60.8-3.3c6.7-1.8,12-7.1,13.8-13.8c3.3-12.1,3.3-37.5,3.3-37.5S157.6,29.7,154.3,17.5z"/>
  <polygon fill="#FFFFFF" points="64.2,78.4 104.6,55 64.2,31.6"/>
</svg>
```

Place the section markup in the home page.

```html
<section class="heart-videos" id="heart-videos" aria-labelledby="heart-videos-title" hidden>
  <div class="container">
    <div class="video-heading">
      <h2 id="heart-videos-title">Videos</h2>
      <a class="video-channel-link" href="https://www.youtube.com/user/BritishHeartFound" target="_blank" rel="noopener noreferrer"><img src="assets/youtube-play.svg" alt="" width="22" height="15">Visit YT Channel</a>
    </div>
    <ul class="video-list" id="heart-video-list" role="list">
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
      <!-- Repeat the video-widget list item for each additional video. -->
    </ul>
    <button type="button" class="video-toggle" aria-controls="heart-video-list" aria-expanded="false" hidden>View more</button>
  </div>
</section>
```

Add the following rules to the site stylesheet. The hidden rule also applies to flex cards and the toggle button.

```css
/* Native YouTube players with compact, on-theme captions. */
.heart-videos {
  padding-block: clamp(22px, 3vw, 36px);
  background: var(--bg);
  border-block: 1px solid var(--border-light);
}
.heart-videos[hidden], .heart-videos [hidden] { display: none !important; }
.video-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 14px;
  margin-bottom: 16px;
}
.video-heading h2 { margin: 0; font-size: calc(clamp(30px, 3.3vw, 38px) * var(--type-scale, .855)); font-weight: 600; letter-spacing: -.035em; }
.video-channel-link, .video-toggle {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 16px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border);
  background: var(--brand-light);
  color: var(--brand-dark);
  font-weight: 650;
  text-decoration: none;
}
.video-channel-link { gap: 8px; }
.video-channel-link:hover, .video-toggle:hover { border-color: var(--brand); }
.video-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.video-list:has(> .video-widget:not([hidden]):nth-child(2n+3 of .video-widget:not([hidden])):nth-last-child(1 of .video-widget:not([hidden]))) {
  justify-content: center;
}
.video-widget {
  box-sizing: border-box;
  flex: 0 1 calc((100% - 28px) / 3);
  min-width: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color .18s ease;
}
.video-screen { position: relative; aspect-ratio: 16 / 9; background: #151014; }
.video-screen:has(> iframe) { min-height: 200px; }
.video-screen iframe, .video-poster, .video-thumbnail { position: absolute; inset: 0; display: block; width: 100%; height: 100%; border: 0; }
.video-thumbnail { object-fit: cover; }
.video-poster::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgb(0 0 0 / 20%);
  pointer-events: none;
  transition: background-color .18s ease;
}
.video-logo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  width: clamp(48px, 4.6vw, 64px);
  height: auto;
  filter: drop-shadow(0 2px 5px rgb(0 0 0 / 24%));
  pointer-events: none;
}
@media (hover: hover) {
  .video-widget:hover { border-color: color-mix(in srgb, var(--border) 76%, var(--brand)); }
  .video-widget:hover .video-poster::after { background-color: rgb(0 0 0 / 16%); }
}
.video-widget:focus-within { border-color: var(--brand); }
.video-poster:focus-visible { outline: 3px solid var(--accent); outline-offset: -3px; z-index: 1; }
.video-caption { padding: 12px 16px; }
.video-date { display: block; margin-bottom: 4px; font-size: calc(15px * var(--type-scale, .855)); color: var(--muted); }
.video-caption h3, .video-description {
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
}
.video-description { margin: 6px 0 0; color: var(--muted); }
.video-caption h3 { margin: 0; font: 650 clamp(18px, 1.55vw, 22px)/1.25 var(--font-heading); color: var(--brand-dark); }
.video-toggle {
  display: flex;
  gap: 10px;
  margin: 16px auto 0;
  font-size: inherit;
}
.video-toggle::after {
  content: "";
  width: 7px;
  height: 7px;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: translateY(-2px) rotate(45deg);
}
.video-toggle[aria-expanded="true"]::after { transform: translateY(2px) rotate(225deg); }
@media (max-width: 1100px) {
  .video-widget { flex-basis: calc((100% - 14px) / 2); }
}
@media (max-width: 640px) {
  .heart-videos { scroll-margin-top: 35px; }
  .video-widget { flex-basis: 100%; max-width: 480px; }
}
```

Run this initializer once from `script/index.js` after the section markup, in both the source and parameterized sites. It counts playable videos before applying the three-card limit. Activating a poster mounts YouTube’s own player in the card. The watch link also works for a local file preview or when opened in a new tab. The poster’s `youtube_video_click` event uses the existing delegated analytics listener.

```js
(function initHeartVideos() {
  const section = document.getElementById('heart-videos');
  if (!section) return;
  const list = section.querySelector('.video-list');
  const channelHosts = ['youtube.com', 'www.youtube.com', 'm.youtube.com'];
  const embedHosts = [...channelHosts, 'www.youtube-nocookie.com', 'youtube-nocookie.com'];
  const idPattern = /^[\w-]{11}$/;

  function publicUrl(value) {
    if (!value || /[{}]|%7[bd]/i.test(value)) return null;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url : null;
    } catch { return null; }
  }
  function youtubeId(url) {
    if (!url || url.port) return '';
    const path = url.pathname.replace(/\/$/, '');
    let id;
    if (url.hostname === 'youtu.be' || url.hostname === 'www.youtu.be') id = path.slice(1);
    else if (embedHosts.includes(url.hostname)) {
      if (path === '/watch') id = url.searchParams.get('v');
      else if (path === '/playlist') id = 'videoseries';
      else id = path.match(/^\/(?:embed|shorts|live)\/([\w-]{11})$/)?.[1];
    }
    if (!idPattern.test(id || '') || (id === 'videoseries' && !url.searchParams.get('list'))) return '';
    return id;
  }

  const channel = section.querySelector('.video-channel-link');
  if (channel) {
    const url = publicUrl(channel.getAttribute('href'));
    if (!url || url.port || !channelHosts.includes(url.hostname)) channel.remove();
  }

  let validCount = 0;
  for (const widget of list.querySelectorAll('.video-widget')) {
    const frame = widget.querySelector('.video-embed').content.querySelector('iframe');
    const poster = widget.querySelector('.video-poster');
    const watch = publicUrl(poster.getAttribute('href'));
    const embed = publicUrl(frame.getAttribute('src'));
    const embedId = embed?.pathname.startsWith('/embed/') && embedHosts.includes(embed.hostname) ? youtubeId(embed) : '';
    const watchId = youtubeId(watch);
    const suppliedId = (widget.dataset.videoId || '').trim();
    const id = idPattern.test(suppliedId) && suppliedId !== 'videoseries' ? suppliedId : embedId || watchId;
    if (!id || validCount === 6) { widget.remove(); continue; }
    validCount++;
    widget.dataset.videoId = id;

    // Keep matching publisher URLs verbatim, including their player options.
    const playlist = (id === embedId && embed.searchParams.get('list')) || (id === watchId && watch.searchParams.get('list'));
    if (watchId !== id) {
      const destination = new URL(id === 'videoseries' ? 'https://www.youtube.com/playlist' : 'https://www.youtube.com/watch');
      if (id !== 'videoseries') destination.searchParams.set('v', id);
      if (playlist) destination.searchParams.set('list', playlist);
      poster.href = destination.href;
    }
    if (embedId !== id) {
      const player = new URL('https://www.youtube-nocookie.com/embed/' + id);
      player.searchParams.set('autoplay', '1');
      player.searchParams.set('playsinline', '1');
      if (playlist) player.searchParams.set('list', playlist);
      if (watchId === id) {
        const start = watch.searchParams.get('start') || watch.searchParams.get('t');
        if (/^\d+s?$/.test(start || '')) player.searchParams.set('start', start.replace(/s$/, ''));
      }
      frame.src = player.href;
    }

    const title = frame.title.trim();
    frame.title = title && !title.includes('{{') ? title : 'YouTube video';
    widget.querySelector('h3').textContent = frame.title;
    for (const field of widget.querySelectorAll('.video-date, .video-description')) {
      if (!field.textContent.trim() || field.textContent.includes('{{')) field.remove();
    }
    const action = poster.dataset.playLabel?.trim();
    const label = action && !action.includes('{{') ? action : 'Play video';
    poster.setAttribute('aria-label', label + ' — ' + frame.title);
    poster.dataset.gaLabel = frame.title;

    const thumbnail = poster.querySelector('.video-thumbnail');
    const supplied = publicUrl(thumbnail.dataset.src || thumbnail.getAttribute('src'));
    const fallback = id === 'videoseries' ? '' : 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg';
    thumbnail.removeAttribute('data-src');
    thumbnail.addEventListener('error', () => {
      if (fallback && thumbnail.src !== fallback) thumbnail.src = fallback;
      else thumbnail.remove();
    });
    if (supplied || fallback) thumbnail.src = supplied?.href || fallback;
    else thumbnail.remove();
  }
  if (!list.childElementCount) { section.remove(); return; }
  let activeVideo;
  const extraVideos = Array.from(list.children).slice(3);
  if (extraVideos.length) {
    const toggle = section.querySelector('.video-toggle');
    for (const card of extraVideos) card.hidden = true;
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const expand = toggle.getAttribute('aria-expanded') === 'false';
      for (const card of extraVideos) card.hidden = !expand;
      toggle.setAttribute('aria-expanded', String(expand));
      toggle.textContent = expand ? 'View less' : 'View more';
      if (expand) {
        extraVideos[0].querySelector('.video-poster').focus();
      } else if (activeVideo?.frame.closest('[hidden]')) {
        activeVideo.frame.replaceWith(activeVideo.poster);
        activeVideo = null;
      }
    });
  }
  section.hidden = false;

  // File previews use the thumbnail's watch link because YouTube embeds require an HTTP referrer.
  if (!['http:', 'https:'].includes(location.protocol)) return;
  list.addEventListener('click', event => {
    const poster = event.target.closest('.video-poster');
    if (!poster || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const template = poster.parentElement.querySelector('.video-embed');
    const frame = template.content.firstElementChild.cloneNode(true);
    event.preventDefault();
    if (activeVideo) activeVideo.frame.replaceWith(activeVideo.poster);
    poster.replaceWith(frame);
    frame.focus({ preventScroll: true });
    activeVideo = { frame, poster };
  });
})();
```

See [the backend fields and template](parameterization.md#5f-youtube-videos) and [the video verification cases](verification.md#youtube-videos).

### A.8 Practice Gallery and lightbox

```html
<section class="gallery-section" id="gallery">
  <div class="container">
    <div class="gallery-header">
      <h2 class="gallery-title">A Look Inside My Practice</h2>
      <p class="gallery-subtitle">[One line about the clinic and its facilities.]</p>
    </div>

    <div class="gallery-grid">
      <figure class="gallery-item">
        <img src="assets/gallery-1.jpg" alt="[What the photo shows, e.g. Clinic reception and waiting area]" loading="lazy" width="1200" height="900" />
      </figure>
      <!-- …one <figure class="gallery-item"> per photo; no captions (§35) -->
    </div>
  </div>
</section>

<div class="gallery-lightbox" id="galleryLightbox" aria-hidden="true">
  <div class="gallery-lightbox-backdrop" id="galleryLightboxBackdrop"></div>
  <figure class="gallery-lightbox-content">
    <img src="" alt="Enlarged gallery image" id="galleryLightboxImage" />
  </figure>
  <button class="gallery-lightbox-close" id="galleryLightboxClose" aria-label="Close image">&times;</button>
</div>
```

Grid CSS: the gallery-specific block in §23 (equal-size images, gap 18px, 2 columns below 1100px). Item and
lightbox CSS:

```css
.gallery-section { padding: 20px 0; background: var(--bg); }
.gallery-header { text-align: center; margin: 0 auto 40px; max-width: 700px; }
.gallery-subtitle { margin-left: auto; margin-right: auto; }
.gallery-item {
  margin: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 4 / 3;
  box-shadow: var(--shadow-card);
}
.gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
.gallery-item:hover img { transform: scale(1.08); }

.gallery-lightbox { position: fixed; inset: 0; display: none; align-items: center; justify-content: center; z-index: 600; }
.gallery-lightbox.is-open { display: flex; }
.gallery-lightbox-backdrop { position: absolute; inset: 0; background: var(--overlay-backdrop); }
/* The frame shrink-wraps the photo so it shows at its true aspect ratio. */
.gallery-lightbox-content {
  position: relative;
  z-index: 1;
  display: flex;
  width: fit-content;
  margin: 0;
  max-width: min(1100px, 92vw);
  max-height: 82vh;
  max-height: 82dvh;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.5);
}
.gallery-lightbox-content img { width: auto; height: auto; max-width: 100%; max-height: inherit; object-fit: contain; display: block; }
.gallery-lightbox-close {
  position: absolute; top: 16px; right: 20px; z-index: 2;
  width: 40px; height: 40px; border-radius: 999px; border: none;
  background: rgba(255, 255, 255, 0.9); color: var(--brand-dark);
  font-size: calc(26px * var(--type-scale)); line-height: 1; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
}
.gallery-lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 50px; height: 50px;
  border-radius: 50%;
  border: none;
  background: rgba(15, 23, 42, 0.75);
  color: #f9fafb;
  font-size: calc(36px * var(--type-scale));
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  user-select: none;
}
.gallery-lightbox-prev { left: 24px; }
.gallery-lightbox-next { right: 24px; }
.gallery-lightbox-nav:hover { background: rgba(255, 255, 255, 0.95); color: var(--brand-dark); }

@media (max-width: 768px) {
  /* Prev/next move to a row below the image. */
  .gallery-lightbox-content { max-height: 68vh; max-height: 68dvh; }
  .gallery-lightbox-nav {
    top: auto;
    bottom: max(24px, env(safe-area-inset-bottom));
    transform: none;
    width: 44px; height: 44px;
    font-size: calc(28px * var(--type-scale));
    left: 50%;
  }
  .gallery-lightbox-prev { transform: translateX(calc(-100% - 10px)); }
  .gallery-lightbox-next { transform: translateX(10px); }
}
```

Lightbox JS (creates the prev/next buttons itself; Escape and arrow keys work):

```javascript
// Gallery Lightbox
(function () {
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImage = document.getElementById("galleryLightboxImage");
  const closeBtn = document.getElementById("galleryLightboxClose");
  const backdrop = document.getElementById("galleryLightboxBackdrop");
  const galleryImages = document.querySelectorAll(".gallery-item img");

  if (!lightbox || !lightboxImage || galleryImages.length === 0) return;

  // Create prev and next buttons dynamically if not present
  let prevBtn = document.getElementById("galleryLightboxPrev");
  let nextBtn = document.getElementById("galleryLightboxNext");
  if (!prevBtn) {
    prevBtn = document.createElement("button");
    prevBtn.id = "galleryLightboxPrev";
    prevBtn.className = "gallery-lightbox-nav gallery-lightbox-prev";
    prevBtn.setAttribute("aria-label", "Previous image");
    prevBtn.innerHTML = "&lsaquo;";
    lightbox.appendChild(prevBtn);
  }
  if (!nextBtn) {
    nextBtn = document.createElement("button");
    nextBtn.id = "galleryLightboxNext";
    nextBtn.className = "gallery-lightbox-nav gallery-lightbox-next";
    nextBtn.setAttribute("aria-label", "Next image");
    nextBtn.innerHTML = "&rsaquo;";
    lightbox.appendChild(nextBtn);
  }

  let currentIdx = -1;

  function openLightbox(index) {
    currentIdx = index;
    const img = galleryImages[currentIdx];
    if (img) {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt || "Enlarged gallery image";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
    currentIdx = -1;
  }

  function showPrev() {
    if (currentIdx > 0) {
      openLightbox(currentIdx - 1);
    } else {
      openLightbox(galleryImages.length - 1);
    }
  }

  function showNext() {
    if (currentIdx < galleryImages.length - 1) {
      openLightbox(currentIdx + 1);
    } else {
      openLightbox(0);
    }
  }

  galleryImages.forEach((img, idx) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => openLightbox(idx));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); showPrev(); });
  if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); showNext(); });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      showPrev();
    } else if (event.key === "ArrowRight") {
      showNext();
    }
  });
})();
```

### A.9 FAQ (default design, §39)

```html
<section class="faq-section" id="faq">
  <div class="container faq-layout">
    <div class="faq-header">
      <span class="section-kicker">Helpful answers</span>
      <h2 class="faq-title">Frequently Asked Questions</h2>
      <p class="faq-subtitle">Answers to the questions patients ask most before their first visit.</p>
    </div>

    <div class="faq-list">
      <div class="faq-item is-active">
        <button type="button" class="faq-question" aria-expanded="true">
          <span>What [specialty] conditions do you treat?</span>
          <i class="fa-solid fa-chevron-down faq-icon" aria-hidden="true"></i>
        </button>
        <div class="faq-answer">
          <div class="faq-answer-inner">
            <p>[Name the main conditions this doctor treats.]</p>
          </div>
        </div>
      </div>

      <div class="faq-item">
        <button type="button" class="faq-question" aria-expanded="false">
          <span>Do I need a referral to book a consultation?</span>
          <i class="fa-solid fa-chevron-down faq-icon" aria-hidden="true"></i>
        </button>
        <div class="faq-answer">
          <div class="faq-answer-inner">
            <p>No referral is required. You can book a clinic visit or an online consultation directly through this website, and we'll guide you on any further steps after your first appointment.</p>
          </div>
        </div>
      </div>

      <div class="faq-item">
        <button type="button" class="faq-question" aria-expanded="false">
          <span>What should I bring to my first appointment?</span>
          <i class="fa-solid fa-chevron-down faq-icon" aria-hidden="true"></i>
        </button>
        <div class="faq-answer">
          <div class="faq-answer-inner">
            <p>[The reports, scans or prescriptions relevant to this specialty], a valid ID, and a list of medicines you're currently taking.</p>
          </div>
        </div>
      </div>

      <div class="faq-item">
        <button type="button" class="faq-question" aria-expanded="false">
          <span>Do you offer online consultations?</span>
          <i class="fa-solid fa-chevron-down faq-icon" aria-hidden="true"></i>
        </button>
        <div class="faq-answer">
          <div class="faq-answer-inner">
            <p>Yes. Online consultations are available for follow-ups, report reviews, and initial assessments. Select "Online Consultation" when booking your appointment.</p>
          </div>
        </div>
      </div>

      <div class="faq-item">
        <button type="button" class="faq-question" aria-expanded="false">
          <span>Is emergency care available?</span>
          <i class="fa-solid fa-chevron-down faq-icon" aria-hidden="true"></i>
        </button>
        <div class="faq-answer">
          <div class="faq-answer-inner">
            <p>[Name the urgent warning signs for this specialty]: please go to the nearest emergency room immediately. For non-emergency concerns, book the earliest available slot.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

```css
/* ============================================================
   FAQ SECTION — universal .faq-* classes, gallery(--bg) ↔ FAQ(--bg-3)
   alternation (alternating branded section bands). Accordion state
   is class-driven (.faq-item.is-active); JS below only toggles it.
   ============================================================ */
.faq-section {
  padding: 20px 0;
  background: var(--bg-3);
  background-image: radial-gradient(circle, rgba(15, 23, 42, 0.12) 1px, transparent 1px); /* FAQ dotted background */
  background-size: 18px 18px;
}

.faq-layout {
  display: grid;
  grid-template-columns: minmax(0, 960px);
  justify-content: center;
  gap: 20px;
}

.faq-header {
  text-align: left;
}

.faq-title {
  font-size: var(--type-section-title);
  font-weight: 800;
  color: var(--brand-dark);
  margin: 10px 0 12px;
  letter-spacing: -0.02em;
}

.faq-subtitle {
  font-size: calc(18px * var(--type-scale));
  color: var(--muted);
  max-width: 640px;
  margin: 0;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-item {
  background: var(--surface);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  min-width: 0;
  height: auto !important;
  min-height: fit-content;
  max-width: 100%;
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.faq-item.is-active {
  border-color: var(--brand);
  box-shadow: 0 4px 16px rgba(8, 18, 32, 0.08);
}

.faq-question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 18px 22px;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  font-size: var(--type-faq-question);
  font-weight: 700;
  color: var(--text);
  overflow-wrap: break-word;
  word-break: break-word;
  white-space: normal;
}

.faq-question span {
  min-width: 0;
  flex: 1;
}

.faq-icon {
  flex-shrink: 0;
  color: var(--brand);
  background: var(--brand-light);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: calc(14px * var(--type-scale));
  transition: transform 0.25s ease, background 0.2s ease, color 0.2s ease;
}

.faq-item.is-active .faq-icon {
  transform: rotate(180deg);
  background: var(--brand);
  color: #fff;
}

.faq-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.25s ease;
}

.faq-item.is-active .faq-answer {
  grid-template-rows: 1fr;
}

.faq-answer-inner {
  min-height: 0;
  overflow: hidden;
}

.faq-answer-inner > p {
  min-width: 0;
  margin: 0;
  padding: 0 22px 20px;
  font-size: calc(18px * var(--type-scale));
  line-height: 1.6;
  color: var(--muted);
  overflow-wrap: break-word;
  word-break: break-word;
  white-space: normal;
}

@media (max-width: 900px) {
  .faq-question {
    padding: 16px 18px;
    font-size: var(--type-faq-question);
  }

  .faq-answer-inner > p {
    padding: 0 18px 18px;
    font-size: calc(18px * var(--type-scale));
  }
}

@media (max-width: 480px) {
  .faq-question {
    gap: 10px;
    padding: 14px;
  }

  .faq-icon {
    width: 28px;
    height: 28px;
    font-size: calc(12px * var(--type-scale));
  }

  .faq-answer-inner > p {
    padding: 0 14px 16px;
  }
}

```

The JS is the FAQ accordion block in A.13.

### A.10 Booking modal and Patient Consent panel (§11, §25, §37)

This markup matches the ids and hooks the booking JavaScript reads (Appendix A.18). Don't rename them.

```html
<div class="booking-modal" id="bookingModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Book an appointment">
  <div class="booking-modal-backdrop" id="bookingModalBackdrop"></div>
  <div class="booking-modal-dialog" role="document">
    <div class="booking-modal-header">
      <button class="booking-modal-close" id="bookingModalClose" aria-label="Close booking form">&times;</button>

      <div class="booking-modal-tabs" role="tablist" aria-label="Appointment type">
        <button type="button" class="booking-tab is-active" id="clinicVisitTab" role="tab" aria-selected="true" data-ga-event="clinic_visit_tab_click">Clinic Visit</button>
        <button type="button" class="booking-tab" id="onlineConsultTab" role="tab" aria-selected="false" data-ga-event="online_consult_tab_click" aria-describedby="onlineConsultTip">Online Consultation<span class="booking-tab-info" id="onlineConsultInfo" aria-hidden="true"><i class="fa-solid fa-circle-info"></i></span></button>
      </div>
      <div class="booking-tab-tip" id="onlineConsultTip" role="tooltip" hidden>Online consultations are governed by the Telemedicine Practice Guidelines, 2020. They are not for emergencies, and the doctor may advise an in-person visit where an examination is needed.</div>
    </div>

    <form id="bookingForm" class="booking-form" novalidate data-userid="[doctor user id]" data-address="[Address]" data-clinicname="[Clinic Name]" data-pincode="[Pincode]" data-state="[State]" data-district="[District]" data-city="[City]">
      <div class="booking-form-row">
        <div class="booking-field">
          <label for="fullName">Full Name</label>
          <input type="text" id="fullName" name="fullName" placeholder="Enter Your Full Name" required />
          <p class="booking-error" data-error-for="fullName"></p>
        </div>
        <div class="booking-field">
          <label for="phone">Phone</label>
          <input type="tel" id="phone" name="phone" placeholder="Enter mobile number" autocomplete="tel" required />
          <p class="booking-error" data-error-for="phone"></p>
        </div>
      </div>

      <div class="booking-form-row">
        <div class="booking-field">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" placeholder="your@email.com" required />
          <p class="booking-error" data-error-for="email"></p>
        </div>
        <div class="booking-field booking-field--date">
          <label for="preferredDateText">Preferred Date</label>
          <div class="booking-datepicker" id="preferredDateField">
            <div class="booking-input-with-icon">
              <input type="text" id="preferredDateText" class="booking-date-display" placeholder="Select a date" readonly autocomplete="off" />
              <i class="fa-solid fa-calendar-days booking-date-icon" aria-hidden="true"></i>
            </div>
            <input type="hidden" id="preferredDate" name="preferredDate" />
            <div class="booking-calendar" id="preferredDateCalendar" hidden>
              <div class="booking-calendar-header">
                <button type="button" class="booking-calendar-nav" data-cal-prev aria-label="Previous month"><i class="fa-solid fa-chevron-left"></i></button>
                <span class="booking-calendar-title" data-cal-title></span>
                <button type="button" class="booking-calendar-nav" data-cal-next aria-label="Next month"><i class="fa-solid fa-chevron-right"></i></button>
              </div>
              <div class="booking-calendar-weekdays">
                <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
              </div>
              <div class="booking-calendar-grid" data-cal-grid></div>
            </div>
          </div>
          <p class="booking-error" data-error-for="preferredDate"></p>
        </div>
      </div>

      <div class="booking-form-row">
        <div class="booking-field">
          <label for="preferredTime">Preferred Time</label>
          <div class="booking-select-wrap">
            <select id="preferredTime" name="preferredTime" required>
              <option value="">Select Time Slot</option>
            </select>
            <i class="fa-solid fa-chevron-down booking-select-icon" aria-hidden="true"></i>
          </div>
          <p class="booking-error" data-error-for="preferredTime"></p>
        </div>
      </div>

      <div class="booking-field">
        <label for="reason">Reason For Visit</label>
        <textarea id="reason" name="reason" rows="3" placeholder="Please describe your symptoms or reason for consultation..." required></textarea>
        <p class="booking-error" data-error-for="reason"></p>
      </div>

      <div class="booking-field booking-field--file">
        <label for="report">Upload Report</label>
        <div class="booking-upload-row">
          <label class="booking-upload-btn" for="report" data-ga-event="upload_report_click">Upload</label>
          <input type="file" id="report" name="report" accept=".jpg,.jpeg,.png,.pdf,image/*,application/pdf" />
          <span class="booking-upload-help">(JPEG, PNG, PDF file formats supported)</span>
        </div>
        <div class="booking-file-preview" id="filePreview"></div>
        <p class="booking-error" data-error-for="report"></p>
      </div>

      <div class="booking-field booking-consent-field">
        <input type="checkbox" id="consentCheckbox" name="consentCheckbox" required />
        <label for="consentCheckbox">I agree to the Privacy Policy and consent to Dr. [Doctor Name] and DigiDr using my details to provide my consultation. I can withdraw consent or request data deletion at info@digidr.app.</label>
      </div>
      <p class="booking-error" data-error-for="consentCheckbox"></p>

      <button type="submit" id="submitBtn" class="booking-submit-btn" disabled>Book Appointment</button>

      <div class="booking-loader" id="bookingLoader" aria-hidden="true">
        <div class="loader-spinner"></div>
        <p>Booking your appointment...</p>
      </div>
    </form>
  </div>
</div>

<!-- Patient Consent & Data Privacy panel (§37) -->
<div class="booking-modal consent-modal" id="consentModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="consentModalTitle">
  <div class="booking-modal-backdrop" id="consentModalBackdrop"></div>
  <div class="booking-modal-dialog consent-modal-dialog" role="document">
    <div class="booking-modal-header consent-modal-header">
      <button class="booking-modal-close" id="consentModalClose" aria-label="Close consent notice">&times;</button>
      <h2 class="consent-modal-title" id="consentModalTitle">Patient Consent &amp; Data Privacy</h2>
    </div>

    <div class="consent-modal-body">
      <p>By submitting this form, I consent to <strong>digidr.app</strong> collecting and processing the personal and health information provided by me, including my <strong>name, phone number, email address, appointment details, symptoms/reason for consultation, and uploaded medical reports</strong>, for scheduling, managing, and facilitating my consultation with the doctor.</p>

      <h3>How we protect your information</h3>
      <ul>
        <li>Your personal and health information will be <strong>kept secure and confidential</strong> using appropriate safeguards.</li>
        <li>Your information will <strong>not be sold or shared for marketing or unrelated purposes</strong>.</li>
        <li>Information may be shared only where necessary to facilitate the requested healthcare service, with my authorisation, or where required or permitted by applicable law.</li>
        <li>Medical reports and health information will be handled only for legitimate healthcare and related service purposes.</li>
      </ul>

      <h3>Your rights</h3>
      <p>Subject to applicable law and necessary medical-record retention requirements, you may request <strong>access, correction, deletion, or withdrawal of consent</strong> regarding your personal information.</p>

      <h3>Questions or Complaints</h3>
      <p>For any privacy concern, complaint, or request relating to your personal data, you may contact:</p>
      <p class="consent-contact"><strong>Compliance Officer &ndash; DigiDr.app</strong><br /><strong>Email:</strong> <a href="mailto:info@digidr.app">info@digidr.app</a></p>

      <p>By clicking on I Agree button, I confirm that I have <strong>read and understood this consent notice and agree to the processing of my information for the purposes stated above.</strong></p>

      <p class="consent-modal-links"><a href="privacy-policy.html">Privacy Policy</a> | <a href="terms-of-service.html">Terms &amp; Conditions</a></p>
    </div>

    <div class="consent-modal-footer" id="consentModalFooter">
      <p class="consent-scroll-hint" id="consentScrollHint"><i class="fa-solid fa-arrow-down" aria-hidden="true"></i> Please read the full notice to continue</p>
      <button type="button" class="booking-submit-btn consent-agree-btn" id="consentAgreeBtn" disabled>
        <span class="consent-agree-label" id="consentAgreeLabel">I Agree</span>
      </button>
    </div>
  </div>
</div>
```

Booking modal CSS. Primary actions (Submit, I Agree) use the solid `--button` fill; tabs, the
upload button and the close button are neutral or outline (§37). Form controls render at 13.68px. Submit
and Upload render at 15.39px (§11). The §25 intl-tel-input overrides are included.

```css
/* Booking modal shell (also used by the consent panel) */
.booking-modal { position: fixed; inset: 0; display: none; align-items: center; justify-content: center; z-index: 700; padding: 20px; }
.booking-modal.is-open { display: flex; }
.booking-modal-backdrop { position: absolute; inset: 0; background: var(--overlay-backdrop); }
.booking-modal-dialog {
  position: relative;
  z-index: 1;
  background: var(--surface);
  border-radius: 20px;
  width: min(600px, 96vw);
  max-height: 90vh;
  max-height: 90dvh;
  overflow-y: auto;
  overflow-x: hidden;
  box-shadow: 0 24px 80px rgba(10, 25, 45, 0.35);
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.booking-modal-dialog::-webkit-scrollbar { display: none; }

/* Sticky header: close button + tabs stay pinned while the form scrolls */
.booking-modal-header {
  position: sticky; top: 0; z-index: 5;
  background: var(--surface);
  margin-bottom: 20px;
  padding: 20px 32px 0;
  border-bottom: 2px solid var(--border);
}
.booking-modal-close {
  position: absolute; top: 12px; right: 20px;
  min-width: 44px; min-height: 44px;
  background: none; border: none; font-size: calc(28px * var(--type-scale)); line-height: 1;
  cursor: pointer; color: var(--muted);
}
.booking-modal-close:hover { color: var(--text); }

.booking-modal-tabs { display: flex; gap: 8px; margin-bottom: -2px; }
.booking-tab {
  position: relative;
  background: none; border: none; padding: 10px 20px;
  font-family: inherit; font-size: calc(16px * var(--type-scale)); font-weight: 600; color: var(--muted); cursor: pointer;
  border-bottom: 3px solid transparent; margin-bottom: -2px;
}
.booking-tab.is-active { color: var(--brand-dark); border-bottom-color: var(--brand-dark); }

/* Online-consultation info icon + tooltip (hover on desktop, focus, tap on touch) */
.booking-tab-info {
  display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; margin-left: 4px; vertical-align: middle;
  font-size: calc(16px * var(--type-scale)); color: inherit; opacity: 0.75; cursor: help; border-radius: 50%;
}
.booking-tab-info:hover, .booking-tab-info.is-open { opacity: 1; }
.booking-tab-tip {
  position: absolute; top: calc(100% + 8px); left: 16px; right: 16px; z-index: 6;
  padding: 12px 14px; border-radius: 10px;
  background: #0f172a; color: #fff; font-size: calc(16px * var(--type-scale)); line-height: 1.5; text-align: left;
  box-shadow: 0 8px 24px rgba(10, 25, 45, 0.25);
  overflow-wrap: break-word; word-break: break-word; white-space: normal; min-width: 0; max-width: 100%;
}
.booking-tab-tip[hidden] { display: none; }

.booking-form { display: flex; flex-direction: column; gap: 12px; padding: 0 32px 32px; }
.booking-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.booking-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.booking-field label { font-size: calc(16px * var(--type-scale)); font-weight: 600; color: var(--brand-dark); }
.booking-field input, .booking-field select, .booking-field textarea {
  width: 100%; padding: 11px 14px; border: 1.5px solid var(--border);
  border-radius: 10px; font-size: calc(16px * var(--type-scale)); font-family: inherit; color: var(--text); background: var(--surface);
  outline: none;
}
.booking-field input:focus, .booking-field select:focus, .booking-field textarea:focus {
  border-color: var(--brand); box-shadow: 0 0 0 3px var(--brand-light);
}
.booking-field textarea { resize: vertical; }
.booking-error { margin: 0; font-size: calc(16px * var(--type-scale)); color: #dc2626; }
.booking-error:empty { display: none; }

.booking-select-wrap { position: relative; }
.booking-select-wrap select { appearance: none; padding-right: 36px; }
.booking-select-icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: var(--muted); pointer-events: none; font-size: calc(16px * var(--type-scale)); }

/* Phone field — intl-tel-input (§25, §26 gotchas 1 and 3) */
.iti { display: block; width: 100%; --iti-border-color: var(--border); --iti-country-selector-bg: var(--surface); }
.iti__country-selector { border-radius: 10px; max-width: none; }
.iti__selected-dial-code { font-size: calc(16px * var(--type-scale)); color: var(--text); }
.iti__dial-code { font-size: calc(15px * var(--type-scale)); }
.booking-field .iti__search-input { padding-left: calc(1em + 24px); padding-right: 14px; padding-top: 8px; padding-bottom: 8px; }
.booking-field .iti__tel-input.is-invalid { border-color: #dc2626; box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15); }

/* Date picker */
.booking-datepicker { position: relative; }
.booking-input-with-icon { position: relative; }
.booking-date-display { cursor: pointer; }
.booking-field input.booking-date-display { padding-right: 40px; }
.booking-date-icon { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); color: var(--muted); pointer-events: none; font-size: calc(16px * var(--type-scale)); }
.booking-calendar {
  position: absolute; top: calc(100% + 8px); left: 0; right: 0; z-index: 50;
  background: var(--surface);
  border: 1px solid var(--border-light);
  border-radius: 14px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.16);
  padding: 14px;
  min-width: 280px;
}
.booking-calendar[hidden] { display: none; }
.booking-calendar-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.booking-calendar-title { font-size: calc(16px * var(--type-scale)); font-weight: 600; color: var(--text); }
.booking-calendar-nav {
  width: 30px; height: 30px; border-radius: 50%; border: none;
  background: var(--bg-2); color: var(--brand-dark);
  display: inline-flex; align-items: center; justify-content: center;
  font-family: inherit; font-size: calc(16px * var(--type-scale)); cursor: pointer;
}
.booking-calendar-weekdays { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); text-align: center; font-size: calc(16px * var(--type-scale)); font-weight: 600; color: var(--muted); margin-bottom: 4px; }
.booking-calendar-weekdays span { padding: 4px 0; }
.booking-calendar-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; }
.booking-calendar-day {
  width: 100%; min-width: 0; aspect-ratio: 1 / 1;
  border: none; background: transparent; border-radius: 50%;
  font-family: inherit; font-size: calc(16px * var(--type-scale)); color: var(--text); cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
}
.booking-calendar-day--empty { cursor: default; }
.booking-calendar-day:not(.is-disabled):not(.booking-calendar-day--empty):hover { background: var(--bg-2); }
.booking-calendar-day.is-today { border: 1.5px solid var(--brand-dark); font-weight: 700; color: var(--brand-dark); }
.booking-calendar-day.is-selected { background: var(--accent); color: #ffffff; font-weight: 700; }
.booking-calendar-day.is-disabled { color: #9ca3af; cursor: not-allowed; }

/* Upload: outline button (secondary control, §37), preview filled in by the booking JS */
.booking-field--file .booking-upload-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
/* The upload button is a <label>, so it needs .booking-field in its selector to beat
   `.booking-field label { font-size: calc(16px * var(--type-scale)) }` above (specificity, §26). */
.booking-field .booking-upload-btn {
  flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center;
  padding: 9px 18px; border-radius: var(--radius-pill);
  background: var(--surface); border: 1.5px solid var(--brand-dark); color: var(--brand-dark) !important;
  font-family: inherit; font-size: calc(18px * var(--type-scale)); font-weight: 600; cursor: pointer;
}
.booking-field .booking-upload-btn:hover { background: var(--brand-light); }
.booking-field--file input[type="file"] { display: none; }
.booking-upload-help { font-size: calc(16px * var(--type-scale)); color: var(--muted); }
.booking-file-preview { display: block; width: 100%; margin-top: 8px; }
.booking-file-preview .preview-container {
  display: flex; align-items: flex-start; gap: 12px;
  padding: 12px; width: 100%;
  background: var(--surface-2); border: 1px solid var(--border); border-radius: 10px;
}
.booking-file-preview .preview-image { width: 70px; height: 70px; object-fit: cover; border-radius: 6px; flex-shrink: 0; }
.booking-file-preview .preview-pdf {
  width: 70px; height: 70px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: #fee2e2; border-radius: 6px; color: #dc2626; font-size: calc(28px * var(--type-scale));
}
.booking-file-preview .preview-info { display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 0; }
.booking-file-preview .preview-name { margin: 0; font-size: calc(16px * var(--type-scale)); font-weight: 500; color: var(--text); word-break: break-word; line-height: 1.3; }
.booking-file-preview .preview-size { margin: 0; font-size: calc(16px * var(--type-scale)); color: var(--muted); }

.booking-consent-field { display: flex !important; flex-direction: row !important; align-items: center; gap: 10px; }
.booking-consent-field input[type="checkbox"] { width: 18px; height: 18px; flex-shrink: 0; accent-color: var(--brand-dark); cursor: pointer; }
.booking-consent-field label { font-size: calc(16px * var(--type-scale)); font-weight: 500; color: var(--text); cursor: pointer; max-width: none; }

/* The primary action uses the body-size label (§11, §15). */
.booking-submit-btn {
  width: 100%; padding: 14px; border: none; border-radius: var(--radius-pill);
  background: var(--button);
  font-family: inherit; color: #ffffff; font-size: calc(18px * var(--type-scale)); font-weight: 700;
  cursor: pointer; transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.booking-submit-btn:hover:not([disabled]) { background: var(--button-hover); transform: translateY(-2px); box-shadow: var(--shadow-accent); }
.booking-submit-btn[disabled] { background: hsl(218, 12%, 70%); cursor: not-allowed; }

.booking-loader {
  display: none; position: fixed; inset: 0; z-index: 20;
  background: rgba(255, 255, 255, 0.96);
  flex-direction: column; align-items: center; justify-content: center; gap: 16px;
}
.booking-loader[aria-hidden="false"] { display: flex; }
.booking-loader p { margin: 0; font-size: calc(16px * var(--type-scale)); color: var(--brand-dark); font-weight: 600; }
.loader-spinner {
  width: 46px; height: 46px; border-radius: 50%;
  border: 4px solid var(--border); border-top: 4px solid var(--accent);
  animation: booking-spin 0.8s linear infinite;
}
@keyframes booking-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

@media (max-width: 640px) {
  .booking-form-row { grid-template-columns: 1fr; }
  .booking-modal-header { margin-bottom: 16px; padding: 6px 18px 0; }
  .booking-form { padding: 0 18px 24px; }
  /* The close button gets its own row above the tabs so it never crowds the info icon */
  .booking-modal-close { position: static; display: block; margin: 0 -8px 0 auto; width: 44px; height: 40px; }
  .booking-tab { padding: 10px 12px; }
}
```

Consent panel CSS (it reuses the `.booking-modal` shell above):

```css
/* ============================================================
   PATIENT CONSENT MODAL
   Reuses the .booking-modal shell; swapped in when the consent
   checkbox is clicked and swapped back out on close / "I Agree".
   Fonts inherit from the page; colours follow this microsite's
   existing booking-modal palette.
   ============================================================ */
.consent-modal-header { padding: 20px 32px 16px; margin-bottom: 0; }
.consent-modal-title {
  font-family: inherit; font-size: calc(26px * var(--type-scale)); font-weight: 700; line-height: 1.3;
  color: var(--brand-dark); margin: 0; padding-right: 44px;
  overflow-wrap: break-word; word-break: break-word; white-space: normal;
}

.consent-modal-body { padding: 20px 32px 8px; min-width: 0; }
.consent-modal-body p,
.consent-modal-body li {
  font-size: calc(18px * var(--type-scale)); line-height: 1.6; margin: 0 0 14px;
  overflow-wrap: break-word; word-break: break-word; white-space: normal;
}
.consent-modal-body h3 {
  font-family: inherit; font-size: calc(20px * var(--type-scale)); font-weight: 700; line-height: 1.35;
  color: var(--brand-dark); margin: 22px 0 10px;
  overflow-wrap: break-word; word-break: break-word; white-space: normal;
}
.consent-modal-body ul { margin: 0 0 14px; padding-left: 22px; }
.consent-modal-body li { margin-bottom: 8px; }
.consent-modal-body strong { color: var(--brand-dark); }
.consent-contact {
  background: rgba(0, 0, 0, 0.04); border-radius: 10px; padding: 14px 16px;
}
.consent-modal-links { font-style: italic; }
.consent-modal-links a {
  font-size: calc(18px * var(--type-scale)); color: var(--accent);
  text-decoration: underline; text-underline-offset: 2px;
}

/* Sticky action bar. Background inherits so tinted dialogs stay correct. */
.consent-modal-footer {
  position: sticky; bottom: 0; z-index: 5;
  background: inherit;
  padding: 16px 32px 24px;
  border-top: 1.5px solid rgba(0, 0, 0, 0.10);
  border-radius: 0 0 var(--radius-xl) var(--radius-xl);
}

/* Agree button is gated on reading: disabled until the notice is scrolled
   through. The label always reads "I Agree"; the hint above carries the
   instruction. */
.consent-agree-btn { width: 100%; margin-top: 0 !important; }
.consent-agree-btn span { color: #ffffff; }
.consent-agree-btn[disabled] { opacity: 0.55; cursor: not-allowed; }
.consent-agree-btn[disabled] span { color: #ffffff; }

.consent-scroll-hint {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  margin: 0 0 10px; font-size: calc(16px * var(--type-scale)); font-weight: 600; line-height: 1.4;
  color: var(--accent); text-align: center; min-width: 0;
  overflow-wrap: break-word; word-break: break-word; white-space: normal;
}
.consent-scroll-hint i { flex-shrink: 0; animation: consentBounce 1.4s ease-in-out infinite; }
.consent-modal-footer.is-read .consent-scroll-hint { display: none; }

@keyframes consentBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(4px); }
}
@media (prefers-reduced-motion: reduce) {
  .consent-scroll-hint i { animation: none; }
}

@media (max-width: 640px) {
  .consent-modal-header { padding: 16px 18px 12px; }
  .consent-modal-title { font-size: calc(22px * var(--type-scale)); padding-right: 40px; }
  .consent-modal-body { padding: 16px 18px 8px; }
  .consent-modal-body p, .consent-modal-body li { font-size: calc(18px * var(--type-scale)); }
  .consent-modal-body h3 { font-size: calc(19px * var(--type-scale)); }
  .consent-modal-body ul { padding-left: 20px; }
  .consent-modal-footer { padding: 14px 18px 20px; }
  .consent-scroll-hint { font-size: calc(15px * var(--type-scale)); }
}
```

The JavaScript for the modal, tabs, availability, slots, upload preview, validation, submit, the
consent panel and the tooltip is the booking-modal IIFE in Appendix A.18 (C). The
confirmation popup is built by that code's `showPopup()` with inline styles, so it needs no CSS.

### A.11 Footer (§12, §36, §44)

Adapt this populated example to the site’s footer design, then reuse that footer across all pages. On secondary source pages, use `index.html#about` and equivalent home anchors, and link the brand to `index.html`. Include Research, Gallery and FAQ only when their sections are present on the same profile.

```html
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand-col">
      <a href="#home" class="brand">
        <span class="avatar">
          <img src="assets/[doctor-photo].jpg" alt="Dr. [Doctor Name]" />
        </span>
        <span class="brand-text">
          <span class="brand-name">Dr. [Doctor Name]</span>
          <span class="brand-role">[Specialty]</span>
        </span>
      </a>
      <p class="footer-tagline">[One-line tagline for the practice.]</p>
      <div class="footer-social-wrap">
        <span class="footer-social-label">Follow me on:</span>
        <div class="footer-social">
          <a href="[facebook-profile-url]" aria-label="Facebook Profile" target="_blank" rel="noopener noreferrer" data-ga-event="footer_social_link_click" data-ga-label="Facebook Profile"><i class="fa-brands fa-facebook"></i></a>
          <a href="[facebook-page-url]" aria-label="Facebook Page" target="_blank" rel="noopener noreferrer" data-ga-event="footer_social_link_click" data-ga-label="Facebook Page"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="[instagram-url]" aria-label="Instagram" target="_blank" rel="noopener noreferrer" data-ga-event="footer_social_link_click" data-ga-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="[x-url]" aria-label="X" target="_blank" rel="noopener noreferrer" data-ga-event="footer_social_link_click" data-ga-label="X"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="[linkedin-url]" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" data-ga-event="footer_social_link_click" data-ga-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
          <a href="[website-url]" aria-label="Website" target="_blank" rel="noopener noreferrer" data-ga-event="footer_social_link_click" data-ga-label="Website"><i class="fa-solid fa-globe"></i></a>
          <a href="https://wa.me/91[whatsapp-number]" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" data-ga-event="footer_social_link_click" data-ga-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
          <a href="[youtube-url]" aria-label="YouTube" target="_blank" rel="noopener noreferrer" data-ga-event="footer_social_link_click" data-ga-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
        </div>
      </div>
    </div>

    <div class="footer-right-col">
      <div class="footer-links-group">
        <h4>Quick Links</h4>
        <nav class="footer-nav" aria-label="Quick links">
          <a href="#about" data-ga-event="footer_nav_link_click" data-ga-label="About">About</a>
          <a href="#services" data-ga-event="footer_nav_link_click" data-ga-label="Services">Services</a>
          <a href="#contact-us" data-ga-event="footer_nav_link_click" data-ga-label="Contact">Contact</a>
          <!-- Render only with a titled publication on this doctor's home page. -->
          <a href="#research-papers" data-ga-event="footer_nav_link_click" data-ga-label="Research">Research</a>
          <a href="#gallery" data-ga-event="footer_nav_link_click" data-ga-label="Gallery">Gallery</a>
        </nav>
      </div>

      <div class="footer-links-group">
        <h4>Legal</h4>
        <nav class="footer-nav" aria-label="Legal">
          <a href="privacy-policy.html" data-ga-event="footer_nav_link_click" data-ga-label="Privacy Policy">Privacy Policy</a>
          <a href="terms-of-service.html" data-ga-event="footer_nav_link_click" data-ga-label="Terms of Service">Terms of Service</a>
        </nav>
      </div>

      <div class="footer-visitor-badge" role="status">
        <i class="fa-solid fa-users footer-visitor-badge-icon" aria-hidden="true"></i>
        <span class="footer-visitor-badge-label">No. of Visitor:</span>
        <strong class="footer-visitor-badge-count" id="visitorCount">0</strong>
      </div>
    </div>
  </div>

  <div class="footer-bottom-row">
    <p>&copy; 2026 Dr. [Doctor Name]. <span class="footer-rights">All rights reserved.</span></p>
  </div>
  <p class="footer-disclaimer">Information, not advice. Content on this site is for general public awareness. It is not medical advice, does not create a doctor–patient relationship and does not replace a consultation.<br>In an emergency, call 112 or go to the nearest hospital.</p>
</footer>
```

The `#visitorCount` number is filled by the §44 script. Footer CSS (dark brand footer; invert the
light-on-dark colours if the footer background is light):

```css
.site-footer { background: var(--brand-dark); color: rgba(255, 255, 255, 0.88); padding: 32px 0 0; border-top: 4px solid var(--accent); }

.footer-inner {
  max-width: 760px;
  margin: 0 auto;
  padding: 0 24px 28px;
  display: grid;
  /* minmax(0, …) lets a long doctor name wrap instead of pushing the column off-screen */
  grid-template-columns: minmax(0, max-content) minmax(0, max-content);
  justify-content: space-between;
  gap: 36px;
  align-items: start;
}

.footer-brand-col { display: flex; flex-direction: column; align-items: flex-start; text-align: left; gap: 14px; min-width: 0; }
.site-footer .brand { display: flex; align-items: center; gap: 12px; }
.site-footer .brand .brand-name { color: #ffffff; }
.site-footer .brand .brand-role { color: rgba(255, 255, 255, 0.82); }
.site-footer .brand .avatar { border-color: var(--accent); }
.footer-tagline { font-size: calc(18px * var(--type-scale)); color: rgba(255, 255, 255, 0.85); margin: 0; max-width: 340px; line-height: 1.4; }

.footer-social-wrap { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; min-width: 0; }
.footer-social-label { font-size: calc(18px * var(--type-scale)); font-weight: 600; color: rgba(255, 255, 255, 0.85); }
.footer-social { display: flex; flex-wrap: wrap; justify-content: flex-start; gap: 8px; max-width: 344px; min-width: 0; }
.footer-social a {
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: hsla(0, 0%, 100%, 0.09);
  border: 1px solid hsla(0, 0%, 100%, 0.16);
  color: #fff;
  transition: background 0.25s ease, border-color 0.25s ease;
}
.footer-social a i { color: #ffffff; }
.footer-social a:hover { background: var(--accent); border-color: var(--accent); }

.footer-right-col { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%; min-width: 0; }
.footer-links-group { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; width: 100%; min-width: 0; }
.footer-links-group h4 {
  font-size: calc(20px * var(--type-scale));
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
}
.footer-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; max-width: 100%; min-width: 0; }
.footer-nav a { text-decoration: none; font-size: calc(18px * var(--type-scale)); color: rgba(255, 255, 255, 0.85); }
.footer-nav a:hover { color: #ffffff; text-decoration: underline; }

/* Visitor badge (§44) — static markup, the count comes from the API */
.footer-visitor-badge {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 6px;
  padding: 10px 18px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.28);
  font-size: calc(18px * var(--type-scale));
  line-height: 1.4;
  max-width: 100%;
  color: #ffffff !important;
}
.footer-visitor-badge i,
.footer-visitor-badge .footer-visitor-badge-icon { font-size: calc(16px * var(--type-scale)); color: #ffffff !important; }
.footer-visitor-badge span,
.footer-visitor-badge .footer-visitor-badge-label { color: #f1f5f9 !important; font-weight: 500; }
.footer-visitor-badge .footer-visitor-badge-count { font-weight: 700; color: #ffffff !important; font-variant-numeric: tabular-nums; }

.footer-bottom-row { border-top: 1px solid hsla(0, 0%, 100%, 0.14); text-align: center; padding: 14px 24px; }
.footer-bottom-row p { font-size: calc(18px * var(--type-scale)); color: rgba(255, 255, 255, 0.8); margin: 0; }
/* The global reset's span { color } rule beats inherited colour (§26 gotcha 2). */
.footer-bottom-row p .footer-rights { color: inherit; }

/* Keep the disclaimer at 11.97px, including nested links. */
footer .footer-disclaimer {
  position: relative;
  display: block;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 12px 24px 16px;
  box-sizing: border-box;
  text-align: center;
  font-size: calc(14px * var(--type-scale)) !important;
  line-height: 1.5;
  color: inherit;
  overflow-wrap: break-word;
  word-break: break-word;
  white-space: normal;
}

footer .footer-disclaimer :is(p, a, li, span, strong, em, small) {
  font-size: calc(14px * var(--type-scale)) !important;
  line-height: 1.5;
}

@media (max-width: 1100px) {
  .footer-inner { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .footer-inner { grid-template-columns: 1fr; justify-items: start; }
  .footer-social { display: grid; grid-template-columns: repeat(4, 36px); gap: 8px; }
  .footer-rights { display: block; margin-top: 2px; }
}
```

### A.12 Legal pages (§41)

Body of `privacy-policy.html` (`terms-of-service.html` has the same shell with the §41.2 text).
The pages have no site header; the article opens with the Back link.

```html
<body data-micrositeid="microsite-<specialty>-<n>-<gender>" data-slug="{{slug}}">
  <main class="legal-page">
    <section class="blog-detail-section legal-section">
      <div class="container">
        <article class="blog-detail-article legal-article">
          <a href="index.html" class="blog-detail-back-link">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
            Back to Home
          </a>

          <p class="blog-detail-meta legal-meta">Legal Information</p>
          <h1 class="blog-detail-title legal-title">Privacy Policy</h1>
          <p class="legal-lead">We respect patient privacy and handle personal information with care, transparency, and appropriate safeguards.</p>
          <p class="legal-effective-date"><strong>Effective Date:</strong> [Insert Date]</p>

          <div class="blog-detail-content">
            <p>This Privacy Policy explains how personal information is collected, used, stored, and protected when you use this website and its consultation and appointment services.</p>

            <h2>1) Who We Are</h2>
            <p>This is the personal microsite of <strong>[Doctor/Clinic Name]</strong>, [Qualifications], Registration No. [Registration No.], [Council]. It is hosted on technology provided by DigiDr (digidr.app).</p>
            <!-- …the rest of §41.1, one <h2> per numbered heading, lists as <ul class="legal-list">… -->

            <h2>14) Contact Us</h2>
            <div class="legal-contact-card">
              <p><strong>[Doctor/Clinic Name]</strong></p>
              <p>Email: [Insert Email]</p>
              <p>Phone: [Insert Phone Number]</p>
              <p>Address: [Insert Clinic Address]</p>
            </div>
            <p>To report an error or a concern about this site, or to raise a privacy grievance with DigiDr, write to <a href="mailto:info@digidr.app">info@digidr.app</a>.</p>
          </div>
        </article>
      </div>
    </section>
  </main>

  <!-- Footer: A.11, with index.html# links -->

  <script src="./script/analytics.js"></script>
  <script src="./script/index.js"></script>
  <script src="./script/chatbot.js" defer></script>
  <!-- Visitor counter: the §44 inline script -->
</body>
```

`index.js` runs on the legal pages too, so every block in it must return early when its markup is
missing (the A.13 and §4c blocks already do). `styles/legal.css`:

```css
/* Legal Pages */
.legal-page .legal-title { font-size: calc(36px * var(--type-scale)); }
.legal-page {
  background: var(--bg);
}

.legal-section {
  padding-top: 56px;
}

.legal-article {
  max-width: 980px;
  margin: 0 auto;
  border: 1px solid #e5e7eb;
  border-radius: 22px;
  padding: 34px 36px 40px;
  background: #ffffff;
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
}

.legal-page .blog-detail-back-link {
  gap: 10px;
  margin-bottom: 22px;
  padding: 9px 14px;
  border-radius: 999px;
  border: 1px solid var(--button);
  background: #ffffff;
  color: var(--button);
  font-size: calc(18px * var(--type-scale));
  font-weight: 700;
  letter-spacing: 0.01em;
  transition: all 0.2s ease;
}

.legal-page .blog-detail-back-link i {
  font-size: calc(12px * var(--type-scale));
}

.legal-page .blog-detail-back-link:hover {
  transform: translateY(-1px);
  border-color: var(--button);
  background: var(--button);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.16);
}

.legal-meta {
  margin-bottom: 10px;
}

.legal-title {
  margin-bottom: 8px;
}

.legal-lead {
  margin: 0 0 14px;
  color: #374151;
  font-size: calc(18px * var(--type-scale));
  line-height: 1.75;
  max-width: 74ch;
}

.legal-effective-date {
  margin: 0 0 24px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid var(--button);
  background: #ffffff;
  color: var(--button);
  font-size: calc(18px * var(--type-scale));
  font-weight: 600;
}

.legal-page .blog-detail-content {
  display: grid;
  gap: 12px;
}

.legal-page .blog-detail-content h2 {
  margin-top: 20px;
  margin-bottom: 0;
  padding-top: 14px;
  border-top: 1px solid #edf1f7;
  font-size: calc(22px * var(--type-scale));
  color: var(--button);
}

.legal-page .blog-detail-content h2:first-of-type {
  margin-top: 6px;
}

.legal-page .blog-detail-content p {
  margin: 0;
  color: #475569;
  font-size: calc(18px * var(--type-scale));
  line-height: 1.85;
}

.legal-list {
  margin: 0;
  padding-left: 22px;
  color: #4b5563;
}

.legal-list li {
  margin: 0 0 8px;
  line-height: 1.75;
}

.legal-contact-card {
  margin-top: 10px;
  padding: 18px 18px 8px;
  border-radius: 14px;
  border: 1px solid var(--button);
  background: #ffffff;
}

.legal-contact-card p {
  margin-bottom: 10px;
}

@media (max-width: 900px) {
  .legal-article {
    padding: 28px 24px 30px;
    border-radius: 18px;
  }
}

@media (max-width: 768px) {
  .legal-page .blog-detail-back-link {
    margin-bottom: 18px;
    padding: 8px 12px;
    font-size: calc(18px * var(--type-scale));
  }

  .legal-section {
    padding-top: 36px;
  }

  .legal-lead {
    font-size: calc(18px * var(--type-scale));
    line-height: 1.72;
  }

  .legal-effective-date {
    font-size: calc(18px * var(--type-scale));
    padding: 7px 11px;
  }

  .legal-page .blog-detail-content h2 {
    margin-top: 18px;
    padding-top: 12px;
    font-size: calc(19px * var(--type-scale));
  }
}
```

### A.13 Shared page JavaScript (`script/index.js`)

Load-time reset, smooth in-page scrolling without a `#hash` in the URL (§32), and the mobile menu:

```javascript
// Honour cross-page section links once all conditional sections have initialized.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
const initialSectionId = location.hash.slice(1);
if (initialSectionId) {
  const scrollToSection = () => {
    const section = document.getElementById(initialSectionId);
    if (section) section.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
    history.replaceState(null, "", location.pathname + location.search);
  };
  if (document.readyState === "complete") scrollToSection();
  else window.addEventListener("load", scrollToSection, { once: true });
} else {
  window.scrollTo(0, 0);
}

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;

    const clickedInsideNav = mainNav.contains(target);
    const clickedToggle = menuToggle.contains(target);

    if (!clickedInsideNav && !clickedToggle && mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// In-page anchor links: smooth-scroll without writing #section to the address bar,
// and close the mobile menu once a nav link is chosen.
document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash.length < 2) return;
    let section = null;
    try { section = document.querySelector(hash); } catch (e) { return; }
    if (!section) return;

    event.preventDefault();
    if (menuToggle && mainNav && mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
    section.scrollIntoView({ behavior: "smooth", block: "start" });
});
```

The handler keeps same-page section navigation out of the address bar. On arrival from another page, it scrolls to the destination and clears the hash.

Stat counter (§4, §33). It reads the target from the element's own text (`15`, `15+`, `20k+`,
`20,000+`), so it works unchanged after parameterization:

```javascript
// DigiDr Stat Counter
(function () {
  const statEls = document.querySelectorAll("[data-counter]");
  if (!statEls.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DURATION = 1400;

  function parseTarget(text) {
    const match = text.trim().match(/^([\d,]+)(.*)$/);
    if (!match) return null;
    const target = parseInt(match[1].replace(/,/g, ""), 10);
    if (isNaN(target)) return null;
    return { target, prefix: match[1], suffix: match[2] || "" };
  }

  function formatWithCommas(value, template) {
    if (!template.includes(",")) return String(value);
    return value.toLocaleString("en-US");
  }

  function animateCount(el) {
    const original = el.textContent;
    const parsed = parseTarget(original);
    if (!parsed) return;

    const { target, prefix, suffix } = parsed;

    if (prefersReducedMotion) {
      el.textContent = prefix + suffix;
      return;
    }

    el.textContent = "0" + suffix;

    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = formatWithCommas(current, prefix) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  statEls.forEach((el) => observer.observe(el));
})();
```

FAQ accordion (§39):

```javascript
/* FAQ accordion — universal .faq-item / .faq-question / .faq-answer */
(function () {
  var faqList = document.querySelector(".faq-list");
  if (!faqList) return;

  faqList.addEventListener("click", function (e) {
    var btn = e.target.closest(".faq-question");
    if (!btn) return;

    var item = btn.closest(".faq-item");
    var isActive = item.classList.contains("is-active");

    faqList.querySelectorAll(".faq-item.is-active").forEach(function (openItem) {
      if (openItem !== item) {
        openItem.classList.remove("is-active");
        openItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      }
    });

    item.classList.toggle("is-active", !isActive);
    btn.setAttribute("aria-expanded", String(!isActive));
  });
})();
```

Contact details with a plain-text fallback for each missing value:

```javascript
// Keep the clinic address and both contact rows visible when a value is missing.
(function renderContactDetails() {
  const info = document.querySelector('[data-contact-info]');
  if (!info) return;

  const phone = info.querySelector('[data-contact-phone]');
  const phoneDigits = phone ? phone.textContent.split('-').slice(1).join('').replace(/[^\dXx]/g, '') : '';
  if (phoneDigits.length < 6) {
    if (phone) phone.replaceWith('Phone number: NA');
    document.querySelectorAll('[data-contact-phone-cta]').forEach((btn) => btn.remove());
  }

  const email = info.querySelector('[data-contact-email]');
  if (email && !/^[^\s@{}]+@[^\s@{}]+\.[^\s@{}]+$/.test(email.textContent.trim())) {
    email.replaceWith('Email: NA');
  }
})();
```

Booking success event (`booking_submitted`, §40). The booking code (A.18) only calls
`window.__trackBookingSuccess?.(type)`; this defines it. Put it anywhere in `index.js`:

```javascript
// GA4 booking_submitted (AGENTS.md §40). The booking code calls this after a successful
// booking with "online" or "offline"; without it the event is never sent.
window.__trackBookingSuccess = function (type) {
  window.trackEvent?.("booking_submitted", { appointment_type: type });
};
```

Hero year and fellowship (shows only the year in "Practising since"; hides an empty fellowship line):

```javascript
/* Hero: show only the year in "Practising since"; hide the fellowship line when empty */
(function () {
  var since = document.querySelector('[data-practising-since]');
  if (since) {
    var m = since.textContent.match(/\b(?:19|20)\d{2}\b/);
    if (m) since.textContent = m[0];
  }
  var fel = document.querySelector('[data-hero-fellowship]');
  if (fel && (!fel.textContent.replace(/Fellowship:/i, "").trim() || fel.textContent.indexOf("{{") !== -1)) { fel.hidden = true; fel.style.display = "none"; }
})();
```

The Read More toggle is in §24, the gallery lightbox in A.8, the Facebook carousel in A.4, and the
booking code in A.18 and the chatbot script in A.19.

### A.14 `script/analytics.js` (§40)

Load it before `index.js` on every page:

```javascript
// GA4 analytics - all event tracking for this microsite lives in this file.
//
// 1) Declarative tracking: add data-ga-event="event_name" to any element and
//    clicks on it (or any nested icon/span inside it) are sent automatically.
//    Optional data-ga-label overrides the auto-derived label (element text).
//
// 2) Programmatic tracking: call window.trackEvent(name, params) from other
//    scripts (e.g. script/index.js) for events tied to form/app state that
//    can't be expressed as a plain click listener (consent toggles, file
//    uploads, form submissions).
window.trackEvent = function trackEvent(eventName, params) {
  if (typeof gtag === "function") {
    gtag("event", eventName, {
      page_path: window.location.pathname,
      ...params,
    });
  }
  if (typeof clarity === "function") {
    clarity("event", eventName);
  }
};

document.addEventListener("click", (event) => {
  const el = event.composedPath().find(node => node instanceof Element && node.hasAttribute("data-ga-event"));
  if (!el) return;

  window.trackEvent(el.getAttribute("data-ga-event"), {
    label:
      el.getAttribute("data-ga-label") ||
      el.getAttribute("aria-label") ||
      el.textContent.trim().slice(0, 60),
  });
});

const mythPage = document.querySelector(".myths-page");
if (mythPage) {
  mythPage.addEventListener("digidr:navigate", ({ detail }) => {
    window.trackEvent("myth_busters_navigate", { myth_id: detail.id, myth_position: detail.index + 1 });
  });
  mythPage.addEventListener("digidr:reveal", ({ detail }) => {
    window.trackEvent("myth_busters_reveal", { myth_id: detail.id });
  });
  mythPage.addEventListener("digidr:vote", ({ detail }) => {
    window.trackEvent("myth_busters_vote", { myth_id: detail.id, vote_state: detail.voted ? "added" : "removed" });
  });
  mythPage.addEventListener("digidr:submission", ({ detail }) => {
    window.trackEvent("myth_busters_submission", { mode: detail.mode });
  });
}
```

### A.15 `robots.txt`, `sitemap.xml`, `llms.txt` (§29)

`robots.txt`:

```
# NOTE: robots.txt only takes effect at the domain root (digidr.app/robots.txt).
# This file is a per-microsite draft — backend team must merge all microsites'
# rules into ONE robots.txt served at digidr.app/robots.txt, and point the
# Sitemap line at the single combined sitemap (see sitemap.xml note in this folder).
# Path below assumes this microsite is served at digidr.app/{{slug}}/

User-agent: *
Allow: /

Sitemap: https://digidr.app/sitemap.xml
```

`sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!--
  NOTE: A sitemap.xml only takes effect once, at the domain root
  (digidr.app/sitemap.xml). This file is a per-microsite draft listing only
  this doctor's pages — backend team must merge every microsite's <url>
  entries into ONE combined sitemap.xml served at digidr.app/sitemap.xml.
  Path below assumes this microsite is served at digidr.app/{{slug}}/
-->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://digidr.app/{{slug}}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://digidr.app/{{slug}}/privacy-policy.html</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://digidr.app/{{slug}}/terms-of-service.html</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>
```

`llms.txt` (on a non-parameterized site, write the doctor's name and specialty in place of
`{{full_name}}`/`{{speciality}}`, and keep `{{slug}}`):

```
# NOTE: llms.txt (see llmstxt.org) only takes effect at the domain root
# (digidr.app/llms.txt). This file is a per-microsite draft — backend team
# must merge every microsite's entry into ONE combined llms.txt served at
# digidr.app/llms.txt, one line per doctor under the "Doctors" section below.
# Path below assumes this microsite is served at digidr.app/{{slug}}/

# Dr. {{full_name}}

> Dr. {{full_name}}, {{speciality}}, on DigiDr. Book a consultation online.

- Specialty: {{speciality}}
- Book a consultation: https://digidr.app/{{slug}}/#booking-modal

## Pages

- [Profile](https://digidr.app/{{slug}}/): Dr. {{full_name}}'s profile — about, services, and practice gallery.
- [Privacy Policy](https://digidr.app/{{slug}}/privacy-policy.html)
- [Terms of Service](https://digidr.app/{{slug}}/terms-of-service.html)
```

### A.16 `styles/chatbot.css` (§13, §38)

The widget's script is `script/chatbot.js`, given verbatim in Appendix A.19 (identical on
every microsite). Its stylesheet follows; the colours come from `--accent`/`--accent-dark`/
`--accent-rgb` (§1). The send-button rule near the end is needed because `chatbot.js` hardcodes a
white send icon and this stylesheet draws a white button.

```css
/* ============================================================
   Chatbot Widget
   ============================================================ */

/* Microsite primary colour (see --accent / --accent-dark in styles/style.css)
   — solid brand colour, no gradients. */
:root {
    --chatbot-primary: var(--accent, #f69c1e);
    --chatbot-primary-hover: var(--accent-dark, #a6520c);
}

/* ── Floating Action Button ── */
.chatbot-fab-wrap {
    position: fixed;
    bottom: 40px;
    right: 28px;
    left: auto;
    z-index: 9999;
}

.chatbot-fab {
    /* The FAB is absolutely positioned inside a zero-width fixed wrap, so the
       global reset's `button { max-width: 100% }` would resolve to 0 and clip
       the label. Size to content and opt out of that cap. */
    width: max-content;
    max-width: none;
    min-width: 100px;
    height: 50px;
    padding: 7px 16px 7px 10px;
    box-sizing: border-box;
    border-radius: 999px;
    /* <button> doesn't inherit font-family from the page by default — without
       this, the "Ask Doctor" label and badge render in the browser's UI font
       instead of the site's. */
    font-family: inherit;
    /* White pill with a brand-colour rim — professional, not candy-bright. */
    background: #ffffff;
    border: 2px solid var(--chatbot-primary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    box-shadow:
        0 6px 16px -6px rgba(var(--accent-rgb, 246, 156, 30), 0.30),
        0 2px 6px rgba(15, 23, 42, 0.10);
    transition:
        background 0.15s ease,
        width 0.35s cubic-bezier(0.34, 1.25, 0.64, 1),
        min-width 0.35s cubic-bezier(0.34, 1.25, 0.64, 1),
        height 0.35s cubic-bezier(0.34, 1.25, 0.64, 1),
        padding 0.35s cubic-bezier(0.34, 1.25, 0.64, 1),
        gap 0.35s ease,
        transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
        box-shadow 0.25s ease,
        opacity 0.22s ease,
        visibility 0.22s ease;
    position: absolute;
    bottom: 0;
    right: 0;
    left: auto;
    overflow: visible;
    isolation: isolate;
}

.chatbot-fab.is-collapsed {
    min-width: 54px;
    width: 54px;
    height: 54px;
    padding: 5px;
    gap: 0;
}

.chatbot-fab:hover {
    transform: scale(1.06);
    background: #ffffff;
    border-color: var(--chatbot-primary-hover);
    box-shadow:
        0 8px 20px -6px rgba(var(--accent-rgb, 246, 156, 30), 0.38),
        0 3px 8px rgba(15, 23, 42, 0.12);
}

.chatbot-fab:focus-visible {
    outline: none;
    box-shadow:
        0 0 0 4px #ffffff,
        0 0 0 7px rgba(var(--accent-rgb, 246, 156, 30), 0.55),
        0 10px 26px -6px rgba(var(--accent-rgb, 246, 156, 30), 0.35);
}

.chatbot-fab:active {
    transform: scale(0.96);
}

.chatbot-fab img {
    width: 32px;
    height: 32px;
    object-fit: contain;
    border-radius: 50%;
    transition: width 0.3s ease, height 0.3s ease, opacity 0.2s ease;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
}

.chatbot-fab.is-collapsed img {
    width: 36px;
    height: 36px;
}

.chatbot-fab-text {
    /* Brand colour on white pill. Set explicitly — the global
       reset's `span { color }` otherwise beats inherited button colour. */
    color: var(--chatbot-primary-hover);
    font-size: calc(16px * var(--type-scale));
    font-weight: 700;
    line-height: 1;
    letter-spacing: 0.01em;
    white-space: nowrap;
    position: relative;
    z-index: 1;
    max-width: 150px;
    opacity: 1;
    transition: max-width 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease;
    overflow: hidden;
    display: inline-block;
}

.chatbot-fab.is-collapsed .chatbot-fab-text {
    max-width: 0;
    opacity: 0;
}

.chatbot-fab-wrap.is-open .chatbot-fab {
    display: none;
}

/* ── Notification Badge ── */
.chatbot-badge {
    position: absolute;
    top: -4px;
    right: -4px;
    z-index: 2;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #FF4757;
    border: 2px solid #fff;
    font-size: calc(9px * var(--type-scale));
    font-weight: 700;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.chatbot-fab-wrap.is-open .chatbot-badge {
    display: none;
}

/* Mobile backdrop (blur when chat is open) */
.chatbot-backdrop {
    display: none;
}

@media (max-width: 768px) {
    .chatbot-backdrop {
        position: fixed;
        inset: 0;
        z-index: 0;
        background: rgba(15, 23, 42, 0.35);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.28s ease;
    }

    .chatbot-fab-wrap.is-open .chatbot-backdrop {
        display: block;
        opacity: 1;
        pointer-events: auto;
    }
}

@media (max-width: 768px) and (prefers-reduced-motion: reduce) {
    .chatbot-backdrop {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        background: rgba(15, 23, 42, 0.5);
    }
}

/* ── Chat Window ── */
.chatbot-window {
    position: relative;
    z-index: 1;
    width: 400px;
    max-width: calc(100vw - 24px);
    max-height: min(580px, calc(100dvh - 110px));
    height: min(580px, calc(100dvh - 110px));
    background: #ffffff;
    border-radius: 24px;
    box-shadow:
        0 0 0 1px rgba(0, 0, 0, 0.04),
        0 24px 48px -12px rgba(var(--accent-rgb, 246, 156, 30), 0.15),
        0 12px 24px -8px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    transform-origin: bottom right;
    animation: chatbot-open 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
    border: none;
    isolation: isolate;
}

@keyframes chatbot-open {
    from { opacity: 0; transform: scale(0.92) translateY(12px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
}

.chatbot-window.is-closing {
    animation: chatbot-close 0.2s cubic-bezier(0.4, 0, 1, 1) both;
}

@keyframes chatbot-close {
    from { opacity: 1; transform: scale(1) translateY(0); }
    to   { opacity: 0; transform: scale(0.96) translateY(8px); }
}

/* Fallback for browsers without dvh */
@supports not (height: 1dvh) {
    .chatbot-window {
        max-height: min(580px, calc(100vh - 110px));
        height: min(580px, calc(100vh - 110px));
    }
}

/* ── Header ── */
.chatbot-header {
    background: #ffffff;
    padding: 16px 18px;
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
    position: relative;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.chatbot-header::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: var(--chatbot-primary);
    opacity: 0.9;
}

.chatbot-header-avatar {
    width: 44px;
    height: 44px;
    padding: 0;
    border-radius: 50%;
    background: #ffffff;
    border: 1px solid rgba(var(--accent-rgb, 246, 156, 30), 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    flex-shrink: 0;
    box-shadow: 0 2px 8px rgba(var(--accent-rgb, 246, 156, 30), 0.08);
}

.chatbot-header-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}

.chatbot-header-info {
    flex: 1;
    min-width: 0;
}

.chatbot-header-name {
    font-size: calc(16px * var(--type-scale));
    font-weight: 600;
    color: #111827;
    margin: 0;
    line-height: 1.25;
    letter-spacing: -0.02em;
}

.chatbot-header-close {
    margin-left: auto;
    width: 36px;
    height: 36px;
    border: none;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    color: #374151;
    transition: background 0.15s ease, color 0.15s ease;
}

.chatbot-header-close:hover {
    background: rgba(var(--accent-rgb, 246, 156, 30), 0.1);
    color: var(--accent, #f69c1e);
}

.chatbot-header-close:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb, 246, 156, 30), 0.25);
}

.chatbot-header-close i {
    font-size: calc(22px * var(--type-scale));
}

/* ── Messages Area ── */
.chatbot-messages {
    flex: 1;
    overflow-y: auto;
    padding: 20px 18px 12px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    scroll-behavior: smooth;
    background-color: var(--bg, #fff5f8);
    background-image: radial-gradient(rgba(var(--accent-rgb, 246, 156, 30), 0.12) 1px, transparent 1px);
    background-size: 14px 14px;
}

.chatbot-messages::-webkit-scrollbar {
    width: 4px;
}

.chatbot-messages::-webkit-scrollbar-track {
    background: transparent;
}

.chatbot-messages::-webkit-scrollbar-thumb {
    background: rgba(var(--accent-rgb, 246, 156, 30), 0.20);
    border-radius: 4px;
}

/* ── Message Bubble ── */
.chatbot-msg {
    display: flex;
    align-items: flex-end;
    gap: 10px;
    max-width: 90%;
    animation: chatbot-msg-in 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes chatbot-msg-in {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
}

.chatbot-msg.bot {
    align-self: flex-start;
}

.chatbot-msg.user {
    align-self: flex-end;
    flex-direction: row-reverse;
}

.chatbot-msg-avatar {
    width: 32px;
    height: 32px;
    padding: 0;
    border-radius: 50%;
    background: #ffffff;
    border: 1px solid rgba(var(--accent-rgb, 246, 156, 30), 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.chatbot-msg-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}

.chatbot-msg-bubble {
    padding: 12px 16px;
    border-radius: 20px;
    font-size: calc(16px * var(--type-scale));
    line-height: 1.5;
    font-family: var(--font-body, 'Inter', sans-serif);
    word-break: break-word;
    letter-spacing: -0.01em;
}

.chatbot-msg.bot .chatbot-msg-bubble {
    background: #ffffff;
    color: #0f172a;
    border-bottom-left-radius: 6px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    border: 1px solid rgba(15, 23, 42, 0.08);
}

.chatbot-msg.user .chatbot-msg-bubble {
    background: #ffffff;
    color: var(--accent-dark, #a6520c);
    border-bottom-right-radius: 6px;
    box-shadow: 0 2px 8px rgba(var(--accent-rgb, 246, 156, 30), 0.2);
    border: 1px solid rgba(var(--accent-rgb, 246, 156, 30), 0.3);
}

.chatbot-msg-time {
    font-size: calc(16px * var(--type-scale));
    color: #52606d;
    margin-top: 5px;
    text-align: right;
    padding: 0 2px;
    font-weight: 500;
}

.chatbot-msg.bot .chatbot-msg-time {
    text-align: left;
    /* padding-left: 46px; */
}

/* ── Typing Indicator ── */
.chatbot-typing {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    align-self: flex-start;
}

.chatbot-typing-dots {
    background: #ffffff;
    border-radius: 20px;
    border-bottom-left-radius: 6px;
    padding: 14px 18px;
    display: flex;
    align-items: center;
    gap: 5px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    border: none;
}

.chatbot-typing-dots span {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #94a3b8;
    animation: chatbot-bounce 1.2s ease-in-out infinite;
}

.chatbot-typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.chatbot-typing-dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes chatbot-bounce {
    0%, 80%, 100% { transform: translateY(0);   opacity: 0.4; }
    40%            { transform: translateY(-5px); opacity: 1;   }
}

/* ── Divider ── */
.chatbot-divider {
    align-self: center;
    font-size: calc(16px * var(--type-scale));
    color: #334155;
    font-weight: 600;
    margin: 2px 0 6px;
    flex-shrink: 0;
    padding: 4px 12px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 9999px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

/* ── Input Area ── */
.chatbot-input-area {
    padding: 4px 16px 14px;
    background: var(--bg, #fff5f8);
    border-top: none;
    display: flex;
    align-items: flex-end;
    gap: 8px;
    flex-shrink: 0;
}

.chatbot-input-wrap {
    flex: 1;
    border: 2px solid rgba(var(--accent-rgb, 246, 156, 30), 0.22);
    border-radius: 16px;
    display: flex;
    align-items: flex-end;
    padding: 10px 16px;
    background: #ffffff;
    transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    min-height: 48px;
}

.chatbot-input-wrap:focus-within {
    background: #ffffff;
    border-color: var(--chatbot-primary);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb, 246, 156, 30), 0.1);
}

.chatbot-input {
    flex: 1;
    border: none;
    background: transparent;
    outline: none;
    font-size: calc(16px * var(--type-scale));
    color: #0f172a;
    font-family: var(--font-body, 'Inter', sans-serif);
    resize: none;
    line-height: 1.5;
    max-height: 100px;
    overflow-y: auto;
    scrollbar-width: none;
    padding: 0;
    min-height: 22px;
}

.chatbot-input::placeholder {
    color: #64748b;
}

.chatbot-input::-webkit-scrollbar { display: none; }

.chatbot-send-btn {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    background: #ffffff;
    border: 2px solid var(--chatbot-primary);
    color: var(--chatbot-primary-hover);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow: 0 4px 12px -2px rgba(var(--accent-rgb, 246, 156, 30), 0.35);
    transition: background 0.15s ease, transform 0.15s ease, opacity 0.15s ease,
        box-shadow 0.15s ease, border-color 0.15s ease;
}

.chatbot-send-btn:hover:not(:disabled) {
    background: #ffffff;
    border-color: var(--chatbot-primary-hover);
    transform: scale(1.04);
    box-shadow: 0 6px 16px -2px rgba(var(--accent-rgb, 246, 156, 30), 0.45);
}

.chatbot-send-btn:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb, 246, 156, 30), 0.35);
}

.chatbot-send-btn:active:not(:disabled) {
    transform: scale(0.96);
}

.chatbot-send-btn:disabled {
    opacity: 0.35;
    cursor: not-allowed;
    background: #d1d5db;
    box-shadow: none;
}

.chatbot-send-btn svg {
    width: 18px;
    height: 18px;
    fill: currentColor;
    margin-left: 2px;
}

/* chatbot.js hardcodes stroke="white" on the send icon; this button is white,
   so draw the icon in the button text colour instead. */
.chatbot-send-btn svg path {
    stroke: currentColor;
}

/* ── Footer ── */
.chatbot-footer {
    text-align: center;
    font-size: calc(16px * var(--type-scale));
    color: #52606d;
    padding: 4px 16px 12px;
    background: #ffffff;
    flex-shrink: 0;
    letter-spacing: 0.01em;
}

.chatbot-footer a {
    color: var(--accent-dark, #a6520c);
    text-decoration: none;
    font-weight: 600;
}

.chatbot-footer a:hover {
    text-decoration: underline;
}

/* Desktop: nudge FAB slightly inward from the right edge */
@media (min-width: 769px) {
    .chatbot-fab-wrap {
        right: 44px;
        left: auto;
    }

    .chatbot-window {
        width: 340px;
        height: min(420px, calc(100dvh - 110px));
        max-height: min(440px, calc(100dvh - 110px));
    }

    .chatbot-window .chatbot-header {
        padding: 10px 14px;
    }

    .chatbot-window .chatbot-footer {
        font-size: calc(14px * var(--type-scale));
        padding: 2px 14px 8px;
    }
}

@supports not (height: 1dvh) {
    @media (min-width: 769px) {
        .chatbot-window {
            height: min(420px, calc(100vh - 110px));
            max-height: min(440px, calc(100vh - 110px));
        }
    }
}

/* ── Mobile Responsive ── */
@media (max-width: 480px) {
    .chatbot-fab-wrap {
        left: 16px;
        right: 16px;
        bottom: 28px;
    }

    .chatbot-fab {
        min-width: 98px;
        height: 52px;
        padding: 8px 16px 8px 10px;
    }

    .chatbot-fab.is-collapsed {
        min-width: 56px;
        width: 56px;
        height: 56px;
        padding: 6px;
        gap: 0;
    }

    .chatbot-fab img {
        width: 32px;
        height: 32px;
    }

    .chatbot-fab.is-collapsed img {
        width: 36px;
        height: 36px;
    }

    .chatbot-fab-text {
        font-size: calc(16px * var(--type-scale));
    }

    .chatbot-window {
        width: 100%;
        max-width: 100%;
        height: min(580px, calc(100dvh - 96px));
        max-height: min(580px, calc(100dvh - 96px));
        border-radius: 20px 20px 8px 8px;
        transform-origin: bottom center;
    }

    /* Fallback for browsers without dvh */
    @supports not (height: 1dvh) {
        .chatbot-window {
            height: min(580px, calc(100vh - 96px));
            max-height: min(580px, calc(100vh - 96px));
        }
    }

    /* On-screen keyboard open: JS (visualViewport) sets --chatbot-vvh (visible height)
       and --chatbot-kb-offset (gap between layout-viewport bottom and keyboard top).
       Dock the window flush to the keyboard — no 28px wrap offset, no 96px reserve. */
    .chatbot-fab-wrap.is-kb-open {
        bottom: var(--chatbot-kb-offset, 0px);
        left: 0;
        right: 0;
    }

    .chatbot-fab-wrap.is-kb-open .chatbot-window {
        height: min(580px, calc(var(--chatbot-vvh, 100dvh) - 8px));
        max-height: min(580px, calc(var(--chatbot-vvh, 100dvh) - 8px));
        border-radius: 20px 20px 0 0;
    }
}

/* Landscape on phones: shorten height to avoid overflow */
@media (max-height: 500px) and (max-width: 480px) {
    .chatbot-window {
        height: calc(100dvh - 84px);
        max-height: calc(100dvh - 84px);
    }

    @supports not (height: 1dvh) {
        .chatbot-window {
            height: calc(100vh - 84px);
            max-height: calc(100vh - 84px);
        }
    }

    .chatbot-header {
        padding: 10px 16px;
    }

    .chatbot-header-avatar {
        width: 40px;
        height: 40px;
    }
}

/* ── Site integration: keep the FAB out of the way of overlays ──
   The booking modal (z-index 120) and gallery lightbox (z-index 100) sit
   below the widget's 9999, so hide the launcher while either is open. */
body:has(.booking-modal.is-open) .chatbot-fab-wrap,
body:has(.gallery-lightbox.is-open) .chatbot-fab-wrap {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
}
```

### A.17 Banner module (§14)

Markup, as the first child of the hero section. `data-banner-active="false"` hides it:

```html
<div
  class="digidr-banner-module single-image-banner-section"
  id="digidrBannerModule"
  data-banner-active="false"
  data-banner-start="2026-01-01T00:00:00+05:30"
  data-banner-end="2026-12-31T23:59:59+05:30"
  aria-label="Main Clinic Banner"
  data-banner-src="assets/banner-desktop.jpg"
  data-banner-src-mobile="assets/banner-mobile.jpg"
  data-banner-alt="[Banner description]"
  data-banner-href="#"
>
  <div class="container digidr-banner-container single-image-banner-container">
    <a href="#" class="digidr-banner-link" id="digidrBannerLink" aria-label="Clinic Promo Banner">
      <div class="digidr-banner-wrap single-image-banner-wrap">
        <picture>
          <source media="(max-width: 768px)" srcset="assets/banner-mobile.jpg" />
          <img src="assets/banner-desktop.jpg" alt="[Banner description]" class="digidr-banner-img single-image-banner-img" id="digidrBannerImg" loading="eager" />
        </picture>
      </div>
    </a>
  </div>
</div>
```

`styles/banner-module.css`:

```css
/* ==========================================================================
   DigiDr Modular Banner System — Component Stylesheet
   ========================================================================== */

.digidr-banner-module {
  width: 100%;
  margin-top: 16px;
  padding: 10px 0 24px;
  background-color: transparent;
  min-width: 0;
  box-sizing: border-box;
  position: relative;
  z-index: 1; /* Elevate banner above absolute background patterns */
}

.digidr-banner-module[data-banner-active="false"] {
  display: none !important;
}

.digidr-banner-container {
  /* Width comes from shared .container so banner aligns with hero cards */
  min-width: 0;
  box-sizing: border-box;
  padding: 0;
}

.digidr-banner-link {
  display: block;
  width: 100%;
  text-decoration: none;
  color: inherit;
  outline: none;
  cursor: default;
}

.digidr-banner-link[href]:not([href="#"]) {
  cursor: pointer;
}

.digidr-banner-wrap {
  position: relative;
  width: 100%;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 12px 35px rgba(214, 51, 132, 0.14), 0 4px 15px rgba(0, 0, 0, 0.04);
  border: 3px solid #ffffff;
  background: #ffffff;
  height: auto !important;
  min-height: fit-content;
  max-width: 100%;
}

.digidr-banner-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 2.5; /* Fixed banner ratio on desktop */
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.4s ease, filter 0.3s ease;
  max-width: 100%;
}

.digidr-banner-link[href]:not([href="#"]):hover .digidr-banner-img,
.digidr-banner-wrap:hover .digidr-banner-img {
  transform: scale(1.012);
}

@media (max-width: 768px) {
  .digidr-banner-section,
  .digidr-banner-module {
    margin-top: 10px;
    padding: 10px 0 16px;
  }
  .digidr-banner-wrap {
    border-radius: 14px;
    border-width: 2px;
  }
  .digidr-banner-img {
    aspect-ratio: 16 / 5; /* Force 16:5 aspect ratio on mobile for readability */
    max-height: none;
  }
}
```

`script/banner-module.js`:

```javascript
/**
 * DigiDr Modular Banner System — Client & Backend API Module
 * ============================================================
 * Provides an easy, developer-friendly interface for backend integration.
 * 
 * Features:
 * 1. Global Manual On/Off Toggle (`DigiDrBanner.enabled`)
 * 2. Automated Date & Time Scheduling (`DigiDrBanner.schedule`)
 * 3. HTML Data-Attributes or Programmatic JS API
 */

(function (window, document) {
  'use strict';

  var DEFAULT_SELECTOR = '#digidrBannerModule, .digidr-banner-module';

  var DigiDrBanner = {
    // 1. GLOBAL MANUAL TOGGLE: Set to false to force-disable the banner system instantly
    enabled: true,

    // 2. DATE & TIME SCHEDULING CONFIGURATION:
    // Allows scheduling banners for any specific timeframe in the future.
    // Format: ISO 8601 string or Date format (e.g., 'YYYY-MM-DDTHH:mm:ss+05:30')
    schedule: {
      enabled: true, // Set to false to bypass schedule checks and rely only on manual toggle
      startDate: '2026-08-11T00:00:00+05:30', // Campaign Start (Today)
      endDate: '2026-08-15T23:59:59+05:30'    // Campaign End (15 August 11:59 PM IST)
    },

    /**
     * Check if current time falls within scheduled start and end dates
     * @returns {boolean}
     */
    isWithinSchedule: function () {
      if (!this.schedule || !this.schedule.enabled) {
        return true;
      }

      var now = new Date();

      if (this.schedule.startDate) {
        var start = new Date(this.schedule.startDate);
        if (!isNaN(start.getTime()) && now < start) {
          return false;
        }
      }

      if (this.schedule.endDate) {
        var end = new Date(this.schedule.endDate);
        if (!isNaN(end.getTime()) && now > end) {
          return false;
        }
      }

      return true;
    },

    /**
     * Programmatically update schedule parameters for future campaigns
     * @param {Object} scheduleConfig
     * @param {string|Date} [scheduleConfig.startDate]
     * @param {string|Date} [scheduleConfig.endDate]
     * @param {boolean} [scheduleConfig.enabled]
     */
    setSchedule: function (scheduleConfig) {
      if (!scheduleConfig) return;
      if (typeof scheduleConfig.enabled !== 'undefined') {
        this.schedule.enabled = !!scheduleConfig.enabled;
      }
      if (scheduleConfig.startDate) {
        this.schedule.startDate = scheduleConfig.startDate;
      }
      if (scheduleConfig.endDate) {
        this.schedule.endDate = scheduleConfig.endDate;
      }
      this.init();
    },

    /**
     * Get target DOM element(s)
     */
    getElement: function () {
      return document.querySelector(DEFAULT_SELECTOR);
    },

    /**
     * Update banner content & visibility dynamically
     * @param {Object} config
     * @param {string} [config.src] - Desktop Image URL
     * @param {string} [config.srcMobile] - Mobile Image URL
     * @param {string} [config.alt] - Accessible alt text
     * @param {string} [config.href] - Destination click URL
     * @param {boolean} [config.active] - Visible state (true|false)
     */
    setBanner: function (config) {
      if (!config) return;
      var el = this.getElement();
      if (!el) return;

      // Handle global disabled toggle
      if (!this.enabled) {
        el.style.display = 'none';
        el.setAttribute('data-banner-active', 'false');
        return;
      }

      var img = el.querySelector('#digidrBannerImg, .digidr-banner-img');
      var link = el.querySelector('#digidrBannerLink, .digidr-banner-link');
      var sourceMobile = el.querySelector('source');

      if (typeof config.active !== 'undefined') {
        el.setAttribute('data-banner-active', config.active ? 'true' : 'false');
        if (!config.active) {
          el.style.display = 'none';
          return;
        } else {
          el.style.display = '';
        }
      }

      if (config.src && img) {
        img.src = config.src;
        el.setAttribute('data-banner-src', config.src);
      }

      if (config.srcMobile && sourceMobile) {
        sourceMobile.srcset = config.srcMobile;
        el.setAttribute('data-banner-src-mobile', config.srcMobile);
      }

      if (config.alt && img) {
        img.alt = config.alt;
        el.setAttribute('data-banner-alt', config.alt);
      }

      if (typeof config.href !== 'undefined' && link) {
        if (config.href && config.href !== '#') {
          link.href = config.href;
          link.removeAttribute('tabindex');
          el.setAttribute('data-banner-href', config.href);
        } else {
          link.removeAttribute('href');
          el.setAttribute('data-banner-href', '#');
        }
      }
    },

    /**
     * Show banner
     */
    show: function () {
      this.setBanner({ active: true });
    },

    /**
     * Hide banner
     */
    hide: function () {
      this.setBanner({ active: false });
    },

    /**
     * Fetch banner data from a REST API endpoint
     * @param {string} endpointUrl - API URL returning { src, alt, href, active, startDate, endDate }
     */
    loadFromEndpoint: function (endpointUrl) {
      var self = this;
      if (!endpointUrl) return;

      fetch(endpointUrl)
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data) {
            if (data.startDate || data.endDate) {
              self.setSchedule({
                startDate: data.startDate || data.start_date,
                endDate: data.endDate || data.end_date
              });
            }
            self.setBanner({
              src: data.src || data.banner_image || data.imageUrl,
              srcMobile: data.srcMobile || data.banner_image_mobile || data.imageUrlMobile || data.src_mobile || data.imageUrl_mobile,
              alt: data.alt || data.banner_alt || data.altText,
              href: data.href || data.target_url || data.linkUrl,
              active: typeof data.active !== 'undefined' ? data.active : (data.status === 'active' || true)
            });
          }
        })
        .catch(function (err) {
          console.warn('[DigiDr Banner] Failed to load banner from endpoint:', err);
        });
    },

    /**
     * Initialize data attributes and schedule checks on load
     */
    init: function () {
      var el = this.getElement();
      if (!el) return;

      // 1. Handle global manual toggle
      if (!this.enabled) {
        el.style.display = 'none';
        return;
      }

      // Read schedule override attributes from HTML if present
      var dataStart = el.getAttribute('data-banner-start');
      var dataEnd = el.getAttribute('data-banner-end');
      if (dataStart) this.schedule.startDate = dataStart;
      if (dataEnd) this.schedule.endDate = dataEnd;

      // 2. Handle Date & Time Schedule window check
      if (!this.isWithinSchedule()) {
        el.style.display = 'none';
        return;
      }

      var active = el.getAttribute('data-banner-active');
      var src = el.getAttribute('data-banner-src');
      var srcMobile = el.getAttribute('data-banner-src-mobile');
      var alt = el.getAttribute('data-banner-alt');
      var href = el.getAttribute('data-banner-href');

      // Safety check: if active is true but no image is set, hide container to avoid broken image display
      if (active === 'true' && !src && !srcMobile) {
        el.style.display = 'none';
        return;
      }

      if (active === 'false') {
        el.style.display = 'none';
      } else {
        el.style.display = '';
      }

      var img = el.querySelector('#digidrBannerImg, .digidr-banner-img');
      var link = el.querySelector('#digidrBannerLink, .digidr-banner-link');
      var sourceMobile = el.querySelector('source');

      if (src && img && img.getAttribute('src') !== src) {
        img.src = src;
      }
      if (srcMobile && sourceMobile) {
        sourceMobile.srcset = srcMobile;
      }
      if (alt && img) {
        img.alt = alt;
      }
      if (href && link) {
        if (href !== '#') {
          link.href = href;
        }
      }
    }
  };

  // Auto-init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { DigiDrBanner.init(); });
  } else {
    DigiDrBanner.init();
  }

  // Export to global scope
  window.DigiDrBanner = DigiDrBanner;

})(window, document);
```

### A.18 Booking JavaScript (`script/index.js`)

The complete booking code: phone plugin, date picker, availability, slots, upload preview,
validation, submit, the Patient Consent panel and the Online Consultation tooltip. Copy all three
parts verbatim into `script/index.js`, in the order given in the Appendix A introduction ((A) and
(B) first, (C) after the A.8 lightbox). The code has no `{{…}}` placeholders and runs unchanged on
param and non-param sites. It is the same code as parameterization.md §4c, verified against the
deployed microsites (2026-10-28). **The two copies must stay identical**: change both or neither.

**Non-param sites:** the booking form's `data-userid` must be the doctor's real DigiDr user id,
and `data-clinicname`, `data-address`, `data-district`, `data-state` and `data-pincode` the real
clinic details (Appendix A.10). The code calls the live DigiDr API with them, so a placeholder
value means no available days, no slots and a failed booking.

Ids and hooks the code reads (all present in the Appendix A.10 markup):

- `#bookingForm` with `data-userid`, `data-clinicname`, `data-address`, `data-district`,
  `data-state`, `data-pincode`, and `novalidate`.
- `#bookingModal` (with `.booking-modal-dialog`), `.cta-btn` (every element with this class
  opens the modal, and is hidden when no appointment mode is offered), `#clinicVisitTab`,
  `#onlineConsultTab`. The code does not read `#openBookingBtn`.
- Fields: `fullName`, `phone`, `email`, `preferredDate` (hidden input) plus the
  `.booking-datepicker` calendar (`[data-cal-title]`, `[data-cal-grid]`, `[data-cal-prev]`,
  `[data-cal-next]`), `#preferredTime` (only the `Select Time Slot` option), `reason`,
  `report` (file), `consentCheckbox`.
- `#submitBtn`, `#bookingLoader`, `#filePreview`, `.booking-error[data-error-for]`.
- Phone input: intl-tel-input v29.2.2 from jsDelivr (AGENTS.md §25) loaded before `index.js`.
- `<body data-slug="{{slug}}" data-micrositeid="…">` (Appendix A.1).

What it does:

1. On load, `loadAvailableDays("offline")` fetches the weekdays the doctor works; the
   calendar disables every other day and every past date.
2. `getappointment` hides the Clinic / Online tab the doctor doesn't offer, auto-selects the
   only one left, and hides every `.cta-btn` when neither is offered.
3. Picking a date posts `getslots` and fills `#preferredTime` from `{ id, label }` rows.
4. Submit validates name, email, phone (`iti.isValidNumber()` gated on `phoneUtilsReady`),
   date, slot, reason (≥10 chars) and the **consent checkbox**, then posts
   `patient_appointment` and shows the clinic / online success popup.
5. Uploads are PDF/JPG/PNG up to 5 MB; images are shrunk by `compressImage` (max 800px,
   JPEG 0.5) before being sent as `Upload`.

#### (A) Top-level helpers (first lines of `index.js`; declares `API_BASE`)

```javascript
const API_BASE = "https://digidrapi.digidr.app";
//const API_BASE = "https://localhost:7088";
async function compressImage(file) {

    console.log("compressImage started");

    const bitmap = await createImageBitmap(file);

    console.log("bitmap created");

    let width = bitmap.width;
    let height = bitmap.height;

    const maxWidth = 800;
    const maxHeight = 800;

    if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(bitmap, 0, 0, width, height);

    const blob = await new Promise(resolve =>
        canvas.toBlob(resolve, "image/jpeg", 0.5)
    );

    return new File(
        [blob],
        file.name.replace(/\.[^/.]+$/, "") + ".jpg",
        { type: "image/jpeg" }
    );
}

function blobToFile(blob, fileName) {
    return new File([blob], fileName, { type: "image/jpeg" });
}
```

#### (B) Phone plugin and date picker

The date picker loads the doctor's working days (`getavailabledays`) and disables every other day
and every past date.

```javascript
// Booking date picker (moved out of the testimonials carousel IIFE — it has
// nothing to do with testimonials, and previously crashed on load because it
// referenced a `form` variable that didn't exist in that scope)

let iti = null;
let phoneUtilsReady = false;

function initPhonePlugin() {
    const form = document.getElementById("bookingForm");
    const phoneInputEl = form?.phone;
    if (!phoneInputEl || !window.intlTelInput) return;

    iti = window.intlTelInput(phoneInputEl, {
        initialCountry: "in",
        countryOrder: ["in"],
        separateDialCode: true,
        loadUtils: () => import("https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/js/utils.js"),
    });

    iti.promise.then(() => { phoneUtilsReady = true; }).catch(() => { });

    form.addEventListener("reset", () => {
        iti?.setNumber("");
        iti?.setSelectedCountry("in");
    });
}

initPhonePlugin();

(function initDatePicker() {
    const form = document.getElementById("bookingForm");
    const trigger = document.getElementById("preferredDateText");
    const hiddenInput = document.getElementById("preferredDate");
    const field = document.getElementById("preferredDateField");
    const calendar = document.getElementById("preferredDateCalendar");
    if (!form || !trigger || !hiddenInput || !field || !calendar) return;

    const titleEl = calendar.querySelector("[data-cal-title]");
    const gridEl = calendar.querySelector("[data-cal-grid]");
    const prevBtn = calendar.querySelector("[data-cal-prev]");
    const nextBtn = calendar.querySelector("[data-cal-next]");
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const BOOKING_WINDOW_DAYS = 30;
    const maxBookableDate = new Date(today);
    maxBookableDate.setDate(maxBookableDate.getDate() + BOOKING_WINDOW_DAYS);

    let viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
    let selectedDate = null;

    const doctorId = form.dataset.userid;
    let availableDays = null;

    async function loadAvailableDays(type) {
        try {
            const res = await fetch(`${API_BASE}/api/Patient_Appointment/getavailabledays?userid=${doctorId}&type=${type}`);
            const days = await res.json();
            availableDays = new Set((days || []).map(d => d.toLowerCase()));
        } catch (err) {
            console.warn("Failed to load available days:", err.message);
            availableDays = null;
        }
        render();
    }

    // booking-modal IIFE calls this whenever the clinic/online tab changes
    window.__onAppointmentTypeChange = loadAvailableDays;
    loadAvailableDays("offline");

    function pad(n) { return String(n).padStart(2, "0"); }
    function formatISO(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
    function formatDisplay(d) { return `${pad(d.getDate())} ${monthNames[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`; }
    function isSameDay(a, b) {
        return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    }

    function render() {
        if (!titleEl || !gridEl) return;
        titleEl.textContent = `${monthNames[viewDate.getMonth()]} ${viewDate.getFullYear()}`;
        gridEl.innerHTML = "";

        const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
        const startOffset = firstDay.getDay();
        const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();

        for (let i = 0; i < startOffset; i++) {
            const spacer = document.createElement("span");
            spacer.className = "booking-calendar-day booking-calendar-day--empty";
            gridEl.appendChild(spacer);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const cellDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "booking-calendar-day";
            btn.textContent = String(day);

            const dayName = cellDate.toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();
            const isUnconfiguredDay = availableDays && availableDays.size > 0 && !availableDays.has(dayName);

            const isOutsideWindow = cellDate > maxBookableDate;

            if (cellDate < today || isUnconfiguredDay) {
                btn.disabled = true;
                btn.classList.add("is-disabled");
            }
            if (isSameDay(cellDate, today)) btn.classList.add("is-today");
            if (isSameDay(cellDate, selectedDate)) btn.classList.add("is-selected");

            btn.addEventListener("click", () => {
                selectedDate = cellDate;
                hiddenInput.value = formatISO(cellDate);
                trigger.value = formatDisplay(cellDate);
                hiddenInput.dispatchEvent(new Event("change", { bubbles: true }));
                close();
            });

            gridEl.appendChild(btn);
        }
        if (nextBtn) {
            const firstOfNextMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
            nextBtn.disabled = firstOfNextMonth > maxBookableDate;
            nextBtn.classList.toggle("is-disabled", nextBtn.disabled);
        }
        // Also stop navigating before the current month
        if (prevBtn) {
            const lastOfPrevMonth = new Date(viewDate.getFullYear(), viewDate.getMonth(), 0);
            prevBtn.disabled = lastOfPrevMonth < new Date(today.getFullYear(), today.getMonth(), 1);
            prevBtn.classList.toggle("is-disabled", prevBtn.disabled);
        }
    }

    prevBtn?.addEventListener("click", (event) => {
        event.stopPropagation();
        if (prevBtn.disabled) return; // NEW guard
        viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
        render();
    });

    nextBtn?.addEventListener("click", (event) => {
        event.stopPropagation();
        if (nextBtn.disabled) return; // NEW guard
        viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
        render();
    });

    function open() {
        calendar.hidden = false;
        field.classList.add("is-open");
        render();
        document.addEventListener("click", onOutsideClick);
    }

    function close() {
        calendar.hidden = true;
        field.classList.remove("is-open");
        document.removeEventListener("click", onOutsideClick);
    }

    function onOutsideClick(event) {
        if (!field.contains(event.target)) close();
    }

    trigger.addEventListener("click", () => {
        calendar.hidden ? open() : close();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !calendar.hidden) close();
    });

    //document.addEventListener("keydown", (event) => {
    //    if (event.key === "Escape" && !calendar.hidden) close();
    //});

    // Full form reset, or just the date/time pair when the appointment type is switched.
    function clearSelectedDate() {
        selectedDate = null;
        trigger.value = "";
        hiddenInput.value = "";
        viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
        close();
    }
    form.addEventListener("reset", clearSelectedDate);
    form.addEventListener("slotreset", clearSelectedDate);
})();

```

#### (C) Booking modal, consent panel and form validation

Availability (`getappointment`), slots (`getslots`), upload preview, the consent panel, the
tooltip, validation (including the required consent check) and the submit (`patient_appointment`).

```javascript
// Booking Modal & Form Validation
(function () {
    const modal = document.getElementById("bookingModal");
    const dialog = modal?.querySelector(".booking-modal-dialog");
    const backdrop = document.getElementById("bookingModalBackdrop");
    const closeBtn = document.getElementById("bookingModalClose");
    const form = document.getElementById("bookingForm");

    // Guard BEFORE touching form.dataset — previously this bailout ran too
    // late (after several form.dataset.* reads), so a page missing the
    // booking modal/form would throw instead of quietly skipping this IIFE.
    if (!modal || !dialog || !form) return;

    const consentCheckbox = document.getElementById("consentCheckbox");
    const submitBtnEl = document.getElementById("submitBtn") || form.querySelector(".booking-submit-btn");

    if (consentCheckbox && submitBtnEl) {
        submitBtnEl.disabled = !consentCheckbox.checked;

        consentCheckbox.addEventListener("change", (event) => {
            submitBtnEl.disabled = !consentCheckbox.checked;
            // Programmatic syncs from the consent modal are reported by that
            // flow's own events — don't log them as user checkbox clicks.
            if (!event.isTrusted) return;
            window.trackEvent?.("consent_checkbox_click", { checked: consentCheckbox.checked });
        });

        // Intercept disabled property sets to respect consent checkbox state
        const descriptor = Object.getOwnPropertyDescriptor(HTMLButtonElement.prototype, 'disabled');
        if (descriptor) {
            Object.defineProperty(submitBtnEl, 'disabled', {
                get() {
                    return descriptor.get.call(this);
                },
                set(val) {
                    if (!val && !consentCheckbox.checked) {
                        descriptor.set.call(this, true);
                    } else {
                        descriptor.set.call(this, val);
                    }
                },
                configurable: true
            });
        }
    }

    const doctorId = form.dataset.userid;
    const clinicName = form.dataset.clinicname;
    const clinicAddress = form.dataset.address;
    // Bug fix: the HTML only sets data-district (there is no data-city
    // attribute), so this used to always read as `undefined` and rendered
    // literally as "undefined" in the offline booking confirmation message.
    const clinicDistrict = form.dataset.district;
    const clinicState = form.dataset.state;
    const clinicPincode = form.dataset.pincode;
    const clinicTab = document.getElementById("clinicVisitTab");
    const onlineTab = document.getElementById("onlineConsultTab");
    const openTriggers = document.querySelectorAll(".cta-btn");

    let isOnlineAvailable = true;
    let isOfflineAvailable = true;
    let compressedFile = null;

    (async () => {
        try {

            if (!doctorId) return;
            const response = await fetch(`${API_BASE}/api/Patient_Appointment/getappointment?userid=${doctorId}`);

            if (!response.ok) {
                console.warn(`Appointment API returned ${response.status}, using defaults`);
                return;
            }

            const data = await response.json();

            isOnlineAvailable = data.online ?? true;
            isOfflineAvailable = data.offline ?? true;

            // The hero uses confirmed settings; the numeric fallback stays visible until then.
            const card = document.querySelector(".consultation-stat");
            if (card && typeof data.online === "boolean" && typeof data.offline === "boolean") {
                const modes = card.querySelector("[data-consultation-modes]");
                modes.querySelector('[data-consultation-mode="online"]').hidden = !data.online;
                modes.querySelector('[data-consultation-mode="offline"]').hidden = !data.offline;
                modes.hidden = !data.online && !data.offline;
                card.querySelector("[data-consultation-empty]").hidden = data.online || data.offline;
                const count = card.querySelector("[data-consultation-count]");
                if (count) count.hidden = true;
            }

            // hide online tab
            if (!isOnlineAvailable && onlineTab) {
                onlineTab.style.display = "none";
            }

            // hide offline tab
            if (!isOfflineAvailable && clinicTab) {
                clinicTab.style.display = "none";
            }

            // auto select available tab
            if (isOnlineAvailable && !isOfflineAvailable) {
                appointmentType = "online";
                setActiveTab("online");
                window.__onAppointmentTypeChange?.(appointmentType);
            }

            if (isOfflineAvailable && !isOnlineAvailable) {
                appointmentType = "offline";
                setActiveTab("clinic");
                window.__onAppointmentTypeChange?.(appointmentType);
            }

            // Hide all book appointment buttons if both are unavailable
            if (!isOnlineAvailable && !isOfflineAvailable) {
                document.querySelectorAll(".cta-btn").forEach(btn => {
                    btn.style.display = "none";
                });
            }

        } catch (err) {
            console.warn("Failed to fetch appointment availability:", err.message);
            // Keep defaults if API fails - don't break the page
        }
    })();

    function setBodyScroll(disable) {
        document.body.style.overflow = disable ? "hidden" : "";
    }

    function openModal() {
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        setBodyScroll(true);
    }

    function closeModal() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        setBodyScroll(false);
    }

    openTriggers.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            openModal();
        });
    });

    closeBtn?.addEventListener("click", closeModal);
    backdrop?.addEventListener("click", closeModal);

    /* ---- Patient Consent modal --------------------------------------------
       Swaps places with the booking modal: opening it hides the booking form
       (entered data is preserved, the form is never reset) and closing it or
       clicking "I Agree" brings the booking form straight back. */
    const consentModal = document.getElementById("consentModal");
    const consentClose = document.getElementById("consentModalClose");
    const consentBackdrop = document.getElementById("consentModalBackdrop");
    const consentAgree = document.getElementById("consentAgreeBtn");
    const consentFooter = document.getElementById("consentModalFooter");
    const consentDialog = consentModal?.querySelector(".consent-modal-dialog");

    // GA4 + Clarity helper for the consent flow. Mirrors the shape used by the
    // delegated data-ga-event tracker, which can't cover these (the Agree button
    // starts disabled, and open/scroll/close aren't clicks on a tagged element).
    function trackConsentEvent(eventName, params) {
      if (typeof gtag === "function") {
        gtag("event", eventName, {
          page_path: window.location.pathname,
          ...params,
        });
      }
      if (typeof trackClarityEvent === "function") {
        trackClarityEvent(eventName);
      } else if (typeof clarity === "function") {
        clarity("event", eventName);
      }
    }

    // Button label always reads "I Agree" — only its disabled state changes.
    // The "Please read the full notice to continue" hint carries the instruction.
    // The dialog itself is the scroller (overflow-y: auto); the body is static.
    function markAsRead() {
      if (!consentAgree) return;
      consentAgree.disabled = false;
      consentFooter?.classList.add("is-read");
      trackConsentEvent("consent_scrolled_to_bottom");
    }

    function checkScrolledToBottom() {
      if (!consentDialog || !consentAgree || !consentAgree.disabled) return;
      const remaining =
        consentDialog.scrollHeight - consentDialog.scrollTop - consentDialog.clientHeight;
      // 8px slack absorbs sub-pixel rounding and zoom levels.
      if (remaining <= 8) markAsRead();
    }

    function resetConsentGate() {
      if (!consentAgree) return;
      consentAgree.disabled = true;
      consentFooter?.classList.remove("is-read");
    }

    function openConsentModal() {
      if (!consentModal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      consentModal.classList.add("is-open");
      consentModal.setAttribute("aria-hidden", "false");
      setBodyScroll(true);
      resetConsentGate();
      if (consentDialog) consentDialog.scrollTop = 0;
      // If the notice is short enough to need no scrolling, unlock immediately.
      requestAnimationFrame(checkScrolledToBottom);
      consentClose?.focus();
      trackConsentEvent("consent_modal_open");
    }

    function closeConsentModal(agreed, method) {
      if (!consentModal) return;
      // Captured before the gate resets, so we can see whether people who
      // dismissed the notice had actually read to the end.
      const hadRead = consentAgree ? !consentAgree.disabled : false;
      consentModal.classList.remove("is-open");
      consentModal.setAttribute("aria-hidden", "true");
      trackConsentEvent(agreed ? "consent_agreed" : "consent_dismissed", {
        method: method || "unknown",
        scrolled_to_bottom: hadRead,
      });
      if (consentCheckbox) {
        // Consent is granted only via "I Agree" — any other exit leaves it unticked.
        consentCheckbox.checked = !!agreed;
        consentCheckbox.dispatchEvent(new Event("change", { bubbles: true }));
      }
      // Return to the appointment form with all entered data intact.
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      setBodyScroll(true);
      consentCheckbox?.focus();
    }

    // Ticking the checkbox opens the notice; it only stays ticked after "I Agree".
    consentCheckbox?.addEventListener("click", (event) => {
      if (!consentModal) return;
      if (consentCheckbox.checked) {
        event.preventDefault();
        consentCheckbox.checked = false;
        openConsentModal();
      }
    });

    consentDialog?.addEventListener("scroll", checkScrolledToBottom, { passive: true });
    window.addEventListener("resize", checkScrolledToBottom);
    consentClose?.addEventListener("click", () => closeConsentModal(false, "close_button"));
    consentBackdrop?.addEventListener("click", () => closeConsentModal(false, "backdrop"));
    consentAgree?.addEventListener("click", () => closeConsentModal(true, "agree_button"));


    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        // Consent modal sits on top of the booking form — it closes first.
        if (consentModal?.classList.contains("is-open")) {
            closeConsentModal(false, "escape_key");
        } else if (modal.classList.contains("is-open")) {
            closeModal();
        }
    });

    // Slide the tab highlight under the active tab (measured, so it follows any tab width).
    const tabsBar = clinicTab?.parentElement;
    function moveTabIndicator() {
        const current = [clinicTab, onlineTab].find((t) => t?.classList.contains("is-active"));
        if (!tabsBar || !current || !current.offsetWidth) return;
        tabsBar.style.setProperty("--tab-left", current.offsetLeft + "px");
        tabsBar.style.setProperty("--tab-top", current.offsetTop + "px");
        tabsBar.style.setProperty("--tab-width", current.offsetWidth + "px");
        tabsBar.style.setProperty("--tab-height", current.offsetHeight + "px");
        tabsBar.classList.add("is-positioned");
    }
    if (tabsBar && "ResizeObserver" in window) new ResizeObserver(moveTabIndicator).observe(tabsBar);
    window.addEventListener("resize", moveTabIndicator);

    // Gentle mode-change feedback without an initial jump or forced layout restart.
    const rowRevealId = 'booking-row-reveal';
    const reducedModeMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function cancelModeTransition() {
        for (const animation of form.getAnimations({ subtree: true })) {
            if (animation.id === rowRevealId) animation.cancel();
        }
    }
    reducedModeMotion.addEventListener('change', () => {
        if (reducedModeMotion.matches) cancelModeTransition();
    });
    function animateModeChange() {
        if (!modal.classList.contains('is-open') || reducedModeMotion.matches || !form.animate) return;
        const groups = form.querySelectorAll(':scope > .booking-form-row, :scope > .booking-field, :scope > .booking-submit-btn');
        let delay = 0;
        for (const group of groups) {
            if (!group.getClientRects().length) continue;
            const previous = group.getAnimations().find(animation => animation.id === rowRevealId);
            const opacity = previous ? getComputedStyle(group).opacity : .25;
            previous?.cancel();
            const reveal = group.animate([{ opacity }, { opacity: 1 }], {
                duration: 210, delay, easing: 'ease-out', fill: 'backwards'
            });
            reveal.id = rowRevealId;
            delay += 24;
        }
    }

    function setActiveTab(active) {
        if (!clinicTab || !onlineTab) return;
        const alreadyActive = (active === "clinic" ? clinicTab : onlineTab).classList.contains("is-active");
        if (active === "clinic") {
            clinicTab.classList.add("is-active");
            onlineTab.classList.remove("is-active");
            clinicTab.setAttribute("aria-selected", "true");
            onlineTab.setAttribute("aria-selected", "false");
        } else {
            clinicTab.classList.remove("is-active");
            onlineTab.classList.add("is-active");
            clinicTab.setAttribute("aria-selected", "false");
            onlineTab.setAttribute("aria-selected", "true");
        }
        moveTabIndicator();
        if (!alreadyActive) {
            // Available days/slots depend on the appointment type, so a date or slot chosen
            // under the other type must not carry over. Name, phone, email etc. are kept.
            form.dispatchEvent(new CustomEvent("slotreset"));
            const timeSelect = document.getElementById("preferredTime");
            if (timeSelect) timeSelect.innerHTML = '<option value="">Select Time Slot</option>';
            showError("preferredDate", "");
            showError("preferredTime", "");
            animateModeChange();
        }
    }

    // Fix: previously these two tabs each had TWO click listeners attached
    // (one set here, an identical second set further down) which both called
    // setActiveTab redundantly. Consolidated into a single listener per tab
    // that both switches the UI and updates appointmentType.
    let appointmentType = "offline";

    clinicTab?.addEventListener("click", () => {
        setActiveTab("clinic");
        appointmentType = "offline";
        window.__onAppointmentTypeChange?.(appointmentType);
    });
    // Telemedicine note: hover (mouse) or tap (touch) the info icon; Esc / outside tap closes.
    const infoIcon = document.getElementById("onlineConsultInfo");
    const infoTip = document.getElementById("onlineConsultTip");
    function toggleInfoTip(show) {
      if (!infoIcon || !infoTip) return;
      infoTip.hidden = !show;
      infoIcon.classList.toggle("is-open", show);
    }
    infoIcon?.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") toggleInfoTip(true); });
    infoIcon?.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") toggleInfoTip(false); });
    infoIcon?.addEventListener("click", () => toggleInfoTip(infoTip.hidden));
    document.addEventListener("click", (e) => { if (!infoIcon?.contains(e.target)) toggleInfoTip(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleInfoTip(false); });

    onlineTab?.addEventListener("click", () => {
        setActiveTab("online");
        appointmentType = "online";
        window.__onAppointmentTypeChange?.(appointmentType);
    });

    function markFieldState(name, hasError) {
        const field = form[name];
        const fieldElement = Array.isArray(field) ? field[0] : field;
        if (!fieldElement) return;
        fieldElement.classList.toggle("is-invalid", hasError);
        fieldElement.setAttribute("aria-invalid", hasError ? "true" : "false");
        if (name === "preferredDate") {
            const displayField = document.getElementById("preferredDateText");
            if (displayField) {
                displayField.classList.toggle("is-invalid", hasError);
                displayField.setAttribute("aria-invalid", hasError ? "true" : "false");
            }
        }
    }

    function showError(name, message) {
        const errorEl = form.querySelector(`.booking-error[data-error-for="${name}"]`);
        if (errorEl) {
            errorEl.textContent = message || "";
        }
    }

    function clearErrors() {
        form.querySelectorAll(".booking-error").forEach((el) => {
            el.textContent = "";
        });
    }

    function validateEmail(value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    }

    function validatePhone(value) {
        const phoneRegex = /^\+?[0-9\s-]{7,10}$/;
        return phoneRegex.test(value);
    }

    function validateDateNotPast(value) {
        if (!value) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const chosen = new Date(value);
        return chosen >= today;
    }

    const preferredDateInput = document.getElementById("preferredDate");
    const preferredTimeSelect = document.getElementById("preferredTime");
    const reportInput = document.getElementById("report");
    const filePreviewDiv = document.getElementById("filePreview");
    const bookingLoader = document.getElementById("bookingLoader");
    const submitBtn = document.getElementById("submitBtn");

    if (preferredDateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const dd = String(today.getDate()).padStart(2, "0");
        preferredDateInput.setAttribute("min", `${yyyy}-${mm}-${dd}`);
    }

    // FILE PREVIEW
    reportInput?.addEventListener("change", (e) => {
        const file = e.target.files[0];
        filePreviewDiv.innerHTML = "";
        compressedFile = null;

        if (!file) return;

        const isImage = file.type.startsWith("image/");
        const isPdf = file.type === "application/pdf";

        window.trackEvent?.("report_uploaded", {
            file_type: isPdf ? "pdf" : isImage ? "image" : "other"
        });

        if (isImage) {
            // Show compression status
            filePreviewDiv.innerHTML = `
                <div class="preview-container">
                    <div style="text-align: center; padding: 20px;">
                        <p style="margin: 0; color: #666;">Compressing image...</p>
                    </div>
                </div>
            `;

            (async function () {
                try {
                    // Compress the image
                    console.time("compression");

                    compressedFile = await compressImage(file);

                    console.timeEnd("compression");

                    if (!compressedFile) {
                        throw new Error("Compression failed");
                    }

                    const fileName = file.name;
                    const originalSizeKB = (file.size / 1024).toFixed(2);
                    const compressedSizeKB = (compressedFile.size / 1024).toFixed(2);
                    const compressionPercent = Math.round(
                        ((file.size - compressedFile.size) / file.size) * 100
                    );

                    // Create preview from compressed blob
                    const previewReader = new FileReader();
                    previewReader.onload = (event) => {
                        filePreviewDiv.innerHTML = `
                        <div class="preview-container">
                            <img src="${event.target.result}" alt="Preview" class="preview-image" />
                            <div class="preview-info">
                                <p class="preview-name">${fileName}</p>
                                <p class="preview-size">${compressedSizeKB} KB</p>
                            </div>
                        </div>
                    `;
                    };
                    previewReader.readAsDataURL(compressedFile);

                } catch (err) {
                    console.error("Compression error:", err);
                    filePreviewDiv.innerHTML = `
                    <div class="preview-container">
                        <div style="text-align: center; padding: 20px; color: #f44336;">
                            <p>Error compressing image. Please try another file.</p>
                        </div>
                    </div>
                `;
                }
            })();

        } else if (isPdf) {
            // PDFs are not compressed, just show preview
            const fileSize = (file.size / 1024).toFixed(2);
            compressedFile = file; // Use original PDF

            filePreviewDiv.innerHTML = `
                <div class="preview-container">
                    <div class="preview-pdf">
                        <i class="fa-solid fa-file-pdf"></i>
                    </div>
                    <div class="preview-info">
                        <p class="preview-name">${file.name}</p>
                        <p class="preview-size">${fileSize} KB</p>
                    </div>
                </div>
            `;
        }
    });

    // LOAD SLOTS API
    preferredDateInput?.addEventListener("change", async () => {

        const selectedDate = preferredDateInput.value;

        if (!selectedDate) return;

        try {

            const formData = new FormData();

            formData.append("UserId", doctorId);
            formData.append("Date", selectedDate);
            formData.append("Type", appointmentType);

            const response = await fetch(`${API_BASE}/api/Patient_Appointment/getslots`, {
                method: "POST",
                body: formData
            });
            console.log(response);

            const slots = await response.json();

            preferredTimeSelect.innerHTML =
                `<option value="">Select Time Slot</option>`;

            if (!slots || slots.length === 0) {

                preferredTimeSelect.innerHTML =
                    `<option value="">No Slots Available</option>`;

                return;
            }

            slots.forEach(slot => {
                preferredTimeSelect.innerHTML +=
                    `<option value="${slot.id}" data-label="${slot.label}">${slot.label}</option>`;
            });

        } catch (err) {

            console.error(err);

        }
    });

    let isSubmitting = false;

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        clearErrors();

        const fullName = form.fullName.value.trim();
        const email = form.email.value.trim();
        const phone = form.phone.value.trim();
        const preferredDate = form.preferredDate.value;
        const preferredTime = form.preferredTime.value;
        const selectedTimeOption = preferredTimeSelect.selectedOptions[0];
        const preferredTimeLabel = selectedTimeOption ? selectedTimeOption.dataset.label : "";
        const reason = form.reason.value.trim();
        //const report = form.report.value.trim();
        const consentGiven = form.consentCheckbox.checked;

        let isValid = true;

        if (!fullName) {
            showError("fullName", "Please enter your full name.");
            isValid = false;
        }

        if (!email) {
            showError("email", "Please enter your email address.");
            isValid = false;
        } else if (!validateEmail(email)) {
            showError("email", "Please enter a valid email address.");
            isValid = false;
        }

        if (!phone) {
            showError("phone", "Please enter your phone number.");
            isValid = false;
        } else if (iti && phoneUtilsReady && !iti.isValidNumber()) {
            showError("phone", "Please enter a valid phone number.");
            isValid = false;
        }

        if (!preferredDate) {
            showError("preferredDate", "Please select a preferred date.");
            isValid = false;
        } else if (!validateDateNotPast(preferredDate)) {
            showError("preferredDate", "Date cannot be in the past.");
            isValid = false;
        }

        if (!preferredTime) {
            showError("preferredTime", "Please select a time slot.");
            isValid = false;
        }

        if (!reason || reason.length < 10) {
            showError("reason", "Please provide a brief description (min 10 characters).");
            isValid = false;
        }

        //if (!report || report.length == 0) {
        //    showError("report", "Please provide a image");
        //    isValid = false;
        //}

        // Bug fix: the form has `novalidate`, so the native `required` on the
        // consent checkbox was never enforced and nothing here checked it —
        // users could submit without consenting. Now actually validated.
        if (!consentGiven) {
            showError("consentCheckbox", "Please provide consent to proceed.");
            isValid = false;
        }

        if (!isValid) return;

        isSubmitting = true;
        submitBtn.disabled = true;
        submitBtn.style.display = "none";
        filePreviewDiv.style.display = "none";
        bookingLoader.setAttribute("aria-hidden", "false");

        try {
            const formData = new FormData();

            formData.append("DoctorId", doctorId);
            formData.append("FullName", fullName);
            formData.append("Phone", phone);
            formData.append("Email", email);
            formData.append("Date", preferredDate);
            formData.append("Type", appointmentType);

            const dayName = new Date(preferredDate).toLocaleDateString("en-US", { weekday: "long" });

            formData.append("Day", dayName);
            formData.append("SlotId", preferredTime);
            formData.append("Time", preferredTimeLabel);
            formData.append("Reason", reason);

            // Use compressed file if available
            if (compressedFile) {
                formData.append("Upload", compressedFile);
            }

            const response = await fetch(`${API_BASE}/api/Patient_Appointment/patient_appointment`, {
                method: "POST",
                body: formData
            });

            let result;
            let rawText = await response.text();

            try {
                result = JSON.parse(rawText);
            } catch {
                result = null;
            }

            const appointmentTypeResult = result?.data?.type ?? result?.type; // API now nests details under `data`
            const addressMessage = result?.message;

            if (appointmentTypeResult === "online") {
                const meetLink = result?.data?.meetLink ?? result?.meetLink;
                const msg = meetLink
                    ? `Your appointment is confirmed.<br/><br/>Please join 5 minutes before your scheduled time. Check your email for details.`
                    : "Your online consultation has been booked successfully.";
                showPopup(msg, true);
                window.__trackBookingSuccess?.("online");
            } else if (appointmentTypeResult === "offline") {
                const locationHtml = `
        <strong>Appointment Location:</strong><br/>
        ${clinicName || ""}<br/>
        ${clinicAddress || ""}<br/>
        ${clinicDistrict || ""}${clinicState ? ", " + clinicState : ""}${clinicPincode ? " – " + clinicPincode : ""}
    `;
                const msg = `Hello ${fullName},<br/><br/>
    Your Appointment is Confirmed!<br/><br/>
    ${locationHtml}<br/><br/>
    Confirmation details have been sent to your registered email<br/>
    Please arrive 15 minutes before your scheduled appointment to complete any necessary check-in.
`;
                showPopup(msg, true);
                window.__trackBookingSuccess?.("offline");
            } else if (!response.ok) {
                showPopup(addressMessage || "Something went wrong while booking your appointment.", false);
                return;
            }

            form.reset();
            filePreviewDiv.innerHTML = "";
            clearErrors();
            compressedFile = null;
            closeModal();

        } catch (err) {
            console.error(err);
            alert("Something went wrong.");

        }
        finally {
            isSubmitting = false;
            submitBtn.disabled = false;
            submitBtn.style.display = "block";
            filePreviewDiv.style.display = "block";
            bookingLoader.setAttribute("aria-hidden", "true");
        }
    });

    function showPopup(message, success = true) {

        // Remove existing popup if any
        document.getElementById("customPopup")?.remove();

        const popup = document.createElement("div");

        popup.id = "customPopup";

        popup.innerHTML = `
    <div style="
        position:fixed;
        top:0;
        left:0;
        width:100%;
        height:100%;
        background:rgba(0,0,0,.5);
        display:flex;
        justify-content:center;
        align-items:center;
        z-index:999999;
    ">
        <div style="
            background:#fff;
            width:800px;
            max-width:90%;
            border-radius:12px;
            padding:30px;
            text-align:center;
            box-shadow:0 10px 30px rgba(0,0,0,.3);
            animation:popupScale .25s ease;
            font-family:Arial,sans-serif;
        ">

            <div style="
                font-size:calc(65px * var(--type-scale));
                margin-bottom:15px;
                color:${success ? "#28a745" : "#dc3545"};
            ">
                <i class="fa-solid ${success ? "fa-circle-check" : "fa-circle-xmark"}"></i>
            </div>

            <h2 style="
                font-size:calc(22px * var(--type-scale));
                margin:0 0 15px;
                color:#333;
            ">
                ${success ? "Success" : "Error"}
            </h2>

            <p style="
                font-size:calc(16px * var(--type-scale));
                margin:0 0 25px;
                color:#666;
                line-height:1.5;
            ">
                ${message}
            </p>

            <button id="popupOkBtn"
                style="
                    background:${success ? "#28a745" : "#dc3545"};
                    color:#fff;
                    border:none;
                    padding:10px 35px;
                    border-radius:6px;
                    cursor:pointer;
                    font-size:calc(16px * var(--type-scale));
                ">
                OK
            </button>

        </div>
    </div>
    `;

        document.body.appendChild(popup);

        document.getElementById("popupOkBtn").onclick = () => {
            popup.remove();
        };
    }

})();
```

### A.19 `script/chatbot.js` (§13, §38)

Identical on every microsite; copy verbatim and change nothing. It builds the whole widget
itself and appends it to `<body>`. The page only needs the
`<link rel="stylesheet" href="./styles/chatbot.css" id="chatbot-css" />` in `<head>` (keep the
`id`, it stops the script injecting a second stylesheet link) and
`<script src="./script/chatbot.js" defer></script>` at the end of `<body>` (Appendix A.1), plus
`<body data-slug>` and Font Awesome. Don't add a `#chatbot-mount` element or suggestion-chip code.
Same code as parameterization.md §4a; **keep the two copies identical**.

```javascript
(function () {
    /* ── Config ── */
    var BOT_NAME = 'Assistant';
    var BOT_ICON = 'https://storage.googleapis.com/microsite_buck/microsite-ent-1/assets/chatbot-icon.svg';
    var API_BASE = 'https://digidrapi.digidr.app';

    var WELCOME_MSG = "Hi there! 👋 I'm your Assistant. How can I help you today?";

    var SUGGESTIONS = [
        'What services do you offer?',
        'How to get started?',
        'Pricing plans',
        'Book a demo'
    ];

    /* ── Inject CSS ── */
    (function injectCSS() {
        if (document.getElementById('chatbot-css')) return;
        var link = document.createElement('link');
        link.id = 'chatbot-css';
        link.rel = 'stylesheet';
        link.href = './styles/chatbot.css';
        document.head.appendChild(link);
    })();

    /* ── Build HTML ── */
    function svgSend() {
        return '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22 2L11 13" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
    }

    function escHtml(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getTime() {
        var d = new Date();
        var h = d.getHours(), m = d.getMinutes();
        var ampm = h >= 12 ? 'PM' : 'AM';
        h = h % 12 || 12;
        return h + ':' + (m < 10 ? '0' : '') + m + ' ' + ampm;
    }

    var widgetHTML =
        '<div class="chatbot-fab-wrap" id="chatbotFabWrap">' +

        '<div class="chatbot-backdrop" id="chatbotBackdrop" aria-hidden="true"></div>' +

        /* Chat window */
        '<div class="chatbot-window" id="chatbotWindow" style="display:none;" role="dialog" aria-modal="true" aria-label="' + BOT_NAME + ' chat window">' +

        /* Header */
        '<div class="chatbot-header">' +
        '<div class="chatbot-header-avatar">' +
        '<img src="' + BOT_ICON + '" alt="' + BOT_NAME + '">' +
        '</div>' +
        '<div class="chatbot-header-info">' +
        '<p class="chatbot-header-name">' + BOT_NAME + '</p>' +
        '</div>' +
        '<button type="button" class="chatbot-header-close" id="chatbotCloseBtn" aria-label="Close chat">' +
        /* This microsite loads Font Awesome, not Material Symbols */
        '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' +
        '</button>' +
        '</div>' +

        /* Messages */
        '<div class="chatbot-messages" id="chatbotMessages" role="log" aria-live="polite" aria-label="Chat messages"></div>' +

        /* Input */
        '<div class="chatbot-input-area">' +
        '<div class="chatbot-input-wrap">' +
        '<textarea class="chatbot-input" id="chatbotInput" placeholder="Type your message…" rows="1" aria-label="Type your message"></textarea>' +
        '</div>' +
        '<button class="chatbot-send-btn" id="chatbotSendBtn" aria-label="Send message" disabled>' + svgSend() + '</button>' +
        '</div>' +

        /* Footer */
        '<div class="chatbot-footer">Informational only, not medical advice.<br>Consult your doctor</div>' +

        '</div>' +

        /* FAB */
        '<button class="chatbot-fab" id="chatbotFab" aria-label="Open Assistant" aria-expanded="false" aria-controls="chatbotWindow">' +
        '<img class="chatbot-fab-logo" src="' + BOT_ICON + '" alt="" aria-hidden="true">' +
        '<span class="chatbot-fab-text">Ask Doctor</span>' +
        '<span class="chatbot-badge" id="chatbotBadge" aria-label="1 new message">1</span>' +
        '</button>' +

        '</div>';

    /* ── Mount ── */
    var mount = document.getElementById('chatbot-mount');
    if (mount) {
        mount.outerHTML = widgetHTML;
    } else {
        var div = document.createElement('div');
        div.innerHTML = widgetHTML;
        document.body.appendChild(div.firstElementChild);
    }

    /* ── DOM References ── */
    var wrap = document.getElementById('chatbotFabWrap');
    var fab = document.getElementById('chatbotFab');
    var closeBtn = document.getElementById('chatbotCloseBtn');
    var backdrop = document.getElementById('chatbotBackdrop');
    var window_ = document.getElementById('chatbotWindow');
    var messagesEl = document.getElementById('chatbotMessages');
    var inputEl = document.getElementById('chatbotInput');
    var sendBtn = document.getElementById('chatbotSendBtn');
    var suggWrap = document.getElementById('chatbotSuggestionsWrap');
    var suggestions = document.getElementById('chatbotSuggestions');
    var suggPrev = document.getElementById('chatbotSuggPrev');
    var suggNext = document.getElementById('chatbotSuggNext');
    var badge = document.getElementById('chatbotBadge');

    var isOpen = false;
    var hasOpened = false;

    /* ── Helpers ── */
    function addMessage(text, sender) {
        /* sender: 'bot' | 'user' */
        var msgEl = document.createElement('div');
        msgEl.className = 'chatbot-msg ' + sender;

        if (sender === 'bot') {
            msgEl.innerHTML =
                '<div class="chatbot-msg-avatar"><img src="' + BOT_ICON + '" alt="bot"></div>' +
                '<div>' +
                '<div class="chatbot-msg-bubble">' + escHtml(text) + '</div>' +
                '<div class="chatbot-msg-time">' + getTime() + '</div>' +
                '</div>';
        } else {
            msgEl.innerHTML =
                '<div>' +
                '<div class="chatbot-msg-bubble">' + escHtml(text) + '</div>' +
                '<div class="chatbot-msg-time">' + getTime() + '</div>' +
                '</div>';
        }

        messagesEl.appendChild(msgEl);
        scrollToBottom();
    }

    function showTyping() {
        var el = document.createElement('div');
        el.className = 'chatbot-typing';
        el.id = 'chatbotTyping';
        el.innerHTML =
            '<div class="chatbot-msg-avatar"><img src="' + BOT_ICON + '" alt="bot"></div>' +
            '<div class="chatbot-typing-dots"><span></span><span></span><span></span></div>';
        messagesEl.appendChild(el);
        scrollToBottom();
    }

    function hideTyping() {
        var el = document.getElementById('chatbotTyping');
        if (el) el.remove();
    }

    function scrollToBottom() {
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function addDivider(label) {
        var el = document.createElement('div');
        el.className = 'chatbot-divider';
        el.textContent = label;
        messagesEl.appendChild(el);
    }

    function openChat() {
        isOpen = true;
        wrap.classList.add('is-open');
        fab.setAttribute('aria-expanded', 'true');
        if (backdrop) backdrop.setAttribute('aria-hidden', 'false');
        window_.style.display = 'flex';
        window_.classList.remove('is-closing');

        /* Chip widths are 0 while the window is display:none */
        if (typeof updateSuggArrows === 'function') updateSuggArrows();

        if (!hasOpened) {
            hasOpened = true;
            addDivider('Today');
            addMessage(WELCOME_MSG, 'bot');
        }

        /* Hide badge */
        if (badge) badge.style.display = 'none';

        /* Focus input after animation */
        setTimeout(function () { inputEl.focus(); }, 330);
        syncKeyboard();
    }

    /* ── Mobile keyboard: dock the window flush against the on-screen keyboard ── */
    var kbBaseHeight = 0; /* tallest visible height seen = no-keyboard height */
    function syncKeyboard() {
        var vv = window.visualViewport;
        if (!vv || !isOpen || window.innerWidth > 480) {
            wrap.classList.remove('is-kb-open');
            return;
        }
        /* Works whether the browser shrinks only the visual viewport or the layout too */
        if (!kbBaseHeight || vv.height > kbBaseHeight) kbBaseHeight = vv.height;
        var offset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
        var kbOpen = (kbBaseHeight - vv.height) > 120;
        wrap.classList.toggle('is-kb-open', kbOpen);
        if (kbOpen) {
            wrap.style.setProperty('--chatbot-vvh', vv.height + 'px');
            wrap.style.setProperty('--chatbot-kb-offset', offset + 'px');
            scrollToBottom();
        }
    }
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', syncKeyboard);
        window.visualViewport.addEventListener('scroll', syncKeyboard);
        window.addEventListener('orientationchange', function () { kbBaseHeight = 0; });
    }

    function closeChat() {
        isOpen = false;
        wrap.classList.remove('is-open');
        wrap.classList.remove('is-kb-open');
        kbBaseHeight = 0;
        fab.setAttribute('aria-expanded', 'false');
        fab.setAttribute('aria-label', 'Open Assistant');
        if (backdrop) backdrop.setAttribute('aria-hidden', 'true');
        window_.classList.add('is-closing');

        setTimeout(function () {
            window_.style.display = 'none';
            window_.classList.remove('is-closing');
            if (fab && fab.focus) fab.focus();
        }, 220);
    }

    /* ── Send message → real MicrositeChat API call ── */
    function sendMessage(text) {
        text = text.trim();
        if (!text) return;

        /* Hide suggestions after first interaction */
        if (suggWrap) suggWrap.style.display = 'none';

        addMessage(text, 'user');
        inputEl.value = '';
        inputEl.style.height = 'auto';
        sendBtn.disabled = true;

        var slug = document.body.dataset.slug || '';

        showTyping();

        var formData = new FormData();
        formData.append('Message', text);

        fetch(API_BASE + '/api/MicrositeChat?slug=' + encodeURIComponent(slug), {
            method: 'POST',
            body: formData
        })
            .then(function (res) {
                if (!res.ok) {
                    throw new Error('MicrositeChat request failed: ' + res.status);
                }
                return res.json();
            })
            .then(function (data) {
                hideTyping();
                var reply =
                    (data && (data.reply || data.message || data.answer || data.response)) ||
                    "Thanks for your message! Our team will get back to you shortly. For immediate assistance, please call or visit our support page.";
                addMessage(reply, 'bot');
            })
            .catch(function (err) {
                console.error('MicrositeChat error:', err);
                hideTyping();
                addMessage(
                    "Sorry, I'm having trouble responding right now. Please call or visit our support page for immediate assistance.",
                    'bot'
                );
            });
    }

    /* ── Auto-resize textarea ── */
    inputEl.addEventListener('input', function () {
        sendBtn.disabled = !inputEl.value.trim();
        inputEl.style.height = 'auto';
        inputEl.style.height = Math.min(inputEl.scrollHeight, 100) + 'px';
    });

    /* ── Send on Enter (Shift+Enter for newline) ── */
    inputEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!sendBtn.disabled) sendMessage(inputEl.value);
        }
    });

    /* ── Button events ── */
    fab.addEventListener('click', function () {
        if (!isOpen) openChat();
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeChat);
    }

    if (backdrop) {
        backdrop.addEventListener('click', closeChat);
    }

    sendBtn.addEventListener('click', function () {
        sendMessage(inputEl.value);
    });

    /* ── Suggestion chips ── */
    

    /* ── Close on Escape ── */
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && isOpen) closeChat();
    });

    /* ── Close on outside click ── */
    document.addEventListener('click', function (e) {
        if (isOpen && !wrap.contains(e.target)) {
            closeChat();
        }
    });

    /* ── Collapse/Expand FAB on scroll ── */
    function initScrollCollapse() {
        if (!fab) return;
        var lastScrollY = window.pageYOffset || document.documentElement.scrollTop;
        var ticking = false;
        var threshold = 10;

        function onScroll() {
            var currentScrollY = window.pageYOffset || document.documentElement.scrollTop;

            if (currentScrollY <= 50) {
                fab.classList.remove('is-collapsed');
                lastScrollY = currentScrollY;
                ticking = false;
                return;
            }

            var diff = currentScrollY - lastScrollY;
            if (Math.abs(diff) >= threshold) {
                if (diff > 0) {
                    fab.classList.add('is-collapsed');
                } else {
                    fab.classList.remove('is-collapsed');
                }
                lastScrollY = currentScrollY;
            }

            ticking = false;
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                window.requestAnimationFrame(onScroll);
                ticking = true;
            }
        }, { passive: true });
    }

    initScrollCollapse();

})();
```

---

### A.20 Myth Busters integration (46)

Implementation source: [Gastroenterology 23 male](Gastroenterology/microsite-gastroenterology-23-male/).
The home invitation markup, integration CSS and invitation JavaScript below are
copied from that site. The page mount replaces only its doctor-specific storage
key with `[practice-slug]`. Replace that placeholder and use the destination
specialty's approved content, custom-element name and bundle. Keep the supplied
page and deck layout; apply the destination site's colour tokens as described in
section 46. Do not replace the site's existing home layout with the reference home.

| Reference file | Use |
|---|---|
| [index.html](Gastroenterology/microsite-gastroenterology-23-male/index.html) | Header link and `.myths-peek` invitation below. |
| [myth-busters.html](Gastroenterology/microsite-gastroenterology-23-male/myth-busters.html) | Secondary-page shell, Back to profile, widget mount and shared services. |
| [styles/gastro-myths.css](Gastroenterology/microsite-gastroenterology-23-male/styles/gastro-myths.css) | Full integration stylesheet below, including mobile, safe-area, overlay and reduced-motion rules. |
| [script/myths-invitation.js](Gastroenterology/microsite-gastroenterology-23-male/script/myths-invitation.js) | Complete home-only behaviour below. |
| [script/digidr-gastroenterology-myths.js](Gastroenterology/microsite-gastroenterology-23-male/script/digidr-gastroenterology-myths.js) | Complete themed Gastroenterology deck, including its content, embedded fonts and interactions. Copy the actual file for a Gastroenterology build; the mount and colour excerpt below do not replace this bundle. |

**Header, footer and assets.** Load the integration CSS after the site's existing
styles on both pages. Add the header link in section 3's order on both desktop and
mobile; add `aria-current="page"` only on the Myth Busters destination. Use the
footer link in the existing footer group. Keep the rest of each practice's shell,
quick-action rail with the same doctor QR image and A.2b assets, and shared scripts, including analytics before other page scripts.

```html
<!-- Both page heads, after the site's styles -->
<link rel="stylesheet" href="./styles/gastro-myths.css">

<!-- Header navigation; add aria-current="page" on myth-busters.html -->
<a href="myth-busters.html" data-ga-event="nav_link_click" data-ga-label="Mythbuster">Mythbuster</a>

<!-- Footer navigation -->
<a href="myth-busters.html" data-ga-event="footer_nav_link_click" data-ga-label="Myth Busters">Myth Busters</a>

<!-- index.html only, near the end of body -->
<script defer src="./script/myths-invitation.js"></script>

<!-- myth-busters.html only, near the end of body -->
<script defer src="./script/digidr-gastroenterology-myths.js"></script>
```

**Home invitation.** Place this once outside the home sections, near the end of
`<body>`. Retain `hidden`, the separate close button and the CTA tracking hooks.
The question below belongs to the Gastroenterology catalogue; use a real question
from the destination specialty's catalogue when adapting it.

```html
<aside class="myths-peek" aria-label="Digestive Health Myth Busters" hidden>
  <div class="myths-peek-head">
    <svg class="myths-peek-art" viewBox="0 0 52 46" aria-hidden="true" focusable="false">
      <rect x="6" y="7" width="27" height="34" rx="5" transform="rotate(-14 20 24)" fill="var(--brand-light)" stroke="currentColor"/>
      <g transform="rotate(7 29 23)">
        <rect x="14" y="4" width="29" height="36" rx="5" fill="currentColor"/>
        <path class="myths-peek-mark" d="M24.5 15c.7-4.8 10-5.2 10 .8 0 3-4.8 3.3-4.8 7m0 4.5v.5" fill="none" stroke="white" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M18 9h3m15 26h3" stroke="white" stroke-linecap="round"/>
      </g>
      <path d="m45 2 .9 2.8L49 6l-3.1 1.1L45 10l-1-2.9L41 6l3-1.2Z" fill="var(--accent)"/>
    </svg>
    <strong>Myth or fact?</strong>
    <button class="myths-peek-close" type="button" aria-label="Dismiss Myth Busters invitation">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8"/></svg>
    </button>
  </div>
  <p class="myths-peek-question">Does spicy food cause stomach ulcers?</p>
  <a class="myths-peek-link" href="myth-busters.html" data-ga-event="myth_busters_card_click" data-ga-label="Floating invitation">
    <span class="myths-peek-title"><span class="myths-peek-verb">Explore </span>Myth Busters</span>
    <span class="myths-peek-action">Flip a card</span>
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="var(--brand-light)"/><path d="M7.5 12h9m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </a>
</aside>
```

**Myth Busters page content.** Put this between the practice's shared header and
its existing booking/consent/footer components. The widget supplies the page's
main heading; do not add a duplicate hero or rearrange the deck. Keep only one
`#chatbot-mount` on this page, in the tools row shown here. Update the no-JavaScript
fallback to an appropriate approved source when changing specialties.

```html
<main id="main-content" class="myths-page">
  <div class="container">
    <div class="myths-tools">
      <a class="myths-back" href="index.html" data-ga-event="nav_link_click" data-ga-label="Back to profile"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i> Back to profile</a>
      <div id="chatbot-mount"></div>
    </div>
    <digidr-gastroenterology-myths storage-key="[practice-slug]" data-clarity-mask="true"></digidr-gastroenterology-myths>
    <noscript>Enable JavaScript to explore the illustrated myths. You can also read the <a href="https://www.niddk.nih.gov/health-information/digestive-diseases" target="_blank" rel="noopener noreferrer">NIDDK digestive diseases guide</a>.</noscript>
  </div>
</main>
```

For the `-param` version, keep the same markup and use these substitutions:

| Static example | Template |
|---|---|
| `href="myth-busters.html"` | `href="/{{slug}}/myth-busters"` in header, footer and invitation |
| `href="index.html"` | `href="/{{slug}}"` for Back to profile |
| `href="index.html#services"` (and other home anchors) | `href="/{{slug}}#services"` with the existing anchor ID |
| `storage-key="[practice-slug]"` | `storage-key="{{slug}}"` |
| `./styles/gastro-myths.css` | `{{path}}/styles/gastro-myths.css` |
| `data-qrcode="./assets/qr%20code.webp"` | `data-qrcode="{{qrcode}}"` on the shared header rail |
| `./styles/profile-qr.css` and `./script/profile-qr.js` | `{{path}}/styles/profile-qr.css` and `{{path}}/script/profile-qr.js` with the same release versions as Home |
| `./script/myths-invitation.js` | `{{path}}/script/myths-invitation.js` |
| `./script/digidr-gastroenterology-myths.js` | `{{path}}/script/digidr-gastroenterology-myths.js` |

Also substitute the practice identity, page metadata, shared header/footer fields
and booking configuration using the existing parameterization contract. Test the
rendered routes and asset URLs, not raw Mustache HTML.

**Integration stylesheet: `styles/gastro-myths.css`.** Copy the whole block so the
bottom attachment, mobile card, overlay suppression and chatbot separation stay
together. The `.myths-invite*` rules support the reference's optional in-page card;
that card is not required and is not a substitute for `.myths-peek`.

```css
/* Public integration styles for the invitations and deck page. */
.myths-invite { padding: 20px 0; }
.myths-invite-panel {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: clamp(16px, 3vw, 44px);
  padding: clamp(20px, 3vw, 42px);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl, 28px);
  background: linear-gradient(110deg, var(--brand-light), var(--surface) 72%);
}
.myths-invite img {
  width: clamp(96px, 13vw, 164px); height: auto; object-fit: contain;
}
.myths-invite h2 { font-size: var(--section-title-size); line-height: 1.15; margin-bottom: 6px; }
.myths-invite p { margin: 0; color: var(--muted); }
.myths-invite a {
  display: inline-flex; align-items: center; justify-content: center; min-height: 44px;
  padding: 9px 21px; border-radius: 999px; background: var(--accent); color: white;
  font-weight: 700; text-decoration: none;
}
.myths-invite a:hover, .myths-invite a:focus-visible { background: var(--accent-dark); color: white; }

.myths-peek {
  --peek-inset: clamp(12px, 1.5vw, 22px);
  --peek-bottom-padding: calc(12px + env(safe-area-inset-bottom));
  --peek-hover-lift: 32px;
  position: fixed;
  z-index: 90;
  left: max(var(--peek-inset), env(safe-area-inset-left));
  /* Slide the padded base into view so the card stays attached throughout the lift. */
  bottom: calc(0px - var(--peek-hover-lift));
  box-sizing: border-box;
  width: min(272px, calc(100% - 88px - env(safe-area-inset-left) - env(safe-area-inset-right)));
  padding: 20px 15px calc(var(--peek-bottom-padding) + var(--peek-hover-lift));
  border: 1px solid var(--border);
  border-bottom: 0;
  border-radius: 18px 18px 0 0;
  background: var(--brand);
  box-shadow: 0 0 8px 1px color-mix(in srgb, var(--brand) 28%, transparent),
              0 0 24px 4px color-mix(in srgb, var(--brand) 20%, transparent);
  color: white;
}
.myths-peek[hidden] { display: none; }
.myths-peek-head { display: flex; align-items: center; gap: 8px; }
.myths-peek-art { display: block; width: 48px; height: 42px; flex: none; color: var(--brand-light); }
.myths-peek-art > rect { fill: var(--accent); }
.myths-peek-art > path { fill: var(--brand-light); }
.myths-peek-art g path { stroke: var(--brand-dark); }
.myths-peek-mark { transform-origin: 50% 55%; transform-box: fill-box; }
.myths-peek-head strong { color: var(--brand-light); font: 800 1rem/1.2 var(--font-heading, system-ui); }
.myths-peek-close {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  margin: -6px -10px 0 auto;
  padding: 0;
  align-self: flex-start;
  flex: 0 0 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--brand-light);
  cursor: pointer;
}
.myths-peek-close svg { width: 16px; height: 16px; }
.myths-peek .myths-peek-question {
  margin: 9px 0 14px;
  color: white;
  font: 800 1.22rem/1.25 var(--font-heading, system-ui);
  text-wrap: pretty;
}
.myths-peek .myths-peek-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-height: 50px;
  border-top: 1px solid color-mix(in srgb, white 35%, transparent);
  color: white;
  font: 750 1rem/1.3 var(--font-heading, system-ui);
  text-decoration: none;
}
.myths-peek-link::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}
.myths-peek-link svg { color: var(--brand-dark); width: 24px; height: 24px; flex: none; }
.myths-peek-link span { color: inherit; }
.myths-peek-action { display: none; }
.myths-peek-close:hover { color: var(--brand-dark); background: var(--brand-light); }
.myths-peek .myths-peek-link:hover { color: var(--brand-light); }
.myths-peek :is(a, button):focus-visible { outline: 2px solid white; outline-offset: 1px; }
body:has(.chatbot-fab-wrap.is-open, .booking-modal.is-open, .gallery-lightbox.is-open, #consentModal.is-open, #customPopup, #mainNav.open) .myths-peek { visibility: hidden; }
@media (prefers-reduced-motion: no-preference) {
  .myths-peek { animation: myths-peek-arrive .55s cubic-bezier(.22,.82,.25,1) both; }
  .myths-peek-mark { animation: myths-peek-beat 1.3s .55s 2; }
}
.myths-peek:has(:focus-visible) { bottom: 0; }
@media (hover: hover) and (pointer: fine) {
  .myths-peek:hover { bottom: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .myths-peek { transition: bottom .18s ease-out; }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .myths-peek-art { overflow: visible; }
  .myths-peek-art > rect {
    transform-origin: 20px 24px;
    transform: rotate(-14deg);
    transition: transform .24s ease-out;
  }
  .myths-peek-art > g {
    transform-origin: 29px 23px;
    transform: rotate(7deg);
    transition: transform .28s ease-out;
  }
  .myths-peek-link svg { transition: transform .2s ease-out; }
  .myths-peek:is(:hover, :focus-within) .myths-peek-art > rect {
    transform: translate(-3px, 1px) rotate(-31deg);
  }
  .myths-peek:is(:hover, :focus-within) .myths-peek-art > g {
    transform: translate(2px, -1px) rotate(18deg);
  }
  .myths-peek-link:is(:hover, :focus-visible) svg { transform: translateX(3px); }
}
@media (max-width: 640px) and (prefers-reduced-motion: no-preference),
       (min-width: 1101px) and (prefers-reduced-motion: no-preference) {
  .myths-peek-art {
    transform-origin: 50% 80%;
    animation: myths-peek-tilt 1.6s ease-in-out .55s infinite alternate;
  }
  .myths-peek-mark { animation-iteration-count: infinite; }
}
@keyframes myths-peek-tilt {
  from { transform: none; }
  to { transform: translateY(-2px) rotate(-6deg); }
}
@keyframes myths-peek-arrive {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}
@keyframes myths-peek-beat {
  0%, 40%, 100% { transform: scale(1); }
  12% { transform: scale(1.18); }
  25% { transform: scale(1.03); }
  32% { transform: scale(1.1); }
}
.myths-page { padding: 16px 0 clamp(30px, 4vw, 60px); }
.myths-back {
  display: inline-flex; align-items: center; gap: 8px; min-height: 44px;
  margin-bottom: 12px; color: var(--brand); font-weight: 700; text-decoration: none;
}
.myths-back:hover { color: var(--brand-dark); text-decoration: underline; }
.myths-page digidr-gastroenterology-myths { display: block; min-width: 0; }
@media (max-width: 640px) {
  .myths-peek {
    --peek-bottom-padding: env(safe-area-inset-bottom);
    --peek-hover-lift: 16px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 44px;
    align-items: center;
    width: min(224px, calc(100% - 88px - env(safe-area-inset-left) - env(safe-area-inset-right)));
    padding: 0 0 calc(var(--peek-bottom-padding) + var(--peek-hover-lift));
    border-color: var(--brand);
    border-radius: 16px 16px 0 0;
  }
  .myths-peek-head { display: contents; }
  .myths-peek-head strong, .myths-peek-question, .myths-peek-verb { display: none; }
  .myths-peek-art {
    grid-area: 1 / 1;
    width: 40px;
    height: 38px;
    margin-left: 9px;
    color: var(--brand-light);
    pointer-events: none;
  }
  .myths-peek-close {
    grid-area: 1 / 2;
    align-self: center;
    width: 44px;
    margin: 0;
    color: var(--brand-light);
  }
  .myths-peek-close:hover { color: white; background: color-mix(in srgb, white 12%, transparent); }
  .myths-peek .myths-peek-link {
    grid-area: 1 / 1;
    display: grid;
    grid-template-columns: auto 16px;
    place-content: center start;
    gap: 2px 3px;
    min-height: 74px;
    padding: 7px 0 7px 56px;
    border: 0;
    color: white;
  }
  .myths-peek-title { grid-column: 1 / -1; font: 800 1.1rem/1.2 var(--font-heading, system-ui); }
  .myths-peek-link .myths-peek-action {
    display: block;
    color: var(--brand-light);
    font: 600 .9rem/1.3 var(--font-body, system-ui);
  }
  .myths-peek-link svg { width: 16px; height: 16px; color: var(--brand-light); }
  .myths-peek-link svg circle { display: none; }
  .myths-peek .myths-peek-link:hover { color: white; }
  .myths-peek :is(a, button):focus-visible { outline-color: white; outline-offset: -3px; }
  .myths-invite-panel { grid-template-columns: auto minmax(0, 1fr); gap: 12px 16px; }
  .myths-invite img { width: clamp(62px, 16vw, 90px); }
  .myths-invite a { grid-column: 2; justify-self: start; }
  .myths-page { padding-top: 4px; }
  .myths-back { margin-bottom: 5px; }
}
@media (max-width: 1100px) {
  .myths-tools {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 6px 12px;
    min-height: 58px;
    margin-bottom: 8px;
  }
  .myths-tools .myths-back { margin: 0; }
  .myths-tools .chatbot-fab-wrap:not(.is-open) { position: relative; inset: auto; z-index: auto; }
  .myths-tools .chatbot-fab-wrap:not(.is-open) .chatbot-fab { position: relative; inset: auto; }
}
/* Give the expanded chat label a separate tap area beside the mobile invitation. */
@media (max-width: 400px) {
  body:has(.myths-peek:not([hidden])) .chatbot-fab-wrap:not(.is-open):has(.chatbot-fab:not(.is-collapsed)) {
    bottom: calc(100px + env(safe-area-inset-bottom));
  }
}
```

**Home invitation behaviour: `script/myths-invitation.js`.** Keep `.hero-section`,
`.site-header`, `.myths-peek` and `.myths-peek-close` in the destination markup.
This code deliberately dismisses the invitation for the current page view, with
no new storage key or cross-page dismissal preference.

```js
(() => {
  const card = document.querySelector('.myths-peek');
  const hero = document.querySelector('.hero-section');
  if (!card || !hero) return;

  const header = document.querySelector('.site-header');
  let heroObserver;
  function observeHero() {
    heroObserver?.disconnect();
    const headerHeight = header?.offsetHeight || 0;
    heroObserver = new IntersectionObserver(([entry]) => {
      card.hidden = entry.isIntersecting || entry.boundingClientRect.bottom > headerHeight;
    }, { rootMargin: `-${headerHeight}px 0px 0px` });
    heroObserver.observe(hero);
  }

  observeHero();
  const headerObserver = new ResizeObserver(observeHero);
  if (header) headerObserver.observe(header);

  card.querySelector('.myths-peek-close').addEventListener('click', () => {
    headerObserver.disconnect();
    heroObserver.disconnect();
    card.hidden = true;
  });
})();
```

**Deck colour integration.** This is the `:host` rule from the reference's bundled
shadow-root stylesheet. It shows how site tokens reach the deck; it is already
inside the bundle and is not an additional rule to paste into `style.css`.
Preserve the remaining widget stylesheet and its layout. The four `--myth-*`
properties are internal colour mixes derived from the practice's existing tokens.

```css
:host{
  display:block;container-type:inline-size;container-name:myth-widget;
  --myth-wash:color-mix(in srgb, var(--brand-light) 44%, var(--surface));
  --myth-highlight:color-mix(in srgb, var(--accent) 32%, var(--surface));
  --myth-accent-wash:color-mix(in srgb, var(--accent) 7%, var(--surface));
  --myth-accent-border:color-mix(in srgb, var(--accent) 40%, var(--surface));
  background:var(--bg);color:var(--text);color-scheme:light;font:16px/1.5 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif
}
```

Follow [verification.md section V](verification.md#v-myth-busters-page-and-bottom-attached-home-invitation)
for the matching reference excerpts, bottom-edge check and browser acceptance cases.
