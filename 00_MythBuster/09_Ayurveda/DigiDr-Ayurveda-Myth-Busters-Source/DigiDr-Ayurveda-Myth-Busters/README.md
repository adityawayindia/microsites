# DigiDr Ayurveda Myth Busters

A complete, embeddable adult Ayurveda education component in the approved DigiDr format: white, royal blue and soft yellow, a Myth Busters identity and contribution card on the left, and an animated Top / Mine deck on the right.

## Open the experience

Open `dist/DigiDr-Ayurveda-Myth-Busters.html` in a modern browser. It includes the HTML, CSS, JavaScript, fonts and eleven original SVG scenes. No package installation, CDN or runtime framework is required. Storage for directly opened files can vary between browsers; the hosted version uses the same component.

`dist/index.html` loads a content-hashed bundle for hosting. `dist/embed-example.html` demonstrates the widget inside a narrower doctor microsite container.

## Eleven myths, presented as statements

The topics cover natural-product safety, herb–medicine interactions, ingredient diversity, traditional use and clinical evidence, turmeric extracts, ashwagandha, pregnancy, detox claims, prescribed medicines, oil pulling and Ayurveda’s broader scope.

The featured copy is declarative. Every card presents **THE MYTH**, a false belief, **Reveal the facts**, and the evidence-linked correction under **MYTH BUSTED**. The card, browsing list and screen-reader announcement use the canonical `mythClaim` field. The `headline` field contains the same statement. There is no `question` field in the featured content.

`src/myths.json` contains the statements, hooks, fact titles, explanations, discussion prompts, context labels, applicable care notes, primary evidence links and review status. `docs/AYURVEDA-CONTENT.md` provides the complete editorial and clinical review copy.

Evidence was checked on 28 November 2026. The wording awaits review by a qualified Ayurveda practitioner, with clinician or pharmacist review of medicine and medical-safety claims. The selection and opening order are editorial. No real-patient quotation, survey, measured popularity, fabricated vote count or clinician approval is claimed.

The component provides general adult education. It is not a diagnosis, dosha assessment, medicine plan or personalised treatment recommendation. It respects Ayurveda as a broad tradition while evaluating the specific claim, formulation and context. Traditional use alone is not presented as clinical proof, and limited evidence is not presented as proof of no effect. Intentional mineral ingredients are distinguished from contamination; culinary turmeric is distinguished from concentrated products. Pregnancy, medical conditions and medicine combinations require individual review.

Context labels remain attached before and after reveal. Care notes remain visible outside collapsed details. The detox and prescribed-medicine notes also appear before reveal and are included in live navigation announcements.

## Patient flow

The first myth opens immediately. **Reveal the facts** is the primary action. The statement and its SVG remain visible while the explanation and visual cues change. **A closer look** expands the fuller explanation and a prompt to discuss with the doctor. Source links and review status accompany each answer.

Patients can use Previous / Next, the numbered rail, swiping or **Show all 11**. Cards never advance automatically. There is no account, timer, sound or separate start screen.

The compact yellow **Add your myth** card opens the contribution form. **Mine** appears only when saved questions exist. Saving opens Mine, where the text can be copied or removed. Returning to Top preserves the selected myth, revealed facts and original illustration. Removing the last local copy returns to Top. A delayed submission does not reopen a dismissed dialog or steal focus; a failed submission keeps the draft.

On desktop, the contribution card sits below the left introduction. At container widths of 850px and below, the order is introduction, deck, contribution. Keyboard tabs support arrow keys, Home and End. Native dialogs, visible focus and live announcements support accessible use.

## Artwork and motion

`src/art.js` contains eleven distinct code-native SVG scenes and a small abstract leaf emblem. Props include product labels, a shared medicine checklist, ingredient cards, a tradition book and evidence sheet, a spice bowl, turmeric root, an ashwagandha sprig, a pregnancy care folder, a symptom note, dental-care tools and a four-part lifestyle scene.

The artwork explains concepts without depicting a cure, toxin removal, medicine disposal, dosage, dosha score or guaranteed safety. Reveals add explanatory cues inside the existing SVG. There are no character faces or mystical healing effects.

`src/scene-copy.json` contains declarative illustration captions. Its legacy `questionTitle` / `questionDetail` keys identify the unrevealed state, not interrogative wording. Answer captions use `answerTitle` / `answerDetail`.

