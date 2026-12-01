# Psychiatry edition

Prepared on 29 November 2026 for DigiDr.

## Patient experience

The established white, royal blue and soft yellow design is retained. The left panel contains the animated brain emblem, Myth Busters wordmark, introduction and Add your myth invitation. The right panel contains a single active myth, an illustrated scene and the answer reveal. The main headline is “11 myths. Less stigma. More clarity.”

Top contains the 11 editorially selected myths. Show all 11 opens the topic picker. Mine appears only when the visitor has saved a personal myth. Each card has an upvote control, a clear explanation, a practical takeaway, source links and navigation. Numbers indicate the editorial sequence, not survey rank.

On smaller containers, the card interaction precedes the submission panel. Motion has a manual pause and respects the device's reduced-motion preference. The component uses semantic controls, native dialogs, keyboard navigation and focus restoration.

## Content and illustration

Every headline is a myth statement. Topics include depression, antidepressants, stopping medication, psychotherapy, OCD, bipolar disorder, schizophrenia, violence-related stigma, adult ADHD, childhood mental health and modern ECT. Each topic has its own gently animated SVG scene and a distinct revealed state. Illustrations are educational metaphors, not diagnostic images or demonstrations of treatment.

Medication guidance appears before the relevant answer reveal. Antidepressant withdrawal is distinguished from addiction. The ECT explanation includes memory risks as well as anaesthesia and monitoring. No diagnostic questionnaire, health score, invented community statistics or guarantee of treatment success is included.

Clinical sources and editorial decisions are recorded in PSYCHIATRY-CONTENT.md. Source checking does not establish a psychiatrist's approval; the publishing clinician should review the copy for the intended patient audience.

## Data and integration

The default widget works locally with no tracking or network submissions. Votes start at zero and are stored in this browser. Personal myths remain on this device; someone using the same browser profile can see them. Saving does not send a message to a doctor. The optional backend adapter is supplied as integration code and is not active in the demo.

Use a distinct storage-key for every doctor. The Psychiatry tag, storage prefix, bundle filename and content catalogue are separate from the other specialty editions.

## Verification boundary

Completed verification: 17 interaction checks and 20 content, asset and packaging checks passed. All 24 SVG documents are valid XML; JavaScript syntax validation passed. QA results are stored under qa/. The deterministic DOM fixture exercises the component's actual interaction source with explicit art and CSS stubs. A separate source check validates the actual SVG, content, build outputs and portable archive. These checks do not render a browser or establish pixel accuracy, touch behaviour or screen-reader behaviour.

Browser preview automation was blocked by automatic approval review in this session. No alternative browser, screenshot or rendering route was used. Visual and device review remains outstanding.
