# Dr. Anil Banerjee · Anaesthesiology 23

12 December 2026 · [Compare both iterations](compare.html) · [Open the local source](../../Anaesthesiology%20(30)/microsite-anaesthesiology-23-male/index.html) · [Rendered template](param1440-full.jpg)

## Design brief

People preparing for surgery need to recognise the clinician, understand what to bring up and find an appointment. The supplied example suggested a large, bright portrait paired with a two-colour name and a separate band of profile facts. Here, the teal of the scrubs leads into cool glass, a lavender surface and a cobalt action. Ink text sits on pale, quiet surfaces. The lemon, mint and lilac blocks separate the start year, languages and consultation modes. A transparent mask and breathing circuit make the specialty recognisable. A brief entrance, pointer tilt and small scroll effects give the illustrations depth. They are rendered WebP artwork with CSS transforms.

The closest comparison is [the first redesign of this doctor](../anaesthesiology-23-review/base1440-full.jpg). The central portrait and flanking credentials became a left portrait, a single introduction and an independent facts row. Services moved from a linear index to translucent panels beside a workstation. Care principles use individual coloured surfaces and sculpted objects. Contact information now sits on a frosted sheet over a reception scene. The shared publication and video cards keep their internal structure. Legal pages use the same type, colours and footer.

At phone widths the portrait leads. The mask sits beside the name, the facts use two columns and the modes and social controls span the width. Longer names get their own full line area below the illustration. The visit sequence stays vertical. The generated consultation and reception scenes are illustrative and do not document the actual practice. See [image credits](../../Anaesthesiology%20(30)/microsite-anaesthesiology-23-male/assets/IMAGE-CREDITS.md).

## Live references reviewed on 12 December 2026

- [Spline](https://spline.design/) · [Desktop](ref01440.jpg) · [Phone](ref0390.jpg). The isolated dimensional subject and compact action group informed the workstation lighting and the space left around the mask. On phones the art becomes smaller while the main controls stay legible.
- [Figma](https://www.figma.com/) · [Desktop](ref11440.jpg) · [Phone](ref1390.jpg). The layered workspace and contrasting planes suggested bringing the profile facts together below the hero and simplifying the grouping on narrow screens.

## Chrome review

Chrome 158 on Windows, local HTTP source and rendered template with sample records. The viewer uses still captures. Opening a capture shows it at original size. The local source also opens directly from disk. The unassigned local doctor has no booking actions. Screenshots with booking use simulated availability, identifiers, contact data and service responses. No appointment was created.

| View | Source | Template | Review |
|---|---|---|---|
| 320 | [View](base320.jpg) | [View](param320.jpg) | Compact header and action strip. Name and illustration fit side by side. |
| 375 | [View](base375.jpg) | [View](param375.jpg) | Portrait first, full facts below. Check [booking](param-booking375.jpg), [consent](base-consent375.jpg) and [chat](param-chat375.jpg). |
| 768 | [View](base768-full.jpg) | [View](param768-full.jpg) | Narrow split hero, compact menu and [tablet dialog](param-booking768.jpg). |
| 844 × 390 | [View](base844.jpg) | [View](param844.jpg) | [Landscape booking](param-landscape.jpg) retains a scrollable body. |
| 1024 | [View](base1024.jpg) | [View](param1024.jpg) | Workstation above the service grid. Quick actions clear the content. |
| 1440 | [View](base1440-full.jpg) | [View](param1440-full.jpg) | Full portrait and illustration with four aligned groups below. [Desktop booking](base-booking1440.jpg). |
| 1900 | [View](base1900.jpg) | [View](param1900.jpg) | Centred content and wide reception crop. The template screenshot was recaptured after allowing the background to paint. |

[About](about.jpg) · [Services](services.jpg) · [Care](philosophy.jpg) · [Visit](process.jpg) · [Contact](contact-us.jpg) · [Gallery](gallery.jpg) · [FAQ](faq.jpg) · [Privacy](base-privacy-policy375.jpg) · [Terms](param-terms-of-service1440.jpg)

## Behaviour and evidence

- [Source measurements](base-matrix.json) and [template measurements](param-matrix.json) cover home, privacy and terms at all seven sizes. No horizontal page overflow, broken visible images, unresolved visible tokens, console errors or missing local resources were reported. A rapid width sweep gave one transient zero-height portrait measurement at 760px. Repeated checks at 759, 760 and 761 with motion on and off gave 403, 403 and 458px of portrait height respectively. The normal header changed to compact at 880px in the 10px sweep.
- The checks led to adjustments to the fixed rail, phone crop and long-name layout. Long names including a 58-character stress case now clear the illustration. The motion check observed the mask introduction, pointer transform and scroll effects, then no active animations with reduced motion.
- Both versions passed simulated clinic and online submissions, journey booking, consent, keyboard FAQ, gallery dismissal, chat and video controls. [Clinic confirmation](base-offline.jpg) · [Online confirmation](param-online.jpg). The template also passed [empty data](sparse.jpg), configured banner and feed, Read More, long fields and one to seven gallery and service items.
- The paired practice CSS and motion script match byte for byte. Template tag counts relative to the original changed only for three additional slug references and one script path. The original anaesthesiology pair has no active Myth Busters deck. Its invitation and links remain disabled.
- Direct CDN checks from the local origin returned HTTP 200 for actual font files on all six pages. Chrome loaded Inter, Manrope and both Font Awesome families. Repeat captures used cached CDN responses. At 1440px the name measured 61.56px and service body copy 15.39px at weight 500.
- Selected WCAG contrast ratios include 8.42 for white on the cobalt action, 6.70 for the surname on lavender, 14.74 for ink on mint, 7.92 for muted text on the page and 6.12 for disabled labels on slate.
- This was a local review. Production storage paths, deployed-origin font access, real accounts, physical devices, screen readers and Lighthouse remain unverified. No deployment, commit or push was made.
