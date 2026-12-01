# DigiDr Gynaecology Myth Busters

A complete, embeddable patient education component in the approved DigiDr format: white, royal blue and soft yellow; the Myth Busters identity and contribution card on the left; an animated Top / Mine myth deck on the right.

## Open the experience

Open `dist/DigiDr-Gynaecology-Myth-Busters.html` in a modern browser. It includes the HTML, CSS, JavaScript, fonts and all 11 original SVG scenes. It needs no package install, CDN or runtime framework. Browser storage for directly opened files can vary; the hosted version uses the same component.

`dist/index.html` is the hosting entry point and loads the hashed JavaScript bundle. `dist/embed-example.html` places the widget inside a narrower doctor microsite container.

## The 11 topics

1. Disabling period pain deserves assessment.
2. PCOS does not make pregnancy impossible.
3. The combined contraceptive pill does not cause permanent infertility.
4. Emergency contraceptive pills are different from abortion medicines.
5. A positive cervical HPV result is not a cancer diagnosis.
6. HPV vaccination does not replace eligible cervical screening.
7. Bleeding after menopause needs assessment, even when it happens only once.
8. Vaginal discharge is not always an infection.
9. Internal douching is not necessary for vaginal cleanliness.
10. A hymen examination cannot prove sexual history.
11. Fertility difficulties are not automatically a woman's medical problem.

Every featured myth is a declarative false belief, clearly labelled THE MYTH and paired with an evidence-linked correction. The wording is original editorial copy, not a quotation from a patient. The opening order and featured collection are editorial choices. No survey, measured popularity, community vote total or clinician approval is claimed.

`src/myths.json` contains the myth statements, short answers, fuller explanations, discussion prompts, context labels, relevant care notes, primary evidence links and review status. `docs/GYNAECOLOGY-CONTENT.md` provides the complete content for review. Evidence was checked on 28 November 2026; the copy awaits gynaecologist review.

The experience provides general education. It does not diagnose a condition, prescribe medication, assess a person's fertility or replace a care plan. Screening eligibility and timing need local clinical guidance. The context labels are part of the content and should remain attached in translations or reuse. PCOS is retained in the patient-facing myth statement because it is familiar; the explanation notes that some newer guidance uses PMOS.

The canonical featured-card text is `mythClaim`; the obsolete `question` field has been removed. `headline` uses the same statement. Cards, the browsing list and screen-reader announcements all use `mythClaim`. Scene-copy property names retain `questionTitle` / `questionDetail` for state compatibility, but their content is declarative.

## What the patient does

The first myth appears immediately. The main action is **Reveal the facts**. The myth statement and illustration stay visible while the answer panel changes; the scene adds an explanatory cue. There is no account, countdown, sound or separate start screen.

Each reveal includes a short fact, direct evidence links and a review status. **A closer look** opens the fuller explanation and a question for the gynaecologist. Context labels stay visible before and after reveal. Applicable care notes appear in the main answer, outside collapsed details.

Previous / next controls, the numbered rail, swiping and **Show all 11** offer direct navigation. Cards do not advance automatically. A vote means that a topic is worth exploring. It does not mean agreement with the myth.

The left yellow card opens **Add your myth**. **Mine** appears only when a saved question exists. Saving opens Mine, where questions can be copied or removed. Returning to Top preserves the selected myth, answer and illustration. Removing the last local question returns to Top. A delayed server response does not reopen a dismissed form or steal focus.

On desktop, the contribution card sits beneath the introduction. At container widths of 850px and below, the order becomes introduction, deck, contribution. Tabs support arrow keys, Home and End; buttons have visible focus, status changes are announced and dialogs use native HTML.

## Animation and illustration

`src/art.js` contains eleven distinct code-native SVG scenes and a small abstract bloom logo character. `src/scene-copy.json` contains the myth and fact captions. The scenes use calendars, consultation notes, a pill pack, a screening shield and other gentle, recognizable props. They support an unrevealed state and a revealed state inside the same SVG.

The artwork is symbolic. It does not depict an examination, simulate a diagnostic result, make a fertility prediction or imply an instant cure. Sensitive topics use respectful clinical language and neutral imagery.

