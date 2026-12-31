# QR card heading verification

31 December 2026 · Codex · Local workspace · Chromium 159.0.8154.6

**PASS for the requested QR heading change.** All 3,033 non-test microsite folders with an existing QR module now use the same two heading spans, subtitle, responsive spacing rules and PNG title layout as [Dhara Sharma](../../LIVE%20MICROSITES/dhara-sharma/script/profile-qr.js#L84). This is a scoped maintenance check. It does not certify a full site build or deployment.

| Item | Status | Evidence | Fix applied |
| --- | --- | --- | --- |
| Folder coverage | PASS | [Folder list and per-group report paths](results.csv), [independent file scan](on-disk.txt) | Updated 2,962 physical copies, including 1,479 templates. Kept 71 matching copies unchanged, including the reference. |
| Paired and single copies | PASS | [1,497 dated results](checks/) covering 1,465 groups with both scripts and 32 groups with one changed script | Preserved the local-file and hosted code paths and practice-specific edits. |
| Heading and subtitle | PASS | [Browser measurements and file hashes by group](checks/) | Put “Know Your Doctor” and “QR Code” on separate lines. The second line has a −0.18em top margin. “KYD-QR Studio” follows with a 4px margin, reduced to 2px for short landscape. Retained the prompt and theme. |
| Page references | PASS | [Second file audit](audit.json) | Updated 4,733 script references on Home and existing Myth Busters pages. Rechecked all 4,873 references against the script versions. Kept redirects in place. |
| PNGs and sharing | PASS in sample fixtures | [Render and canvas log](render-log.json) | Preserved explicit title rows in the five formats. Row advances are 72px for square, 62px for wide and 82px otherwise, before the card's content scaling. |
| Local catalogs | PASS for changed label | 1,455 local preview manifests checked. [Hindi preview](hi-index.html.png) | Added “QR Code” where local English catalogs existed and reused “क्यूआर कोड” from the existing Hindi wording. Kept prior keys. Confirmed Hindi and English switching and restoration twice on both Aditya Ruia pages. |

## Method and limitations

The component checks use the saved QR script and stylesheet, the existing rail markup with synthetic values for template variables, and fixed typography tokens. Each group was checked before advancing. The two numbers in each gap measurement are the signed distance between the title line boxes and the subtitle margin, in CSS pixels. The 37,864 checks cover 320×568, 375×812, 390×844, 768×1024, 1024×768, 1440×900, 1900×1080 and 667×375. They include blank QR suppression, configured URL preservation and dialog opening. A separate disk pass rechecked the saved files against 10,608 recorded hashes, including HTML, scripts and local language files.

For visual and export checks, Chromium loaded local page markup and theme styles for the Dhara Sharma reference and the first anaesthesiology pair. Unrelated scripts and remote resources were blocked. The test harness suppressed the preview's Myth Busters redirect in memory. The reference and template use a test identity and the same preview assets for comparison. Reviewed examples include [reference desktop](reference-index-1440.png), [standalone desktop](standalone-index-1440.png), [small phone](standalone-index-320.png), [rendered phone](rendered-index-375.png), [short landscape](rendered-myth-busters-667.png) and [wide download](standalone-index-wide.png). The heading stays on two lines and the subtitle clears the prompt. Local font fallbacks differ by theme. The sample tests decoded all 30 downloads to the supplied preview QR destination and captured 30 simulated file shares. No messages were sent.

The inventory excludes tests, archived artifacts and shared tooling. The 46 assigned folders without a QR card received no new feature. No site was published. Full-page visual review across all practices, unrelated booking and site features, independent linguistic review, backend-managed languages, deployed CDN rendering, physical-device sharing and live destinations remain unverified.