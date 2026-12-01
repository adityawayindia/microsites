# Pulmonology edition

Prepared on 29 November 2026 for DigiDr.

## Patient experience

The established white, royal blue and soft yellow design is retained. The left panel contains the animated lung emblem, Myth Busters wordmark, introduction and Add your myth invitation. The right panel contains one active myth, its illustrated scene and the answer reveal. The opening reads “11 lung myths. Big surprises.”

Top contains the 11 editorially selected myths. Show all 11 opens the topic picker. Mine appears after the visitor saves a personal myth. Each card contains an upvote control, sourced explanation, practical takeaway and navigation. Card numbers indicate editorial sequence; they are not survey ranks.

On smaller containers, the myth interaction precedes the submission panel. Motion has a manual pause and respects the device's reduced-motion preference. The component uses semantic controls, native dialogs, keyboard navigation and focus restoration.

## Content and illustration

Every headline is a myth statement. Topics cover asthma inhalers, preventer treatment, pulse oximetry, vaping, lung cancer, COPD, persistent cough, TB transmission, snoring, oxygen therapy and phlegm colour. Each topic has a distinct animated SVG scene and answer state. These drawings are educational metaphors, not diagnostic images, device readouts or breathing tests.

Relevant care guidance appears before the answer reveal. The content respects different asthma regimens, distinguishes oxygen need from addiction, avoids using an oximeter reading as proof of lung health and recognises that antibiotic decisions depend on the clinical context. No dose, oxygen target, home breath-holding test or universal treatment schedule is included.

Clinical sources and editorial decisions are recorded in PULMONOLOGY-CONTENT.md. Source checking does not establish approval by a pulmonologist; the publishing clinician should review the final patient copy.

## Data and integration

The default widget works locally with no tracking or network submissions. Votes start at zero. Saved personal myths remain on this device and can be seen by someone using the same browser profile. Saving does not send a message to a doctor. The optional backend adapter is supplied as integration code and is not active in the demo.

Use a distinct storage-key for every doctor. The Pulmonology tag, storage prefix, bundle filename and content catalogue are separate from the other specialty editions.

## Verification boundary

Completed verification: 17 interaction checks and 20 content, asset and packaging checks passed. All 24 SVG documents are valid XML; JavaScript syntax validation passed. QA reports are stored under qa/. The deterministic DOM fixture exercises the actual component interaction source with explicit art and CSS stubs. A separate source check validates the actual SVG, content, build outputs and portable archive. These checks do not render a browser or establish pixel accuracy, touch behaviour or screen-reader behaviour.

Earlier automatic approval review blocked browser preview automation. No alternative browser, screenshot or rendering route was used. Visual and device review remains outstanding.
