# Urology design review

17 December 2026 · Codex · Local working tree

The folder contains 22 numbers. Site 1 is assigned and excluded. Site 2 exists solely as a template and is reviewed using a fictional example. Sites 3–22 have both source and template pages. Each comparison starts with the [previous version of that practice](before.jpg). I reviewed the [live references at 1440 and 390 CSS pixels](references.jpg) on 17 December 2026. The palette lists the dark ink, brand, light tint, secondary surface and interactive colour, in order.

[Open the design gallery](index.html) · [Check results](results.json) · [Glass objects](sculptures.jpg)

## Verification

I reviewed each design side by side at 1440, 768 and 375 CSS pixels. The comparison sheets use the static desktop page where available and rendered templates at the two smaller widths. I realigned section order, balanced social controls, tightened the portrait frame on site 22, and centred partial service rows. The hero uses a distinct grid for every practice. About, Services and the remaining sections vary by practice. The publication, video and myth components retain the shared structures.

- 533 homepage layouts across 13 widths from 320 to 1900 px in local headless Chrome. Checks included collisions, image loading, horizontal overflow, menu, booking, gallery and FAQ. Video widths matched between the paired variants. Research and Videos each begin below their own heading.

- 24395 computed size comparisons across home, Myth Busters, Terms and Privacy. DM Sans is the body face with 500 weight and a 15.39 px reading size. The body uses the prescribed 0.855 scale. [Desktop and phone contrast samples](contrast.json) covered 3889 text runs at three background points per run.

- 1008 service and gallery arrangements and 567 long-name viewport checks. [Intermediate widths and live CDN responses](intermediate.json) include 357 successful font responses. Screenshots also use a local cache of CDN files.

- [Template audit](deep.json) and [script and link checks](integrity.json). All 21 templates include the supplied chatbot verbatim. Git reports trailing spaces on the blank line at site 2, script/chatbot.js line 321. That line is part of the supplied block in parameterization.md §4a.

- 588 Mustache renders of HTML and search files, then 672 page checks in Chrome with complete, empty, partial and alternate records. No unresolved template markers appeared. The tests included credentials, optional text, fallback values, contact actions, schema, media and navigation.

- 105 media cases and 42 simulated bookings covering online and clinic consultations, time slots, consent, confirmation, PDF upload on the clinic path and analytics callbacks. No appointment was sent.

These checks used local files and synthetic doctor data. The photos illustrate care settings and the existing example portraits are retained. Live patient data, production storage permissions, deployment-origin CDN behaviour and physical devices were outside this local review.

## Review by practice

