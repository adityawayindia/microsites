# Neurology edition

Prepared on 29 November 2026 for DigiDr.

## Patient experience

The established white, royal blue and soft yellow design is retained. A small animated brain emblem, Myth Busters wordmark, introduction and Add your myth card sit in the left panel. The right panel contains one active myth, a topic-specific illustration and an answer reveal. The opening reads “11 brain and nerve myths. Big surprises.”

Top contains the 11 editorially selected myths. Show all 11 opens the topic picker. Mine appears after the visitor saves a personal myth. Each card has an upvote control, a short factual explanation, a practical takeaway, source links and navigation. Card numbers indicate editorial sequence rather than measured popularity.

On smaller containers, the myth interaction appears before the submission panel. The component uses semantic buttons, native dialogs, keyboard navigation and focus restoration. Motion has a manual pause and respects the device's reduced-motion preference.

## Content and illustration

All 11 headlines are myth statements. Topics include stroke at any age, disappearing stroke symptoms, seizure first aid, seizure types, epilepsy medicines, migraine, brain scans, dementia, Parkinson's disease, multiple sclerosis and tingling in the hands or feet.

Each topic has a distinct inline SVG illustration and answer state. Drawings represent educational concepts, not diagnostic images or demonstrations of neurological symptoms. Neurology scenes use slow positional movement and do not contain flashing effects, convulsion simulations, flickering lights or harmful first-aid demonstrations. Reveals add assessment or understanding markers rather than depicting instant recovery.

Care guidance for stroke/TIA and seizure first aid appears before the answer reveal. The medication card directs changes to the treating clinician. A normal scan does not invalidate migraine or establish that every new headache is harmless. MS copy recognises a variable course and the usefulness of appropriate support.

Clinical sources and editorial decisions are recorded in NEUROLOGY-CONTENT.md. Source checking does not establish approval by a neurologist; the publishing clinician should review the final patient copy.

## Data and integration

The default widget uses browser storage and makes no analytics or submission requests. Votes start at zero. Personal myths remain on the device and can be seen by someone using the same browser profile. Saving does not send a message to a doctor. The optional backend adapter is supplied for integration and is inactive in the demo.

Use a distinct storage-key for each doctor. The Neurology element name, storage prefix, content catalogue and bundle filename are separate from the other specialty editions.

## Verification boundary

Completed verification: 17 interaction checks and 20 content, asset and packaging checks passed. All 24 SVG documents are valid XML; JavaScript syntax validation passed. QA reports are stored under qa/. The deterministic DOM fixture exercises the actual interaction source with explicit art and CSS stubs. A separate source check validates the actual SVG, medical content structure, build outputs and portable archive. These checks do not establish pixel accuracy, touch behaviour, screen-reader behaviour or seizure safety for an individual.

Earlier automatic approval review blocked browser preview automation. No alternative browser, screenshot or rendering route was used. Visual and device review remains outstanding.
