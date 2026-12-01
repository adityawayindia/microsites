# DigiDr ENT Myth Busters

A complete, embeddable adult ear, nose and throat education component in the approved DigiDr format: white, royal blue and soft yellow, a Myth Busters identity and contribution card on the left, and an animated Top / Mine deck on the right.

## Open the experience

Open `dist/DigiDr-ENT-Myth-Busters.html` in a modern browser. It includes the HTML, CSS, JavaScript, fonts and eleven original SVG scenes. No package installation, CDN or runtime framework is required. Storage for directly opened files can vary between browsers; the hosted version uses the same component.

`dist/index.html` loads a content-hashed bundle for hosting. `dist/embed-example.html` demonstrates the widget inside a narrower doctor microsite container.

## Eleven myths, presented as statements

The topics cover cotton buds and earwax, sudden hearing loss, loud music, tinnitus, green mucus and antibiotics, decongestant sprays, nosebleeds, nasal-rinse water, snoring, whispering and neck lumps.

The featured copy is declarative. Every card presents **THE MYTH**, a false belief, **Reveal the facts**, and the evidence-linked correction under **MYTH BUSTED**. The card, browsing list and screen-reader announcement use the canonical `mythClaim` field. The `headline` field contains the same statement. There is no `question` field in the featured content.

`src/myths.json` contains the statements, hooks, fact titles, explanations, discussion prompts, context labels, applicable care notes, primary evidence links and review status. `docs/ENT-CONTENT.md` provides the complete editorial and clinical review copy.

Evidence was checked on 28 November 2026. The wording awaits ENT specialist review. The selection and opening order are editorial. No real-patient quotation, survey, measured popularity, fabricated vote count or clinician approval is claimed.

The component provides general education for adults. It does not diagnose hearing loss, sleep apnoea or a neck lump, prescribe medicine doses, provide a hearing test or replace an individualized care plan. Context labels remain attached before and after reveal. Decongestant sprays are distinguished from saline and steroid sprays. Tinnitus management is not presented as a guaranteed cure. Drinking-safe water is not assumed to be nasal-rinse-safe. Applicable care notes stay visible in the answer rather than being hidden in expanded details. The sudden-hearing-loss warning also appears before reveal and is included in the live navigation announcement.

## Patient flow

The first myth opens immediately. **Reveal the facts** is the primary action. The statement and its SVG remain visible while the explanation and visual cues change. **A closer look** expands the fuller explanation and a prompt to discuss with the doctor. Source links and review status accompany each answer.

Patients can use Previous / Next, the numbered rail, swiping or **Show all 11**. Cards never advance automatically. There is no account, timer, sound or separate start screen.

The compact yellow **Add your myth** card opens the contribution form. **Mine** appears only when saved questions exist. Saving opens Mine, where the text can be copied or removed. Returning to Top preserves the selected myth, revealed facts and original illustration. Removing the last local copy returns to Top. A delayed submission does not reopen a dismissed dialog or steal focus; a failed submission keeps the draft.

On desktop, the contribution card sits below the left introduction. At container widths of 850px and below, the order is introduction, deck, contribution. Keyboard tabs support arrow keys, Home and End. Native dialogs, visible focus and live announcements support accessible use.

## Artwork and motion

`src/art.js` contains eleven distinct code-native SVG scenes and a small abstract sound/ear emblem. Props include an external ear, cotton bud kept outside the ear, headphones, sound cues, tissues, unbranded spray packaging, a first-aid guide, distilled/sterile water labels, a rinse pot, pillow, voice bubbles and a neutral neck outline.

The artwork explains a concept. It does not insert an object into the ear, show a head tilted back for a nosebleed, use tap water in a nasal rinse, simulate a hearing test, restore hearing or label a neck lump as cancer. Reveals add explanatory cues inside the existing SVG.

`src/scene-copy.json` contains declarative illustration captions. Its legacy `questionTitle` / `questionDetail` keys identify the unrevealed state, not interrogative wording. Answer captions use `answerTitle` / `answerDetail`.

Gentle prop motion, the small emblem and short discovery effects use SVG/CSS and the Web Animations API. **Pause animation** and the operating system's reduced-motion preference stop motion. A card can set `celebrateReveal: false` to omit answer confetti when a care prompt should remain calm. `safetyBeforeReveal: true` also places its care note in the initial prompt. The sudden-hearing-loss card uses both flags, so urgent advice is not dependent on a reveal interaction.

## Embed in a microsite

Copy `dist/digidr-ent-myths.js` into the microsite's assets and add:

```html
<digidr-ent-myths storage-key="clinic-ent"></digidr-ent-myths>
<script src="/assets/digidr-ent-myths.js" defer></script>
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

Register a separate ENT catalogue with validated server records, appropriate vote controls and moderation. Suggested server identifiers:

```js
const idMap = {
  earwax: 'ENT-EARWAX', suddenhearing: 'ENT-SUDDENHEARING', noise: 'ENT-NOISE',
  tinnitus: 'ENT-TINNITUS', antibiotics: 'ENT-ANTIBIOTICS', sprays: 'ENT-SPRAYS',
  nosebleeds: 'ENT-NOSEBLEEDS', rinsing: 'ENT-RINSING', snoring: 'ENT-SNORING',
  whispering: 'ENT-WHISPERING', necklump: 'ENT-NECKLUMP'
};
```

Submissions start private. Proposed public topics need editorial and ENT specialist review. Mine retains local copies, including labelled submitted copies when a backend is connected; it is not a clinician reply inbox. Removing a local copy does not remove a server record. Never reuse another specialty's database identities.

The component emits `digidr:navigate`, `digidr:reveal`, `digidr:vote` and `digidr:submission`. Submission events expose an ID and mode, not the user's text.

## Build and focused verification

```bash
node qa/ent-top-mine.cjs
python3 scripts/build.py
node --check dist/digidr-ent-myths.js
```

Python 3 and Node are sufficient. The build outputs the component, standalone HTML, editable JSON, embedding example and source ZIP. The ZIP includes the source, fonts, full review document and QA fixtures, including `qa/domparse.py`.

Focused checks execute the actual component, data and art in a limited deterministic DOM fixture with explicit API test doubles. They cover all eleven declarative statements, captions, context and care-note mappings, evidence and review status, the pre-reveal urgent note and live announcement, Top / Mine navigation, escaped user text, isolated storage, keyboard focus, retained SVG identity, delayed and failed submissions, motion controls, reversible voting and positive/tied/zero ranking. SVG structure is checked as XML.

These checks do not render CSS or verify browser/device layout, touch gestures, actual browser APIs end to end, or a deployed backend. Browser and device visual verification remain outstanding. Earlier automatic approval review rejected browser/local preview automation; no alternate rendering route was used.

Fonts are retained from the approved format. The Inter licence is in `assets/Inter-LICENSE.txt`; the organization should confirm its General Sans licence before production distribution.
