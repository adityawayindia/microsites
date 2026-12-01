# DigiDr · Heart Myth Busters — V4

A complete, dependency-free interactive cardiology widget modeled on the supplied two-column screenshot. The attached dental ZIP informed the outlined illustration language and optional transport contract; this is a fresh cardiology presentation, with separate content and IDs.

## Add the deck to a cardiology microsite

The demo in `cardiology-male/myth-busters.html` and the backend template in `cardiology-male-param/myth-busters.html` use this player. Edit the questions, illustrations, player or theme here, then rebuild both copies from the microsites repository root.

```sh
python Myth-busters/Cardiology/DigiDr-Heart-Myths/scripts/build.py --microsite cardiology-male --microsite cardiology-male-param
```

For another cardiology site, pass its directory to the same command. It installs `script/digidr-heart-myths.js`, `script/heart-myths-invitation.js` and `styles/heart-myths.css` in that site's deployment folder. The bundle includes the deck, sources and artwork. The player inherits the host's DigiDr brand, accent, surface and typography variables, including inside its dialogs. Shared styles live in `src/microsite.css` (player) and `src/microsite-page.css` (homepage invitation and page spacing).

1. Use the new site's header, booking flow, footer and back-to-profile link around the player. Include its normal site stylesheet and then `styles/heart-myths.css`.
2. Put the component and its script on the dedicated page. Set a unique profile key in a static site. On a parameterized site use the existing `slug` and `path` values.

   ```html
   <digidr-heart-myths storage-key="{{slug}}" data-clarity-mask="true"></digidr-heart-myths>
   <script defer src="{{path}}/script/digidr-heart-myths.js"></script>
   ```

   Mount the player inside the profile’s standard `.container` with the back link. The container supplies the page width and horizontal gutters. The deck uses its own responsive layout within that space.

3. Link the homepage invitation before FAQ and the footer quick links to `myth-busters.html` in the static demo or `/{{slug}}/myth-busters` in the backend template. On DigiDr, serve that route by rendering `myth-busters.html` with the same doctor context as the profile.
4. To add the bottom-left question card, copy the homepage’s `.myths-peek` aside, use the same destination as the invitation and load `script/heart-myths-invitation.js` with `defer`. The card uses `styles/heart-myths.css` and rises from the bottom edge when the visitor scrolls past `.hero-section`, accounting for the sticky `.site-header`. Returning to the hero hides the card. Dismissing it lasts until the page is reloaded.

Votes, discoveries and questions are browser-local and scoped to the profile key. The microsite integration uses the local player without the optional transport adapter.

The two cardiology microsite pages set `myth-limit="4"` to show the first four topics in catalogue order. Omitting this attribute shows the full catalogue.

The cardiology microsite pages set `preview-vote-base="107"` on the player. Each topic displays that starting count plus the visitor’s local vote. Preview ranks still use votes cast on the device. Connecting a transport displays its reported totals directly.

## Current format: Top / Mine and the left invitation

Updated 28 November 2026 to match the Dentist Myth Busters layout. The compact yellow “Heard a myth we haven’t busted?” invitation sits beneath the introduction on desktop. Its supporting line is “Add your question. Find it under Mine.” and its outlined button leaves Reveal the answer as the main action. The card has natural content height and stays in the normal page layout.

The right column contains Top 11 and a conditional Mine tab. Top includes the full deck, Show all 11, upvotes and vote ranks. Mine appears only when this browser has saved questions, including clearly labelled local copies of submitted records. A successful active save closes its form and opens Mine. A late submission after the user dismisses the form adds the record without taking them away from their current view. The current Top answer and its SVG scene remain mounted while Mine is open.

The original cardiology storage key is preserved, so existing saved entries, votes and motion preferences continue to work. Removing the final local question hides Mine and returns to Top. Arrow keys, Home and End switch between visible tabs. The separate discovery tracker and saved-myths modal have been removed; pause/resume remains in the footer.

Desktop uses two columns with the deck spanning both rows. At container widths of 850px and below, the order is Introduction → myth deck → Add your myth. The original small red heart, topic-specific expressions, 11 illustrations and reveal scenes remain intact.

## Try it

