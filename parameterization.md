# Microsite Parameterization Playbook

Use this playbook to convert a finished microsite into a Mustache-style template that the DigiDr
backend renders for each doctor. It covers placeholders, markup, head and SEO files, JavaScript
changes, shared assets (Appendix P) and release checks. The shared header code lives in
[AGENTS.md A.2a](AGENTS.md#a2a-quick-action-rail) and [A.2b](AGENTS.md#a2b-adaptive-qr-card).

> **IMPORTANT — Step 3 static image URLs (mandatory).** In the `-param` version, static
> content images must use
> `https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/<actual-image-filename>`.
> Keep `{{slug}}` as the backend placeholder and preserve the actual filename and extension.
> For example:
> `https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/family-consultation.jpg`.
> **Dynamic images are excluded.** Keep the doctor portrait `{{profile}}`, QR image URL `{{qrcode}}` and
> gallery mapping `{{#images}}` / `{{image}}`. Preserve these backend URLs.
> This applies during Step 3; the original non-parameterized site's image paths stay unchanged.

> **JavaScript scope during conversion.** Apply the stat counter (§4),
> chatbot widget (§4a), booking/appointment code (§4b, §4c), profile rail and adaptive QR module (§5c), research initializer (§5d), doctor FAQ initializer (§5e), video initializer (§5f) and conditional gallery (§5h). Do not modify any
> other `script/*.js` code until the backend team's code is available for it (analytics,
> banner and auto-open-modal, see §5).

Conversion history for this workspace (which templates are done, what was found on the live
sites) is kept separately in [parameterization-log.md](parameterization-log.md).

---

## 0. Conventions

**Keep the standalone site complete.** The non-param site is a working preview of every designed section, including Research & Articles, videos, Gallery, FAQ and practice-specific content. Use supplied material or clearly identified, relevant examples. Preserve its populated state throughout conversion. An empty backend record must never strip sections from the source.

**Render the template from the current doctor’s data.** Match the standalone design and interactions when populated. Remove preview-only records from template HTML, scripts and fallback branches. Apply the documented flags and valid-record rules independently to each optional section and every shortcut to it. Keep required sections, approved static specialty content and documented fallbacks. Campaigns, the Facebook feed and live booking continue to use their own activation rules.

**Naming convention:** once a template is fully parameterized, its folder gets the suffix
`-param` after its gender (e.g. `<Specialty>/microsite-<specialty>-1-male` →
`<Specialty>/microsite-<specialty>-1-male-param`). Use the same gender as the source;
keep any `-assigned` suffix last (`-male-param-assigned`). See AGENTS.md §20 for the
complete naming rule. A folder without `-param` has not been converted. Complete the
rename locally when conversion finishes; do not commit or push unless explicitly requested.

The suffix is a **repo folder name only**. Static content image URLs use the backend's
`{{slug}}` as the bucket folder, never the repository folder name or a `-param` suffix:
`https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/<actual-image-filename>`.
Replace older hardcoded template-folder image URLs during conversion.

Rules that apply to every conversion:
- **Calendar must use `availableDays`.** Piece 1 of §4b only loads the days; the date-picker
  `render()` must also disable days not in the set:
  `const isUnconfiguredDay = availableDays && availableDays.size > 0 && !availableDays.has(dayName);`
  then `if (cellDate < today || isUnconfiguredDay)`. Loading without this lets patients pick
  days the doctor doesn't work. (The §4c code already does this.)
- **Remove demo `<option>`s from `#preferredTime`.** Keep only
  `<option value="">Select Time Slot</option>`; the slots API fills the rest. Demo values would
  otherwise be submitted as a `SlotId` if the slots call fails.
- **Static content images — important.** About/Philosophy photos, static background images
  and other static section imagery use
  `https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/<actual-image-filename>`.
  Do not leave relative `assets/` paths, `{{path}}/assets/` paths or hardcoded template-folder
  GCS paths in the `-param` version. `{{path}}` stays for CSS/JS only. Preserve each actual
  filename and extension; `abc.jpg` in an example is not a filename to ship. Apply the rule
  to each static image reference, including `src`, `srcset` and background-image sources.
  Resolve `{{slug}}` through the backend-rendered markup; do not put an unresolved Mustache
  tag into an ordinary, untemplated CSS or JavaScript file. Doctor profile, QR and gallery
  images keep their existing dynamic placeholders. Configurable banner fields remain
  backend-provided values rather than being converted into static filenames.
- **The big profile image appears only once on the site.** The large doctor photo
  (`{{profile}}`) is rendered in exactly one place: the **hero section** *or* the **About
  section**, depending on the microsite template's layout. Never show the big profile image in
  both. The section that does not carry it must not duplicate it, and uses a static,
  template-owned image if it needs one (the `{{slug}}` GCS URL per the rule above). Keep
  that image's filename fixed: do not replace it with `{{profile}}` or a new image-content
  placeholder, and do not wrap it in a `{{#has…}}` block. The URL's `{{slug}}` is required;
  the filename stays static. Gallery images retain their separate dynamic loop.
- **Small profile image stays in the header and footer, as usual.** The compact/avatar-size
  `{{profile}}` image in the header (logo area) and the footer is unchanged and is not
  affected by the "only once" rule above — that rule applies to the *big* profile image only.
  The Physician JSON-LD `image` uses `{{profile}}`. Social preview images use `{{ogimage}}` (§3).
  The QR invitation, card and exported PNG reuse the header avatar. The QR itself comes from `{{qrcode}}` (§5c).
- **Disabled-social CSS:** if the template has no `.is-disabled` / `data-tooltip` styling for
  social icons, add the block in §1.1 (it dims the glyph and surface, not the whole element, so
  the "Not Enabled" tooltip stays readable). Also add `html, body { overflow-x: clip; }` so the
  hidden tooltip of the last icon in a row can't cause sideways scroll.
- **Page links use `{{slug}}`, no `.html`.** Every relative link to another page (nav, logo,
  footer, legal-page back button, consent modal) is `/{{slug}}/<page-name>`, e.g. `/{{slug}}`,
  `/{{slug}}/#services`, `/{{slug}}/privacy-policy`, `/{{slug}}/terms-of-service`. See §6.
- Keep the hero registration label visible. Wrap the number in the existing `hasmic` flag and display `NA` when the flag or number is missing.
- Keep the **Blog** anchor and its analytics attributes inside an HTML comment between Mythbuster and Dr Login in every full header, including Myth Busters. Preserve `<!-- <a href="#" data-ga-event="nav_link_click" data-ga-label="Blog">Blog</a> -->` when converting the source to `-param`. Rendering must leave Blog out of both desktop and mobile navigation. No page, route or `{{#hasBlog}}` flag is needed.
- **Verify each template** by rendering it with sample data (long name, `15+`, `20,000+`, some
  `has*`/`no*` flags each way, some `has_`/`no_` section texts each way) and checking no `{{…}}`
  is left and every section opens/closes in balance.
- **Smoke test: no stray placeholders on the rendered page (mandatory, after every
  conversion).** After rendering with dummy data, look at what a visitor actually sees, not
  just the source. A leftover tag shows up as literal text such as `📍 {{CITY}} AND ONLINE` in
  the hero. Do all of these on `index.html`, `privacy-policy.html` and
  `terms-of-service.html`, at desktop and 390px width:
  1. **Scan the rendered DOM text and attributes.** In a real browser (or jsdom), run
     `document.body.innerText` and the serialized HTML through a case-insensitive search for
     `{{`, `}}`, `{{#`, `{{/` and `{{^`. Zero hits is the only pass. Also check `<title>`,
     `<meta>` content, JSON-LD, `alt`/`aria-label`/`title`, `href`/`src`, `data-*` and
     `placeholder` attributes, and `style` values.
  2. **Search case-insensitively.** `text-transform: uppercase` makes `{{city}}` display as
     `{{CITY}}`, so a source search for the exact lowercase tag name can miss what the visitor
     sees. Search for `{{` itself, not for individual tag names.
  3. **Every tag must exist in the §1 vocabulary.** A tag that is not in §1 (typo, wrong case,
     invented name such as a `{{city}}` in a place the backend does not fill) is never
     substituted and renders literally. Fix by using the correct §1 placeholder, wrapping it in
     the matching `has*`/`no*` block, or replacing it with fixed text. Do not leave it for the
     backend.
  4. **Render each conditional both ways.** Every `{{#hasX}}`/`{{#noX}}` pair and every
     `has_`/`no_` section text, once with the value present and once empty, then re-scan. Text
     built from several tags (e.g. `{{city}} and Online`, `{{district}}, {{state}}`) must read
     correctly when one of them is empty, with no orphan separators or stray braces.
  5. **List every hit** with page, section, the tag and the viewport. A page with any visible
     `{{…}}` is not done.

---

## 1. Placeholder vocabulary

Syntax: `{{var}}` for values, `{{#flag}}…{{/flag}}` for sections that show or hide.

### Doctor
`full_name`, `speciality`, `introduction`, `education`,
`awards`, `experience`, `totalpatient`, `languages`, `council`, `mci`, `profile`, `qrcode`

