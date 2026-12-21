# DigiDr Word, PDF and image importer

[Compare local model accuracy, draft quality and speed on this laptop](MODEL-COMPARISON.md)

On Windows x64, run Start-AI.cmd with Node.js 22.13 or newer and npm installed. Open http://127.0.0.1:4278/ and import one doctor's Word (.docx or binary .doc), PDF or image (.jpg, .jpeg, .png) file up to 20 MB. Keep the server window open. The launcher installs the locked document readers on first use. Setup verifies the Qwen2.5-1.5B-Instruct Q4_K_M model and llama.cpp b13435 CPU runtime. The initial download totals about 1.15 GB. These files are excluded from Git.

### Running on a Mac

Copy the updated `onboarding-demo` folder to your Mac's Downloads folder. Include `model.gguf` (about 1.12 GB) next to `server.mjs`. You can skip the Windows `runtime` folder, `runtime.zip` and `node_modules`. Use a separate copy on each computer because the document readers use native libraries.

Install [Homebrew](https://brew.sh/) if needed and follow its Terminal setup instructions. In Terminal, run these commands once on the Mac to install [Node.js](https://formulae.brew.sh/formula/node), [llama.cpp](https://formulae.brew.sh/formula/llama.cpp) and the document readers.

```sh
brew install node llama.cpp
cd ~/Downloads/onboarding-demo
npm ci --include=optional --ignore-scripts --no-audit --no-fund
```

Each time you want to start the app, run these commands in Terminal.

```sh
cd ~/Downloads/onboarding-demo
npm start
```

Open [the local demo](http://127.0.0.1:4278/) on the Mac. Leave Terminal open and press Control+C to stop. The app starts `llama-server` automatically when it needs AI.

### Importing a profile

Local AI extraction is on by default. Clear the AI checkbox before importing for faster rules-only extraction. Opening index.html directly supports basic .docx extraction only. Use the local server for all other formats.

The form shows the local model beside the AI checkbox. Keep the tab open until the import finishes.

### Registration councils

The searchable registration and state council lists mirror the [DigiDr onboarding form](https://digidr.app/doctor-onboarding) as observed on 18 December 2026. They are stored locally. Select NMC, DCI, NCH or NCISM to enable the corresponding state list. Switching registration types clears the previous state council.

Imports use the named authority and state council in the document, then look for a clear qualification or specialty in the extracted profile. The same rules work with local AI disabled and when selecting qualifications manually. Inferred types are suggestions for review. A clinic address or PIN never selects the state council. Conflicting or insufficient evidence prompts a manual check. A manual choice takes precedence over later edits.

The onboarding draft stores the registration code in `national` and the state authority in `council`. The microsite export keeps the existing state council field. These fields support onboarding and do not verify a professional registration.

### Medical credentials

The browser loads the [institution](https://digidrapi.digidr.app/api/Medical_Insitution/dropdown), [specialty](https://digidrapi.digidr.app/api/Medical_Specility/dropdown) and [sub-specialty](https://digidrapi.digidr.app/api/Medical_Sub_Speciality/dropdown) lists from DigiDr when the form opens. These requests contain no doctor details. Open a field to search. Select a row or use the arrow keys and Enter. Escape cancels without changing the current value.

Choose a specialty from the list, select **Other**, or type a missing specialty and select **Add**. Changing to a different specialty clears the previous sub-specialty and filters the options. You can also add a missing sub-specialty or institute to the current draft. Custom entries stay local. Imported values are preserved even when missing from a list. If a list fails to load, use **Retry lists** or enter a value manually. Exports keep the existing text values in `education` and `speciality`, with `sub` included in the onboarding draft.

In **Qualifications**, select as many degrees as needed, add missing ones by typing their names, and remove individual entries with ×. Select **Done** to close the dialog. The six starting choices match the list observed on the live form. Both JSON exports keep all selected qualifications in order as a comma-separated `awards` string.

### Importing an image

Use **Import Word, PDF or image** for visiting cards, letterheads, screenshots and photos of printed profiles. Use **Upload Profile Photo** separately for the portrait. The importer accepts one still image at a time, up to 64 megapixels. For the clearest results, fill the frame with the document and avoid glare, perspective distortion and screenshots compressed by messaging apps. OCR is configured for printed English.

The reader checks orientation and contrast and compares three OCR passes. The form flags uncertain fields for review. The model receives filtered text, not the image. Open **Compare with the source image** to zoom in, inspect the text and check highlighted fields. Even when the readings agree, verify the name, credentials, registration number, PIN code, phone and email before exporting.

The browser reads .docx directly. The local Node server reads PDFs and older .doc files in memory. PDFs can contain selectable text or English scans. Limits are 100 pages in total and 20 scanned pages for OCR. Use an unlocked PDF. Check recognised names, phone numbers and registration numbers, especially on scans or multi-column pages. Individual raster images can be previewed from .docx files and text PDFs. Choose a separate photo for older .doc files or photos printed onto a scanned page.

### Missing city, district or state

The importer keeps supplied locations. When a city, district or state is missing, the browser sends only the six-digit PIN to the [Postal PIN Code API](https://www.postalpincode.in/Api-Details). The same lookup runs when entering a PIN manually, including additional clinic locations. It works with local AI turned off.

The importer fills the district and state when the matching post offices agree on each value. Each clinic uses its own PIN for state lookup. If the service only supplies a postal block, one unambiguous block is suggested in City / District for review. Multiple results are offered as choices. You can correct suggestions, enter the location manually or retry if the service is unavailable. Changing a PIN clears its previous lookup suggestions and preserves manually entered locations.

The form and JSON downloads omit Practising Since and WhatsApp Number. Registration year, experience and the patient-facing phone remain separate.

When experience is missing, the form estimates it by subtracting the registration year from the current calendar year. The field shows the year used for the estimate. Changing that year updates the estimate and leaves supplied or manually edited experience intact. Without a valid registration year or supplied experience, the field stays blank. Both downloads include the displayed value as `experience`.

### About the doctor

When local AI is enabled, an empty or missing About section triggers a local request after extraction. The model uses selected professional details, excluding experience and the practice start year. A supplied biography takes precedence. The importer filters career durations from About and keeps the separate experience fields. Review the wording after an import, particularly when an experience claim shares a sentence with other details. The editable About field maps to `introduction` in both JSON downloads.

Check the draft under **About the doctor**. If facts change, clear the About field and select **Generate About** to draft it again. If generation fails, the other imported fields remain available. Supply the doctor's name and at least one practice detail before retrying.

Use the About toolbar to format text, create lists, add or remove links, clear text formatting, undo or redo. The editor also accepts formatted paste. Word (.docx) imports can retain direct bold, italic and underline formatting, hyperlinks and simple numbered or bulleted lists on matched biography lines. Other file formats and AI drafts start as editable plain text. Review formatting after import, especially nested lists and Word styles.

Both downloads use the same `introduction` string. Formatted entries export as HTML with paragraphs, emphasis, underline, lists and links. Only HTTP, HTTPS, mailto and tel links are retained. The editor discards pasted colours, fonts, scripts, images and event handlers. Unformatted text stays plain unless angle brackets need escaping. Select **Export About as plain text** for a template that escapes HTML. This leaves the editor formatting intact. The publishing service must still sanitize any HTML it accepts. Keep the existing template escaping in place.

### Gender

An explicit gender field takes precedence. Doctor-specific wording such as pronouns can produce a suggestion for confirmation. Names and photos are not used to guess gender. Ambiguous cases can be left blank. Gender belongs to the onboarding draft only.

### Review, submit or export

Check each value against the original. The model may omit or misclassify details, including ambiguous dates, roles and personal contacts. Explicitly marked private lines are filtered on a best-effort basis. For long documents only the first 8,500 and last 3,400 characters are sent to the model. The rules still process the full text.

**Review & submit onboarding** requires the doctor's full name, email, gender, specialty and qualifications. Registration year is optional. Leaving it blank omits the start date and preserves any supplied experience. Check the preview, including the selected photo, and confirm permission. Photos extracted from documents start unchecked. **Submit to DigiDr** sends a live registration request. Back to edit cancels the review. Neither JSON download submits the form.

The demo sends a single multipart POST to [DigiDr’s public doctor endpoint](https://digidrapi.digidr.app/swagger/index.html) at `/api/AdminOnbording/public-doctor`. It uses January 1 at midnight UTC of the selected registration year for `Practice_Start_Date` and the first populated clinic as the default. About follows the export formatting setting. Only an included portrait goes into `Profile_Image`. The source file and raw OCR transcript are excluded.

After a successful submission, export any needed files, then reset or import the next doctor. If the result is uncertain, check DigiDr before retrying. The demo never automatically retries a submission. Run `node --test submit.test.mjs` to verify the request against an in-memory mock without creating records.

The UI and model bind only to loopback (ports 4278 and 14278). Model inference starts on demand and shuts down after two idle minutes. The form uses external fonts, icons and the DigiDr logo. Document content is processed locally. Use on a trusted single-user computer. This local demo is not a public deployment.

