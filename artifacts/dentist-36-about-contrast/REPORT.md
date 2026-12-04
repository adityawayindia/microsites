# Dentist 36 About contrast regression

Verified 4 December 2026 on source and rendered parameterized pages.

The original dark About panel explicitly coloured only h2, p and span elements white. Its container still inherited dark body text, so direct text nodes and nested div/list content could render dark on dark. A single-paragraph fixture did not expose this. The browser regression reproduced the failure using the committed original stylesheet and a trusted test fixture containing direct text, nested wrappers, paragraphs, emphasis, lists, a link and exported colour/background styles. Lowest original contrast: 1.01:1.

The panel now sets white foreground at the container level. Biography-only overrides normalize nested text and background colours, including ordinary inline publisher styles; links and their descendants remain underlined light blue. This does not change Mustache escaping, accept untrusted HTML, alter field values or change the publishing contract. Test rich markup was inserted only into the browser fixture. No global colour reset was added.

Source and parameterized checks passed at 375, 768 and 1440px in collapsed and expanded Read More states, including middle and last paragraphs and link hover/focus. Body text is white on #162b64 (13.43:1); links and Read More use #d3eaff (10.86:1). All measured pairings exceed 4.5:1. Focused axe A/AA scans found zero violations. Both browser runs reported no errors or failed requests. Expanded-panel screenshots and computed text-node colour measurements accompany this report.

verification.md item 44a now requires computed text-node contrast and visual checks for populated, nested and expanded dynamic content. parameterization.md adds an owning-surface colour rule and an explicit About conversion checklist item. Both preserve the existing escaping/sanitization contract and require checks on source and rendered templates.

Run the regression with:

    node scripts/dentist-35-38/about-contrast-qa.cjs 36 base about-contrast
    node scripts/dentist-35-38/about-contrast-qa.cjs 36 param about-contrast

The baseline reproduction uses the pre-fix commit af40845a so it remains reproducible after this fix is committed. The fixed-state checks validate the current files.
