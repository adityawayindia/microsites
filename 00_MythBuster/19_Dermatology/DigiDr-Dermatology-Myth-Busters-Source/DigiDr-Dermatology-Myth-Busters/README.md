# DigiDr Dermatology Myth Busters

A self-contained skin and hair education widget in the approved DigiDr Dentist/Cardiologist format: white, royal blue and soft yellow; a left introduction and contribution card; a right Top / Mine panel; persistent illustrations beside short answers.

## Open the preview

Open `dist/DigiDr-Dermatology-Myth-Busters.html` in a modern browser. It contains the HTML, styles, JavaScript, fonts and 11 original SVG scenes. It needs no package install or CDN. Browser storage support for files opened directly can vary. The hosted preview uses the same component.

`dist/index.html` loads a hashed script for hosting. `dist/embed-example.html` demonstrates the widget inside a narrower doctor microsite container.

## The 11 topics

1. Overnight relief from a steroid-containing rash cream does not establish fungal cure.
2. Biotin supplements can interfere with some blood tests.
3. Natural citrus juice can react with sunlight on skin.
4. Darker skin still needs sun protection.
5. A changing skin spot can need assessment even if painless.
6. Vitiligo is not contagious.
7. Burning is not proof that a skin-care product works.
8. High SPF does not remove the need for outdoor reapplication.
9. Squeezing a pimple can worsen inflammation and scarring risk.
10. Hair noticed during washing does not, by itself, establish shampoo as the cause.
11. Shaving changes the cut hair tip, not the growth rate.

`src/myths.json` contains the questions, headlines, explanations, closer-look paragraphs, takeaways, source links and review status. `docs/DERMATOLOGY-CONTENT.md` presents the same content for editorial and clinical review. Direct evidence is linked to the CDC, American Academy of Dermatology, FDA, NIH and Mayo Clinic. Source checking date: 28 November 2026. The final wording awaits dermatologist review; no clinical approval is implied.

The selection and opening order are editorial. No patient survey, claimed popularity, invented vote totals or individual risk score is used. These are original patient-style questions, not quoted patient submissions.

## Experience

- The first myth opens immediately, without a start screen or sign-in.
- Each card has its position, actual available upvote count, vote rank, patient-style question, its own animated illustration, and one clear Reveal the answer button.
- Revealing an answer preserves its illustration node and changes the scene’s explanatory cues. The answer includes linked evidence and a native A closer look disclosure.
- Previous/next, an 11-position rail and Show all 11 allow direct navigation. The card does not advance automatically.
- Mine appears only when this browser has saved questions. Saving a question opens Mine; returning to Top retains the active myth and revealed answer. Removing the final local question returns to Top. A late submission response does not force navigation or reopen a dismissed form.
- Upvotes are reversible. Positive equal counts share a rank; zero-vote topics remain unranked. Without a backend the label is Preview rank and counts describe only this browser.
- Desktop: the compact yellow Add your myth card sits beneath the left introduction. At container widths of 850px and below, the order is Introduction → deck → invitation. There is no fixed-height spacer or duplicated desktop/mobile invitation.
- Tabs support arrow keys, Home and End, with matching selected state and keyboard focus. Native dialogs, focus indicators, live announcements and semantic buttons are retained.
- Animation includes gentle prop movement, a skin-character logo bounce and brief discovery celebrations. Pause animation and the operating system’s reduced-motion preference stop motion. There is no sound or timer.

## Illustrations

`src/art.js` contains 11 original code-native SVG scenes with consistent outlines, soft backdrops, blue/yellow accents and peach/coral skin details. Each scene uses props relevant to its myth and has question and answer states. The small skin-patch character is a decorative anchor, not a biological diagram.

Artwork is educational and symbolic. It does not diagnose skin findings, erase a changing lesion, instantly cure a rash, restore vitiligo pigment, lighten someone’s skin or instantly regrow hair. Different skin tones are shown without a better/worse comparison. `src/scene-copy.json` holds the captions.

## Embed

Copy `dist/digidr-dermatology-myths.js` to the microsite’s static assets and add:

```html
<digidr-dermatology-myths storage-key="clinic-dermatology"></digidr-dermatology-myths>
<script src="/assets/digidr-dermatology-myths.js" defer></script>
```

Shadow DOM isolates widget styling from the doctor microsite. Container queries respond to the available space, including when the host page itself is wide. Multiple instances are supported. Give each clinic a distinct `storage-key` when browser-local state should be separate.

Optional theme variables:

```css
digidr-dermatology-myths {
  --blue: #2454ff;
  --navy: #142039;
  --yellow: #ffda49;
}
```

A standalone HTML file can also be embedded in a same-origin iframe if the CMS cannot insert custom elements. Manage its height in the host page. The owner-private preview URL is for review; it is not a public patient embed.

## Votes and questions

The delivered preview is browser-local. It saves votes, discovered cards, motion preference and the user’s questions under a dermatology-specific storage key. Local questions are not sent to a clinic, and there is no simulated reply. A shared device’s browser storage may be visible to others using that browser.

The optional `setTransport()` interface supports a real same-origin backend with `state()`, `vote(id,voted)` and `submit(data)`. `src/backend-adapter.js` is an adapter for that contract, not a deployed backend. Register a separate dermatology catalogue before enabling it. Use stable distinct server IDs, for example:

```js
const idMap = {
  steroid: 'DERM-STEROID', biotin: 'DERM-BIOTIN', lemon: 'DERM-LEMON',
  melanin: 'DERM-MELANIN', mole: 'DERM-MOLE', vitiligo: 'DERM-VITILIGO',
  burning: 'DERM-BURNING', spf: 'DERM-SPF', acne: 'DERM-ACNE',
  shedding: 'DERM-SHEDDING', shaving: 'DERM-SHAVING'
};
```

Do not reuse Dentist or Cardiology database identities. Submissions to a real service must begin private, with any proposed public topic reviewed before publication. Mine currently keeps local copies, including clearly labelled submitted copies if a backend is connected; it is not a clinical reply inbox. Removing a local copy does not delete a server record.

The component emits `digidr:navigate`, `digidr:reveal`, `digidr:vote` and `digidr:submission` events. Submission events expose an ID and mode, not the patient’s text. No analytics or third-party tracking is bundled.

## Build and validation

```bash
node qa/derm-top-mine.cjs
python3 scripts/build.py
node --check dist/digidr-dermatology-myths.js
```

Python 3 and Node are sufficient; no runtime dependencies are installed. The builder creates the component, self-contained HTML, editable content JSON, embedding example and source ZIP.

The focused checks execute the actual component, data and art in a limited deterministic DOM fixture with explicit API test doubles. They cover all 11 reveals and source mappings, persistent scene identity, Top/Mine navigation, safe saved-question rendering, storage isolation, keyboard controls, late and failed submission behavior, motion preferences and vote ranks. They do not render CSS or validate browser/device layout, touch gestures or a deployed backend. Browser and device visual verification remain outstanding.

Fonts are bundled from the existing approved format. The Inter license is in `assets/Inter-LICENSE.txt`. General Sans semibold is retained from the reference; confirm the organization’s font licence for production distribution.
