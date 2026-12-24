# Dr. Arunoday Mondal · Parameterization review

Codex rechecked `microsite-arunoday-mondal-param` against `parameterization.md` on 24 December 2026. The local renderer passed the raw JSON-LD checks and all 48 browser checks with zero unresolved placeholders. Production integration and the real appointment check remain open.

## Repeat verification

- The original whole-page Mustache rendering escaped URLs and names as HTML entities in JSON-LD and broke JSON syntax for multiline addresses. The [local renderer](../../scripts/mondal-renderer/README.md) now serializes the Physician object separately. It leaves the existing double-brace fields intact. All 15 [regression tests](../../scripts/mondal-renderer/render.test.cjs) passed. They include byte comparisons outside the metadata block and on all five other files.
- [Raw metadata results](raw-metadata.json) cover eight HTTP responses from the local server, with JavaScript disabled in Chromium. Home and Myth Busters each passed the sample, query string, multiline and literal closing-script cases. The decoded fields matched the input and each page contained exactly one JSON-LD block with the same text as the response.
- Two HTTP checks of the sample slug at `https://digidr.app/arunoday-mondal/` received no response body or status for Home. The URLs ending in `myth-busters`, `privacy-policy` and `terms-of-service` returned HTTP 404. These results do not establish how the production publisher handles JSON-LD. All 16 public image files matched their local copies byte for byte.
- The first browser run could not load external resources in the sandbox. The rerun with public asset access passed the local booking, optional section, long profile and QR checks. All appointment requests were intercepted. No real booking or email was attempted.

## Changes and evidence

| Area | Result |
| --- | --- |
| Template vocabulary | All 164 distinct keys match the playbook. All seven template files parsed successfully with balanced sections. Four records rendered without residual markers in the HTML and SEO files. No template placeholders appeared in JavaScript, CSS or JSON. |
| [Rendered pages](audit.json) | 48 Chromium checks covered Home, Myth Busters, Privacy Policy and Terms of Service at 1440, 768 and 390 pixels with sample, full, mixed and empty records. No stray braces, page errors or cross-profile text appeared. |
| Metadata | Myth Busters uses the supplied specialty. Home no longer names a fixed city. Both pages receive complete JSON-LD before browser scripts run. Tests checked a name with an apostrophe, an ampersand in the specialty, a multiline address with quotation marks and a portrait URL with query parameters distinct from the social image. |
| Images | Both hero backgrounds inherit the same slug-specific URL from the rendered markup. Published 16 previously missing files under `gs://digidr/microsites/arunoday-mondal/assets/` with a create-only condition. Anonymous HTTP GET returned 200 and identical bytes for all 16. The portrait returned an allow-origin header for `https://digidr.app`. No permissions changed. |
| [Booking](flows.json) | Tested clinic only, online only, both and disabled with intercepted API responses. The tests checked working days, past dates, time slots, disabled submission before consent, one multipart submission per enabled single-mode test, the clinic report attachment and both confirmations. The first test scrolled the wrong container. Rerunning against the dialog scroller passed without changing consent behavior. |
| [Optional content and QR](sections.json) | Tested 0, 1, 3, 4 and 6 videos, poster-to-player activation, expansion and collapse, mixed and empty gallery, FAQ and research data. The test decoded four square PNG downloads from Home and Myth Busters using two fixture profiles. |
| About | Computed biography text was rgb(89, 76, 66) on white, with 8.28 to 1 contrast before and after expansion at 375, 768 and 1440 pixels. The long-name check used a separate fixture. |

## Screenshots

[Desktop](hero-1440.jpg) · [Tablet](hero-768.jpg) · [Phone](hero-390.jpg) · [Collapsed biography](about-375-closed.jpg) · [Expanded biography](about-375-open.jpg)

## Release limits

The template changes and renderer are local. The image objects are published. The production publisher is outside this workspace. It must use the renderer or equivalent JSON serialization before serving the page. Plain whole-document Mustache rendering still has the original issue. Verify the raw production responses, live QR binding and live media after publishing. All booking tests used mocks per the user's instruction. Section 4c reserves a real booking and email confirmation for an approved staging or live test before go-live.
