# Amit Roy • Nephrology 21 visual review

30 December 2026 · Chrome on Windows · local preview only

## Design brief and references

Patients comparing a first visit with follow-up care need the doctor’s identity, qualifications and booking action together. The portrait has a white frame with two broad curves. The pale background carries plum credentials, mint icons and a distinct blue booking button. Soft pink and deep plum pills separate metadata from headings without making every label look clickable. On a phone the specialty, name and booking button sit directly below the portrait, with room for the initial QR invitation.

Viewed on desktop and phone on 30 December 2026. [Apple Health](https://www.apple.com/health/) separates its small category line from the primary headline and moves its graphic away from the title on mobile. The profile uses the same hierarchy, with the glass detail reserved for wider screens. [Linear](https://linear.app/) keeps its primary action close to the lead text and uses fine dividers on dark surfaces. The consultation timeline uses restrained lines and round markers. [Apple Healthcare](https://www.apple.com/healthcare/) keeps a person prominent as its image crop narrows. Here the portrait keeps the face in frame without overlaid text.

Compared with [Nephrology 22](adjacent1440.jpg) and its [mobile layout](adjacent375.jpg), this page places statistics under credentials alongside a left portrait, connects the four consultation stages with a line, pairs the services heading with a kidney image above a three-column list, and places the FAQ introduction beside the accordion.

## Evidence

The public [Amit Roy page](https://digidr.app/amit-roy) provided the rendered profile for local Chrome interception. The preview used local scripts and styles, the revised profile label and the existing kidney image from the practice assets. No production files or data changed. The standalone source uses its sample doctor. A local Mustache render of the parameterized template exercised missing optional fields and a separate long name. Live-folder and parameterized files match. The shared stylesheet and main script also match the standalone version.

| Width | Public profile with local changes | Standalone | Sparse template | Observation |
|---|---|---|---|---|
| 320 | [Profile](roy320.jpg) | [Source](source320.jpg) | [Sparse](empty320.jpg) | Full name, avatar, booking button and menu fit. The timeline is vertical. |
| 375 | [Profile](roy375.jpg) | [Source](source375.jpg) | [Sparse](empty375.jpg) | University name wraps at spaces. The QR invitation clears the face. |
| 768 | [Profile](roy768.jpg) | [Source](source768.jpg) | [Sparse](empty768.jpg) | The statistics run below the portrait and credentials. |
| 1024 | [Profile](roy1024.jpg) | [Source](source1024.jpg) | [Sparse](empty1024.jpg) | The [care illustration](roy1024-ph.jpg) fills its frame. The timeline is horizontal. |
| 1440 | [Profile](roy1440.jpg) | [Source](source1440.jpg) | [Sparse](empty1440.jpg) | Booking sits below the credentials and beside the social links. The FAQ uses two columns. |
| 1900 | [Profile](roy1900.jpg) | [Source](source1900.jpg) | [Sparse](empty1900.jpg) | The content width stays bounded and the cards maintain consistent alignment. |

Full legal captures follow the same file naming pattern with privacy-policy or terms-of-service before the width, for example [privacy](royprivacy-policy375.jpg) and [terms](royterms-of-service1440.jpg). [Desktop before](deployed1440.jpg) and [phone before](deployed375.jpg) show the previous public page.

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| Labels | Pass | styles/nephrology-edition.css lines 281–320 and [measurements](checks.json) | Rounded fills with inline icons or dots. Label contrast is 10.05 to 1 on pink, 9.49 to 1 on plum and 11.88 to 1 on white. |
| Hero | Pass | [Desktop](roy1440-hero.jpg), [phone](roy375-hero.jpg), [QR introduction](intro.jpg), script/index.js line 39 | Reframed portrait and grouped stats. Normalized nonbreaking spaces only in displayed qualifications. |
| Journey, services, contact, FAQ, footer | Pass | styles/nephrology-edition.css lines 321–544 | Connected stages, responsive service cards, grouped clinic details, distinct open FAQ and coordinated footer. |
| Publications | Pass | [Source research](source1440-hero.jpg), stylesheet lines 441 and 564 | Restored heading contrast and hid disabled shortcuts when no titles are available. Existing publication and video cards retained. |
| Interaction smoke tests | Pass | [Menu](roymenu375.jpg), [booking](roybooking768.jpg), checks.json | Opened and closed booking, expanded the biography, opened the gallery and toggled FAQ at 375, 768 and 1440. Menu checked at compact widths. No submissions. |
| Layout and fonts | Pass | checks.json, 112 automated page and viewport combinations | No document overflow or transparent visible labels detected. DM Sans, Manrope and Font Awesome loaded. CDN font requests also returned HTTP 200 on the public home page. |
| Limits | Unverified | Scope of this visual review | Physical phones, virtual keyboards, Safari, live Facebook posts, third-party video playback and production deployment were not tested. Visual review used selected full-page and detailed captures. Remaining combinations were checked by browser measurements. |
