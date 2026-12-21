# Gynaecology corrections and verification

All 21 unassigned sites passed the local smoke tests in static and rendered form. Both folders for assigned site 22 were excluded. The file checksums for site 22 matched before and after the work.

[Device gallery](../preview.html) · [Page results](../results.csv) · [Contrast samples](verified-contrast.csv) · [Earlier audit](report.md)

## What changed

- **All sites.** The unread chat counter now uses a darker red with white text. Placeholder text and inactive booking controls have stronger contrast. The [disabled consent button](verified/1-1-consent.png) stays disabled until the notice has been read. The [enabled button](verified/2-1-agreed.png) uses the practice colour.
- **Sites 1–18 and 20.** The Care Philosophy caption has its own opaque surface above the image. Hit testing confirmed the caption was on top at 375, 768 and 1440 px. [Desktop](verified/1-0-caption1440.png) · [Phone](verified/1-1-caption375.png)
- **[Site 2](verified/2-1-credentials1440.png) and [site 6](verified/6-1-credentials1440.png).** Qualifications and medical registration inherit the foreground used by their labels on dark glass.
- **[Site 15](verified/15-1-label1440.png) and [site 18](verified/18-1-label375.png).** The Services label uses darker ink on the warm background.
- **[Site 21](verified/21-1-visit375.png).** The three first-visit headings and their icons use dark plum on the light panel.
- **Consent links.** All 84 links across the home and Myth Busters templates now use the current doctor's slug. Verified that their static counterparts use local HTML files.
- **Structured data.** The Physician image keeps the documented profile field. If the renderer HTML-escapes a profile URL inside JSON, the page restores its decoded value from the matching avatar. Checked the rendered structured data using distinct profile and social URLs, including query parameters. This browser-side correction depends on JavaScript. The raw production response was not available for inspection.

## Evidence by site

Each row covers four pages in two versions at 320, 375, 768, 1024, 1440 and 1900 px. Template cases cover full, empty and partial records. Bookings cover online and clinic visits with simulated responses, including consent, a test PDF and confirmation. No live appointments were made. All 399 template cases were free of unresolved fields, including attributes and metadata.

Ratios show the lowest measured contrast for the specified area across both versions. A dash marks an area outside the targeted check. All 426 targeted measurements exceeded the 4.5:1 project threshold. The lowest was 5.30:1 in the booking form.

|Site|Page checks|Template cases|Bookings|Credentials|Caption|Services label|Visit headings|Chat badge|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|[1 · Mulberry](../preview.html#1-responsive)|48|19|2|10.57|13.71|—|—|6.39|
|[2 · Lagoon](../preview.html#2-responsive)|48|19|2|7.67|11.89|—|—|6.39|
|[3 · Saffron](../preview.html#3-responsive)|48|19|2|11.46|13.10|—|—|6.39|
|[4 · Periwinkle](../preview.html#4-responsive)|48|19|2|12.72|14.63|—|—|6.39|
|[5 · Garden](../preview.html#5-responsive)|48|19|2|9.64|12.04|—|—|6.39|
|[6 · Midnight](../preview.html#6-responsive)|48|19|2|10.34|16.82|—|—|6.39|
|[7 · Terracotta](../preview.html#7-responsive)|48|19|2|8.22|13.12|—|—|6.39|
|[8 · Atlas](../preview.html#8-responsive)|48|19|2|8.33|13.32|—|—|6.39|
|[9 · Parchment](../preview.html#9-responsive)|48|19|2|9.16|12.14|—|—|6.39|
|[10 · Hibiscus](../preview.html#10-responsive)|48|19|2|7.81|14.50|—|—|6.39|
|[11 · Harbour](../preview.html#11-responsive)|48|19|2|8.29|12.91|—|—|6.39|
|[12 · Apricot](../preview.html#12-responsive)|48|19|2|10.99|12.84|—|—|6.39|
|[13 · Jade](../preview.html#13-responsive)|48|19|2|7.91|12.28|—|—|6.39|
|[14 · Fig](../preview.html#14-responsive)|48|19|2|9.54|14.97|—|—|6.39|
|[15 · Poppy](../preview.html#15-responsive)|48|19|2|11.78|13.70|8.00|—|6.39|
|[16 · Skylight](../preview.html#16-responsive)|48|19|2|8.72|12.37|—|—|6.39|
|[17 · Olive](../preview.html#17-responsive)|48|19|2|11.11|12.64|—|—|6.39|
|[18 · Tangerine](../preview.html#18-responsive)|48|19|2|8.66|13.88|8.25|—|6.39|
|[19 · Iris](../preview.html#19-responsive)|48|19|2|9.65|—|—|—|6.39|
|[20 · Glacier](../preview.html#20-responsive)|48|19|2|9.05|12.40|—|—|6.39|
|[21 · Garnet](../preview.html#21-responsive)|48|19|2|9.43|—|—|14.89|6.39|

## How this was verified

Local Chrome used sample doctor records, local copies of practice assets, CDN font responses and simulated service data. Checks covered broken images, page overflow, duplicate IDs, navigation, FAQ, gallery, video expansion in templates and the appointment dialog. The shared chat icon was checked against its live URL in separate phone captures. Automated contrast checks used axe-core plus foreground measurements against screenshots of the background with the text paint suppressed. Visual inspection covered the corrected areas and the consent states. These checks do not cover every browser, physical device or production service.
