# Plastic Surgery visual refinements

Reviewed 8 December 2026. These 52 practices already had individual compositions. The scope was to refine their existing portraits, services and patient actions while keeping the designs recognisable to returning patients. Each numbered source shares its finish with its rendered template. The comparison for each practice was its own earlier version.

## Design references

- Odyssée Clinic's close-cropped face stays prominent at desktop and phone widths. The surrounding type and controls leave the face clear. The finish follows the edge of each existing doctor portrait, including transparent cutouts. On a phone, the offset shadow gets shorter so it stays inside the available width. [Odyssée Clinic](https://www.odysseeclinic.com.au/)
- The models in Awwwards' 3D collection read through a directional edge and a soft contact shadow. Service cards here use a shallow, brand-tinted edge. Different practices use a bevel, embossed edge or offset mount according to the shape of the underlying card. The original section and reading order remain intact. [Awwwards 3D collection](https://www.awwwards.com/websites/3d/)
- The cosmetic surgery study on Dribbble groups close-up photography with a quiet warm surface for information. The two practices with text directly over photographs now give their specialty and statistics a compact, opaque surface in their own palette. [Cosmetic surgery website study](https://dribbble.com/shots/27860968-Cosmetic-Surgery-Website-Design-Plastic-Surgery-Clinic-Website)
- WONDR's Likha case study describes how the clinic makes specialist credentials and appointment actions prominent. That informed the focus treatment for the header booking action, which uses a white inner edge and a practice-coloured outer outline. The live clinic's initial frames showed its introduction at both widths. [Likha Aesthetic](https://likhaaesthetic.ie/) · [WONDR case study](https://wondr.io/our-work/likha-aesthetic-clinic/)

The reference sites and collections opened in Chrome at 1360 × 840 and 390 × 844. The existing doctor, clinic and gallery images supply the imagery for these refinements.

## Typography and surfaces

Each practice uses its original heading and body families, loaded from Google Fonts, and its declared system fallbacks. The shared icon library uses cdnjs Font Awesome 6.7.2. The header rail's two named faces use the same version-pinned solid and brand WOFF2 files. A typography stylesheet can control the prescribed responsive sizes independently of these finish rules.

The ivory Atelier practice uses ink on warm surfaces. Verdant Blush pairs its original teal journey with legible blush numerals and light body copy. In practices 3–52, portrait frames keep their original masks, focal point and aspect ratio. Procedure icons, contact controls, gallery edges and open FAQ surfaces take their colours from the existing design tokens. Across the set, the six surface treatments vary the light edge and offset without replacing an individual practice's layout.

## Verification

For every source and template, relative luminance was calculated from the actual CSS colours for primary and secondary text, service titles, header booking, and statistic tiles. The 50 practices with flat hero colour tokens also have a token-pair measurement for the hero. The lowest ratios were 13.46:1 for body text, 7.39:1 for secondary text, 9.51:1 for service titles, 5.12:1 for header booking, 9.60:1 for statistic tiles and 10.65:1 for the solid hero pairs. Photographic regions also require sampling the rendered image. [104 colour records](design-colours.json)

In a separate Chrome review, 12 representative source designs were rendered at 375, 768 and 1440 CSS pixels with the final responsive font scale, heavier reading text and compact specialty labels, using reduced motion to stabilise capture. Hero text was compared with the composited background beneath it. The lowest observed sample was 4.93:1. All 36 views fitted the viewport, and the inspected font faces reached the browser's loaded state. The FAQ opened in each practice. Header hover colours, the computed font families and the individual viewport measurements are recorded here. [Browser inspection](design-browser.json)

The visual sheets show source practices 1, 2, 5, 8, 14, 18, 22, 29, 34, 40, 46 and 52. The sheets crop to the relevant section to show image placement, text hierarchy and corner treatment. Interactive controls and the sticky header were tested separately. [Desktop heroes](design-hero-1440.jpg) · [Phone heroes](design-hero-375.jpg) · [Service sections](design-services.jpg)

Keyboard follow-up used the Tab key to reach the header booking action in five representative practices, including the rendered template for practice 2. The button receives a three-pixel outline and a contrasting white separation on keyboard focus. Practice 2's journey was also checked against computed foreground and background values. [Keyboard inspection](design-keyboard.json)

The browser checks use locally served practices, rendered template records and cached provider responses for repeatability. Production-origin font and integration behaviour requires a deployment URL. The per-practice checks accompany these visual samples. [Checks](checks/)

Repeat measurements used fresh viewports after the fonts and hero photographs decoded. Each recorded width was measured three times to distinguish actual photo contrast from movement between the text coordinates and the screenshot. The skip link also passed keyboard focus and idle visibility checks at 375px. [Repeat measurements](design-photo-rechecks.json)
