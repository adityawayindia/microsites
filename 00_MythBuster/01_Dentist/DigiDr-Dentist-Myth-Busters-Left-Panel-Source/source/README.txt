DIGIDR SMILE LAB — TEN PATIENT EXPERIENCES
28 November 2026

OPEN AND PLAY
Open DigiDr-Patient-Playground.html in a modern browser. Choose any illustrated
activity. All ten use the selected DigiDr white, royal blue and yellow style.
Each activity has a clear instruction, a distinct interaction and useful feedback.
All experiences in this collection are dentistry examples for adults.

THE TEN ACTIVITIES
E01 Myth busters: three True / False questions, immediate explanations and takeaways.
E02 Your daily habits: three habit reflections and tailored educational suggestions.
E03 Inside a tooth: select enamel, dentin, pulp and gums to highlight and learn.
E04 What would you do?: three choices in Asha's fictional dental visit story.
E05 Your visit checklist: select questions, add an optional question, copy, download
    or print the list, and return to edit it.
E06 Root canal journey: explore before, during and after, with questions to ask.
E07 Cavity rewind: move through four conceptual stages and see why early mineral
    repair is different from reversing an established cavity.
E08 7 day smile mission: choose learning or routine prompts, mark real completion,
    undo marks, reset and optionally remember progress on the device.
E09 Watch & learn: a real 18-second original illustrated video, optional question
    at six seconds, native controls, captions, replay and a full transcript.
E10 Brushing shuffle: tap four cards into sequence, undo, check and learn.

MOTION AND REWARDS
Gentle bubbles, lemon sway, brush movement, floating objects and growing mission
art use managed Web Animations API effects. Brief completion particles use Canvas.
Actual activity completion adds one discovery to the collection; this is not a
clinical score. Optional synthesized sound is off initially.
Pause motion is always visible. Reduced-motion preferences are respected.
Animation stops when the activity is hidden, offscreen, replaced or destroyed.
Essential actions never wait for animation. The video starts only by user action.

E09 MEDIA
No doctor recording was supplied. The included lesson is clearly labeled
Illustrated demo and has no real doctor image, voice, attribution or endorsement.
It is actual embedded H264 MP4 media, not a nonfunctional player illustration.
Its original SVG animation generator, MP4, VTT captions and transcript are supplied.
The video activity accepts a Lab.demoVideo object in source. When substituting a
doctor's approved recording, replace its media, captions, transcript, checkpoint
time and matching educational question together.
The transcript and question remain available when playback is unavailable.

EMBED THE WHOLE COLLECTION
Host DigiDr-Patient-Playground.html and digidr-smile-lab.js together on the microsite.
Add:

  <script defer src="/components/digidr-smile-lab.js"></script>
  <digidr-smile-lab src="/components/DigiDr-Patient-Playground.html"></digidr-smile-lab>

EMBED ONE ACTIVITY
Use the experience attribute E01 through E10:

  <digidr-smile-lab src="/components/DigiDr-Patient-Playground.html"
                    experience="E03"></digidr-smile-lab>

The custom element uses Shadow DOM for its wrapper and an iframe for the app.
The frame automatically reports display height. The parent checks the exact
frame window, origin, message type, version and numeric height bounds.
Only display height is sent; patient choices and notes are not posted to the parent.
Separate iframe instances are independent. Full-page links can use
?experience=E01 through ?experience=E10 without the custom element.
An ordinary iframe can also load the HTML with ?embed=1&experience=E01.
embed-example.html contains a complete integration example.

For production, serve these files over HTTPS. file:// can be used for the standalone
demo, but local-frame browser policies may affect clipboard, storage or auto-height.
The private hosted review site is not a public patient microsite; host the supplied
static files on the intended microsite when making the activities available there.

DEPENDENCIES AND PRIVACY
The quiz, illustrations, styles and MP4 are embedded in the complete HTML.
A pinned Lucide icon library loads from a CDN in standalone mode. All primary
controls keep their text labels if the icon library is unavailable.
There is no backend, account, analytics, patient identifier or server submission.
Answers and checklist notes are not saved between visits. Mission progress is
kept for this page visit and saved in localStorage only if the user opts in.
If browser storage is blocked, current-visit progress still works.
Choosing to stop remembering removes the saved mission.

EDIT AND REBUILD
Readable code is in source/src. Individual modules are registered by E01–E10.
Colors and common UI are in src/core.css; artwork is in src/art.js and art.css.
Medical sources and claim mappings are in sources-A.json, sources-B.json and
sources-core.json. palette-source.json preserves the actual DigiDr CSS tokens.
Run from source/ with Python 3 and Node installed:

  python3 build.py

The rebuilt complete HTML appears in source/dist/. No package installation is
needed. The original video is already embedded; regenerating it additionally
requires ffmpeg with SVG support, as described in its generator.

VERIFICATION
Focused deterministic checks cover all ten experiences and their key branches,
progress/completion, source state changes, export escaping, clipboard fallback,
optional mission persistence, video event/checkpoint handling with media stubs,
responsive CSS rules, motion preferences and effect cleanup.
These are simulated DOM and source checks, not real browser/media rendering.
No device QA, performance benchmark or patient usability study was performed.
See source/qa/validation-results.json for the precise checks and limits.

The clinical material is general education, grounded in the linked NHS, ADA,
NIDCR and AHRQ sources. It is not a personalized diagnosis or treatment plan.
The tooth and cavity drawings are explicitly conceptual; the slider is not a
clinical timeline or a prediction of what will happen to an individual's tooth.

DESIGN REFERENCES
The approved Smile Lab drawings and actual DigiDr brand palette are the visual
basis. Simple action/feedback/collection loops are informed by contemporary
browser puzzle design, including Blocky Blast Puzzle on Poki. There is no claim
that patient engagement or habit formation has been measured in this prototype.
https://poki.com/en/g/blocky-blast-puzzle
https://digidr.app/
https://digidr.app/assets/css/styles.css
