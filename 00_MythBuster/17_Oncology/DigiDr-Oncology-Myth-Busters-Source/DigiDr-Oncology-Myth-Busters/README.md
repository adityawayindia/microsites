# DigiDr Oncology Myth Busters

11 cancer myths in the established DigiDr blue, yellow and white format. The opening reads: “11 cancer myths. Facts that matter.” Every headline is a myth statement. Original animated SVG illustrations sit beside concise, sourced answers. The component is a general education draft for review by an oncologist before patient rollout.

## Open and embed

Open `dist/DigiDr-Oncology-Myth-Busters.html` in a browser. This single file contains the JavaScript, vector illustrations, styles and Inter font. It does not require a build server, CDN or external font service.

For a microsite, copy `dist/digidr-oncology-myths.js` to your assets directory, then add:

```html
<digidr-oncology-myths storage-key="YOUR-DOCTOR-SLUG"></digidr-oncology-myths>
<script src="/assets/digidr-oncology-myths.js" defer></script>
```

Use a different `storage-key` for each doctor's microsite on the same origin. `dist/embed-example.html` demonstrates placement inside another page. The component uses Shadow DOM to separate its CSS from the host page and CSS container queries to adapt to the available width.

## Included experience

- Left introduction, animated oncology emblem, Myth Busters wordmark and Add your myth card.
- Right card deck with Top, Show all 11 and a Mine tab that appears when the visitor has a saved myth.
- Eleven distinct animated vector scenes, with answer-state details and readable captions.
- A direct Reveal the answer action, source links, a practical takeaway and Previous/Next navigation.
- Local upvotes, saved myths, copy/delete controls and discovery state.
- A motion toggle, operating-system reduced-motion support, keyboard controls and native dialogs.
- Care guidance on relevant topics is visible before the reveal interaction. The module does not diagnose or triage visitors.

## Honest data and production integration

This is an editorial selection of 11 topics. No patient survey or measured popularity ranking is claimed. Card numbers describe the editorial order. In the default preview, votes start at zero and reflect only this browser. Saved myths remain on the device and are not sent to a doctor or published. Anyone using the same browser profile can see those saved items.

The optional `src/backend-adapter.js` is an integration example, not a deployed backend. It is not loaded by the default page. To connect genuine shared votes and private submissions, implement the documented transport contract and then call `element.setTransport(transport)`. The clinic must provide authentication/session handling, validation, rate limits, moderation, privacy handling and the doctor response workflow appropriate to its service. A public topic requires explicit review; saving a suggestion must not automatically publish it.

Transport methods:

```js
const transport = {
  state: async () => ({ votes: { biopsy_spread: 12 }, voted: ["biopsy_spread"] }),
  vote: async (id, voted) => ({ id, votes: 12, voted }),
  submit: async ({ claim, context, wantsReply, consentPublic }) => ({ ticket: { id: "server-ticket-id" } })
};
await document.querySelector("digidr-oncology-myths").setTransport(transport);
```

The numbers above only illustrate an API response. They are not seeded into the widget. Scope the endpoint and catalogue to oncology and the doctor or clinic. Do not reuse another specialty's database identifiers.

## Edit and rebuild

- Content and primary sources: `src/myths.json`.
- Illustrations and their motion: `src/art.js`.
- Component interactions: `src/widget.js`.
- Layout and styling: `src/widget.css`, `src/refinement.css`.
- Clinical review notes: `docs/ONCOLOGY-CONTENT.md`.

Run `python3 scripts/build.py` with Python 3. No package installation is required. It writes the component bundle, standalone HTML, embedding example, content JSON and source ZIP into `dist/`.

## Verification scope

The QA files record deterministic source, content, SVG and interaction checks. Those checks do not render a browser, measure pixels or establish real-device compatibility. Visual layout, touch behavior and screen-reader behavior require browser and device review before patient rollout. Medical source checking is not a completed clinician approval.

Completed checks: 17 interaction checks and 28 content, asset and packaging checks passed. All 24 SVG documents are structurally valid. JavaScript syntax checks passed for the component source, illustration module, built bundle and backend adapter. Final reports are recorded in qa/results.json and qa/content-assets-results.json. The interaction fixture uses the actual component source with explicit illustration and CSS stubs; the separate asset check validates the actual SVG output. To repeat the checks, run `node qa/interaction-check.cjs` and `python3 scripts/check_content_assets.py` after building. Node.js and Python 3 are required only for development checks, not for the patient experience.

## Assets

All illustrations are original code-native SVG. Inter is bundled locally under the license in `assets/Inter-LICENSE.txt`. No photo, image CDN or external font dependency is required. Source links open only when a visitor chooses them.
