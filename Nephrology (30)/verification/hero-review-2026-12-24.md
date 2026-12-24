# Nephrology hero review

24 December 2026 · Chromium 151 · All 30 previews and their matching templates

## Design brief

Patients comparing kidney specialists need to recognise the doctor, check qualifications and find the right action quickly. Each hero keeps one unobstructed portrait. The name, practice details and statistics occupy distinct areas. Existing practice colours carry through to the rest of each site. Dark tones identify a key information block, light surfaces separate the supporting facts and the accent marks the main action. Fine contour lines echo the forms of the existing glass sculptures. These details stay clear of the portrait.

The comparison pages were Anaesthesiology 1 and 10 and the previous Nephrology 1 and 30. In those examples the appointment controls and social links shared a tile. Separating them lets the portrait, action and numbers form different groups. On smaller screens the artwork gives way to reading space. The identity or the portrait leads, with actions visible in the first few rows. Social icons regroup in two rows of four on phones.

The work covers the home hero only. The existing header, other sections, legal pages, booking scripts and template fields remain in place. The first 20 static previews now include the same unavailable medical registration value as the corresponding empty records. When booking is unavailable a Services shortcut occupies the hero action area.

## Live references viewed on 24 December 2026

- [Stripe Press](https://stripe.press/) at 1320 and 390 px. Tight editorial labels sit apart from a large image. The phone layout gives the image a clear reading order. Adapted for the specialty label and the doctor portrait.
- [Aman](https://www.aman.com/) at 1320 and 390 px. The reservation action keeps a position of its own when navigation collapses. Adapted for the dedicated appointment area. Media was still loading during review.
- [Anthropic](https://www.anthropic.com/) at 1320 and 390 px. The opening typography sets a strong hierarchy with few elements. Adapted through contrasting heading and metadata weights, with the name free to wrap on phones.

## Verification

All 990 focused checks passed at 320, 375, 640, 760, 761, 768, 1024, 1120, 1121, 1440 and 1900 CSS px. Each width used the static preview, a locally rendered template with ordinary data and a template with a long name, extended qualifications, fellowship and both consultation modes. The checks cover portrait loading, frame count, component boundaries, horizontal overflow, action availability, eight social targets and computed typography. Ten long-name cases needed additional clearance at 1900 px and passed the rerun.

All 30 complete static pages passed 90 additional checks at 375, 768 and 1440 px. Keyboard activation of Services scrolled to the services section. The booking dialog opened and closed in all 30 previews with simulated availability. A separate simulation with both modes disabled verified the fallback on variants 1, 10, 20 and 30. No appointment was sent. The minimum contrast of the checked solid colour pairs was 7.25:1.

Google Fonts and Font Awesome faces loaded from their CDNs in local Chromium. The templates used sample records and local assets. Production fonts, real backend data and deployment remain unverified. The review is scoped to the hero and its interactions.

## Practice compositions

| Site | Doctor | Layout | Phone sequence |
|---|---|---|---|
| 1 | Dr. Kunal Kulkarni | The arch holds the portrait and the dark booking bar anchors its base. A mint title and long social shelf face the image. | Name → Portrait → Action → Credentials → Links → Statistics |
| 2 | Dr. Vikram Mathur | The portrait sits between a short introduction and an ink statistics column. The controls close each side independently. | Portrait → Name → Action → Credentials → Statistics → Links |
| 3 | Dr. Mihir Jain | A dark title spans the clinical notes and glass object. The image extends down the opposite side. | Name → Portrait → Credentials → Action → Statistics → Links |
| 4 | Dr. Aditya Malhotra | One continuous midnight field links an open heading to a broad action line. The numbers occupy a narrow side rail. | Name → Portrait → Action → Credentials → Statistics → Links |
| 5 | Dr. Neel Sethi | The glass detail completes a name masthead. Below, a broad vault portrait sits next to a sequence of horizontal facts. | Name → Portrait → Action → Links → Credentials → Statistics |
| 6 | Dr. Jay Joshi | A central circular portrait breaks a horizontal band. A vertical register of numbers balances the name and credentials. | Portrait → Name → Action → Credentials → Statistics → Links |
| 7 | Dr. Mira Mehta | The name and credentials form the wide top and narrow left of an L opposite a tall photograph. | Name → Portrait → Action → Credentials → Statistics → Links |
| 8 | Dr. Kavya Sen | A broad indigo nameplate meets a petal-shaped photo. The figures sit below the credentials, with the controls at the lower edge. | Name → Portrait → Action → Credentials → Statistics → Links |
| 9 | Dr. Naina Sinha | A slim column of identity and notes sits beside an expansive portrait, with links and statistics on a separate baseline. | Portrait → Name → Action → Credentials → Links → Statistics |
| 10 | Dr. Tara Pillai | A wide heading aligns with an elevated statistics block. The image starts beside the profile notes, above a paired action row. | Name → Portrait → Action → Credentials → Statistics → Links |
| 11 | Dr. Naman Menon | A vertical introduction and compact links counterbalance the arched photograph. The appointment action leads into a bottom statistics strip. | Name → Portrait → Credentials → Action → Links → Statistics |
| 12 | Dr. Arnav Vora | The image is inset between a white facts column and a compact biography. A continuous action band finishes the layout. | Portrait → Name → Action → Credentials → Statistics → Links |
| 13 | Dr. Keshav Datar | The booking link and a small sculpture sit between the identity and the clinical details. A fine-lined base holds the numbers. | Name → Portrait → Action → Credentials → Links → Statistics |
| 14 | Dr. Tushar Bakshi | The name bridges notes and photograph, with the statistics spanning two rows on the outer edge. | Name → Portrait → Action → Credentials → Statistics → Links |
| 15 | Dr. Pranav Kulkarni | A tapered photograph anchors the right edge while a full-width social strip connects the two columns. | Name → Portrait → Credentials → Action → Statistics → Links |
| 16 | Dr. Ishaan Bhat | A pale nameplate caps the inset facts and deep blue qualifications. The call to action rests independently below the notes. | Portrait → Name → Action → Credentials → Links → Statistics |
| 17 | Dr. Charvi Tandon | The sculpture introduces the title above a central round portrait, with the numbers set apart from the clinical notes. | Name → Portrait → Action → Credentials → Statistics → Links |
| 18 | Dr. Neha Dalal | The upright portrait divides a tinted identity from a quiet facts column. A small right-side action balances the social controls. | Portrait → Name → Action → Credentials → Statistics → Links |
| 19 | Dr. Manasi Chawla | The portrait runs alongside the name, paired metadata and wide booking row. Social links form an unbroken footer to the hero. | Name → Portrait → Action → Links → Credentials → Statistics |
| 20 | Dr. Niyati Naik | The right photograph spans the entire profile. Registration and booking form a narrow column beside a vertical statistics ledger. | Name → Portrait → Credentials → Action → Statistics → Links |
| 21 | Dr. Sanjay Kohli | An independent glass object ends the name row. A broad social rail meets a small button beneath the profile. | Portrait → Name → Action → Credentials → Links → Statistics |
| 22 | Dr. Ishan Rao | The statistics open the narrow text column. The curved portrait occupies the right field and social links run below. | Name → Portrait → Action → Credentials → Statistics → Links |
| 23 | Dr. Sagar Kamat | A full-width typographic heading crowns a photograph, a credential column and a vertical record of practice facts. | Name → Portrait → Action → Credentials → Statistics → Links |
| 24 | Dr. Tejas Mehra | A central photograph connects a narrow statistics rail to a stacked identity, details and booking column. | Portrait → Name → Action → Credentials → Statistics → Links |
| 25 | Dr. Prakash Talwar | The dark canopy continues around the portrait and glass object. A pale statistics band closes the composition. | Name → Portrait → Credentials → Action → Links → Statistics |
| 26 | Dr. Nikhil Chatterjee | A strong horizontal name panel introduces a row of numbers. A slender social inset sits beside the action. | Name → Portrait → Action → Links → Credentials → Statistics |
| 27 | Dr. Nisha Deo | A circular central portrait sits between the long credentials block and the elevated numbers. The social row is a dark plinth. | Portrait → Name → Action → Credentials → Statistics → Links |
| 28 | Dr. Madhavi Kohli | An open title sits above two coloured horizontal bands. The extended link row gives way to the action at the far right. | Name → Portrait → Action → Credentials → Statistics → Links |
| 29 | Dr. Reva Rao | The sculpture and heading are a two-part masthead. A straight portrait edge lines up with credentials and the numbers underneath. | Name → Portrait → Credentials → Action → Links → Statistics |
| 30 | Dr. Anjali Kamat | A full-height plum portrait faces a luminous heading. The credentials sit in deep plum beside three individual fact rows, with the two controls aligned below. | Name → Portrait → Action → Credentials → Links → Statistics |
