# Dr. Anil Banerjee · Anaesthesiology 23

12 December 2026 · [Compare the designs](compare.html) · [Desktop source](base1440-full.jpg) · [Rendered template](param1440-full.jpg) · [Phone](base375.jpg)

## Design brief

A patient preparing for surgery needs to recognise the clinician, understand the conversation ahead and find a way to book. The existing central portrait, credentials, statistics and booking actions stay in the hero at the owner's request. The redesign starts immediately below it. A warm consultation scene brings the patient into the story. The plum service index pairs a detailed equipment photograph with six descriptions visible at once. Three original line drawings and a breathing trace lead from care principles to the visit steps. A different reception photograph anchors the address and booking action. Both new photographs are fictional ImageGen illustrations. Credits are in each site's assets folder.

The paper ground separates reading from the darker service index. Dark teal connects questions and visit steps. The compact purple booking button remains the strongest action. On phones the consultation photograph precedes the copy, the illustrations sit beside each principle, the steps run vertically and the photo grid alternates panorama and detail views. Research and video retain the shared card structures. They share a desktop spread when each has one item. Legal pages use the same footer and typography. The two static legal contact blocks now show NA for the unavailable phone in place of an incomplete dial link.

## Design references

Viewed 12 December 2026 in Chrome at 1440 and 390 CSS pixels.

- [Norm Architects](https://normcph.com/) uses a tightly framed interior on mobile and broad atmospheric photography on desktop. The photography here uses deliberate focal points and a quiet surrounding margin. [Desktop](ref01440.jpg) · [Phone](ref0390.jpg)
- [Stripe Press](https://press.stripe.com/) separates titles from small metadata with fine rules and recrops its featured object for the phone. The service index uses rules, aligned numbering and a different crop of the instrument on narrow screens. [Desktop](live01440.jpg) · [Phone](live0390.jpg)

The original inventory identifies anaesthesiology 13 as the related practice. The direct visual baseline is [23 before this edit](before1440.jpg). Its small instrument illustration, pastel service tiles, repeated journey cards and nested contact panels have been replaced. The patient introduction leads, service descriptions form an index, the timeline is continuous and contact information faces a reception photograph. The usual new-hero variation was deliberately omitted for this redesign. The original hero markup and portrait treatment were preserved. No other practice was changed.

## Chrome 158 · Local verification

The source and Mustache template ran over local HTTP. The source received a temporary appointment ID in the browser test response. Rendered examples use synthetic doctor records and a local mapping of the storage URLs. Screenshot previews include simulated video thumbnails. The two extra template images and four line drawings must accompany the template in its normal storage path when deployed. No deployment or remote data changes occurred.

| CSS width | Source | Rendered | Observations |
|---|---|---|---|
| 320 | [View](base320.jpg) | [View](param320.jpg) | Name wraps in the navigation. The compact chat control clears the qualifications. The journey runs down the page. |
| 375 | [View](base375.jpg) | [View](param375.jpg) | The consultation photo keeps the patient's face in frame. Wide gallery images alternate with pairs. |
| 768 | [View](base768-full.jpg) | [View](param768-full.jpg) | The service photo sits beside the list. Visit steps form two rows. |
| 1024 | [View](base1024.jpg) | [View](param1024.jpg) | Four steps share the breathing trace. The reception photo and address sit side by side. |
| 1440 | [View](base1440-full.jpg) | [View](param1440-full.jpg) | List and photograph balance on plum. One article and one video share a spread in the source. |
| 1900 | [View](base1900.jpg) | [View](param1900.jpg) | The reading area stays constrained. The gallery retains its asymmetric crops. |
| 844 × 390 | [View](base844.jpg) | [View](param844.jpg) | [Landscape form](base-landscape.jpg) keeps form controls accessible by scrolling. |

The [source matrix](base-matrix.json) and [rendered matrix](param-matrix.json) cover home, privacy and terms at all seven sizes. Legal screenshots use the same width and prefix convention, e.g. [source privacy](base-privacy-policy320.jpg), [template privacy](param-privacy-policy375.jpg), [source terms](base-terms-of-service768.jpg) and [template terms](param-terms-of-service1440.jpg). No document overflow, broken visible images, leaked placeholders or browser errors were detected. The local source initially requested a nonexistent background under styles/assets. Removing the obsolete background rule resolved those requests.

- Four simulated bookings passed required-field validation, slot selection, consent scroll and agreement, submission and confirmation. [Source clinic](base-offline.jpg) · [Source online](base-online.jpg) · [Template clinic](param-offline.jpg) · [Template online](param-online.jpg)
- Checked [booking](param-booking375.jpg), [consent](param-consent375.jpg) and [chat](base-chat375.jpg) at 375, 768 and 1440. Exercised menu, gallery keyboard opening and Escape, FAQ expansion, video activation, video expansion, banner, Facebook fixture, chat reply and empty states. The approved anaesthesiology Myth Busters page was absent in this pair and remains unavailable.
- Tested one through seven gallery images and service entries, a long unbroken name, extended specialty, biography and email at 320, 375, 640, 761, 768, 1024, 1190, 1440 and 1900. Read More expanded. The template field comparison found only the additional slug references used by the new assets.
- A separate direct CDN pass returned HTTP 200 for the fonts on all six pages. Inter, Lora and both Font Awesome faces loaded in the browser. Repeatable local visual passes used cached CDN responses. Selected contrast ratios include 14.20 for plum on ivory, 7.28 for teal on pale green, 12.64 for service body copy on plum, 8.53 for the contact link on white and 6.12 for disabled button labels.
- The visual review caught and corrected the contact and service heading contrast, the timeline number alignment, the photo height, the care subtitle alignment and the small-screen launcher position. [About](about.jpg) · [Services](services.jpg) · [Principles](philosophy.jpg) · [Journey](process.jpg) · [Contact](contact-us.jpg) · [Gallery](gallery.jpg) · [FAQ](faq.jpg)

Production requests, deployed storage and font CORS, real accounts, a physical phone keyboard, a screen reader and Lighthouse were not tested. The comparison viewer displays captured pages. Its switches change the screenshot, and clicking an image opens it at full resolution.