Open `dist/DigiDr-Heart-Myths-V4.html` directly in a modern browser. A preview banner identifies it as **V4 · Red heart stories · Expressions change on reveal**. It includes all HTML, CSS, JavaScript, original SVG illustrations and the heading font. No build, CDN or account is required. Local-storage behavior for `file:` documents depends on the browser; the hosted preview is the best way to check persistence. The V4 source package is `dist/DigiDr-Heart-Myths-V4-Source.zip`. The preview banner is outside the custom element and does not appear when you embed the component.

Alternatively, serve `dist/` using any normal static host and open `index.html`. `embed-example.html` shows the component within a doctor microsite container. `mobile-review.html` is an internal 390px container QA surface, not an alternate product.

## What is implemented

- Left: an oversized blue/navy Myth Busters wordmark and a smaller flat red heart with eyes, pink cheeks and an expression that follows the selected myth. The heart bounces horizontally and vertically inside a stationary square yellow tile. A short cardiology introduction, discovery tracker, motion controls and saved questions complete the introduction. The tile is a button; tapping it starts locally paused motion and replays the celebration.
- Right: Top 11 and conditional Mine tabs. Top contains a stacked deck of 11 illustrated cards, previous/next, touch swipe, 11 numbered stops, Show all 11 and keyboard navigation. Mine contains the user’s saved questions with copy and remove actions.
- Inside each card, a detailed illustration stays on the left while Reveal opens the answer panel on the right. The myth remains above the pair. The fact and source remain visible; a native disclosure opens the practical takeaway. At phone widths the square illustration and its caption appear above the full-width answer, keeping the story readable. The card never advances automatically.
- All 11 scenes connect directly to their myth. Examples include a mirror versus a cholesterol test, a stent with medicines and follow-up, pink and table salt with sodium labels, separate HDL and LDL results, pumping and filling, an inherited-risk family tree, and sleep with a breathing ribbon. Each scene has a distinct question expression and a reaction when the answer appears. ECG, possible heart-attack symptoms and stress keep attentive expressions after reveal. A **Replay scene** button restarts the relevant object's motion.
- BUSTERS letters burst outward and reassemble with stars, ribbons and confetti on entry, on the first discovery and briefly every 14 seconds while the logo is visible. Tap the wordmark to replay the celebration. The smaller logo heart bounces around its square; scene characters blink and move gently while relevant props animate independently. The laboratory scan, localized blood flow, ECG trace, separate pumping/filling phases, salt jars, DNA and snoring cues each have their own motion. Pause motion and the operating system's reduced-motion preference stop these effects. A prominent notice explains when motion is paused and offers Play animation for a locally paused preference.
- Upvotes toggle on/off. Default counts begin at zero and describe this browser only. Votes signal interest, not agreement with a false claim. Preview rank uses local counts; a connected transport uses shared vote counts. Equal positive counts share a rank, and zero-vote topics remain unranked. Card position is separate from vote rank.
- Add a myth: choose a question for the doctor or a proposed topic, save it on the device, and open it under Mine. Copy or remove the local entry. No fabricated delivery or response.
- Discoveries, local votes, saved questions and motion preferences persist when browser storage is available. Storage failure keeps the interaction working and gives accurate feedback.
- Native dialogs, visible keyboard focus, semantic buttons, live announcements, reduced-motion support, container queries and isolated Shadow DOM styling.

## Embed in a doctor microsite

Copy `dist/digidr-heart-myths.js` to your own static assets. Add:

```html
<digidr-heart-myths storage-key="clinic-heart-edition"></digidr-heart-myths>
<script src="/assets/digidr-heart-myths.js" defer></script>
```

No iframe is required. The custom element fills its container and switches to the mobile layout according to available container width. Its Shadow DOM isolates typography, buttons and layouts from the host site's CSS. Multiple instances are supported; use different `storage-key` values when local state should be separate. Use the same value when they should share storage on reload. This is not a cross-device identity system.

For an existing embed, replace the earlier script and reload the host page. Do not inject a second version into an already-open page: a registered custom element cannot be replaced that way. The included hosted pages use a content-hashed script filename so a changed build has a different asset URL. The element exposes `data-build="4.0-stories"` for inspection. The stable script filename above remains an embedding convenience; use versioned asset URLs for production deployment.

Optional theme hooks:

```css
digidr-heart-myths {
  --blue: #2454ff;
  --navy: #142039;
  --yellow: #ffda49;
}
```

The standalone HTML is also suitable for a same-origin iframe if your CMS cannot insert custom elements. Set an appropriate height or implement a validated resize-message integration. The private preview URL is for the builder, not an anonymously accessible patient embed.

