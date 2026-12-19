# Feature repairs for 69 DigiDr microsites

Verified locally on 19 December 2026. The unit of work is one unassigned site, with a static homepage and a parameterized counterpart. This was a maintenance pass. Existing designs and existing Myth Busters pages were left in place. No assigned folders were edited.

## Results

All 69 static and 69 rendered template versions passed the local Chrome smoke tests. The suite loaded each homepage, privacy policy and terms of service, covering 414 page variants. Each template also passed two simulated appointment submissions, one online and one in clinic. All completed without sending patient data to a practice.

The [per-site results](./results.csv) identify the original gaps, file changes, booking results and visitor IDs. [Test evidence](./checks.json) lists passed checks and viewport measurements by site. “Verified” means that the corresponding folder already had the feature and no file change was required.

| Original gap | Affected sites |
| --- | ---: |
| Backend visitor counter | 56 |
| Facebook feed | 14 |
| FAQ | 4 |
| Campaign banner | 3 |
| Chatbot | 1 |
| Research and Articles | 1 |
| YouTube videos | 1 |

All 69 static folders and 17 template folders were created or changed. The remaining 52 templates already had the requested features. Counts overlap. The repairs include navigation to populated content, hiding empty optional sections, working mobile carousel controls, and separate research and video sections. Three static campaign banners are inactive by default. Enabled states were tested locally.

## Paired versions

Two static examples were missing. The standalone Ayurvedic and Urology 2 demos use sample data and bundled portraits. They have no live booking account. Four templates were missing for Intensivist 1, Neurology 1, Oncology 2 and Pediatrician 5. They retain the source layout and use documented profile, scheduling, media and legal fields. Where the existing site already included a Myth Busters page, its counterpart keeps that route. No new Myth Busters feature was implemented.

## Checks and limitations

- Chrome loaded both versions at 375, 768 and 1440 CSS pixels. The checks covered horizontal overflow, visitor responses, booking dialog, FAQ toggles, gallery lightbox, profile actions, contact sections, research and videos. The desktop and mobile checks included footer links for research, gallery and FAQ content. The mobile privacy policy and desktop terms page each received a visitor response.
- Parameterized pages were rendered with Mustache. Checks covered populated and empty sections, the banner flag, the 25 customizable text fields, local file references, section loops and unresolved template tokens. No unresolved parameters were detected on the tested home and legal pages.
- Appointment tests covered selectable dates, slots, the consent gate, confirmation, mode and submitted form data. Clinic tests also used a sample PDF. The newly added chatbot received a simulated response. Feed checks exercised filtering, multiple post counts, overflow controls, empty feeds and phone resizing. The new video component was tested through player creation.
- The local harness intercepted visitor, appointment, feed, chat, Facebook and video responses. It served template assets from the local folders and used cached CDN resources where available. Production registrations, live media playback, analytics delivery and deployed-origin font loading were outside this test.
- Existing static visitor IDs were retained. For the 56 examples with no ID, the site folder name is a provisional identifier. Confirm these registrations before deployment. Templates use the supplied micrositeId and slug.
