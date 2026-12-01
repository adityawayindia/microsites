# DigiDr Pediatrics Myth Busters

A complete child health education component for parents and caregivers, using the approved DigiDr format: white, royal blue and soft yellow, the Myth Busters identity and contribution card on the left, and a Top / Mine myth deck with animated illustrations on the right.

## Open and test

Open `dist/DigiDr-Pediatrics-Myth-Busters.html` in a modern browser. It includes the HTML, styles, JavaScript, fonts and all 11 SVG scenes. No package install or CDN is required. Browser storage for directly opened files can vary; the hosted version uses the same component.

`dist/index.html` loads the hashed JavaScript bundle for hosting. `dist/embed-example.html` demonstrates the widget inside a narrower doctor microsite container.

## The 11 topics

1. Fever from an infection does not automatically mean brain damage; age and warning signs still matter.
2. Green mucus does not by itself establish a need for antibiotics.
3. Recommended vaccines given together do not overload a healthy child's immune system.
4. Over-the-counter cough and cold medicine is not automatically suitable for a toddler.
5. Honey should not be given before 12 months of age.
6. An exclusively breastfed baby under 6 months does not routinely need extra water, including in hot weather.
7. Babies should be placed on their backs on a firm, flat, clear sleep surface, including when they have reflux.
8. Diarrhoea does not usually mean stopping breastfeeding or all age-appropriate food.
9. A speech or language concern should not be dismissed solely because the child is a boy.
10. Seated baby walkers with wheels do not teach babies to walk sooner and pose injury risks.
11. Prescribed asthma inhalers do not cause addiction; treatment and technique need individual review.

`src/myths.json` contains every parent-style question, short answer, closer-look explanation, care-team discussion prompt, age label, applicable safety note, evidence link and review status. `docs/PEDIATRICS-CONTENT.md` presents the full content for editorial and clinical review.

Evidence was checked on 28 November 2026. The wording awaits pediatrician review. The questions are original editorial copy, not quotations from real parents. The selection and opening order are editorial; no survey, measured popularity, fabricated vote count or clinical approval is claimed.

This is general education for parents and caregivers. It does not diagnose a child, calculate risk, prescribe medication doses or replace an individualized care plan. The age labels are part of the content and must remain attached during translation or reuse. Medical and vaccine schedules should be adapted by the clinic for its location.

## Interaction and layout

- The first myth opens immediately with a single primary **Reveal the answer** button. There is no sign-in, timer, sound or separate start screen.
- The question stays above an illustration and answer panel. Revealing the answer preserves the scene node and changes its explanatory cues.
- Age or audience labels remain visible with both the question and answer. Clinically relevant safety notes appear in the main answer, outside the expandable details.
- **A closer look** opens the fuller explanation and a question for the pediatrician. Direct source links and review status are displayed with each answer.
- Previous/next, the numbered rail and **Show all 11** support direct browsing. Cards never advance automatically.
- **Mine** appears only when saved questions exist. Saving selects Mine; returning to Top preserves the current myth, answer and illustration. Removing the last local question returns to Top.
- Upvotes can be added and removed. Positive equal counts share a rank; zero-vote topics remain unranked. Local counts use the label **Preview rank**.
- On desktop the compact yellow **Add your myth** invitation sits under the left introduction. At container widths of 850px and below the order is introduction, deck, invitation.
- Tabs support arrow keys, Home and End. Buttons, live announcements, visible keyboard focus and native dialogs support accessible interaction.
- **Pause animation** and the operating system's reduced-motion setting stop motion. The small star in the logo tile, scene props and brief discovery celebrations add gentle movement.

## Illustrations

The 11 original code-native SVG scenes live in `src/art.js`; their parent-facing captions are in `src/scene-copy.json`. Scene themes include fever, tissues, vaccine shields, medicine labels, honey, breastfeeding and hydration, safe sleep, feeding during illness, communication, walker safety and inhaler care.

