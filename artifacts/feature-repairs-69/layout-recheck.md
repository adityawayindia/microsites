# Responsive layout and template recheck

19 December 2026 · Local Chrome · 69 unassigned sites · 138 versions · 414 pages

All 4,761 layout samples passed the final automated checks. [Results by version](./layout-checks.csv) include the tested widths and a digest of each version’s home and legal HTML, main stylesheet, navigation stylesheet and main script.

## Findings and corrections

- With a long doctor name, the compact menu disappeared at desktop widths on 57 sites. The compact state now takes precedence over the wide-screen CSS. The menu opened and closed with the long profile at the tested widths.
- Reflowed narrow headers, restored the full Book Appointment label and made footers wrap their links. Adjusted hero names and the two consultation modes for narrow cards. Resolved horizontal page overflow on 5 sites.
- Restored the short hero description on Pediatrician 2. Its biography now renders once in About. Removed unused commented stat placeholders. Improved credential contrast on Radiology 1 and the mobile biography on Neurology 1.
- Cleaned up template examples in CSS and JavaScript comments. The per-site SEO drafts can retain documented merge fields under AGENTS.md §29. These were tested after substitution.

## What was checked

- Each homepage was measured at 320, 375, 640, 641, 768, 844, 1024, 1199, 1200, 1201, 1280, 1440 and 1900 CSS pixels. The 844 × 390 case is landscape. Both legal pages were measured at 320, 375, 768, 1024, 1440 and 1900 pixels.
- Every parameterized homepage was also tested with a 50+ character name, long credentials, a long email and address, and uneven lists. The long profile was checked on both legal pages at 320, 768 and 1440 pixels.
- Checked for page overflow, clipped headings, header control overlap, hidden navigation, duplicate IDs, broken visible on-page links, unresolved placeholders, local asset references and JavaScript errors. Tested menu toggles at compact widths. Reviewed screenshots of affected layouts. These measurements do not represent a manual review of every section at every width.
- Checked all 25 customizable text fields with supplied values, fallback rendering and optional empty records. Homepage galleries, FAQ entries, articles, services and videos each use one data loop in their own section. The [earlier smoke tests](./verification.md) cover simulated online and clinic bookings.

## Scope

Tests used simulated doctor data, service responses and local assets. External gallery images were excluded from browser fixtures and checked separately. All 23 distinct Unsplash URLs returned HTTP 200 with image content types. Live appointments, real-device keyboards, deployed fonts and production visitor-ID registrations remain unverified. Assigned sites and Myth Busters were excluded.
