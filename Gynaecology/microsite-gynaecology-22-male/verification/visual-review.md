CURRENT DESIGN: See verification/modern-redesign.md (modern-redesign.md from the verification folder). Earlier design descriptions below are retained as historical evidence.

# Visual verification - Gynaecology 22 male

Reviewed 3 December 2026. Illustrative practice: Dr. Neil Deshmukh, Forma Gynaecology. Audience: patients identifying the doctor, reviewing consultation topics and arranging an appointment.

Cool porcelain neutrals, dark petrol brand surfaces and cobalt appointment actions. Outfit headings and Manrope body text. Original ultrasound still life and architectural linework complement the faceted octagonal portrait.

Profile details occupy the left side, the portrait the right, with a separate statistics/social strip below. Phones retain the profile-first reading order, clipped corners, vertical accents and visible booking action.

Services sit in stepped light cards beside their heading on a dark field. A calendar illustration accompanies a horizontal visit guide; a narrow contact introduction faces a stacked contact panel.

Live design references, viewed on desktop and phone: [Aman Amangiri](https://www.aman.com/resorts/amangiri) for quiet surfaces, image framing and a visible booking action; [Stripe Press](https://stripe.press/) for the relationship of headings, metadata and imagery. Adapted to medical content and the mandated type scale. Reference screenshots and browser limitations are in the site 21 source verification folder. The Modern House was blocked by a security challenge and is excluded from visual-reference passes.

## Results

| Item | Status | Evidence | Fix applied / observation |
|---|---|---|---|
| D1 - Direction and research | PASS | Brief above; reference screenshots in site 21 | Palette, font, portrait shape and section relationships implement the stated direction. |
| D2 - Distinct composition | PASS | Comparison table below; index-1440.jpg and index-375.jpg | Hero and two later sections have structural changes, not only new colours or photos. |
| D3 - Finish throughout | PASS | index-320/375/768/1024/1440/1900.jpg; review-overview.jpg | Clear face crops, aligned content edges, natural text wrapping and deliberate section rhythm. Later sections and footer were reviewed as part of the full page. |
| D4 - Unorthodox, professional | PASS | Hero and services in desktop/phone captures | The faceted portrait and stepped service panels establish a geometric identity; profile reading order and booking remain explicit. |
| D5 - Mobile composition | PASS | Six-width home captures; mobile-menu.jpg; booking-online.jpg; chatbot-mobile.jpg | Compact navigation, clear portrait, four-by-two social controls and stacked content. Internal scrolling keeps long booking/consent content usable. |
| D6 - Identity across pages/templates | PASS | Four-page screenshots; corresponding source/param captures | Shared footer content, site colours, typography and profile identity. Myth deck layout stays intact and inherits the palette. |
| Typography, item 47 | PASS | [Computed comparison](../../microsite-gynaecology-22-male-param-assigned/verification/typography.md), [raw measurements](../../microsite-gynaecology-22-male-param-assigned/verification/font-sizes.json) | Applied the 0.855 scale once. Scoped the hero heading rule so legal titles use their own size. |
| Navigation / footer | PASS | browser-final.json; source browser-secondary.json | Removed unavailable Research/Video footer anchors from source pages; refreshed secondary-page screenshots. Rendered FAQ anchors resolve after initialization. |
| Online/offline booking | PASS with fixtures | browser-interactions.json in source; browser-all.json in param; booking/consent/confirmation images | Validation, consent, submission and confirmation exercised for both modes. Booking script remains byte-identical to the established integration. |
| Chatbot | PASS with fixtures | browser-final.json; chatbot-mobile.jpg; chatbot-landscape.jpg | Corrected the copied greeting to gynaecology; reply and viewport bounds rechecked. |
| Banner, Facebook, optional content | PASS with fixtures | Parameterized browser-all.json, browser-extras.json and browser-config.json | Tested populated/empty states, banner dates, optional sections and missing contacts; live service availability is not claimed. |
| Myth Busters | PASS | browser-myths.json; myths-page-*.jpg; myths-invitation-*.jpg | Eleven answers, evidence links, saved questions, voting, responsive page and bottom-rooted invitation verified. |
| Assets | PASS | ../assets/IMAGE-SOURCES.txt | New About photo, hero artwork, feature illustration and favicon for each site. Permitted portrait/gallery reuse; standard UI symbols and required myth catalogue retained. Every raster is below 500 KB. |
| Accessibility | PASS for automated checks | axe-*.json and browser-config.json in param | Automated WCAG checks found no violations in tested pages. Keyboard gallery, modal/menu and reduced-motion checks passed; not a complete manual accessibility certification. |

## Structural comparison

Each row was compared at 1440px and 375px. Reference: Gynaecology 21. Reference screenshots: ../../microsite-gynaecology-21-male/verification/index-1440.jpg and index-375.jpg. New captures: index-1440.jpg and index-375.jpg in this folder.

| Section | Reference arrangement | New arrangement and purpose |
|---|---|---|
| Hero | Centred masthead and oval between facts and statistics | Left profile with faceted portrait to the right, then a horizontal information strip. Phone profile details precede the portrait and strip. |
| Services | Light ruled text lists | Dark asymmetric section with heading at left and stepped cards at right. Cards stack in one column on phones while retaining the light/dark hierarchy. |
| Visit preparation | Dark split illustration/notes panel | Heading and calendar above three horizontal note panels. Phones place the illustration between heading and stacked notes. |

## Screenshot index

| Page / state | Viewports | Files |
|---|---|---|
| Home, full page | 320, 375, 768, 1024, 1440, 1900 | index-{width}.jpg |
| Privacy / terms, full page | Same six widths | privacy-policy-{width}.jpg; terms-of-service-{width}.jpg |
| Myth Busters, full page | Same six widths | myths-page-{width}.jpg |
| Menu, chat, invitation | Phone; chat also 844x390 landscape | mobile-menu.jpg; chatbot-mobile.jpg; chatbot-landscape.jpg; myths-invitation-mobile.jpg |
| Booking and consent | Desktop offline; phone online; simulated landscape/reduced viewport in param | booking-offline.jpg; booking-online.jpg; consent-offline.jpg; consent-online.jpg; confirmation-offline.jpg; confirmation-online.jpg |
| Configurable integrations | Parameterized desktop | facebook-populated.jpg; banner-active.jpg; optional content captures listed in browser-all.json |

The browser reports list the exact captures produced by each run. Full-page sheets help compare structure; individual screenshots retain detail. Source and template fixtures intentionally differ in biography length, services and contact data.

## Limits and configuration

All API writes and integration responses were intercepted; no real appointment was created. Source identities are illustrative. Configure real profile, contact, analytics and booking data and upload the static assets before deployment. Operating-system sharing, physical mobile keyboards, live booking availability, external message delivery and Lighthouse scores remain unverified. Native device checks were not substituted with a claim of completion.


Hero background follow-up, 3 December 2026: added a unique, softly faded specialty photograph. See verification/hero-background-update.md (or hero-background-update.md from this verification directory), hero-background-contrast.json and the refreshed hero-{width}.jpg captures. Foreground typography, portraits, page structure and booking logic are preserved.
