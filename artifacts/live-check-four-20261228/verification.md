# DigiDr live profile checks · 28 December 2026

**14 of 16 routes loaded.** All four homepages, all eight legal pages and two Myth Busters pages returned HTTP 200 with the expected profile ID. No templates, production objects, profile records or assignments were changed. The screenshots and test files in this folder are local audit evidence.

## Findings by profile

| ID and public profile | Observed issue | Evidence |
|---|---|---|
| 298 · [Awinash Kumar](https://digidr.app/awinash-kumar) | The name appears as “Dr. Dr Awinash Kumar” in the header and hero, and in the titles of all four pages. Check the name field for an existing honorific before changing the template. This layout uses plain inline labels with decorative marks. | [Phone](awinash-kumar/hero-390.png) · [About](awinash-kumar/about-1440.png) |
| 299 · [Deonis Xess](https://digidr.app/deonis-xess) | The role reads “Doctor” while the title references rheumatology. The fellowship repeats “Fellowship”. The About label has a detached dot. No FAQ section was rendered. Myth Busters was unavailable. | [Phone](deonis-xess/hero-390.png) · [About](deonis-xess/about-1440.png) |
| 300 · [Amit Kumar](https://digidr.app/amit-kumar) | The desktop About section has a large gap below the heading. Six section labels lack pill styling. Myth Busters was unavailable. | [Desktop](amit-kumar/about-1440.png) · [Phone](amit-kumar/about-390.png) · [Expanded](amit-kumar/expanded-1440.png) |
| 301 · [Priti Gupta](https://digidr.app/priti-gupta) | The role reads “Opthalmologist”. The correct spelling is “Ophthalmologist”. The About label also has a detached dot. | [Phone](priti-gupta/hero-390.png) · [About](priti-gupta/about-1440.png) |

Amit Kumar, Deonis Xess and Priti Gupta show a disabled Research label on desktop without a publication section. Awinash Kumar omits it.

## Amit Kumar · About and section labels

The neurosurgery stylesheet at [lines 136–157](amit-kumar/neurosurgery-edition.css#L136) overrides the [base pill styles](amit-kumar/style.css#L1041). The computed labels retain a 999px radius but have transparent backgrounds, no border and zero padding. The block layout puts the decorative dot above the text. Consultation Journey, About, Care Philosophy, Services, Contact and FAQ are affected. Rheumatology and ophthalmology use a similar override. The gastroenterology site also uses unfilled labels but has a different inline treatment.

Above 860px the desktop grid puts the heading on the left, the image and introduction on the right, and the biography across both columns. At 1440px the heading ends 397px above the biography. The single-column phone layout avoids this gap. Read More expanded and collapsed correctly.

A temporary Chrome-only [CSS preview](amit-kumar/preview-only.css) grouped the introduction and biography with the heading and restored pill styling. At 320, 390, 768, 861, 1024 and 1440px the preview had no horizontal overflow or biography/image overlap, including with Read More expanded. The preview was never published.

| View | Live capture | Temporary preview |
|---|---|---|
| Desktop | [Current](amit-kumar/about-1440.png) | [Preview](amit-kumar/preview-1440.png) |
| Phone | [Current](amit-kumar/about-390.png) | [Preview](amit-kumar/preview-390.png) |

## Functional checks

- Chrome tested each homepage at 320, 390, 768, 1024, 1201 and 1440px. Available secondary pages were checked at 320, 390, 768 and 1440px. No horizontal document overflow or visible unresolved template fields were detected on the 14 loaded pages.
- Google Fonts and Font Awesome files loaded. All four mobile menus opened. All four About toggles expanded and collapsed at desktop, tablet and phone widths. The three visible FAQ sections toggled successfully.
- All four homepage QR dialogs displayed a QR image. The QR control persisted after reload. Call matched the Contact number on all four. No calls, messages, native sharing, QR scans or bookings were performed.
- All four profiles had WhatsApp unlinked and both appointment modes disabled. Booking buttons were hidden.
- [Amit Kumar’s Myth Busters](https://digidr.app/amit-kumar/myth-busters) and [Deonis Xess’s Myth Busters](https://digidr.app/deonis-xess/myth-busters) returned empty responses on repeated visits. Both sites comment out the navigation links. Awinash Kumar and Priti Gupta had functioning Myth Busters pages and QR dialogs.
- The live stylesheets for IDs 299–301 matched their respective local variants after line-ending normalization. Awinash Kumar’s live main stylesheet differs from the local Gastroenterology 16 copy. No variants were replaced.

