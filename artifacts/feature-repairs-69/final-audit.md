# Final check of 69 unassigned microsites

19 December 2026 · Local Chrome · 69 static and 69 rendered template versions · 414 pages

All 138 versions passed the local checks. The [per-version results](./final-audit.csv) list the pages tested, the production settings still to confirm and a digest of the checked files. Assigned folders and Myth Busters were excluded from this pass.

## Corrections

- Fixed lingering doctor, qualification and contact placeholders, including the doctor name in four rendered legal footers. Removed empty phone and email links from two static demos. For missing data, the legal pages omit empty credentials and use NA for unavailable contact fields.
- Updated example-domain links, social previews, canonical URLs, physician metadata and malformed Radiology sitemap links. Removed unused banner and telephone input libraries from legal pages.
- Restored keyboard access to gallery images and returned focus to the opener after closing menus, galleries and booking dialogs. Preserved existing controls where they already handled the interaction.
- Restored chat on the two Orthopedics legal pages, aligned the widget with the shared script and added missing phone keyboard styles. Replaced invalid static analytics IDs with the existing guarded loader on 17 demos.

## Verification

- Checked all three HTML pages per version, the SEO drafts and local references. Verified all 25 configurable text fields and the populated and fallback template states. No stray template fields or unintended bracketed placeholders were detected. Nine static examples retain the guide’s [Insert Date] marker on both legal pages. The corresponding templates render the supplied date.
- Exercised keyboard activation and focus return at 375 px. Checked the FAQ, shared actions, keyboard-accessible gallery and booking dialog. For rendered profiles, tested the three-video preview, expansion and collapse, and the 1280 px fallback state with unavailable booking, missing contact details and empty media.
- Checked both legal pages at 375, 768 and 1440 px for horizontal overflow, heading clipping, chat visibility, visitor counts and runtime errors. Retested all 138 template legal pages with missing contact and credential values at 320 px. Spot-checked phone screenshots of affected states.
- Tested chat on the homepage, privacy policy and terms page for each of the 21 updated widget versions. The 63 checks opened the widget, reduced viewport height from 812 to 440 px, verified input visibility, received a simulated response and closed the widget. The shared icon URL returned HTTP 200 with the SVG content type.
- Rechecked changed files after corrections. The [earlier responsive matrix](./layout-recheck.md) covers 4,761 samples and the [earlier functional tests](./verification.md) cover simulated online and clinic bookings. These are separate test runs.

## Before deployment

- 67 static demos lack a configured GA4 measurement ID. Of these, 27 have a guarded loader and 40 only queue events. Pediatrician 3 and 4 share an existing measurement ID. Confirm the intended property for each before launch. All 69 templates accepted the supplied test ID.
- 56 static visitor identifiers are provisional folder names. The [original results](./results.csv) list them. Verify production registration and any outstanding effective dates with the practice.
- Browser tests used local files, fixture doctor records, simulated API responses and substituted external media. Real appointment submission, on-device keyboards, production analytics delivery, deployed-origin fonts and visitor registrations were outside the local test.