Artwork is symbolic rather than diagnostic. It must not imply an instant cure, disappearance of a developmental concern, safe use of a wheeled walker, honey for a young infant, or a specific medication dose. The safe-sleep scene keeps the infant face up on a flat surface with no pillows, loose bedding, soft toys or wedges. Decorative props and the star mascot remain outside the sleep space. Food and medication props do not replace clinical instructions.

## Embed in a doctor microsite

Copy `dist/digidr-pediatrics-myths.js` into the microsite's static assets and add:

```html
<digidr-pediatrics-myths storage-key="clinic-pediatrics"></digidr-pediatrics-myths>
<script src="/assets/digidr-pediatrics-myths.js" defer></script>
```

Shadow DOM isolates the component's styling. Container queries adapt it to the space available within the host page. SVG/CSS animate the scenes; the Web Animations API handles brief celebrations. There is no runtime framework or third-party dependency. Multiple instances are supported; give clinics distinct `storage-key` values to separate local records.

The standalone HTML can also be hosted in an iframe when the CMS cannot insert a custom element. The host manages the iframe height. The owner-private Site URL is for review, not a public patient embed.

## Voting and saved questions

The default preview stores votes, discoveries, motion preferences and questions only in the current browser. It does not send a question to a clinic or create a simulated reply. People using the same browser can see its saved questions. The form asks users to keep questions general and omit personal health information about themselves or their child.

`setTransport()` is the optional connection point for a real same-origin service. `src/backend-adapter.js` implements that transport shape; it is not a deployed backend.

| Method | Expected result |
| --- | --- |
| `state()` | `{ votes: { [mythId]: nonnegativeCount }, voted: [mythId] }` for this catalogue and visitor. |
| `vote(id, voted)` | `{ id, votes, voted }`; `votes` is the updated total for that myth. |
| `submit({claim, context, wantsReply, consentPublic})` | `{ ticket: { id } }` after acceptance. The widget sends an empty context, `wantsReply` for a doctor question and `consentPublic` for a proposed future topic. |

Use a separate Pediatrics catalogue with validated server records, appropriate vote controls and a moderation process. Suggested server IDs:

```js
const idMap = {
  fever: 'PEDS-FEVER', antibiotics: 'PEDS-ANTIBIOTICS',
  vaccines: 'PEDS-VACCINES', cough: 'PEDS-COUGH', honey: 'PEDS-HONEY',
  water: 'PEDS-WATER', sleep: 'PEDS-SLEEP', diarrhea: 'PEDS-DIARRHEA',
  speech: 'PEDS-SPEECH', walkers: 'PEDS-WALKERS', inhalers: 'PEDS-INHALERS'
};
```

New submissions start private. Proposed public topics need editorial and pediatric review. Mine retains local copies, including labelled submitted copies when a backend is connected; it is not a doctor reply inbox. Removing a local copy does not delete a server record. Do not reuse another specialty's database identities.

The component emits `digidr:navigate`, `digidr:reveal`, `digidr:vote` and `digidr:submission`. Submission events expose an ID and mode, not the question text. No analytics or third-party tracking is bundled.

## Build and verification

```bash
node qa/pediatrics-top-mine.cjs
python3 scripts/build.py
node --check dist/digidr-pediatrics-myths.js
```

Python 3 and Node are sufficient. The builder produces the component, standalone HTML, editable JSON, embedding example and source ZIP. The ZIP includes the source and QA fixtures, including `qa/domparse.py`.

Focused checks execute the actual component, data and artwork in a limited deterministic DOM fixture with explicit API test doubles. They cover all 11 scenes, reveals, evidence links, review status, visible age labels and safety notes, Top/Mine navigation, safe question rendering, isolated storage, keyboard navigation, preserved SVG identity, late/failed submissions, motion and vote ranking. SVG structure is checked as XML.

These checks do not render CSS or verify browser/device layout, touch gestures, actual browser APIs end to end, or a deployed backend. Browser and device visual verification remain outstanding. Earlier automatic approval review rejected browser/local preview automation; no alternate rendering route was used.

Fonts are retained from the approved format. The Inter licence is included in `assets/Inter-LICENSE.txt`; confirm the organization's General Sans licence before production distribution.
