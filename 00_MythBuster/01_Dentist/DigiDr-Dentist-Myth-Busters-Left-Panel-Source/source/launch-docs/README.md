# DigiDr Smile Lab — dental myths launch handoff

Prepared 28 November 2026. This document describes the current implementation and the work still needed for a patient-facing release. It does not record a completed clinical review or a completed survey.

## Launch decision

Start with **E01: dental myths**, then use observed patient behaviour to decide when to add the other nine experiences. The first experience has a clear purpose: choose a dental claim, reveal a short evidence-based explanation, explore the detail, and upvote an explanation worth knowing. Patients can also suggest a topic and request a private reply.

The current build is a **private launch preview**. The 11 topics are editorial candidates chosen for usefulness, surprise and variety. They are not a ranking selected by 1,000 patients, the most widely believed myths in India, or proven engagement winners. A public pilot can use an honestly labelled editorial selection after the clinical and operational work below is complete. Only real survey results can support a later survey-selected ranking.

## Current facts

| Item | Current status |
| --- | --- |
| Launch experience | E01 dental myths; the other experiences are outside this release |
| Initial explanations | 11 editorial candidates, M01–M11 |
| Research candidate pool | 18 statements, M01–M18 |
| Survey target | 1,000 eligible, quality-checked adult respondents |
| Actual completed survey responses | **0**; the survey has not been fielded |
| Dentist approval of initial content | **Not recorded**; all 11 entries say “Awaiting dentist approval” |
| Shared votes | Service-backed mechanism; initial counts are zero, with no invented popularity data |
| One-to-one reply service | Workflow is implemented; a staffed service and response commitment are **not yet assigned** |
| Community publication | Consent and moderation precede a public question; an assigned reviewer must approve an answer |

Assignments for 1,000 respondents are a sampling plan, not 1,000 completed responses. Development actions, test submissions and demonstration votes are not patient research observations.

## Content and evidence

### Smile Lab reference design refresh

The Myth Busters experience now follows the supplied Smile Lab reference: white surfaces, royal blue controls, yellow accents, generous typography and pale illustration panels. An original SVG Myth Busters wordmark introduces the collection. The first card is wider on desktop; the remaining cards form two columns, and all cards stack on narrow embeds. Each card puts the vote rank, upvote control, labelled patient-style belief, illustration and “Reveal the answer” action in the same order.

The quoted beliefs are crafted editorial copy, not patient testimonials or collected survey responses. `patientVoice` and `revealHint` fields control the card copy; the existing correction, analysis, sources and review status remain attached to the answer.

Bubbles rise, fade and restart; lemon slices and brushes rock gently; small sparkles pulse. Pause motion and the system reduced-motion preference control the continuous animations. A brief response accompanies an upvote. These drawings are conceptual illustrations, not precise anatomical diagrams.

Vote rank is calculated only from actual positive counts across the 11 initial topics. Zero counts are unranked; equal counts share a competition rank (for example 1, 1, 3). Featured order remains editorial. Most upvoted order updates after a successful saved vote while retaining the existing card elements and focused vote button. The downloadable demonstration explicitly labels its counts and ranks as preview activity.

Use “11 dental myths to explore” for the present collection. A later “most upvoted on this site” heading can describe observed voting. A claim that these are the most popular myths more broadly needs its own evidence.

The implementation data is in [data.json](../src/myths11/data.json), with supporting research in [evidence.json](../src/myths11/evidence.json). Each initial topic has a question-style headline, a labelled claim, a verdict, a correction, an analysis, a practical next step and source links.

The explanations preserve several important distinctions:

- **Scaling:** existing gum disease can damage support around teeth. Do not promise that every cleaning is free of sensitivity or that a newly loose tooth can be ignored.
- **Root canals:** absence of credible evidence that treatment causes cancer does not mean every treated tooth is guaranteed to last forever.
- **Pregnancy:** necessary care can be provided; medicines, sedation and individual circumstances still need appropriate planning.
- **Decay:** early mineral loss differs from an established hole. Ordinary brushing cannot rebuild missing tooth structure.
- **Drinks:** an acidic sugar-free soft drink differs from every possible sugar-free drink or plain sparkling water.
- **Bleeding gums:** gentle cleaning and assessment differ from forcing a tool into painful tissue or ignoring persistent bleeding.
- **Implants:** the no-cavity premise is true, but the surrounding gum and supporting bone can develop disease. The verdict is “Partly true”.

Sources support the explanations; they do not establish local prevalence, popularity or clinician approval of this specific product. Keep a corrective verdict and sources attached to shared discoveries. Preserve the actual review status when sharing preview material.

### Clinical review before patient release

Assign a qualified dentist to review all 11 explanations for accuracy, patient readability and local suitability. Record the actual reviewer, review date and content revision. Update public review wording only after that review has happened. The current static initial-content file does not become approved merely because a reviewer account is configured.

The initial deck is a collection of misconceptions, not a balanced knowledge test. Ten initial entries are myths and one has a partly true premise. Repeatedly choosing “Myth” would not demonstrate understanding. The present reveal-and-explore interaction avoids presenting that as a clinical score or validated learning assessment.

## Votes, moderation and publication

An upvote means **“This explanation is worth knowing”**, or interest in an unanswered community topic. It does not mean the voter agrees with the false claim, confirms a diagnosis or determines medical truth.

The service stores one active vote per topic for each retained browser identifier. A user can remove that vote. This is **not one verified person per vote**: a new browser, device or cleared cookie can produce another identifier. Rate limits reduce repeated activity within a browser identifier; they are not person-level verification or comprehensive abuse prevention. The 1,000-person research survey must remain a separate data collection with its own recruitment and quality checks.

Community topics follow this sequence:

1. A user submits a claim or question, with separate choices for a private reply and permission to share a deidentified topic.
2. A moderator checks a proposed public title and removes identifying details. Public-topic consent is required. The private context is not part of the public candidate response.
3. Other visitors can upvote the neutral topic. The default **25-upvote** threshold marks review priority; it is an operational starting value, not a research finding or clinical threshold.
4. An assigned qualified reviewer assesses the evidence and approves an answer with sources. Votes never publish an answer automatically.

The current configuration names are `ADMIN_USER_IDS`, `REVIEWER_USER_IDS` and optional `REVIEW_THRESHOLD`. Publication of a community answer requires the authenticated account to be in both configured role lists. These lists establish application permissions; the application does not verify a professional licence. The operator must verify and assign the real clinical role. The host must provide the authenticated identity through a trusted boundary.

A typed reviewer name is a display field, not credential verification. Keep it consistent with the reviewer who actually performed the review. Moderation actions are recorded in the review audit table.

## Private questions and replies

The connected experience stores questions and replies **on the service**, associated with a browser cookie. The browser is the means of returning to the conversation; it is not the only place the conversation is stored. The API restricts ordinary ticket retrieval to that browser identifier, while authorised team accounts can view the review queue.

This is a lightweight private inbox, not a signed-in patient portal:

- Someone using the same browser profile may access the inbox. Avoid shared devices for private questions.
- Clearing cookies or losing the browser identifier removes access to the inbox. It does **not** delete the stored conversation or remove earlier votes.
- The current cookie expires after 180 days. There is no recovery or cross-device sign-in flow.
- The form does not ask for a name, phone number, email address or upload. Keep questions general and do not submit medical records or identifying details. Free text can still contain personal information, so a review team must handle it appropriately.
- There is no email or SMS notification, live-chat promise, guaranteed response time or emergency-care service. Users return to the inbox and refresh to check for replies.
- A staffed one-to-one service has not been assigned. A saved request is not a promise of a clinical consultation or reply.