Gentle leaf motion, decorative bubbles, oil ripples, the small emblem and short discovery effects use SVG/CSS and the Web Animations API. **Pause animation** and the operating system's reduced-motion preference stop motion. A card can set `celebrateReveal: false` to omit answer confetti when a care prompt should remain calm. `safetyBeforeReveal: true` also places its care note in the initial prompt. The detox and prescribed-medicine cards use both flags, so care guidance is visible before a reveal interaction. Those scenes keep their care cues visible in both states and remain still. Turmeric and pregnancy cards also use quiet reveals.

## Embed in a microsite

Copy `dist/digidr-ayurveda-myths.js` into the microsite's assets and add:

```html
<digidr-ayurveda-myths storage-key="clinic-ayurveda"></digidr-ayurveda-myths>
<script src="/assets/digidr-ayurveda-myths.js" defer></script>
```

Shadow DOM isolates component styling, and CSS container queries adapt it to the host page's available width. Multiple instances are supported; give clinics distinct `storage-key` values to separate their local records.

The standalone HTML can also be hosted in an iframe when a CMS cannot insert a custom element. The host controls the iframe height. The owner-private Site URL is for review, not a public patient embed.

## Votes, saved questions and optional backend

The default preview stores votes, viewed myths, questions and motion preferences in the current browser. Counts begin at zero. Positive equal counts share their rank, and zero-vote topics remain unranked. Local ranks are labelled **Preview rank**. A vote means a topic is worth exploring, not that the myth is true.

Saving does not send anything to a clinic. Anyone with access to the same browser can see its saved questions. The form asks users to keep text general and omit personal health information. No analytics, third-party tracking or simulated doctor replies are included.

`setTransport()` connects a real same-origin service. `src/backend-adapter.js` implements the transport shape below; it is not a deployed backend.

| Method | Expected result |
| --- | --- |
| `state()` | `{ votes: { [mythId]: nonnegativeCount }, voted: [mythId] }` for this catalogue and visitor. |
| `vote(id, voted)` | `{ id, votes, voted }`, with the updated total for that myth. |
| `submit({claim, context, wantsReply, consentPublic})` | `{ ticket: { id } }` after acceptance. The component sends an empty `context`, `wantsReply` for a doctor question, and `consentPublic` for a proposed future topic. |

Register a separate Ayurveda catalogue with validated server records, appropriate vote controls and moderation. Suggested server identifiers:

```js
const idMap = {
  natural: 'AYU-NATURAL', interactions: 'AYU-INTERACTIONS',
  ingredients: 'AYU-INGREDIENTS', evidence: 'AYU-EVIDENCE',
  turmeric: 'AYU-TURMERIC', ashwagandha: 'AYU-ASHWAGANDHA',
  pregnancy: 'AYU-PREGNANCY', detox: 'AYU-DETOX',
  medicines: 'AYU-MEDICINES', oilpulling: 'AYU-OILPULLING',
  wholecare: 'AYU-WHOLECARE'
};
```

Submissions start private. Proposed public topics need editorial and clinical review. Mine retains local copies, including labelled submitted copies when a backend is connected; it is not a clinician reply inbox. Removing a local copy does not remove a server record. Never reuse another specialty's database identities.

The component emits `digidr:navigate`, `digidr:reveal`, `digidr:vote` and `digidr:submission`. Submission events expose an ID and mode, not the user's text.

## Build and focused verification

```bash
node qa/ayurveda-top-mine.cjs
python3 scripts/build.py
node --check dist/digidr-ayurveda-myths.js
```

Python 3 and Node are sufficient. The build outputs the component, standalone HTML, editable JSON, embedding example and source ZIP. The ZIP includes the source, fonts, full review document and QA fixtures, including `qa/domparse.py`.

Focused checks execute the actual component, data and art in a limited deterministic DOM fixture with explicit API test doubles. They cover all eleven declarative statements, captions, context and care-note mappings, evidence and review status, pre-reveal care notes and live announcements, Top / Mine navigation, escaped user text, isolated storage, keyboard focus, retained SVG identity, delayed and failed submissions, motion controls, reversible voting and positive/tied/zero ranking. SVG structure is checked as XML.

These checks do not render CSS or verify browser/device layout, touch gestures, actual browser APIs end to end, or a deployed backend. Browser and device visual verification remain outstanding. Earlier automatic approval review rejected browser/local preview automation; no alternate rendering route was used.

Fonts are retained from the approved format. The Inter licence is in `assets/Inter-LICENSE.txt`; the organization should confirm its General Sans licence before production distribution.
