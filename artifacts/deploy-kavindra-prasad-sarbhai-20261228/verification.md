# Dr Kavindra Prasad Sarbhai · ID 297

Verified on 28 December 2026 at [the public profile](https://digidr.app/kavindra-prasad-sarbhai). The prior profile identified the doctor, slug, specialty and Pediatrician 35 layout. The deployment uses the existing Pediatrician 35 male template and retains the server-rendered doctor fields.

## Storage

- All 33 objects saved in [before](before/) matched the original production checksums before upload.
- Both assigned directories retained their original files. SHA-256 checks covered 42 preview and 40 parameterized files.
- The [final storage comparison](checksums.csv) matched all 40 files in the live directory. The four HTML templates request revalidation. All pages use the same current stylesheet versions.
- The nine public asset checks covered the primary theme, pediatrics stylesheet, QR stylesheet, main script, share and QR scripts, research backdrop, practice image and playform. Their downloaded bytes matched the release.

## Public checks

Chrome tested the homepage, Myth Busters, Privacy Policy and Terms of Service at 320, 390, 768, 1024, 1201 and 1440 CSS pixels. The updated versions returned HTTP 200 with ID 297 and the expected slug. No horizontal overflow, unresolved visible template fields or JavaScript errors were observed. The browser loaded DM Sans, Manrope and both Font Awesome faces from their CDNs.

On the updated pages, the portrait retains headroom, the full name is visible, and the empty Research navigation item is omitted. The mobile menu opened, the Call destination matched Contact, and both QR dialogs loaded. A separate download test on Myth Busters returned a 1080 × 1080 PNG. Native sharing and physical scanning were not tested.

The appointment API returned false for both modes. Booking was hidden and no appointment was submitted.

The [browser results](browser.json) distinguish initial page loads from the subsequent reload. The updated homepage initially rendered, then the public route returned the prior template without QR despite the correct current storage object. [Desktop](home-1440.png), [tablet](home-768.png) and [phone](home-390.png) screenshots show the corrected release on the initial load. The additional section screenshots came from the older response after the reload.

## Outstanding homepage issue

Eight further requests to the exact public profile between 11:24:57 and 11:27:53 UTC all returned HTTP 200 with the earlier homepage. Direct storage returned the updated template with version 601ea480a8 and the QR script. The public homepage still used the previous style version 91ab4a0a34. Requesting revalidation and republishing the verified object did not resolve this discrepancy. The DigiDr rendering service is outside this workspace. Check its template source and cache for slug kavindra-prasad-sarbhai before declaring the homepage rollout complete.
