# Ayurvedic template audit before repairs

> The findings below describe the initial review. See the [follow-up smoke tests](smoke-tests.md) for the 37 repaired templates.

17 December 2026 · Codex · Local working tree · Read-only review of all 40 numbered templates

**All 37 unassigned templates have at least one discrepancy.** The three assigned templates also have findings. No microsite files were edited. [Guide](../../parameterization.md) · [Site-by-site test evidence](results.json)

## Priority findings

### Sites 2, 4–15 and 17–20

1. **Incorrect physician specialty in 34 pages.** The homepage and Myth Busters page of each template identify the physician as `Cardiovascular` in JSON-LD. Both the original template source and the browser’s final structured data show this value. The page labels use the supplied specialty. Check §3.1. Examples include [site 2 home](../../Ayurvedic%20%2840%29/microsite-ayurvedic-2-male-param/index.html#L32) and [site 2 Myth Busters](../../Ayurvedic%20%2840%29/microsite-ayurvedic-2-male-param/myth-busters.html#L32).
2. The available-days loader adds a guard for a missing doctor ID. This differs from the literal §4b and §4c reference. It prevents a request with no ID. The mock submissions with valid IDs passed. In the separate empty-ID test, booking buttons remained visible without a booking-settings request. The guide’s explicit rule for hiding buttons when both settings are false passed with a valid ID.

### Sites 21–40

1. **Two homepage loops each for Gallery and FAQ.** Both the section and its footer link consume the same records. §§5e and 5h require one loop for each list on the home page. Local Mustache rendered the expected items, but the production renderer can consume the list in the first location and leave the second empty. Keep the loops only in their sections and set footer links from the rendered sections.
2. **Consent links** on Home and Myth Busters use relative privacy-policy.html and terms-of-service.html paths. Replace them with the current doctor’s slug routes from §§0 and 6.
3. **Static background images** use ../assets/botanical.webp in all 20 stylesheets. Sites 25, 29, 32, 33, 39 and 40 also use ../assets/hero.webp. Resolve the storage URLs through the slug in the HTML. Ordinary CSS does not process placeholders.
4. **Missing details.** A missing language count left the value blank. Zero and invalid input appeared literally. Missing country codes left a dial link and a label beginning with +-. The missing-count rule calls for NA. Only valid numbers should remain clickable. See §1.
5. **Encoded values in structured data.** With standard Mustache escaping, the profile path, a name containing an apostrophe and a street containing an ampersand retained HTML entities in the JSON. The older pages did not decode these values before assigning the final physician data. Verify with the deployed renderer too.
6. **Shared scripts.** The chatbot differs from the §4a copy and refers to an older ENT icon path. The appointment lookup omits the guide’s missing-ID guard and uses different code to display modes. The scripts also contain slug tokens in comments. These comments are outside the rendered HTML. The consultation-mode labels themselves passed the functional tests below.

### Assigned sites 1, 3 and 16

- All three repeat the FAQ loop, and have the older language, partial phone, chatbot and booking-script issues. All were examined locally using synthetic data only.
- Sites 3 and 16 also repeat the gallery loop, use .html consent links and retain HTML entities in JSON-LD in the local renderer. §3 exempts assigned templates from the GA4 and social preview migration. Their older settings were not counted as failures under that rule.
- Site 1 lacks the home canonical and physician JSON-LD, uses .html destinations in sitemap.xml and llms.txt, and can leave stray punctuation in legal text for missing credentials. The appointment button uses .cta-btn without the standard #openBookingBtn ID. Both mock bookings succeeded using that button. The expected booking_submitted event and Enter-key file picker did not fire in the local test.

## Per-site results

The loop counts are for the assembled homepage. Each should be one. The booking column counts successful simulated submissions with the expected payload and confirmation. “None” in the tags column means no unresolved parameters were found.

| Site | Group | Unresolved tags | Gallery / FAQ loops | JSON-LD specialty | Chatbot §4a | Bookings |
|---|---|---|---|---|---|---|
| [1](../../Ayurvedic%20%2840%29/microsite-ayurvedic-1-male-param-assigned/index.html) | Assigned | None | 1 / 2 | absent | Differs | 2/2 |
| [2](../../Ayurvedic%20%2840%29/microsite-ayurvedic-2-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [3](../../Ayurvedic%20%2840%29/microsite-ayurvedic-3-male-param-assigned/index.html) | Assigned | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [4](../../Ayurvedic%20%2840%29/microsite-ayurvedic-4-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [5](../../Ayurvedic%20%2840%29/microsite-ayurvedic-5-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [6](../../Ayurvedic%20%2840%29/microsite-ayurvedic-6-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [7](../../Ayurvedic%20%2840%29/microsite-ayurvedic-7-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [8](../../Ayurvedic%20%2840%29/microsite-ayurvedic-8-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [9](../../Ayurvedic%20%2840%29/microsite-ayurvedic-9-female-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [10](../../Ayurvedic%20%2840%29/microsite-ayurvedic-10-female-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [11](../../Ayurvedic%20%2840%29/microsite-ayurvedic-11-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [12](../../Ayurvedic%20%2840%29/microsite-ayurvedic-12-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [13](../../Ayurvedic%20%2840%29/microsite-ayurvedic-13-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [14](../../Ayurvedic%20%2840%29/microsite-ayurvedic-14-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [15](../../Ayurvedic%20%2840%29/microsite-ayurvedic-15-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [16](../../Ayurvedic%20%2840%29/microsite-ayurvedic-16-male-param-assigned/index.html) | Assigned | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [17](../../Ayurvedic%20%2840%29/microsite-ayurvedic-17-male-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [18](../../Ayurvedic%20%2840%29/microsite-ayurvedic-18-female-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [19](../../Ayurvedic%20%2840%29/microsite-ayurvedic-19-female-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [20](../../Ayurvedic%20%2840%29/microsite-ayurvedic-20-female-param/index.html) | 2–20 redesign | None | 1 / 1 | Cardiovascular | Matches | 2/2 |
| [21](../../Ayurvedic%20%2840%29/microsite-ayurvedic-21-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [22](../../Ayurvedic%20%2840%29/microsite-ayurvedic-22-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [23](../../Ayurvedic%20%2840%29/microsite-ayurvedic-23-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [24](../../Ayurvedic%20%2840%29/microsite-ayurvedic-24-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [25](../../Ayurvedic%20%2840%29/microsite-ayurvedic-25-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [26](../../Ayurvedic%20%2840%29/microsite-ayurvedic-26-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [27](../../Ayurvedic%20%2840%29/microsite-ayurvedic-27-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [28](../../Ayurvedic%20%2840%29/microsite-ayurvedic-28-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [29](../../Ayurvedic%20%2840%29/microsite-ayurvedic-29-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [30](../../Ayurvedic%20%2840%29/microsite-ayurvedic-30-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [31](../../Ayurvedic%20%2840%29/microsite-ayurvedic-31-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [32](../../Ayurvedic%20%2840%29/microsite-ayurvedic-32-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [33](../../Ayurvedic%20%2840%29/microsite-ayurvedic-33-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [34](../../Ayurvedic%20%2840%29/microsite-ayurvedic-34-male-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [35](../../Ayurvedic%20%2840%29/microsite-ayurvedic-35-female-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [36](../../Ayurvedic%20%2840%29/microsite-ayurvedic-36-female-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [37](../../Ayurvedic%20%2840%29/microsite-ayurvedic-37-female-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [38](../../Ayurvedic%20%2840%29/microsite-ayurvedic-38-female-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [39](../../Ayurvedic%20%2840%29/microsite-ayurvedic-39-female-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |
| [40](../../Ayurvedic%20%2840%29/microsite-ayurvedic-40-female-param/index.html) | 21–40 | None | 2 / 2 | Ayurvedic medicine | Differs | 2/2 |

## What the checks establish

- All 40 templates parsed with balanced Mustache sections. The vocabulary, case, fallback fields and fixed Ayurveda service icon checks passed. The audit found no missing local static image files.
- 1,120 renders covered four HTML pages and three SEO files per site with four data scenarios. The 1,280 browser checks covered Home, Myth Busters, Privacy and Terms in desktop Chrome at 1440 and 390 CSS pixels with complete, empty, partial and alternate profiles. Visible text, serialized DOM, metadata and attributes were scanned for literal and encoded placeholders.
- **Strict brace scan.** Sites 3, 16 and 21–40 contain adjacent closing braces at the end of valid nested JSON-LD on Home and Myth Busters. These trip a literal double-brace scan. They are JSON punctuation. Parsing and pretty-printing the same JSON in memory left no unresolved template tags. No file was rewritten.
- Gallery and FAQ counts worked with populated, incomplete and empty lists in the local renderer. A separate run with no usable records removed the empty sections, links and lightbox. Three of six supplied videos appeared initially.
- Both consultation modes, either alone and neither enabled were tested with a numeric doctor ID. All 40 templates hid booking buttons when both were false and kept “1 mode” after HTTP 503 and incomplete settings. This corrects the earlier concern that sites 21–40 could only show a number.
- All 80 mock bookings passed the API lookup, weekday, date, slot, consent, multipart submission and confirmation checks. The clinic test included a sample PDF. No requests were sent to a patient or live booking service.
- These are local tests using sample records and intercepted requests. Production storage availability, real data substitution, live booking, email, analytics delivery and chat replies remain unverified. The audit does not certify deployment readiness or replace a full design and accessibility review.
