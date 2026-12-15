# FAQ layout review

15 December 2026 · DigiDr microsites

## Design brief

Patients should be able to find a question and read the answer without tracking across a wide empty column. Several Ayurvedic pages put a short introduction beside the entire list, and some layouts reversed the column order. Put the heading, introduction and disclosures on one centred axis. Keep the questions and answers left aligned within that column. Constrain long lines, give the toggle its own space and distinguish the open answer with a quiet brand tint. Keep each practice’s existing type and palette, with card or ruled treatments that follow the section’s own surfaces. At phone widths remove extra side padding and let long questions wrap before the toggle.

## References

Reviewed in Chrome at 1440 and 390 pixels on 15 December 2026.

- [Figma pricing](https://www.figma.com/pricing/) uses a consistent question-to-answer text edge and light separators. The phone layout stacks the section heading above the text.
- [Stripe pricing](https://stripe.com/pricing/) keeps a compact state indicator at the far edge and lets answers use the available width. Keep that alignment as a question wraps.

## Scope

Only FAQ presentation changes. Preserve clinical wording, order, template flags, empty states, keyboard controls, analytics, contact links and existing answer behaviour.

## Browser checks

- Passed 8,241 layout cases. Rendered the FAQ markup and styles from 2,747 homepages in local Chrome at 1440, 768 and 375 CSS pixels, including template examples with sample records. Checked heading and list centring, question width, text wrapping, visible answer height and the collapsed state. These section tests used local styling without external font requests.
- Passed 63 keyboard interaction checks across 11 complete static pages and 10 populated templates at those widths. Enter opened the second question and Space closed it. Each of the 10 templates also hid the section when given no FAQ records.
- Visually reviewed representative pages including Ayurveda, General Physician, Dermatology, Homeopathy, Anaesthesiology, Cardiology and Paediatrics with their page styles and icons. The images below show the initial open item without keyboard focus. The focus outline appears during keyboard navigation.
- The checks use a local browser and simulated practice data. Production deployment and every possible patient question remain outside this review.

## Visual comparisons

| Practice | Previous desktop | Updated desktop | Updated phone |
|---|---|---|---|
| Ayurvedic 21 | [Before](0-before-1440.jpg) | [After](0-after-1440.jpg) | [Phone](0-after-375.jpg) |
| Ayurvedic 22 | [Before](1-before-1440.jpg) | [After](1-after-1440.jpg) | [Phone](1-after-375.jpg) |
| General Physician 21 | [Before](4-before-1440.jpg) | [After](4-after-1440.jpg) | [Phone](4-after-375.jpg) |
| Dermatology 22 | [Before](5-before-1440.jpg) | [After](5-after-1440.jpg) | [Phone](5-after-375.jpg) |