## Connect real shared votes and submissions

**The supplied preview has no backend connection.** It does not claim a 1,000-person survey, real community rankings, verified popularity, clinical approval or a staffed private reply. It stores preview entries on the current device. A local entry is not delivered to a clinic.

An optional `setTransport()` method accepts the source ZIP's small backend interface:

```js
await customElements.whenDefined('digidr-heart-myths');
await document.querySelector('digidr-heart-myths').setTransport({
  state: async () => ({ votes: { fit: 0 }, voted: [] }),
  vote: async (id, voted) => ({ id, voted, votes: 0 }),
  submit: async ({claim, context, wantsReply, consentPublic}) => ({ ticket: {} })
});
```

The example above describes the shape only; it is not a production transport. For the ZIP's actual API contract, `src/backend-adapter.js` provides a same-origin fetch adapter:

```html
<script type="module">
  import { createDigiDrTransport } from '/assets/backend-adapter.js';
  await customElements.whenDefined('digidr-heart-myths');
  const widget = document.querySelector('digidr-heart-myths');
  await widget.setTransport(createDigiDrTransport({
    basePath: '/api',
    idMap: { fit: 'CARDIO-FIT', stent: 'CARDIO-STENT', salt: 'CARDIO-SALT',
      ecg: 'CARDIO-ECG', pain: 'CARDIO-PAIN', stress: 'CARDIO-STRESS',
      hdl: 'CARDIO-HDL', ef: 'CARDIO-EF', lpa: 'CARDIO-LPA',
      wine: 'CARDIO-WINE', sleep: 'CARDIO-SLEEP' }
  }));
</script>
```

Before using this adapter:

1. Register these **new cardiology IDs** and reviewed answers in a cardiology backend. The dental catalogue uses `M01`–`M11`; reusing them would attach heart myths to dental votes. The included backend adapter does not migrate or deploy that server.
2. Keep the API on the same origin as the page. The original server requires matching request Origin and an established anonymous same-origin cookie. Shadow DOM does not change request origin. A different backend URL alone will not work.
3. `GET /api/state` initializes the session. Voting uses `POST /api/myths/:id/vote` with `{voted:true|false}`. Submission uses `POST /api/submissions` with a claim of at most 240 characters, optional context and both consent booleans. The component waits for confirmed success before changing the remote vote or reporting submission.
4. Preserve the original moderation boundary. Submissions begin private. Public consent permits review of a deidentified topic; it does not authorize automatic publication. A vote threshold can prioritize review, but cannot establish that medical content is correct.
5. Provide the clinic's actual privacy notice and operational response policy before enabling patient submissions. This redesign contains a local saved-question interface, not the original server's private-message inbox or staff review tools.

For events, the element emits bubbling, composed `digidr:navigate`, `digidr:reveal`, `digidr:vote`, and `digidr:submission`. Submission events include an ID and mode, not the patient's text. No analytics or external tracking is bundled.

## Content and illustration notes

The 11 records in `src/myths.json` link to the American Heart Association, NHLBI, NICE and Johns Hopkins Medicine. Copy is educational and should receive the clinic's clinical review before a patient launch. Emergency-related answers direct the reader to emergency services when a heart attack is suspected. No individual risk score is calculated.

`src/art.js` contains 11 original code-native SVG scenes with a smaller flat red heart, crisp navy outlines, expressive eyes and brows, pink cheeks and relevant topic props. The pale circular backdrops, baseline, flat fills and blue/yellow accents follow the supplied dental ZIP. The question expressions include quizzical, hopeful, skeptical, alert, concerned, overwhelmed, doubtful, thoughtful, surprised and sleepy. The answer replaces the expression and reveals additional visual connections; serious topics retain a concerned, attentive expression. The logo uses the active myth's expression too. `src/scene-copy.json` supplies the question and answer captions.

These are simplified editorial illustrations, not diagnostic diagrams or faithful anatomical teaching images. Object motion does not simulate an immediate physiological effect. The symbolic broken heart appears inside a speech bubble, separate from the actual character; salt comparisons refer to sodium by weight; snoring is not presented as a diagnosis. The scene node is preserved across Reveal/Hide so motion continues and the artwork stays in place as the answer grows. Replay scene restarts the animation timeline; reduced motion retains all visual clues and state changes without movement.

