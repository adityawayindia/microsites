# Google NMT microsite verification

10 December 2026 · Local source previews and rendered Mustache templates

## Design brief

**Chapter Physician Clinic.** An adult general-medicine patient should be able to recognise the physician, read their qualifications and find an appointment in their preferred language. The portrait, identity and practice statistics occupy three adjacent columns on a wide screen. On a phone the name leads, followed by the portrait, credentials and actions. The service index uses paired rows with a shared baseline. The contact section brings its introduction alongside a vertical directory. These three changes distinguish the profile from General Physician 7, which groups the statistics inside the identity column, presents services as individual numbered tiles and places the contact introduction above two cards. The existing blue ink, pale blue paper and teal appointment action carry through the booking and legal pages.

**Fernwood General Medicine.** Keep the forest-green practice identity, Spectral titles and rust appointment action. The arched portrait shares a spread with the name, the biography sits beside a photographic margin, and the service index has a separate dark introduction. On small screens the register sits below the identity and the service introduction leads the list. Preserve the consultation guide and shared Myth Busters deck.

**References reviewed on 10 December 2026.** Stripe Press places supporting metadata alongside a primary title. Chapter uses that separation for identity and practice statistics. Aman keeps its reservation action available alongside navigation. Both practices retain the booking action beside the compact menu. [Stripe Press](https://stripe.press/) · [Aman](https://www.aman.com/)

| Design acceptance | Chapter compared with General Physician 7 | Fernwood compared with Chapter |
|---|---|---|
| D1 · Hero | A three-column portrait, identity and vertical statistics register. | Arched portrait opposite the identity with a full-width register below. |
| D2 · Biography | The instrument photograph and biography retain separate reading areas. | A narrow photographic margin sits beside the introduction and biography. |
| D3 · Services and contact | Two service entries share each ruled row. Contact pairs an introduction with a vertical directory. | A dark service introduction sits beside one continuous list. The dark contact panel separates the address from the appointment action. |
| D4 · Identity | Blue structural surfaces, teal actions and a rectangular portrait with one rounded corner. | Warm paper, forest-green rules, rust actions and an arched portrait. |
| D5 · Mobile | The name precedes a full-width portrait. The service index becomes a single column. | Name and portrait stay adjacent. The statistical register follows the credentials and actions. |
| D6 · Shared components | Source and template use the same home stylesheet, publication structure, video structure and specialty deck. | Source and template retain the consultation guide and shared component layouts. |

## Browser evidence

Google Chrome ran against local HTTP previews. The four packages each have a home page, a Myth Busters page, a privacy policy and terms of service. Chrome scrolled all 16 pages at 320, 375, 768, 1024, 1440 and 1900 CSS pixels. All **96 page/width checks** passed the horizontal-overflow, visible-image and unresolved-placeholder assertions. The separate multilingual fixture also exercised 640/641 and 1200/1280 pixels.

The links below open the local screenshot and assertion directories. Each contains full-page JPEGs named `page-WIDTH.jpg`, `myth-busters-WIDTH.jpg`, `privacy-policy-WIDTH.jpg` and `terms-of-service-WIDTH.jpg`. The JSON reports identify the fixture, observations and failed requests. Screenshots are ignored QA artifacts, outside the deployable site packages.

| Practice | English preview | Rendered doctor template |
|---|---|---|
| Chapter Physician Clinic | [Screenshots and results](artifacts/acceptance/male/base/) | [Screenshots and results](artifacts/acceptance/male/param/) |
| Fernwood General Medicine | [Screenshots and results](artifacts/acceptance/female/base/) | [Screenshots and results](artifacts/acceptance/female/param/) |

| Width | Observed composition |
|---|---|
| 320 | The closed menu leaves booking and the three quick actions available. Chapter’s portrait occupies its own row. Fernwood fits the name alongside the portrait. |
| 375 | Chapter’s portrait measures 320 × 320 CSS pixels. Fernwood’s arched photograph measures 121 × 145. The legal Back and language controls remain reachable. |
| 768 | Chapter places the statistics below the identity and portrait. Fernwood keeps its service introduction and list legible at tablet width. |
| 1024 | The compact header leaves room for the doctor’s name. Both homepages retain one large portrait, with the appointment action inside the identity section. |
| 1440 | Chapter’s 399 × 499 portrait, identity and statistics form three columns. Fernwood’s 363 × 435 portrait shares the upper spread with the identity. |
| 1900 | Both practices retain bounded reading columns. The portrait, identity and statistics stay grouped in the centre of the page, with room for the desktop quick-action rail. |

### Computed type sizes

Both previews and both rendered templates produced the following values in CSS pixels, matching AGENTS.md §0.2. The viewport JSON includes the measurements for the other audited widths.

| Role | 375px | 768px | 1440px |
|---|---:|---:|---:|
| Doctor name | 37.62 | 47.0592 | 61.56 |
| Hero kicker | 12.825 | 13.68 | 13.68 |
| Biography, profile facts and navigation | 15.39 | 15.39 | 15.39 |
| Consultation mode names | 18.81 | 18.81 | 22.23 |
| About heading | 26.505 | 32.49 | 32.49 |
| Service titles | 19.665 | 20.52 | 20.52 |
| FAQ questions | 17.955 | 19.665 | 19.665 |
| Contact item headings | 18.81 | 19.665 | 19.665 |
| Header brand name | 13.68 | 14.535 | 15.39 |
| Header booking action | 11.115 | 12.825 | 15.39 |
| Footer disclaimer | 11.97 | 11.97 | 11.97 |

## Acceptance checks

| Item | Status | Evidence | Fix or observed result |
|---|---|---|---|
| Header, A and §3 | PASS | [Navigation and language tests](run.cjs), [mobile menu](artifacts/acceptance/male/base/mobile-menu.jpg) | Services, Contact, Research, Mythbuster, Blog and Dr Login render in order. Empty publications give one disabled Research label. The full mobile booking label and translated long-name layouts passed. |
| Hero and typography, B and Q | PASS | [Chapter portrait](artifacts/acceptance/male/base/detail-home-375.jpg), [Fernwood portrait](artifacts/acceptance/female/base/detail-home-375.jpg) | In both practices, the kicker computed to 12.825px at 640px and 13.68px at 641px. Kicker and profile facts computed to weight 600, ordinary reading text to 500. |
| Availability and booking, B and K | PASS | [Rendered Chapter checks](artifacts/acceptance/male/param/browser-interactions.json), [rendered Fernwood checks](artifacts/acceptance/female/param/browser-all.json) | All four online/clinic combinations exercised. An absent doctor ID skips the availability request. Only a response containing both booleans updates the hero and booking controls. Clinic and online fixture submissions exercised validation, consent, confirmation and the booking payload. |
| About, services, specialty and contact, C–H | PASS | [Chapter services](artifacts/acceptance/male/base/detail-services-1440.jpg), [Chapter contact](artifacts/acceptance/male/base/detail-contact-us-375.jpg), [Fernwood guide](artifacts/acceptance/female/base/guide-final.jpg) | Chapter’s paired service index and stacked contact directory reflow on phones. Readable specialty details and appointment controls remain in their owning sections. Fernwood’s guide supports keyboard selection. |
| Research and YouTube, H | PASS | [Three-article fixture](artifacts/acceptance/male/param/detail-research-papers-1440.jpg), [phone video fixture](artifacts/acceptance/male/param/detail-heart-videos-390.jpg) | Blank titles and unusable links are filtered. Five playable videos show three initially. Expansion, focus, inline frame replacement, collapse and the translated controls were exercised. Secondary-page Research links returned to the visible heading. |
| Gallery and FAQ, I–J | PASS | [Template regression suite](run.cjs), [gallery lightbox](artifacts/acceptance/female/param/gallery-lightbox.jpg) | Each homepage template has one image loop in Gallery and one FAQ loop in FAQ. Footer links read the rendered homepage sections. Mixed, empty and uneven records exercised filtering, keyboard navigation and the accordion. |
| Footer, chat and legal, L–N | PASS | [Chapter fixture results](artifacts/results.json), [Fernwood landscape chat](artifacts/acceptance/female/param/chatbot-landscape.jpg) | Footer shortcuts agree across the home and legal pages. The chatbot launcher uses its translated visible label. The Chapter legal pages use the prescribed word “incidental,” remove the demo phone placeholder and preserve missing-contact fallbacks through language changes. The illustrative English preview uses 10 December 2026 as its effective date. Templates retain the backend date. |
| Analytics, S | PASS for exercised callbacks | [Booking and consent checks](artifacts/acceptance/female/param/browser-all.json) | The browser captured booking and consent callbacks against fixtures. Live analytics ingestion and individual unexercised event types remain unverified. |
| Fonts, icons and images, O and T | PASS on local origin | [Chapter network log](artifacts/acceptance/male/base/browser-all.json), [Fernwood network log](artifacts/acceptance/female/base/browser-all.json) | Browser responses include actual Google font files and Font Awesome faces from their CDNs. The Chapter preview portrait fell from 233,167 to 52,104 bytes and Fernwood’s from 50,713 to 20,164 bytes. JPEG fallbacks remain available. |
| Myth Busters, V | PASS for catalogue, navigation and reveal | [Chapter deck](artifacts/acceptance/male/base/myth-busters-375.jpg), [Fernwood deck](artifacts/acceptance/female/base/myth-busters-1440.jpg) | All eleven existing General Medicine cards are available in catalogue order. The page retains the supplied deck layout, reveal controls and practice colours. |
| Google NMT package integrity | PASS | [Regression results](artifacts/results.json) | English, Hindi, Odia and Bengali switch and restore in Chapter. Tests cover a second doctor, custom content, a missing catalogue and rapid switches. Fernwood exposes English only. All four translation dry runs completed without contacting Google. |

All four variants passed the browser share checks for copying the profile URL, updating the button caption and moving focus to the manual-copy field when clipboard access fails. [Share test results](artifacts/acceptance/male/base/browser-share.json)

### Lighthouse

Lighthouse 13.6.0 ran on the two local source homepages with mobile simulation and real CDN resources. The axe WCAG A/AA homepage scans also reported zero automated violations across the two sources and two rendered templates. Lighthouse identified render-blocking external stylesheets. Mobile loading performance remains the lowest-scoring category. [Lighthouse measurements](artifacts/acceptance/lighthouse.json)

| Preview | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Chapter Physician Clinic | 61 | 100 | 100 | 100 |
| Fernwood General Medicine | 64 | 100 | 100 | 100 |

## Verification limits

Production-origin font CORS, public backend rendering, real appointment delivery, third-party player sound/fullscreen, native OS sharing and physical on-screen keyboards require their respective environments. Local checks used controlled booking, chat, social-feed, analytics and player responses. The Hindi, Odia and Bengali catalogues remain drafts requiring bilingual review, including the corrected liability term.
