# Standalone Research and Videos restoration

Verified 4 December 2026. Scope: non-parameterized dentist 35, 36, 37 and 38.

Both sections were absent from the standalone HTML. Restored the shared publication and video card structures required by AGENTS.md A.7a/A.7b, between Contact and Gallery. Each site retains its established palette, typography and section styling. Research links now work in the home and Myth Busters headers and all four page footers. Parameterized sections remain governed by their existing doctor-data flags and loops.

The examples are explicitly credited external material, not claims of authorship by the fictional doctors. The build installs the examples reproducibly through `scripts/dentist-35-38/source-media.cjs`. Running the installer twice produces identical files. Video behavior is extracted from the existing parameterized initializer, avoiding a separate interaction implementation.

## Evidence

- All 24 browser check groups passed across four sites; see each `35-base` through `38-base` directory's `browser-media.json`.
- Layouts checked at 320, 375, 768, 1024, 1440 and 1900 CSS pixels: no horizontal overflow; two publications and three visible videos; correct section order; all real thumbnails loaded.
- Eight focused axe WCAG A/AA scans across desktop and phone: zero violations.
- Header/footer research destinations, keyboard video activation, lazy iframe creation and replacement of the previous active player passed.
- Local file previews show both sections and preserve the external YouTube watch links. Inline players require HTTP/HTTPS.
- No browser errors, failed requests or missing files in the final runs. Fonts/icons and thumbnails loaded from their real CDN origins.
- Desktop and phone screenshots are stored alongside the JSON reports. Visual review covered the publication hierarchy, long-title wrapping, video proportions and attribution.
- JavaScript syntax and `git diff --check` passed (Git reported only line-ending normalization warnings).

Player mounting was tested with intercepted iframe content to isolate component behavior. Actual streaming playback was not asserted. YouTube oEmbed returned HTTP 200, the correct ADA publisher and available embed HTML for all three final videos.

## External sample sources

Checked 4 December 2026:

- [Peres et al., Oral diseases: a global public health challenge, The Lancet (2019)](https://pubmed.ncbi.nlm.nih.gov/31327369/).
- [Watt et al., Ending the neglect of global oral health: time for radical action, The Lancet (2019)](https://pubmed.ncbi.nlm.nih.gov/31327370/).
- [ADA: How to Brush Your Teeth, 8 October 2014](https://www.youtube.com/watch?v=xm9c5HAUBpY).
- [ADA: How to Floss Your Teeth, 8 October 2014](https://www.youtube.com/watch?v=HhdoPXNKNm4).
- [ADA: Adult Sealants, 6 September 2013](https://www.youtube.com/watch?v=Mdyw7FyX7cM).

This was a focused restoration of required shared components, preserving the established designs documented in the v4 verification report.
