# DigiDr Dentist Myth Busters

Final design adaptation of the supplied **DigiDr Heart Myths V4** format, updated 28 November 2026 with **Top / Mine** navigation and the compact left-column invitation.

## Left-column invitation

On desktop, the yellow “Heard a myth we haven’t busted?” card sits below the introduction in the left column. It has natural content height, a smaller question icon, the supporting line “Add your question. Find it under Mine.” and a quiet outlined button. Reveal the answer remains the strongest button in the main myth experience.

The card is a third child of the main grid, after the intro and the deck in document order. Desktop grid areas place it under the intro while the deck spans both rows. At container widths of 850px and below, the layout returns to Intro → myth deck → Add your myth. The card uses no absolute positioning, fixed height, sticky positioning or duplicate submission control. The existing form and Mine behaviour are retained.

## Top / Mine update

The discovery tracker, progress bars, "Replay the burst" shortcut and separate "My questions" shortcut have been removed from the introduction. The right side now has a **Top · 11** tab and a conditional **Mine · N** tab.

Top contains the existing 11-myth deck and **Show all 11**. Mine appears only when the browser has saved local questions, or the connected service returns the current browser's private tickets. Questions, status and any replies appear inline under Mine. Successful active submissions close the form and open Mine; a late response does not pull the user back after they dismiss the form. Switching tabs preserves both the current public myth and unsent follow-up drafts. Removing the last local question returns to Top and hides Mine.

The tabs use native buttons with tablist/tab/tabpanel semantics, selected state and keyboard navigation. The animation pause control is a small footer action. The logo remains interactive without a separate replay shortcut.

## Open the experience

Open `DigiDr-Dentist-Myth-Busters-Final.html` in a modern browser. This is a complete, self-contained preview, with the fonts, artwork, styles and JavaScript included. It needs no installation or server. The preview stores votes, discoveries, motion preference and saved questions on that browser. It does not submit questions to a dentist or show community voting totals.

The source package also contains `dentist-embed-example.html`, `digidr-dentist-myths.js` and `dentist-backend-adapter.js`. Keep the example and JavaScript in the same directory to try the component within a sample microsite.

## What matches the reference

- A yellow character tile beside the animated, two-line MYTH BUSTERS wordmark.
- Intro on the left; Top and Mine content on the right on larger screens.
- A persistent square illustration on the left inside each card; the reveal and answer pane on the right.
- Previous, next, numbered navigation, touch swipe, keyboard navigation and Browse all 11.
- Native dialogs for browsing, adding questions and source context; personal questions stay inline in Mine.
- White surfaces, royal blue controls, yellow accents and the supplied typography.
- The reference's responsive container queries and Shadow DOM style isolation.

The heart edition's clinical text and illustrations have been replaced with 11 dental topics. The small tooth character changes expression with the reveal. Each scene includes relevant dental objects and a visual clue: a magnifier for hidden decay, contrasting shades for crowns, a rocking lemon and charcoal, rising drink bubbles, implant tissues, and more.

## Patient interaction

1. Choose a myth or start with Card 01.
2. Tap **Reveal the answer**. The illustration stays in place; the answer appears next to it and the scene changes to its reveal state.
3. Open the practical takeaway or evidence details as desired.
4. Upvote a topic worth exploring, then choose another discovery.
5. Add a general myth or question; find it and any reply under Mine.

Motion can be paused. A system reduced-motion preference stops animations. There is no timer and no automatic card advance.

## Embed the reading and local preview experience

Host the supplied script in your microsite's assets directory:

```html
<digidr-dentist-myths storage-key="doctor-dental-myths"></digidr-dentist-myths>
<script src="/assets/digidr-dentist-myths.js" defer></script>
```

The component responds to the width of its containing section. It can appear in a full page or a narrower microsite block. Its Shadow DOM keeps the host's ordinary CSS from changing its internal layout. The `storage-key` separates local progress and saved questions between deployments on the same origin.

This embed uses local preview votes unless a backend transport is explicitly connected. Label this mode as a preview. Loading the script from another origin does not give the host access to that other origin's authenticated dental API.

## Connect shared votes and private questions

