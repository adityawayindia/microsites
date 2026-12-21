# Gynaecology template and contrast audit

21 December 2026 · Unassigned sites 1–21 · Assigned site 22 excluded

**Historical audit.** [Corrections and passing recheck](recheck.md). The findings below describe the earlier versions. This was a read-only review of the microsites. [Contrast samples](contrast.csv) list the foreground, background, viewport and ratio for each confirmed text issue.

## Template results

- Reviewed 84 HTML templates and 63 search and discovery files. Checked 163 distinct field and section names against parameterization.md, including its spelling exceptions, flag conventions and numbered step ranges. Parsed and rendered the templates with Mustache. No unknown names or unresolved tags were detected.
- Checked 399 Chrome page states. Every practice had four pages at 1440 and 390 px with populated and empty records plus three partial home-page records. Inspected visible text and serialized markup, including metadata, attributes and structured data. The raw double-brace search matched 227 states where nested JSON objects finished together. All of those endings parsed as valid JSON. Reformatting the JSON for the scan left zero hits. The slug examples in JavaScript comments and the visitor counter's JavaScript interpolation are not live template fields.
- Exercised missing and partial credentials, addresses, disabled appointments, mixed gallery and FAQ records and media lists. The booking mode cases used both options, either option alone, neither, and an incomplete response with an initial count of one.
- **Consent routes fail §6.** The home and Myth Busters dialogs in every template contain privacy-policy.html and terms-of-service.html. That makes 84 links across 42 files. Use /{{slug}}/privacy-policy and /{{slug}}/terms-of-service for the parameterized dialogs. The static pages keep their file links.
- **Renderer dependency.** With the local Mustache renderer, the Physician JSON-LD image URL retained HTML-encoded slashes on 21 sites. This concerns the serialized URL, not an unresolved tag. The template uses the documented profile field. Check the production renderer’s JSON escaping before deployment. The separate social-preview image was correct in the HTML.

## Contrast and visibility

The project threshold is **4.5:1**. Ratios in the table are the lowest confirmed values for the indicated text. A dash means no confirmed failure in that column. The consent column is for the enabled button. [Screenshot of the disabled button](1consent.png) shows a separate muted state of approximately 1.25:1, excluded from the active-control count.

|Site|Stray fields|Bad links|Philosophy caption|Credentials|Services label|Visit headings|Chat badge|Enabled consent|
|---:|---:|---:|---|---:|---:|---:|---:|---:|
|1|0|4|Covered|—|—|—|3.34|7.04|
|2|0|4|Covered|1.18|—|—|3.34|6.69|
|3|0|4|Covered|—|—|—|3.34|6.87|
|4|0|4|Covered|—|—|—|3.34|7.49|
|5|0|4|Covered|—|—|—|3.34|7.14|
|6|0|4|Covered|1.17|—|—|3.34|7.39|
|7|0|4|Covered|—|—|—|3.34|6.68|
|8|0|4|Covered|—|—|—|3.34|7.82|
|9|0|4|Covered|—|—|—|3.34|7.30|
|10|0|4|Covered|—|—|—|3.34|8.02|
|11|0|4|Covered|—|—|—|3.34|7.41|
|12|0|4|Covered|—|—|—|3.34|7.48|
|13|0|4|Covered|—|—|—|3.34|7.08|
|14|0|4|Covered|—|—|—|3.34|8.24|
|15|0|4|Covered|—|4.05|—|3.34|6.83|
|16|0|4|Covered|—|—|—|3.34|7.19|
|17|0|4|Covered|—|—|—|3.34|7.43|
|18|0|4|Covered|—|3.94|—|3.34|6.53|
|19|0|4|No caption|—|—|—|3.34|7.70|
|20|0|4|Covered|—|—|—|3.34|6.93|
|21|0|4|No caption|—|—|1.04|3.34|8.24|

- **All 21.** White digits on the red chat badge (#FF4757) measure 3.34:1. Darkening the badge to #B91C39 would retain the white number and exceed 4.5:1.
- **Sites 1–18 and 20.** The [Care Philosophy caption area](1caption375.png) shows only the photo. At 375, 768 and 1440 px the photo painted above the caption at its centre. Give the caption its own stacking position on a solid plate or place it outside the absolutely positioned image. Sites 19 and 21 use different content.
- **[Site 2](2credentials1440.png) and [site 6](6credentials1440.png).** Qualification and registration values retain dark text on dark desktop glass. Make the nested values inherit the white label colour.
- **[Site 15](15label1440.png) and [site 18](18label375.png).** Use the darker heading colour for the Services label on warm gradients.
- **[Site 21](21visit375.png).** The three first-visit headings and their icons are nearly invisible. The headings are white on #FEF9F7. Use the dark text colour of the adjacent descriptions.

## Method and limits

Local Chrome checked the home pages in both variants at 375, 768 and 1440 px. The secondary template pages were sampled at 390 and 1440 px. Used axe-core 4.10.3 on the home page and About content, plus computed text colours and background samples with text paint suppressed. The focused checks included an expanded biography with simulated nested markup, lists, emphasis, hover and focus, the booking form, consent notice and chat. Biography links measured at least 5.93:1 in the tested hover and focus states. The enabled consent label measured at least 6.53:1.

The static sample and rendered sample used the same local assets. Some automatic samples intersected a sticky header, a floating button or the phone country selector instead of the text background. Those samples were excluded from the confirmed ratios. The caption obstruction was verified separately by hit testing. This is a sample-based screen review with simulated records and appointment responses. Production storage, live analytics delivery, physical devices and the production rendering service were not tested.
