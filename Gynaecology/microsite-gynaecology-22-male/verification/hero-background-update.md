# Hero background update - 3 December 2026

Added an original, people-free specialty photograph to the existing hero. Site 21 uses a warm limestone teaching-model still life; site 22 uses a cool blue colposcope still life. Separate decorative layers fade the photo while keeping all profile content, portrait shapes and actions at full opacity. On phones the photo fades to the page surface below the portrait area.

Saved image: [hero-background.webp](../assets/hero-background.webp). Source and parameterized asset files match. Parameterized markup resolves the static image through the prescribed GCS slug path. Generation method: Built-in image_gen.imagegen.

| Item | Status | Evidence |
|---|---|---|
| Six responsive widths | PASS | hero-320.jpg, hero-375.jpg, hero-768.jpg, hero-1024.jpg, hero-1440.jpg, hero-1900.jpg; browser-polish.json |
| No browser or asset-request errors | PASS | browser-polish.json |
| Worst-case hero text contrast | PASS | 4.67:1; hero-background-contrast.json |
| Foreground/layout preservation | PASS | CSS opacity applies only to .hero-backdrop; original profile and portrait elements are intact |
| Supporting image uniqueness | PASS | Different generated subjects and WebP hashes; IMAGE-SOURCES.txt |

This is a hero styling change. The earlier full booking/integration verification remains in verification-report.txt; those flows were not rerun for this decorative update. Existing D2 structural comparisons and secondary-page checks are outside the scope of this change.

Final image-generation prompt:

> Use case: product-mockup. Asset: ultra-wide 3:1 photographic hero background for a premium gynaecology website with a cool porcelain, petrol blue and muted cobalt visual identity. An original clean clinical editorial still life of a compact white colposcope optical head, with paired eyepieces and a glass objective lens on a short precision support arm, positioned on the far RIGHT quarter of a frosted glass surface. Show the complete optical head with generous margins. A subtle curved cable, pale blue layered glass planes and soft linear shadows create an architectural background. The left and centre are broad quiet pale ice-blue negative space for website content. Refined soft daylight, realistic white medical plastic and glass textures, low contrast appropriate for a slightly faded background. Objects only, no people or hands, faces, body parts, flowers, clinic room, text, labels, numbers, screens with images, branding, logos or watermark. Do not create a website, portrait or UI. Generate only the background image.
