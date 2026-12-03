# Modern redesign - 3 December 2026

This report supersedes the earlier design descriptions. Functional evidence remains in the individual browser reports.

Cool glass sculpture: original CSS bevelled volume, floating cube and blue pearl. A rounded asymmetric portrait sits left; profile details and stacked statistic surfaces sit right. The lower page uses a floating dark service panel and soft blue surfaces.

The 3D-style artwork uses CSS perspective, lighting gradients and shadows, with no extra image downloads or WebGL dependency. It is decorative and hidden from assistive technology. Forms are static, so they do not introduce motion. The previously requested faded background images and rounded cards remain. Content ownership, templating fields, booking logic and legal content are preserved.

## Research

[Stripe](https://stripe.com/) viewed on desktop and phone on 3 December 2026: adapted the use of a large dimensional visual mass balanced by clear type and a prominent action. Translated the idea into original sculptures with the practice palette; did not adopt its divider grid. Screenshots: site 21 source verification/reference-stripe-1440.jpg and reference-stripe-375.jpg. [Linear](https://linear.app/) was also opened, but its hero did not finish its reveal in the captured desktop/phone views; those partial captures are not counted as successful hero research.

## Design and verification

| Item | Status | Evidence / observation |
|---|---|---|
| D1 Direction | PASS | Distinct warm pearl / cool glass design briefs; original code-native sculptures |
| D2 Composition | PASS | Hero and later-section changes in table below, compared with earlier review-hero-backgrounds.jpg and review-overview.jpg snapshots |
| D3 Finish | PASS | Six-width full-page review: 320, 375, 768, 1024, 1440, 1900px; index-*.jpg and rendered-template modern-full-review.jpg |
| D4 Professional novelty | PASS | Dimensional objects frame the portrait without covering the face or interactive targets; appointment action remains visible |
| D5 Mobile | PASS | Name, portrait, actions and facts reflow; decorative shapes stay within the hero; browser-polish.json |
| D6 Identity | PASS | Matching source/param styles, consistent palette and footer; site 21 font updated across all four pages |
| Dividers | PASS | Removed header/footer, profile, statistics, contact, visit-note and FAQ separator treatments; grouping now uses spacing and surfaces. Functional form outlines and selected-state indicators remain |
| Typography | PASS | Rendered-template browser-typography.json and font-sizes.json; prescribed sizes retained |
| Configurable content | PASS | browser-config.json in rendered template: 4/5/6/7 services, contact states, gallery and mobile accessibility |
| Booking and overlays | PASS with fixtures | Rendered-template browser-interactions.json: online/offline validation, consent, submission, confirmation, chat, menus, gallery, integrations and long-name reflow |
| Shared logic | PASS | Booking index.js remains byte-identical to its established corresponding source/param integration |

## Structural comparison

| Section | Previous arrangement | Revised arrangement |
|---|---|---|
| Hero 21 | Centred name, three portrait/facts/stats columns | Left profile plus sculptural portrait right; stats become separate floating surfaces below |
| Hero 22 | Profile left, faceted portrait right, full-width information strip | Portrait and 3D volume left; profile and stacked information cards right |
| About 21 | Text left, photograph right | Photograph left and biography right; mobile reading order remains coherent |
| Services 21 | Two-column bordered rows/cards | Spacious three-column borderless surfaces; two and one columns at narrower widths |
| Services 22 | Side heading and staggered cards inside an edge-to-edge dark section | Heading above a regular card group inside a large rounded inset dark panel |
| Visit guide / FAQ | Ruled notes and questions | Separate rounded surfaces without separator lines |

Comparison views: desktop hero-1440.jpg and index-1440.jpg; phone hero-375.jpg and index-375.jpg. The approved Myth Busters catalogue and widget layout remain intact.

Fixed during review: site 22 portrait needed overflow clipping after its shape changed; consultation mode labels were restored to separate lines. Both fixes were rechecked. No real appointments were created; API responses were mocked. Physical devices, live scheduling and Lighthouse scores remain unverified.
