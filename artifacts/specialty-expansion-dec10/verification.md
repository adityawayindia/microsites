# Verification evidence

10 December 2026

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| Header and rail | Passed | Resizing, a long doctor name, keyboard navigation and available/unavailable contact fields in every template | The appointment label wraps within its button on small phones. The rendered bounds of the words, the doctor’s name and the menu were checked at six widths in all 480 builds. Each new booking dialog also has an explicit accessible name. |
| Hero photography and readability | Passed | Pixel samples on the actual composited hero at 375 and 1440 pixels in both versions | Solid reading surfaces and a contrasting backing for the name, qualifications and statistics. The final sample waits for the font and image to settle. |
| Biography and services | Passed | Desktop and phone specimens and measured body weights. The 24 specialty integration fixtures expanded and collapsed a long biography with nested emphasis. | The 30 Anaesthesiology, Cardiothoracic Surgery and Unani introductions were rewritten to remove reference-doctor identities. Each standalone introduction matches its template fallback. A supplied introduction replaces the fallback. |
| Clinic contact | Passed | Widths of every containing panel and its individual contact card at six breakpoints | The contact layout is applied to the card that owns the heading and address. Full-width panes replace a collapsed nested grid. |
| Booking, consent and confirmation | Passed with simulated responses | Local records exercise required-field validation, appointment mode, date, time, consent, submission and receipt for 960 appointments | Existing DigiDr booking code reused. |
| Optional sections and integrations | Passed with simulated responses | Populated and unavailable gallery, FAQ, publications, YouTube and banner records. The 24 representative interaction fixtures also replaced the YouTube poster with a single player and checked analytics click events. | Empty collections follow their existing flags. |
| Chat and footer | Passed | Browser results include chat question and reply, dialog bounds, secondary pages and consistent footer links. | The site-wide footer is checked separately from any education widget’s internal footer. |
| Item 47 typography | Passed | 480 source and template measurements cover the responsive roles at the six audit widths and directly around the 480, 640, 768 and 1200 pixel type breakpoints. The tolerance is 0.01 CSS pixels. | Loaded CDN faces and fallback stacks are present. |
| Analytics delivery and live integrations | Deployment check | Event calls were exercised locally. Production analytics dashboards, actual external availability, delivery and third-party authentication need a deployed doctor account. | Local tests used controlled data. |

[Phone header measurements](mobile-header.csv) · [Profile copy checks](profile-copy.json) · [Responsive typography data](typography.csv.gz) · [Measured contact layouts](contact-layout.csv) · [Supplementary interaction results](specialty-interactions.json) · [Browser results](browser-checks.csv)

## Lowest sampled hero contrast

| Ratio | Design | Version | Viewport |
|---:|---|---|---:|
| 4.60:1 | microsite-general-surgery-16-male | base | 375 px |
| 4.60:1 | microsite-general-surgery-16-male | base | 1440 px |
| 4.60:1 | microsite-general-surgery-16-male | param | 375 px |

## Design acceptance

| Check | Evidence |
|---|---|
| D1 · Research and brief | Each specialty report identifies the references, composition, typography, palette and specialty imagery. |
| D2 · Structural comparison | Each report links a matched original hero, About and Services reference beside the new desktop and phone views. The per-design notes document the changes in placement and hierarchy. |
| D3 · Finish | The full-page views cover all six widths and each practice has individual booking and chat previews. |
| D4 · Patient access | A distinct curved portrait and full-width image identify the practice while the header and profile retain booking controls. |
| Motion preferences | All 480 builds define the animated entrance within the motion preference media query. Browser checks in every specialty verified that reduced motion leaves the heading visible and removes the entrance animation. [Motion results](motion.json) |
| D5 · Responsive composition | Each hero’s mobile reading order and per-design views are documented. Name, card and page boundaries were checked. |
| D6 · Page consistency | Paired style and artwork checks, secondary-page fixtures and footer comparisons connect each standalone site and rendered template. |
