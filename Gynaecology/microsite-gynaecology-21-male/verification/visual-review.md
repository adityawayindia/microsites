CURRENT DESIGN: See verification/modern-redesign.md (modern-redesign.md from the verification folder). Earlier design descriptions below are retained as historical evidence.

# Visual verification - Gynaecology 21 male

Reviewed 3 December 2026. Illustrative practice: Dr. Arvind Rao, Orchid Gynaecology. Audience: patients identifying the doctor, reviewing consultation topics and arranging an appointment.

Warm limestone neutrals, deep brown brand surfaces and terracotta appointment actions. Cormorant Garamond headings and DM Sans body text. Original orchid still life and fine botanical lines complement the fully oval portrait.

A centred masthead spans three independent profile columns. The portrait becomes the second element on phones, followed by the details and appointment action; the oval and botanical frame remain intact.

Services are ruled text rows; the visit guide is a dark split panel with an illustration below its heading and three notes beside it. These create a quieter editorial rhythm without moving content between sections.

Live design references, viewed on desktop and phone: [Aman Amangiri](https://www.aman.com/resorts/amangiri) for quiet surfaces, image framing and a visible booking action; [Stripe Press](https://stripe.press/) for the relationship of headings, metadata and imagery. Adapted to medical content and the mandated type scale. Reference screenshots and browser limitations are in the site 21 source verification folder. The Modern House was blocked by a security challenge and is excluded from visual-reference passes.

## Results

| Item | Status | Evidence | Fix applied / observation |
|---|---|---|---|
| D1 - Direction and research | PASS | Brief above; reference screenshots in site 21 | Palette, font, portrait shape and section relationships implement the stated direction. |
| D2 - Distinct composition | PASS | Comparison table below; index-1440.jpg and index-375.jpg | Hero and two later sections have structural changes, not only new colours or photos. |
| D3 - Finish throughout | PASS | index-320/375/768/1024/1440/1900.jpg; review-overview.jpg | Clear face crops, aligned content edges, natural text wrapping and deliberate section rhythm. Later sections and footer were reviewed as part of the full page. |
| D4 - Unorthodox, professional | PASS | Hero and services in desktop/phone captures | The three-part portrait-centred masthead and ruled services create an editorial composition; facts and booking remain explicit. |
| D5 - Mobile composition | PASS | Six-width home captures; mobile-menu.jpg; booking-online.jpg; chatbot-mobile.jpg | Compact navigation, clear portrait, four-by-two social controls and stacked content. Internal scrolling keeps long booking/consent content usable. |
| D6 - Identity across pages/templates | PASS | Four-page screenshots; corresponding source/param captures | Shared footer content, site colours, typography and profile identity. Myth deck layout stays intact and inherits the palette. |
| Typography, item 47 | PASS | [Computed comparison](../../microsite-gynaecology-21-male-param/verification/typography.md), [raw measurements](../../microsite-gynaecology-21-male-param/verification/font-sizes.json) | Applied the 0.855 scale once. Scoped the hero heading rule so legal titles use their own size. |
| Navigation / footer | PASS | browser-final.json; source browser-secondary.json | Removed unavailable Research/Video footer anchors from source pages; refreshed secondary-page screenshots. Rendered FAQ anchors resolve after initialization. |
| Online/offline booking | PASS with fixtures | browser-interactions.json in source; browser-all.json in param; booking/consent/confirmation images | Validation, consent, submission and confirmation exercised for both modes. Booking script remains byte-identical to the established integration. |
| Chatbot | PASS with fixtures | browser-final.json; chatbot-mobile.jpg; chatbot-landscape.jpg | Corrected the copied greeting to gynaecology; reply and viewport bounds rechecked. |
| Banner, Facebook, optional content | PASS with fixtures | Parameterized browser-all.json, browser-extras.json and browser-config.json | Tested populated/empty states, banner dates, optional sections and missing contacts; live service availability is not claimed. |
| Myth Busters | PASS | browser-myths.json; myths-page-*.jpg; myths-invitation-*.jpg | Eleven answers, evidence links, saved questions, voting, responsive page and bottom-rooted invitation verified. |
| Assets | PASS | ../assets/IMAGE-SOURCES.txt | New About photo, hero artwork, feature illustration and favicon for each site. Permitted portrait/gallery reuse; standard UI symbols and required myth catalogue retained. Every raster is below 500 KB. |
| Accessibility | PASS for automated checks | axe-*.json and browser-config.json in param | Automated WCAG checks found no violations in tested pages. Keyboard gallery, modal/menu and reduced-motion checks passed; not a complete manual accessibility certification. |

## Structural comparison

Each row was compared at 1440px and 375px. Reference: Gynaecology 14. Reference screenshots: ../../microsite-gynaecology-21-male/verification/comparison-gynaecology-14-1440.jpg and comparison-gynaecology-14-375.jpg. New captures: index-1440.jpg and index-375.jpg in this folder.

| Section | Reference arrangement | New arrangement and purpose |
|---|---|---|
| Hero | Conventional two-column portrait/profile | Full-width name, independent facts/oval/stat columns; on phones the name leads, then portrait, details and stats. The portrait becomes the organising centre. |
| Services | Three-column rounded card grid | Two ruled lists, reducing decorative containers and emphasising consultation topics. Phones retain the ruled-list treatment. |
| Visit preparation | Large philosophy image and separate timeline | Compact illustration beneath the heading, with three notes alongside on one dark panel; phones preserve the grouped reading order. |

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