Large headings use the Inter variable font served by the DigiDr reference site, with the optical display setting and heavier weights. Its SIL Open Font License is included in `assets/Inter-LICENSE.txt`. The existing General Sans semibold font remains bundled for supporting UI; confirm your organization has the appropriate license for that font. System fonts remain a readable fallback.

## Build and maintain

```bash
python3 scripts/build.py
node --check dist/digidr-heart-myths.js
```

No dependency installation is needed. Edit the source files and rebuild. The build emits the self-contained script, standalone HTML, example embed and source ZIP. This project can be deployed as static assets.

## Intentional design decisions

- One primary action on the active card; no start screen before the first myth.
- A visible stack and numbered rail reveal that more cards exist. Browse-all provides a direct route to any topic.
- The fact has at least the visual weight of the myth, with the source one click away.
- Animation celebrates discovery briefly and yields to reading. No automatic card rotation, sound, timer or competitive medical score.
- The headline says “11 heart myths,” not “most popular,” until real shared votes or documented research support that claim.


## Verification completed

V5 adds Top/Mine navigation and the desktop left invitation. Current verification is through focused Node checks of the actual source in a deterministic limited DOM fixture. It covers saved-question persistence, conditional tabs, keyboard navigation, retained scenes, delete focus, delayed and rejected submission behavior, all 11 reveals, motion controls and reversible voting. These checks do not render CSS and do not verify browser or device layout. Run `node qa/cardio-top-mine.cjs` for the result. Earlier visual checks below refer to their stated versions, not to the V5 layout.


V4 was checked in the served self-contained `DigiDr-Heart-Myths-V4.html` and in a 390px embedding container. All 11 scenes and answers fit without horizontal overflow or clipped answer text. Their square illustrations render at 280px on that phone container. The question and answer face groups differ for all 11 myths, and the active logo's answer expression matches the scene. Browser inspection confirmed the smaller red heart, `data-build="4.0-stories"`, the new scene captions, face switching and retention of the same SVG through reveal. Keyboard activation of Replay scene resumes locally paused motion; Pause motion removes the logo and prop animations. The logo bounce, laboratory scan and scene motion were observed running. The changed stent and symptom expressions received a final browser check after their refinement. The JavaScript syntax check passes.

`dist/Heart-Myths-V4-Motion.gif` records the actual working browser preview across cholesterol, salt and sleep stories, including answer reactions. `dist/Heart-Myths-V4-Preview.jpg` shows the revealed desktop card, and `dist/Heart-Myths-V4-Question.jpg` shows its question state. `dist/Heart-Myths-V4-All-Scenes.png` is a rendered artwork sheet for reviewing all 11 topic illustrations. These visual review files are separate from the source ZIP. The earlier version checks below are retained as regression history, not as evidence for V4 artwork.

V3 was checked in the served self-contained `DigiDr-Heart-Myths-V3.html`, as well as the hosted-style index and 390px phone container. The standalone contains no external scripts. Browser inspection confirmed the smiling character groups, three water bubbles, separate lemon, a 96×96px desktop logo tile and a 76×76px phone logo tile. The heart, bubble and lemon computed transforms changed over time. Pause removes the animations; the prominent Play animation control and tapping the heart resume them. The illustration and answer occupy separate columns at desktop width, with the same SVG node retained during reveal. The phone answer uses the full card width without overflow. A real browser capture is included as `dist/Heart-Myths-V3-Motion.gif` and a full-page screenshot as `dist/Heart-Myths-V3-Preview.jpg`. These preview files are separate from the source ZIP.

The initial version was checked in Chromium at desktop width and in a 390px embedding container: all 11 answer reveals and source links, numbered navigation, browse-all, first/last navigation, keyboard Home, reversible upvotes, motion controls, saved-question validation/save/reopen/delete, and persistence after reload. V2 was visually checked at desktop width, in the 1,000px microsite example and in a 390px container. All 11 revealed answers fit the phone layout without horizontal overflow or vertical clipping, with their source links present. The takeaway disclosure opens correctly. The illustration's SVG identity, width and offset stay unchanged during reveal. The heart bounce and 30-particle logo celebration run when motion is enabled, and Pause motion stops the heart animation. JavaScript syntax checks pass.

The optional server transport received source review, including consent-mode capture, pending-request locks and delayed-response handling; it was not tested against a deployed cardiology backend. Native touch gestures and other browser engines still need device QA before patient rollout.