The hosted DigiDr preview uses the existing dental service, with IDs M01–M11 preserved. Its routes and saved vote records remain compatible. Before connecting the component on a doctor microsite, serve the API on that microsite's origin or implement an equivalent first-party adapter.

```html
<digidr-dentist-myths mode="live" storage-key="doctor-dental-myths"></digidr-dentist-myths>
<script src="/assets/digidr-dentist-myths.js" defer></script>
<script src="/assets/dentist-backend-adapter.js" defer></script>
<script>
window.addEventListener('DOMContentLoaded', async () => {
  await customElements.whenDefined('digidr-dentist-myths');
  const widget = document.querySelector('digidr-dentist-myths');
  try {
    await widget.setTransport(DigiDrDentist.createTransport());
  } catch (_) {
    // The widget shows its connection error and retry control.
    // Reading remains available; unsuccessful writes are not shown as saved.
  }
});
</script>
```

The optional transport contract is:

```js
{
  state: async () => ({ votes: {}, voted: [], ownTickets: [], communityCandidates: [], admin: {} }),
  vote: async (id, voted) => ({ id, voted, votes: 0 }),
  submit: async data => ({ ticket: { /* saved server ticket */ } }),
  message: async (ticketId, body) => ({ ticket: { /* updated server ticket */ } })
}
```

`mode="live"` blocks voting and submission until initialization succeeds. A failed connection never silently becomes local demonstration voting. The built-in adapter uses same-origin requests and the existing secure browser session cookie.

The connected UI retains private questions and replies. The original review tools remain available to configured staff at `/review.html`. Community requests remain subject to consent and review. No reviewing dentist or response time has yet been assigned for this private preview.

## Counts and rankings

**Card 01** is position in the deck. **Vote rank** is a separate value derived from positive counts across the initial 11 topics. Equal counts share a competition rank, for example 1, 1, 3. Zero votes remain unranked. Browse all offers Featured and Most upvoted ordering.

Local preview ranks are explicitly labelled. Connected counts started at zero and use actual saved votes. An upvote means a topic is worth exploring, not that the patient agrees with the myth. A browser identifier is not proof of a unique human voter.

The collection is editorial. No 1,000-person survey has been completed, and no survey-derived popularity is claimed.

## Content and review

Each entry has a patient-style question, hook, verdict, concise correction, explanation, takeaway, multiple sources and review status. The questions are crafted editorial copy, not quotations from identifiable patients.

M10 retains **Partly true**, because an implant cannot develop a cavity but its surrounding tissues still need care. M05 preserves the distinction between early mineral loss and an established hole. M08 concerns acidic soft drinks rather than all sugar-free drinks. All entries remain **Awaiting dentist approval**. “Final” describes the requested design and code delivery; it does not imply that clinical signoff or the planned survey has occurred.

The source links were checked against professional dental and public-health resources. M01 now uses ADA and NIDCR resources, and M11 includes the ADA's direct aspirin-on-gums warning.

## Source and rebuilding

The full source is in `source/`. The new component is under `source/src/dentist-final/`:

- `widget.js`: deck, reveals, dialogs, voting, rank, connection and inbox behaviour.
- `widget.css` and `refinement.css`: the supplied V4 format, adapted to dental names.
- `dental.css`: rank, evidence and connected-service additions.
- `art.js` and `scene-copy.json`: 11 stateful SVG scenes and their captions.
- `myths.json`: 11 sourced educational entries.
- `backend-adapter.js`: optional same-origin service transport.
- `assets/`: supplied font assets.
- `build.py`: dependency-free component builder.

Build the standalone component with Python 3 and Node.js available:

```bash
python3 source/src/dentist-final/build.py --output ./dentist-dist
```

Build the complete hosted Worker and all delivery files from inside `source/`:

```bash
python3 build-myths.py
node scripts/validate-artifact.mjs
```

The hosted build preserves the previous D1 API and schema. The earlier ten-experience collection remains at `/collection.html`.

## Verification

The new component is checked with deterministic simulated DOM interactions against the actual source, mocked API responses, JavaScript syntax validation, generated SVG XML parsing and Worker artifact validation. The new check results are included in `source/qa/dentist-final-results.json`.

No browser, screenshot, pixel rendering or physical-device QA has been performed for this dental adaptation. The original Heart ZIP's browser-testing claims do not apply to this build.
