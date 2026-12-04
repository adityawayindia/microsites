# Mobile booking header correction

Verified 4 December 2026 for dentist 35–38, source and rendered parameterized versions, on home and Myth Busters pages.

The previous 480px override explicitly placed booking in grid row two across the full header width. Removed that layout. The header now keeps the brand and actions on one flex row, with the booking button immediately before the hamburger. At 640px and below, the visible booking label is **Appointment**, as explicitly requested by the user; wider screens retain **Book Appointment**. This user instruction supersedes the guide's full-label requirement on phones. Long doctor names wrap naturally without clipping or pushing the controls into a second row. Both controls retain minimum 44px touch targets. Existing booking triggers, availability rules and analytics remain intact.

Validation: 56 browser check groups across all eight versions. Each home and Myth Busters header checked at 320, 375, 480, 640, 768, 1024 and 1440px, including relative placement, visible labels, target sizes, name clipping and page overflow. Booking dialogs and hamburger menus opened successfully. Additional 50+ character name and hidden-booking states passed at five widths. No browser errors, failed requests or missing resources. Live CDN fonts loaded during verification. Source/template CSS parity, all 16 label pairs, build syntax and Git whitespace checks passed.

The per-site folders contain `browser-mobile-header.json` and phone/desktop header screenshots. Visual inspection of the 375px dentist-37 header confirms the requested single-row composition.
