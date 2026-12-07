# Live microsites — Research and YouTube verification

Checked on 7 December 2026 in the local project. The 42 practices have 42 parameterized home pages and 14 additional standalone Rays Medical home pages. All 56 include Research & Articles and Videos after Contact and before Gallery. Six versions already had both components.

## Implementation

- The parameterized pages use the current doctor's ordered `researchpaper` and `doctoryoutube` lists and their section flags. The optional video channel has its own flag and URL. The 14 standalone examples use attributed public reading and patient-education videos.
- On home and Myth Busters pages, Research follows Contact. It shows a disabled label when there are no titled publications. Footer shortcuts on home, Myth Busters and both legal pages link to the practice's research section when publications are available.
- The cards use the structures in AGENTS.md A.7a–A.7b and the data bindings in parameterization.md §§5d and 5f. The new sections use each site's own heading family and brand colours. Legacy themes with different token names map their colours within the new sections.

## Local verification

| Check | Result |
|---|---|
| Inventory | Verified the home-page section IDs, conditional fields, local play asset and footer routes across 224 HTML files. |
| Research | Rendered complete, title-only, blank-title and invalid-link records. Checked display order, optional metadata, View actions, empty states and the secondary-page link landing below the header. |
| Videos | Exercised zero, one, three, four and six records across all six distinct component implementations. Tested URL-derived IDs, first-three display, expansion, collapse and invalid channel removal. A seven-playable-record fixture verified the six-video cap on all 42 parameterized pages. |
| Player interaction | Verified that activating a poster mounts one iframe and collapsing a row containing an active player removes it. YouTube's oEmbed endpoint confirmed that both standalone sample IDs resolve. |
| Responsive layout | Tested all 56 versions in Chromium from 375 to 1,600 CSS pixels. Checked card bounds, column changes, the phone marker treatment and navigation fit around the compact-menu breakpoint. |
| Colour and assets | Checked computed text and marker contrast in all 56 versions. Captured the representative standalone previews with the practice fonts, Font Awesome glyphs, play logo and sample thumbnail loaded. |

The previews show the two sections from the Joydeep Biswas standalone site. Browser tests used local files and representative records. Production doctor data and publishing were outside this check. [Desktop preview](desktop.png) · [Phone preview](phone.png)
