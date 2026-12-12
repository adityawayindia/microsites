# Dr. Gayatri Kothari · Homeopathy 31

12 December 2026 · [Original desktop](before1440.jpg) · [Original phone](before375.jpg)

## Brief for the redesign

Peony & peacock. Help patients looking for a homeopathy consultation identify the doctor, read the credentials and choose a visit. Layer a rose quartz lotus over a framed portrait against the deep blue-green clinic. Actions sit inside a pale pink inset. On phones the image sits above a frosted profile. The consultation principles use an asymmetric triptych. Services sit in pairs and the biography uses a wide rounded panel. Compared with this doctor's original page, these are changes to the hero and at least two supporting sections. DM Serif Display gives the name its character and DM Sans carries the clinical details. Use #152f42 for reading, #ffdfef for separation, #245573 for emphasis and #9c2762 for actions.

## Desktop and mobile references viewed on 12 December 2026

- [www.headspace.com](https://www.headspace.com/) inspired the use of large colourful panels that become a vertical sequence on a phone.
- [ouraring.com](https://ouraring.com/) inspired the use of a close crop beside a quiet text area, with the photo leading on mobile.

## Visual review · Peony & peacock

[Review all designs](../index.html) · [Original](before1440.jpg) · [Source](base-index1440.jpg) · [Rendered](param-index1440.jpg)

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| D1–D2 | Reviewed | Brief above and comparison below | Replaced the earlier profile composition |
| D3–D4 | Reviewed | [Desktop](base-index1440.jpg) and [template](param-index1440.jpg) | Added an inset for the booking controls and switched the triptych to a separate photo on smaller screens. |
| D5 | Reviewed | [Tablet](param-index768.jpg) and [phone](param-index375.jpg) | Dedicated responsive layout |
| D6 | Reviewed | Home and secondary captures below | Applied practice hues and font roles throughout |
| Runtime and data | Passed local checks | [Source](base-review.json) · [Rendered](param-review.json) · [CDN](fonts.json) | Matched artwork and behaviour in both versions |
| Interactions | Tested with fixtures | [Source](base-interactions.json) · [Template](param-interactions.json) | Preserved booking, consent and component hooks |

| Closest comparison | Structural change |
|---|---|
| Same doctor's previous version · Right portrait paired with a green nameplate | Lotus and oval portrait on the left with the name on dark blue |
| Original support section one | Three care panels with a photograph in the centre |
| Original support section two | Two-column services with stepped corners |

## Item 47 · Type in Chrome

The following computed sizes are in pixels. The body weight was 500. The measurement files include the corresponding values for both sites.

| Width | Doctor | Kicker | Section | Body | Disclaimer | FAQ | Header name |
|---|---|---|---|---|---|---|---|
| 375 | 37.62 | 12.825 | 26.505 | 15.39 | 11.97 | 17.955 | 13.68 |
| 768 | 47.0592 | 13.68 | 32.49 | 15.39 | 11.97 | 19.665 | 14.535 |
| 1440 | 61.56 | 13.68 | 32.49 | 15.39 | 11.97 | 19.665 | 15.39 |

The target sizes at 1440px are 61.56, 13.68, 32.49, 15.39, 11.97, 19.665 and 15.39 respectively. At 375px the targets are 37.62, 12.825, 26.505, 15.39, 11.97, 17.955 and 13.68. Selected WCAG ratios are 13.48 for ink on the page, 6.50 for brand on tint, 11.24 for ink on tint and 7.29 for white on the primary action.

## Research and video sections

[Compare the two sections](param-sections768.jpg) · [Card dimensions](video-sizes.json). The static single card and the template with several videos use the same track width, poster aspect ratio and title size. The sections have their own headings and independent visibility.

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

Local Chrome on Windows. Home, Myth Busters, terms and privacy were measured at 320, 375, 768, 844, 1024, 1440 and 1900. Visual review used the captures at representative sizes, including full-page comparisons, with focused rechecks after layout corrections. The page measurements also checked animations and reduced motion. Template data fields and conditional tokens were compared to the prior files, excluding the paths used to load scripts and artwork. Phone placeholders with no number use a plain unavailable label.

Sample doctor data and simulated appointment, chat, video, banner and feed responses were used. No real bookings were placed. The unassigned local file hides booking controls. Live CDN verification used the local home page origin. Repeat tests used cached responses. Deployed-origin access, production storage, real accounts and delivery, physical devices, physical keyboards, assistive technology and Lighthouse remain unverified. No external analytics were sent by the test harness.