Before accepting real patient questions at scale, assign queue ownership, qualified clinical escalation, coverage and a truthful response expectation. Specify the retention/deletion process and a way for users to request removal of stored submissions. No automatic deletion or self-service deletion route is implemented in the current module. Decide how general education ends and individual clinical advice would be handled by the clinic.

The downloadable demonstration uses in-memory preview questions and votes. They are not sent to a doctor and disappear on refresh. The separate “explored” progress marker uses browser local storage; it is not proof of reading or understanding.

## Microsite embedding

The illustrations, controls and layout are designed to fit a doctor microsite. The live backend uses same-origin requests and a secure, HttpOnly browser cookie with `SameSite=Lax` in the current implementation.

Do not assume a cross-site iframe can retain that cookie. The cookie setting and browser privacy restrictions can prevent voting or private-inbox access inside an iframe even when reading works. Validate the actual doctor domain and deployment arrangement. Provide a clear direct-open link, or deploy a verified first-party integration for these features. Opening the activity directly is the practical fallback when the embedded session cannot be retained.

The reading experience must remain useful when the connection fails. Do not show a successful save or a local demonstration count as though a shared server action completed.

## Real survey fielding dependencies

The prepared survey kit is included in `launch-docs/survey/`. It includes `questionnaire.json`, `candidates-18.json`, English/Hindi/Bengali interface drafts, balanced assignment CSVs, a blank response template, assignment generation and real-response analysis scripts, and an explicitly empty analysis example. The interface drafts still need language review; the medical candidate text has not yet been translated. No panel or participant outreach has been purchased or sent.

The main design assigns six of 18 topics to each of 1,000 planned respondents: 6,000 topic exposures, with 333 or 334 planned exposures per topic. It does not produce 1,000 responses to every myth. The protocol proposes 12 comprehension interviews, followed by a 50-person soft launch and then the remaining 950 completions. Whether soft-launch responses remain in the final analysis depends on the protocol and whether the instrument changes.

The next research step is to field this instrument with real adults, not generate synthetic respondents. The fielding team needs to settle these concrete items:

1. **Recruitment:** choose the panel or clinic recruitment channel, operational owner, field dates and budget. Define who counts as an eligible India-first adult participant.
2. **Coverage:** select languages and recruitment quotas, translate and check the instrument, and describe the limits of the eventual sample. An online convenience sample does not automatically represent all Indian patients.
3. **Instrument readiness:** use the aligned M01–M18 statements, balanced topic assignments and a short comprehension pilot. Keep initial belief/uncertainty separate from surprise and interest after the correction is shown.
4. **Data collection:** implement the survey in the selected platform, consent text, assignment logic, real response export and duplicate/quality rules. A generated assignment schedule does not collect responses.
5. **Analysis:** apply the planned real-data-only analysis, exclude ineligible or failed-quality records, retain each topic's actual denominator and describe missing data. Do not silently replace excluded responses with simulated data.
6. **Publication:** report achieved sample size, dates, recruitment method, question wording and the selection rule. Update the 11-topic selection and ranking only from those results, together with clinical suitability review.

The current app intentionally reports `not_fielded` and zero verified responses. It is not connected to an external survey platform and does not turn browsing, upvotes or private questions into survey completions.

## Product wording review

A review of `client.js` and `data.json` found the initial review status, zero-survey disclosure and medical distinctions to be appropriately explicit. The following issues were corrected and covered by the focused simulated DOM checks:

- Staff replies display “Review team” or “Reviewing dentist” according to their role.
- Inbox wording explains service storage, browser-based access and the limits of clearing cookies.
- Takeaways use the heading “A useful next step”.
- Shared discoveries retain their actual review status.
- Follow-up controls are hidden where a reply was not requested or a thread is closed.
- Unanswered community candidates use “topic” in vote labels and notifications.

These are implementation and release tasks under the existing build scope. This handoff does not introduce a new user approval step or claim that clinical, research or operational work has already been performed.
