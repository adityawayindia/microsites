# Dr. Rohan Madan · General Physician 22

12 December 2026 · [Original desktop](before1440.jpg) · [Original phone](before375.jpg)

## Brief for the redesign

A clinical observatory. Help patients looking for general medical care identify the doctor, read the credentials and choose a visit. Centre the circular portrait in concentric glass rings with a cyan heart. Put the credentials to the left and a vertical set of readings to the right. On a phone keep the circular focal point. An illuminated service matrix precedes a panoramic consultation photo with a floating note. Compared with this doctor's original page, these are changes to the hero and at least two supporting sections. Space Grotesk gives the name its character and Inter carries the clinical details. Use #072438 for reading, #c5f6fa for separation, #035971 for emphasis and #006488 for actions.

## Desktop and mobile references viewed on 12 December 2026

- [spline.design](https://spline.design/) inspired the use of a luminous subject separated from minimal navigation on a dark field.
- [www.apple.com](https://www.apple.com/) inspired the use of one object isolated above supporting information and centred at narrow sizes.

## Visual review · Lagoon & midnight

[Review all designs](../index.html) · [Original](before1440.jpg) · [Source](base-index1440.jpg) · [Rendered](param-index1440.jpg)

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| D1–D2 | Reviewed | Brief above and comparison below | Replaced the earlier profile composition |
| D3–D4 | Reviewed | [Desktop](base-index1440.jpg) and [template](param-index1440.jpg) | Kept the illustration clear of the fact stack and moved the facts below the portrait at tablet widths. |
| D5 | Reviewed | [Tablet](param-index768.jpg) and [phone](param-index375.jpg) | Dedicated responsive layout |
| D6 | Reviewed | Home and secondary captures below | Applied practice hues and font roles throughout |
| Runtime and data | Passed local checks | [Source](base-review.json) · [Rendered](param-review.json) · [CDN](fonts.json) | Matched artwork and behaviour in both versions |
| Interactions | Tested with fixtures | [Source](base-interactions.json) · [Template](param-interactions.json) | Preserved booking, consent and component hooks |

| Closest comparison | Structural change |
|---|---|
| Same doctor's previous version · Centred portrait over a photographed desktop with split facts | Circular portrait in illuminated rings with the profile in one column |
| Original support section one | Service cards grouped around a central introduction |
| Original support section two | Panorama with the story inset over its lower edge |

## Item 47 · Type in Chrome

The following computed sizes are in pixels. The body weight was 500. The measurement files include the corresponding values for both sites.

| Width | Doctor | Kicker | Section | Body | Disclaimer | FAQ | Header name |
|---|---|---|---|---|---|---|---|
| 375 | 37.62 | 12.825 | 26.505 | 15.39 | 11.97 | 17.955 | 13.68 |
| 768 | 47.0592 | 13.68 | 32.49 | 15.39 | 11.97 | 19.665 | 14.535 |
| 1440 | 61.56 | 13.68 | 32.49 | 15.39 | 11.97 | 19.665 | 15.39 |

The target sizes at 1440px are 61.56, 13.68, 32.49, 15.39, 11.97, 19.665 and 15.39 respectively. At 375px the targets are 37.62, 12.825, 26.505, 15.39, 11.97, 17.955 and 13.68. Selected WCAG ratios are 14.83 for ink on the page, 6.71 for brand on tint, 13.60 for ink on tint and 6.61 for white on the primary action.

## Evidence and limitations

| Page or state | Desktop | Tablet | Phone |
|---|---|---|---|
| index | [Source](base-index1440.jpg) · [Template](param-index1440.jpg) | [Source](base-index768.jpg) · [Template](param-index768.jpg) | [Source](base-index375.jpg) · [Template](param-index375.jpg) |
| myth-busters | [Source](base-myth-busters1440.jpg) · [Template](param-myth-busters1440.jpg) | [Source](base-myth-busters768.jpg) · [Template](param-myth-busters768.jpg) | [Source](base-myth-busters375.jpg) · [Template](param-myth-busters375.jpg) |
| privacy-policy | [Source](base-privacy-policy1440.jpg) · [Template](param-privacy-policy1440.jpg) | [Source](base-privacy-policy768.jpg) · [Template](param-privacy-policy768.jpg) | [Source](base-privacy-policy375.jpg) · [Template](param-privacy-policy375.jpg) |
| terms-of-service | [Source](base-terms-of-service1440.jpg) · [Template](param-terms-of-service1440.jpg) | [Source](base-terms-of-service768.jpg) · [Template](param-terms-of-service768.jpg) | [Source](base-terms-of-service375.jpg) · [Template](param-terms-of-service375.jpg) |
| booking | [Source](base-booking1440.jpg) · [Template](param-booking1440.jpg) | [Source](base-booking768.jpg) · [Template](param-booking768.jpg) | [Source](base-booking375.jpg) · [Template](param-booking375.jpg) |
| consent | [Source](base-consent1440.jpg) · [Template](param-consent1440.jpg) | [Source](base-consent768.jpg) · [Template](param-consent768.jpg) | [Source](base-consent375.jpg) · [Template](param-consent375.jpg) |
| chat | [Source](base-chat1440.jpg) · [Template](param-chat1440.jpg) | [Source](base-chat768.jpg) · [Template](param-chat768.jpg) | [Source](base-chat375.jpg) · [Template](param-chat375.jpg) |

[320](param-index320.jpg) · [Landscape](param-index844.jpg) · [1024](param-index1024.jpg) · [1900](param-index1900.jpg) · [Long input](stress375.jpg) · [Empty optional sections](sparse.jpg) · [Clinic](param-offline.jpg) · [Online](param-online.jpg)

Local Chrome on Windows. Home, Myth Busters, terms and privacy were measured at 320, 375, 768, 844, 1024, 1440 and 1900. Visual review used the captures at representative sizes, including full-page comparisons, with focused rechecks after layout corrections. The page measurements also checked animations and reduced motion. Source and template data fields and conditional tokens were compared to the prior files, excluding the paths used to load scripts and artwork. Phone placeholders with no number use a plain unavailable label.

Sample doctor data and simulated appointment, chat, video, banner and feed responses were used. No real bookings were placed. The unassigned local file hides booking controls. Live CDN verification used the local home page origin. Repeat tests used cached responses. Deployed-origin access, production storage, real accounts and delivery, physical devices, physical keyboards, assistive technology and Lighthouse remain unverified. No external analytics were sent by the test harness.

## Research and video layout

Research & Articles and Videos now render independently as successive full-width sections. Each can be omitted without affecting the other. [Check the data combinations](section-states.json) and [compare the measured card sizes](video-sizes.json). The single source video uses the same responsive column width as a populated template. Inline player activation and expansion to six cards used local fixtures.

| Viewport | Source card | Rendered card | Preview height |
|---|---|---|---|
| 320 | 294.39 | 294.39 | 164.47 |
| 375 | 345.00 | 345.00 | 192.94 |
| 768 | 319.00 | 319.00 | 178.31 |
| 844 | 357.00 | 357.00 | 199.69 |
| 1024 | 447.00 | 447.00 | 250.31 |
| 1440 | 417.33 | 417.33 | 233.61 |
| 1900 | 417.33 | 417.33 | 233.61 |

[Source](base-sections1440.jpg) · [Template](param-sections1440.jpg) · [Tablet](base-sections768.jpg) · [Phone](base-sections375.jpg)
