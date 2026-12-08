# Hero background update - 3 December 2026

Added an original, people-free specialty photograph to the existing hero. Site 21 uses a warm limestone teaching-model still life; site 22 uses a cool blue colposcope still life. Separate decorative layers fade the photo while keeping all profile content, portrait shapes and actions at full opacity. On phones the photo fades to the page surface below the portrait area.

Saved image: [hero-background.webp](../assets/hero-background.webp). Source and parameterized asset files match. Parameterized markup resolves the static image through the prescribed GCS slug path. Generation method: Built-in image_gen.imagegen.

| Item | Status | Evidence |
|---|---|---|
| Six responsive widths | PASS | hero-320.jpg, hero-375.jpg, hero-768.jpg, hero-1024.jpg, hero-1440.jpg, hero-1900.jpg; browser-polish.json |
| No browser or asset-request errors | PASS | browser-polish.json |
| Worst-case hero text contrast | PASS | 4.69:1; hero-background-contrast.json |
| Foreground/layout preservation | PASS | CSS opacity applies only to .hero-backdrop; original profile and portrait elements are intact |
| Supporting image uniqueness | PASS | Different generated subjects and WebP hashes; IMAGE-SOURCES.txt |

This is a hero styling change. The earlier full booking/integration verification remains in verification-report.txt; those flows were not rerun for this decorative update. Existing D2 structural comparisons and secondary-page checks are outside the scope of this change.

Final image-generation prompt:

> Use case: product-mockup. Asset: ultra-wide 3:1 photographic hero background for an elegant male gynaecologist's website, warm limestone, ivory, dusty terracotta and muted blush palette. An original premium editorial still life: a small clearly inanimate ivory and muted rose educational uterus model with fallopian tubes and ovaries on a sculptural low limestone pedestal, a closed unmarked cream linen medical notebook beside it. Objects grouped in the rightmost quarter; generous quiet warm ivory stone negative space across left and centre, subtle natural window shadows across the entire background. Wide horizontal composition, soft morning light, refined photographic material detail, restrained contrast suited to a faded website backdrop. Model is manufactured teaching equipment, no real tissue. No people, hands, faces, body parts, rooms, flowers, text, labels, numbers, logos, branding or watermark. Do not draw a website, portrait or UI. Produce the background image only.
