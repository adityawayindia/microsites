# Cardiology design review · 52 and 53

## Direction chosen on 16 December 2026

The 26 November batch contains two practices. Each design replaces the earlier treatment for that doctor. The comparison also considers the other doctor in this batch and site 51.

### 52 · Dr. Nikhil Vaidya · Preventive cardiology

Patients bring readings over time. Place a custom cast-glass heart and a single fine pulse trace alongside the portrait on a deep marine surface. Use mint for the clinical details and a warm appointment button to echo the portrait. Adapt the isolated subject, negative space and deliberate crop seen on [Oura](https://ouraring.com/) on desktop and phone on 16 December 2026. Replace the original arched portrait and long dark statistics strip with a large offset photograph on the left, a narrow row of facts inside the introduction and a separate social row. Follow with the clinic photo on a quiet paper surface, an indexed service list and a preparation checklist over the original tracing photograph. On phones preserve the portrait, place the heart clear of the face and bring booking above the qualifications.

### 53 · Dr. Devendra Menon · Cardiac imaging

Give patients bringing a scan an introduction organised around the portrait, with a blue glass sculpture evoking successive imaging planes. Use the cool light in the photograph, ink blue, periwinkle, a lemon highlight and a serif headline. On 16 December 2026 I reviewed the large quiet margins, compact captions and phone image compositions at [Pentagram](https://www.pentagram.com/). Adapt that rhythm to a three-part cover, with the name, central portrait and vertical statistics, followed by an open profile strip. The previous version placed two rectangular panels side by side. Use an illustrated biography, a modular service grid, a right-hand ultrasound photograph and a stepped report review. On small screens the portrait sits under the heading and the statistics move to a horizontal strip.

## Local verification

Codex reviewed the [comparison gallery](index.html) in Chrome on Windows on 16 December 2026. The original desktop and phone views are included. For either new practice, select a source or populated template and change widths to inspect the full page. The portrait and glass artwork are separate assets. The illustrations were rendered from original geometry to transparent WebP and have a subtle CSS movement, disabled when reduced motion is requested.

| Practice | Layout and images | Empty records and secondary pages | Appointment simulation | Fonts and motion |
|---|---|---|---|---|
| 52 | [26 renders](52/checks.json) | [Passed](52/stress.json) | [Online and clinic](52/booking.json) | [Passed](52/runtime.json) |
| 53 | [26 renders](53/checks.json) | [Passed](53/stress.json) | [Online and clinic](53/booking.json) | [Passed](53/runtime.json) |

### Findings and fixes

- The first desktop preview of 52 showed a clipped contact rail. Moving blur off the sticky header restored the rail to the viewport. The template image fixture now resolves the assistant icon from the practice’s local assets.
- Both practices display Online and Offline as separate rows. The appointment button moves below the identity at phone widths. The stress check exposed a broken Research label with a long doctor name, and a narrow Contact column on 52. The corrected layouts passed the repeat sweep.
- The FAQ and Gallery each use one loop on the homepage. Their footer links are based on available records. Secondary pages omit the redundant lightbox. The source and template have matching video widths and separate left-aligned Research and Videos sections.
- The first pass used 13 home widths between 320 and 1900px including landscape. A second pass used 29 widths on each source and its template with long names and absent records. Both legal pages and Myth Busters were measured at 320, 375, 390, 768, 1024, 1440 and 1900px. Screenshots in the gallery cover six widths. Visual review included the portrait crop, phone header, section transitions, guide and contact cards, gallery, FAQ and footer.
- The menu, booking dialog, FAQ and lightbox opened on all four home pages. Each template had a clinic and online mock booking, including the consent gate, weekday availability, slot selection, multipart fields, a PDF for the clinic visit and confirmation. With both modes disabled, booking controls disappeared. [52 online](52/online.jpg) · [52 clinic](52/offline.jpg) · [53 online](53/online.jpg) · [53 clinic](53/offline.jpg).
- Font files loaded from Google Fonts and cdnjs in local Chrome. Reduced motion suppressed both cover animations. Browser layout tests used local images and synthetic template records, with external booking, media and analytics responses simulated. Physical devices, live hosting, production appointment delivery, email and the deployed storage bucket remain unverified.
