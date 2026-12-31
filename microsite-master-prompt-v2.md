create 2 new Unani microsites. 1 for male doctors and 1 for female doctors, and follow the Unani  microsite naming scheme inside the Unani  folder


**Mandatory for every microsite.** Work on one standalone and `-param` pair at a time. Read [AGENTS.md](AGENTS.md), [parameterization.md](parameterization.md) and [verification.md](verification.md) before building. Complete Steps 1–4 for this pair before starting another. Never generate a batch first and audit it afterwards.

## Step 1: Create a New Specialty Microsite

Refer to the attached `<microsite-name>` microsite and create a new microsite for `<specialty>` named `<microsite-name>`. Create this microsite for a `<gender>` doctor, ensuring that all text, images, and visual elements are appropriate for the specified gender. 

- Follow `agents.md` and the existing project architecture.
- Use the [shared video card CSS](AGENTS.md#a7b-youtube-videos) in the non-param site. Even a single sample video keeps the width of one regular grid column.
- Create a unique visual identity with specialty-inspired hero backgrounds, a different font style, a distinct color palette, and selected section layout changes.
- Give every microsite a unique, ultra-modern, ultra-luxurious design with an ultra-premium finish. Use real photography, liquid glass surfaces, and 3D effects to create a striking first impression. Tailor the composition and effects to the practice, keeping text easy to read and booking easy to find.
- Each section should look creative and unique in a way that looks good and professional.
- Use high-quality, free-to-use images with verified licensing or generate appropriate and relevant images as needed.
- Ensure all sections, components, interactions, and responsiveness work correctly across mobile, tablet, and desktop.
- Fix all visual issues, broken elements, and console errors.
- All the pages of the microsite should have the same footer.

## Step 2: Verify the Microsite&#x9;

- Follow `verification.md` to verify all elements and functionality.
- Compare the finished site with the closest existing microsite on desktop, tablet, and phone. Verify that the hero and at least two later sections have distinct layouts. Check that real photography, liquid glass surfaces, and 3D effects create a striking, ultra-modern, luxurious impression across the site. Fix any generic sections, poor contrast, or effects that obscure content or booking, then review again.
- Test navigation, forms, social media sections, Facebook widgets, banners, and other integrations.
- Visually inspect the booking system flow, chatbot window for layout, spacing, usability, icons, text sizing and responsiveness.
- Fix identified issues and re-verify the affected elements.
- Have a look over the whole microsite once it is done and check for any layout issue that does not look good and looks odd then fix those

## Step 3: Parameterize and Smoke-Test

Parameterize `<template-name>` according to `parameterization.md`.

- Ensure all required content, branding, banners, and settings are configurable and working correctly.
- Smoke-test the microsite along with complete appointment booking flow, including validation, submission, and confirmation modals for both **online and offline bookings**.
- Verify the banner system, Facebook widgets, chatbot, and overall website after parameterization.
- [Compare video card sizes](verification.md#youtube-videos) in the standalone and rendered `-param` pages using the same video and caption at desktop, tablet and phone widths.
- Check responsiveness, console errors, broken assets, and regressions.
- Match the template booking code to the four reference blocks in [parameterization.md](parameterization.md) §§4b–4c.

## Step 4: Mandatory compliance check before the next microsite

- Run the [per-microsite compliance gate](verification.md#mandatory-per-microsite-compliance-gate) and the complete `parameterization.md` §6 checklist on the final files. Verify all four pages in both versions, including the three Philosophy pillars, four Process steps, conditional loops, links, metadata, shared scripts and booking behaviour.
- Record a separate result with evidence for this pair. Any failed, skipped or unverified required build check means **BLOCKED**. Fix and retest before proceeding. If a check cannot run, report the blocker and stop.
- Only an evidenced **PASS** permits starting the next microsite or reporting the last one complete. Keep outstanding live release checks explicit.

do not change anything else.


generate sites one by one and it should NOT be similar look-wise, color-wise. all the sites should be beautiful looking and attractive and ultra premium as per latest design trends for unique look (use your creativity).

Also make each doctor's portrait image container be of different shape and avoid rounded top and square bottom layout

all the images except the gallery images and doctor portrait should be unique to each microsite