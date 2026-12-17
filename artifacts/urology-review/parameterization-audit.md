# Urology parameterization audit after repairs

17 December 2026 · Codex · [Parameterization guide](../../parameterization.md) · [Results by site](parameterization-results.json)

All 21 unassigned templates passed the local checks. No unresolved template markers remained. Site 1 is assigned and was excluded. The static sites were unchanged.

## Corrections

- Fixed the invalid booking fragment in site 2’s llms.txt. Restored the specialty and booking lines for sites 3–12. All drafts link to the rendered profile root.

- Kept disabled hero controls and their keyboard tooltips fully opaque. The surface and icon indicate the disabled state.

- Bound specialty text in previews, footer text and image labels to the doctor record. Added alternative text for the homepage social image. Kept the required Urology structured data, Clarity tag and service icon.

- Added the practice name and page-specific descriptions to the legal previews. Updated the Back links to use the doctor’s profile route.

- Restored script order, deferred chatbot loading and placed the visitor counter last. The shared JavaScript files did not change.

## Local smoke tests

- 588 Mustache renders covered seven files per site under four data combinations. The audit checked the documented vocabulary, section pairs, loops, routes, assets and the required booking, counter and chatbot code.

- 672 Chrome checks covered Home, Myth Busters, Privacy Policy and Terms of Service at 1440 and 390 CSS pixels with complete, empty, partial and alternate records. Checks included metadata, structured data, analytics configuration, navigation, contact fallbacks and stray markers in rendered text and HTML.

- 105 media scenarios exercised video lists with zero, one, three, four and six entries, plus gallery, FAQ, consultation modes and biography expansion. 42 additional keyboard-focus checks verified the tooltip, disabled icon, doctor data and visitor count. Each template’s booking button and chatbot opened from the sample profile.

- Each site passed one online and one clinic booking with a simulated API. The checks covered available days, slot selection, consent blocking, a single multipart submission, a clinic test attachment, confirmation and analytics callbacks.

## Results by site

| Site | Renders | Chrome checks | Stray markers | Mock bookings | Audited files |
|---|---:|---:|---:|---:|---|
| 2 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-2-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-2-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-2-male-param/index.html#L576) · [Draft](../../Urologist%20%2822%29/microsite-urology-2-male-param/llms.txt#L12) |
| 3 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-3-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-3-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-3-male-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-3-male-param/llms.txt#L12) |
| 4 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-4-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-4-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-4-male-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-4-male-param/llms.txt#L12) |
| 5 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-5-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-5-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-5-male-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-5-male-param/llms.txt#L12) |
| 6 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-6-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-6-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-6-male-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-6-male-param/llms.txt#L12) |
| 7 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-7-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-7-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-7-male-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-7-male-param/llms.txt#L12) |
| 8 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-8-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-8-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-8-male-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-8-male-param/llms.txt#L12) |
| 9 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-9-female-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-9-female-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-9-female-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-9-female-param/llms.txt#L12) |
| 10 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-10-female-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-10-female-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-10-female-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-10-female-param/llms.txt#L12) |
| 11 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-11-female-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-11-female-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-11-female-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-11-female-param/llms.txt#L12) |
| 12 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-12-female-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-12-female-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-12-female-param/index.html#L564) · [Draft](../../Urologist%20%2822%29/microsite-urology-12-female-param/llms.txt#L12) |
| 13 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-13-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-13-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-13-male-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-13-male-param/llms.txt#L12) |
| 14 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-14-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-14-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-14-male-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-14-male-param/llms.txt#L12) |
| 15 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-15-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-15-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-15-male-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-15-male-param/llms.txt#L12) |
| 16 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-16-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-16-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-16-male-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-16-male-param/llms.txt#L12) |
| 17 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-17-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-17-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-17-male-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-17-male-param/llms.txt#L12) |
| 18 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-18-male-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-18-male-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-18-male-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-18-male-param/llms.txt#L12) |
| 19 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-19-female-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-19-female-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-19-female-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-19-female-param/llms.txt#L12) |
| 20 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-20-female-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-20-female-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-20-female-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-20-female-param/llms.txt#L12) |
| 21 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-21-female-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-21-female-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-21-female-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-21-female-param/llms.txt#L12) |
| 22 | 28 | 32 | 0 | 2/2 | [Home](../../Urologist%20%2822%29/microsite-urology-22-female-param/index.html#L11) · [Styles](../../Urologist%20%2822%29/microsite-urology-22-female-param/styles/style.css#L1628) · [Scripts](../../Urologist%20%2822%29/microsite-urology-22-female-param/index.html#L601) · [Draft](../../Urologist%20%2822%29/microsite-urology-22-female-param/llms.txt#L12) |

## Limits

These checks used local templates, sample records, local copies of static assets and mock API responses. Production storage, a real booking and email delivery remain unverified. No appointment was placed with a practice.