- **`{{qrcode}}`** is the current hosted microsite’s QR image URL. Supply a full HTTPS URL returning a PNG or an empty string if unavailable. Bind it directly to `data-qrcode` on Home and Myth Busters ([§5c](#5c-profile-quick-action-rail)). It needs no availability flag or loop.
- **Dynamic text must inherit the owning surface's readable colours.** Set foreground and
  background roles together on the content container, particularly About biographies on
  dark panels. A rule that colours only `p` or the first paragraph is insufficient: direct
  text nodes and nested `div`, `span`, emphasis, lists and links must remain readable.
  Keep the existing escaping/sanitization contract; do not change `{{introduction}}` to
  unescaped HTML for styling. If the publishing pipeline already accepts sanitized rich
  text, normalize its presentation within that field so exported text/background colours
  cannot override the site's contrast. Preserve content, emphasis and link destinations;
  give links a separately tested colour and visible affordance. Scope any necessary CSS
  overrides to the field, never globally to all page descendants. Test the rendered source
  and `-param` page, including the expanded biography, at 375px, 768px and 1440px; every
  normal-text/background pairing must reach 4.5:1. Follow verification.md item 44a and record
  actual computed colours and visual evidence, not just the theme-token ratios.
- `experience` and `totalpatient` are **strings**, e.g. `15` or `15+`.
- Join the available qualification (`{{awards}}`) and institute (`{{education}}`) with a comma and a space. Display a single supplied value on its own, or one `NA` when both are missing.
- Put `{{#hasmic}}{{mci}}{{/hasmic}}` inside the registration row. Treat whitespace, unresolved template tags and missing-value markers such as `N/A` and `Not provided` as missing.
- **Hero stat tiles** in order: Practising Since (`{{practising_since}}` with `data-practising-since`), Languages (`{{languages_count}}`) and Consultation Modes. Numeric values use `data-counter` (§4). The third card uses `{{consultation_modes_count}}` until the doctor's booking settings supply the mode names ([§5g](#5g-hero-consultation-modes)).
- Keep all three hero stat cards and labels visible. Resolve the values independently. Missing Practising Since and Languages values display `NA`. Consultation Modes displays `Not Enabled` when both the count and usable booking settings are absent.
- Display the four-digit practising year or `NA`. Use the [consultation mode rules in §5g](#5g-hero-consultation-modes) for the third card.
- **Fellowships (placeholder `{{fellowship}}`, flag `hasFellowship`).
  Shown ONLY when the backend sends a value:** the line is `<p data-hero-fellowship>` wrapped in
  `<!-- {{#hasFellowship}} -->…<!-- {{/hasFellowship}} -->` (comment-wrapped so an unsupported
  tag never leaks as text), and a small script at the end of `script/index.js` (§4, "Hero
      stats and fellowship script") sets `hidden` plus inline `display: none` on it (the inline style
  is needed because classes like `.hero-credentials { display: flex }` would otherwise override
  `hidden`) when the value is empty or the `{{fellowship}}` tag came through unrendered. Never
  hardcode a fellowship in a param site.
  `fellowship` is **one string** holding every fellowship, e.g.
  `FACR (Fellow of the American College of Radiology), USA; EDiR (European Diploma in Radiology), Europe`.
  Each entry already contains a comma, so the backend should separate entries with a
  semicolon. The "Fellowship:" label is fixed template text; the backend sends the value
  only. Rendered as a second `hero-credentials` line under the qualifications line (icon
  `fa-award`); it wraps, so any number of entries is safe. Not counted in the total above.
- **Privacy policy "Who We Are" line:** `Dr. {{full_name}}, {{awards}},{{education}}{{#hasmic}}, Registration No. {{mci}}, {{council}}{{/hasmic}}`.
- **JSON-LD:** `"image": "{{profile}}"`. `{{profile}}` is already a full URL (it's used as
  `<img src="{{profile}}">`), so never prefix it with a domain or folder.

### Clinic and contact
`clinicname`, `address`, `city`, `district`, `state`, `pincode`, `phone`, `code`,
`email`, `whatsapp`, `website`

- Phone pattern: `<a href="tel:+{{code}}{{phone}}">+{{code}}-{{phone}}</a>`.
- Keep the **Clinic address** card visible. Show the available clinic name, street and locality on separate lines. Use `city` when `district` is missing, and insert commas, dashes and line breaks only between populated parts. If all address details are missing, show `NA` once in the card body.
- In Contact, check phone and email independently. Show an unavailable phone as plain text `Phone number: NA` and an unavailable email as plain text `Email: NA`. Keep each supplied, valid contact visible and linked.

### Social links (both Facebook flags are required)
| Flag pair | URL placeholder | Meaning |
|---|---|---|
| `hasFacebook` / `noFacebook` | `{{facebook}}` | Facebook **profile** |
| `hasFacebookPage` / `noFacebookPage` | `{{facebookpage}}` | Facebook **page** |
| `hasInstagram` / `noInstagram` | `{{instagram}}` | |
| `hasLinkedin` / `noLinkedin` | `{{linkedin}}` | |
| `hasTwitter` / `noTwitter` | `{{twitter}}` | |
| `hasYoutube` / `noYoutube` | `{{youtube}}` | |
| `hasWebsite` / `noWebsite` | `{{website}}` | |
| `hasWhatsapp` / `noWhatsapp` | `{{whatsapp}}` | bare number, see §5a |

`has*` renders the `<a>` link. `no*` renders the disabled `<span>` ("Not Enabled"
tooltip). Used in the header, hero and footer of index, privacy and terms. Never swap the two
Facebook mappings: `hasFacebook` → `{{facebook}}`, `hasFacebookPage` → `{{facebookpage}}`.

**Hero social row**, in this order (FB Profile, FB Page, Instagram, X, LinkedIn,
Website, WhatsApp, YouTube):

```html
<div class="social-links" aria-label="Social media links">
  {{#hasFacebook}}<a href="{{facebook}}" class="social" aria-label="Facebook Profile" data-tooltip="Facebook Profile" data-ga-event="hero_social_link_click" data-ga-label="Facebook Profile"><i class="fa-brands fa-facebook"></i></a>{{/hasFacebook}}
  {{#noFacebook}}<span class="social is-disabled" aria-label="Facebook not linked" data-tooltip="Not Enabled" aria-disabled="true" tabindex="-1"><i class="fa-brands fa-facebook"></i></span>{{/noFacebook}}

  {{#hasFacebookPage}}<a href="{{facebookpage}}" class="social" aria-label="Facebook Page" data-tooltip="Facebook Page" data-ga-event="hero_social_link_click" data-ga-label="Facebook Page"><i class="fa-brands fa-facebook-f"></i></a>{{/hasFacebookPage}}
  {{#noFacebookPage}}<span class="social is-disabled" aria-label="Facebook page not linked" data-tooltip="Not Enabled" aria-disabled="true" tabindex="-1"><i class="fa-brands fa-facebook-f"></i></span>{{/noFacebookPage}}

  {{#hasInstagram}}<a href="{{instagram}}" class="social" aria-label="Instagram" data-tooltip="Instagram" data-ga-event="hero_social_link_click" data-ga-label="Instagram"><i class="fa-brands fa-instagram"></i></a>{{/hasInstagram}}
  {{#noInstagram}}<span class="social is-disabled" aria-label="Instagram not linked" data-tooltip="Not Enabled" aria-disabled="true" tabindex="-1"><i class="fa-brands fa-instagram"></i></span>{{/noInstagram}}

  {{#hasTwitter}}<a href="{{twitter}}" class="social" aria-label="X" data-tooltip="X (Twitter)" data-ga-event="hero_social_link_click" data-ga-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>{{/hasTwitter}}
  {{#noTwitter}}<span class="social is-disabled" aria-label="X not linked" data-tooltip="Not Enabled" aria-disabled="true" tabindex="-1"><i class="fa-brands fa-x-twitter"></i></span>{{/noTwitter}}

  {{#hasLinkedin}}<a href="{{linkedin}}" class="social" aria-label="LinkedIn" data-tooltip="LinkedIn" data-ga-event="hero_social_link_click" data-ga-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>{{/hasLinkedin}}
  {{#noLinkedin}}<span class="social is-disabled" aria-label="LinkedIn not linked" data-tooltip="Not Enabled" aria-disabled="true" tabindex="-1"><i class="fa-brands fa-linkedin-in"></i></span>{{/noLinkedin}}

  {{#hasWebsite}}<a href="{{website}}" class="social" aria-label="Website" data-tooltip="Website" data-ga-event="hero_social_link_click" data-ga-label="Website"><i class="fa-solid fa-globe"></i></a>{{/hasWebsite}}
  {{#noWebsite}}<span class="social is-disabled" aria-label="Website not linked" data-tooltip="Not Enabled" aria-disabled="true" tabindex="-1"><i class="fa-solid fa-globe"></i></span>{{/noWebsite}}

  {{#hasWhatsapp}}<a href="https://wa.me/91{{whatsapp}}" class="social" aria-label="WhatsApp" data-tooltip="WhatsApp" data-ga-event="hero_social_link_click" data-ga-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>{{/hasWhatsapp}}
  {{#noWhatsapp}}<span class="social is-disabled" aria-label="WhatsApp not linked" data-tooltip="Not Enabled" aria-disabled="true" tabindex="-1"><i class="fa-brands fa-whatsapp"></i></span>{{/noWhatsapp}}

  {{#hasYoutube}}<a href="{{youtube}}" class="social" aria-label="YouTube" data-tooltip="YouTube" data-ga-event="hero_social_link_click" data-ga-label="YouTube"><i class="fa-brands fa-youtube"></i></a>{{/hasYoutube}}
  {{#noYoutube}}<span class="social is-disabled" aria-label="YouTube not linked" data-tooltip="Not Enabled" aria-disabled="true" tabindex="-1"><i class="fa-brands fa-youtube"></i></span>{{/noYoutube}}
</div>
```

**Footer social row** (index and both legal pages): the same 8 pairs inside `.footer-social`,
without the `social` class (`<a href="{{facebook}}" aria-label="Facebook Profile" data-tooltip="Facebook Profile" data-ga-event="footer_social_link_click" data-ga-label="Facebook Profile">…</a>`
and `<span class="is-disabled" aria-label="Facebook not linked" data-tooltip="Not Enabled" aria-disabled="true" tabindex="-1">…</span>`).
Disabled spans carry no `data-ga-event`, so they never fire analytics.

**Keep the template's own icon classes.** The patterns above show the minimum markup. If a
template already styles its icons through extra classes (e.g. `class="social social-facebook"`
in the hero, `class="footer-social-icon footer-social-facebook"` in the footer), keep those
classes on both the `<a>` and the disabled `<span>` (`class="footer-social-icon footer-social-facebook is-disabled"`),
or the icons lose their size and colours. Only the href, the has/no wrapping, `aria-label`,
`data-tooltip` and the GA attributes come from the pattern.

### 1.1 Disabled-social CSS (add to `styles/style.css` if missing)

Adapt the selectors if the hero social wrapper uses a different class. The colours are the
site's tokens (`--bg-2`, `--border`, `--muted`, `--text`, `--radius-sm`, `--font-body`); map them
in `:root` if the template names them differently.

```css
/* ============================================================
   Disabled social icons + "Not Enabled" tooltip (parameterized template).
   Dim the glyph and surface, not the whole element, so the tooltip
   stays readable. Tooltip labels are short fixed strings.
   ============================================================ */
.hero-section .social.is-disabled,
.footer-social > span.is-disabled { cursor: not-allowed; }
.hero-section .social.is-disabled,
.hero-section .social.is-disabled:hover {
  background: var(--bg-2);
  border-color: var(--border);
  color: var(--muted);
  transform: none;
}
.footer-social > span.is-disabled {
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  border-radius: var(--radius-sm);
  background: hsla(0,0%,100%,0.06);
  border: 1px solid hsla(0,0%,100%,0.16);
  color: #fff;
  font-size: 18px;
  min-width: 0;
}
.hero-section .social.is-disabled > i,
.footer-social > span.is-disabled > i { opacity: 0.4; }

.hero-section .social[data-tooltip],
.footer-social > [data-tooltip] { position: relative; }
.hero-section .social[data-tooltip]::after,
.footer-social > [data-tooltip]::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  background: var(--text);
  color: #ffffff;
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  /* Fixed short labels ("Not Enabled", network names), not dynamic content — the one
     sanctioned nowrap. All four lines are required: the tooltip is sized by its 28–46px icon
     and inherits the global reset's `word-break: break-word`, so without them it collapses
     into a one-letter-per-line vertical strip (AGENTS.md §26 #4). */
  white-space: nowrap;
  width: max-content;
  max-width: none;
  word-break: normal;
  overflow-wrap: normal;
  padding: 6px 10px;
  border-radius: 6px;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.18s ease, transform 0.18s ease;
  z-index: 20;
}
.hero-section .social[data-tooltip]::before,
.footer-social > [data-tooltip]::before {
  content: "";
  position: absolute;
  bottom: calc(100% + 1px);
  left: 50%;
  transform: translateX(-50%);
  border: 5px solid transparent;
  border-top-color: var(--text);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.18s ease;
  z-index: 20;
}
.hero-section .social[data-tooltip]:hover::after,
.hero-section .social[data-tooltip]:hover::before,
.hero-section .social[data-tooltip]:focus-visible::after,
.hero-section .social[data-tooltip]:focus-visible::before,
.footer-social > [data-tooltip]:hover::after,
.footer-social > [data-tooltip]:hover::before,
.footer-social > [data-tooltip]:focus-visible::after,
.footer-social > [data-tooltip]:focus-visible::before {
  opacity: 1;
  visibility: visible;
}
.hero-section .social[data-tooltip]:hover::after,
.hero-section .social[data-tooltip]:focus-visible::after,
.footer-social > [data-tooltip]:hover::after,
.footer-social > [data-tooltip]:focus-visible::after { transform: translateX(-50%) translateY(0); }
```

### System
`slug`, `path`, `micrositeId`, `userid`, `date`, `googleanalyticsid`, `ogimage`

- `{{googleanalyticsid}}` is the GA4 measurement ID the backend supplies for the hosted microsite.
- `{{ogimage}}` is the full social preview image URL the backend supplies for Open Graph and Twitter cards.
- `{{date}}`: "Effective Date" on privacy-policy.html and terms-of-service.html.
- `{{path}}`: prefix for script and style URLs (`{{path}}/styles/style.css`,
  `{{path}}/script/index.js`).
- `<body data-micrositeid="{{micrositeId}}" data-slug="{{slug}}">`.
- The booking form carries `data-userid="{{userid}}"`, `data-address="{{address}}"`,
  `data-clinicname="{{clinicname}}"`, `data-district="{{district}}"`, `data-state="{{state}}"`,
  `data-pincode="{{pincode}}"` and `data-city="{{city}}"`.

### Banner
`{{#has_banner}}` with `banner_src`, `banner_src_mobile`, `banner_alt`,
`banner_start`, `banner_end`. Wrap the whole banner module in
`{{#has_banner}}…{{/has_banner}}` with `data-banner-active="true"`, and put the fields into
`data-banner-start`, `data-banner-end`, `data-banner-src`, `data-banner-src-mobile`,
`data-banner-alt`, the `<source srcset>` and the `<img src>`/`alt`. Full markup, CSS and JS:
Appendix P.2.

### Loops
| Loop | Fields |
|---|---|
| `{{#services}}` | `title`, `description` (no `icon`, see below) |
| `{{#images}}` | `image`, the doctor-supplied gallery image URL. Omit the gallery when no image is supplied ([§5h](#5h-conditional-gallery)). |
| `{{#researchpaper}}` | `title`, `journal`, `year`, `coauthor`, `link`; gated by `hasresearchpaper` ([§5d](#5d-research-and-articles)) |
| `{{#doctorfaq}}` | `faqquestion`, `faqanswer`, gated by `hasdoctorfaq` ([§5e](#5e-doctor-faqs)) |
| `{{#doctoryoutube}}` | Video ID, URLs, title, description, date, thumbnail and accessible play label, gated by `hasdoctoryoutube` ([§5f](#5f-youtube-videos)) |

`title`, `description`, `rating`, `stars_html` and `profile_picture` are **loop
fields only**. They never appear outside their loop.

```html
<div class="services-grid">
  {{#services}}
  <article class="service-card">
    <div class="service-icon"><i class="fa-solid <specialty-icon>" aria-hidden="true"></i></div>
    <h3>{{title}}</h3>
    <p>{{description}}</p>
  </article>
  {{/services}}
</div>
```

**Services icon:** one fixed Font Awesome icon for the whole Services section, hardcoded in the
template, never a `{{icon}}` loop field. Use the icon for the template's specialty in the §3.4 table. The backend can then add or remove services without supplying
an icon.

### Other flags
`{{#hasmic}}`, `{{#has_banner}}`

### Section text with fallback (has_/no_ pairs)
```html
{{#has_X}}{{X}}{{/has_X}}
{{#no_X}}Fallback text written for this microsite{{/no_X}}
```

| Section | Keys (X) |
|---|---|
| About | `about_section_title`, `about_section_subtitle` |
| Services | `service_section_title`, `service_section_subtitle` |
| Philosophy | `philosophy_section_title`, `philosophy_section_subtitle` |
| Philosophy pillars (exactly 3) | `philosophy_section_pillar_text_1`, `philosophy_section_pillar_subtext_1`, `philosophy_section_pillor_text_2`, `philosophy_section_piller_subtext_2`, `philosophy_section_pillar_text_3`, `philosophy_section_pillar_subtext_3` |
| Process | `process_section_about_title`, `process_section_about_subtitle` |
| Process steps (exactly 4) | `process_section_step_body_text_1…4`, `process_section_step_body_subtext_1…4` |
| Gallery | `gallery_section_title`, `gallery_section_subtitle` |
| Contact | `contact_us_subtitle` |

> ⚠️ The pillar 2 keys are spelled `pillor_text_2` and `piller_subtext_2` in the
> backend. Copy them **exactly as spelled**; do not "fix" the spelling.

The fallback text is the microsite's current text for that element. Example:

```html
<h2 class="about-title">
  {{#has_about_section_title}}{{about_section_title}}{{/has_about_section_title}}
  {{#no_about_section_title}}Expert Care, Built Around the Patient{{/no_about_section_title}}
</h2>
```

### Syntax and scope rules
- No other Mustache syntax is used: no `{{{ }}}`, `{{> }}`, `{{^ }}` or `{{! }}`.
- Only the HTML pages (and `robots.txt`, `sitemap.xml`, `llms.txt`, §3.3) contain
  placeholders. JS, CSS and JSON files contain none, so JavaScript reads page data from the
  DOM (`document.body.dataset.slug`, `form.dataset.userid`), never from a `{{…}}` literal.
- No placeholder is used inside an `id`.
- The backend may support keys beyond this list; confirm with the backend team before using one.

### Ids and classes the JavaScript needs
Placeholders are plain text substitution, so they work with any class name or HTML structure,
but the scripts look for specific hooks. Template markup must keep them:
- `index.js`: `#bookingForm`, `#bookingModal`, `#preferredDate`, `#preferredTime`,
  `#clinicVisitTab`, `#onlineConsultTab`, `.cta-btn`, `.faq-item`, `.read-more-*`,
  `.social:not(.is-disabled)`, `[data-cal-*]`, `[data-counter]`, `[data-practising-since]`,
  `[data-hero-fellowship]`, `[data-contact-info]` (full list for booking in §4c).
- `banner-module.js`: `#digidrBannerImg` / `.digidr-banner-img`, `#digidrBannerLink`.
- `chatbot.js`: needs no page markup except `<link id="chatbot-css">` (§4a). It creates all its
  own `chatbot*` elements.

---

## 2. Decisions

| # | Topic | Decision |
|---|---|---|
| 1 | Doctor name outside the FAQ | Every hardcoded name becomes `Dr. {{full_name}}`. There is no surname placeholder. |
| 2 | FAQ section | Use only complete question and answer pairs supplied for the current doctor. Omit the section when none are available ([§5e](#5e-doctor-faqs)). |
| 3 | Hero stat tiles | Bind the year and language count (§1). For a Consultation Modes card, use the initial availability display and booking settings in [§5g](#5g-hero-consultation-modes). Older templates with a different third statistic retain that statistic. |
| 4 | Stat counters | Every template gets the shared text-based counter (§4). |
| 5 | Made-up social-media sections | A hand-written mock `<section id="social-media">` (static fake posts) is **commented out**, together with any nav or footer link to `#social-media`. The live Facebook-posts widget (an empty `#socialMediaTrack` that the JS fills from the DigiDr social-feed API, reading `<body data-slug>`) is a different thing and stays. |
| 6 | Section kickers / small labels | Kept **as they are** (no placeholder exists). |
| 7 | Facebook | Both flags kept: `hasFacebook` → `{{facebook}}` (profile), `hasFacebookPage` → `{{facebookpage}}` (page), each with its `no*` state. |
| 8 | Extra specialty sections | A section unique to one template (e.g. a technology section) stays hardcoded there. Not added to other microsites. |
| 9 | JavaScript | Use the stat counter (§4), `chatbot.js` (§4a), booking code (§4b), FAQ initializer (§5e), video initializer (§5f) and gallery initializer (§5h). See §5 for analytics, banner and `auto-open-modal.js`. |
| 10 | `chatbot.js` `BOT_ICON` | Hardcoded literal, **not** a placeholder: one shared URL for every template (§4a). |
| 11 | Services `{{icon}}` | Dropped from the `{{#services}}` loop. One fixed Font Awesome icon per specialty, hardcoded in the template. Loop is `title` + `description` only. |

---

## 3. Head, meta and SEO files

Every page is served at `https://digidr.app/{{slug}}/…` with **no `.html`** (§0 "Page links").
Use exactly those URLs in the canonical tag, `og:url`, JSON-LD, `sitemap.xml` and `llms.txt`,
so search engines and LLM crawlers see the same URLs the pages link to. Never leave a
`www.example.com` (or other placeholder) domain or a "TODO: replace with live production
domain" comment in a converted template.

**GA4 and social preview images.** These rules apply to unassigned `-param` templates outside
`live microsites`. Include the following Google tag once in the `<head>` of `index.html`,
`privacy-policy.html`, `terms-of-service.html` and `myth-busters.html` when present. Both the loader URL and the configuration
call use the same backend measurement ID. If a template already initializes GA4 elsewhere,
move that initialization into the head and preserve its event handlers.

For templates with a guarded loader that reads `meta[name="ga-measurement-id"]`, bind that element’s `content` to `{{googleanalyticsid}}`. Keep the same loader on the home and Myth Busters pages. The home invitation links to `/{{slug}}/myth-busters` and carries `data-ga-event="myth_busters_card_click"` with its placement label. Use the shared P.3 helper on the destination page to track the widget’s events. No additional backend fields are required.

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id={{googleanalyticsid}}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '{{googleanalyticsid}}');
</script>
```

Use `{{ogimage}}` directly as the `content` of both social image tags wherever they already
appear. Some legal pages omit social image tags.

### 3.1 `index.html` `<head>`

Keep the existing head order. Use the template's specialty-specific description with the
backend doctor name and specialty.

```html
<!-- Clarity tags: microsite is always {{slug}}; specialty is the template's tag slug (§3.4) -->
<script>
  if (typeof clarity === "function") {
    clarity('set', 'microsite', '{{slug}}');
    clarity('set', 'specialty', '<tag-slug>');
  }
</script>

<title>Dr. {{full_name}} | {{speciality}} — [short practice description]</title>
<meta name="description" content="Dr. {{full_name}}, {{speciality}} — [the template's main services, in one sentence]." />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://digidr.app/{{slug}}/" />

<meta property="og:type" content="website" />
<meta property="og:url" content="https://digidr.app/{{slug}}/" />
<meta property="og:title" content="Dr. {{full_name}} | {{speciality}}" />
<meta property="og:description" content="Dr. {{full_name}}, {{speciality}}." />
<meta property="og:image" content="{{ogimage}}" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:alt" content="Dr. {{full_name}}, {{speciality}}" />
<meta property="og:locale" content="en_US" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Dr. {{full_name}} | {{speciality}}" />
<meta name="twitter:description" content="Dr. {{full_name}}, {{speciality}}." />
<meta name="twitter:image" content="{{ogimage}}" />

<!-- Library CSS first, then site CSS, all site files under {{path}} -->
<link rel="stylesheet" href="{{path}}/styles/banner-module.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/css/intlTelInput.css" />
<link rel="stylesheet" href="{{path}}/styles/style.css" />
<link rel="stylesheet" href="{{path}}/styles/chatbot.css" id="chatbot-css" />
<link rel="stylesheet" href="{{path}}/styles/profile-qr.css?v=kyd-motion-8" />

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Physician",
  "name": "Dr. {{full_name}}",
  "medicalSpecialty": "[schema.org MedicalSpecialty for the template, e.g. Otolaryngologic]",
  "image": "{{profile}}",
  "url": "https://digidr.app/{{slug}}/",
  "telephone": "+{{code}}-{{phone}}",
  "email": "{{email}}",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "{{address}}",
    "addressLocality": "{{city}}",
    "addressRegion": "{{state}}",
    "postalCode": "{{pincode}}",
    "addressCountry": "IN"
  }
}
</script>
```

And at the end of `<body>`, in this order (the visitor script, §5b, comes last):

```html
<script src="{{path}}/script/banner-module.js"></script>
<script src="https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/js/intlTelInput.min.js"></script>
<script src="{{path}}/script/analytics.js"></script>
<script src="{{path}}/script/index.js"></script>
<script src="{{path}}/script/profile-share.js?v=e3e60bb6"></script>
<script src="{{path}}/script/profile-qr.js?v=kyd-motion-9"></script>
<script src="{{path}}/script/chatbot.js" defer></script>
```

intl-tel-input v29.2.2 (CSS and JS) must load before `index.js`; the booking code calls
`window.intlTelInput` (§4c).

### 3.2 Legal pages `<head>`

`privacy-policy.html` (for `terms-of-service.html`, swap "Privacy Policy" → "Terms of Service",
`privacy-policy` → `terms-of-service`, and use its own description):

```html
<title>Privacy Policy | Dr. {{full_name}}</title>
<meta name="description" content="Privacy policy for Dr. {{full_name}}'s practice, covering how patient and website data is collected, used, and protected." />
<meta name="robots" content="noindex, follow" />
<link rel="canonical" href="https://digidr.app/{{slug}}/privacy-policy" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Dr. {{full_name}}" />
<meta property="og:title" content="Privacy Policy | Dr. {{full_name}}" />
<meta property="og:description" content="Privacy policy for Dr. {{full_name}}'s practice, covering how patient and website data is collected, used, and protected." />
<meta property="og:url" content="https://digidr.app/{{slug}}/privacy-policy" />
<meta property="og:image" content="{{ogimage}}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Privacy Policy | Dr. {{full_name}}" />
<meta name="twitter:image" content="{{ogimage}}" />
<link rel="stylesheet" href="{{path}}/styles/style.css" />
<link rel="stylesheet" href="{{path}}/styles/chatbot.css" id="chatbot-css" />
<link rel="stylesheet" href="{{path}}/styles/legal.css" />
```

The legal pages have no JSON-LD. They load `analytics.js`, `index.js` and `chatbot.js` with
`{{path}}` and end with the visitor script (§5b). In the body: the effective date is `{{date}}`,
the Privacy Policy "Who We Are" line follows §1, the Back link is
`<a href="/{{slug}}" class="blog-detail-back-link">`, and the contact card uses `{{clinicname}}`,
`{{email}}`, `+{{code}}-{{phone}}` and the §1 address pattern.

### 3.3 `robots.txt`, `sitemap.xml`, `llms.txt`

These three files are templated like the HTML pages (the backend renders `{{slug}}` in them too).
They are per-microsite drafts: the backend team merges every microsite's copy into one file at
`digidr.app/robots.txt`, `/sitemap.xml` and `/llms.txt`. Keep the top comment that says so.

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
    <loc>https://digidr.app/{{slug}}/privacy-policy</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://digidr.app/{{slug}}/terms-of-service</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>
```

`llms.txt` (llmstxt.org format: H1 name, one-line blockquote, `## Pages`):

```
# NOTE: llms.txt (see llmstxt.org) only takes effect at the domain root
# (digidr.app/llms.txt). This file is a per-microsite draft — backend team
# must merge every microsite's entry into ONE combined llms.txt served at
# digidr.app/llms.txt, one line per doctor under the "Doctors" section below.
# Path below assumes this microsite is served at digidr.app/{{slug}}/

# Dr. {{full_name}}

> Dr. {{full_name}}, {{speciality}}, on DigiDr. Book a consultation online.

- Specialty: {{speciality}}
- Book a consultation: https://digidr.app/{{slug}}/

## Pages

- [Profile](https://digidr.app/{{slug}}/): Dr. {{full_name}}'s profile — about, services, care philosophy, consultation journey, and practice gallery.
- [Privacy Policy](https://digidr.app/{{slug}}/privacy-policy)
- [Terms of Service](https://digidr.app/{{slug}}/terms-of-service)
```

### 3.4 Specialty tag slugs and Services icons

The Clarity `specialty` tag (§3.1) and the fixed Services icon (§1 "Loops") per specialty. Never
invent a new spelling for a specialty that is already listed; a new specialty gets a
lowercase-hyphenated slug and an icon added here (and in AGENTS.md §20) in the same change.

| Folder | Specialty | Clarity tag slug | Services icon (`fa-solid …`) |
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

Clarity project ID is always the shared `ymqvcvdc4v`; never a per-site ID.

---

## 4. Stat counters

**Why:** a counter that counts up to a hardcoded `data-count-to` value shows the wrong number
once the HTML is templated. With `{{experience}}` = 22 and `data-count-to="15"` the page would
display "15+", and a `data-suffix="k+"` would turn "20000" into "20000k+". The counter must
read its target from the rendered text instead.

### Approach
1. One shared counter script (a self-contained IIFE) in `script/index.js`. It replaces any
   older counter rather than duplicating it.
2. Each stat number element gets a `data-counter` hook, whatever its class name.
3. The target comes from the element's **own text**:
   - `15` → 15 → "15"
   - `15+` → 15 → "15+"
   - `20k+` → 20 → "20k+"
   - `20,000+` → 20000 → "20,000+" (commas kept)
   - Text that doesn't start with a number is left untouched.
4. The real value is in the HTML first, so it shows without JavaScript. The script sets it to
   0 only once the counter is set up, then counts up when the stat scrolls into view. It runs
   once. With `prefers-reduced-motion`, it jumps straight to the final value.
5. Remove `data-count-to` and `data-suffix` everywhere.
6. Hardcoded experience or patient numbers ("12+ Years", "8k+ Children Treated") become
   `{{experience}}` / `{{totalpatient}}`. The label text stays.

### Rules for the counter JavaScript
- Append the counter IIFE below to `script/index.js`, marked with the `// DigiDr Stat Counter`
  comment. Check for that marker first, so it is never added twice.
- If the template has an older counter (e.g. an `// Animated Stat Counters` IIFE that reads
  `data-count-to`), remove only that IIFE. Change nothing else in the file.
- Do not touch the analytics or banner code, or any other script file (§5).
- Test with `15`, `15+`, `20k+`, `20,000+`, an empty value and a non-numeric value, and with
  reduced motion turned on.

### Counter code (append verbatim)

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

### Hero stats and fellowship script

Place this block before the counter initializer in `script/index.js`. Mark the three value elements with `data-practising-since`, `data-languages-count` and `data-consultation-count`, respectively. For example, use `<strong data-counter data-languages-count>{{languages_count}}</strong>` for Languages. These hooks identify the values independently of the card layout. The counter leaves `NA` as text. The fellowship line follows its separate visibility rule (§1).

```javascript
(function () {
  const since = document.querySelector('[data-practising-since]');
  if (since) {
    const raw = since.textContent.trim();
    const year = raw.match(/\b(?:19|20)\d{2}\b/);
    since.textContent = year && !raw.includes('{{') ? year[0] : 'NA';
  }
  document.querySelectorAll('[data-languages-count]').forEach((count) => {
    const raw = count.textContent.trim();
    if (!/^\d+$/.test(raw) || Number(raw) === 0) count.textContent = 'NA';
  });
  const modes = document.querySelector('[data-consultation-count]');
  if (modes) {
    const count = modes.textContent.trim();
    const card = modes.closest('.consultation-stat');
    const list = card.querySelector('[data-consultation-modes]');
    const empty = card.querySelector('[data-consultation-empty]');
    modes.hidden = count !== '1';
    if (count === '1') modes.textContent = '1 mode';
    list.hidden = count !== '2';
    empty.hidden = count === '1' || count === '2';
  }
  var fel = document.querySelector('[data-hero-fellowship]');
  if (fel && (!fel.textContent.replace(/Fellowship:/i, "").trim() || fel.textContent.indexOf("{{") !== -1)) { fel.hidden = true; fel.style.display = "none"; }
})();
```

### Counter checklist (per microsite)
- [ ] Stat numbers carry `data-counter` (and the practising-since tile `data-practising-since`).
- [ ] Remove `data-count-to` and `data-suffix`.
- [ ] Remove the old counter IIFE, if present.
- [ ] Replace older year-handling code and any logic that hides or removes the stats group when a value is missing. Run the hero script above once before the counter initializer.
- [ ] Append the shared counter IIFE, if its marker isn't already there.
- [ ] Render `2012` and `2012-06-01` and verify that each settles on `2012`. Repeat with the key omitted, whitespace, an unresolved tag and `0001-01-01`. In each missing-year case, verify that the card stays visible and reads `NA` after scrolling it into view.
- [ ] On desktop and mobile, supply all three stats, omit each parameter in turn, then omit all three together. Before any booking-settings response, verify that all three labeled cards are visible in the DOM, missing year and language values read `NA`, an unavailable mode reads `Not Enabled`, and each supplied value still displays correctly after the counters finish. Repeat with a zero count and with an unavailable booking-settings response.

---

## 4a. Chatbot widget (in scope, confirmed with the backend team)

The backend team provided the actual `chatbot.js`. It is **in scope**, alongside the stat
counter (§4) and the booking code (§4b).

### What's confirmed
- **The file is identical on every microsite.** `BOT_NAME` (`'Assistant'`), `BOT_ICON`,
  `API_BASE`, `WELCOME_MSG` and all logic are literals, not placeholders. `BOT_ICON` is one
  shared asset for every template:
  `https://storage.googleapis.com/microsite_buck/microsite-ent-1/assets/chatbot-icon.svg`
  (it happens to be hosted under that bucket folder, but it is the shared icon for all
  specialties; don't swap it per template).
- **Structure:** a self-contained IIFE. Its `injectCSS()` adds
  `<link id="chatbot-css" href="./styles/chatbot.css">` **only if no element with id
  `chatbot-css` exists yet**. It builds the widget as an HTML string and puts it in
  place of a `#chatbot-mount` element if one exists; otherwise it appends it to the
  end of `<body>`.
- **Send flow:** `sendMessage()` posts `FormData` (`Message`) to `POST
  {API_BASE}/api/MicrositeChat?slug={document.body.dataset.slug}` — a **new endpoint**
  not previously listed in this plan's API summary (only booking + analytics were
  known before). Reads the JSON response's `reply`/`message`/`answer`/`response`
  field (first non-empty one wins) as the bot's reply, with a generic fallback string
  if none of those are present or the request fails.
- **Other behavior:** typing indicator, auto-resizing textarea, Enter-to-send
  (Shift+Enter for newline), Escape/outside-click/close-button to close, a
  scroll-collapse effect on the floating action button, and a "Today" divider +
  welcome message shown once per page load (`hasOpened` guard).
- **Known incompleteness, carried over as-is:** the script declares and reads
  `SUGGESTIONS`, `suggWrap`, `suggestions`, `suggPrev`, `suggNext`, and calls
  `updateSuggArrows()` (guarded with `typeof === 'function'`, so it silently no-ops),
  but the `/* ── Suggestion chips ── */` section that would render and wire them up is
  empty in the deployed file. **Decision: implement the file exactly as confirmed,
  including this gap** — do not add chip-rendering code that the deployed file doesn't have.
  Still confirm with the backend team (open question 5 below) whether this is an
  intentional disable or a future feature, but that answer does not block rolling out
  this file as-is now.
- **Icon comment quirk:** the close button's icon comment says *"This microsite loads
  Font Awesome, not Material Symbols"* — a leftover per-site authoring note baked into
  the shared script; harmless (the icon markup itself, `fa-solid fa-xmark`, is
  consistent) and kept as-is since every template already loads Font Awesome.

### Exact code to implement in every microsite's `script/chatbot.js`

Copy verbatim. Nothing changes per microsite.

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

### Required markup (every page)
In `<head>`:
```html
<link rel="stylesheet" href="{{path}}/styles/chatbot.css" id="chatbot-css" />
```
At the end of `<body>`, with the other scripts:
```html
<script src="{{path}}/script/chatbot.js" defer></script>
```
- Keep `id="chatbot-css"` on the link. It stops `injectCSS()` from adding a second
  link with the wrong (`./`) path.
- `<body data-micrositeid="{{micrositeId}}" data-slug="{{slug}}">` (already required
  by §1 "System"). `sendMessage()` reads `document.body.dataset.slug`.
- Font Awesome must be loaded (for `fa-solid fa-xmark`).
- **No `#chatbot-mount` element.** The widget is always appended to `<body>`.

### Chatbot rollout checklist (per template)
- [ ] `script/chatbot.js` = the exact code above. Check the file on every template as part of
      its conversion; don't assume an older demo `chatbot.js` was already replaced.
- [ ] `styles/chatbot.css` exists. If the template has none, use the full stylesheet in
      Appendix P.4; don't redesign it.
- [ ] The `chatbot-css` link in `<head>` and the `chatbot.js` script tag at the end
      of `<body>` on every page, both with `{{path}}`.
- [ ] `<body data-slug="{{slug}}">` is present.
- [ ] No suggestion-chip code added. Ship the file as it is.
- [ ] **Send icon visible.** `chatbot.js` hardcodes `stroke="white"` on the send icon. If the
      template styles `.chatbot-send-btn` with a white background, add this to
      `styles/chatbot.css` (don't edit `chatbot.js`):
      `.chatbot-send-btn svg path { stroke: currentColor; }`. A coloured send button needs
      nothing (white is already correct).

**Open issue — backend chat replies (not a template bug):** replies from
`api/MicrositeChat` can contain unfilled placeholders, e.g. *"Welcome to Dr.
[Doctor's Last Name]'s profile page"*, plus junk contact text. The template only
shows `WELCOME_MSG` itself; everything after that is the API reply printed verbatim,
so `{{full_name}}` can't be used there. Backend team to fix by passing the doctor's
real details for the slug into the chat prompt. Don't patch it client-side in
`chatbot.js`.

---

## 4b. Booking/appointment code (in scope, confirmed with the backend team)

The backend team provided the actual booking/appointment JS. It is **in scope**, alongside the
stat counter (§4) and the chatbot widget (§4a). The code below matches what runs on the
deployed DigiDr microsites, including the consent-checkbox check, and was verified on
2026-10-28 (details in parameterization-log.md). The 4 section-label comments
(`//Available days section`, etc.) are optional markers. The submit handler reads
`result?.data?.type ?? result?.type` and `result?.data?.meetLink ?? result?.meetLink` because
the API nests its reply under `data`.

### Where this code goes: 4 pieces, not one block
Unlike `chatbot.js` (§4a), this is **not a self-contained file or IIFE**. Don't paste
it as one top-level block. The 4 pieces sit in two IIFEs in `script/index.js` (both IIFEs are
given in full in §4c):

| Piece | Goes inside |
|---|---|
| 1. `loadAvailableDays` | `initDatePicker` IIFE, straight after `const doctorId = form.dataset.userid; let availableDays = null;`. Followed by `window.__onAppointmentTypeChange = loadAvailableDays; loadAvailableDays("offline");` |
| 2. Appointment availability | Booking-modal IIFE, straight after the `doctorId` / `clinic*` / tab declarations and `let isOnlineAvailable`, `isOfflineAvailable`, `compressedFile` |
| 3. Slots `change` handler | Booking-modal IIFE, after `preferredDateInput` / `preferredTimeSelect` are declared |
| 4. `let isSubmitting` + submit handler | Booking-modal IIFE, after the slots handler |

The pieces use variables and functions the two IIFEs declare themselves: `form`,
`doctorId`, `availableDays`, `render()`, `clinicName`, `clinicAddress`,
`clinicDistrict`, `clinicState`, `clinicPincode`, `clinicTab`, `onlineTab`,
`isOnlineAvailable`, `isOfflineAvailable`, `appointmentType`, `setActiveTab()`,
`preferredDateInput`, `preferredTimeSelect`, `submitBtn`, `filePreviewDiv`,
`bookingLoader`, `iti`, `phoneUtilsReady`, `compressedFile`, `showError()`,
`clearErrors()`, `validateEmail()`, `validateDateNotPast()`, `showPopup()`,
`closeModal()`, plus the top-level `API_BASE`. For a template with no booking integration,
copy the whole date-picker and booking-modal IIFEs from §4c (they include all of these), then
compare the 4 pieces against the block below. **Delete the template's old booking code**
(e.g. a `// Booking Modal (frontend demo — no API)` IIFE, and any separate date-picker IIFE) in
the same step. Two booking IIFEs on one page both bind the form and double-submit.

### The 4 pieces
1. **Available days** — `loadAvailableDays(type)`: `GET
   getavailabledays?userid=${doctorId}&type=${type}`, populates `availableDays` (a
   lowercased `Set`), then calls `render()`. On failure, falls back to
   `availableDays = null` and logs a warning (doesn't break the page). Lives in the
   date-picker IIFE, not the booking-modal IIFE — it's assigned to
   `window.__onAppointmentTypeChange` and invoked once up front with `"offline"`.
2. **Appointment availability (IIFE, runs on load)**: `GET
   getappointment?userid=${doctorId}` → `{ online, offline }` (both default `true` if
   missing). Hides the online/offline tab whose flag is `false`; if only one mode is
   available, auto-selects it via `setActiveTab()` and fires
   `window.__onAppointmentTypeChange?.(appointmentType)`; if neither is available,
   hides every `.cta-btn`. Non-OK response or fetch failure: logs a warning and keeps
   the booking defaults (both shown). The hero retains its initial availability display until this same request confirms both flags (§5g).
3. **Slots** — on `preferredDateInput` `change`: `POST getslots` with `FormData`
   (`UserId`, `Date`, `Type`), populates `#preferredTime` `<option>`s from the JSON
   array (`slot.id` / `slot.label`), or shows "No Slots Available" if the array is
   empty/missing.
4. **Booking submit** — `form.submit` handler: client-side validation (name, email,
   phone via `iti.isValidNumber()` gated on `phoneUtilsReady`, date not in the past,
   time slot chosen, reason ≥10 chars, **consent checkbox required**), then `POST
   patient_appointment` with `FormData` (`DoctorId`, `FullName`, `Phone`, `Email`,
   `Date`, `Type`, `Day` (computed weekday name), `SlotId`, `Time`, `Reason`, and
   `Upload` if a compressed file exists). Response `type` field (`"online"` /
   `"offline"`) drives a different success popup (`meetLink`-aware for online;
   clinic name/address/district/state/pincode for offline via
   `window.__trackBookingSuccess?.(type)`). Uses an `isSubmitting` guard to block
   double-submits, and a `finally` block that always re-enables the submit button and
   hides the loader.

**Consent check — required in every template:** the booking form has `novalidate`,
so the browser never enforces `required` on the consent checkbox. The
`if (!consentGiven)` block in piece 4 is the only thing that stops a booking without
consent. Every template must have it.

### Exact code (the 4 pieces, verbatim from the backend team)

```javascript
//Available days section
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

// Appointment section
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

            // The hero uses confirmed settings; the initial availability display stays visible until then.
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


//Slots section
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


//Patient appointment section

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
```

### Booking rollout checklist (per template)
- [ ] `script/index.js` has the date-picker IIFE and the booking-modal IIFE with every
      variable and function listed above (copy both from §4c if the template has no booking
      integration).
- [ ] The 4 pieces are in the places given in the table above and match the code
      block line for line (the 4 section-label comments are optional).
- [ ] The `if (!consentGiven)` check is present.
- [ ] The booking form has `data-userid`, `data-clinicname`, `data-address`,
      `data-district`, `data-state` and `data-pincode` (§1 "System").
- [ ] If the template already has part of this (e.g. no `getavailabledays`, or no booking-form
      data attributes), add only what's missing.
- [ ] Don't touch analytics or banner code (still deferred, §5). Chatbot is its own
      file (§4a).
- [ ] **Verify the booking system after parameterization (mandatory).** Once the template
      is parameterized (placeholders in the HTML, `-param` folder), run the verification
      in §4c "Verify the booking system after parameterization" and record the result
      (date, who ran it, what failed). Do not mark a template Done until it passes.

---

## 4c. Full booking system — reference code

§4b lists the four booking pieces. This section holds the **complete booking code** that runs
on the deployed microsites, so a template can be wired up from this file alone.

**Analytics hooks.** The booking-modal IIFE calls `window.trackEvent?.(…)` and
`window.__trackBookingSuccess?.(type)`. Both are optional: `trackEvent` comes from
`script/analytics.js` (Appendix P.3) and `__trackBookingSuccess` may be defined by a separate
analytics block. Keep the `?.` calls so the booking works when a hook is absent. **But define
`__trackBookingSuccess`**, or the GA4 `booking_submitted` event is never sent. Append this to
`index.js` if the template doesn't define it already:

```javascript
// GA4 booking_submitted (AGENTS.md §40). The booking code calls this after a successful
// booking with "online" or "offline"; without it the event is never sent.
window.__trackBookingSuccess = function (type) {
  window.trackEvent?.("booking_submitted", { appointment_type: type });
};
```
 Some deployed
copies send `window.trackEvent?.("report_uploaded")` without a `file_type` param; either form is
fine, as long as no patient-entered data is sent.

**Verification status: verified twice (2026-10-28), working.** A static check plus a mocked-API
run (clinic booking, online booking with a reply nested under `data`, consent unticked, online-only,
clinic-only and neither mode) and a real HTTP round trip against a local server that decoded the
multipart request. The real DigiDr backend was not called; acceptance by the live API still needs
one test booking on a staging backend or an agreed doctor. The phone library was stubbed and
calendar clicks / file pickers were driven by script, not a real browser. Full record in
parameterization-log.md.

**Consent error element.** Add `<p class="booking-error" data-error-for="consentCheckbox"></p>`
after the consent label if the "Please provide consent to proceed." message should be visible.
Without it the booking is still blocked correctly, but the message has nowhere to show.

**Where it goes in `script/index.js`, in this order:** (A) the top-level helpers, then
(B) the phone plugin and date-picker, then (C) the booking-modal IIFE. The four §4b
pieces are already inside (B) and (C). The code has no section-label comments (the
`//Available days section` style labels in §4b are optional); find the pieces by the
function and endpoint names.

### Required page markup (ids and hooks the code reads)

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
- Phone input: intl-tel-input v29.2.2 from jsDelivr, CSS and JS loaded before `index.js` (tags in §3.1).
- `<body data-slug>` / `<body data-micrositeid>` as in §1 "System".

### Booking behaviour summary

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

### (A) Top-level helpers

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

### (B) Phone plugin and date picker

Contains piece 1 (`loadAvailableDays`, §4b) plus the calendar `render()`.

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

### (C) Booking modal and form validation

Contains pieces 2, 3 and 4 (§4b): appointment availability, slots, and the submit handler
with the consent check.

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

            // The hero uses confirmed settings; the initial availability display stays visible until then.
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
            form.classList.remove("is-switching");
            void form.offsetWidth; // restart the animation
            form.classList.add("is-switching");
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
                font-size:65px;
                margin-bottom:15px;
                color:${success ? "#28a745" : "#dc3545"};
            ">
                <i class="fa-solid ${success ? "fa-circle-check" : "fa-circle-xmark"}"></i>
            </div>

            <h2 style="
                margin:0 0 15px;
                color:#333;
            ">
                ${success ? "Success" : "Error"}
            </h2>

            <p style="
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
                    font-size:15px;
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


### Verify the booking system after parameterization (mandatory, every template)

Parameterizing a template changes the HTML (placeholders such as `{{userid}}`,
`{{clinicname}}`, `{{slug}}`) around the booking code, so a template that worked before
can stop working afterwards. After every conversion, and again after any later edit to the
booking markup or `script/index.js`, verify the booking system before calling the template
done:

1. **Static check.** `node --check script/index.js` passes. The four §4b pieces and the
   `if (!consentGiven)` check are present and match §4c (compare with whitespace and
   comments ignored; the only allowed differences are analytics calls). The booking form
   still has `data-userid`, `data-clinicname`, `data-address`, `data-district`,
   `data-state`, `data-pincode`, `novalidate`, and every id listed under "Required page
   markup" above. `{{userid}}` is rendered into `data-userid`, not left in the script.
2. **Render with sample data.** Substitute the placeholders (a numeric `userid`, a clinic
   name, address, district, state, pincode) so no `{{…}}` is left, as in the per-template
   verification in §0, then run the stray-placeholder smoke test from §0 (no visible
   `{{…}}` anywhere on the rendered pages).
3. **Run the booking flow against a mock API** (jsdom or a real browser) and check:
   - On load, `getavailabledays` and `getappointment` are called with the doctor's
     `userid`; the calendar enables only the returned weekdays and no past dates.
   - Picking a date calls `getslots` and fills `#preferredTime`.
   - Valid details with consent ticked send exactly one `POST patient_appointment`
     (`multipart/form-data`) with `DoctorId`, `FullName`, `Phone`, `Email`, `Date`, `Type`,
     `Day`, `SlotId`, `Time`, `Reason` (and `Upload` when a report is attached), and the
     correct clinic or online confirmation popup appears.
   - Consent unticked: no request is sent.
   - Modes: online-only and clinic-only auto-select the single tab and send the matching
     `Type`; when neither is offered every `.cta-btn` is hidden.
   - No JavaScript errors on `index.html`, `privacy-policy.html` or
     `terms-of-service.html`.
4. **Real HTTP round trip (recommended).** Point `API_BASE` at a local server that decodes
   the multipart request and confirm the fields above actually arrive, as in the
   verification status of this section.
5. **One real test booking (before go-live).** The mocked checks cannot show that the live
   API accepts the request. Submit one test booking on a staging backend, or with an agreed
   doctor on the live one, and confirm it appears in the backend and the email is sent.

Record the date, who ran it, and anything that failed. A template whose booking has not
been verified this way is not Done.


---

## 5. JavaScript: analytics, banner and auto-open-modal (deferred)

Reference only (**do not implement yet**):

- The deployed microsites share one backend integration:
  - `API_BASE = "https://digidrapi.digidr.app"`
  - Booking: `api/Patient_Appointment/getavailabledays`, `getslots`,
    `getappointment`, `patient_appointment` (§4b, §4c)
  - Chat: `api/MicrositeChat?slug=` (§4a)
  - Analytics: `api/MicrositeAnalytics/analytics/track`
  - Visitor count: `api/Microsite/{micrositeId}/visit` (§5b)
  - Reads `data-userid`, `data-clinicname`, `data-address`, `data-district`,
    `data-state`, `data-pincode` (booking form) and `data-micrositeid` (`<body>`).
- Other script files:
  | File | Notes |
  |---|---|
  | `analytics.js` | GA4 + Clarity event helper (Appendix P.3). Leave as is during a conversion; add it if missing. |
  | `banner-module.js` | Shared banner script (Appendix P.2). Leave as is; add it if missing. |
  | `profile-share.js` | Shared rail script (AGENTS.md A.2a). Bind the fields and version the script URL on each rail page as shown in §5c. |
  | `profile-qr.js` | Use the hosted [A.2b module](AGENTS.md#a2b-adaptive-qr-card) with `styles/profile-qr.css` on both rail pages. The source-only `profile-qr-local.js` stays out of the hosted site. |
  | `chatbot.js` | In scope, §4a |
  | `auto-open-modal.js` | Not loaded by any HTML page. Leave as is; don't add a `<script>` for it. |

**Still not covered:** `MicrositeAnalytics/analytics/track`, `banner-module.js`, and
`auto-open-modal.js`. Open questions for the backend team:
1. Is the repo copy of the analytics, banner and auto-open-modal JS the same as what's deployed?
2. Does the backend add any scripts to the page when it renders it? For example, is
   that how `auto-open-modal.js` gets loaded?
3. Which request and response fields does the analytics API require? (Booking: §4b. Chat:
   `api/MicrositeChat?slug=`, `FormData.Message` → `{reply|message|answer|response}`, §4a.)
4. Is the empty "Suggestion chips" section in `chatbot.js` an intentional disable or
   an unfinished feature to complete later? (See §4a.)

---

## 5b. Visitor counter (in scope, `index.html`, `privacy-policy.html` and `terms-of-service.html`)

This inline script goes at the end of **every page whose footer has the visitor badge**
(`index.html` and both legal pages), before `</body>`, verbatim
(the old empty-testimonials cleanup script was removed along with the section):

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
- `<body data-micrositeid="{{micrositeId}}" ...>`.
- A footer element with `id="visitorCount"`, inside the `.footer-visitor-badge` markup (markup
  and CSS in Appendix P.1).
- The old localStorage visitor placeholder in `script/index.js` (if the template has one) must
  return early when `.footer-visitor-badge` already exists, or it overwrites the real count.
- Never a hardcoded count (e.g. "500") next to or instead of the live badge.

---

## 5a. WhatsApp link (resolved)

**`{{whatsapp}}` is confirmed: a bare number, no country code** (e.g. `9876543210`,
not `+919876543210` or a full `wa.me` link). Confirmed by the backend team
(2026-09-24).

**Decision: WhatsApp is its own field, not derived from `{{phone}}`.** A doctor's
WhatsApp number is a separate contact channel — potentially different from their
clinic phone, or absent entirely (hence `{{hasWhatsapp}}`/`{{noWhatsapp}}` existing
as their own flag pair, same as every other social link). Do not build the WhatsApp
link from `{{code}}{{phone}}`.

**The rule, everywhere a WhatsApp icon appears (hero, footer, on every page type):**
```html
{{#hasWhatsapp}}<a href="https://wa.me/91{{whatsapp}}" …><i class="fa-brands fa-whatsapp"></i></a>{{/hasWhatsapp}}
{{#noWhatsapp}}<span class="… is-disabled" … data-tooltip="Not Enabled">…</span>{{/noWhatsapp}}
```
`91` is hardcoded (India) — `{{whatsapp}}` carries no country code, and there is no
separate placeholder for one. If a future doctor is outside India this will need
revisiting; not a concern for the current roster.

The disabled state is the `{{#noWhatsapp}}` span shown in §1. Never build the link from
`{{code}}{{phone}}`, and never leave a bare `href="{{whatsapp}}"` without the `https://wa.me/91`
prefix (that is a broken link).

---

## 5c. Profile quick-action rail

Convert the rail from [AGENTS.md §3.3](AGENTS.md#33-profile-quick-action-rail) in `index.html` and in `myth-busters.html` when present. Both pages receive the same doctor context. The desktop rail and mobile strip share one set of controls per page. Use A.2a for profile links and contacts and [A.2b](AGENTS.md#a2b-adaptive-qr-card) for the QR image and branded PNG.

| Action | Inputs | Rendered result |
|---|---|---|
| Share | `slug`, the public profile slug | Set `data-profile-url="https://digidr.app/{{slug}}"` on the Share button. Pass this URL and the doctor’s displayed name to the native share sheet. Use the same URL for clipboard/manual copy. `{{path}}` is for loading files. |
| QR | `{{qrcode}}` | Place `data-qrcode="{{qrcode}}"` on the rail. The script inserts **QR** after **Share**. Opening it displays the supplied image. Choosing Share or Download inside the card opens the format picker. |
| Call | `{{code}}` and `{{phone}}`, exactly as used in Contact | Bind each scalar directly to its own data attribute. Supply a 1–3 digit calling code starting with 1–9 and national digits without spaces or punctuation. A valid pair forms the same `tel:+{{code}}{{phone}}` as Contact (6–15 total digits). The desktop tooltip reads **Call Doctor** and the mobile label reads **Call**. A missing or invalid part disables Call. |
| WhatsApp | `hasWhatsapp`, `noWhatsapp`, `whatsapp` | Follow §5a and the hero social icon. Use `https://wa.me/91{{whatsapp}}` for a bare ten-digit Indian WhatsApp number. `noWhatsapp` is the inverse of `hasWhatsapp`. The practice can use different numbers for calls and chat. |

Place this group immediately after the navbar inside the sticky header. Keep the [A.2a rail](AGENTS.md#a2a-quick-action-rail) and its existing profile-link copy feedback. Add the QR binding to the group once. The script owns the QR button and dialog.

```html
<div class="profile-side-rail" data-side-rail data-with-whatsapp data-share-scope
     data-qrcode="{{qrcode}}"
     role="group" aria-label="Profile quick actions">
  <button type="button" class="share-action" data-profile-share
          data-profile-url="https://digidr.app/{{slug}}" aria-label="Share profile"
          data-ga-event="profile_share_click">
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
  <a class="share-action call-action" data-profile-call data-call-code="{{code}}" data-call-phone="{{phone}}"
     aria-label="Call practice at +{{code}}-{{phone}}" data-ga-event="phone_number_click" data-ga-label="Call practice">
    <i class="fa-solid fa-phone" aria-hidden="true"></i>
    <span class="share-label"><span data-disabled-label="Not Enabled">Call Doctor</span><span class="compact-label">Call</span></span>
  </a>
  {{#hasWhatsapp}}
  <a class="share-action whatsapp-share" data-profile-whatsapp href="https://wa.me/91{{whatsapp}}"
     target="_blank" rel="noopener noreferrer" aria-label="Message the practice on WhatsApp"
     data-ga-event="whatsapp_contact_click">
    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
    <span class="share-label"><span data-disabled-label="Not Enabled">WhatsApp</span><span class="compact-label">WhatsApp</span></span>
  </a>
  {{/hasWhatsapp}}
  {{#noWhatsapp}}
  <span class="share-action whatsapp-share" role="link" tabindex="0" aria-disabled="true"
        aria-label="WhatsApp not enabled">
    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
    <span class="share-label"><span>Not Enabled</span><span class="compact-label">WhatsApp</span></span>
  </span>
  {{/noWhatsapp}}
  <label data-profile-copy hidden>Copy profile link
    <input type="text" aria-label="Profile link" readonly>
  </label>
  <span data-profile-share-status role="status" aria-live="polite"></span>
</div>
```

### QR image binding

- Supply the current doctor's PNG image URL as a scalar, escaped for a quoted HTML attribute. Preserve the host, filename and query string. Do not add `{{path}}`, a bucket prefix or `{{slug}}`. The server supplies the image URL. The frontend draws the card and never generates a replacement code from a slug. Keep `{{ogimage}}` for social metadata.
- Set missing or invalid values to an empty string before rendering. A blank or absent attribute, literal `null`, `undefined`, unresolved placeholder or unsupported URL scheme must leave **Share / Call / WhatsApp**. A configured image that fails to load instead shows an unavailable message in the dialog. Neither case may reuse the demo image or another doctor's code.
- Keep the header's `.avatar img` bound to `{{profile}}`, `.brand-name` to the displayed doctor name and `.brand-role` to `{{speciality}}`. Both pages use the same doctor, including `data-slug="{{slug}}"` for the export filename. The QR should scan to this doctor's public home profile even on Myth Busters.
- Use same-origin images or allow anonymous CORS reads from the page origin for **both** the PNG and the portrait. If cross-origin display succeeds but canvas export fails, retain any scannable image, show the error and prevent an incomplete export. Keep QR URLs, query tokens, phone numbers and image bytes out of analytics.
- In the non-param preview only, the example rail uses `data-qrcode="./assets/qr%20code.webp"`. Replace the entire value with `{{qrcode}}` during conversion. Do not publish the preview image helper or fetch a demo asset as a fallback.

### Contact and release checks

Derive `hasWhatsapp` and `noWhatsapp` once per doctor and reuse them for the rail and social icons. When WhatsApp is unconfigured, supply `hasWhatsapp: false` and `noWhatsapp: true` so the disabled control still occupies its place in the strip. Exactly one branch should render.

Let A.2a read `data-call-code` and `data-call-phone` and build the Call href after both values pass validation. The publisher substitutes these scalar values directly. Wrapping the href in `{{#code}}{{#phone}}` can leave literal section markers in the published HTML. The explicit pair also works on Myth Busters, which has no Contact section. Use the fixed analytics label `Call practice` so the accessible name containing the number does not become an event label. Invalid contacts keep their colour and compact action name, show **Not Enabled** on hover or focus, and have neither a destination nor a click event.

**Publishing the rail assets.** Load the QR stylesheet after the theme in the head. Load the two external scripts once in the order below at the end of the body (§3.1). Publish the assets before both HTML pages. Use matching versions on Home and Myth Busters.

```html
<!-- Head, after the practice theme -->
<link rel="stylesheet" href="{{path}}/styles/profile-qr.css?v=kyd-motion-8" />

<!-- End of body -->
<script src="{{path}}/script/profile-share.js?v=e3e60bb6"></script>
<script src="{{path}}/script/profile-qr.js?v=kyd-motion-9"></script>
```

Change the corresponding literal version or content hash when an asset changes. Keep these versions out of the backend field list. A stale rail script can disable a valid number or omit QR. Compare the exact requests and responses on both published pages using the [rail checks](verification.md#header-quick-action-rail).

For a smoke test, serve a known PNG for the test doctor's public profile at the example URL below in a local fixture, or substitute a working test image URL. The example domain is illustrative.

```json
{"slug":"qa-heart","code":"44","phone":"2079460123","hasWhatsapp":true,"noWhatsapp":false,"whatsapp":"9123456789","qrcode":"https://images.example.org/qa-heart.png"}
```

Expect **Share / QR / Call / WhatsApp**. Check `https://digidr.app/qa-heart`, the supplied PNG, `tel:+442079460123` and `https://wa.me/919123456789` respectively. Repeat with `qrcode` empty, with a different doctor and with each or both contacts unavailable. Only QR disappears when its input is missing. Run the [QR verification matrix](verification.md#adaptive-qr-card).

---

## 5d. Research and articles

Keep the public section ID `research-papers` after Contact and before Videos. Repeat the article for each titled record in supplied order. Use the same card design as the source. The standalone preview must include populated cards. The template must use only the current doctor’s publication records.

**One visibility decision across the site.** Show the template section and its links only when `hasresearchpaper` is true and at least one publication has a nonblank, resolved title. A title alone qualifies. Ignore missing optional fields when deciding availability. If the flag is false or missing, or no title qualifies, omit the entire section and every Research navigation item. In the standalone version, derive visibility from its own titled records without requiring a backend flag.

| Parameter | Binding |
|---|---|
| `hasresearchpaper` | Boolean computed from valid titles. Gate the whole section and each Research shortcut with this flag. Confirm a usable title after rendering. |
| `researchpaper` | Ordered list of publication objects. Use an empty list when there are none. Filter null records and missing, blank or unresolved titles before rendering. Supply the same records and flag to all pages for this profile. |
| `title` | Required plain-text title. Use the complete title for the heading, link name and event label. CSS limits the visible heading to two lines. |
| `journal`, `year`, `coauthor` | Optional plain text. Keep the supplied co-author names together. Omit each missing field along with its icon or label. |
| `link` | Optional absolute HTTP or HTTPS URL to the publication. A missing or invalid URL removes the View action. |

Use only the outer flag, the list loop and plain escaped field substitutions. The publisher may leave individual field-level sections such as `{{#year}}` visible as text. The initializer below handles missing fields after rendering.

```html
{{#hasresearchpaper}}
<section class="research-section" id="research-papers" aria-labelledby="research-title" hidden>
  <div class="container">
    <div class="section-heading">
      <span class="section-kicker">Publications</span>
      <h2 id="research-title">Research &amp; Articles</h2>
    </div>
    <ol class="research-list" role="list">
      {{#researchpaper}}
      <li class="research-item">
        <article class="research-card">
          <div class="research-marker" aria-hidden="true"><i class="fa-solid fa-book-open"></i></div>
          <div class="research-content">
            <div class="research-meta">
              <span class="research-year"><i class="fa-regular fa-calendar" aria-hidden="true"></i> <span data-paper-value>{{year}}</span></span>
              <p class="research-journal"><strong>Journal:</strong> <span data-paper-value>{{journal}}</span></p>
            </div>
            <h3>{{title}}</h3>
            <div class="research-card-bottom">
              <p class="research-coauthor"><strong>Co-author:</strong> <span data-paper-value>{{coauthor}}</span></p>
              <a class="research-link" href="{{link}}" target="_blank" rel="noopener noreferrer"
                 aria-label="View {{title}} (opens in a new tab)"
                 data-ga-event="research_publication_click" data-ga-label="{{title}}">View <i class="fa-solid fa-book-open" aria-hidden="true"></i></a>
            </div>
          </div>
        </article>
      </li>
      {{/researchpaper}}
    </ol>
  </div>
</section>
{{/hasresearchpaper}}
```

<details>
<summary>Publication card stylesheet for styles/style.css</summary>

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

</details>

For a template-owned research backdrop, set the custom property on the section in the HTML so the publisher expands the slug. Use the uploaded asset’s actual name. Omit the declaration when there is no backdrop.

```html
<section class="research-section" id="research-papers" aria-labelledby="research-title" hidden
         style="--research-bg-image: url('https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/research-backdrop.webp')">
```

Use the first example in the home header and mobile menu, after Contact and before Mythbuster. Use the second destination in every footer and any secondary full header, including Myth Busters. Keep `nav_link_click` in headers and `footer_nav_link_click` in footers. Legal pages retain their Back-to-Home header.

Wrap each complete navigation item in `{{#hasresearchpaper}}`. The examples use direct anchors. If a list item surrounds an anchor, gate and remove the entire list item with it. Keep links hidden until validated. Use `data-paper-titles` so secondary pages can check the current doctor’s records without a local Research section. When unavailable, leave no disabled label, placeholder, focus target, tracking event or gap. Mythbuster then immediately follows Contact.

```html
{{#hasresearchpaper}}
<a href="#research-papers" data-paper-titles="{{#researchpaper}}{{title}} {{/researchpaper}}"
   data-ga-event="nav_link_click" data-ga-label="Research" hidden>Research</a>
{{/hasresearchpaper}}

{{#hasresearchpaper}}
<a href="/{{slug}}/#research-papers" data-paper-titles="{{#researchpaper}}{{title}} {{/researchpaper}}"
   data-ga-event="footer_nav_link_click" data-ga-label="Research" hidden>Research</a>
{{/hasresearchpaper}}
```

Remove legacy disabled Research markup and styles during conversion. Keep the hidden state effective even in menus styled with flex or grid.

```css
#mainNav [data-paper-titles][hidden],
.footer-nav [data-paper-titles][hidden] { display: none !important; }
```

Run the following initializer once after the markup on every page with Research navigation. Use `script/index.js` or the site’s existing publication module. The home page uses the surviving cards. Other pages use the same profile’s titles. Remove any standalone publication array or sample renderer from the template.

```js
(function initResearchPapers() {
  const section = document.getElementById('research-papers');
  const shortcuts = document.querySelectorAll('[data-paper-titles]');
  const hasText = (value = '') => value.replace(/\{\{[^{}]*\}\}/g, '').trim().length > 0;
  const onHome = Boolean(document.getElementById('contact-us'));
  const removeShortcut = link => (link.closest('li') || link).remove();

  if (section) {
    for (const item of section.querySelectorAll('.research-item')) {
      if (!hasText(item.querySelector('h3')?.textContent)) {
        item.remove();
        continue;
      }
      for (const value of item.querySelectorAll('[data-paper-value]')) {
        if (!hasText(value.textContent)) value.parentElement.remove();
      }
      const link = item.querySelector('.research-link');
      if (link) {
        const raw = link.getAttribute('href') || '';
        try {
          const url = new URL(raw);
          if (!['https:', 'http:'].includes(url.protocol) || /[{}]/.test(raw)) link.remove();
        } catch {
          link.remove();
        }
      }
      for (const row of item.querySelectorAll('.research-meta, .research-card-bottom')) {
        if (!row.childElementCount) row.remove();
      }
    }
    if (section.querySelector('.research-item')) section.hidden = false;
    else section.remove();
  }
  for (const link of shortcuts) {
    const available = onHome
      ? Boolean(section?.isConnected && !section.hidden)
      : hasText(link.dataset.paperTitles);
    if (available) link.hidden = false;
    else removeShortcut(link);
  }
})();
```

Use this test payload for a complete publication and one with optional fields omitted.

```json
{
  "hasresearchpaper": true,
  "researchpaper": [
    {"title": "Publication A", "journal": "Journal A", "year": "2022", "coauthor": "Author B", "link": "https://example.org/paper-a"},
    {"title": "Publication B", "journal": "Journal B"}
  ]
}
```

With the populated payload, verify exactly one working Research link per full header, expanded mobile menu and footer. Check Home, Myth Busters, Privacy Policy and Terms of Service. Verify title-only and mixed lists, including blank titles. Test a missing flag, a false flag with valid records, and a true flag with a missing list, an empty list or no usable titles. Each empty case must leave zero Research sections and zero Research navigation items on all pages. Repeat with another profile to check slug isolation. See [verification.md](verification.md#research-and-articles).

---

## 5e. Doctor FAQs

On the homepage, place the single `{{#doctorfaq}}` loop inside `#faq`. A second copy in a navigation or footer attribute can cause the live renderer to expand the shortcut data and leave literal placeholders in the accordion. The initializer then discards those rows. After FAQ initialization, show the homepage footer shortcut only if `#faq .faq-item` exists. A secondary page without the FAQ section can use the current doctor's complete pairs to decide whether its footer links back to the section.

| Parameter | Description |
|---|---|
| `{{#hasdoctorfaq}}` | Start the FAQ section if FAQs are available. |
| `{{/hasdoctorfaq}}` | End the FAQ section. |
| `{{#doctorfaq}}` | Start the loop through the doctor's FAQs. |
| `{{/doctorfaq}}` | End the FAQ loop. |
| `{{faqquestion}}` | Display the FAQ question as plain text. |
| `{{faqanswer}}` | Display the FAQ answer as plain text. |

Trim and filter incomplete records before computing the flag. Remove the FAQ section and every FAQ navigation link from the DOM when no complete question-and-answer pair remains, even if `hasdoctorfaq` is true. On secondary pages, evaluate the same doctor's FAQ records to decide whether to keep a shortcut. Keep the site's FAQ styling and section heading. The template below keeps the section outside the page DOM until the initializer finds a complete pair, including when a true flag arrives with an empty list.

```html
{{#hasdoctorfaq}}
<template id="doctor-faq-section">
  <section class="faq-section" id="faq" aria-labelledby="faq-title">
    <div class="container faq-layout">
      <div class="faq-header">
        <span class="section-kicker">Patient questions</span>
        <h2 class="faq-title" id="faq-title">Frequently Asked Questions</h2>
      </div>
      <div class="faq-list">
        {{#doctorfaq}}
        <article class="faq-item">
          <h3><button type="button" class="faq-question">
            <span>{{faqquestion}}</span><i class="fa-solid fa-chevron-down faq-icon" aria-hidden="true"></i>
          </button></h3>
          <div class="faq-answer" role="region"><div class="faq-answer-inner"><p>{{faqanswer}}</p></div></div>
        </article>
        {{/doctorfaq}}
      </div>
    </div>
  </section>
</template>
{{/hasdoctorfaq}}
```

Use this initializer in place of the static demo's FAQ listener in `script/index.js`, after the markup. It opens the first complete pair, links each button to its answer, and removes the template when no valid rows remain.

```js
(function () {
  const template = document.getElementById("doctor-faq-section");
  if (!template) return;
  const faqList = template.content.querySelector(".faq-list");

  faqList.querySelectorAll(".faq-item").forEach(item => {
    const question = item.querySelector(".faq-question span").textContent.trim();
    const answer = item.querySelector(".faq-answer p").textContent.trim();
    if ([question, answer].some(value => !value || /^\{\{\s*(?:faqquestion|faqanswer)\s*\}\}$/.test(value))) item.remove();
  });
  if (!faqList.firstElementChild) {
    template.remove();
    return;
  }

  function setExpanded(item, expanded) {
    item.classList.toggle("is-active", expanded);
    item.querySelector(".faq-question").setAttribute("aria-expanded", String(expanded));
    item.querySelector(".faq-answer").setAttribute("aria-hidden", String(!expanded));
  }

  faqList.querySelectorAll(".faq-item").forEach((item, index) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    button.id = "question-" + index;
    answer.id = "answer-" + index;
    button.setAttribute("aria-controls", answer.id);
    answer.setAttribute("aria-labelledby", button.id);
    setExpanded(item, index === 0);
  });

  faqList.addEventListener("click", event => {
    const button = event.target.closest(".faq-question");
    if (!button) return;
    const item = button.closest(".faq-item");
    const openItem = faqList.querySelector(".is-active");
    if (openItem && openItem !== item) setExpanded(openItem, false);
    setExpanded(item, item !== openItem);
  });
  template.replaceWith(template.content);
})();
```

See [verification.md §J](verification.md#j-faq) for empty, partial and populated test cases.

---

## 5f. YouTube videos

Keep the [A.7b card widths and breakpoints](AGENTS.md#a7b-youtube-videos) identical in the non-param and rendered `-param` pages. If the source enlarges a lone sample video, remove that override from the source and any copied styles. Verify that the first card keeps its width when the list changes from one video to three at the same viewport.

Preserve the source site’s poster, inert player template, caption and toggle. If adding the section during conversion, the markup, stylesheet, play asset and initializer below reproduce the [source cards](AGENTS.md#a7b-youtube-videos). The backend supplies up to six videos for the current doctor in display order. The Research and Videos lists each use their own visible card count. A single card and even counts align left. Odd counts of three or more centre the final row. Hidden and discarded records do not count. Use the following fields in the home page.

| Parameter | Binding |
|---|---|
| `{{#hasdoctoryoutube}}` … `{{/hasdoctoryoutube}}` | Wrap the whole section, including the heading, channel link and toggle. Set the flag to true when the list contains playable entries. |
| `{{#doctoryoutube}}` … `{{/doctoryoutube}}` | Repeat the list item, once per video in backend order. |
| `{{youtubevideoid}}` | YouTube video ID. If absent, the initializer can recover the ID from a supported embed or watch URL. |
| `{{youtubeembedurl}}` | HTTPS YouTube player URL inside the inert iframe template. Preserve player options when the URL matches the video. |
| `{{youtubelink}}` | YouTube watch URL for the poster and new-tab playback. A valid ID can supply a missing watch or embed URL. |
| `{{youtubetitle}}` | Plain-text card heading, iframe title and analytics label. The accessible player title defaults to “YouTube video” when empty. |
| `{{youtubedescription}}` | Optional plain-text caption, clamped to two visible lines. |
| `{{youtubepublisheddate}}` | Optional display date. Omit the date row when empty. |
| `{{youtubethumbnail}}` | Optional HTTPS poster image. For a video ID, a missing or failed image falls back to YouTube's thumbnail. |
| `{{youtubelinkname}}` | Accessible action label, typically “Watch Video”. The poster displays the play icon. |
| `{{#hasyoutubechannel}}` … `{{/hasyoutubechannel}}`, `{{youtubechannelurl}}` | Gate the optional **Visit YT Channel** link and bind the doctor’s YouTube channel URL. These fields are separate from the profile’s social YouTube icon. |

```html
{{#hasdoctoryoutube}}
<section class="heart-videos" id="heart-videos" aria-labelledby="heart-videos-title" hidden>
  <div class="container">
    <div class="video-heading">
      <h2 id="heart-videos-title">Videos</h2>
      {{#hasyoutubechannel}}<a class="video-channel-link" href="{{youtubechannelurl}}" target="_blank" rel="noopener noreferrer"><img src="https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/youtube-play.svg" alt="" width="22" height="15">Visit YT Channel</a>{{/hasyoutubechannel}}
    </div>
    <ul class="video-list" id="heart-video-list" role="list">
      {{#doctoryoutube}}
      <li class="video-widget" data-video-id="{{youtubevideoid}}">
        <div class="video-screen">
          <template class="video-embed">
            <iframe src="{{youtubeembedurl}}"
                    title="{{youtubetitle}}"
                    loading="lazy"
                    style="width:100%; aspect-ratio:16/9; border:0;"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen></iframe>
          </template>
          <a class="video-poster" href="{{youtubelink}}" target="_blank" rel="noopener noreferrer" data-play-label="{{youtubelinkname}}" data-ga-event="youtube_video_click">
            <img class="video-thumbnail" data-src="{{youtubethumbnail}}" alt="" width="320" height="180" loading="lazy">
            <img class="video-logo" src="https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/youtube-play.svg" alt="" width="160" height="110">
          </a>
        </div>
        <div class="video-caption">
          <small class="video-date">{{youtubepublisheddate}}</small>
          <h3>{{youtubetitle}}</h3>
          <p class="video-description">{{youtubedescription}}</p>
        </div>
      </li>
      {{/doctoryoutube}}
    </ul>
    <button type="button" class="video-toggle" aria-controls="heart-video-list" aria-expanded="false" hidden>View more</button>
  </div>
</section>
{{/hasdoctoryoutube}}
```

<details>
<summary>YouTube card stylesheet for styles/style.css</summary>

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

</details>

<details>
<summary>Shared play mark for assets/youtube-play.svg</summary>

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110">
  <path fill="#FF0000" d="M154.3,17.5c-1.8-6.7-7.1-12-13.8-13.8c-12.1-3.3-60.8-3.3-60.8-3.3S31,0.5,18.9,3.8 c-6.7,1.8-12,7.1-13.8,13.8C1.9,29.7,1.9,55,1.9,55s0,25.3,3.3,37.5c1.8,6.7,7.1,12,13.8,13.8c12.1,3.3,60.8,3.3,60.8,3.3 s48.7,0,60.8-3.3c6.7-1.8,12-7.1,13.8-13.8c3.3-12.1,3.3-37.5,3.3-37.5S157.6,29.7,154.3,17.5z"/>
  <polygon fill="#FFFFFF" points="64.2,78.4 104.6,55 64.2,31.6"/>
</svg>
```

</details>

<details>
<summary>YouTube player and card toggle for script/index.js</summary>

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

</details>

Load the initializer once after rendering. It discards unusable records, keeps the first six playable records, and exposes **View more** only when a fourth playable record exists. With a false or missing section flag, the publisher emits no section. If the flag is true but the list is missing, empty or entirely invalid, the initializer removes `#heart-videos` from the DOM. A channel URL alone does not produce a section. Use this ID-only fixture to exercise the generated watch URL, player URL and poster. Repeat with four playable records to exercise the toggle and with an empty list to exercise removal.

```json
{
  "hasdoctoryoutube": true,
  "hasyoutubechannel": true,
  "youtubechannelurl": "https://www.youtube.com/user/BritishHeartFound",
  "doctoryoutube": [
    {
      "youtubevideoid": "_sd3OiqAAVI",
      "youtubetitle": "How the heart works",
      "youtubepublisheddate": "25 March 2026",
      "youtubedescription": "Follow the path of blood through the heart.",
      "youtubelinkname": "Watch video"
    }
  ]
}
```

Run the [YouTube verification cases](verification.md#youtube-videos) on rendered HTML.

---

## 5g. Hero consultation modes

Use the same settings as the booking modal. The template supplies the current doctor and an initial count. The existing appointment-availability request supplies the mode names.

| Input | Use |
|---|---|
| `{{userid}}` | Render on the existing booking form as `data-userid="{{userid}}"`. Its availability handler reads `form.dataset.userid` and requests `GET /api/Patient_Appointment/getappointment?userid=<userid>` on the existing `API_BASE`. |
| `{{consultation_modes_count}}` | Initial availability while the booking settings load. Two indicates **Online / Offline**. One displays **1 mode** until the enabled mode can be identified. A missing, invalid or zero count displays **Not Enabled**. |
| `online`, `offline` | JSON booleans returned by the booking endpoint. `online` corresponds to Online Consultation and `offline` to Clinic Visit. These fields come from the response; no new Mustache flags are needed. |

Use this markup inside the hero stats group with the [A.3a styles](AGENTS.md#a3a-consultation-modes-card).

```html
<article class="hero-stat-box consultation-stat">
  <i class="fa-solid fa-laptop-medical" aria-hidden="true"></i>
  <strong class="stat-card-num" data-consultation-count>{{consultation_modes_count}}</strong>
  <ul class="consultation-modes" data-consultation-modes aria-label="Available consultation modes" hidden>
    <li data-consultation-mode="online"><i class="fa-solid fa-video" aria-hidden="true"></i><strong>Online</strong></li>
    <li data-consultation-mode="offline"><i class="fa-solid fa-house-medical" aria-hidden="true"></i><strong>Offline</strong></li>
  </ul>
  <strong class="stat-card-num consultation-modes-empty" data-consultation-empty hidden>Not Enabled</strong>
  <span class="consultation-stat-label">Consultation Modes</span>
</article>
```

Use the existing availability handler in §4b (piece 2) or §4c(C). Update the value inside the visible **Consultation Modes** card using the current doctor's response, as in `microsite-aditya-ruia-param-assigned`. Each enabled mode gets its own labeled row and icon.

| `online` | `offline` | What the card displays |
|---|---|---|
| `true` | `false` | **Online** |
| `false` | `true` | **Offline** |
| `true` | `true` | **Online** first, then **Offline** on the next row |
| `false` | `false` | **Not Enabled** |

A complete boolean pair supersedes the initial display. If the request fails or either flag is missing, keep the template fallback above.

For example, a count of one displays **1 mode** until the same doctor's booking response supplies `{"online":false,"offline":true}`. The card then displays **Offline**. See the [consultation modes verification cases](verification.md#consultation-modes-card).

---

## 5h. Conditional gallery

Use the current doctor's `images` list to decide whether the gallery exists. Each record supplies one `{{image}}` URL inside `{{#images}}…{{/images}}`. If the backend list contains null records, discard them before passing it to Mustache. A single supplied image is enough to show the section. The title and subtitle flags control copy only. No separate gallery-visibility flag is required.

Keep the section and its navigation links hidden until the rendered list has been checked. Bind the image URL to `data-gallery-src` so the browser requests only supplied image sources. Preserve their order, the site's gallery styling and its existing [lightbox](AGENTS.md#a8-practice-gallery-and-lightbox).

```html
<section class="gallery-section" id="gallery" aria-labelledby="gallery-title" hidden>
  <div class="container">
    <div class="section-heading">
      <span class="section-kicker">Practice gallery</span>
      <h2 id="gallery-title">{{#has_gallery_section_title}}{{gallery_section_title}}{{/has_gallery_section_title}}{{#no_gallery_section_title}}Behind the scenes{{/no_gallery_section_title}}</h2>
      <p>{{#has_gallery_section_subtitle}}{{gallery_section_subtitle}}{{/has_gallery_section_subtitle}}{{#no_gallery_section_subtitle}}A glimpse into my day-to-day work as a doctor.{{/no_gallery_section_subtitle}}</p>
    </div>
    <div class="gallery-grid">
      {{#images}}
      <figure class="gallery-item">
        <img data-gallery-src="{{image}}" alt="Practice gallery image" width="1000" height="750"
             loading="lazy" tabindex="0" role="button" aria-label="Enlarge practice gallery image">
      </figure>
      {{/images}}
    </div>
  </div>
</section>
```

On the homepage, place the single `{{#images}}` loop inside `#gallery`. Read the homepage footer shortcut's availability from the rendered thumbnails. Repeating the list in a link attribute can leave `{{image}}` unresolved in the section, causing the initializer to remove the gallery. On secondary pages without a gallery section, the footer can carry the image list in `data-gallery-images` to decide whether to link back. Keep these two footer variants separate even when they share a layout.

```html
<!-- Home-page footer -->
<a href="#gallery" data-ga-event="footer_nav_link_click" data-ga-label="Gallery" hidden>Gallery</a>

<!-- Secondary-page footer only -->
<a href="/{{slug}}/#gallery" data-gallery-images="{{#images}}{{image}}&#10;{{/images}}"
   data-ga-event="footer_nav_link_click" data-ga-label="Gallery" hidden>Gallery</a>
```

Place this initializer at the start of `script/index.js`, loaded after the markup on the home and secondary pages. Run it before the lightbox collects the thumbnails and binds its controls. With no supplied sources it removes the section, its lightbox and its navigation links from the DOM.

```js
(function initGallery() {
  function hasImageSource(value) {
    const src = (value || '').trim();
    return src !== '' && !/\{\{|%7b%7b|^(?:null|undefined|n\/?a|-)$/i.test(src);
  }

  const gallery = document.getElementById('gallery');
  if (gallery) {
    for (const img of gallery.querySelectorAll('[data-gallery-src]')) {
      const src = img.dataset.gallerySrc;
      if (hasImageSource(src)) {
        img.src = src.trim();
        img.removeAttribute('data-gallery-src');
      } else {
        img.closest('.gallery-item').remove();
      }
    }
  }

  const hasImages = Boolean(gallery?.querySelector('.gallery-item img[src]'));
  for (const link of document.querySelectorAll('a[href$="#gallery"]')) {
    // Legal pages link back to the gallery and receive the same images list.
    const available = gallery ? hasImages : (link.dataset.galleryImages || '').split('\n').some(hasImageSource);
    if (available) {
      link.hidden = false;
      link.removeAttribute('data-gallery-images');
    } else {
      link.remove();
    }
  }

  if (gallery && !hasImages) {
    gallery.remove();
    document.getElementById('galleryLightbox')?.remove();
  } else if (gallery) {
    gallery.hidden = false;
  }
})();
```

**Render checks**

| Input | Expected result after initialization |
|---|---|
| Missing `images`, `null`, `[]`, or only blank, sentinel or unresolved image values | No `#gallery`, `#galleryLightbox` or Gallery navigation links. Check the home page, legal pages and Myth Busters page where present. Supplying only the section title or subtitle gives the same result. |
| One supplied image | One thumbnail, a working lightbox and visible Gallery links for the current doctor. |
| Valid images mixed with empty rows | Only supplied images get a `src`, in backend order. The lightbox opens the selected thumbnail and navigates the remaining images. |

---

## 6. Per-template conversion checklist (HTML only)

For each `<Specialty>/microsite-*/` folder:

**All pages**

- [ ] Confirm the delivered standalone preview still includes every designed section with working content. Compare it with a fully populated template. Test the template with empty and mixed records, confirming that no preview data leaks and required sections retain their fallbacks.
- [ ] Research (§5d) appears only with a true flag and a titled publication. Verify exactly one link per applicable navigation area when populated and zero otherwise, including mobile menus and every secondary footer. Remove disabled fallbacks and check the section, link targets and event labels together.

- [ ] Render each page with a sample `googleanalyticsid`. Verify exactly one `gtag.js` loader
      and one `gtag('config', …)` call, both using that measurement ID.
- [ ] Render with distinct `ogimage` and `profile` URLs. Where social image tags exist, verify
      `og:image` and `twitter:image` both contain the full `ogimage` URL.
- [ ] **IMPORTANT: static content image URLs** use
      `https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/<actual-image-filename>`.
      Check About, Philosophy, backgrounds and every other static section image, including
      `srcset` variants. Preserve filenames/extensions. No relative `assets/`,
      `{{path}}/assets/` or hardcoded template-folder URLs remain for these images.
- [ ] Doctor profile images still use `{{profile}}`; gallery images still use `{{image}}`
      inside `{{#images}}`. Do not apply the static-image URL rewrite to either.
- [ ] Preserve the full `{{qrcode}}` PNG URL on both rail pages. Confirm the standalone WebP path and local preview helper are absent from the hosted build.
- [ ] Render with a sample `slug` and verify static image URLs resolve to that slug's
      `/assets/` folder with no leftover `{{…}}` tags. Check that the actual assets load;
      report missing bucket assets as unverified or broken instead of assuming availability.
- [ ] Replace every hardcoded doctor name **outside the FAQ** with `Dr. {{full_name}}`.
- [ ] Replace the specialty display text with `{{speciality}}`.
- [ ] Header, hero and footer social rows: all 8 `has*` / `no*` pairs, with the
      correct Facebook mapping.
- [ ] Every doctor-name brand block (header, and the footer where it repeats the
      name) has `{{speciality}}` directly after `Dr. {{full_name}}`, with no
      hardcoded prefix such as "Board-Certified". Footers that only have the
      "Dr. {{full_name}}. All rights reserved" line don't need it.
- [ ] Every relative link to another page (nav, logo, footer, the legal pages'
      back button, the booking consent modal `.consent-modal-links`)
      uses `/{{slug}}/<page>` with no `.html`: `/{{slug}}`, `/{{slug}}/#about`,
      `/{{slug}}/privacy-policy`, `/{{slug}}/terms-of-service`.
      Never a bare `index.html` / `privacy-policy.html` / `terms-of-service.html`. Same-page `#anchor` links on index.html stay as they are.


**index.html**
- [ ] Hero: `{{profile}}`, the available parts of `{{awards}}` and `{{education}}`, `{{#hasmic}}{{mci}}`,
      `{{languages}}`, the stat tiles (§1 "Hero stat tiles"). Optional fellowship line:
      `{{#hasFellowship}}Fellowship: {{fellowship}}{{/hasFellowship}}` (comment-wrapped, §1).
- [ ] Test qualification alone, institute alone and both missing. Verify that both missing produce exactly one `NA`. Check that missing or disabled registration shows `NA`.
- [ ] Banner block wrapped in `{{#has_banner}}` with the banner fields.
- [ ] About: title and subtitle has_/no_ pairs, `{{introduction}}`.
- [ ] About contrast: render a long multi-paragraph introduction, including nested wrappers,
      emphasis, lists and links where supported by the publishing contract. Check direct text
      nodes and every paragraph in both collapsed and expanded Read More states on phone,
      tablet and desktop. Verify 4.5:1 computed contrast and inspect screenshots in source and
      rendered `-param` pages, including publisher text/background styles when supported.
      Preserve escaping; see the dynamic-text rule in §1 and verification.md item 44a.
- [ ] Services: title and subtitle pairs, cards become a `{{#services}}` loop
      (`title` + `description` only — no `{{icon}}` field; icon is one fixed
      Font Awesome class per specialty, hardcoded in the template markup).
- [ ] Philosophy: title, subtitle and 3 pillar pairs (keep the backend spellings).
- [ ] Process: title, subtitle and 4 step pairs.
- [ ] Contact: `contact_us_subtitle` pair, `{{clinicname}}`, `{{address}}`,
      `{{district}}, {{state}} - {{pincode}}`, `+{{code}}-{{phone}}`, `{{email}}`.
- [ ] Render a partial clinic address, then omit every address field. Confirm the card shows only the supplied details in the first case and remains visible with `NA` in the second.
- [ ] Gallery (§5h): bind `{{image}}` inside `{{#images}}`. Verify one image, mixed entries and an empty list. For empty data, confirm that the gallery, lightbox and Gallery links are absent from the rendered DOM on every applicable page.
- [ ] Render the YouTube list (§5f) with zero, one, three, four and six playable videos. Check section removal, the optional channel, first-three display, expansion, collapse and playback.
- [ ] Render the doctor FAQ loop (§5e) with one complete pair, mixed pairs and no data. Verify the exact supplied text and confirm the empty FAQ section and all its navigation links are absent from the DOM.
- [ ] Count the opening `{{#images}}` and `{{#doctorfaq}}` tags in the assembled homepage template, including any shared footer. Each occurs exactly once, inside its owning section. Run the [live rendering check](verification.md#gallery-and-faq-live-rendering).
- [ ] Omit the consultation count and verify the initial `Not Enabled` changes to the §5g labels for each confirmed booking configuration. Repeat with a count of one and a failed or incomplete response. The card should retain `1 mode`.
- [ ] Kickers: leave unchanged.
- [ ] `<body data-micrositeid="{{micrositeId}}" data-slug="{{slug}}">` and the booking
      form data attributes.
- [ ] Script and style URLs prefixed with `{{path}}`.
- [ ] `<head>`, end-of-body scripts and JSON-LD as in §3.1: `https://digidr.app/{{slug}}/`
      canonical and `og:url`, `{{profile}}` for the Physician JSON-LD image, Clarity `microsite` = `{{slug}}` and
      `specialty` from §3.4. No `example.com` and no TODO comment left.

**privacy-policy.html / terms-of-service.html**
- [ ] Effective Date → `{{date}}` (currently "1 June 2026" or "[Insert Date]").
- [ ] Doctor name, contact details and social rows as above.
- [ ] `<head>` as in §3.2 (canonical and `og:url` without `.html`); Back link `/{{slug}}`.

**robots.txt / sitemap.xml / llms.txt**
- [ ] As in §3.3: `digidr.app` URLs with `{{slug}}`, no `.html`, top comment kept.


**Template-specific**
- [ ] Verify both rails (§5c) on desktop and mobile. Share uses the public slug, QR uses the supplied image, Call uses code + phone and WhatsApp has its own number and flags. Test missing fields independently and confirm a second doctor changes the card and exported PNG.
- [ ] Comment out any hand-written mock `<section id="social-media">` and its `#social-media`
      links (Decision 5).
- [ ] Keep sections unique to this template hardcoded (Decision 8).
- [ ] Templates with more than one sample doctor name (e.g. a different name in the About bio)
      convert every one of them to `Dr. {{full_name}}` outside the FAQ.

**Counter:** complete the counter checklist in §4.

**Chatbot:** complete the chatbot rollout checklist in §4a.

**Booking:** complete the booking rollout checklist in §4b, then verify the booking system after parameterization (§4c). A template is not Done until that verification passes.

**JavaScript scope.** Apply the shared integrations listed at the start of this playbook, including conditional Research navigation (§5d), FAQ (§5e), videos (§5f) and Gallery (§5h). Keep analytics, banner and `auto-open-modal.js` deferred (§5).

---

## Appendix P. Shared files a template may be missing

A microsite built to the current standard already has all of these. Older templates may lack one
or more; add the missing ones verbatim during the conversion. Every colour is a site token
(`--brand`, `--brand-dark`, `--accent`, `--accent-dark`, `--accent-rgb` as an `r, g, b` triplet,
`--bg-2`, `--surface`, `--border`, `--text`, `--muted`, `--radius-sm`). If the template names its
tokens differently, map them in `:root` (e.g. `--accent: var(--amber);`) rather than editing
these files.

### P.1 Footer visitor badge (§5b)

Markup, on all three pages: inside the footer's right-hand column (under the Legal links) where
the footer has one, or, in an older single-column footer, directly before the copyright line:

```html
<div class="footer-visitor-badge" role="status">
  <i class="fa-solid fa-users footer-visitor-badge-icon" aria-hidden="true"></i>
  <span class="footer-visitor-badge-label">No. of Visitor:</span>
  <strong class="footer-visitor-badge-count" id="visitorCount">0</strong>
</div>
```

CSS for a dark footer (invert the light-on-dark colours if the footer background is light):

```css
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
  font-size: 18px;
  line-height: 1.4;
  max-width: 100%;
  color: #ffffff !important;
}
.footer-visitor-badge i,
.footer-visitor-badge .footer-visitor-badge-icon { font-size: 16px; color: #ffffff !important; }
.footer-visitor-badge span,
.footer-visitor-badge .footer-visitor-badge-label { color: #f1f5f9 !important; font-weight: 500; }
.footer-visitor-badge .footer-visitor-badge-count { font-weight: 700; color: #ffffff !important; font-variant-numeric: tabular-nums; }
```

### P.2 Banner module, parameterized (§1 "Banner")

The first child of the hero section. The backend renders it only when the doctor has an active
banner:

```html
{{#has_banner}}
<div
  class="digidr-banner-module single-image-banner-section"
  id="digidrBannerModule"
  data-banner-active="true"
  data-banner-start="{{banner_start}}"
  data-banner-end="{{banner_end}}"
  aria-label="Main Clinic Banner"
  data-banner-src="{{banner_src}}"
  data-banner-src-mobile="{{banner_src_mobile}}"
  data-banner-alt="{{banner_alt}}"
  data-banner-href="#"
>
  <div class="container digidr-banner-container single-image-banner-container">
    <a href="#" class="digidr-banner-link" id="digidrBannerLink" aria-label="Clinic Promo Banner">
      <div class="digidr-banner-wrap single-image-banner-wrap">
        <picture>
          <source media="(max-width: 768px)" srcset="{{banner_src_mobile}}" />
          <img src="{{banner_src}}" alt="{{banner_alt}}" class="digidr-banner-img single-image-banner-img" id="digidrBannerImg" loading="eager" />
        </picture>
      </div>
    </a>
  </div>
</div>
{{/has_banner}}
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

### P.3 `script/analytics.js`

GA4 + Clarity event helper. Loaded before `index.js` on every page (§3.1); the booking code calls
`window.trackEvent?.(…)` from it.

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

### P.4 `styles/chatbot.css` (§4a)

The stylesheet for `chatbot.js`. Colours come from `--accent`, `--accent-dark` and `--accent-rgb`.
The send-button rule near the end is the "send icon visible" fix from the §4a checklist.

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
    font-size: 16px;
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
    font-size: 9px;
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
    max-height: min(620px, calc(100dvh - 110px));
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
        max-height: min(600px, calc(100vh - 110px));
        height: min(560px, calc(100vh - 110px));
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
    font-size: 16px;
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
    font-size: 22px;
}

/* ── Suggested Quick Replies ── */
.chatbot-suggestions-wrap {
    display: flex;
    align-items: center;
    gap: 2px;
    flex-shrink: 0;
    background: var(--bg, #fff5f8);
    border-top: 1px solid rgba(var(--accent-rgb, 246, 156, 30), 0.1);
    padding-top: 12px;
}

.chatbot-suggestions-arrow {
    flex-shrink: 0;
    width: 26px;
    height: 26px;
    margin: 0 0 12px;
    border-radius: 50%;
    border: 1px solid rgba(var(--accent-rgb, 246, 156, 30), 0.22);
    background: #ffffff;
    color: var(--chatbot-primary-hover);
    font-size: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease, opacity 0.15s ease;
}

.chatbot-suggestions-arrow--prev { margin-left: 16px; }
.chatbot-suggestions-arrow--next { margin-right: 16px; }

.chatbot-suggestions-arrow:hover:not(:disabled) {
    background: var(--accent, #f69c1e);
    color: #ffffff;
    border-color: var(--accent, #f69c1e);
}

.chatbot-suggestions-arrow:disabled {
    opacity: 0.3;
    cursor: default;
}

.chatbot-suggestions-wrap--no-scroll .chatbot-suggestions-arrow {
    display: none;
}

.chatbot-suggestions {
    padding: 0 4px;
    display: flex;
    gap: 8px;
    overflow-x: auto;
    flex-shrink: 1;
    min-width: 0;
    scrollbar-width: none;
    scroll-snap-type: x proximity;
    scroll-behavior: smooth;
}

.chatbot-suggestions::-webkit-scrollbar { display: none; }

.chatbot-suggestion-chip {
    white-space: nowrap;
    padding: 9px 16px;
    border-radius: 9999px;
    border: 1px solid rgba(var(--accent-rgb, 246, 156, 30), 0.22);
    background: #ffffff;
    color: var(--accent-dark, #a6520c);
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    font-family: var(--font-body, 'Inter', sans-serif);
    margin-bottom: 12px;
    flex-shrink: 0;
    scroll-snap-align: start;
}

.chatbot-suggestion-chip:hover {
    background: var(--accent, #f69c1e);
    color: #ffffff;
    border-color: var(--accent, #f69c1e);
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
    font-size: 16px;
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
    font-size: 16px;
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
    font-size: 16px;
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
    font-size: 16px;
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
    font-size: 16px;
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
        font-size: 14px;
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
        font-size: 16px;
    }

    .chatbot-window {
        width: 100%;
        max-width: 100%;
        height: calc(100dvh - 96px);
        max-height: calc(100dvh - 96px);
        border-radius: 20px 20px 8px 8px;
        transform-origin: bottom center;
    }

    /* Fallback for browsers without dvh */
    @supports not (height: 1dvh) {
        .chatbot-window {
            height: calc(100vh - 96px);
            max-height: calc(100vh - 96px);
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
        height: calc(var(--chatbot-vvh, 100dvh) - 8px);
        max-height: calc(var(--chatbot-vvh, 100dvh) - 8px);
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

## Final step — remove the verification folder

After the source and `-param` microsites pass visual verification and smoke testing, and all fixes have been re-tested, delete the `verification/` folder wherever it exists in that pair. This removes the screenshots and other files collected during testing. Before marking the build complete, confirm that neither microsite contains a `verification/` folder.
