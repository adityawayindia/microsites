# Google NMT testing microsites

## Female testing pair

`microsite-testing-female` is the English preview for the illustrative Fernwood General Medicine profile. `microsite-testing-female-param` is its Mustache template. Both include the language picker on the home, Myth Busters, privacy and terms pages. Each ships with English inputs and an empty language manifest. Hindi, Odia and Bengali become available when their catalogs are generated and listed in that site's manifest.

Validate the female inputs without contacting Google or writing translations:

```powershell
.\.venv\Scripts\python.exe "Testing/Google NMT/translate.py" --site "Testing/Google NMT/microsite-testing-female" --dry-run
.\.venv\Scripts\python.exe "Testing/Google NMT/translate.py" --site "Testing/Google NMT/microsite-testing-female-param" --dry-run
```

To prepare English inputs for a different doctor using this template, export the four rendered pages and select the matching interface catalog:

```powershell
.\.venv\Scripts\python.exe "Testing/Google NMT/prepare_content.py" --site "Testing/Google NMT/microsite-testing-female-param" --html "rendered/index.html" "rendered/myth-busters.html" "rendered/privacy-policy.html" "rendered/terms-of-service.html" --output "doctor-package"
```

## Male testing pair

`microsite-testing-male` is the browser preview. `microsite-testing-male-param` is its backend template. Both start in English and include Hindi, Odia and Bengali catalogs, a keyboard-accessible language menu, and translated booking/chat interface messages. The menu only enables languages listed in a completed `drafts/review_report.json`.

From the workspace root, check the English inputs without contacting Google.

```powershell
.\.venv\Scripts\python.exe "Testing/Google NMT/translate.py" --language hi --dry-run
```

For a live run, use a Google Cloud project with billing, the Cloud Translation API enabled, and a local Application Default Credentials login with translation access. [Google Cloud Translation setup](https://docs.cloud.google.com/translate/docs/setup)

```powershell
$env:GOOGLE_CLOUD_PROJECT = "your-project-id"
.\.venv\Scripts\python.exe "Testing/Google NMT/translate.py" --language hi
```

Use `--language or` for Odia or `--language bn` for Bengali. Each completed language appears in the preview alongside earlier ones. To regenerate an existing language for comparison, add `--output drafts_v2`.

The script reads public English strings from `locales/en.json` and `content/doctor.en.json`. It uses saved wording when the field and English text both match, then translates other strings through Google's `general/nmt` model or its local cache. It saves the results under `drafts/locales` and `drafts/content` for bilingual review.

Keep buttons and headings short and familiar. In paragraphs, use everyday words while preserving medical details, conditions, warnings and numbers. The wording edits for Hindi, Odia and Bengali are in `wording/hi.json`, `wording/or.json` and `wording/bn.json`. Each entry records the English source so an edit to the source gets a fresh translation.

The preview combines the drafts with the original doctor facts and locally supplied display spellings. Switching languages makes zero Google Translation calls.

## Parameterized site

Check the template catalogs from the workspace root:

```powershell
.\.venv\Scripts\python.exe "Testing/Google NMT/translate.py" --site "Testing/Google NMT/microsite-testing-male-param" --dry-run
```

`--site` selects the input and output directories. Existing `--template`, `--doctor` and `--output` overrides still work, and omitting `--site` keeps the original non-param default. Existing translated drafts are never overwritten by a live run; use a separate output directory for regeneration.

The parameterized pages retain their Mustache fields, conditional branches and loops. `siteLanguageFacts` supplies the current doctor's identity and contact values through existing backend fields. The language engine loads shared catalogs relative to its own script URL, so extensionless legal URLs and a separate `{{path}}` asset host work. Deploy `locales/`, `content/` and `drafts/` alongside the template's `script/` and `styles/` directories.

Shared seed text is translated only when it matches the rendered English. Display spellings are used only when their English facts match this doctor. Unknown or changed content remains in English until a matching translation is supplied. A sample doctor's biography, services or identity cannot replace unrelated rendered content. Phone/email destinations, patient input, booking payloads, API replies and JSON-LD are not machine translated in the browser.

## Preparing a doctor's custom content

After the backend renders the English home, privacy and terms pages, save those three HTML responses locally and export their public text:

```powershell
.\.venv\Scripts\python.exe "Testing/Google NMT/prepare_content.py" --html "rendered/index.html" "rendered/privacy-policy.html" "rendered/terms-of-service.html" --output "doctor-package"
.\.venv\Scripts\python.exe "Testing/Google NMT/translate.py" --site "doctor-package" --dry-run
```

The exporter refuses unresolved templates and mixed doctor profiles. It captures marked custom headings, biographies, service titles/descriptions, legal text and image/accessibility labels, including every rendered loop item. It writes `content/doctor.en.json`, `content/doctor_facts.json`, an initially empty `content/doctor_display.json`, and `locales/en.json`. It does not export booking inputs, scripts or private chat messages. Use a separate package directory for each doctor.

Run the same translation command without `--dry-run` when credentials are configured and you want to generate that doctor's translations. With no `--language`, it generates all three supported languages. Review the translated content and any warnings before publication. Optional reviewed identity spellings belong in `content/doctor_display.json`, for example `{ "hi": { "doctor_name": "…" } }`; the keys are the same as `doctor_facts.json`. Names and contact facts are otherwise preserved from the rendered page.

Publish the doctor's `content/` and `drafts/` folders under `https://storage.googleapis.com/digidr/microsites/<slug>/`, allowing browser reads from the microsite origin. Each page's language script has that location in `data-content-base`, derived from the existing `{{slug}}`. If your deployment serves doctor catalogs elsewhere, change this attribute consistently on all three pages. Serve the report after its catalog files. The engine checks `doctor_facts.json` against the rendered doctor URL before applying a custom package. When no custom package exists, the shared catalog remains available.

These files provide translation functionality; the inherited drafts still require bilingual review. Live chatbot answers and backend-authored error messages retain the language supplied by their API.

## Local verification

The [microsite verification report](qa/verification.md) covers both practice previews and both rendered templates. It records responsive layouts, component checks and the limits of local verification.

`qa/run.cjs` renders all four male template pages for four doctor fixtures. Chromium checks the research shortcuts, publication filtering, translated video controls, keyboard playback, language switching, identity isolation, booking and chat. The long-name fixture exercises ten widths from 320 to 1900 CSS pixels. Booking and chat use local API responses. Screenshots and machine-readable results are saved under `qa/artifacts/`.

```powershell
node "Testing/Google NMT/qa/run.cjs"
```

The runner uses the existing local `mustache` and `puppeteer-core` tools at `%TEMP%/digidr-gmed20-tools/node_modules`. Set `DIGIDR_QA_NODE_MODULES` and `CHROME_PATH` if your installed tools are elsewhere. It closes its browser and local server when finished.
