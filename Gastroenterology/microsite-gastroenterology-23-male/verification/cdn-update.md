# CDN fonts and icons - 3 December 2026

All four pages now link Google Fonts and Font Awesome 6.7.2 on cdnjs. Removed local text-font face declarations. The legacy icons.css remains a CDN import for previously published HTML. Myth Busters uses Inter from Google Fonts instead of embedded font data; widget layout and behavior are preserved. Existing unused font files are retained but no longer requested.

Verified all 16 source/rendered-template pages across gastro 23 and 24 with real CDN font requests from a separate HTTPS origin. Heading/body, solid/brand icons, and Myth Busters Inter faces loaded. Checked widths 375 and 1440px. Evidence: gastro 23 source verification/cdn-fonts-results.json and each variant's cdn-*.jpg. Other integrations were intercepted during this targeted test; this is not a new full booking-flow test.

Live URL https://digidr.app/test-3222-himesh-panda was patched using backups and conditional object-generation checks. Font and icon loading passed on home, Myth Busters, privacy and terms pages. Doctor content and booking logic were preserved. Evidence: gastro 23 source verification/cdn-live-results.json. No other live profile was changed.

Translation remains a server-side follow-up: none of these four local templates, or the supplied profile's stored HTML, contains language.js or digidr-i18n-config. The DigiDr serving layer injects both into live responses. Its missing language.js request remains; removal requires that publisher/server code or setting. No unsupported translation flag or client-side workaround was added.