| Site | Comparison | Static site | Rendered template | Evidence |
|---|---|---|---|---|
| 2 | [Glacier](2/pair.jpg) | Template only | [Desktop](2/param-index1440.jpg) · [Tablet](2/param-index768.jpg) · [Phone](2/param-index375.jpg) | [Smoke tests](2/check.json) · [Sizes](2/matrix.json) |
| 3 | [Mineral](3/pair.jpg) | [Source](3/base-index1440.jpg) | [Desktop](3/param-index1440.jpg) · [Tablet](3/param-index768.jpg) · [Phone](3/param-index375.jpg) | [Smoke tests](3/check.json) · [Sizes](3/matrix.json) |
| 4 | [Oxblood](4/pair.jpg) | [Source](4/base-index1440.jpg) | [Desktop](4/param-index1440.jpg) · [Tablet](4/param-index768.jpg) · [Phone](4/param-index375.jpg) | [Smoke tests](4/check.json) · [Sizes](4/matrix.json) |
| 5 | [Signal](5/pair.jpg) | [Source](5/base-index1440.jpg) | [Desktop](5/param-index1440.jpg) · [Tablet](5/param-index768.jpg) · [Phone](5/param-index375.jpg) | [Smoke tests](5/check.json) · [Sizes](5/matrix.json) |
| 6 | [Amber](6/pair.jpg) | [Source](6/base-index1440.jpg) | [Desktop](6/param-index1440.jpg) · [Tablet](6/param-index768.jpg) · [Phone](6/param-index375.jpg) | [Smoke tests](6/check.json) · [Sizes](6/matrix.json) |
| 7 | [Continuum](7/pair.jpg) | [Source](7/base-index1440.jpg) | [Desktop](7/param-index1440.jpg) · [Tablet](7/param-index768.jpg) · [Phone](7/param-index375.jpg) | [Smoke tests](7/check.json) · [Sizes](7/matrix.json) |
| 8 | [Tidal](8/pair.jpg) | [Source](8/base-index1440.jpg) | [Desktop](8/param-index1440.jpg) · [Tablet](8/param-index768.jpg) · [Phone](8/param-index375.jpg) | [Smoke tests](8/check.json) · [Sizes](8/matrix.json) |
| 9 | [Mist](9/pair.jpg) | [Source](9/base-index1440.jpg) | [Desktop](9/param-index1440.jpg) · [Tablet](9/param-index768.jpg) · [Phone](9/param-index375.jpg) | [Smoke tests](9/check.json) · [Sizes](9/matrix.json) |
| 10 | [Coral](10/pair.jpg) | [Source](10/base-index1440.jpg) | [Desktop](10/param-index1440.jpg) · [Tablet](10/param-index768.jpg) · [Phone](10/param-index375.jpg) | [Smoke tests](10/check.json) · [Sizes](10/matrix.json) |
| 11 | [Studio](11/pair.jpg) | [Source](11/base-index1440.jpg) | [Desktop](11/param-index1440.jpg) · [Tablet](11/param-index768.jpg) · [Phone](11/param-index375.jpg) | [Smoke tests](11/check.json) · [Sizes](11/matrix.json) |
| 12 | [Iris](12/pair.jpg) | [Source](12/base-index1440.jpg) | [Desktop](12/param-index1440.jpg) · [Tablet](12/param-index768.jpg) · [Phone](12/param-index375.jpg) | [Smoke tests](12/check.json) · [Sizes](12/matrix.json) |
| 13 | [Current](13/pair.jpg) | [Source](13/base-index1440.jpg) | [Desktop](13/param-index1440.jpg) · [Tablet](13/param-index768.jpg) · [Phone](13/param-index375.jpg) | [Smoke tests](13/check.json) · [Sizes](13/matrix.json) |
| 14 | [Quiet hour](14/pair.jpg) | [Source](14/base-index1440.jpg) | [Desktop](14/param-index1440.jpg) · [Tablet](14/param-index768.jpg) · [Phone](14/param-index375.jpg) | [Smoke tests](14/check.json) · [Sizes](14/matrix.json) |
| 15 | [Alloy](15/pair.jpg) | [Source](15/base-index1440.jpg) | [Desktop](15/param-index1440.jpg) · [Tablet](15/param-index768.jpg) · [Phone](15/param-index375.jpg) | [Smoke tests](15/check.json) · [Sizes](15/matrix.json) |
| 16 | [Reed](16/pair.jpg) | [Source](16/base-index1440.jpg) | [Desktop](16/param-index1440.jpg) · [Tablet](16/param-index768.jpg) · [Phone](16/param-index375.jpg) | [Smoke tests](16/check.json) · [Sizes](16/matrix.json) |
| 17 | [Axis](17/pair.jpg) | [Source](17/base-index1440.jpg) | [Desktop](17/param-index1440.jpg) · [Tablet](17/param-index768.jpg) · [Phone](17/param-index375.jpg) | [Smoke tests](17/check.json) · [Sizes](17/matrix.json) |
| 18 | [Estuary](18/pair.jpg) | [Source](18/base-index1440.jpg) | [Desktop](18/param-index1440.jpg) · [Tablet](18/param-index768.jpg) · [Phone](18/param-index375.jpg) | [Smoke tests](18/check.json) · [Sizes](18/matrix.json) |
| 19 | [Lagoon](19/pair.jpg) | [Source](19/base-index1440.jpg) | [Desktop](19/param-index1440.jpg) · [Tablet](19/param-index768.jpg) · [Phone](19/param-index375.jpg) | [Smoke tests](19/check.json) · [Sizes](19/matrix.json) |
| 20 | [Dawn](20/pair.jpg) | [Source](20/base-index1440.jpg) | [Desktop](20/param-index1440.jpg) · [Tablet](20/param-index768.jpg) · [Phone](20/param-index375.jpg) | [Smoke tests](20/check.json) · [Sizes](20/matrix.json) |
| 21 | [Garnet](21/pair.jpg) | [Source](21/base-index1440.jpg) | [Desktop](21/param-index1440.jpg) · [Tablet](21/param-index768.jpg) · [Phone](21/param-index375.jpg) | [Smoke tests](21/check.json) · [Sizes](21/matrix.json) |
| 22 | [Arc](22/pair.jpg) | [Source](22/base-index1440.jpg) | [Desktop](22/param-index1440.jpg) · [Tablet](22/param-index768.jpg) · [Phone](22/param-index375.jpg) | [Smoke tests](22/check.json) · [Sizes](22/matrix.json) |