**Pause animation** and the operating system's reduced-motion setting stop movement. The Web Animations API handles brief discovery celebrations; SVG and CSS handle the ambient prop motion. The logo tile is also tappable. The postmenopausal bleeding reveal omits the answer confetti so the care prompt remains calm.

## Embed in a doctor microsite

Copy `dist/digidr-gynaecology-myths.js` into the microsite's static assets and add:

```html
<digidr-gynaecology-myths storage-key="clinic-gynaecology"></digidr-gynaecology-myths>
<script src="/assets/digidr-gynaecology-myths.js" defer></script>
```

Shadow DOM isolates styling. CSS container queries respond to the space available inside the host page. Multiple instances are supported; assign distinct `storage-key` values to keep local clinic records separate.

The standalone HTML can also be hosted in an iframe if the CMS cannot insert a custom element. The host manages the iframe height. The owner-private Site is for review, not a public patient embed.

## Votes, questions and the optional service

The default preview stores votes, viewed myths, questions and motion preferences in this browser. Counts begin at zero. A positive total receives a rank; equal totals share their rank and zero-vote topics are unranked. Local ranks are labelled **Preview rank**. No community totals or doctor replies are simulated.

Saving a question locally does not send it to a clinic. Anyone with access to the same browser can see its saved questions. The form asks patients to keep questions general and omit personal health information. No analytics or third-party tracking is bundled.

`setTransport()` is the integration point for a real same-origin service. `src/backend-adapter.js` implements that transport shape; it is not a deployed backend.

| Method | Expected result |
| --- | --- |
| `state()` | `{ votes: { [mythId]: nonnegativeCount }, voted: [mythId] }` for this catalogue and visitor. |
| `vote(id, voted)` | `{ id, votes, voted }`, with the updated total for the myth. |
| `submit({claim, context, wantsReply, consentPublic})` | `{ ticket: { id } }` after acceptance. The component sends an empty `context`, `wantsReply` for a doctor question and `consentPublic` for a proposed future topic. |

Use a separate Gynaecology catalogue with validated server records, appropriate vote controls and a moderation process. Suggested server identifiers:

```js
const idMap = {
  pain: 'GYN-PAIN', pcos: 'GYN-PCOS', pill: 'GYN-PILL',
  emergency: 'GYN-EMERGENCY', hpv: 'GYN-HPV', screening: 'GYN-SCREENING',
  menopause: 'GYN-MENOPAUSE', discharge: 'GYN-DISCHARGE',
  douching: 'GYN-DOUCHING', virginity: 'GYN-VIRGINITY', fertility: 'GYN-FERTILITY'
};
```

New submissions start private. Any proposed public topic needs editorial and clinical review. Mine stores local copies, including labelled submitted copies when a backend is connected; it is not a clinician reply inbox. Removing a local copy does not delete a server record. Never reuse another specialty's database identities.

The custom element emits `digidr:navigate`, `digidr:reveal`, `digidr:vote` and `digidr:submission`. The submission event contains an ID and mode, not the question text.

## Build and focused verification

```bash
node qa/gynaecology-top-mine.cjs
python3 scripts/build.py
node --check dist/digidr-gynaecology-myths.js
```

Python 3 and Node are sufficient. The build creates the component, standalone HTML, editable JSON, embedding example and source ZIP. The ZIP includes the source, fonts, content review document and all QA fixtures, including `qa/domparse.py`.

The focused checks execute the actual component, data and art in a limited deterministic DOM fixture with explicit API test doubles. They cover all 11 scene/reveal/content mappings, evidence and review labels, context labels, applicable care notes, Top / Mine navigation, safely escaped question rendering, isolated storage, keyboard focus, preservation of the SVG, failed and delayed submissions, motion controls, voting and tied rankings. SVG structure is checked as XML.

These checks do not render CSS or verify browser/device layout, touch interaction, browser APIs end to end, or a deployed backend. Browser and device visual verification remain outstanding. Earlier automatic approval review rejected browser/local preview automation; no alternative rendering route was used.

The fonts are retained from the approved format. The Inter licence is in `assets/Inter-LICENSE.txt`; the organization should confirm its General Sans licence before production distribution.
