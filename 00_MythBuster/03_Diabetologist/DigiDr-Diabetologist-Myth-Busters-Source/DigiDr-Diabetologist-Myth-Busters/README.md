# DigiDr Diabetologist Myth Busters

A self-contained diabetes education widget in the approved DigiDr Dentist/Cardiologist/Dermatology format: white, royal blue and soft yellow; a left introduction and contribution card; a right Top / Mine panel; original animated illustrations beside short, evidence-linked answers.

## Open and test

Open `dist/DigiDr-Diabetologist-Myth-Busters.html` in a modern browser. It includes the HTML, CSS, JavaScript, fonts and all 11 original SVG scenes. No package install, build step or CDN is needed to open it. Browser storage support for files opened directly can vary. The hosted version uses the same component.

`dist/index.html` loads the hashed JavaScript bundle for hosting. `dist/embed-example.html` demonstrates the component inside a narrower doctor microsite container.

## The 11 topics

1. Starting insulin does not mean personal failure or an inevitable final stage.
2. Normal HbA1c while taking medication does not establish a cure or remission.
3. Jaggery and honey still contribute sugar and carbohydrate.
4. Herbal products cannot be assumed to replace prescribed diabetes treatment.
5. Feeling well does not rule out diabetes-related harm.
6. Starchy foods such as rice and roti also affect blood glucose.
7. People taking insulin or some other diabetes medicines can develop low glucose.
8. Whole fruit can be included in an individualized eating plan.
9. Type 2 diabetes can occur in people who are not overweight.
10. A painless foot wound still deserves attention.
11. A glucose sensor and a finger-prick meter do not always show the same number.

`src/myths.json` contains the patient-style questions, headlines, hooks, facts, closer-look paragraphs, discussion prompts and direct evidence links. `docs/DIABETOLOGY-CONTENT.md` presents the same content for editorial and clinician review. Evidence was checked on 28 November 2026; the wording awaits diabetologist review. No clinical approval is implied.

The questions are original editorial copy, not quotations from real patients. The selection and opening order are editorial, with no survey or measured popularity claim. The widget does not diagnose diabetes, calculate an individual risk score, recommend doses or tell patients to change medication.

## Patient experience

- The first myth opens immediately with one clear **Reveal the answer** button. There is no sign-in, start screen, timer or sound.
- Each myth shows its deck position, topic, available upvote count and vote rank. Upvoting means the topic is worth exploring, not that the claim is true.
- The illustration stays in place when the answer is revealed. Relevant cues change, followed by a brief discovery celebration when motion is enabled.
- **A closer look** expands the explanation and a useful question for the care team. The answer links directly to its sources and states its review status.
- Previous/next, the 11-position rail and **Show all 11** support browsing. No card advances automatically.
- **Mine** appears only when saved questions exist. Saving opens Mine. Returning to Top preserves the active myth, answer state and illustration. Removing the final local question returns to Top.
- Votes are reversible. Positive ties share a rank; topics with zero votes remain unranked. In local mode the label is **Preview rank**.
- On desktop the compact yellow **Add your myth** invitation sits beneath the left introduction. At container widths of 850px and below the reading order is introduction, myth deck, invitation.
- Keyboard tabs support arrow keys, Home and End. Native dialogs, visible focus, semantic controls and live announcements are included.
- **Pause animation** and the device's reduced-motion preference stop motion. Gentle animations include floating glucose shapes, swaying food and treatment props, moving scanner cues and a restrained character in the logo tile.

## Illustrations

`src/art.js` contains the original SVG artwork. `src/scene-copy.json` contains the question and answer captions. The illustrations are symbolic educational scenes, not diagnostic diagrams. They do not depict instant cures, guarantee a glucose response, imply a food is universally forbidden, shame body size, or show a wound disappearing after learning an answer.

## Embed in a doctor microsite

Copy `dist/digidr-diabetology-myths.js` to the microsite's static assets, then add:

```html
<digidr-diabetology-myths storage-key="clinic-diabetes"></digidr-diabetology-myths>
<script src="/assets/digidr-diabetology-myths.js" defer></script>
```

The component uses Shadow DOM to isolate its CSS, container queries to fit the available space, SVG/CSS for scene animation and the Web Animations API for brief celebrations. It has no runtime framework or third-party dependency. Multiple instances are supported; distinct `storage-key` values separate browser-local records by clinic or context.

The standalone HTML can also be hosted in an iframe when the CMS cannot insert custom elements. The host must manage iframe height. The owner-private Site is a review link, not a public patient embed.

## Votes and saved questions

The default version stores votes, discoveries, motion preference and saved questions only in the current browser. It sends nothing to a clinic and creates no simulated replies. A shared browser can expose its saved questions to other people using that browser. The form asks people to keep their question general and omit personal medical details.

`setTransport()` is the integration point for a real same-origin service. `src/backend-adapter.js` is an optional adapter, not a deployed backend. Its methods are:

| Method | Expected result |
| --- | --- |
| `state()` | `{ votes: { [mythId]: nonnegativeCount }, voted: [mythId] }` for the current visitor and catalogue. |
| `vote(id, voted)` | `{ id, votes, voted }` after the server validates and records the choice; `votes` is the updated count for this myth. |
| `submit({claim, context, wantsReply, consentPublic})` | `{ ticket: { id } }` after a private submission is accepted. The widget sends an empty `context`, sets `wantsReply` for “Ask my doctor”, and sets `consentPublic` for a proposed future topic. |

Use a separate diabetes catalogue with server-side validation, authentication or appropriate anonymous-vote controls, rate limiting and a moderation process. A suggested distinct ID mapping is:

```js
const idMap = {
  insulin: 'DIAB-INSULIN', remission: 'DIAB-REMISSION',
  jaggery: 'DIAB-JAGGERY', herbs: 'DIAB-HERBS', silent: 'DIAB-SILENT',
  carbs: 'DIAB-CARBS', hypo: 'DIAB-HYPO', fruit: 'DIAB-FRUIT',
  lean: 'DIAB-LEAN', feet: 'DIAB-FEET', cgm: 'DIAB-CGM'
};
```

Do not reuse another specialty's database identities. New submissions begin private. Any proposed public topic needs editorial and clinical review. Mine currently stores local copies, including clearly labelled submitted copies if the service is connected; it is not a clinical reply inbox. Removing a local copy does not delete a server record.

The component emits `digidr:navigate`, `digidr:reveal`, `digidr:vote` and `digidr:submission`. Submission events contain an ID and mode rather than the question text. No analytics or third-party tracker is bundled.

## Build and verification

```bash
node qa/diabetes-top-mine.cjs
python3 scripts/build.py
node --check dist/digidr-diabetology-myths.js
```

Python 3 and Node are sufficient. The builder produces the component, complete standalone HTML, editable JSON, embedding example and source ZIP. The ZIP includes the source and the QA fixtures, including `qa/domparse.py`.

The focused checks execute the real component, data and art against a limited deterministic DOM fixture with explicit API test doubles. They cover all 11 scenes and reveals, linked evidence, review status, conditional Mine, safe saved-question rendering, storage separation, keyboard navigation, retained illustration identity, late and failed submissions, motion controls and voting ranks. SVG structure is checked as XML.

These checks do not render CSS or validate device layout, touch gestures, browser APIs end to end, or a deployed backend. Browser and device visual verification remain outstanding. Earlier automatic approval review rejected browser/local preview automation, so no alternate rendering route was used.

Fonts are retained from the approved format. The Inter licence is included in `assets/Inter-LICENSE.txt`. Confirm the organization's General Sans licence before production distribution.
