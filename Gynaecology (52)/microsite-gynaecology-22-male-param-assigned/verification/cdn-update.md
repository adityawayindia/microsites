# CDN-only fonts and icons - 3 December 2026

All four pages use the official Google Fonts CDN and version-pinned Font Awesome 6.7.2 on cdnjs. Site 21 loads Plus Jakarta Sans and DM Sans; site 22 loads Outfit and Manrope. Both Myth Busters widgets use Inter from Google Fonts. Removed embedded widget font data and all six bundled font binaries plus their associated local font license files from each source/template variant. Existing icon CSS is only a compatibility import of cdnjs, with no local font definitions.

Updated the builder to skip font directories and apply the same CDN typography when regenerating pages and the approved widget. Booking logic, data contracts and widget interactions are unchanged. Source and matching parameterized CSS/widget scripts remain identical.

Verified all 16 pages across the four folders in Chrome, rendering templates with synthetic data on a separate HTTPS origin and allowing real CDN requests. Confirmed heading/body/icon font faces load; Myth Busters Inter loads; no font request failures. Layout width checks passed at 320, 375, 768, 1024, 1440 and 1900px. Phone/desktop home and Myth Busters screenshots were inspected. Evidence: site 21 source verification/cdn-fonts-results.json and each folder's cdn-*.jpg. Other external integrations were intercepted; this was a targeted font/layout check, not a new booking submission test.

No local or embedded font assets remain in these folders. No translation integration is present. Changes are local templates; no gynaecology live URL was supplied or deployed.