## Practice briefs

### 2 · Glacier · Dr. Arjun Mehta · sample record

A blue clinical palette and a single bright orange action keep a broad introduction to urinary care easy to scan. A high portrait and a floating drop frame a short introduction. The glass details lead to a full-width row of facts. The glass study depicts a water drop. On a phone, the name leads, followed by the portrait and booking action. The biography uses a translucent reading panel overlapping the photograph. The services section uses a full-width table with the descriptions alongside each service.

[www.apple.com](https://www.apple.com/health/) · Anchor small elements to a broad title and bring the supporting art inward on a phone, as on Apple Health. Outfit and DM Sans. Palette #102348 · #164ba6 · #9de4ff · #c8d4fc · #b03d1b.

[Original](2/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-2-male-param/assets/PHOTO-CREDITS.md) · [Media](2/media.json) · [Grid](2/layout.json) · [Long name](2/stress.json)

### 3 · Mineral · Dr. Nikhil Menon

Mineral green, imaging equipment and stone textures connect the consultation to the scan a patient may bring. A faceted portrait fills the left bay. A dark vertical column of facts starts below the name on the right. The glass study depicts a crystal cluster. On a phone, the portrait leads and the name sits directly above booking. The biography uses a caption above a photograph beside the introduction. The services section uses an image and title on the left with two columns of services on the right.

[ouraring.com](https://ouraring.com/) · Oura leaves generous space opposite a closely cropped subject. Keep the action in that space and move it below the image on a phone. Manrope and DM Sans. Palette #133d39 · #006557 · #80e7cd · #ffd394 · #943515.

[Original](3/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-3-male-param/assets/PHOTO-CREDITS.md) · [Media](3/media.json) · [Grid](3/layout.json) · [Long name](3/stress.json)

### 4 · Oxblood · Dr. Arvind Kulkarni

A quiet oxblood reading room gives private questions about prostate symptoms space beside the portrait. A central arch divides the name from the credentials. The profile links share a low border across the three columns. The glass study depicts twin cupped shells. On a phone, the name leads, followed by the portrait and booking action. The biography uses a central arched photograph between the title and biography. The services section uses three columns with an accent down the middle.

[www.eightsleep.com](https://www.eightsleep.com/) · Use the deep background and concentrated pool of light from Eight Sleep, with a compact central subject at narrow sizes. Fraunces and DM Sans. Palette #41101e · #792342 · #ffa9aa · #f7dba7 · #873118.

[Original](4/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-4-male-param/assets/PHOTO-CREDITS.md) · [Media](4/media.json) · [Grid](4/layout.json) · [Long name](4/stress.json)

### 5 · Signal · Dr. Kabir Sethi

Cobalt and aqua echo the equipment photographs. A polished coil relates the surgical discussion to the instruments. The upright portrait sits between the booking column and a recessed column of figures with a low social bar. The glass study depicts an endoscope coil. On a phone, the name leads, followed by the portrait and booking action. The biography uses an introduction over a shallow image facing a longer biography. The services section uses a compact image and introduction beside a vertical list.

[www.apple.com](https://www.apple.com/watch/) · Use the clearly separated product and label rhythm on Apple Watch. Make each statistic independently legible at phone width. Outfit and DM Sans. Palette #101f3e · #174785 · #a1c5ff · #89eee7 · #a73414.

[Original](5/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-5-male-param/assets/PHOTO-CREDITS.md) · [Media](5/media.json) · [Grid](5/layout.json) · [Long name](5/stress.json)

### 6 · Amber · Dr. Raghav Iyer

A warm writing desk invites patients to describe changes in daily routines and symptoms. An open notebook texture runs behind the heading, above a side-by-side booking and links row, opposite the tall portrait. The glass study depicts a pleated fan. On a phone, the portrait leads and the name sits directly above booking. The biography uses a full-width photo above two columns of text. The services section uses a wide opening service with paired cards underneath.

[stripe.press](https://stripe.press/) · Adapt the quiet separation of landscape and reading area at Stripe Press. Preserve a strong crop at narrow widths. Manrope and DM Sans. Palette #382310 · #72411b · #f9bd5d · #f9e9bf · #156052.

[Original](6/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-6-male-param/assets/PHOTO-CREDITS.md) · [Media](6/media.json) · [Grid](6/layout.json) · [Long name](6/stress.json)

### 7 · Continuum · Dr. Dev Malhotra

Green paths and interlocking forms recall continuity between a past procedure and a new appointment. A high title bridges the facts and the middle portrait. Two linked arcs sit above the right-hand appointment column. The glass study depicts joined arcs. On a phone, the portrait leads and the name sits directly above booking. The biography uses a circular photograph between the title and biography. The services section uses an indexed two-column list.

[stripe.com](https://stripe.com/) · Use the diagonal change in color at Stripe to separate the introduction from the actions and carry it behind the phone layout. Fraunces and DM Sans. Palette #113437 · #07555d · #84ced7 · #ddf6b3 · #883553.

[Original](7/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-7-male-param/assets/PHOTO-CREDITS.md) · [Media](7/media.json) · [Grid](7/layout.json) · [Long name](7/stress.json)

### 8 · Tidal · Dr. Sameer Bhat

Rounded pebbles and violet shadow mark a follow-up after a stone episode. A scan and review notes are easy to find. A curved portrait leads into a narrow middle strip with social icons above the figures, followed by a booking column. The glass study depicts stacked pebbles. On a phone, the name leads, followed by the portrait and booking action. The biography uses a framed photograph opposite a ruled introduction. The services section uses an image and title on the left with two columns of services on the right.

[www.headspace.com](https://www.headspace.com/) · Headspace places different-sized illustrations around one text block. Attach the object to the portrait as the columns stack. Outfit and DM Sans. Palette #201733 · #643b71 · #e1bbff · #ffd2a6 · #963747.

[Original](8/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-8-male-param/assets/PHOTO-CREDITS.md) · [Media](8/media.json) · [Grid](8/layout.json) · [Long name](8/stress.json)

### 9 · Mist · Dr. Ananya Roy

A calm ripple and a notebook balance a personal conversation about bladder symptoms with the practical steps for a visit. The name and appointment details share the upper left, with a social strip above the figures. The portrait occupies the full right edge. The glass study depicts water rings. On a phone, the portrait leads and the name sits directly above booking. The biography uses a raised photograph facing the biography. The services section uses a wide opening service with paired cards underneath.

[ouraring.com](https://ouraring.com/) · Oura leaves generous space opposite a closely cropped subject. Keep the action in that space and move it below the image on a phone. Manrope and DM Sans. Palette #142850 · #354687 · #bfc9ff · #b6f2e2 · #9c2156.

[Original](9/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-9-female-param/assets/PHOTO-CREDITS.md) · [Media](9/media.json) · [Grid](9/layout.json) · [Long name](9/stress.json)

### 10 · Coral · Dr. Mira Deshpande

Soft warm corners take their colour from the jacket and make a private pelvic health consultation feel approachable. A narrow vertical glass ledger divides the profile and a high curved portrait. The action and links sit at its foot. The glass study depicts a folded ribbon. On a phone, the name leads, followed by the portrait and booking action. The biography uses a full-width photo above two columns of text. The services section uses a full-width table with the descriptions alongside each service.

[www.headspace.com](https://www.headspace.com/) · Headspace places different-sized illustrations around one text block. Attach the object to the portrait as the columns stack. Fraunces and DM Sans. Palette #49172c · #80324c · #ffac9b · #ffe5c8 · #66398d.

[Original](10/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-10-female-param/assets/PHOTO-CREDITS.md) · [Media](10/media.json) · [Grid](10/layout.json) · [Long name](10/stress.json)

### 11 · Studio · Dr. Tara Narayanan

Amber light and a glazed lens draw attention to procedure planning and the steps that follow it. The portrait is paired with a two-level introduction, a small lens aligned over the booking button, and figures along the foot. The glass study depicts a lens and pivot. On a phone, the portrait leads and the name sits directly above booking. The biography uses a translucent reading panel overlapping the photograph. The services section uses an indexed two-column list.

[www.apple.com](https://www.apple.com/watch/) · Use the clearly separated product and label rhythm on Apple Watch. Make each statistic independently legible at phone width. Outfit and DM Sans. Palette #302014 · #613917 · #ffd392 · #cdf0ee · #155865.

[Original](11/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-11-female-param/assets/PHOTO-CREDITS.md) · [Media](11/media.json) · [Grid](11/layout.json) · [Long name](11/stress.json)

### 12 · Iris · Dr. Leela Sen

Lavender and layered glass give a gentle structure to an account of symptoms, findings and follow-up. A wide centred title sits over a portal portrait with a separate action to its left. The facts sit under the details on its right. The glass study depicts a fluted vessel. On a phone, the name leads, followed by the portrait and booking action. The biography uses an introduction over a shallow image facing a longer biography. The services section uses an image and title on the left with two columns of services on the right.

[www.apple.com](https://www.apple.com/health/) · Anchor small elements to a broad title and bring the supporting art inward on a phone, as on Apple Health. Fraunces and DM Sans. Palette #251d4a · #56447f · #bdb2ff · #fbdde8 · #8e2c5a.

[Original](12/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-12-female-param/assets/PHOTO-CREDITS.md) · [Media](12/media.json) · [Grid](12/layout.json) · [Long name](12/stress.json)

### 13 · Current · Dr. Nikhil Raut

Low light and sea glass bring the cool metal of imaging equipment into this stone assessment practice. A landscape portrait faces the heading and booking button. Facts and profile links occupy separate parts of the bottom edge. The glass study depicts a mineral prism. On a phone, the portrait leads and the name sits directly above booking. The biography uses a central arched photograph between the title and biography. The services section uses a compact image and introduction beside a vertical list.

[www.eightsleep.com](https://www.eightsleep.com/) · Use the deep background and concentrated pool of light from Eight Sleep, with a compact central subject at narrow sizes. Manrope and DM Sans. Palette #152a37 · #205368 · #80dfe8 · #f2d799 · #a23c1a.

[Original](13/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-13-male-param/assets/PHOTO-CREDITS.md) · [Media](13/media.json) · [Grid](13/layout.json) · [Long name](13/stress.json)

### 14 · Quiet hour · Dr. Mohan Desai

Warm parchment and measured divisions give patients room to consider questions about sleep and prostate health. The centre portrait divides a name above facts from the credentials above the action. A clock face sits just outside the frame. The glass study depicts a timepiece. On a phone, the name leads, followed by the portrait and booking action. The biography uses a caption above a photograph beside the introduction. The services section uses three columns with an accent down the middle.

[stripe.press](https://stripe.press/) · Adapt the quiet separation of landscape and reading area at Stripe Press. Preserve a strong crop at narrow widths. Fraunces and DM Sans. Palette #2f1c19 · #644135 · #e8c894 · #c8e2de · #075c64.

[Original](14/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-14-male-param/assets/PHOTO-CREDITS.md) · [Media](14/media.json) · [Grid](14/layout.json) · [Long name](14/stress.json)

### 15 · Alloy · Dr. Naveen Deol

Dark steel and bright instrumentation focus the eye on preparation and the decision to proceed. The upper edge unites a broad portrait, recessed facts and a large name, ending in a companion action beside the social grid. The glass study depicts a surgical aperture. On a phone, the portrait leads and the name sits directly above booking. The biography uses a framed photograph opposite a ruled introduction. The services section uses a wide opening service with paired cards underneath.

[stripe.com](https://stripe.com/) · Use the diagonal change in color at Stripe to separate the introduction from the actions and carry it behind the phone layout. Outfit and DM Sans. Palette #121c31 · #253c68 · #b6c9e6 · #c2eee7 · #a52e28.

[Original](15/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-15-male-param/assets/PHOTO-CREDITS.md) · [Media](15/media.json) · [Grid](15/layout.json) · [Long name](15/stress.json)

### 16 · Reed · Dr. Deepak Nagaraj

Leaf green and flowing bands connect patterns in the day to a discussion of urinary flow. A broad heading sits above a ruled credentials band. Booking and social controls share the base with a compact fact column. A small stream crowns the lower portrait. The glass study depicts parallel streams. On a phone, the name leads, followed by the portrait and booking action. The biography uses a raised photograph facing the biography. The services section uses an image and title on the left with two columns of services on the right.

[www.apple.com](https://www.apple.com/health/) · Anchor small elements to a broad title and bring the supporting art inward on a phone, as on Apple Health. Manrope and DM Sans. Palette #17392d · #246146 · #b6dfa5 · #f7df95 · #8c3043.

[Original](16/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-16-male-param/assets/PHOTO-CREDITS.md) · [Media](16/media.json) · [Grid](16/layout.json) · [Long name](16/stress.json)

### 17 · Axis · Dr. Gautam Kumar

Ultramarine, light steel and a braided strand relate the first consultation to reconstructive follow-up. A tall central image pairs a left column of figures with a right-hand name and credentials. The base separates the action and links. The glass study depicts a braided helix. On a phone, the portrait leads and the name sits directly above booking. The biography uses a central arched photograph between the title and biography. The services section uses an indexed two-column list.

[www.apple.com](https://www.apple.com/watch/) · Use the clearly separated product and label rhythm on Apple Watch. Make each statistic independently legible at phone width. Outfit and DM Sans. Palette #112b54 · #20428e · #82cfff · #eac9fe · #8f305a.

[Original](17/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-17-male-param/assets/PHOTO-CREDITS.md) · [Media](17/media.json) · [Grid](17/layout.json) · [Long name](17/stress.json)

### 18 · Estuary · Dr. Lalit Kelkar

Sea textures and mulberry ink follow the portrait’s violet scrubs and give a returning patient’s next steps prominence. The large heading faces a compact stack of credentials above the action. An oval portrait anchors the left edge beside a low fact panel. The glass study depicts a wave. On a phone, the portrait leads and the name sits directly above booking. The biography uses an introduction over a shallow image facing a longer biography. The services section uses a compact image and introduction beside a vertical list.

[ouraring.com](https://ouraring.com/) · Oura leaves generous space opposite a closely cropped subject. Keep the action in that space and move it below the image on a phone. Fraunces and DM Sans. Palette #371537 · #793580 · #d9adf2 · #88f3ce · #832345.

[Original](18/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-18-male-param/assets/PHOTO-CREDITS.md) · [Media](18/media.json) · [Grid](18/layout.json) · [Long name](18/stress.json)

### 19 · Lagoon · Dr. Deepika Pal

A translucent aqua rim and wide reading area invite a clear history of bladder changes. A compact credentials panel runs above the name and booking action. The portrait stretches across the right with contacts beneath it. The glass study depicts a loop of water. On a phone, the name leads, followed by the portrait and booking action. The biography uses a full-width photo above two columns of text. The services section uses a wide opening service with paired cards underneath.

[stripe.com](https://stripe.com/) · Use the diagonal change in color at Stripe to separate the introduction from the actions and carry it behind the phone layout. Manrope and DM Sans. Palette #05303d · #006377 · #8eedef · #ffe0a3 · #95341b.

[Original](19/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-19-female-param/assets/PHOTO-CREDITS.md) · [Media](19/media.json) · [Grid](19/layout.json) · [Long name](19/stress.json)

### 20 · Dawn · Dr. Sharada Raut

A warm sunrise, soft curved edges and a quiet writing surface suit a sensitive pelvic health discussion. A freestanding spiral, booking button and links sit left of an arched portrait. The name and credentials form a single right rail above a broad row of figures. The glass study depicts an open spiral. On a phone, the portrait leads and the name sits directly above booking. The biography uses a caption above a photograph beside the introduction. The services section uses a full-width table with the descriptions alongside each service.

[www.headspace.com](https://www.headspace.com/) · Headspace places different-sized illustrations around one text block. Attach the object to the portrait as the columns stack. Fraunces and DM Sans. Palette #451d21 · #933f30 · #ffc28e · #fcd8eb · #63368a.

[Original](20/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-20-female-param/assets/PHOTO-CREDITS.md) · [Media](20/media.json) · [Grid](20/layout.json) · [Long name](20/stress.json)

### 21 · Garnet · Dr. Madhura Desai

Deep garnet against polished metal sets a focused tone for procedure planning and the associated questions. The wide name appears over two columns of facts and actions beside a clipped right portrait. A glass shutter marks the frame. The glass study depicts a radial shutter. On a phone, the name leads, followed by the portrait and booking action. The biography uses a translucent reading panel overlapping the photograph. The services section uses an image and title on the left with two columns of services on the right.

[www.eightsleep.com](https://www.eightsleep.com/) · Use the deep background and concentrated pool of light from Eight Sleep, with a compact central subject at narrow sizes. Manrope and DM Sans. Palette #371424 · #722441 · #eec4af · #bfe4ee · #8e3519.

[Original](21/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-21-female-param/assets/PHOTO-CREDITS.md) · [Media](21/media.json) · [Grid](21/layout.json) · [Long name](21/stress.json)

### 22 · Arc · Dr. Meera Deol

Warm yellow and teal pick up the portrait. Arches tie consultation, testing and continuing care together. An asymmetric arch shelters the portrait between an action column and the profile details. A clear glass bar carries the visit facts below. The glass study depicts a flowing arch. On a phone, the name leads, followed by the portrait and booking action. The biography uses a circular photograph between the title and biography. The services section uses three columns with an accent down the middle.

[stripe.press](https://stripe.press/) · Adapt the quiet separation of landscape and reading area at Stripe Press. Preserve a strong crop at narrow widths. Outfit and DM Sans. Palette #072d32 · #0c5956 · #94e1cf · #fbe28f · #88346b.

[Original](22/before1440.jpg) · [Glass and photography](../../Urologist%20%2822%29/microsite-urology-22-female-param/assets/PHOTO-CREDITS.md) · [Media](22/media.json) · [Grid](22/layout.json) · [Long name](22/stress.json)
