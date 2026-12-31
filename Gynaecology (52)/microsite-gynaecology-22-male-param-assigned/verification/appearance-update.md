# Appearance follow-up - 3 December 2026

This report records the changes after `modern-redesign.md`.

## Hero

Aligned the specialty label and icon using an inline flex layout with a small rounded icon surface. Preserved the prescribed responsive specialty text size. Raised backdrop opacity from .12 to .26 while retaining its light overlay. The background subject now sits on the right, opposite the portrait on the left; removed the previous image mirroring. Phone layouts retain their established stacked composition.

Source and rendered-template checks passed at 320, 375, 768, 1024, 1440 and 1900px: no horizontal overflow, aligned kicker icon, expected backdrop treatment, and working header/hero appointment actions. Hero WCAG 2.1 A/AA scans passed at 375 and 1440px. Visually reviewed desktop and phone captures. Evidence: `browser-hero-adjustments.json`, `hero-adjusted-*.jpg` and `hero-complete-*.jpg`.

## Site 22 contact and appointment action

Replaced the flat contact block with an inset navy panel, an original CSS location sculpture and separate rounded address/contact cards. The sculpture has reserved space on phones and is hidden from assistive technology. Text and actions remain separate from the artwork. The appointment button spans the entire contact card, stays on one line at 320px, and keeps the existing booking handler and analytics attributes.

Source and rendered-template contact checks passed at 320, 375, 768, 1024, 1440 and 1900px. Verified long clinic/address/email values and missing phone/email states in the template. The contact booking action opened and closed the existing modal at every width. Contact WCAG 2.1 A/AA scans passed at 375 and 1440px. Evidence: `browser-contact.json` and `contact-*.jpg`.

## Research and YouTube availability

Both sites 21 and 22 include Research & Articles and Videos in their parameterized templates. A rendered-template browser check confirmed both sections are visible with enabled flags and valid content, and absent when unconfigured. The non-parameterized demonstration pages currently omit both sections. No publications or videos were invented or added to the source pages.

## Scope and limitations

Source and corresponding template styles are identical. Existing booking JavaScript, legal content, footer, section data fields and contact selectors were preserved. Checks used local Chrome with synthetic template data and intercepted API requests; no live appointments were submitted. Earlier full online/offline booking-flow evidence remains in `browser-interactions.json`. This follow-up checked modal entry points, not live booking delivery. No browser errors, failed requests or missing files were reported in the follow-up runs.
