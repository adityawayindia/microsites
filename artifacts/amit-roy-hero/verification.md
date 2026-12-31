# Amit Roy hero · 30 December 2026

The public [nephrology profile](https://digidr.app/amit-roy) now pairs an arched portrait with a serif name and a single set of qualifications on a deep plum surface. The existing room photograph, a custom line drawing of the kidneys and fine curves connect the portrait to the specialty. A mint action follows the credentials on wide displays and the name on phones. The statistics and social links occupy a continuous light strip below the profile. The specialty pill moves to the foot of the portrait on phones. No doctor details or availability settings changed.

The [earlier review](../amit-roy-visuals/verification.md) covers the rest of the page, the Nephrology 22 comparison and desktop and phone references reviewed on 30 December 2026. [Apple Healthcare](https://www.apple.com/healthcare/) informed the face-first cropping, [Apple Health](https://www.apple.com/health/) the change in relationship between the label and portrait on phones, and [Linear](https://linear.app/) the placement of a contrasting action on a dark background. Compared with the [previous live hero](../amit-roy-deploy-20261230/home-1440.jpg), the portrait now rises directly from the facts strip and there are no separate credential or statistics cards.

## Checks

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| Public site | Pass | [Live Chrome measurements](live.json), [desktop](live1440.jpg), [1024](live1024.jpg), [768](live768.jpg), [375](live375.jpg), [320](live320.jpg) | Verified HTTP 200 for the home page and stylesheet version 4a9e2c4b02. Services reached the correct section. |
| Responsive preview | Pass | [96 checks](measurements.json) across 24 widths per profile, including 667 by 375 landscape and [1900](roy1900.jpg) | Standalone, public data with local changes, synthetic booking-enabled and long-name profiles had no measured horizontal overflow or collisions between the tested hero blocks. The label sits above the mobile frame edge. |
| Typography and colour | Pass | [Stylesheet](../../LIVE%20MICROSITES/amit-roy/styles/nephrology-edition.css) and recorded Chrome font faces | DM Serif Display, DM Sans, Manrope and Font Awesome loaded. Details use 600 weight. Desktop and mobile kicker contrast ratios are 9.89 and 13.29 to 1. Action contrast is 13.51 to 1. |
| Booking | Conditional | [Local enabled preview](book375.jpg) and [public page](live375.jpg) | Tested opening the dialog using synthetic availability. Live availability remains disabled. No appointment was submitted. |
| Deployment | Pass | [Before](before.json) and [after](after.json) | Updated only the home template and stylesheet with generation guards. Their checksums matched the local files. Source and parameterized versions share the styling. |

Browser testing used desktop Chrome with responsive viewports. Physical devices, Safari and a real booking submission were outside this check.
