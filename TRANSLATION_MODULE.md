# DigiDr microsite translation module

**Use this file to implement website translation for another practice.** It contains the browser code, styling, English and Hindi starter catalogs, a local preview and regression tests. Copy this Markdown file alone to take the module with you. The example uses a fictional name and ID and contains no patient records.

**Required on every microsite.** Translate the [doctor’s name and specialty](#required-doctor-name-and-specialty) and [all public Myth Busters content](#required-myth-busters-coverage) in every enabled website language. Apply this to new integrations and updates in both the source and rendered `-param` site. Verify the actual content using [§7](#7-release-and-verify) before reporting completion.

**Required before sign-off.** Follow the [coverage audit](#coverage-audit) and [independent second pass](#independent-second-pass) on each practice, including the standalone source and the rendered `-param` version. Inventory every existing page and interactive state. Keep the original design, English copy, templates and private data intact. Report missing pages, placeholders, untested languages and untranslated strings explicitly. Work locally unless publication for that practice is explicitly authorized.

Based on the [Dhara Sharma profile](https://digidr.app/dhara-sharma/), [live runtime](https://digidr.app/dhara-sharma/script/language.js), [picker](https://storage.googleapis.com/digidr/microsites/dhara-sharma/script/language-picker.js) and [schema v2 manifest](https://digidr.app/dhara-sharma/drafts/language_manifest.json) inspected on 29 December 2026. The reference URLs are for inspection only. Each target site uses its own asset paths, identity and catalogs.

[Run the example](#1-run-the-example) · [Choose the integration](#2-choose-the-integration) · [Add the picker](#3-add-the-picker) · [Bind content](#4-bind-content) · [Connect dynamic UI](#5-connect-dynamic-ui) · [Prepare translations](#6-prepare-translations) · [Release and verify](#7-release-and-verify) · [Troubleshooting](#8-troubleshooting) · [Source files](#9-source-files)

## 1. Run the example

In PowerShell, open the directory containing `TRANSLATION_MODULE.md` and run this block with Node.js 20 or newer. It extracts the fenced files into a **new** folder and refuses to overwrite an existing one. Choose another folder name in the `out` line to repeat the extraction.

~~~powershell
@'
const fs = require('node:fs'), path = require('node:path');
const doc = fs.readFileSync('TRANSLATION_MODULE.md','utf8').replace(/\r\n/g,'\n');
const out = path.resolve('translation-example');
const files = [...doc.matchAll(/^<!-- module-file: ([\w./-]+) -->\n~~~\w+\n([\s\S]*?)\n~~~$/gm)];
if (files.length !== 16) throw Error('Expected 16 module files, found '+files.length);
if (fs.existsSync(out)) throw Error('Choose a new output directory');
for (const [,file,source] of files) {
  const dest = path.resolve(out,file);
  if (!dest.startsWith(out+path.sep) || file.includes('..')) throw Error(file);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.writeFileSync(dest,source+'\n',{encoding:'utf8',flag:'wx'});
}
console.log('Extracted',files.length,'files to',out);
'@ | node
if ($LASTEXITCODE -ne 0) { throw 'Extraction failed' }
Set-Location translation-example
node build.cjs
if ($LASTEXITCODE -ne 0) { throw 'Check the catalogs' }
node preview.cjs
~~~

Open [English](http://127.0.0.1:4178/?lang=en) or [Hindi](http://127.0.0.1:4178/?lang=hi). Change the language, click the date button, reload, and switch back. Stop the preview with Ctrl+C. The preview server binds only to loopback. Directly opening the HTML from disk will not exercise catalog loading.

For automated tests, run `node smoke.cjs` for Chromium and `node smoke.cjs --webkit` for WebKit in a second terminal in the extracted folder. If needed in this scratch folder, use `npm install --no-save playwright` and `npx playwright install chromium webkit`. Set `CHROME_PATH` only to use an existing Chromium executable. The demonstration itself uses only Node built-ins.

**For another developer or coding agent**, give them this file and the target folder with this brief.

> Apply the DigiDr translation module to the target practice’s preview and parameterized templates. Inspect the rendered site for backend injection first. Preserve its design, language eligibility, data order, conditions, navigation, interactions, analytics and legal content. Bind every dropdown state and the glow to the practice’s own theme as described in §3. Use its public English copy and reviewed translations. Verify the doctor’s name, specialty and every public Myth Busters card in each enabled language. Check all existing pages in both directions, repeat the audit on the saved files, report unverified strings and provide the scoped diff. Leave publication to a separately authorized release.

## 2. Choose the integration

| Responsibility | DigiDr managed site | Local or independently hosted preview |
|---|---|---|
| Practice, language eligibility and published versions | Existing DigiDr service | `site.json` and an explicit config in each page |
| Browser engine | Injected `/<slug>/script/language.js` | Extracted `script/language.js`, loaded once |
| Controls | Site-owned picker JS, CSS, HTML hooks and attribution asset | Same files |
| Catalog generation | Use the target doctor’s translation publishing workflow | Supply translated JSON, then run `node build.cjs` |
| Manifest | Service-owned `/<slug>/drafts/language_manifest.json` | Generated locally from the preview files |

**Check the rendered response first.** In View Source, look for `digidr-i18n-config` and the deferred `script/language.js`. Dhara’s storage template has the picker only. DigiDr adds an English `message/setMessage` fallback, the config and the runtime when serving the page. A typical rendered config looks like this, with illustrative values.

~~~html
<script id="digidr-i18n-config" type="application/json">{"micrositeId":900001,"manifestUrl":"/example-clinic/drafts/language_manifest.json","catalogBaseUrl":"/example-clinic/"}</script>
<script defer src="/example-clinic/script/language.js"></script>
~~~

On a managed site, keep those additions under backend control. Never paste the example ID, the reference doctor’s ID, or a second runtime into the template. Without the config, the picker removes itself and the English page remains usable. An English fallback object alone does not prove that multilingual publishing is enabled. Check the target record and rendered response. The guide covers the observable browser and publishing contract. It does not implement DigiDr’s private worker, eligibility settings, or a provider account.

For a standalone preview, follow `example.html`. Supply valid JSON, a numeric translation ID matching the manifest, and a trailing slash on `catalogBaseUrl`. Use root-relative paths if the four routes resolve to different directories. Serve over HTTPS or localhost with browser access to the exact catalog bytes.

### Inventory and scope

1. Record both folder paths, status, page list and existing runtime ownership before editing. For unassigned work, exclude the whole pair if either sibling is assigned or live. Group siblings within the same parent after accounting for status suffixes. Check production aliases and root-level copies as well as folder suffixes. Exclude shared libraries, tests, artifacts and sample widget folders. Resolve ambiguous matches before editing. Keep separate physical copies distinct by full path. Never use a folder number as a backend ID.
2. Classify each Myth Busters route as interactive, placeholder, redirect or absent. Preserve existing navigation and redirects during translation maintenance. Test a redirect normally, then suppress it only in a disposable browser fixture to check the underlying page. Record missing pages and missing counterparts. Never fabricate a source, doctor, deck or hidden navigation link to complete the inventory. For scoped maintenance, “all four pages” means every existing route among Home, Myth Busters, Privacy and Terms. New sites require all four.
3. For standalone previews without reviewed targets, assign a unique local numeric ID in the config and manifest. Keep only English in `site.json` and rebuild. Use the actual public name and specialty. Preserve existing booking, analytics and profile identifiers, including empty fields. In a managed template, retain the original variables and leave config, runtime and language publication to DigiDr.
4. Verify every route’s resolved picker, runtime, catalog and widget URLs, including nested routes and pages with `<base href>`. Map the correct slug and asset root in the local renderer. Keep the template’s production routes intact. Ignore commented-out markup when inserting hooks. Assert one facts block, one hidden picker and one select per page. Check for a single runtime in the rendered response.

The starter build requires a `myths` catalog by default. Only for an existing preview with **no Myth Busters page** set `"hasMythBusters": false` in `site.json`. The builder rejects this exception when `myth-busters.html` exists. On a placeholder or redirect, include its real heading or other existing public copy in `myths`. A check for one group cannot establish full card coverage.

## 3. Add the picker

Apply the same integration to `index.html`, `myth-busters.html`, `privacy-policy.html` and `terms-of-service.html`. Preserve the target page’s scripts, Mustache loops and flags. The static preview uses real example values and relative assets. On the parameterized pages, merge these tags into the existing elements.

~~~html
<!-- In head, after the practice styles -->
<link rel="stylesheet" href="{{path}}/styles/language-picker.css">
<script defer src="{{path}}/script/language-picker.js"></script>
<!-- Optional supplement for missing public interface labels -->
<script defer src="{{path}}/script/language-supplement.js"></script>
<!-- Required on pages using the open-shadow Myth Busters widget unless it localizes internally -->
<script defer src="{{path}}/script/myths-language.js"></script>
~~~

~~~html
<!-- Merge the attributes into the one existing body -->
<body data-micrositeid="{{micrositeId}}" data-slug="{{slug}}" data-google-locales="hi">
  <div id="siteLanguageFacts" hidden
       data-doctor_name="Dr. {{full_name}}" data-speciality="{{speciality}}"
       data-doctor_url="https://digidr.app/{{slug}}/"
       data-effective_date="{{date}}" data-registration_number="{{mci}}"></div>
~~~

Only list languages actually using Google translation in `data-google-locales`, separated by spaces. Omit it when no Google translation is used. Keep the supplied attribution SVG at `assets/google-translate-attribution.svg` relative to the picker’s parent folder. The adapted picker displays the Google credit and [translation notice](https://docs.cloud.google.com/translate/attribution#disclaimer) after `footer .footer-disclaimer` for those active locales. Check each page has a suitable footer anchor. Review the project’s provider-specific attribution before release.

~~~html
<div class="language-picker" hidden>
  <select id="siteLanguage" aria-label="Website language"></select>
  <span id="languageStatus" role="status" aria-live="polite"></span>
</div>
~~~

- On Home and Myth Busters place this block once as the first child of `.site-header` before `.navbar`. Keep the quick-action rail and booking trigger intact. On legal pages put it after the hidden facts, before the article. Retain the Back-to-Home link.
- **Mobile only (up to 640px).** Show the top language bar with horizontally scrollable language options. Hide the dropdown button. The bar highlights the selected language and can hide on downward scroll. Its intro is scoped to `digidr:language-intro:<micrositeId or slug>` in session storage.
- **Tablet and desktop (above 640px).** Show a single button with the current language. Open the language dropdown when the button is activated. Keep the top language bar hidden, including when the navigation uses a hamburger menu.
- Match the dropdown’s outer width to the button and align their right edges. Let longer options expand the menu up to 166px, then wrap the text without clipping the checkmark or introducing horizontal scrolling. If the button itself exceeds 166px, keep the menu as wide as the button.
- **Shared button style (Option A).** Preserve the pill shape, transparent border, chevron, 44px minimum height, 15px side padding, 10px gap and visible keyboard focus ring. Apply the [adaptive dropdown colours](#adaptive-dropdown-colours) on every microsite. Keep the mobile bar behaviour unchanged.
- Use the same picker on all four pages. In dropdown mode, place it immediately before the booking trigger or the legal Back-to-Home link. Use the [header checks](#header-variants) for other layouts. Preserve keyboard controls, focus return, reduced motion and sticky header behavior. Verify long names and a hidden booking button.
- Match `--brand-dark`, `--brand-light`, `--font-body` and `--type-scale` to the practice. Check contrast and script coverage with its CDN fonts. The optional `language-picker-compact.css` contains Dhara’s footer clearance and very narrow Hindi QR/share treatment. Use it only with those matching components. The core stylesheet expects a footer with readable inherited text.

### Mobile verification banner

When a visible verification banner and the site header share one sticky wrapper, keep the mobile language bar directly below the banner. A negative header offset can move the bar by its full height between pointer press and release. The tap then lands on the banner. The core CSS resets that offset for the Rays Medical structure at widths up to 640px. Adapt the wrapper, adjacent strip and visibility selectors to the actual markup. Keep normal scroll behavior when the banner is hidden or absent. Preserve the verification action, form, status and keyboard order.

For headers that calculate their own compact breakpoint, include the visible picker width and the desktop 12px gap in the required width **once**. Recalculate on picker visibility, label or font changes. If the picker already sits inside the measured action group, measure that group as a whole. In a `display: contents` layout check visual order as well as DOM order.

### Desktop booking gap

**Keep exactly 12 CSS px between the translate button and Book Appointment** wherever both appear in a full desktop header. Apply this to new and updated integrations on Home and Myth Busters in the source and rendered `-param` site. Place the picker immediately before the booking action on the same row. Measure the horizontal distance between their border boxes, excluding shadows and the animated glow.

- Use the practice’s own full-navigation breakpoint. The example switches to desktop above 1200px. Adapt the header media query to the target breakpoint. The 640px mobile language bar threshold is independent. Preserve tablet and phone spacing and the legal Back-to-Home header.
- The starter finds `#openBookingBtn` first, then the action wrapper. Match the actual booking selector and wrapper on each page. For sibling controls, let navigation or an auto margin absorb spare space before the picker. A navbar using `space-between` can otherwise add extra space to its declared gap. Check for margins, wrapper padding or another control between the two buttons.
- If both buttons already share an action group, set its desktop `column-gap` to `12px` and keep the two actions adjacent. Preserve their existing click handlers, availability and keyboard order. When either control is absent or hidden, leave no empty slot or spacer. If the booking wrapper also holds a compact menu toggle, account for its desktop visibility when adapting the action group. Keep the toggle available in the compact layout.

### Header variants

Inspect Home and Myth Busters **independently** in source and rendered templates. They can use different header prefixes even within one site. Match the actual header, navbar, brand, action group and menu toggle. The starter accepts a semantic `header`, standard classes and prefixed variants such as `alt-header`, `peds2-navbar` and `peds5-nav-actions`. Extend selectors for nonstandard shells. Leave the mobile origin before the navbar and the legal Back link inside its article.

| Header structure | What to check with translation enabled |
|---|---|
| Action group | Place the picker next to the actual booking trigger. Turn a stacking block into a horizontal row only when needed. Check that the open menu clears any clipping ancestor. Preserve the compact menu order and tablet gap. |
| Direct siblings or `display: contents` | Match the booking button’s computed order and let spare space fall before the picker. Keep the desktop gap at 12px. Recheck order after resizing and after the header changes mode. |
| Three-column grid with booking fixed in column 3 | Use the starter’s optional `data-read-grid` on the navbar only for this layout. At the actual full-navigation breakpoint, reserve adjacent columns 3 and 4 on row 1 for translation and booking. Keep the original grid when either is hidden. Match any explicit site grid placement in the override. |
| Measured navigation | If `header-fit.js` adds individual widths, add the visible dropdown width plus one 12px gap when booking is present. Observe the picker with `ResizeObserver` and use the existing layout scheduler. Count neither a mobile bar nor an already measured group a second time. |

For a header that measures individual actions, adapt the following inside its existing update function. Retain its other gaps, margins and original width calculation.

~~~js
const dropdown = bar.querySelector('.read-dropdown:not([hidden])');
const width = dropdown?.getBoundingClientRect().width || 0;
const required = originalRequired + (width ? width + (hasBooking ? 12 : 0) : 0);
~~~

Observe the persistent picker wrapper once during setup, before it becomes visible. For example, use `const picker = document.getElementById('siteLanguage')?.closest('.language-picker')` and `if (picker) new ResizeObserver(schedule).observe(picker)`. Recheck long names and the compact transition in both directions. Where a script sets `nav-fit-wide` and `nav-fit-compact`, apply the desktop rule to the wide state and preserve the compact spacing. A fixed media query alone cannot follow these transitions.

### Adaptive dropdown colours

**Required for every new or updated integration.** On Home, Myth Busters, Privacy Policy and Terms of Service, use the same colour mapping in the source and rendered `-param` pages. In `styles/language-picker.css`, bind `--read-bg` to the practice’s dark brand colour and `--read-surface` to its light menu surface. The starter uses `--brand-dark` and `--surface`. Check that both resolve on the picker itself after it moves into the header or legal article.

Some practices define `--brand-dark` only inside a particular section. In that case, map the practice’s actual site-wide tokens on the picker. For example, Dr. Raj uses `--read-bg:var(--iv-deep)` and `--read-surface:var(--white)`. Other sites may use `--primary-dark`, `--navy-dark`, `--coral-dark` or `--mint-dark`. Check their contrast before choosing. Keep these mappings local to the component. Never copy a practice’s colours or change global theme values to style the picker.

| Element | How to derive its colour |
|---|---|
| Pill and menu | Mix 11% dark brand into the light surface at rest and 17% on hover or open. Use the light surface for the menu and status panel. |
| Text and symbols | Use the dark brand for text, icon strokes, the filled bubble, chevron, checkmark and focus rings. Use the light surface for the **अ** inside the filled bubble. |
| Options | Mix 6% of the text colour into the surface on hover and 12% for the selected option. Keep the checkmark visible. |
| Border and shadow | Use the dark brand at 22% opacity for the menu border and 15% for its shadow. |
| Clockwise glow | Use the dark brand for the moving edge and 40% and 32% opacity for its outer and inner glow. Preserve the existing timing and independence from input. |

Verify at least 4.5:1 text contrast on each fill. Choose a darker practice token if needed. Check focus against the surrounding header or article, including when a translated label changes the button width.

**Safari selection.** Keep the menu open when WebKit sends `focusout` with a null destination before an option click. Close on an outside pointer press, focus entering another control outside the picker, window blur or Escape. On option click, return focus to the trigger and call the runtime’s `selectLanguage` once. Let the runtime confirm the selection before updating the displayed language and checkmark.

### Confirm availability before showing any control

Keep the picker hidden from the first HTML render until the current site’s runtime supplies a usable English option and a selectable non-English option. Show the real control immediately at that point, without a timer or a second manifest request. Keep it completely absent from layout and keyboard navigation while eligibility is unknown, translation is disabled or only English is usable. This applies to the dropdown and mobile bar on all four pages.

Remove any old `data-read-start` placeholder and its CSS when upgrading. A config tag, query parameter, saved language or spoken-language field cannot prove availability. If the service can supply confirmed ready options with the initial HTML, use those to render earlier. Never guess from a previous visit.

### Shared A / अ translation icon and animation

Use Dhara Sharma’s **A / अ speech-bubble icon** on every microsite and all four pages. The picker creates the mobile SVG once and clones it for the dropdown. Keep both groups, the light **अ** on the dark dropdown bubble and the visible language name. The SVG is decorative and the button keeps its accessible label. When upgrading an existing picker, update both `script/language-picker.js` and `styles/language-picker.css` together.

| View | Appearance and motion |
|---|---|
| Mobile, up to 640px | Keep the 22 × 22px icon and the existing top bar introduction once per practice per browser tab session. |
| Tablet and desktop, above 640px | Use the 24 × 23px icon in the dropdown. Animate the two bubbles once when the picker first appears on page load. A soft glow in the practice’s brand colour traces the pill border clockwise once, starting after 200ms and fading out over 2.4 seconds. Keep the label, fill and button position still. Opening the menu, switching languages and resizing must not replay the introduction. |

Both views share the same keyframes. The **A** bubble moves left after 500ms and the **अ** bubble moves right after 560ms. They tilt in opposite directions, grow to 112% and settle together at 1.5 seconds. Pointer, wheel and key input stop the icon or mobile bar introduction. The independent `read-glow-intro` class lets the border finish its single pass during clicks, scrolling and language changes. Keep reduced-motion support and immediate interaction.

## 4. Bind content

### Required doctor name and specialty

Use the current doctor’s rendered English name (including the displayed title) and specialty in `#siteLanguageFacts` on all four pages. Bind each occurrence in the header, hero, footer, secondary pages and dialogs. Keep icons outside the bound text leaf. Bind matching titles, accessible labels and image descriptions where present. For longer phrases, translate the whole phrase with `{{doctor_name}}` and `{{speciality}}` placeholders in the external catalogs.

Require `display_facts.doctor_name` and `display_facts.speciality` in the English doctor catalog and each target doctor catalog. Use a reviewed local spelling or transliteration for the name and an accurate translation of the specialty. Preserve identity, credentials and registration numbers. Never substitute another doctor’s values. The runtime checks an exact fact binding before ordinary text lookup, so a translated `profile.full_name` alone can still leave the header in English.

When the hero splits a name across styled nodes, keep one complete name in the facts and preserve the emphasis on return to English. The starter handles a two-part heading matching the original full name with a final accent span. Adapt this only to a matching structure. Check the final DOM after the site's own scripts run. Bind each genuinely different phrase separately. A short specialty in the header and a longer specialty in the footer or legal pages each need their own correct translation. Preserve both English originals. The picker's exact-source fallback can help older catalogs, but both display facts remain required for verification.

| Source | Hook and behavior |
|---|---|
| Fixed interface text | `data-l10n="header.services"` on a leaf element. Its English text must match the catalog. |
| Public backend text | `data-l10n-source` on each rendered text leaf. This marks exportable copy. The browser matches its normalized English source. |
| Required profile facts | Use `data-l10n-fact="doctor_name"` and `data-l10n-fact="speciality"`. Each English leaf must match the hidden fact and its English `display_facts` value. |
| Interface attributes | Use `data-l10n-aria-label`, `-alt`, `-title`, `-placeholder`, `-data-tooltip` or `-content` after the same `data-l10n` prefix. For example, `data-l10n-data-tooltip="header.share"` translates `data-tooltip`. |
| Dynamic public attributes | Export with `data-l10n-source-alt`, `data-l10n-source-title`, `data-l10n-source-aria-label` or `data-l10n-source-content`. Check actual runtime coverage. |
| Exclusions | Mark literal identifiers or private content with `translate="no"` or `data-i18n-ignore`. Keep analytics labels, IDs, URLs, appointment values, JSON-LD and hidden form data stable. |

~~~html
<a href="#services" data-l10n="header.services" data-ga-label="Services">Services</a>
<span data-l10n-fact="doctor_name">Dr. {{full_name}}</span>
<span data-l10n-fact="speciality">{{speciality}}</span>
<img src="{{profile}}" alt="Dr. {{full_name}}" data-l10n-fact-alt="doctor_name">
<!-- Inside the existing service loop -->
<h3 data-l10n-source>{{title}}</h3>
<p data-l10n-source>{{description}}</p>
~~~

**Keep the text layout intact.** Place the icon outside a shared inline text group so wrapped qualification lines begin under the label. Preserve the target’s existing qualification formatter, fallback and conditionals. The spoken languages in the profile and the website’s available translations are independent.

~~~html
<p class="hero-credentials">
  <i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>
  <span style="text-align: start"><span data-l10n="home.qualification" style="white-space: nowrap">Qualification:</span> <span data-l10n-source data-profile-awards="{{awards}}" data-profile-education="{{education}}">{{awards}}, {{education}}</span></span>
</p>
<p class="languages">
  <i class="fa-solid fa-language" aria-hidden="true"></i>
  <strong data-l10n="home.languages_2">Languages:</strong>
  <span data-l10n-source>{{languages}}</span>
</p>
~~~

Make the nested spans inherit the row’s color. Match the target’s registration row for font, color, spacing and icon treatment. Review the final text **after** JavaScript joins awards and education. Separate catalog entries for those parts cannot translate a combined text node by themselves.

The engine normalizes whitespace and preserves case and punctuation. It checks facts, explicit matching keys, then the full normalized English string. UI and doctor keys are separate internally. Mixed markup is walked by text node, so keep a label inside its own span beside a link or icon. A mismatch can still match another catalog entry through the global lookup. Check duplicate English phrases and bind ambiguous labels explicitly. Only description, OG title/description and Twitter title/description meta content are handled by this runtime. A marker alone does not translate other metadata, including `og:image:alt`.

## 5. Connect dynamic UI

Use the English source each time the application creates a message. Keep the English fallback available before deferred scripts finish. The API’s group argument matches a top-level JSON group.

~~~js
function showBookingError(node, english) {
  if (!english) {
    delete node.dataset.messageGroup;
    delete node.dataset.messageSource;
    node.textContent = '';
    return;
  }
  const api = window.micrositeLanguage;
  if (api?.setMessage) api.setMessage(node, 'booking', english);
  else node.textContent = english;
}

function refreshMediaLabel(button, expanded) {
  const source = expanded ? 'Read Less' : 'Read More';
  button.textContent = window.micrositeLanguage?.message?.('media', source) ?? source;
}
document.addEventListener('site-language-change', () => {
  // Refresh custom controls that depend on the active locale or measured line count.
  // Read document.documentElement.lang here. The runtime already calls DigiDrReadMore.init().
});
~~~

| Area | Integration check |
|---|---|
| Booking and consent | Mark tabs, field labels, placeholders, calendar controls, upload states, errors, confirmation fragments and legal links. Preserve the approved consent text, required checkboxes, upload objects, phone country codes, slot IDs and request payload. Keep names, dates and API-returned content outside translated UI fragments. |
| Chatbot | Mark launcher, close/send controls and placeholders in the generated HTML. The engine skips normal chat history. Use `setMessage` only for application-owned fixed messages. Never put a patient message or an API response in `data-message-source`. |
| Share and QR | Bind the compact and full labels separately, including disabled states, copy feedback, tooltips and generated dialog controls. Keep destination links, QR contents and filenames stable. Canvas drawing is separate from DOM translation. |
| Read More, media and lists | Keep the truncation recalculation hook idempotent. Translate the current toggle label, gallery controls, FAQ, publication and video text without altering their order or links. Check newly added nodes after switching. |
| Myth Busters | Translate the page, home invitation and full interactive widget. Follow the required coverage below. |

### Public text inventory

Build an inventory from the final rendered English pages, including conditional branches that are normally hidden. Keep one row per occurrence with the page, state, selector, text node or attribute, exact source, catalog key, expected target and observed result. Recheck after scripts rewrite the markup. Keep titles split by line breaks, conditional subtitles and fallback fragments as separate leaves when they remain separate in the DOM.

| Area | Include in every integration |
|---|---|
| Profile and contact | Name, specialty, qualifications, registration label, languages, practising year label, counts, Online and Offline modes, disabled Call and WhatsApp actions, tooltips and missing phone, email and address fallbacks. Preserve identifiers, numbers and destinations. |
| About and optional sections | Supply populated and empty examples for About, service titles and descriptions, process steps, specialty controls, FAQ questions and answers, publications including journal and co-author labels, gallery, video titles and descriptions. Inspect content after a template is mounted or expanded. |
| Video and gallery | Check the complete generated play label including the current title, numbered image descriptions, enlarge/open labels, lightbox title, previous, next, close and fallback controls. Preserve embed URLs and analytics. Verify new media after a locale switch. |
| Booking, consent and legal pages | Include the compact booking label, accessible name, reason placeholder, calendar month and navigation, availability errors, upload removal, validation, confirmation, consent, legal registration prefix, disclaimers and links. Preserve entered values, dates, years, files, IDs and the approved legal meaning. |
| Chat, Share and QR | Include launcher and unread states, log label, controls, fixed greeting, footer, disabled states, copy feedback, QR layout names, loading, failure, download and share actions. Mark a fixed greeting with `data-l10n-welcome` at creation. Never classify a message as public from its text alone. |
| Generated attributes | Inspect `aria-label`, `aria-roledescription`, `alt`, `title`, `placeholder`, `data-tooltip` and supported metadata after interaction. For attributes outside the runtime's list, localize them in the component. Verify provider-owned controls separately. |

### Exporting dynamic labels

Check the current extractor with the rendered practice. Put a fixed label under a stable key even if its only visible copy is inside a condition that may be absent. Export dynamic public values through the existing template loops. When a label only exists in JavaScript, supply its exact English source to the publisher. Where the extractor supports inert source blocks, a managed page can use this pattern. Merge into an existing block, place it outside visible layout and keep only strings that the practice actually uses.

~~~html
<div hidden inert data-language-sources>
  <span data-l10n="shared.not_enabled">Not Enabled</span>
  <span data-l10n="booking.clear_report">Remove report</span>
  <span data-l10n="privacy.registration">Registration No.</span>
  <span data-l10n="home.watch">Watch video</span>
  {{#doctoryoutube}}<span data-l10n-source>{{youtubelinkname}}</span>{{/doctoryoutube}}
</div>
~~~

Confirm that the exported English catalog contains those entries. If the extractor skips hidden markup, supply the entries through the catalog workflow. In standalone previews use the JSON catalogs and regenerate the manifest. Keep sample data, test markers, code fragments, editorial notes, tracking values, private submissions and upload names out of all source lists.

The picker includes adapters for split booking text, fixed chat labels, calendar titles, registration prefixes and generated media labels. Match selectors to the target. Translate the complete phrase when possible. For number-dependent labels preserve the counts and use the target language's word order. Retain the original text for restoration and refresh on both language changes and component re-renders. Keep the controls usable if a translation is unavailable.

### Generated practice controls

- For a practice guide, bind each topic, the instruction and the accessible name, including the topic title. Export the full `Discuss this topic: …` label and each reachable `N of M selected` string for the actual section. Refresh on selection, language change and page restoration. Keep the same inputs, checked state, focus and event handlers.
- Mark a fixed greeting **only in its creation branch**. For example, pass an explicit flag from the `addMessage(WELCOME_MSG, 'bot', true)` call and set `data-l10n-welcome` on that bubble before inserting it. Export the practice’s own fixed greeting. A sender, message position or text match cannot identify public copy. Never mark user text, replies or history. Keep a personalised confirmation’s name separate from its fixed salutation.
- Inspect every generator used by this practice. Include profile sharing and clipboard feedback, Call and WhatsApp fallbacks, the configured assistant name and chat-window label, publication and social embeds, gallery numbering, banner controls, weekdays and AM/PM, upload compression and retry errors, and online and in-person appointment confirmations. Keep the service response and personal details outside fixed copy.
- Check generated QR format and feedback keys against the actual Share and QR scripts, including `home.show_qr`, `home.close_qr`, `home.share` and `home.qr_*` where used. Preserve the QR destination and exported filenames. Scan script-created labels after the controls mount and again after state changes.

### Required Myth Busters coverage

1. Inventory **every public card** from the target specialty’s actual widget source, including cards outside the initially selected or randomized subset. Include questions, answers, verdicts, explanations, takeaways, safety warnings, captions, controls, dialogs, accessible labels and announcements. Preserve source links, votes, ordering and interaction behavior. Exclude user submissions, typed text, saved personal questions and private records from extraction and translation.
2. Export the exact English strings through the site’s translation workflow. For JavaScript-only copy, generate marked English leaves in an inert hidden source block if the managed extractor reads them, or supply them directly to the publisher. Use a `myths` group in standalone catalogs. Verify the published English and translated pairs against the full inventory. The normal page scan cannot discover content inside a shadow root.
3. For an open shadow root, mark the existing host with `data-i18n-myths` and load `script/myths-language.js` unless the widget handles translation internally. For a closed shadow root, localize inside the component. Handle initial render, newly generated cards, answer reveals, language changes and restoration to English. Adapt the exclusions to the widget’s actual private fields.
4. Check the normal rotating deck **and** every card in the underlying inventory. Use a deterministic local fixture to expose the complete deck without changing the site's selection code. Match by card ID and inspect the actual fields used by the specialty, such as `question`, `myth` or `mythClaim`. Test the normal count and full count separately. Generate exact labels for both sizes from the actual inventory. Never assume every practice has four visible cards or eleven total.
5. Exercise both faces of every card, including the category, teaser, quotation marks, animated wordmark, scene captions, safety text before and after reveal, verdict, title, explanation, expanded analysis, takeaway, source labels and accessible announcements. Check the home invitation and its dismiss control. Keep all external links, voting state, ordering and animation intact. Translate the animated BUSTERS word as a unit and retain its letter slots on restoration.
6. Check previous, next, last-to-first, browse, sort, topic jumps, Top, Mine, add, saved, about, replay, pause and reduced-motion controls. Include the actual dynamic count labels, rank, unranked and upvoted states, success and failure feedback, placeholders, privacy notices and dialog instructions. Exercise local preview, connecting, connected and error states with synthetic data. Where supported, cover community review, private inbox, replies and follow-up controls. Inventory the submission and inbox notices independently, even when their wording is similar.
7. Translate only public controls and approved content. Inspect saved questions stored in headings, paragraphs, textareas and attributes. Exclude private context, thread bodies, drafts and replies. A textarea's fixed placeholder and accessible name may translate while its value stays untouched. Update the adapter's ignore selectors for every actual variant. Test a synthetic saved question and private reply whose text exactly matches a public translation key.

The embedded adapter handles open roots available at custom-element definition, observes new descendants and restores source text and attributes. It handles numeric labels, quotation marks, vote ranks and the seven-slot wordmark. For hosts inserted later, attach the adapter at mount. Supply exact catalog entries for generated announcements, including combined safety sentences. Verify the target locale's grammar. Use a complete localized phrase in the component where a simple fragment substitution gives the wrong word order.

### Generated widget text and phone layout

Export the **final sentence** after interpolation and concatenation. Check the actual catalog keys against the following cases.

- Resolve the widget imported by the current page. Check `CATALOGUE` or `MYTHS`, the `SCENE_COPY` question and answer fields, scene label maps and any separate source lists. Stop the coverage check on an unrecognized structure, an empty interactive inventory or missing or duplicate IDs. Record the full ID set before comparing rendered cards.
- Generate browse titles such as `N myths. Pick your surprise.` for the rotating selection and the complete inventory. Include count-dependent titles, replay and scene captions, the compiled question with any pre-reveal safety title and warning, and the verdict with the fact title. Include uppercase verdicts, `Myth busted. …`, `Replaying the … scene.`, source link text, `Read the source: …` and the separately displayed publisher where present.
- Include the full voting explanation in About for every branch. Widgets use both “Preview votes” and “Preview counts”. The connected variant may append a browser-identifier caveat. Keep the caveat and distinguish the two privacy notices. Translate a dated review label while preserving its exact date suffix.
- Include each public scene’s SVG `title`, `desc` and accessible name, including labels generated from separate scene maps. Preserve IDs, `aria-labelledby`, decorative graphics, private ancestors and the seven animated letter slots.
- On phones, measure the translated wordmark after rendering, language switches, font readiness and resizing. Fit only overflowing translated text to the available width. Preserve the animation and restore the original inline size when returning to English or crossing 641px. Test narrow translated text as well as long strings. If the layout still fails at a readable size, adjust the translated layout and retest. Never clip the wordmark or conceal overflow at the page level.

### What changed for reuse

Dhara’s original picker includes **224 supplemental UI pairs and 215 ENT widget pairs**. It observes new text, restores originals, patches the compact Hindi Call label to **कॉल करें**, and handles the `digidr-ent-myths` shadow root. Copying those dictionaries would carry over the doctor’s name, registration, education and ENT-specific copy. This kit puts shared labels into editable JSON and keeps supplements opt-in.

- For a missing server translation, prefer adding the exact English leaf to the target catalog. For a site-owned fallback add a pair to `words` in `language-supplement.js` and mark the specific source leaf, for example `<span data-i18n-extra="call">Call</span>`. An attribute example is `data-i18n-extra-aria-label="qr_open"`. The adapter leaves a changed source or an already translated value alone. Correct a wrong server translation in the wording source. Avoid a page-wide replacement of the word “Call”.
- The widget adapter matches exact public strings. For a late-mounted widget, attach after its root exists. Handle quotation marks, split lettering, rank labels and generated “Myth N of M” announcements in the target widget using reviewed phrases and live numbers. Update on `site-language-change` and restore English on return. Preserve the supplied widget layout.
- The starter includes Dhara’s picker interaction model, a configurable credit, translatable picker labels and a Myth Busters adapter. The browser engine in `script/language.js` follows the inspected production implementation. Only the preview needs that local copy on a managed project.

## 6. Prepare translations

**Start with public English content.** Render the correct doctor on all four routes. Inventory the fixed interface and dynamic public fields separately. Include both visible and accessible labels, populated and empty states, errors, dialogs and conditional branches. Do not send raw pages, booking data, uploaded files or chat transcripts to a translation service.

| Relative path | Contents |
|---|---|
| `locales/en.json` | English interface labels grouped by page or feature |
| `content/doctor.en.json` | Current doctor’s public English content and required `display_facts.doctor_name` and `display_facts.speciality` |
| `drafts/locales/hi.json` | Reviewed Hindi interface strings with the matching keys |
| `drafts/content/doctor.hi.json` | Reviewed Hindi public content including both required display facts. Repeat for each target language. |
| `drafts/language_manifest.json` | Schema v2 discovery, identity, language state and file hashes |

The format is **group → key → string**. Use two levels. Arrays, numbers and nested objects are skipped by the browser. Use plain text and preserve placeholders like `{{doctor_name}}` in the paired JSON strings. Store catalog placeholders in external JSON so the template renderer does not consume them. The runtime fills tokens from the element’s dataset and hidden facts. An unresolved placeholder blocks that output. Check names, registration, qualifications, numbers, warnings, treatment terms and legal wording with a qualified reviewer before publishing.

Dhara’s published English UI groups were `index`, `privacy_policy` and `terms_of_service`. Public content used `profile`, `about`, `contact`, `services`, `faq` and page text groups. Some markup uses different keys and therefore relies on exact English matching. Prefer keys that match your new hooks directly. The sample includes common labels only. Complete the target’s inventory before enabling a language.

**Repository helper, optional.** From this workspace, [prepare_content.py](Testing/Google%20NMT/prepare_content.py) can collect marked public source fields and facts into a fresh working directory. It expects fully rendered English HTML with a consistent `siteLanguageFacts` and a matching interface catalog.

~~~powershell
.\.venv\Scripts\python.exe "Testing/Google NMT/prepare_content.py" --site "path/to/target-param" --html "rendered/index.html" "rendered/myth-busters.html" "rendered/privacy-policy.html" "rendered/terms-of-service.html" --output "work/target-english"
~~~

Review [the translation helper workflow](Testing/Google%20NMT/README.md) before using it. These testing tools and their review reports do not replace the managed v2 publisher. Files such as `doctor_facts.json`, `doctor_display.json` and translation caches can be workflow inputs. The inspected browser engine fetches only the manifest and catalog pairs. No provider key or translation request belongs in the browser.

### Add a language or update English

1. Use a fresh working folder for each practice. For a static preview change the sample ID consistently in `site.json`, the config and body. Add a locale to `site.json` with its native label and `ltr` or `rtl`. For Bengali, use `bn`, `বাংলা` and `ltr`. Add `drafts/locales/bn.json` and `drafts/content/doctor.bn.json`. Test layout and fonts separately for each script. The reference design was verified for English and Hindi.
2. Translate or review the new and changed strings against their English sources. Regenerate the affected catalogs after changes to the profile, templates or Myth Busters content. On DigiDr, ensure the publisher reads the updated source for the correct doctor. Keep pending or unreviewed languages out of the preview builder. It checks file structure, required groups, keys and placeholder parity. Review wording and coverage separately.
3. Run `node build.cjs` in the extracted preview folder. It calculates SHA-256 over each file’s actual bytes and writes the manifest last. It derives a **local** source version from the English file hashes. This convention is for the demonstration. Do not generate or overwrite the service’s source versions, translation caches or live manifest with this tool.
4. For managed sites use the target’s actual publication workflow and verify the resulting manifest. Check `schemaVersion: 2`, the correct `micrositeId`, an `en` record, and a record per language containing `label`, `direction`, `status`, `sourceHash`, `uiHash` and `doctorHash`. Ready records must share the manifest source hash, have status `ready` and have two lowercase 64-character file hashes. The worker also publishes version metadata. No one should edit a readiness flag to bypass missing translations.

### Browser behavior

- The runtime reads `?lang=hi` first, then `digidr:microsite:<ID>:language` in local storage, then English. It updates an existing `lang` parameter. It sets the document language and direction and dispatches `site-language-change` after successful selection. To switch programmatically after initialization, use `await window.micrositeLanguage.selectLanguage('hi')`, then check the document language and status.
- English-only sites leave no picker space. Pending languages do not count toward availability. They appear disabled only if another non-English language is ready. A pending requested locale uses English temporarily and retains the preference. The runtime can recheck a pending manifest up to six times at ten-second intervals. It never starts a translation job.
- Manifest requests bypass cache. The first non-English switch loads both English files and both target files with `?v=<file hash>` and credentials omitted. Catalogs are reused in memory. A stale response can trigger a fresh byte check and one manifest refresh. Failed switches keep the last successful display. Verify CORS, content types and the exact bytes after upload.

## 7. Release and verify

**Completion requires evidence for each enabled language.** Record the doctor’s displayed name and specialty and the number of fully translated public cards out of the total for this specialty. A working picker or a `ready` manifest alone cannot establish coverage. If a required entry is missing, stale or unverified, keep the English fallback safe, report the affected language and content as pending, and recheck after the publisher refreshes the catalogs. Leave DigiDr’s language settings unchanged.

### Coverage audit

Run these checks locally, one practice at a time. Record results separately for the source preview and rendered doctor template. Keep the language settings and public site unchanged during local verification.

1. **Inventory the pages.** Check Home, Myth Busters, Privacy and Terms, plus any other public route. Record an absent page, an existing placeholder and an interactive deck separately. Preserve existing page availability during a translation-only update.
2. **Use representative fixtures.** Exercise populated, empty, disabled and alternate branches. Include real controls with synthetic public records in all optional-section loops. Test a split name, distinct footer specialty, disabled contact actions, an open answer, long labels and late content. Block real submissions, messages, votes and tracking writes.
3. **Find skipped strings.** In an isolated copy, derive the test catalog strictly from exported English keys and marked public values. Wrap each translated test value in a distinctive marker while retaining placeholders. Regenerate local hashes. Scan text and accessible attributes in the document and open shadow roots after each interaction. Compare compound labels part by part. Investigate every unmarked public phrase and record deliberate exceptions such as identifiers, source names, dates, provider attribution and third-party content. Never add a missing string to the test catalog merely because the browser displayed it. Correct the source binding and repeat the export.
4. **Check behavior and privacy.** Exercise every [dynamic area](#public-text-inventory) and [widget state](#required-myth-busters-coverage) in both directions. Reload and navigate between pages. Check that English returns exactly, private test values are unchanged and no markers remain. Compare the original markup, click targets, URLs, analytics, booking values and widget behavior. Re-run after resolving each omission.
5. **Inspect the layout.** Visually review desktop, tablet and phone screenshots per practice. Cross 641px and 640px in both directions. At 320px, 360px and 640px, verify fresh loads and taps after scrolling with the verification strip visible and hidden. Measure that the bar starts at or below the visible strip's bottom edge. Press and release on the same option and confirm a single language change. Check for overlap, clipping and horizontal overflow.
6. **Report the evidence.** List practice, variant, page, locale, catalog version, name, specialty, tested and total card counts, dialogs, residual English, justified exclusions, privacy results and screenshots. Separate a local marker pass from a review of actual translated wording. For each enabled language compare the real catalog and rendered output with reviewed translations. Mark any absent, stale, fallback-only or unreviewed wording pending. Keep temporary catalogs, marker strings and sample identities outside managed templates and release assets.

### Independent second pass

Work through one pair at a time. Verify the staged files and record each result before advancing. For a batch, repeat the checks for **every** entry after the last implementation. For a single site, repeat them after the final edit. This supplements the repository’s per-pair verification gate. A translation-only audit covers only its expressly scoped checks.

- Reopen the actual saved files in a fresh browser context. Compare hashes against the reviewed versions. For existing files, remove translation additions in a temporary copy and compare with the original, including conditions, loops, links, metadata, redirects and analytics. Inspect any intended script adaptations separately.
- Use populated and sparse records across both passes. Verify every existing source and rendered template page, desktop and phone switching, 640px and 641px transitions, and the full interactive deck again. Include 320px, 360px, 390px, 768px and 1440px. Check both legal pages independently. Do not submit bookings, votes or messages.
- Save screenshots and measurements by page, variant, state, width and pass. For overflow, compare original English, updated English, isolated marker or reviewed translation, then restored English at the same width. Fix translation regressions, rerun both passes on affected files and keep separate notes for unrelated baseline issues. Never infer a visual review from a screenshot count.
- Record tested file hashes, catalog identity, per-card IDs and totals, actual observations, fixes and retest results. Distinguish automated checks, manual screenshot review and real wording review. Report redirects, placeholders, absent pages, missing counterparts and pending coverage explicitly. Keep all reports, browser overrides and QA catalogs outside deliverable site folders.

### Authorized release

The release steps below apply only after explicit authorization for the target site. Local-only work ends with the local checks and a report of what remains unverified.

1. Save fresh production originals, object versions and cache metadata for **the target slug**. Compare with the workspace. The live Dhara templates had localization hooks missing from the working copy. Merge narrowly to avoid losing a newer feature.
2. Review the changed templates, CSS and JS. Publish only the relevant site-owned assets and pages under the target’s `{{path}}`. Keep the shared runtime under DigiDr control. Exclude example HTML, Node tools, generated preview manifests, test files, credentials and other practices’ data. Use version preconditions when replacing production objects. Change asset query versions when needed.
3. On an independently managed static deployment, publish matching catalogs before the fresh manifest. Preserve UTF-8 bytes. On DigiDr, confirm the target service generated and serves the correct manifest. In both cases verify through the real page origin and a warm reload.
4. If verification fails, roll back the target’s changed files together to the saved release. Restore the matching catalog version through its owner. Retest English and the previously enabled languages.

| Check | Acceptance condition |
|---|---|
| All four pages | Open Home, Myth Busters, Privacy and Terms directly and through navigation. Check English → target → English, preference after reload and another practice’s distinct ID. |
| Layout | Verify the top language bar alone at 375px and 640px and the dropdown button alone at 641px, 768px, 1024px and 1440px. Resize across the breakpoint in both directions. Check footer clearance, header fit, 44px targets, focus and no horizontal overflow. |
| Doctor’s name and specialty | Compare both fields with the reviewed translations wherever they appear, including attributes. Check the header, hero and footer on desktop and mobile, navigate to secondary pages, reload and switch back to English. Confirm the original spelling returns. |
| Myth Busters | Compare all public questions and answers with the published catalogs. Exercise every card, including random or hidden cards, using a deterministic test if needed. Check the invitation, reveal, next, browse, dialogs and accessible text. Switch languages with an answer open, reload and return to English. Verify private text stays untouched. |
| Other profile facts | In each language, check that wrapped qualification lines start under the label and the spoken languages row matches the registration row in typography, contrast, spacing and icon treatment. Changing the website’s available translations must leave the doctor’s spoken languages intact. |
| Adaptive colours | On all four source and rendered `-param` pages, inspect the computed colours in §3 on tablet and desktop. Temporarily swap the actual brand and surface tokens in a local browser session. Confirm the pill, icon, arrow, focus, glow, menu, shadow, border and option states all follow. Restore the theme and check text contrast of at least 4.5:1, visible focus and selection in WebKit and Chromium. |
| Desktop booking gap | In both site variants, measure the [12px gap](#desktop-booking-gap) on Home and Myth Busters at the narrowest full desktop width and on a wide desktop. Verify after fonts load, each language switch and reload. Hide each control in turn and check for empty slots. Cross the compact header breakpoint in both directions and verify tablet and phone spacing is unchanged. |
| Button and menu | Compare outer widths and right edges before and after switching. A longer option may widen the menu to 166px, then wrap. For a button wider than 166px, match its width. Keep the checkmark visible. |
| First load | Sample every frame during a slow cold load. Confirm no flash or empty space for unknown, disabled, English-only, pending-only or failed states. Check that the real control appears as soon as a second language becomes usable. |
| Interaction | Check keyboard opening, arrows, Home/End, Escape, mobile scrolling, focus return and reduced motion. Check Read More after switching and modal scrolling. |
| Safari selection | In WebKit and Chromium, click a different option while the selected one has focus, then switch back. Verify the translated page, document language, label and checkmark agree after each switch. |
| Translation icon | Check both glyphs on mobile, tablet and desktop. Confirm the two bubbles move together with the reference timing, the dropdown button stays still, and selecting a language during the intro works in WebKit and Chromium. |
| Independent glow | Above 640px, confirm a single clockwise pass lasting 2.4 seconds after a 200ms delay. Click outside, scroll, press a key, open the menu and change language during the pass. Verify one start and one finish without cancellation or replay. Reduced motion suppresses the glow. |
| Content | Inspect untranslated strings, duplicated phrases, fallback facts, upper/lowercase, script glyphs, attribute text, separators, timestamps and source links. Verify no wrong doctor or stale biography appears. |
| Privacy and behavior | Use synthetic test data. Check typed input, saved myths, booking values, contact and QR destinations, chat history and analytics values before and after a switch. Avoid submitting a real appointment or message. |
| Network | Verify the target ID and URLs, ready hashes, actual CDN font responses, conditional attribution and absence of browser translation-provider requests. Test missing config, wrong ID, bad catalog, blocked storage and English-only mode. |

The included `smoke.cjs` tests a local fixture. It covers prefixed headers, flex and grid actions, topic selection, a marked chat greeting, public and private SVG labels, dated review text and phone wordmark resizing. It also exercises the stacked verification banner, late dialog content, split wordmark, generated media and registration labels, vote ranks, saved questions, private context, replies and textarea placeholders. It checks first-frame visibility, delayed and unavailable language lists, the 12px desktop booking gap, adaptive dropdown colours, the shared icon, animation timing, reduced motion, switching and restoration, keyboard controls, responsive behavior, mock messages, protected fields, widget text and credit loading. It cannot certify a practice’s translated clinical content or production booking flow.

## 8. Troubleshooting

| Symptom | Inspect first |
|---|---|
| Picker missing | Rendered config, single select, script order, live manifest ID and options. Check whether a backend English-only style is hiding the picker. |
| Dropdown missing on tablet or desktop | Check the viewport width, navigation or legal anchor, and whether a parent clips the menu. |
| Safari closes the menu without switching languages | Check whether the option receives a click. WebKit can emit `focusout` with a null destination before the click. Close on an outside pointer press, focus moving outside, window blur or Escape. Test by clicking a different option with the mouse in WebKit. |
| Label changes but value stays English | Compare the complete final text node with English JSON. Check punctuation, a combined degree/education value, nested children or a missing key. |
| Wrong translation on a repeated word | Find duplicate normalized sources. Bind each leaf to an explicit matching key and check the translated source group. |
| Text only visible when selected | Check the computed color of nested spans in every locale. Global span rules can override the hero’s light text. |
| Name or specialty stays English | Check the exact English title, punctuation, `#siteLanguageFacts`, leaf bindings and both catalogs’ `display_facts`. Check that the rendered page and catalogs use the same doctor and current version. |
| Only the Myth Busters page shell translates | Check the full widget inventory against the published catalogs, then verify shadow-root attachment, punctuation and newly rendered nodes. Test beyond the first random card. |
| A tap misses a language after scrolling | Measure the strip and bar positions at press and release. Check the [mobile verification banner rule](#mobile-verification-banner) against the actual wrapper and visible state. |
| Cards translate but browse or inbox text stays English | Compare generated counts, punctuation, branch-specific instructions, vote ranks, modal labels and both privacy notices with the exported catalog. Reopen the dialogs after switching. |
| A private question changes with the language | Check the actual saved question element and thread selectors. Restore exclusions before release and retest using a synthetic value matching a translated word. |
| Chat stays English | Bind only fixed system messages. Keep normal chat history excluded. |
| Failed switch after upload | Inspect `#languageStatus`, console and catalog requests. Check HTTP 404/409, a stale manifest, byte changes, wrong slug, mixed IDs, CORS or unavailable Web Crypto. |

## 9. Source files

The extraction block reads the following 16 listings. The example manifest is generated from these files. Download or copy the raw Markdown to preserve code fences.

### Preview and validation

<details>
<summary><code>example.html</code></summary>

<!-- module-file: example.html -->
~~~html
<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Language preview</title>
<style>
:root{--brand-dark:#174644;--surface:#fff;--type-scale:.855;--font-body:system-ui,sans-serif}
body{margin:0;font:500 calc(18px * var(--type-scale))/1.6 var(--font-body);color:#203c39}
.navbar,main,footer{padding:16px 5vw}.navbar{display:flex;align-items:center;gap:16px;border-bottom:1px solid #ccdeda}
.navbar{justify-content:space-between}.brand{font-weight:700}.site-header{position:sticky;background:white;z-index:2}
.cta-btn{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;background:var(--brand-dark);color:white;text-decoration:none;font-weight:600}
.cta-btn[hidden]{display:none}
main{min-height:48vh}.site-footer{background:var(--brand-dark);color:white}
button{min-height:44px;padding:0 16px}h1{font-size:calc(38px * var(--type-scale))}
</style>
<link rel="stylesheet" href="./styles/language-picker.css">
<script defer src="./script/language-picker.js"></script>
<script id="digidr-i18n-config" type="application/json">{"micrositeId":900001,"manifestUrl":"./drafts/language_manifest.json","catalogBaseUrl":"./"}</script>
<script defer src="./script/language.js"></script>
<script defer src="./script/language-supplement.js"></script>
<script defer src="./script/myths-language.js"></script>
</head>
<body data-micrositeid="900001" data-slug="preview" data-google-locales="hi">
<div id="siteLanguageFacts" hidden data-doctor_name="Dr. Example" data-speciality="General Medicine"></div>
<header class="site-header">
  <div class="language-picker" hidden>
    <select id="siteLanguage" aria-label="Website language"></select>
    <span id="languageStatus" role="status" aria-live="polite"></span>
  </div>
  <div class="navbar"><span class="brand" data-l10n-fact="speciality">General Medicine</span>
    <div class="nav-actions"><a id="openBookingBtn" class="cta-btn" href="#demo" data-l10n="header.book_appointment">Book Appointment</a></div>
  </div>
</header>
<main>
  <p data-l10n-fact="doctor_name">Dr. Example</p>
  <h1 data-l10n="header.services">Services</h1>
  <p data-l10n-source>Appointments are available at the clinic.</p>
  <button type="button" id="demo" data-l10n="booking.select_date">Select date</button>
  <p role="status" id="output"></p>
  <p data-i18n-extra="call">Call</p>
  <demo-myths data-i18n-myths></demo-myths>
</main>
<footer class="site-footer"><div class="footer-disclaimer" data-l10n="footer.demo">Translation preview</div></footer>
<script>
customElements.define('demo-myths',class extends HTMLElement {
  connectedCallback(){
    if (this.shadowRoot) return;
    const root = this.attachShadow({mode:'open'});
    root.innerHTML = '<p class="question">Does the Moon make its own light?</p><button type="button">Reveal answer</button>';
    root.querySelector('button').onclick = () => {
      const answer = document.createElement('p');
      answer.className = 'answer';
      answer.textContent = 'No. It reflects sunlight.';
      root.querySelector('button').replaceWith(answer);
    };
  }
});
document.getElementById('demo').onclick=()=>{
  const node=document.getElementById('output'), source='Choose a date.';
  if(window.micrositeLanguage?.setMessage) window.micrositeLanguage.setMessage(node,'booking',source);
  else node.textContent=source;
};
</script>
</body>
</html>
~~~

</details>

<details>
<summary><code>site.json</code></summary>

<!-- module-file: site.json -->
~~~json
{
  "micrositeId": 900001,
  "languages": {
    "en": { "label": "English", "direction": "ltr" },
    "hi": { "label": "हिन्दी", "direction": "ltr" }
  }
}
~~~

</details>

<details>
<summary><code>build.cjs</code></summary>

<!-- module-file: build.cjs -->
~~~js
// Local demonstration and static previews only. Never overwrite a managed manifest.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const sha = data => require('node:crypto').createHash('sha256').update(data).digest('hex');
process.chdir(__dirname);
const site = JSON.parse(fs.readFileSync('site.json','utf8'));
assert(Number.isSafeInteger(site.micrositeId) && site.micrositeId > 0);
assert(site.languages.en);
const output = 'drafts/language_manifest.json';
if (fs.existsSync(output)) {
  const prior = JSON.parse(fs.readFileSync(output,'utf8'));
  assert(prior.generator === 'local-example' && prior.micrositeId === site.micrositeId,
    'Use a clean preview folder per doctor. Refusing to replace this manifest.');
}
const languages = {};
const tokens = s => (s.match(/\{\{\w+\}\}/g) || []).sort();
let sourceHash, english;
for (const code of ['en', ...Object.keys(site.languages).filter(k=>k!=='en')]) {
  assert(/^[a-z]{2,3}(?:-[A-Za-z0-9]+)*$/.test(code),code);
  const {label,direction} = site.languages[code];
  assert(label?.trim() && ['ltr','rtl'].includes(direction),code);
  const base = code === 'en' ? '' : 'drafts/';
  const current = {};
  function read(file,prefix) {
    const bytes = fs.readFileSync(base+file);
    const obj = JSON.parse(bytes.toString('utf8'));
    assert(obj && typeof obj==='object' && !Array.isArray(obj),file);
    for (const [group,fields] of Object.entries(obj)) {
      assert(fields && typeof fields==='object' && !Array.isArray(fields) && !group.includes('.'),group);
      for (const [key,value] of Object.entries(fields)) {
        assert(!key.includes('.') && typeof value==='string' && value.trim(),file+' '+key);
        current[prefix+'.'+group+'.'+key] = value;
      }
    }
    return sha(bytes);
  }
  const uiHash = read('locales/'+code+'.json','ui');
  const doctorHash = read('content/doctor.'+code+'.json','doctor');
  for (const key of ['doctor_name','speciality'])
    assert(current['doctor.display_facts.'+key],code+' missing display_facts.'+key);
  if (site.hasMythBusters === false) {
    assert(!fs.existsSync('myth-busters.html'), 'A Myth Busters page exists. Include its public catalog.');
  } else {
    assert(Object.keys(current).some(key=>key.startsWith('ui.myths.')),code+' missing public Myth Busters catalog');
  }
  const version = sha(uiHash+':'+doctorHash);
  if (code==='en') { english=current; sourceHash=version; }
  else {
    assert.deepEqual(Object.keys(current).sort(),Object.keys(english).sort(),code+' keys differ');
    const seen = new Map();
    for (const [key,value] of Object.entries(current)) {
      assert.deepEqual(tokens(value),tokens(english[key]),code+' placeholders differ at '+key);
      const source = english[key].trim().replace(/\s+/gu,' ');
      if (seen.has(source) && seen.get(source)!==value)
        console.warn('Ambiguous source. Bind each leaf explicitly:',source);
      seen.set(source,value);
    }
  }
  languages[code] = {label,direction,status:'ready',version,sourceHash,uiHash,doctorHash,wordingHash:null};
}
const manifest = {generator:'local-example',schemaVersion:2,micrositeId:site.micrositeId,
  sourceLanguage:'en',sourceHash,englishVersion:sourceHash,updatedAt:new Date().toISOString(),languages};
fs.mkdirSync('drafts',{recursive:true});
fs.writeFileSync(output,JSON.stringify(manifest,null,2)+'\n');
console.log('Local manifest built for', site.micrositeId, Object.keys(languages));
~~~

</details>

<details>
<summary><code>preview.cjs</code></summary>

<!-- module-file: preview.cjs -->
~~~js
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  let file=new URL(req.url,'http://127.0.0.1').pathname.slice(1) || 'example.html';
  if (!/^(example\.html|(?:script|styles|assets|locales|content|drafts)\/[\w./-]+)$/.test(file) ||
      file.includes('..') || !mime[path.extname(file)]) return res.writeHead(404).end();
  fs.readFile(path.join(__dirname,file),(err,data)=>{
    if(err) return res.writeHead(404).end();
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]+'; charset=utf-8','Cache-Control':'no-store'});
    res.end(data);
  });
}).listen(4178,'127.0.0.1',()=>console.log('http://127.0.0.1:4178/?lang=hi'));
~~~

</details>

<details>
<summary><code>smoke.cjs</code></summary>

<!-- module-file: smoke.cjs -->
~~~js
// Optional regression test. Start preview.cjs first. Use a clean example folder.
const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');
const base='http://127.0.0.1:4178/';
(async()=>{
  const browser=process.argv.includes('--webkit') ? await webkit.launch()
    : await chromium.launch(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {});
  try {
    for (const width of [375,768,1440]) {
      const p=await browser.newPage({viewport:{width,height:830},reducedMotion:'no-preference'});
      p.setDefaultTimeout(5000);
      const dropdown=width>640;
      const control=p.locator(dropdown?'.read-toggle':'.read-in-label');
      const icon=control.locator('svg');
      await p.addInitScript(()=>{
        window.glowEvents=[];
        for(const type of ['animationstart','animationcancel','animationend'])
          document.addEventListener(type,e=>{
            if(e.animationName==='read-border-glow') window.glowEvents.push(type);
          });
      });
      await p.goto(base);
      await icon.waitFor();
      await p.waitForFunction(()=>document.querySelector('.read-in-intro,.read-icon-intro'));
      assert.equal(await icon.getAttribute('aria-hidden'),'true');
      assert.equal(await icon.locator('text').textContent(),'अ');
      assert.deepEqual(await icon.evaluate(el=>[el.clientWidth,el.clientHeight]),dropdown?[24,23]:[22,22]);
      const timing=await icon.locator('g').evaluateAll(groups=>groups.map(g=>{
        const s=getComputedStyle(g);
        return [s.animationName,s.animationDuration,s.animationDelay];
      }));
      assert.deepEqual(timing,[['read-left','1s','0.5s'],['read-right','0.94s','0.56s']]);
      if(dropdown){
        assert.deepEqual(await control.evaluate(e=>{
          const rim=getComputedStyle(e,'::before');
          return [getComputedStyle(e).animationName,rim.animationName,rim.animationDelay,rim.animationDuration,rim.animationIterationCount,rim.pointerEvents];
        }),['none','read-border-glow','0.2s','2.4s','1','none']);
        await p.waitForFunction(()=>window.glowEvents.includes('animationstart'));
        const glow=await control.evaluate(el=>{
          const rim=getComputedStyle(el,'::before');
          return [rim.borderTopColor===getComputedStyle(el).color,rim.boxShadow!=='none'];
        });
        assert.deepEqual(glow,[true,true]);
        await p.locator('h1').click();
        await p.keyboard.press('Shift');
        await p.mouse.wheel(0,10);
        await icon.click();
        assert.equal(await control.evaluate(e=>getComputedStyle(e,'::before').animationName),'read-border-glow');
      }
      await p.locator('[data-locale="hi"]').click();
      await p.waitForFunction(()=>document.documentElement.lang==='hi');
      assert.equal(await p.locator('.read-in-intro,.read-icon-intro').count(),0);
      if(dropdown){
        await p.waitForFunction(()=>window.glowEvents.includes('animationend'));
        assert.deepEqual(await p.evaluate(()=>window.glowEvents),['animationstart','animationend']);
        assert.equal(await control.evaluate(e=>getComputedStyle(e,'::before').animationName),'none');
      }
      await p.close();
      console.log('Icon motion passed',width);
    }
    // Exercise alternate header layouts, a practice guide and chat privacy.
    for (const layout of ['contents','grid']) {
      const p=await browser.newPage({viewport:{width:1440,height:830},reducedMotion:'reduce'});
      p.setDefaultTimeout(5000);
      await p.route(base,async route=>{
        const res=await route.fetch();
        let html=(await res.text()).replaceAll('site-header','alt-header').replaceAll('navbar','alt-navbar')
          .replace('<main>', '<main><section><label class="guide-picker"><input type="checkbox" aria-label="Discuss this topic: Services">Services</label>'+
            '<div class="guide-summary"><output>0 of 1 selected</output></div></section>'+
            '<div id="chatbotMessages"><span data-l10n-welcome>Ask Doctor</span><p>Ask Doctor</p></div>');
        if(layout==='contents') html=html.replace('class="nav-actions"','class="alt-nav-actions" style="display:contents"')
          .replace('id="openBookingBtn"','id="openBookingBtn" style="order:3"');
        else html=html.replace('class="alt-navbar"','class="alt-navbar" data-read-grid style="display:grid"')
          .replace('<div class="nav-actions">','<nav></nav>').replace('</a></div>','</a>')
          .replace('</style>','#openBookingBtn {grid-column:3}</style>');
        await route.fulfill({response:res,body:html});
      });
      await p.goto(base);
      const topic=p.locator('.guide-picker input');
      await p.locator('.read-toggle').waitFor();
      for (const code of ['hi','en']) {
        await p.locator('.read-toggle').click();
        await p.locator('[data-locale="'+code+'"]').click();
        await p.waitForFunction(c=>document.documentElement.lang===c,code);
        const hi=code==='hi';
        const button=await p.locator('.read-toggle').boundingBox();
        const book=await p.locator('#openBookingBtn').boundingBox();
        assert.equal(book.x-button.x-button.width,12,layout);
        assert(Math.abs(book.y-button.y)<4,layout);
        assert.equal(await topic.getAttribute('aria-label'),hi?'इस विषय पर चर्चा करें: सेवाएँ':'Discuss this topic: Services');
        if(hi) {
          assert.equal(await p.locator('output').textContent(),'1 में से 0 चुने गए');
          await topic.check();
        }
        assert(await topic.isChecked());
        assert.equal(await p.locator('output').textContent(),hi?'1 में से 1 चुना गया':'1 of 1 selected');
        assert.equal(await p.locator('[data-l10n-welcome]').textContent(),hi?'डॉक्टर से पूछें':'Ask Doctor');
        assert.equal(await p.locator('#chatbotMessages p').textContent(),'Ask Doctor');
      }
      await p.close();
    }

    for (const width of [375,640,641,768,1024,1200,1201,1440]) {
      const p=await browser.newPage({viewport:{width,height:830},reducedMotion:'reduce'});
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      p.setDefaultTimeout(5000);
      await p.goto(base);
      const dropdown=width>640;
      const booking=p.locator('#openBookingBtn');
      const checkBookingGap=async()=>{
        if(width<=1200) return;
        await p.evaluate(()=>document.fonts.ready.then(()=>true));
        const translate=await p.locator('.read-toggle').boundingBox();
        const book=await booking.boundingBox();
        assert(translate && book && book.y<translate.y+translate.height && translate.y<book.y+book.height);
        assert.equal(book.x-(translate.x+translate.width),12,'Desktop booking gap at '+width);
      };
      const lang=async code=>{
        if(dropdown) await p.locator('.read-toggle').click();
        await p.locator('[data-locale="'+code+'"]').click();
        await p.waitForFunction(c=>document.documentElement.lang===c,code);
        const selected=p.locator('.read-in-options button[aria-pressed="true"]');
        assert.equal(await selected.getAttribute('data-locale'),code);
        if(dropdown){
          assert.equal(await p.locator('.read-toggle span').textContent(),await selected.textContent());
          assert.equal(await p.locator('.read-toggle').getAttribute('aria-expanded'),'false');
          await checkBookingGap();
        }
      };
      await p.locator('[data-locale="hi"]').waitFor({state:'attached'});
      assert.equal(await p.locator('.read-toggle').isVisible(),dropdown);
      assert.equal(await p.locator('.read-in-options').isVisible(),!dropdown);
      await checkBookingGap();
      if(width>1200){
        await booking.evaluate(el=>el.hidden=true);
        assert.equal(await booking.isVisible(),false);
        assert(await p.locator('.read-toggle').isVisible());
        assert.equal((await p.locator('.nav-actions').boundingBox()).width,
          (await p.locator('.read-toggle').boundingBox()).width);
        await booking.evaluate(el=>el.hidden=false);
        await checkBookingGap();
      }
      const bubbles=p.locator(dropdown?'.read-toggle svg g':'.read-in-label svg g');
      assert.deepEqual(await bubbles.evaluateAll(gs=>gs.map(g=>getComputedStyle(g).animationName)),['none','none']);
      if(dropdown){
        const toggle=p.locator('.read-toggle');
        assert.equal(await toggle.evaluate(e=>getComputedStyle(e,'::before').animationName),'none');
        const fill=()=>toggle.evaluate(el=>getComputedStyle(el).backgroundColor);
        const rest=await fill();
        assert.notEqual(rest,'rgba(0, 0, 0, 0)');
        assert.equal(await toggle.evaluate(el=>getComputedStyle(el).borderTopColor),'rgba(0, 0, 0, 0)');
        await toggle.hover();
        const hover=await fill();
        assert.notEqual(hover,rest);
        await p.mouse.move(0,0);
        await toggle.press('Enter');
        assert.equal(await fill(),hover);
        const menu=p.locator('.read-in-options');
        // Temporarily change both site tokens while the menu is open.
        const palette=()=>toggle.evaluate(el=>{
          const list=document.getElementById(el.getAttribute('aria-controls'));
          const selected=list.querySelector('[aria-pressed=true]');
          const menuStyle=getComputedStyle(list);
          return {
            ink:getComputedStyle(el).color,fill:getComputedStyle(el).backgroundColor,
            icon:getComputedStyle(el.querySelector('svg')).stroke,
            glyph:getComputedStyle(el.querySelector('svg text')).fill,
            arrow:getComputedStyle(el,'::after').borderTopColor,
            check:getComputedStyle(selected,'::after').borderRightColor,
            selected:getComputedStyle(selected).backgroundColor,
            surface:menuStyle.backgroundColor,border:menuStyle.borderTopColor,shadow:menuStyle.boxShadow
          };
        });
        const originalTheme=await palette();
        const theme=await p.addStyleTag({content:':root{--brand-dark:#57288c;--surface:#faf8ff}'});
        const changed=await palette();
        for(const key of Object.keys(changed)) assert.notEqual(changed[key],originalTheme[key],key);
        for(const key of ['ink','icon','arrow','check']) assert.equal(changed[key],'rgb(87, 40, 140)',key);
        assert.equal(changed.surface,'rgb(250, 248, 255)');
        assert.equal(changed.glyph,changed.surface);
        await theme.evaluate(el=>el.remove());
        assert.deepEqual(await palette(),originalTheme);
        const triggerBox=await toggle.boundingBox();
        const menuBox=await menu.boundingBox();
        assert.equal(menuBox.width,triggerBox.width);
        assert.equal(menuBox.x,triggerBox.x);
        const longOption=p.locator('[data-locale="hi"]');
        const original=await longOption.textContent();
        await longOption.evaluate(el=>el.textContent='Português (Brasil) (preparing)');
        const expandedBox=await menu.boundingBox();
        assert.equal(expandedBox.width,Math.max(triggerBox.width,166));
        assert.equal(expandedBox.x+expandedBox.width,triggerBox.x+triggerBox.width);
        assert(await menu.evaluate(el=>el.scrollWidth<=el.clientWidth));
        await longOption.evaluate((el,text)=>el.textContent=text,original);
        await toggle.evaluate(el=>el.style.minWidth='190px');
        const wideButton=await toggle.boundingBox();
        const wideMenu=await menu.boundingBox();
        assert.equal(wideMenu.width,wideButton.width);
        assert.equal(wideMenu.x,wideButton.x);
        await toggle.evaluate(el=>el.style.removeProperty('min-width'));
        await p.keyboard.press('End');
        assert.equal(await p.evaluate(()=>document.activeElement.dataset.locale),'hi');
        await p.keyboard.press('Escape');
        assert.equal(await p.locator('.read-toggle').getAttribute('aria-expanded'),'false');
        assert.equal(await toggle.evaluate(el=>getComputedStyle(el).outlineWidth),'2px');
      }
      await p.evaluate(()=>{
        const e=document.createElement('div');
        e.innerHTML='<input value="Services"><span translate="no">Services</span><div id="chatbotMessages" aria-label="Chat messages">Services</div><a class="video-poster" aria-label="Watch video — Services"></a><i class="gallery-item" aria-label="Practice photograph 2 of 4"></i><div data-legal-credentials>Registration No. 12345</div><a href="#fixed">Services</a>';
        e.id='probe';document.body.append(e);
      });
      await lang('hi');
      if(width===640){
        for (const next of [641,640]) {
          await p.setViewportSize({width:next,height:830});
          await p.locator('.read-toggle').waitFor({state:next>640?'visible':'hidden'});
          assert.equal(await p.locator('.read-in-options').isVisible(),next<=640);
          assert.equal(await p.locator('#siteLanguage').inputValue(),'hi');
        }
      }
      assert.equal(await p.locator('h1').textContent(),'सेवाएँ');
      assert.equal(await p.locator('.brand').textContent(),'सामान्य चिकित्सा');
      const name=p.locator('[data-l10n-fact="doctor_name"]');
      assert.equal(await name.textContent(),'डॉ. एग्ज़ाम्पल');
      const widget=p.locator('demo-myths');
      assert.equal(await widget.locator('.question').textContent(),'क्या चाँद अपनी रोशनी खुद पैदा करता है?');
      assert.equal(await widget.locator('button').textContent(),'उत्तर देखें');
      // Exercise labels that are composed at runtime and a panel created after switching.
      await p.evaluate(()=>{
        const r=document.querySelector('demo-myths').shadowRoot;
        const box=document.createElement('section');
        box.id='late-panel';
        box.innerHTML='<div role="dialog" aria-label="Browse myths"><h3>Show all 4</h3>'+
          '<div class="saved-item"><h3>Services</h3><p>Services</p><small>Saved on this device</small></div>'+
          '<div class="thread-message"><p>Services</p></div><div class="mine-private-context"><p>Services</p></div>'+
          '<textarea placeholder="Your question">Services</textarea></div>'+
          '<svg class="scene" role="img" width="1" height="1" aria-label="The Moon"><title>The Moon</title><desc>Services</desc></svg>'+
          '<div data-private><svg role="img" width="1" height="1"><title>Services</title></svg></div>'+
          '<div class="review">Dentist review recorded · 2026</div>'+
          '<div class="rank">Preview rank — · 2 upvotes</div>'+
          '<span class="busters">'+[...'BUSTERS'].map(c=>'<span>'+c+'</span>').join('')+'</span>';
        r.append(box);
        r.querySelector('.question').setAttribute('aria-label','Answer to myth 2 of 4: The Moon');
      });
      const panel=widget.locator('#late-panel');
      const verifyPanel=async hi=>{
        const pair=(en,translated)=>hi?translated:en;
        assert.equal(await panel.locator('[role=dialog]').getAttribute('aria-label'),pair('Browse myths','मिथक देखें'));
        assert.equal(await panel.locator('[role=dialog] > h3').textContent(),pair('Show all 4','सभी 4 देखें'));
        assert.equal(await panel.locator('small').textContent(),pair('Saved on this device','इस डिवाइस पर सहेजा गया'));
        assert.equal(await panel.locator('textarea').getAttribute('placeholder'),pair('Your question','आपका सवाल'));
        assert.equal(await panel.locator('textarea').inputValue(),'Services');
        for (const sel of ['.saved-item h3','.saved-item p','.thread-message p','.mine-private-context p'])
          assert.equal(await panel.locator(sel).textContent(),'Services');
        assert.equal(await panel.locator('.rank').textContent(),pair('Preview rank — · 2 upvotes','पूर्वावलोकन रैंक — · 2 वोट'));
        assert.equal(await panel.locator('.busters').textContent(),pair('BUSTERS','भंजक'));
        assert.equal(await panel.locator('.scene').getAttribute('aria-label'),pair('The Moon','चंद्रमा'));
        assert.equal(await panel.locator('.scene title').textContent(),pair('The Moon','चंद्रमा'));
        assert.equal(await panel.locator('.scene desc').textContent(),pair('Services','सेवाएँ'));
        assert.equal(await panel.locator('[data-private] title').textContent(),'Services');
        assert.equal(await panel.locator('.review').textContent(),pair('Dentist review recorded · 2026','दंत चिकित्सक की समीक्षा दर्ज हुई · 2026'));
        assert.equal(await widget.locator('.question').getAttribute('aria-label'),pair('Answer to myth 2 of 4: The Moon','मिथक का उत्तर 2 / 4: चंद्रमा'));
        assert.equal(await p.locator('#chatbotMessages').getAttribute('aria-label'),pair('Chat messages','चैट संदेश'));
        assert.equal(await p.locator('.video-poster').getAttribute('aria-label'),pair('Watch video — Services','वीडियो देखें — सेवाएँ'));
        assert.equal(await p.locator('.gallery-item').getAttribute('aria-label'),pair('Practice photograph 2 of 4','क्लिनिक का चित्र 2 / 4'));
        assert.equal(await p.locator('[data-legal-credentials]').textContent(),pair('Registration No. 12345','पंजीकरण संख्या 12345'));
      };
      await verifyPanel(true);
      if(width===375){
        await widget.evaluate(el=>{
          const logo=document.createElement('span');
          logo.className='wordmark';
          logo.style.cssText='position:fixed;left:calc(100vw - 130px);top:0;width:5em;white-space:nowrap;font-size:40px;pointer-events:none';
          logo.textContent='Services';
          el.shadowRoot.append(logo);
        });
        await p.waitForFunction(()=>{
          const logo=document.querySelector('demo-myths').shadowRoot.querySelector('.wordmark');
          return parseFloat(logo.style.fontSize)<40 && logo.getBoundingClientRect().right<=innerWidth-14;
        });
      }
      await lang('en');
      if(width===375){
        await p.waitForFunction(()=>document.querySelector('demo-myths').shadowRoot.querySelector('.wordmark').style.fontSize==='40px');
        await widget.locator('.wordmark').evaluate(el=>el.remove());
      }
      await verifyPanel(false);
      await lang('hi');
      await verifyPanel(true);
      await widget.locator('button').click();
      assert.equal(await widget.locator('.answer').textContent(),'नहीं। यह सूर्य की रोशनी को परावर्तित करता है।');
      await lang('en');
      assert.equal(await widget.locator('.answer').textContent(),'No. It reflects sunlight.');
      await lang('hi');
      assert.equal(await widget.locator('.answer').textContent(),'नहीं। यह सूर्य की रोशनी को परावर्तित करता है।');
      assert.equal(await p.locator('[data-i18n-extra]').textContent(),'कॉल करें');
      assert.equal(await p.locator('#probe input').inputValue(),'Services');
      assert.equal(await p.locator('#probe span').textContent(),'Services');
      assert.equal(await p.locator('#chatbotMessages').textContent(),'Services');
      assert.equal(await p.locator('#probe a[href]').getAttribute('href'),'#fixed');
      assert.equal(await p.locator('.read-in-credit img').evaluate(e=>e.decode().then(()=>e.naturalWidth>0)),true);
      await p.locator('#demo').click();
      assert.equal(await p.locator('#output').textContent(),'कृपया तारीख चुनें।');
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await p.reload();
      await p.waitForFunction(()=>document.documentElement.lang==='hi');
      await p.locator('[data-locale="hi"]').waitFor({state:'attached'});
      await checkBookingGap();
      assert.equal(await name.textContent(),'डॉ. एग्ज़ाम्पल');
      assert.equal(await p.locator('.brand').textContent(),'सामान्य चिकित्सा');
      assert.equal(await widget.locator('.question').textContent(),'क्या चाँद अपनी रोशनी खुद पैदा करता है?');
      await lang('en');
      assert.equal(await p.locator('h1').textContent(),'Services');
      assert.equal(await name.textContent(),'Dr. Example');
      assert.equal(await p.locator('.brand').textContent(),'General Medicine');
      assert.equal(await widget.locator('.question').textContent(),'Does the Moon make its own light?');
      assert.equal(await widget.locator('button').textContent(),'Reveal answer');
      assert.equal(await p.locator('[data-i18n-extra]').textContent(),'Call');
      assert.equal(await p.locator('.read-in-credit').count(),0);
      assert.deepEqual(errors,[]);
      await p.close();
      console.log('Passed',width);
    }
    // Two stacked header rows must not trade places between pointerdown and click.
    {
      const p=await browser.newPage({viewport:{width:641,height:830},reducedMotion:'reduce'});
      p.setDefaultTimeout(5000);
      await p.goto(base);
      await p.locator('.read-toggle').waitFor();
      await p.evaluate(()=>{
        const h=document.querySelector('.site-header');
        const wrapper=document.createElement('div');
        wrapper.className='rays-topbar';
        wrapper.style.cssText='position:sticky;top:0;z-index:5';
        h.before(wrapper);
        wrapper.innerHTML='<div class="rays-top-strip" style="height:80px">Verification</div>';
        wrapper.append(h);
        h.style.position='relative';
        document.querySelector('main').style.minHeight='1800px';
      });
      for(const width of [640,360,320]){
        await p.setViewportSize({width,height:830});
        await p.locator('.read-in-label').waitFor();
        await p.evaluate(async()=>{
          document.activeElement?.blur();
          window.scrollTo(0,0);
          // Allow the scroll listener to record the new origin before scrolling down again.
          await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
        });
        await p.waitForFunction(()=>!document.querySelector('.read-away'));
        await p.evaluate(()=>window.scrollTo(0,350));
        await p.waitForFunction(()=>document.querySelector('.read-away'));
        const strip=await p.locator('.rays-top-strip').boundingBox();
        const bar=await p.locator('.read-in-bar').boundingBox();
        assert(bar.y>=strip.y+strip.height-1);
        for(const code of ['hi','en']){
          await p.locator('[data-locale="'+code+'"]').click();
          await p.waitForFunction(c=>document.documentElement.lang===c,code);
        }
      }
      await p.close();
      console.log('Stacked mobile header passed');
    }
    for(const mode of ['ready','english-only','disabled','pending','failed']) {
      const p=await browser.newPage({viewport:{width:1024,height:830}});
      p.setDefaultTimeout(5000);
      await p.addInitScript(()=>{
        window.pickerFrames=0;
        function check() {
          if([...document.querySelectorAll('.language-picker,.read-toggle,.read-in-bar,#siteLanguage')]
            .some(node=>node.getClientRects().length)) window.pickerFrames++;
          requestAnimationFrame(check);
        }
        requestAnimationFrame(check);
      });
      let release;
      const gate=new Promise(resolve=>{release=resolve});
      await p.route('**/language_manifest.json',async route=>{
        await gate;
        if(mode==='failed') return route.fulfill({status:503,body:''});
        const response=await route.fetch(),json=await response.json();
        if(mode==='english-only')delete json.languages.hi;
        if(mode==='pending')json.languages.hi.status='pending';
        await route.fulfill({response,json});
      });
      await p.goto(base,{waitUntil:'domcontentloaded'});
      if(mode==='disabled') await p.evaluate(()=>document.querySelector('#siteLanguage').disabled=true);
      const frames=()=>p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(window.pickerFrames)))));
      assert.equal(await frames(),0);
      release();
      await p.waitForFunction(()=>document.querySelector('#siteLanguage').options.length>0);
      if(mode==='ready'){
        await p.locator('.read-toggle').click();
        await p.locator('[data-locale="hi"]').click();
        await p.waitForFunction(()=>document.documentElement.lang==='hi');
      } else {
        assert.equal(await frames(),0);
        await p.setViewportSize({width:375,height:830});
        assert.equal(await frames(),0);
        if(mode==='pending'){
          await p.evaluate(()=>document.querySelector('#siteLanguage option[value="hi"]').disabled=false);
          await p.locator('[data-locale="hi"]').waitFor();
        }
      }
      await p.close();
      console.log('Delayed eligibility passed',mode);
    }
    for(const mode of ['bad-id','broken-catalog','missing-config']) {
      const p=await browser.newPage();
      p.setDefaultTimeout(5000);
      await p.route('**/language_manifest.json',async route=>{
        const response=await route.fetch(),json=await response.json();
        if(mode==='bad-id')json.micrositeId++;
        await route.fulfill({response,json});
      });
      if(mode==='broken-catalog')await p.route('**/drafts/locales/hi.json*',r=>r.fulfill({json:{}}));
      if(mode==='missing-config')await p.route('**/example.html*',async r=>{
        const response=await r.fetch();
        await r.fulfill({response,body:(await response.text()).replace(/<script id="digidr-i18n-config".*?<\/script>/,'').replace('<script defer src="./script/language.js"></script>','')});
      });
      await p.goto(base+'example.html?lang=hi');
      if(mode==='broken-catalog') await p.waitForFunction(()=>document.querySelector('#languageStatus').textContent.includes('Could not load'));
      else if(mode!=='missing-config') await p.waitForFunction(()=>document.querySelector('#siteLanguage').options.length>0);
      if(mode!=='broken-catalog')assert.equal(await p.locator('.read-in-bar').count(),0);
      assert.equal(await p.locator('h1').textContent(),'Services');
      await p.close();
      console.log('Passed',mode);
    }
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
~~~

</details>

### English and Hindi starter catalogs

<details>
<summary><code>locales/en.json</code></summary>

<!-- module-file: locales/en.json -->
~~~json
{
  "header": {
    "services": "Services",
    "book_appointment": "Book Appointment",
    "read_in": "Read in:",
    "language": "Website language",
    "translation_notice": "Translation notice"
  },
  "home": {
    "topic": "Discuss this topic: Services",
    "none_selected": "0 of 1 selected",
    "all_selected": "1 of 1 selected",
    "qualification": "Qualification:",
    "languages_2": "Languages:",
    "watch": "Watch video",
    "play": "Play video",
    "gallery_photo": "Practice photograph",
    "enlarge_photo": "Enlarge practice photograph",
    "open_image": "Open image:",
    "enlarge": "Enlarge:"
  },
  "booking": {
    "select_date": "Select date",
    "choose_date": "Choose a date.",
    "reason": "Please describe your symptoms or reason for consultation...",
    "clear_report": "Remove report"
  },
  "footer": {
    "demo": "Translation preview"
  },
  "myths": {
    "question": "Does the Moon make its own light?",
    "reveal": "Reveal answer",
    "answer": "No. It reflects sunlight.",
    "explore": "Explore again",
    "myth": "Myth",
    "answer_to": "Answer to myth",
    "topic": "The Moon",
    "position": "of",
    "preview_rank": "Preview rank",
    "vote_rank": "Vote rank",
    "upvote_count": "upvotes",
    "single_vote": "upvote",
    "saved": "Saved on this device",
    "browse": "Browse myths",
    "show_four": "Show all 4",
    "claim_prompt": "Your question",
    "review": "Dentist review recorded",
    "wordmark": "BUSTERS",
    "slide": "slide"
  },
  "shared": {
    "regd_no": "Regd No:",
    "offline": "Offline",
    "online": "Online",
    "1_mode": "1 mode",
    "not_enabled": "Not Enabled",
    "phone_number_na": "Phone number: NA",
    "email_na": "Email: NA",
    "call_not_enabled": "Call not enabled",
    "informational_only_not_medical_advice": "Informational only, not medical advice.",
    "consult_your_doctor": "Consult your doctor",
    "know_your_doctor": "Know Your Doctor",
    "your_professional_identity_for_every_touchpoint": "Your Professional Identity for every touchpoint",
    "download": "Download",
    "choose_a_format": "Choose a format",
    "couldn_t_save_the_complete_card_check_that_the_photo_is_available_and_try_again": "Couldn’t save the complete card. Check that the photo is available and try again.",
    "pause_animation": "Pause animation",
    "resume_animation": "Resume animation",
    "myth_busters": "Myth Busters",
    "close_dialog": "Close dialog"
  },
  "media": {
    "read_less": "Read Less",
    "read_more": "Read More"
  },
  "chatbot": {
    "ask_doctor": "Ask Doctor",
    "assistant": "Assistant",
    "today": "Today",
    "type_your_message": "Type your message",
    "open_assistant": "Open Assistant",
    "close_assistant": "Close Assistant",
    "assistant_chat_window": "Assistant chat window",
    "1_new_message": "1 new message",
    "close_chat": "Close chat",
    "send_message": "Send message",
    "bot": "bot",
    "chat_messages": "Chat messages",
    "type_your_message_hint": "Type your message…",
    "welcome": "Hi there! 👋 I'm your Assistant. How can I help you today?"
  },
  "qr": {
    "show_doctor_qr_code": "Show doctor QR code",
    "view_qr_code": "View QR code",
    "close_qr_code": "Close QR code",
    "qr_code": "QR Code",
    "qr": "QR",
    "kyd_qr_studio": "KYD-QR Studio",
    "doctor_profile_qr_code": "Doctor profile QR code",
    "loading_qr_code": "Loading QR code…",
    "qr_code_unavailable_close_this_window_and_use_share_profile_instead": "QR code unavailable. Close this window and use Share Profile instead.",
    "share_qr_code": "Share QR code",
    "download_qr_code": "Download QR code",
    "back_to_qr_code": "Back to QR code",
    "qr_image_copied_paste_it_into_your_message": "QR image copied. Paste it into your message.",
    "sharing_is_unavailable_download_the_qr_code_and_attach_it_to_your_message": "Sharing is unavailable. Download the QR code and attach it to your message.",
    "square": "Square",
    "portrait": "Portrait",
    "story_status": "Story / Status",
    "pin": "Pin",
    "wide": "Wide"
  },
  "privacy": {
    "registration": "Registration No."
  },
  "calendar": {
    "1": "January",
    "2": "February",
    "3": "March",
    "4": "April",
    "5": "May",
    "6": "June",
    "7": "July",
    "8": "August",
    "9": "September",
    "10": "October",
    "11": "November",
    "12": "December"
  }
}
~~~

</details>

<details>
<summary><code>drafts/locales/hi.json</code></summary>

<!-- module-file: drafts/locales/hi.json -->
~~~json
{
  "header": {
    "services": "सेवाएँ",
    "book_appointment": "अपॉइंटमेंट बुक करें",
    "read_in": "भाषा:",
    "language": "वेबसाइट की भाषा",
    "translation_notice": "अनुवाद संबंधी सूचना"
  },
  "home": {
    "topic": "इस विषय पर चर्चा करें: सेवाएँ",
    "none_selected": "1 में से 0 चुने गए",
    "all_selected": "1 में से 1 चुना गया",
    "qualification": "योग्यता:",
    "languages_2": "भाषाएँ:",
    "watch": "वीडियो देखें",
    "play": "वीडियो चलाएँ",
    "gallery_photo": "क्लिनिक का चित्र",
    "enlarge_photo": "क्लिनिक का चित्र बड़ा करें",
    "open_image": "चित्र खोलें:",
    "enlarge": "बड़ा करें:"
  },
  "booking": {
    "select_date": "तारीख चुनें",
    "choose_date": "कृपया तारीख चुनें।",
    "reason": "अपने लक्षण या परामर्श का कारण बताएँ...",
    "clear_report": "रिपोर्ट हटाएँ"
  },
  "footer": {
    "demo": "अनुवाद का पूर्वावलोकन"
  },
  "myths": {
    "question": "क्या चाँद अपनी रोशनी खुद पैदा करता है?",
    "reveal": "उत्तर देखें",
    "answer": "नहीं। यह सूर्य की रोशनी को परावर्तित करता है।",
    "explore": "फिर से देखें",
    "myth": "मिथक",
    "answer_to": "मिथक का उत्तर",
    "topic": "चंद्रमा",
    "position": "/",
    "preview_rank": "पूर्वावलोकन रैंक",
    "vote_rank": "वोट रैंक",
    "upvote_count": "वोट",
    "single_vote": "वोट",
    "saved": "इस डिवाइस पर सहेजा गया",
    "browse": "मिथक देखें",
    "show_four": "सभी 4 देखें",
    "claim_prompt": "आपका सवाल",
    "review": "दंत चिकित्सक की समीक्षा दर्ज हुई",
    "wordmark": "भंजक",
    "slide": "स्लाइड"
  },
  "shared": {
    "regd_no": "पंजीकरण संख्या:",
    "offline": "ऑफ़लाइन",
    "online": "ऑनलाइन",
    "1_mode": "1 तरीका",
    "not_enabled": "उपलब्ध नहीं",
    "phone_number_na": "फ़ोन नंबर उपलब्ध नहीं है",
    "email_na": "ईमेल उपलब्ध नहीं है",
    "call_not_enabled": "कॉल उपलब्ध नहीं है",
    "informational_only_not_medical_advice": "यह सिर्फ़ जानकारी है, चिकित्सा सलाह नहीं।",
    "consult_your_doctor": "अपने डॉक्टर से सलाह लें",
    "know_your_doctor": "अपने डॉक्टर को जानें",
    "your_professional_identity_for_every_touchpoint": "हर संपर्क के लिए आपकी पेशेवर पहचान",
    "download": "डाउनलोड करें",
    "choose_a_format": "फ़ॉर्मैट चुनें",
    "couldn_t_save_the_complete_card_check_that_the_photo_is_available_and_try_again": "पूरा कार्ड सेव नहीं हुआ। फ़ोटो उपलब्ध है या नहीं, जाँचकर फिर कोशिश करें।",
    "pause_animation": "एनीमेशन रोकें",
    "resume_animation": "एनीमेशन चालू करें",
    "myth_busters": "मिथक भंजक",
    "close_dialog": "संवाद बंद करें"
  },
  "media": {
    "read_less": "कम पढ़ें",
    "read_more": "और पढ़ें"
  },
  "chatbot": {
    "ask_doctor": "डॉक्टर से पूछें",
    "assistant": "सहायक",
    "today": "आज",
    "type_your_message": "अपना संदेश लिखें",
    "open_assistant": "सहायक खोलें",
    "close_assistant": "सहायक बंद करें",
    "assistant_chat_window": "सहायक से बातचीत",
    "1_new_message": "1 नया संदेश",
    "close_chat": "चैट बंद करें",
    "send_message": "संदेश भेजें",
    "bot": "सहायक",
    "chat_messages": "चैट संदेश",
    "type_your_message_hint": "अपना संदेश लिखें…",
    "welcome": "नमस्ते! 👋 मैं आपका सहायक हूँ। आज मैं आपकी क्या मदद कर सकता हूँ?"
  },
  "qr": {
    "show_doctor_qr_code": "डॉक्टर का क्यूआर कोड दिखाएँ",
    "view_qr_code": "क्यूआर कोड देखें",
    "close_qr_code": "क्यूआर कोड बंद करें",
    "qr_code": "क्यूआर कोड",
    "qr": "क्यूआर",
    "kyd_qr_studio": "केवाईडी-क्यूआर स्टूडियो",
    "doctor_profile_qr_code": "डॉक्टर की प्रोफ़ाइल का क्यूआर कोड",
    "loading_qr_code": "क्यूआर कोड लोड हो रहा है…",
    "qr_code_unavailable_close_this_window_and_use_share_profile_instead": "क्यूआर कोड उपलब्ध नहीं है। यह विंडो बंद करके प्रोफ़ाइल साझा करें।",
    "share_qr_code": "क्यूआर कोड साझा करें",
    "download_qr_code": "क्यूआर कोड डाउनलोड करें",
    "back_to_qr_code": "क्यूआर कोड पर लौटें",
    "qr_image_copied_paste_it_into_your_message": "क्यूआर की तस्वीर कॉपी हो गई। इसे अपने संदेश में पेस्ट करें।",
    "sharing_is_unavailable_download_the_qr_code_and_attach_it_to_your_message": "साझा करना उपलब्ध नहीं है। क्यूआर कोड डाउनलोड करके अपने संदेश में जोड़ें।",
    "square": "वर्गाकार",
    "portrait": "खड़ा",
    "story_status": "स्टोरी / स्टेटस",
    "pin": "पिन",
    "wide": "चौड़ा"
  },
  "privacy": {
    "registration": "पंजीकरण संख्या"
  },
  "calendar": {
    "1": "जनवरी",
    "2": "फ़रवरी",
    "3": "मार्च",
    "4": "अप्रैल",
    "5": "मई",
    "6": "जून",
    "7": "जुलाई",
    "8": "अगस्त",
    "9": "सितंबर",
    "10": "अक्टूबर",
    "11": "नवंबर",
    "12": "दिसंबर"
  }
}
~~~

</details>

<details>
<summary><code>content/doctor.en.json</code></summary>

<!-- module-file: content/doctor.en.json -->
~~~json
{
  "display_facts": {
    "doctor_name": "Dr. Example",
    "speciality": "General Medicine"
  },
  "profile": {
    "availability": "Appointments are available at the clinic."
  }
}
~~~

</details>

<details>
<summary><code>drafts/content/doctor.hi.json</code></summary>

<!-- module-file: drafts/content/doctor.hi.json -->
~~~json
{
  "display_facts": {
    "doctor_name": "डॉ. एग्ज़ाम्पल",
    "speciality": "सामान्य चिकित्सा"
  },
  "profile": {
    "availability": "क्लिनिक में अपॉइंटमेंट उपलब्ध हैं।"
  }
}
~~~

</details>

### Picker and site adapters

<details>
<summary><code>script/language-picker.js</code></summary>

<!-- module-file: script/language-picker.js -->
~~~js
// Presentation only. The injected DigiDr runtime owns catalogs, eligibility and language state.
(() => {
  'use strict';
  const script = document.currentScript;
  const picker = document.getElementById('siteLanguage');
  if (!picker || picker.dataset.boundRibbon) return;
  picker.dataset.boundRibbon = 'true';
  const host = picker.closest('.language-picker');
  if (!host) return;
  if (!document.getElementById('digidr-i18n-config')) {
    host.remove();
    return;
  }
  const header = host.closest('header,.site-header');
  const navbar = header?.querySelector('.navbar,[class$="-navbar"],[class*="-navbar "]');
  const actions = header?.querySelector('.nav-actions,.navbar-actions,[class$="-nav-actions"],[class*="-nav-actions "]');
  const appointment = header?.querySelector('#openBookingBtn');
  const sticky = header || host;
  let previewId;
  try { previewId = JSON.parse(document.getElementById('digidr-i18n-config').textContent).micrositeId; }
  catch { /* Leave configuration validation to the runtime. */ }
  const scope = previewId || document.body.dataset.micrositeid || document.body.dataset.slug || location.pathname;
  const sessionKey = 'digidr:language-intro:' + scope;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const status = document.getElementById('languageStatus');
  const label = document.createElement('div');
  label.className = 'read-in-label';
  label.innerHTML = `<svg aria-hidden="true" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-width="1.6">
    <g><path d="M5 1H14Q18 1 18 5V12Q18 16 14 16H8L3 19V15.5Q1 15 1 12V5Q1 1 5 1Z"/>
    <path d="M5 12.3 8.3 4.6H9L12.4 12.3M6.2 9.8H11"/></g>
    <g><path fill="var(--read-bg)" d="M16 10H25Q29 10 29 14V21Q29 24 26.5 24.5V27L22 25H16Q12 25 12 21V14Q12 10 16 10Z"/>
    <text x="20.5" y="22" stroke="none" fill="currentColor" text-anchor="middle" style="font:700 13px sans-serif">अ</text></g>
  </svg><span data-l10n="header.read_in">Read in:</span>`;
  const bar = document.createElement('div');
  bar.className = 'read-in-bar';
  const strip = document.createElement('div');
  strip.className = 'read-in-options';
  strip.setAttribute('role','group');
  strip.setAttribute('translate','no');
  const line = document.createElement('span');
  line.className = 'read-in-line';
  bar.append(label,strip);
  const credit = document.createElement('div');
  credit.className = 'read-in-credit';
  const mark = document.createElement('img');
  const googleLocales = (document.body.dataset.googleLocales || '').split(/\s+/);
  const logoUrl = new URL('../assets/google-translate-attribution.svg', script.src).href;
  mark.alt = 'Powered by Google Translate';
  const notice = document.createElement('a');
  notice.href = 'https://docs.cloud.google.com/translate/attribution#disclaimer';
  notice.dataset.l10n = 'header.translation_notice';
  notice.textContent = 'Translation notice';
  const google = document.createElement('a');
  google.href = 'https://translate.google.com/';
  google.append(mark);
  credit.append(google,notice);
  const creditTarget = document.querySelector('footer .footer-disclaimer');
  let buttons = [], signature = '', selected = '', animation = 0, started = false;
  let last = window.scrollY, distance = 0;

  // English has a separate verb so the phone header can shorten the CTA.
  // Other languages must use the same complete phrase as the accessible label.
  const booking = header?.querySelector('#openBookingBtn .booking-label');
  if (booking?.textContent.trim() === 'Book Appointment') {
    const original = [...booking.childNodes];
    booking.setAttribute('translate','no');
    function syncBooking() {
      const phrase = booking.parentElement.getAttribute('aria-label');
      if (phrase && phrase !== 'Book Appointment') booking.textContent = phrase;
      else if (booking.firstChild !== original[0]) booking.replaceChildren(...original);
    }
    document.addEventListener('site-language-change',syncBooking);
    syncBooking();
  }

  // Some managed catalogs publish the doctor's exact text without a display_facts group.
  // Keep explicit display spellings when present and never replace a changed profile.
  const facts = document.getElementById('siteLanguageFacts')?.dataset;
  function syncProfile() {
    const api = window.micrositeLanguage;
    if (!api?.setMessage || document.documentElement.lang === 'en') return;
    for (const el of document.querySelectorAll('[data-l10n-fact="doctor_name"],[data-l10n-fact="speciality"]')) {
      const source = facts?.[el.dataset.l10nFact];
      if (!source || el.childElementCount || el.textContent !== source || api.message('profile',source) === source) continue;
      api.setMessage(el,'profile',source);
      // On the next switch let the runtime check the current display facts first.
      delete el.dataset.messageGroup;
      delete el.dataset.messageSource;
    }
  }
  document.addEventListener('site-language-change',syncProfile);
  syncProfile();

  // A single translated name can span two differently styled pieces in this hero.
  // Follow the verified header fact, retaining the practice's emphasis on return to English.
  const heading = document.querySelector('h1');
  const fullName = document.querySelector('.brand-name[data-l10n-fact="doctor_name"]');
  if (heading && fullName && facts?.doctor_name && heading.textContent.trim() === facts.doctor_name.trim()) {
    const syncHeading = () => {
      const accent = heading.querySelector(':scope > span:last-child');
      if (!accent || heading.childNodes.length !== 2) return;
      const first = heading.firstChild;
      const name = fullName.textContent.trim();
      if (!name || name === heading.textContent.trim()) return;
      const split = accent.classList.contains('hero-v2-title-accent') ? name.indexOf(' ') : name.lastIndexOf(' ');
      first.textContent = split < 0 ? '' : name.slice(0,split + 1);
      accent.textContent = name.slice(split + 1);
    };
    document.addEventListener('site-language-change',syncHeading);
    document.addEventListener('DOMContentLoaded',syncHeading,{once:true});
  }

  const mobile = matchMedia('(max-width: 640px)');
  let iconIntroPending = !mobile.matches;
  const anchor = appointment || actions || document.querySelector('.legal-article .blog-detail-back-link');
  function alignActions() {
    if (!appointment || mobile.matches || !host.classList.contains('read-dropdown')) return;
    const group = appointment.parentElement;
    // Read the site's layout before applying any local block-to-row adjustment.
    group.removeAttribute('data-read-row');
    const display = getComputedStyle(group).display;
    group.toggleAttribute('data-read-contents',display === 'contents');
    if (group === actions && display === 'block') group.dataset.readRow = '';
    host.style.order = getComputedStyle(appointment).order;
  }
  if (appointment) {
    window.addEventListener('resize',alignActions,{passive:true});
    if (navbar) new MutationObserver(alignActions).observe(navbar,{attributes:true,attributeFilter:['class']});
  }
  const origin = document.createComment('mobile language picker');
  host.before(origin);
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'read-toggle';
  trigger.setAttribute('aria-controls',strip.id = 'read-languages');
  const translateIcon = label.querySelector('svg').cloneNode(true);
  translateIcon.setAttribute('width','24');
  translateIcon.setAttribute('height','23');
  translateIcon.querySelector('text').setAttribute('fill','var(--read-surface)');
  const current = document.createElement('span');
  trigger.append(translateIcon,current);
  trigger.addEventListener('animationend',event=>{
    if (event.animationName==='read-border-glow') trigger.classList.remove('read-glow-intro');
  });
  function closeMenu(restore = false) {
    trigger.setAttribute('aria-expanded','false');
    if (restore) trigger.focus({preventScroll:true});
  }
  function layout() {
    stop();
    trigger.classList.remove('read-glow-intro');
    closeMenu();
    sticky.classList.remove('read-away');
    const dropdown = !mobile.matches;
    host.classList.toggle('read-dropdown',dropdown);
    if (dropdown) {
      if (anchor) anchor.before(host);
      else (navbar || document.querySelector('.legal-article'))?.prepend(host);
      alignActions();
      bar.prepend(trigger);
    } else {
      trigger.remove();
      host.style.removeProperty('order');
      actions?.removeAttribute('data-read-row');
      appointment?.parentElement?.removeAttribute('data-read-contents');
      origin.after(host);
      requestAnimationFrame(()=>{fit(); reveal(buttons.find(b=>b.lang===picker.value))});
    }
  }
  mobile.addEventListener('change',layout);
  layout();
  function openMenu() {
    trigger.setAttribute('aria-expanded','true');
    buttons.find(b=>b.lang===picker.value && !b.disabled)?.focus({preventScroll:true});
  }
  trigger.addEventListener('click',()=>trigger.getAttribute('aria-expanded')==='true' ? closeMenu() : openMenu());
  host.addEventListener('keydown',e=>{
    if (!trigger.isConnected) return;
    if (e.key==='Escape') {closeMenu(true);return}
    if (!['ArrowDown','ArrowUp','Home','End'].includes(e.key)) return;
    e.preventDefault();
    if (e.target===trigger) return openMenu();
    const enabled = buttons.filter(b=>!b.disabled);
    const i = enabled.indexOf(e.target), n = enabled.length;
    enabled[e.key==='Home'?0:e.key==='End'?n-1:(i+(e.key==='ArrowDown'?1:-1)+n)%n]?.focus();
  });
  // WebKit can blur the active button before delivering a click to another option.
  function closeIfOutside(event) {
    if (!host.contains(event.target)) closeMenu();
  }
  document.addEventListener('pointerdown',closeIfOutside);
  document.addEventListener('focusin',closeIfOutside);
  window.addEventListener('blur',()=>closeMenu());

  function edges() {
    const x = strip.scrollLeft;
    strip.style.setProperty('--fade-start', Math.max(0, Math.min(18,x))+'px');
    strip.style.setProperty('--fade-end', Math.max(0, Math.min(22,strip.scrollWidth-strip.clientWidth-x))+'px');
  }
  function fit() {
    const button = buttons.find(b => b.getAttribute('aria-pressed') === 'true');
    if (trigger.isConnected || !button || !bar.isConnected) return;
    line.style.width = (button.offsetWidth-16)+'px';
    line.style.transform = 'translateX('+(button.offsetLeft+8)+'px)';
    sticky.style.setProperty('--read-height',host.offsetHeight+'px');
    edges();
  }
  function reveal(button) {
    if (trigger.isConnected || !button) return;
    const x = button.offsetLeft-strip.scrollLeft;
    if (x<18 || x+button.offsetWidth>strip.clientWidth-22) {
      strip.scrollTo({left:button.offsetLeft+(button.offsetWidth-strip.clientWidth)/2,
        behavior:motion.matches ? 'instant' : 'smooth'});
    }
  }
  function stop() {
    cancelAnimationFrame(animation);
    bar.classList.remove('read-in-intro');
    translateIcon.classList.remove('read-icon-intro');
  }
  function introduce() {
    if (trigger.isConnected || started || !bar.isConnected || motion.matches || document.hidden) return;
    started = true;
    try {
      if (sessionStorage.getItem(sessionKey)) return;
      sessionStorage.setItem(sessionKey,'1');
    } catch {}
    bar.classList.add('read-in-intro');
    const start = performance.now(), origin = strip.scrollLeft;
    const max = strip.scrollWidth-strip.clientWidth;
    const shift = origin>max/2 ? -Math.min(origin,96) : Math.min(max-origin,96);
    function tick(now) {
      const t = now-start;
      if (t>=1500 && shift) {
        const p = Math.max(0,Math.min(1,(t-1500)/560,(2800-t)/610));
        strip.scrollLeft = origin+shift*p*p*(3-2*p);
      }
      if (t<3500) animation = requestAnimationFrame(tick);
      else stop();
    }
    animation = requestAnimationFrame(tick);
  }

  let lastLanguage = '';
  function sync() {
    const options = [...picker.options].filter(o=>o.value && !o.hidden);
    // A config or a stored preference alone cannot confirm a second usable language.
    const available = !picker.disabled && !picker.hidden &&
      options.some(o=>o.value==='en' && !o.disabled) &&
      options.some(o=>!/^en(?:-|$)/i.test(o.value) && !o.disabled);
    if (!available) {
      closeMenu();
      stop();
      bar.remove();
      credit.remove();
      host.hidden = true;
      sticky.classList.remove('read-active','read-away');
      sticky.style.removeProperty('--read-height');
      signature = selected = '';
      return;
    }
    const next = JSON.stringify(options.map(o=>[o.value,o.text,o.disabled,o.dir]));
    if (signature !== next) {
      signature = next;
      const focused = document.activeElement?.dataset.locale;
      buttons = options.map(o=>{
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.locale = b.lang = o.value;
        b.textContent = o.text;
        b.dir = o.dir || 'auto';
        b.disabled = o.disabled;
        return b;
      });
      strip.replaceChildren(line,...buttons);
      if (!bar.isConnected) host.prepend(bar);
      host.hidden = false;
      sticky.classList.add('read-active');
      alignActions();
      if (iconIntroPending) {
        iconIntroPending = false;
        if (trigger.isConnected && !motion.matches && !document.hidden) {
          translateIcon.classList.add('read-icon-intro');
          trigger.classList.add('read-glow-intro');
        }
      }
      if (focused) buttons.find(b=>b.lang===focused)?.focus({preventScroll:true});
    }

    const value = picker.value || 'en';
    current.textContent = options.find(o=>o.value===value)?.text || 'English';
    current.lang = value;

    buttons.forEach((b,index)=>{
      b.setAttribute('aria-pressed',String(b.lang===value));
      b.disabled = picker.disabled || options[index].disabled;
    });
    if (status.textContent.trim()) sticky.classList.remove('read-away');
    const msg = source => {
      const text = window.micrositeLanguage?.message?.('header', source) || source;
      const hindi = {'Read in:':'भाषा:', 'Website language':'वेबसाइट की भाषा', 'Translation notice':'अनुवाद संबंधी सूचना'};
      return value==='hi' && text===source ? hindi[source] || text : text;
    };
    const setLabel = (node, text) => { if (node.textContent !== text) node.textContent = text; };
    setLabel(label.querySelector('span'), msg('Read in:'));
    const accessibleName = msg('Website language');
    strip.setAttribute('aria-label', accessibleName);
    trigger.setAttribute('aria-label', accessibleName + ', ' + current.textContent);
    const caption = msg('Translation notice');
    if (notice.textContent !== caption) notice.textContent = caption;
    if (value !== 'en' && document.documentElement.lang === value && googleLocales.includes(value) && creditTarget) {
      if (!mark.hasAttribute('src')) mark.src = logoUrl;
      if (!credit.isConnected) creditTarget.after(credit);
    } else credit.remove();
    fit();
    if (lastLanguage !== document.documentElement.lang) {
      lastLanguage = document.documentElement.lang;
      window.DigiDrReadMore?.init();
    }
    if (selected !== value) {
      selected = value;
      reveal(buttons.find(b=>b.lang===value));
    }
    if (!started) requestAnimationFrame(introduce);
  }

  strip.addEventListener('click',event=>{
    const b = event.target.closest('button');
    if (b && trigger.isConnected) closeMenu(true);
    if (!b || b.disabled || b.lang===picker.value) return;
    reveal(b);
    if (window.micrositeLanguage?.selectLanguage) {
      // Leave pending states and the final selected option to the injected runtime.
      Promise.resolve(window.micrositeLanguage.selectLanguage(b.lang)).then(sync,sync);
    } else {
      picker.value = b.lang;
      picker.dispatchEvent(new Event('change',{bubbles:true}));
      sync();
    }
  });
  strip.addEventListener('scroll',edges,{passive:true});
  // Touch and trackpad scrolling are native. Support dragging with a mouse too.
  let drag;
  strip.addEventListener('pointerdown',event=>{
    if (!trigger.isConnected && event.pointerType==='mouse' && event.button===0) {
      drag = {start:event.clientX, offset:strip.scrollLeft};
    }
  });
  strip.addEventListener('pointermove',event=>{
    if (!drag || !event.buttons) return;
    const delta = event.clientX-drag.start;
    if (Math.abs(delta)>4) {
      strip.setPointerCapture(event.pointerId);
      strip.scrollLeft = drag.offset-delta;
    }
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    strip.addEventListener(type,()=>{drag=null});
  }
  strip.addEventListener('focusin',event=>{
    sticky.classList.remove('read-away');
    if (event.target.matches(':focus-visible')) reveal(event.target);
  });
  // Change sticky top instead of transforming the header, which contains a fixed QR rail.
  window.addEventListener('scroll',()=>{
    const y = Math.max(0,window.scrollY), delta=y-last;
    last=y;
    if (trigger.isConnected || !bar.isConnected || !delta) return;
    stop();
    if (delta*distance<0) distance=0;
    distance+=delta;
    if (y<12 || distance<=-6) {
      sticky.classList.remove('read-away');
      distance=0;
    } else if (y>24 && distance>=12 && !strip.matches(':has(:focus-visible)') && !status.textContent.trim()) {
      sticky.classList.add('read-away');
      distance=0;
    }
  },{passive:true});
  for (const event of ['pointerdown','wheel','keydown']) document.addEventListener(event,stop,{passive:true,capture:true});
  motion.addEventListener('change',()=>{
    stop();
    trigger.classList.remove('read-glow-intro');
  });
  const observer = new MutationObserver(sync);
  observer.observe(picker,{subtree:true,childList:true,characterData:true,attributes:true});
  observer.observe(status,{childList:true,subtree:true,characterData:true});
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  picker.addEventListener('change',sync);
  document.addEventListener('site-language-change',sync);
  window.addEventListener('pageshow',sync);
  new ResizeObserver(fit).observe(host);
  document.fonts.ready.then(fit);
  sync();
})();

// Only the site's fixed welcome text may be translated inside chat history.
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('digidr-i18n-config')) return;
  const messages = document.getElementById('chatbotMessages');
  if (messages) {
    const observer = new MutationObserver(bindGreeting);
    function bindGreeting() {
      const bubble = messages.querySelector('[data-l10n-welcome]');
      if (!bubble) return;
      observer.disconnect();
      // Only the fixed greeting creation branch sets this attribute.
      const source = bubble.dataset.messageSource || bubble.textContent;
      if (source) window.micrositeLanguage?.setMessage?.(bubble, 'chatbot', source);
    }
    observer.observe(messages, {childList:true});
    bindGreeting();
  }

  // Translate only the log label. Leave messages and form values alone.
  function refreshPublicLabels() {
    const api = window.micrositeLanguage;
    if (!api?.message) return;
    const log = document.getElementById('chatbotMessages');
    if (log?.getAttribute('aria-label') === 'Chat messages' || log?.hasAttribute('data-l10n-log-label')) {
      log.setAttribute('data-l10n-log-label','');
      log.setAttribute('aria-label',api.message('chatbot','Chat messages'));
    }
    const credentials = document.querySelector('[data-legal-credentials]');
    if (credentials && !credentials.childElementCount) {
      const label = 'Registration No.';
      const text = credentials.textContent;
      if (!credentials.hasAttribute('data-registration-label') && text.includes(label)) {
        credentials.dataset.registrationLabel = label;
      }
      const previous = credentials.dataset.registrationLabel;
      if (previous && text.includes(previous)) {
        const next = api.message('privacy',label);
        if (next && next !== previous) {
          credentials.textContent = text.replace(previous,() => next);
          credentials.dataset.registrationLabel = next;
        }
      }
    }
  }
  document.addEventListener('site-language-change', refreshPublicLabels);
  window.addEventListener('load', refreshPublicLabels, {once:true});
  refreshPublicLabels();

  // Restore the generated media labels exactly, keeping video links and analytics intact.
  const mediaLabels = new WeakMap();
  function refreshMediaLabels() {
    const api = window.micrositeLanguage;
    if (!api?.message) return;
    const translate = value => api.message('home',value);
    for (const item of document.querySelectorAll('.video-poster, .gallery-item, .gallery-item img')) {
      const attr = item.matches('img') ? 'alt' : 'aria-label';
      const current = item.getAttribute(attr);
      if (!current) continue;
      const state = mediaLabels.get(item);
      const source = state && state.output === current ? state.source : current;
      const photo = /^(Enlarge practice photograph|Practice photograph) (\d+) of (\d+)$/.exec(source);
      const image = /^(Open image:|Enlarge:) (.+)$/.exec(source);
      const video = item.matches('.video-poster') && source.match(/^(.+?) — (.+)$/);
      if (!photo && !image && !video) continue;
      let output = translate(source);
      if (output === source && document.documentElement.lang !== 'en') {
        if (photo) output = translate(photo[1])+' '+photo[2]+' '+translate('of')+' '+photo[3];
        if (image) output = translate(image[1])+' '+translate(image[2]);
        if (video) output = translate(video[1])+' — '+translate(video[2]);
      }
      mediaLabels.set(item,{source,output});
      if (current !== output) item.setAttribute(attr,output);
    }
  }
  document.addEventListener('site-language-change',refreshMediaLabels);
  window.addEventListener('load',refreshMediaLabels,{once:true});
  refreshMediaLabels();

  // Preserve practice-guide checkboxes and localize only their public labels.
  const topics = [...document.querySelectorAll('.guide-picker input[type="checkbox"]')].map(input => {
    const name = input.getAttribute('aria-label') || '';
    return {input, name, subject:name.replace(/^Discuss this topic:\s*/, '')};
  });
  if (topics.length) {
    function refreshGuide() {
      const api = window.micrositeLanguage;
      if (!api?.message) return;
      const tr = text => api.message('home',text);
      for (const {input,name,subject} of topics) {
        if (name === subject) continue;
        const full = tr(name);
        input.setAttribute('aria-label',full !== name || document.documentElement.lang === 'en'
          ? full : tr('Discuss this topic:')+' '+tr(subject));
      }
      for (const output of document.querySelectorAll('.guide-summary output')) {
        const boxes = topics.filter(({input})=>output.closest('section')?.contains(input));
        if (!boxes.length) continue;
        const n = boxes.filter(({input})=>input.checked).length;
        const source = n+' of '+boxes.length+' selected';
        const full = tr(source);
        const value = full !== source ? full : n+' '+tr('of')+' '+boxes.length+' '+tr('selected');
        if (output.textContent !== value) output.textContent = value;
      }
    }
    for (const {input} of topics) input.addEventListener('change',refreshGuide);
    document.addEventListener('site-language-change',refreshGuide);
    window.addEventListener('pageshow',refreshGuide);
    refreshGuide();
  }

  // Keep the booking date value and the numeric year unchanged.
  const title = document.querySelector('[data-cal-title]');
  if (!title) return;
  let source, rendered;
  function translateMonth() {
    if (title.textContent !== rendered) source = title.textContent;
    rendered = source.replace(/^([A-Za-z]+)(\s+\d{4})$/, (_,month,year) =>
      (window.micrositeLanguage?.message?.('calendar',month) || month) + year);
    if (title.textContent !== rendered) title.textContent = rendered;
  }
  new MutationObserver(translateMonth).observe(title,{childList:true,characterData:true,subtree:true});
  document.addEventListener('site-language-change',translateMonth);
  translateMonth();
}, {once:true});
~~~

</details>

<details>
<summary><code>styles/language-picker.css</code></summary>

<!-- module-file: styles/language-picker.css -->
~~~css
/* The injected runtime populates the select. No space is reserved without translations. */
.language-picker[hidden], .language-picker #siteLanguage, .language-picker:not(:has(.read-in-bar)) {display:none!important}
body span.locale-fragment {color:inherit;font:inherit;letter-spacing:inherit;text-transform:inherit}
.language-picker {
  /* Map these to the practice’s site-wide tokens on every page. */
  --read-bg:var(--brand-dark,var(--primary-dark,var(--navy-dark,var(--coral-dark,var(--mint-dark,var(--brand,var(--text)))))));
  --read-surface:var(--surface,white);
  --read-text:var(--type-scale,.855);
  background:var(--read-bg);
  color:#fff;
  font:600 calc(18px * var(--read-text))/1.4 var(--font-body,Inter,sans-serif);
  direction:ltr;
}
body > .language-picker.read-active {position:sticky;z-index:500}
.read-active {top:0;transition:top .54s cubic-bezier(.22,.86,.21,1)}
.read-active.read-away {top:calc(-1 * var(--read-height));transition-duration:.38s}
.read-in-bar,.read-in-label,.read-in-options {display:flex;align-items:center}
.read-in-bar {justify-content:center;padding:0 20px;gap:13px;min-height:46px}
.read-in-label {flex:none;gap:7px;font-size:calc(16px * var(--read-text));white-space:nowrap}
.language-picker .read-in-label > span, .language-picker #languageStatus {color:inherit;font:inherit}
.read-in-label svg {width:22px;height:22px;overflow:visible}
:is(.read-in-label,.read-toggle) svg g {transform-box:fill-box;transform-origin:center}
.read-toggle svg {overflow:visible}
.read-in-label::after {content:'';height:16px;width:1px;background:#ffffff52;margin-inline-start:5px}
.read-in-options {
  position:relative;min-width:0;gap:5px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;
  overscroll-behavior-x:contain;user-select:none;
  mask-image:linear-gradient(90deg,transparent,#000 var(--fade-start,0px),#000 calc(100% - var(--fade-end,0px)),transparent);
}
.read-in-options::-webkit-scrollbar {display:none}
.read-in-options button {
  flex:none;min-width:44px;min-height:46px;white-space:nowrap;border:none;background:none;
  color:#ffffffd1;padding:0 10px;font:inherit;font-weight:500;cursor:pointer;transition:color .24s;
}
.read-in-options button[aria-pressed=true] {font-weight:700;color:white}
.read-in-options button:hover {color:white}
.read-in-options button:disabled {cursor:default;text-decoration:underline dotted;text-underline-offset:4px}
.read-in-options button:focus-visible {outline:2px solid white;outline-offset:-4px;border-radius:9px}
.read-in-line {
  position:absolute;bottom:0;left:0;height:3px;overflow:hidden;pointer-events:none;
  background:var(--brand-light,color-mix(in srgb,var(--read-bg) 12%,var(--read-surface)));border-radius:3px 3px 0 0;
  transition:transform .36s cubic-bezier(.22,.86,.21,1),width .36s ease;
}
#languageStatus:not(:empty) {display:block;padding:4px 18px 9px;text-align:center;color:#fff;font-size:calc(16px * var(--read-text))}
.read-in-credit {display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 12px;background:white;padding:6px 10px;margin-block:10px}
.read-in-credit img {width:176px;max-width:100%;height:auto}
.read-in-credit a {display:inline-flex;align-items:center;min-height:44px;color:#164a92;text-decoration:underline}
:is(header,.site-header).read-active :is(.brand,.brand-text) {min-width:0}
:is(header,.site-header).read-active .brand-name {display:block;max-width:none;overflow:visible;white-space:normal;overflow-wrap:anywhere;line-clamp:none;-webkit-line-clamp:unset;text-overflow:clip}
@media(max-width:640px){
  .read-in-bar{justify-content:flex-start}
  /* Keep the picker below a visible verification strip in the same sticky wrapper. */
  .rays-topbar > .rays-top-strip:not([hidden]) ~ .site-header.read-active.read-away {top:auto}
}
@media(max-width:330px){.read-in-bar{padding-inline:16px;gap:6px}}
@media(prefers-reduced-motion:no-preference){
  .read-in-intro {animation:read-enter .5s ease-out}
  :is(.read-in-intro,.read-icon-intro) g:first-child {animation:read-left 1s .5s ease-in-out}
  :is(.read-in-intro,.read-icon-intro) g:last-child {animation:read-right .94s .56s ease-in-out}
  .read-in-intro .read-in-line::after {content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent,#fff,transparent);animation:read-light .7s 2.8s ease-in-out both}
}
@keyframes read-enter {from{transform:translateY(-7px);opacity:.35}}
@keyframes read-left {42%{transform:translate(-2px,-1px) rotate(-12deg) scale(1.12);filter:drop-shadow(0 0 4px #ffffff66)}}
@keyframes read-right {42%{transform:translate(2px,1px) rotate(12deg) scale(1.12)}}
@keyframes read-light {from{transform:translateX(-105%)}to{transform:translateX(105%)}}
@media(prefers-reduced-motion:reduce){.read-active,.read-in-line,.read-in-options button {transition:none!important}}

.language-picker.read-dropdown {
  position:relative;flex:none;z-index:5;background:transparent;color:var(--read-bg);
}
.legal-article > .read-dropdown {float:right}
/* Match the desktop query to this site's full navigation breakpoint. */
[data-read-row]:has(> .read-dropdown:not([hidden])) {display:flex;align-items:center;flex-wrap:nowrap;column-gap:10px}
:is(header,.site-header).read-active :is(.nav-actions,.navbar-actions,[class$="-nav-actions"],[class*="-nav-actions "]):has(> .read-dropdown:not([hidden])) {overflow:visible}
:where(header,.site-header).read-active .read-dropdown {align-self:center;flex:none}
:where(header,.site-header).read-active .read-dropdown .read-toggle {white-space:nowrap;box-sizing:border-box}
@media (min-width:1201px) {
  :is(header,.site-header).read-active :has(> .read-dropdown:not([hidden]) + #openBookingBtn:not([hidden])),
  :is(header,.site-header).read-active :has(> [data-read-contents] > .read-dropdown:not([hidden]) + #openBookingBtn:not([hidden])) {
    column-gap:12px;
  }
  :is(header,.site-header).read-active .read-dropdown:not([hidden]):has(+ #openBookingBtn:not([hidden])) {
    margin-inline-start:auto;
  }
  :is(header,.site-header).read-active .read-dropdown:not([hidden]) + #openBookingBtn:not([hidden]) {
    margin-inline-start:0;
  }
  /* Opt in only for brand / links / booking grids with three original columns. */
  header.read-active [data-read-grid]:has(> .read-dropdown:not([hidden]) + #openBookingBtn:not([hidden])) {
    grid-template-columns:minmax(0,1fr) auto auto auto;
  }
  header.read-active [data-read-grid] > .read-dropdown:not([hidden]):has(+ #openBookingBtn:not([hidden])) {
    grid-column:3;grid-row:1;
  }
  header.read-active [data-read-grid] > .read-dropdown:not([hidden]) + #openBookingBtn:not([hidden]) {
    grid-column:4;grid-row:1;
  }
}
.read-dropdown .read-in-bar {padding:0;min-height:0;display:block}
.read-dropdown :is(.read-in-label,.read-in-line) {display:none}
.read-dropdown .read-toggle {
  position:relative;
  display:flex;align-items:center;justify-content:center;gap:10px;min-height:44px;
  padding:0 15px;border:1px solid transparent;border-radius:999px;color:inherit;
  font:inherit;cursor:pointer;background:color-mix(in srgb,var(--read-bg) 11%,var(--read-surface));transition:background .2s;
}
.read-toggle span {font:inherit;color:inherit}
.read-dropdown .read-toggle::after {
  color:inherit;margin-inline-start:1px;
  content:"";width:6px;height:6px;border:solid currentColor;border-width:0 1.6px 1.6px 0;
  transform:translateY(-2px) rotate(45deg);transition:transform .2s;
}
.read-toggle[aria-expanded=true]::after {transform:translateY(2px) rotate(225deg)}
.read-dropdown .read-toggle:is(:hover,[aria-expanded=true]) {background:color-mix(in srgb,var(--read-bg) 17%,var(--read-surface))}
.read-dropdown .read-toggle:focus-visible {outline:2px solid var(--read-bg);outline-offset:2px}
/* The border completes its own pass even when input stops the icon animation. */
@media (prefers-reduced-motion:no-preference) and (forced-colors:none) {
  @supports (mask-image:radial-gradient(black,transparent)) {
    .read-dropdown .read-toggle.read-glow-intro::before {
      content:"";position:absolute;inset:-1px;border-radius:inherit;pointer-events:none;
      border:1.5px solid var(--read-bg);
      box-shadow:0 0 6px color-mix(in srgb,var(--read-bg) 40%,transparent),inset 0 0 5px color-mix(in srgb,var(--read-bg) 32%,transparent);
      mask:radial-gradient(closest-side,#000 8%,transparent 100%) no-repeat;
      mask-size:104px 104px;mask-clip:no-clip;
      opacity:0;animation:read-border-glow 2.4s linear .2s;
    }
  }
}
/* Follow the straight edges and rounded ends with a 52px-radius light. */
@keyframes read-border-glow {
  0%,100% {mask-position:50% -52px;opacity:0}
  10%,90% {opacity:.85}
  14% {mask-position:calc(100% + 30px) -52px}
  20% {mask-position:calc(100% + 46px) -46px}
  25% {mask-position:calc(100% + 52px) 50%}
  30% {mask-position:calc(100% + 46px) calc(100% + 46px)}
  36% {mask-position:calc(100% + 30px) calc(100% + 52px)}
  64% {mask-position:-30px calc(100% + 52px)}
  70% {mask-position:-46px calc(100% + 46px)}
  75% {mask-position:-52px 50%}
  80% {mask-position:-46px -46px}
  86% {mask-position:-30px -52px}
}
.read-dropdown .read-in-options,.read-dropdown #languageStatus:not(:empty) {
  position:absolute;top:calc(100% + 7px);right:0;min-width:100%;width:max-content;
  padding:5px;border:1px solid color-mix(in srgb,var(--read-bg) 22%,transparent);border-radius:16px;background:var(--read-surface);
  box-shadow:0 9px 26px color-mix(in srgb,var(--read-bg) 15%,transparent);color:inherit;
}
.read-dropdown .read-in-options {
  box-sizing:border-box;max-width:166px;max-height:50vh;overflow:auto;mask-image:none;
  display:none;flex-direction:column;align-items:stretch;gap:2px;
}
.read-toggle[aria-expanded=true] ~ .read-in-options {display:flex}
.read-dropdown:has([aria-expanded=true]) #languageStatus {display:none}
.read-dropdown .read-in-options button {
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  white-space:normal;overflow-wrap:anywhere;text-align:start;
  padding:0 13px;min-height:44px;border-radius:11px;color:inherit;font-weight:600;
}
.read-dropdown button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
.read-dropdown .read-in-options button:hover {background:color-mix(in srgb,currentColor 6%,var(--read-surface))}
.read-dropdown button[aria-pressed=true] {background:color-mix(in srgb,currentColor 12%,var(--read-surface))}
.read-dropdown button[aria-pressed=true]::after {
  content:"";flex:none;width:6px;height:11px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg) translateY(-2px);
}
@media(prefers-reduced-motion:no-preference){
  .read-dropdown .read-in-options {animation:read-enter .18s ease-out}
}
@media(prefers-reduced-motion:reduce){.read-dropdown .read-toggle,.read-dropdown .read-toggle::after{transition:none}}


.hero-section :is(.languages,.hero-reg-id,.hero-credentials) span {color:inherit}
.site-footer .read-in-credit {
  display:flex;align-items:center;justify-content:center;gap:10px;
  width:fit-content;max-width:100%;margin:8px auto 0;padding:0 8px;
  background:transparent;
}
.site-footer .read-in-credit a {min-height:44px;color:inherit;font-size:calc(16px * var(--type-scale,.855));font-weight:500}
.site-footer .read-in-credit img {width:144px;background:white;border-radius:4px;padding:4px}
~~~

</details>

<details>
<summary><code>styles/language-picker-compact.css</code></summary>

<!-- module-file: styles/language-picker-compact.css -->
~~~css
/* Optional compact controls and footer. Leave desktop navigation unchanged. */
@media (max-width:640px), (pointer:coarse) and (orientation:landscape) and (max-height:480px) {
  .site-footer .footer-nav {
    flex-wrap:wrap;
    row-gap:0;
    overflow:visible;
  }
  .site-footer .footer-nav a:not([hidden]) {
    display:inline-flex;
    align-items:center;
    min-height:44px;
  }
  .site-footer .footer-nav {align-items:center}
  .site-footer .read-in-credit {
    padding-bottom:calc(66px + env(safe-area-inset-bottom,0px));
  }
  body:has(.myths-peek:not([hidden])) .site-footer .read-in-credit {
    padding-bottom:calc(120px + env(safe-area-inset-bottom,0px));
  }
}
@media (max-width:399px) {
  html[lang="hi"] .site-header .profile-side-rail:has(.qr-action) .share-action {
    flex-direction:column;
    flex:1 0 auto;
    min-height:52px;
    gap:2px;
    padding-inline:2px;
  }
  html[lang="hi"] .profile-side-rail:has(.qr-action) .share-action .compact-label {
    font-size:calc(16px * var(--type-scale,.855));
    line-height:1.4;
  }
}
~~~

</details>

<details>
<summary><code>script/language-supplement.js</code></summary>

<!-- module-file: script/language-supplement.js -->
~~~js
// Optional per-site fallback for public UI missing from managed catalogs.
// Mark a plain text leaf with data-i18n-extra="call", or use an attribute binding below.
(() => {
  const words = {
    call: {en:'Call', hi:'कॉल करें'},
    qr_open: {en:'Show doctor QR code', hi:'डॉक्टर का क्यूआर कोड दिखाएँ'}
  };
  const ignore = '[translate="no"],[data-i18n-ignore],.notranslate,[contenteditable],input,textarea,select,option,.saved-item,#chatbotMessages,.chatbot-messages,#chatMessages';
  const attrs = ['', 'aria-label', 'alt', 'title', 'data-tooltip'];
  const binding = a => 'data-i18n-extra' + (a ? '-'+a : '');
  const selector = attrs.map(a=>'['+binding(a)+']').join(',');
  const state = new WeakMap();
  function apply(el) {
    if (el.closest(ignore)) return;
    const lang = document.documentElement.lang;
    for(const attr of attrs) {
      const key=el.getAttribute(binding(attr));
      if(!key || !Object.hasOwn(words,key) || (!attr && el.childElementCount)) continue;
      const entry=words[key], present=attr ? el.getAttribute(attr) : el.textContent;
      let history=state.get(el);
      if (!history) state.set(el,history=new Map());
      const last=history.get(attr);
      if (present!==entry.en && (!last || last.output!==present || last.key!==key)) continue;
      const output=entry[lang] || entry.en;
      history.set(attr,{key,output});
      if (output===present) continue;
      if (attr) el.setAttribute(attr,output);
      else el.textContent=output;
    }
  }
  function scan(el) {
    if(el.matches?.(selector)) apply(el);
    el.querySelectorAll?.(selector).forEach(apply);
  }
  function refresh(){scan(document.body)}
  document.addEventListener('site-language-change',refresh);
  new MutationObserver(records=>{
    for(const r of records) {
      const el=r.target.nodeType===3?r.target.parentElement:r.target;
      if(el?.matches(selector)) apply(el);
      for(const child of r.addedNodes) if(child.nodeType===1 && child.isConnected) scan(child);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs.slice(1)});
  refresh();
})();
~~~

</details>

<details>
<summary><code>script/myths-language.js</code></summary>

<!-- module-file: script/myths-language.js -->
~~~js
// Required for open-shadow Myth Busters widgets without built-in translation. Check private selectors first.
(() => {
  const ignore = 'style,script,canvas,input,code,pre,[contenteditable],.saved-item h3,.saved-item > p:not(.mine-explanation):not(.form-note),.thread-message p,.mine-private-context p,.busters > span,.saved-item [data-claim],.saved-question,[data-private],[data-i18n-ignore],[translate="no"],.notranslate';
  const attributes = ['aria-label','aria-roledescription','title','alt','placeholder','data-tooltip'];
  const original = new WeakMap();
  function translated(key) {
    const lookup = value => window.micrositeLanguage?.message?.('myths',value) ?? value;
    const direct = lookup(key);
    if (direct !== key) return direct;
    // The widget adds counts, titles and punctuation after rendering a card.
    const card = key.match(/^(Answer to myth|Myth) (\d+)(?: of (\d+))?([:.]) (.+)$/u);
    if (card) {
      const count = card[3] ? ' ' + lookup('of') + ' ' + card[3] : '';
      return lookup(card[1]) + ' ' + card[2] + count + card[4] + ' ' + lookup(card[5]);
    }
    const vote = key.match(/^(?:(Preview rank|Vote rank) )?([#\d—,]+ · [\d,—]+) (upvotes?)$/u);
    if (vote) return (vote[1] ? lookup(vote[1]) + ' ' : '') + vote[2] + ' ' + lookup(vote[3]);
    const review = 'Dentist review recorded';
    if (key.startsWith(review+' · ')) return lookup(review) + key.slice(review.length);
    const community = key.match(/^(Remove upvote|Upvote topic)( · [\d,]+)$/u);
    if (community) return lookup(community[1]) + community[2];
    const topic = key.match(/^(\d+ · )(.+)$/);
    if (topic) return topic[1] + lookup(topic[2]);
    const quoted = key.match(/^“(.+)”$/);
    if (quoted) return '“' + lookup(quoted[1]) + '”';
    const rank = key.match(/^(Preview rank|Vote rank)( .+)$/);
    if (rank) return lookup(rank[1]) + rank[2];
    return key;
  }

  function apply(node,attr) {
    const current=attr ? node.getAttribute(attr) : node.data;
    if (!current) return;
    let states=original.get(node);
    if (!states) original.set(node,states=new Map());
    const old=states.get(attr);
    const source=old && current===old.output ? old.source : current;
    const key=source.trim();
    const value=translated(key);
    const output=key && value!==key ? source.replace(key,()=>value) : source;
    states.set(attr,{source,output});
    if(current!==output) {
      if(attr) node.setAttribute(attr,output);
      else node.data=output;
    }
  }
  function visit(node) {
    const el=node.nodeType===3 ? node.parentElement : node;
    if(el?.closest?.(ignore)) return;
    const svg = el?.closest?.('svg');
    if (svg && (svg.getAttribute('role') !== 'img' || svg.closest('[aria-hidden="true"]') ||
        !(el === svg || el.matches('svg > title,svg > desc')))) return;
    if(node.nodeType===3 && el?.closest('textarea')) return;
    if(node.nodeType===3) apply(node,'');
    else if(node.nodeType===1) for(const attr of attributes) apply(node,attr);
  }
  // Preserve the separate animated letters, including when restoring English.
  const boundWords = new WeakSet();
  function wordmark(root) {
    const slots = [...root.querySelectorAll('.busters > span')];
    if (slots.length !== 7) return;
    if (!boundWords.has(slots[0]) && slots.map(s=>s.textContent).join('') !== 'BUSTERS') return;
    boundWords.add(slots[0]);
    const word = translated('BUSTERS');
    const parts = typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(word), item => item.segment)
      : Array.from(word);
    slots.forEach((slot,i) => {
      const value = i === slots.length-1 ? parts.slice(i).join('') : parts[i] || '';
      if (slot.textContent !== value) slot.textContent = value;
    });
  }
  function scan(root) {
    visit(root);
    const walk=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    while(walk.nextNode()) visit(walk.currentNode);
  }
  for (const host of document.querySelectorAll('[data-i18n-myths]')) {
    customElements.whenDefined(host.localName).then(()=>{
      const root=host.shadowRoot;
      if (!root) return;
      // Keep long translations within a phone viewport without changing the English logo.
      let frame;
      const originalSizes = new WeakMap();
      function fitWordmark() {
        const logo = root.querySelector('.wordmark');
        if (!logo) return;
        if (!originalSizes.has(logo)) originalSizes.set(logo, logo.style.fontSize);
        logo.style.fontSize = originalSizes.get(logo);
        if (document.documentElement.lang === 'en' || innerWidth > 640) return;
        for (let i=0; i<3; ++i) {
          const box = logo.getBoundingClientRect();
          const available = innerWidth - box.left - 14;
          if (available <= 0 || box.width <= available) break;
          const size = parseFloat(getComputedStyle(logo).fontSize);
          logo.style.fontSize = Math.max(16, Math.floor(size * available / box.width)) + 'px';
        }
      }
      function scheduleFit() {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(fitWordmark);
      }
      document.addEventListener('site-language-change', scheduleFit);
      window.addEventListener('resize', scheduleFit, {passive:true});
      document.fonts?.ready.then(scheduleFit);
      document.fonts?.addEventListener('loadingdone', scheduleFit);
      let previousWidth;
      new ResizeObserver(([entry]) => {
        if (previousWidth === entry.contentRect.width) return;
        previousWidth = entry.contentRect.width;
        scheduleFit();
      }).observe(host);

      const observer=new MutationObserver(records=>{
        for (const r of records) {
          if(r.type==='childList') {
            for (const n of r.addedNodes) if (n.isConnected) {
              scan(n);
              if (n.nodeType===1 && (n.matches('.busters,.wordmark') || n.querySelector('.busters,.wordmark'))) {
                wordmark(root);
                scheduleFit();
              }
            }
          } else visit(r.target);
        }
      });
      observer.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:attributes,characterData:true});
      document.addEventListener('site-language-change',()=>{wordmark(root);scan(root)});
      wordmark(root);
      scan(root);
    });
  }
})();
~~~

</details>

### Browser engine for standalone previews

<details>
<summary><code>script/language.js</code></summary>

<!-- module-file: script/language.js -->
~~~js
﻿/* DigiDr JSON localization. No Google key and no translation-provider calls in the browser. */
(() => {
    "use strict";
    const normalize = value => String(value ?? "").replace(/\s+/gu, " ").trim();
    // Namespaced keys prevent profile.title and services.title (or UI and doctor keys) colliding.
    const flatten = (dictionary, prefix = "") => {
        const result = Object.create(null);
        for (const [group, fields] of Object.entries(dictionary || {})) {
            if (!fields || typeof fields !== "object" || Array.isArray(fields)) continue;
            for (const [key, value] of Object.entries(fields))
                if (typeof value === "string") result[prefix + group + "." + key] = value;
        }
        return result;
    };
    const fill = (value, facts = {}, element = null) => String(value ?? "").replace(/\{\{(\w+)\}\}/g,
        (token, key) => element?.dataset?.[key] ?? facts[key] ?? token);
    const buildLookup = (english, translated, originalFacts = {}, translatedFacts = originalFacts) => {
        const result = new Map();
        for (const [key, source] of Object.entries(english)) {
            if (typeof source !== "string" || typeof translated[key] !== "string") continue;
            const original = fill(source, originalFacts);
            const target = fill(translated[key], translatedFacts);
            if (!original.includes("{{") && !target.includes("{{")) result.set(normalize(original), target);
        }
        return result;
    };
    // Pure helpers for the regression tests.
    if (typeof module !== "undefined" && module.exports) {
        module.exports = { normalize, flatten, fill, buildLookup };
        return;
    }
    if (window.__DIGIDR_I18N_INSTALLED__) return;
    const script = document.currentScript;
    const configNode = document.getElementById("digidr-i18n-config");
    let config;
    try {
        if (configNode) config = JSON.parse(configNode.textContent);
        else {
            const supplied = script?.dataset?.contentBase;
            const base = new URL(supplied && !supplied.includes("{{") ? supplied : "../", script?.src || location.href);
            if (!base.pathname.endsWith("/")) base.pathname += "/";
            config = { manifestUrl: new URL("drafts/language_manifest.json", base).href, catalogBaseUrl: base.href };
        }
    } catch { return; }
    window.__DIGIDR_I18N_INSTALLED__ = true;
    const storageKey = `digidr:microsite:${config.micrositeId ?? config.catalogBaseUrl}:language`;
    const skipSelector = "script,style,noscript,template,code,pre,svg,canvas,iframe," +
        "[translate='no'],.notranslate,[data-i18n-ignore],#siteLanguage,#languageStatus," +
        ".language-picker,#siteLanguageFacts,.chatbot-messages,#chatMessages,#chatbotMessages,[contenteditable='true']";
    const attributes = ["alt", "title", "placeholder", "aria-label", "data-tooltip"];
    const textState = new WeakMap();
    const attributeState = new WeakMap();
    const loaded = new Map();
    let lookup = new Map();
    let english = {}, target = {}, facts = {}, displayFacts = {};
    let active = "en";
    // A pending language is a preference, not a request to permanently switch to English.
    let requestedLanguage = "en";
    let requestNumber = 0;
    let manifest, picker, status, observer;
    let observing = false;
    const ignored = element => !element || !!element.closest(skipSelector);
    const translated = text => active === "en" ? text : lookup.get(normalize(text)) ?? text;

    // Honor explicit bindings in the supplied test template, but never overwrite current doctor
    // data with a stale sample value. For rich/inline markup the normal text-node walk preserves links.
    function boundValue(element, original, attribute = "") {
        if (active === "en") return original;
        const suffix = attribute ? "-" + attribute : "";
        const fact = element.getAttribute("data-l10n-fact" + suffix);
        if (fact && facts[fact] !== undefined && normalize(facts[fact]) === normalize(original))
            return displayFacts[fact] ?? original;
        const key = element.getAttribute("data-l10n" + suffix);
        if (key) for (const prefix of ["ui.", "doctor."]) {
            const path = prefix + key;
            if (typeof english[path] !== "string" || typeof target[path] !== "string") continue;
            const source = fill(english[path], facts, element);
            const output = fill(target[path], displayFacts, element);
            if (!output.includes("{{") && normalize(source) === normalize(original)) return output;
        }
        return translated(original);
    }

    function groupMessage(group, source) {
        if (active === "en") return source;
        for (const prefix of ["ui.", "doctor."]) {
            const start = prefix + group + ".";
            for (const [key, value] of Object.entries(english)) {
                if (key.startsWith(start) && normalize(fill(value, facts)) === normalize(source) && typeof target[key] === "string") {
                    const output = fill(target[key], displayFacts);
                    if (!output.includes("{{")) return output;
                }
            }
        }
        return translated(source);
    }

    function textNode(node) {
        if (ignored(node.parentElement) || node.parentElement.localName === "textarea") return;
        let state = textState.get(node);
        // Another script may have replaced a message after the first translation.
        if (!state || (node.data !== state.output && node.data !== state.source)) {
            state = { source: node.data, output: node.data };
            textState.set(node, state);
        }
        const source = state.source;
        const value = node.parentElement.childElementCount === 0 ? boundValue(node.parentElement, source) : translated(source);
        const output = value === source ? source :
            (source.match(/^\s*/u)?.[0] || "") + value + (source.match(/\s*$/u)?.[0] || "");
        state.output = output;
        if (node.data !== output) node.data = output;
    }

    function elementAttributes(element) {
        if (ignored(element)) return;
        let states = attributeState.get(element);
        if (!states) { states = new Map(); attributeState.set(element, states); }
        const names = [...attributes];
        if (element.localName === "meta") {
            const name = element.getAttribute("name") || element.getAttribute("property");
            if (["description", "og:title", "og:description", "twitter:title", "twitter:description"].includes(name)) names.push("content");
        }
        for (const name of names) {
            const current = element.getAttribute(name);
            if (current == null) continue;
            let state = states.get(name);
            if (!state || (current !== state.output && current !== state.source)) {
                state = { source: current, output: current }; states.set(name, state);
            }
            state.output = boundValue(element, state.source, name);
            if (current !== state.output) element.setAttribute(name, state.output);
        }
    }

    function render(root = document) {
        if (root.nodeType === Node.TEXT_NODE) { textNode(root); return; }
        if (root.nodeType === Node.ELEMENT_NODE && ignored(root)) return;
        if (root.nodeType === Node.ELEMENT_NODE) elementAttributes(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                if (node.nodeType === Node.ELEMENT_NODE) return ignored(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.nodeType === Node.TEXT_NODE) textNode(node); else elementAttributes(node);
        }
    }

    function observe() {
        if (observing || !observer) return;
        observer.observe(document.documentElement, {
            subtree: true, childList: true, characterData: true, attributes: true,
            attributeFilter: [...attributes, "content"]
        });
        observing = true;
    }
    function withoutObservation(action) {
        observer?.disconnect(); observing = false;
        try { action(); } finally { observe(); }
    }

    // Compatible with the booking/chat/read-more integration in the testing ZIP.
    window.micrositeLanguage = {
        message(group, source) { return groupMessage(group, String(source ?? "")); },
        setMessage(element, group, source) {
            if (!element) return;
            source = String(source ?? "");
            element.dataset.messageGroup = group;
            element.dataset.messageSource = source;
            withoutObservation(() => updateMessage(element));
        },
        selectLanguage: language => selectLanguage(language)
    };

    function updateMessage(element) {
        if (element.closest("[translate='no'],.notranslate,[data-i18n-ignore],[contenteditable='true']")) return;
        const source = element.dataset.messageSource || "";
        const output = groupMessage(element.dataset.messageGroup || "", source);
        if (element.textContent !== output) element.textContent = output;
        if (element.firstChild?.nodeType === Node.TEXT_NODE) {
            textState.set(element.firstChild, { source, output });
        }
    }

    class CatalogVersionError extends Error { }

    async function getJson(url, expectedHash = null) {
        const requestUrl = new URL(url, location.href);
        // A manifest must always be fresh. The two catalog hashes are independent,
        // so a doctor-content change does not invalidate unchanged UI translations.
        if (expectedHash) requestUrl.searchParams.set("v", expectedHash);

        async function read(cacheMode) {
            const response = await fetch(requestUrl.href, { cache: cacheMode, credentials: "omit" });
            if (!response.ok) {
                if (expectedHash && (response.status === 409 || response.status === 404))
                    throw new CatalogVersionError("Language catalog changed or is not available.");
                throw new Error(`Language file returned ${response.status}: ${requestUrl.href}`);
            }
            return response.arrayBuffer();
        }

        let bytes = await read(expectedHash ? "default" : "no-store");
        if (expectedHash) {
            const hash = async value => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", value)),
                b => b.toString(16).padStart(2, "0")).join("");
            if (await hash(bytes) !== expectedHash) {
                // Defend against a bad cached response from an old deployment/intermediary.
                // Bypass the cache once; never render bytes for a different version.
                bytes = await read("reload");
                if (await hash(bytes) !== expectedHash)
                    throw new CatalogVersionError("Language catalog checksum does not match its version.");
            }
        }
        return JSON.parse(new TextDecoder().decode(bytes));
    }
    function validManifest(value) {
        const pageId = config.micrositeId ?? document.body?.dataset?.micrositeid;
        if (value?.schemaVersion !== 2 || !value.languages?.en ||
            (pageId && /^\d+$/.test(String(pageId)) && String(value.micrositeId) !== String(pageId)))
            throw new Error("Language manifest is missing or belongs to another microsite.");
        return value;
    }
    const ready = (code, record) => record?.status === "ready" && record.sourceHash === manifest?.sourceHash &&
        /^[a-f0-9]{64}$/u.test(record.uiHash || "") && /^[a-f0-9]{64}$/u.test(record.doctorHash || "");
    function catalogs(language, record) {
        if (!/^[a-z]{2,3}(?:-[A-Za-z0-9]+)*$/u.test(language) || !ready(language, record))
            return Promise.reject(new Error("Language is not ready"));
        const key = `${language}:${record.uiHash}:${record.doctorHash}`;
        if (!loaded.has(key)) {
            const base = config.catalogBaseUrl + (language === "en" ? "" : "drafts/");
            loaded.set(key, Promise.all([
                getJson(base + `locales/${language}.json`, record.uiHash),
                getJson(base + `content/doctor.${language}.json`, record.doctorHash)
            ]).then(([ui, doctor]) => ({ ...flatten(ui, "ui."), ...flatten(doctor, "doctor.") }))
                .catch(error => { loaded.delete(key); throw error; }));
        }
        return loaded.get(key);
    }

    async function selectLanguage(language, allowRefresh = true) {
        const version = ++requestNumber;
        const available = manifest?.languages || {};
        const requested = typeof language === "string" && Object.hasOwn(available, language) ? language : "en";
        requestedLanguage = requested;
        const record = available[requested];
        // Keep the page in English while the worker prepares a requested language.
        language = requested !== "en" && !ready(requested, record) ? "en" : requested;
        if (status) status.textContent = requested !== language ? "This language is being prepared." : "";
        try {
            let next = new Map();
            let nextEnglish = {}, nextTarget = {}, nextFacts = { ...facts };
            if (language !== "en") {
                [nextEnglish, nextTarget] = await Promise.all([
                    catalogs("en", manifest.languages.en), catalogs(language, record)
                ]);
                if (version !== requestNumber) return;
                for (const [key, original] of Object.entries(facts)) {
                    const path = "doctor.display_facts." + key;
                    if (typeof nextEnglish[path] === "string" && normalize(nextEnglish[path]) === normalize(original) && typeof nextTarget[path] === "string")
                        nextFacts[key] = nextTarget[path];
                }
                next = buildLookup(nextEnglish, nextTarget, facts, nextFacts);
            }
            if (version !== requestNumber) return;
            active = language; lookup = next; english = nextEnglish; target = nextTarget; displayFacts = nextFacts;
            withoutObservation(() => {
                render(document);
                // Only explicit system/UI messages participate; patient/chat text stays excluded.
                document.querySelectorAll("[data-message-source]").forEach(updateMessage);
            });
            document.documentElement.lang = language;
            document.documentElement.dir = manifest.languages[language]?.direction || "ltr";
            if (picker) picker.value = language;
            try { localStorage.setItem(storageKey, requested); } catch { /* storage may be blocked */ }
            const url = new URL(location.href);
            if (url.searchParams.has("lang")) {
                url.searchParams.set("lang", requested);
                history.replaceState(history.state, "", url);
            }
            document.dispatchEvent(new Event("site-language-change"));
            window.DigiDrReadMore?.init();
        } catch (error) {
            if (version !== requestNumber) return;
            if (allowRefresh && error instanceof CatalogVersionError) {
                // A flat file can be updated between reading the manifest and fetching it.
                // Refresh the manifest and retry once, without enqueuing translation work.
                try {
                    const next = validManifest(await getJson(config.manifestUrl));
                    if (version !== requestNumber) return;
                    if (JSON.stringify(next) !== JSON.stringify(manifest)) {
                        manifest = next;
                        preparePicker();
                        await selectLanguage(requested, false);
                        scheduleManifestRefresh(true);
                        return;
                    }
                } catch { /* Keep the last successfully rendered language. */ }
                if (version !== requestNumber) return;
            }
            if (picker) picker.value = active;
            if (status) status.textContent = "Could not load this language. Please try again.";
            console.warn("DigiDr language load failed", error);
        }
    }

    function preparePicker() {
        picker = document.getElementById("siteLanguage");
        if (!picker) {
            const root = document.createElement("div");
            root.className = "language-picker";
            root.setAttribute("data-i18n-ignore", "");
            const label = document.createElement("label");
            label.htmlFor = "siteLanguage"; label.textContent = "Website language ";
            picker = document.createElement("select"); picker.id = "siteLanguage";
            root.append(label, picker);
            const host = document.querySelector("header nav, header, body");
            host?.prepend(root);
        }
        picker.hidden = false;
        picker.setAttribute("aria-label", "Website language");
        picker.setAttribute("translate", "no");
        status = document.getElementById("languageStatus");
        if (!status) {
            status = document.createElement("span"); status.id = "languageStatus";
            picker.insertAdjacentElement("afterend", status);
        }
        status.setAttribute("role", "status");
        status.setAttribute("data-i18n-ignore", "");
        const options = [];
        for (const [code, value] of Object.entries(manifest.languages || {})) {
            const option = document.createElement("option");
            option.value = code; option.lang = code;
            option.textContent = value.label || code;
            option.disabled = code !== "en" && !ready(code, value);
            if (option.disabled) option.textContent += " (preparing)";
            options.push(option);
        }
        picker.replaceChildren(...options);
        picker.value = Object.hasOwn(manifest.languages, active) ? active : "en";
    }

    // Bounded polling for newly selected languages that the background worker is preparing.
    // Never starts translation, and stops once all entries are ready.
    let manifestChecks = 0;
    let manifestRefreshScheduled = false;
    function scheduleManifestRefresh(reset = false) {
        if (manifestRefreshScheduled || !manifest ||
            !Object.values(manifest.languages).some(x => x.status !== "ready")) return;
        if (reset) manifestChecks = 0;
        if (manifestChecks >= 6) return;
        manifestRefreshScheduled = true;
        setTimeout(async () => {
            manifestChecks++;
            try {
                const next = validManifest(await getJson(config.manifestUrl));
                if (JSON.stringify(next) !== JSON.stringify(manifest)) {
                    manifest = next;
                    preparePicker();
                    await selectLanguage(requestedLanguage, false);
                }
            } catch { /* Keep the last successful language and retry within the existing limit. */ }
            finally {
                manifestRefreshScheduled = false;
                scheduleManifestRefresh();
            }
        }, 10000);
    }

    async function init() {
        try {
            facts = { ...document.getElementById("siteLanguageFacts")?.dataset };
            manifest = validManifest(await getJson(config.manifestUrl));
            preparePicker();
            picker.addEventListener("change", () => selectLanguage(picker.value));
            observer = new MutationObserver(records => {
                if (active === "en") return;
                withoutObservation(() => {
                    for (const record of records) {
                        if (record.type === "characterData") textNode(record.target);
                        else if (record.type === "attributes") elementAttributes(record.target);
                        else for (const node of record.addedNodes) if (node.isConnected) render(node);
                    }
                });
            });
            observe();
            let saved = "en";
            try { saved = localStorage.getItem(storageKey) || "en"; } catch { /* optional */ }
            const requested = new URLSearchParams(location.search).get("lang") || saved;
            await selectLanguage(requested);
            scheduleManifestRefresh(true);
        } catch (error) {
            console.warn("DigiDr translation manifest is unavailable; keeping the source page.", error);
            const existing = document.getElementById("siteLanguage");
            if (existing) {
                const en = document.createElement("option"); en.value = "en"; en.textContent = "English";
                existing.replaceChildren(en); existing.value = "en";
            }
        }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
    else init();
})();
~~~

</details>

### Attribution asset

<details>
<summary><code>assets/google-translate-attribution.svg</code></summary>

<!-- module-file: assets/google-translate-attribution.svg -->
~~~xml
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg width="176px" height="16px" viewBox="0 0 176 16" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:sketch="http://www.bohemiancoding.com/sketch/ns">
    <!-- Generator: Sketch 3.3.3 (12081) - http://www.bohemiancoding.com/sketch -->
    <title>Imported Layers + powered by</title>
    <desc>Created with Sketch.</desc>
    <defs></defs>
    <g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" sketch:type="MSPage">
        <g id="Imported-Layers-+-powered-by" sketch:type="MSLayerGroup">
            <g id="Imported-Layers" transform="translate(67.000000, 0.127273)" sketch:type="MSShapeGroup">
                <path d="M62.7893333,4.66666667 C62.0506667,4.66666667 61.0226667,5.18866667 60.7326667,6 L60.6746667,6 L60.6746667,4.77533333 L59.4,4.77533333 L59.4,11.8726667 L60.7326667,11.8726667 L60.7326667,8.05666667 C60.7326667,6.75266667 61.66,5.98533333 62.572,5.98533333 C62.862,5.98533333 63.094,6.014 63.282,6.08666667 L63.7893333,4.84133333 C63.514,4.72533333 63.224,4.66666667 62.7893333,4.66666667" id="Fill-1" fill="#757575"></path>
                <path d="M86.8006667,1.33333333 L88.1333333,1.33333333 L88.1333333,11.8726667 L86.8006667,11.8726667 L86.8006667,1.33333333 Z" id="Fill-2" fill="#757575"></path>
                <path d="M82.658,4.66666667 C81.2246667,4.66666667 79.8913333,5.46733333 79.8913333,6.71733333 C79.8913333,7.926 81.1,8.47333333 81.732,8.628 L83.164,8.96533333 C83.8946667,9.148 84.146,9.52733333 84.146,9.87866667 C84.146,10.454 83.5286667,10.8306667 82.728,10.8306667 C81.8993333,10.8306667 81.184,10.4266667 80.8193333,9.53733333 L79.6666667,10.0153333 C80.074,11.016 81.0566667,12 82.7146667,12 C84.33,12 85.4666667,11.0586667 85.4666667,9.83666667 C85.4666667,8.99333333 84.892,8.15066667 83.5286667,7.82733333 L82.1253333,7.504 C81.5773333,7.378 81.2126667,7.13933333 81.2126667,6.70333333 C81.2126667,6.14133333 81.8853333,5.836 82.616,5.836 C83.29,5.836 83.9633333,6.10333333 84.2306667,6.74933333 L85.354,6.286 C84.9326667,5.232 83.852,4.66666667 82.658,4.66666667" id="Fill-3" fill="#757575"></path>
                <path d="M92.5786667,10.8013333 C91.904,10.8013333 91.0713333,10.454 91.0713333,9.724 C91.0713333,9.092 91.6793333,8.40133333 93.042,8.40133333 C94.138,8.40133333 94.6666667,8.81066667 94.6666667,8.81066667 C94.6666667,9.93466667 93.604,10.8013333 92.5786667,10.8013333 M92.8593333,4.66666667 C91.1313333,4.66666667 90.158,5.67266667 89.9186667,6.30466667 L91.0986667,6.81066667 C91.338,6.16466667 92.1706667,5.86466667 92.8873333,5.86466667 C93.8566667,5.86466667 94.6666667,6.46666667 94.6666667,7.558 L94.6666667,7.75533333 C94.3993333,7.60066667 93.7446667,7.33333333 92.8173333,7.33333333 C91.202,7.33333333 89.7013333,8.13666667 89.7013333,9.696 C89.7013333,11.1286667 90.9626667,12 92.3673333,12 C93.548,12 94.2306667,11.364 94.6106667,10.788 L94.6666667,10.788 L94.6666667,11.8726667 L95.922,11.8726667 L95.922,7.61666667 C95.922,5.678 94.5453333,4.66666667 92.8593333,4.66666667" id="Fill-4" fill="#757575"></path>
                <path d="M67.3226667,10.8013333 C66.6486667,10.8013333 65.8153333,10.454 65.8153333,9.724 C65.8153333,9.092 66.424,8.40133333 67.7866667,8.40133333 C68.882,8.40133333 69.4113333,8.81066667 69.4113333,8.81066667 C69.4113333,9.93466667 68.3486667,10.8013333 67.3226667,10.8013333 M67.604,4.66666667 C65.876,4.66666667 64.902,5.67266667 64.6633333,6.30466667 L65.8433333,6.81066667 C66.0826667,6.16466667 66.9153333,5.86466667 67.632,5.86466667 C68.6013333,5.86466667 69.4113333,6.46666667 69.4113333,7.558 L69.4113333,7.75533333 C69.144,7.60066667 68.4886667,7.33333333 67.5613333,7.33333333 C65.946,7.33333333 64.446,8.13666667 64.446,9.696 C64.446,11.1286667 65.7073333,12 67.112,12 C68.292,12 68.9753333,11.364 69.3546667,10.788 L69.4113333,10.788 L69.4113333,11.8726667 L70.6666667,11.8726667 L70.6666667,7.61666667 C70.6666667,5.678 69.29,4.66666667 67.604,4.66666667" id="Fill-5" fill="#757575"></path>
                <path d="M103.398,7.496 C103.654667,6.49266667 104.425333,5.86466667 105.396,5.86466667 C106.894,5.86466667 107.407333,6.9 107.45,7.496 L103.398,7.496 M105.424,4.66666667 C103.37,4.66666667 102,6.38 102,8.33333333 C102,10.4126667 103.426667,12 105.566667,12 C107.179333,12 108.206667,11.1006667 108.62,10.1173333 L107.45,9.64 C107.079333,10.5113333 106.308667,10.8013333 105.538,10.8013333 C104.454,10.8013333 103.384,10.0333333 103.312667,8.58 L108.834,8.58 C108.834,8.58 108.848667,8.43133333 108.848667,8.33333333 C108.848667,6.11333333 107.507333,4.66666667 105.424,4.66666667" id="Fill-6" fill="#757575"></path>
                <path d="M75.778,4.66666667 C74.8073333,4.66666667 73.9093333,5.23133333 73.5326667,5.88266667 L73.4746667,5.88266667 L73.4746667,4.77533333 L72.2,4.77533333 L72.2,11.8726667 L73.5326667,11.8726667 L73.5326667,8.07 C73.5326667,6.984 74.2426667,5.88266667 75.4013333,5.88266667 C76.4153333,5.88266667 77.154,6.37533333 77.154,7.85266667 L77.154,11.8726667 L78.4866667,11.8726667 L78.4866667,7.65066667 C78.4866667,5.898 77.5886667,4.66666667 75.778,4.66666667" id="Fill-7" fill="#757575"></path>
                <path d="M99.3993333,2.66666667 L98.0666667,2.66666667 L98.0666667,4.77533333 L96.8206667,4.77533333 L96.8206667,6.00266667 L98.0666667,6.00266667 L98.0666667,9.726 C98.0666667,11.1746667 98.8633333,12 100.355333,12 C100.804,12 101.122667,11.942 101.427333,11.812 L100.964,10.6673333 C100.775333,10.754 100.601333,10.7833333 100.355333,10.7833333 C99.7326667,10.7833333 99.3993333,10.4213333 99.3993333,9.624 L99.3993333,6.00266667 L101.137333,6.00266667 L101.137333,4.77533333 L99.3993333,4.77533333 L99.3993333,2.66666667" id="Fill-8" fill="#757575"></path>
                <path d="M58.95,1.33333333 L51.7333333,1.33333333 L51.7333333,2.7 L54.6666667,2.7 L54.6666667,11.8666667 L56.0166667,11.8666667 L56.0166667,2.7 L58.95,2.7 L58.95,1.33333333" id="Fill-9" fill="#757575"></path>
                <path d="M6.16,5.45866667 L6.16,7.09733333 L10.082,7.09733333 C9.96466667,8.01933333 9.65733333,8.69266667 9.18933333,9.16066667 C8.618,9.73133333 7.72533333,10.3606667 6.16,10.3606667 C3.74466667,10.3606667 1.85733333,8.41466667 1.85733333,6 C1.85733333,3.58533333 3.74466667,1.63933333 6.16,1.63933333 C7.462,1.63933333 8.41333333,2.15133333 9.116,2.81 L10.272,1.65333333 C9.29133333,0.717333333 7.98933333,0 6.16,0 C2.85266667,0 0.072,2.69266667 0.072,6 C0.072,9.30733333 2.85266667,12 6.16,12 C7.94466667,12 9.29133333,11.4146667 10.3453333,10.3173333 C11.428,9.234 11.7646667,7.712 11.7646667,6.48266667 C11.7646667,6.10266667 11.7353333,5.75133333 11.6766667,5.45866667 L6.16,5.45866667" id="Fill-10" fill="#4285F4"></path>
                <path d="M16.6666667,4.12733333 C14.5253333,4.12733333 12.7793333,5.756 12.7793333,8 C12.7793333,10.2293333 14.5253333,11.8726667 16.6666667,11.8726667 C18.8086667,11.8726667 20.554,10.2293333 20.554,8 C20.554,5.756 18.8086667,4.12733333 16.6666667,4.12733333 L16.6666667,4.12733333 Z M16.6666667,10.3466667 C15.4933333,10.3466667 14.4806667,9.37866667 14.4806667,8 C14.4806667,6.60666667 15.4933333,5.65266667 16.6666667,5.65266667 C17.84,5.65266667 18.8526667,6.60666667 18.8526667,8 C18.8526667,9.37866667 17.84,10.3466667 16.6666667,10.3466667 L16.6666667,10.3466667 Z" id="Fill-11" fill="#EB4335"></path>
                <path d="M35.72,4.99333333 L35.6613333,4.99333333 C35.2793333,4.538 34.546,4.12733333 33.622,4.12733333 C31.686,4.12733333 30,5.814 30,8 C30,10.1706667 31.686,11.8726667 33.622,11.8726667 C34.546,11.8726667 35.2793333,11.462 35.6613333,10.9926667 L35.72,10.9926667 L35.72,11.534 C35.72,13.0153333 34.928,13.8073333 33.6513333,13.8073333 C32.61,13.8073333 31.9646667,13.0593333 31.7006667,12.4286667 L30.2193333,13.0446667 C30.6446667,14.0713333 31.774,15.3333333 33.6513333,15.3333333 C35.6466667,15.3333333 37.3333333,14.16 37.3333333,11.2993333 L37.3333333,4.32666667 L35.72,4.32666667 L35.72,4.99333333 L35.72,4.99333333 Z M33.7693333,10.3466667 C32.596,10.3466667 31.702,9.34933333 31.702,8 C31.702,6.636 32.596,5.65266667 33.7693333,5.65266667 C34.9286667,5.65266667 35.8373333,6.65066667 35.8373333,8.01466667 C35.8373333,9.364 34.9286667,10.3466667 33.7693333,10.3466667 L33.7693333,10.3466667 Z" id="Fill-12" fill="#4285F4"></path>
                <path d="M25.3333333,4.12733333 C23.192,4.12733333 21.446,5.756 21.446,8 C21.446,10.2293333 23.192,11.8726667 25.3333333,11.8726667 C27.4753333,11.8726667 29.2206667,10.2293333 29.2206667,8 C29.2206667,5.756 27.4753333,4.12733333 25.3333333,4.12733333 L25.3333333,4.12733333 Z M25.3333333,10.3466667 C24.16,10.3466667 23.148,9.37866667 23.148,8 C23.148,6.60666667 24.16,5.65266667 25.3333333,5.65266667 C26.5066667,5.65266667 27.5193333,6.60666667 27.5193333,8 C27.5193333,9.37866667 26.5066667,10.3466667 25.3333333,10.3466667 L25.3333333,10.3466667 Z" id="Fill-13" fill="#FBBC05"></path>
                <path d="M38.6666667,0.16 L40.34,0.16 L40.34,11.8726667 L38.6666667,11.8726667 L38.6666667,0.16 Z" id="Fill-14" fill="#34A853"></path>
                <path d="M45.51,10.3466667 C44.6446667,10.3466667 44.0286667,9.95133333 43.632,9.174 L48.81,7.032 L48.634,6.592 C48.3113333,5.72666667 47.3286667,4.12733333 45.3193333,4.12733333 C43.324,4.12733333 41.6666667,5.69733333 41.6666667,8 C41.6666667,10.1713333 43.3093333,11.8726667 45.51,11.8726667 C47.2846667,11.8726667 48.3113333,10.7873333 48.7366667,10.156 L47.4166667,9.276 C46.9766667,9.922 46.3753333,10.3466667 45.51,10.3466667 L45.51,10.3466667 Z M45.384,5.57866667 C46.0726667,5.57866667 46.656,5.92933333 46.8506667,6.43266667 L43.3533333,7.88266667 C43.3533333,6.25 44.508,5.57866667 45.384,5.57866667 L45.384,5.57866667 Z" id="Fill-15" fill="#EB4335"></path>
            </g>
            <text id="powered-by" opacity="0.54" sketch:type="MSTextLayer" font-family="Roboto" font-size="12" font-weight="normal" fill="#000000">
                <tspan x="0" y="12">powered by</tspan>
            </text>
        </g>
    </g>
</svg>
~~~

</details>
