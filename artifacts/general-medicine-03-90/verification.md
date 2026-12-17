# General Medicine · 3–90

[Open the design gallery](index.html) · [View the original profiles](before.jpg) · [Glass artwork](sculptures.jpg) · [Secondary pages](secondary.jpg) · [Test results](checks.csv) · [Detailed checks](deep.json)

## Current evidence

[Final design pass](final-pass.md) · [Final template audit](parameter-audit.csv) · [Layout inventory](designs.csv)

The individual briefs below document the first design pass. The final report supersedes their layout notes. The gallery and linked comparison images show the revised pages.

## Review on 17 December 2026

All 88 unassigned practices in this range were reviewed in Chrome. The comparison for each site contains three full-page static screenshots at left and three rendered template screenshots at right. The viewports are 1440, 768 and 375 pixels wide. The examples use local sample records, so credentials, article counts, FAQ content and similar fields can differ. The gallery’s arrow keys switch practices.

- Layout checks covered both home pages at 320, 375, 480, 641, 721, 768, 844 landscape, 1024, 1111, 1201, 1260, 1440 and 1900 pixels. The checks included loaded images and font families, header fit, card alignment, section overflow and control overlap. The mobile menu, Visit Guide, booking modal, FAQ and gallery were exercised in each version.
- The template audit covered 2,464 renders of the four HTML pages, robots.txt, sitemap.xml and llms.txt. No unresolved delimiters, unknown fields or missing data loops were found. The 78 sites with a journey retain 25 title and subtitle overrides. The other ten retain their 15 applicable overrides. The interactive Visit Guide keeps the original philosophy fields.
- All 2,816 browser cases passed across the four template pages at 1440 and 390 pixels with populated, empty, partial and alternative data. This included canonical URLs, social previews, analytics setup, contact fallbacks, conditional links and disabled states. Each site completed a simulated online and clinic booking including consent and payload checks.
- The contrast review sampled 18,469 text lines on rendered pages at 1440 and 375 pixels. All sampled text met 4.5 to 1. The biography on site 81 was brought inward after the expanded desktop chat launcher obscured a line of text. The four palette checks in deep.json are ink on the two tints, then white on brand and action colours.
- The visual pass led to more headroom in the portraits, a clearer Share state, corrected qualification punctuation, aligned Gallery and FAQ footer links, and adjustments to booking, statistics, artwork and social placement on individual sites. Before release, review the example records and replace each illustrative portrait and practice photograph with approved material as needed. The original static practices with no booking ID remain unassigned.

## Environment and limits

All checks ran locally. Chrome loaded the Google and Font Awesome font files, with cached CDN responses used during repeated tests. Static template media URLs were resolved to the matching local assets. The booking, social, analytics and video services used test responses. No live booking or external write was made. The production storage bucket, deployed origin, third-party playback and physical devices were outside this review. Chrome viewport emulation and a contrast sample do not establish complete accessibility conformance. Images are credited in each assets/PHOTO-CREDITS.md.

## Reference study

Design study on 17 December 2026. Each reference was viewed at 1440 and 390 pixels. The comparison baseline for each pair is its original home page. Sites 1 and 2 are assigned. Sites 91–110 were previously redesigned.

- [www.apple.com](https://www.apple.com/health/) — Clear space around the central message and colour entering from the edges. On mobile the visual weight moves below the title.
- [www.functionhealth.com](https://www.functionhealth.com/) — A photographic field carries the composition with a short introduction and a single high-contrast action. On mobile the label stays attached to the action.
- [stripe.com](https://stripe.com/) — A diagonal cut separates the field of colour from readable type. Shift the intersection on phones to protect the text.
- [ouraring.com](https://ouraring.com/) — A large cropped subject and a small independent action within a quiet field. The crop becomes the first visual on phones.
- [stripe.press](https://stripe.press/) — An editorial heading leads into a broad uninterrupted visual and short metadata. On a phone the metadata becomes a vertical reading sequence.
- [www.eightsleep.com](https://www.eightsleep.com/) — A dark, immersive backdrop frames a sculptural object. On phones the object and message share a compact stage.
- [www.headspace.com](https://www.headspace.com/) — Independent coloured panels let the reader compare routes. On phones these collapse into a clear vertical sequence.
- [www.apple.com](https://www.apple.com/watch/) — A concise row of recognisable symbols sits beside a strong title. Keep the secondary navigation compact as space narrows.

Profile plans read from top to bottom. A slash starts a row. The letters n, f, d, a, t, s and g represent name, photograph, credentials, appointment, statistics, social links and glass artwork.

## Individual briefs

### 3 · Dr. Karan Malhotra · Fjord

[Compare the two versions](3/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-3-male/index.html)

For patients exploring “Complete Primary Care for Every Age”, use an airy introduction informed by [www.apple.com](https://www.apple.com/health/). Use #12212e for ink, #275174 for the practice colour, #a1c8e8 and #d4c0f6 for light and #9f3f16 for actions.

Place the portrait between information columns with a glass medical cross in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 90, rearrange the profile as `nnfg/ddfg/asfg/tttt` (neighbour `gfn/gfd/aft/sft`), give the biography a translucent reading panel overlapping the photograph and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 4 · Dr. Aarav Menon · Primrose

[Compare the two versions](4/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-4-male/index.html)

For patients exploring “Care for today. A view of the whole picture.”, use a precise introduction informed by [www.apple.com](https://www.apple.com/watch/). Use #361223 for ink, #7b204c for the practice colour, #f0a8cb and #c0f6d5 for light and #0d6260 for actions.

Place the portrait at the left with a glass pleated fan crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 3, rearrange the profile as `ftn/ftd/fta/fss` (neighbour `nnfg/ddfg/asfg/tttt`), give the biography a circular image between a short title and a longer passage and organise the services as a numbered index so patients can compare reasons to book.

### 5 · Dr. Dev Malhotra · Celadon

[Compare the two versions](5/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-5-male/index.html)

For patients exploring “Care for today. A view of the whole picture.”, use a calm introduction informed by [ouraring.com](https://ouraring.com/). Use #123e2d for ink, #126042 for the practice colour, #b1f7dc and #c0f6c3 for light and #1e620d for actions.

Place the portrait at the right with a glass loop of water in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 4, rearrange the profile as `gnf/ddf/aaf/stf` (neighbour `ftn/ftd/fta/fss`), give the biography a wide title followed by a narrow study and the biography and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 6 · Dr. Ishaan Rao · Garnet

[Compare the two versions](6/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-6-male/index.html)

For patients exploring “Care for today. A view of the whole picture.”, use a luminous introduction informed by [www.apple.com](https://www.apple.com/health/). Use #471118 for ink, #891222 for the practice colour, #fb8e9c and #c0f6c6 for light and #0d6213 for actions.

Place the portrait between information columns with a glass spiral crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 5, rearrange the profile as `nfd/nfa/tfs` (neighbour `gnf/ddf/aaf/stf`), give the biography an arched photograph separating two text columns and organise the services as a featured first service above the others so patients can compare reasons to book.

### 7 · Dr. Sameer Kulkarni · Iris

[Compare the two versions](7/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-7-male/index.html)

For patients exploring “Care for today. A view of the whole picture.”, use a playful introduction informed by [www.headspace.com](https://www.headspace.com/). Use #170a36 for ink, #330b90 for the practice colour, #c0aeeb and #e6c0f6 for light and #5a169f for actions.

Place the portrait at the left with a glass timepiece in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 6, rearrange the profile as `fng/fdg/fas/ttt` (neighbour `nfd/nfa/tfs`), give the biography a framed image beside a ruled reading column and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 8 · Dr. Nikhil Sen · Cobalt

[Compare the two versions](8/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-8-male/index.html)

For patients exploring “Care for today. A view of the whole picture.”, use a graphic introduction informed by [stripe.com](https://stripe.com/). Use #141d34 for ink, #273b74 for the practice colour, #b6c6f3 and #dcf6c0 for light and #9f6616 for actions.

Place the portrait at the right with a glass three capsules crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 7, rearrange the profile as `tnf/tdf/saf` (neighbour `fng/fdg/fas/ttt`), give the biography a compact introduction opposite an inset reading panel and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 9 · Dr. Meera Nair · Amber

[Compare the two versions](9/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-9-female/index.html)

For patients exploring “Care for today. A view of the whole picture.”, use a muted introduction informed by [ouraring.com](https://ouraring.com/). Use #3c2914 for ink, #7b5120 for the practice colour, #f4c894 and #c0f6cc for light and #16169f for actions.

Place the portrait at the left with a glass water rings in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 8, rearrange the profile as `fnn/fgg/daa/ttt/sss` (neighbour `tnf/tdf/saf`), give the biography a pull quote with a right-hand image and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 10 · Dr. Kavya Shah · Peony

[Compare the two versions](10/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-10-female/index.html)

For patients exploring “Care for today. A view of the whole picture.”, use a cinematic introduction informed by [www.eightsleep.com](https://www.eightsleep.com/). Use #451323 for ink, #82193a for the practice colour, #fb9dbb and #e8c0f6 for light and #8d169f for actions.

Place the portrait at the right with a glass flowing arch in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 9, rearrange the profile as `ngf/dtf/atf/ssf` (neighbour `fnn/fgg/daa/ttt/sss`), give the biography a panoramic image over two reading columns and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 11 · Dr. Ishan Tendulkar · Alpine

[Compare the two versions](11/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-11-male/index.html)

For patients exploring “Questions about blood pressure”, use a photographic introduction informed by [www.functionhealth.com](https://www.functionhealth.com/). Use #0c3234 for ink, #0d6366 for the practice colour, #baecee and #f6c0cc for light and #9f167f for actions.

Place the portrait between information columns with a glass twin cupped shells in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 10, rearrange the profile as `nfg/dfg/afs/ttt` (neighbour `ngf/dtf/atf/ssf`), give the biography an arched photograph separating two text columns and organise the services as a numbered index so patients can compare reasons to book.

### 12 · Dr. Karthik Srinath · Linen

[Compare the two versions](12/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-12-male/index.html)

For patients exploring “Reviewing glucose results”, use an architectural introduction informed by [stripe.press](https://stripe.press/). Use #3c1e0c for ink, #903e0b for the practice colour, #eebb9b and #e5f6c0 for light and #9f6616 for actions.

Place the portrait at the right with a glass braided helix crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 11, rearrange the profile as `ndf/naf/ssf/ttt` (neighbour `nfg/dfg/afs/ttt`), give the biography a framed image beside a ruled reading column and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 13 · Dr. Soham Chatterjee · Indigo

[Compare the two versions](13/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-13-male/index.html)

For patients exploring “What to cover at an asthma review”, use an editorial introduction informed by [stripe.press](https://stripe.press/). Use #1a163a for ink, #2f2774 for the practice colour, #aba3f6 and #f6f5c0 for light and #625e0d for actions.

Place the portrait at the left with a glass prismatic flower crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 12, rearrange the profile as `fsn/ftd/fta` (neighbour `ndf/naf/ssf/ttt`), give the biography a compact introduction opposite an inset reading panel and organise the services as a featured first service above the others so patients can compare reasons to book.

### 14 · Dr. Mukul Dave · Terracotta

[Compare the two versions](14/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-14-male/index.html)

For patients exploring “Reading a thyroid panel”, use a photographic introduction informed by [www.functionhealth.com](https://www.functionhealth.com/). Use #421d16 for ink, #7b2f20 for the practice colour, #fcbaac and #f6c0d4 for light and #16489f for actions.

Place the portrait at the left with a glass fluted vessel in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 13, rearrange the profile as `ngd/ffa/ffs/ttt` (neighbour `fsn/ftd/fta`), give the biography a pull quote with a right-hand image and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 15 · Dr. Rohan Valsan · Bay

[Compare the two versions](15/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-15-male/index.html)

For patients exploring “What happened during the illness?”, use an architectural introduction informed by [stripe.press](https://stripe.press/). Use #0e2632 for ink, #196182 for the practice colour, #a1d1e8 and #f6c0d7 for light and #0d6238 for actions.

Place the portrait between information columns with a glass orbit crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 14, rearrange the profile as `nfd/afs/tfs` (neighbour `ngd/ffa/ffs/ttt`), give the biography a panoramic image over two reading columns and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 16 · Dr. Anupam Pillai · Juniper

[Compare the two versions](16/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-16-male/index.html)

For patients exploring “Bringing the medicine list up to date”, use an editorial introduction informed by [stripe.press](https://stripe.press/). Use #0e3a2f for ink, #0d664f for the practice colour, #a8f0de and #c0eef6 for light and #98169f for actions.

Place the portrait at the left with a glass joined arcs in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 15, rearrange the profile as `fnng/fddg/fass/fttt` (neighbour `nfd/afs/tfs`), give the biography a translucent reading panel overlapping the photograph and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 17 · Dr. Prithvi Saikia · Mulberry

[Compare the two versions](17/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-17-male/index.html)

For patients exploring “Planning a preventive visit”, use an airy introduction informed by [www.apple.com](https://www.apple.com/health/). Use #430d3a for ink, #900b7a for the practice colour, #f7b1ec and #c0f6f1 for light and #a2166f for actions.

Place the portrait at the right with a glass open spiral crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 16, rearrange the profile as `dff/nff/aff/tss` (neighbour `fnng/fddg/fass/fttt`), give the biography a circular image between a short title and a longer passage and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 18 · Dr. Arul Narasimhan · Prussian

[Compare the two versions](18/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-18-male/index.html)

For patients exploring “Questions after a low blood count”, use a precise introduction informed by [www.apple.com](https://www.apple.com/watch/). Use #192a40 for ink, #274874 for the practice colour, #8ebdfb and #f6c0e7 for light and #9f4f16 for actions.

Place the portrait between information columns with a glass water drop crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 17, rearrange the profile as `nft/dft/aft/sss` (neighbour `dff/nff/aff/tss`), give the biography a wide title followed by a narrow study and the biography and organise the services as a numbered index so patients can compare reasons to book.

### 19 · Dr. Vikrant Pal · Saffron

[Compare the two versions](19/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-19-male/index.html)

For patients exploring “Building a digestive history”, use a calm introduction informed by [ouraring.com](https://ouraring.com/). Use #302410 for ink, #7b5a20 for the practice colour, #ebd4ae and #f6c0d0 for light and #23169f for actions.

Place the portrait at the right with a glass surgical aperture in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 18, rearrange the profile as `nnf/dgf/agf/tsf` (neighbour `nft/dft/aft/sss`), give the biography a pull quote with a right-hand image and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 20 · Dr. Yashodhan Rana · Harbor

[Compare the two versions](20/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-20-male/index.html)

For patients exploring “Questions about breathing during activity”, use a luminous introduction informed by [www.apple.com](https://www.apple.com/health/). Use #102f38 for ink, #196b82 for the practice colour, #b6e5f3 and #f6c0c2 for light and #0d622f for actions.

Place the portrait between information columns with a glass scalloped sun in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 19, rearrange the profile as `gfn/gfd/sfa/ttt` (neighbour `nnf/dgf/agf/tsf`), give the biography a panoramic image over two reading columns and organise the services as a featured first service above the others so patients can compare reasons to book.

### 21 · Dr. Madhav Kulkarni · Carmine

[Compare the two versions](21/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-21-male/index.html)

For patients exploring “Putting kidney tests in context”, use a playful introduction informed by [www.headspace.com](https://www.headspace.com/). Use #410f18 for ink, #891228 for the practice colour, #f494a6 and #f6e8c0 for light and #0d620f for actions.

Place the portrait at the right with a glass folded ribbon crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 20, rearrange the profile as `ntf/dtf/asf` (neighbour `gfn/gfd/sfa/ttt`), give the biography a translucent reading panel overlapping the photograph and organise the services as a featured first service above the others so patients can compare reasons to book.

### 22 · Dr. Rajat Bhattacharya · Pine

[Compare the two versions](22/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-22-male/index.html)

For patients exploring “Details for a headache review”, use a graphic introduction informed by [stripe.com](https://stripe.com/). Use #0e4a2a for ink, #086b36 for the practice colour, #9dfbc9 and #f6c0e3 for light and #0d6246 for actions.

Place the portrait at the left with a glass pulse crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 21, rearrange the profile as `ffn/ffd/ffa/tts` (neighbour `ntf/dtf/asf`), give the biography a circular image between a short title and a longer passage and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 23 · Dr. Keshav Bedi · Lazuli

[Compare the two versions](23/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-23-male/index.html)

For patients exploring “Measures used in a heart health review”, use a muted introduction informed by [ouraring.com](https://ouraring.com/). Use #12172e for ink, #273474 for the practice colour, #bac3ee and #c0e7f6 for light and #62470d for actions.

Place the portrait between information columns with a glass endoscope coil in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 22, rearrange the profile as `nfgg/nfdd/afss/tttt` (neighbour `ffn/ffd/ffa/tts`), give the biography a wide title followed by a narrow study and the biography and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 24 · Dr. Neel Prabhakar · Hibiscus

[Compare the two versions](24/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-24-male/index.html)

For patients exploring “What to review when energy changes”, use a cinematic introduction informed by [www.eightsleep.com](https://www.eightsleep.com/). Use #361228 for ink, #7b2058 for the practice colour, #ee9bce and #d4f6c0 for light and #0d6255 for actions.

Place the portrait at the left with a glass glass tide crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 23, rearrange the profile as `fnn/fds/fas/ttt` (neighbour `nfgg/nfdd/afss/tttt`), give the biography an arched photograph separating two text columns and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 25 · Dr. Shruti Mahajan · Parchment

[Compare the two versions](25/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-25-female/index.html)

For patients exploring “Planning a useful diabetes appointment”, use a graphic introduction informed by [stripe.com](https://stripe.com/). Use #3e2512 for ink, #824619 for the practice colour, #f6c7a3 and #f6edc0 for light and #a2164c for actions.

Place the portrait between information columns with a glass molecule crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 24, rearrange the profile as `nft/dft/ass` (neighbour `fnn/fds/fas/ttt`), give the biography a framed image beside a ruled reading column and organise the services as a numbered index so patients can compare reasons to book.

### 26 · Dr. Meghana Dasgupta · Aqua

[Compare the two versions](26/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-26-female/index.html)

For patients exploring “Checking how home readings are taken”, use a muted introduction informed by [ouraring.com](https://ouraring.com/). Use #114347 for ink, #0d5e66 for the practice colour, #acf5fc and #f6edc0 for light and #a2167b for actions.

Place the portrait at the left with a glass mineral prism in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 25, rearrange the profile as `fnn/fgg/fda/fds/ttt` (neighbour `nft/dft/ass`), give the biography a compact introduction opposite an inset reading panel and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 27 · Dr. Samira Rauf · Bloom

[Compare the two versions](27/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-27-female/index.html)

For patients exploring “Checking immunisation history”, use a cinematic introduction informed by [www.eightsleep.com](https://www.eightsleep.com/). Use #360a15 for ink, #900b2c for the practice colour, #e8a1b3 and #def6c0 for light and #a2161d for actions.

Place the portrait between information columns with a glass woven knot in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 26, rearrange the profile as `nnn/gfd/afs/ttt` (neighbour `fnn/fgg/fda/fds/ttt`), give the biography a circular image between a short title and a longer passage and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 28 · Dr. Lakshmi Iyer · Orchid

[Compare the two versions](28/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-28-female/index.html)

For patients exploring “Nutrition questions linked to medical care”, use a photographic introduction informed by [www.functionhealth.com](https://www.functionhealth.com/). Use #2b1434 for ink, #602774 for the practice colour, #dda8f0 and #c0caf6 for light and #31620d for actions.

Place the portrait between information columns with a glass stacked pebbles crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 27, rearrange the profile as `sfn/sfd/tfa` (neighbour `nnn/gfd/afs/ttt`), give the biography a wide title followed by a narrow study and the biography and organise the services as a featured first service above the others so patients can compare reasons to book.

### 29 · Dr. Mitali Padhye · Lagoon

[Compare the two versions](29/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-29-female/index.html)

For patients exploring “Organising care after discharge”, use an architectural introduction informed by [stripe.press](https://stripe.press/). Use #143c38 for ink, #185b54 for the practice colour, #b1f7f0 and #f6c0d4 for light and #9f4816 for actions.

Place the portrait between information columns with a glass radial shutter in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 28, rearrange the profile as `nnfg/ttfg/ddfa/ssfa` (neighbour `sfn/sfd/tfa`), give the biography an arched photograph separating two text columns and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 30 · Dr. Nandita Hazarika · Sienna

[Compare the two versions](30/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-30-female/index.html)

For patients exploring “Reading a laboratory report in context”, use an editorial introduction informed by [stripe.press](https://stripe.press/). Use #451e13 for ink, #823019 for the practice colour, #fba58e and #eef6c0 for light and #a2166a for actions.

Place the portrait at the left with a glass crystal cluster crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 29, rearrange the profile as `ffn/ffd/ffs/tta` (neighbour `nnfg/ttfg/ddfa/ssfa`), give the biography a framed image beside a ruled reading column and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 31 · Dr. Arnav Kirtikar · Jade

[Compare the two versions](31/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-31-male/index.html)

For patients exploring “General medicine consultations”, use an airy introduction informed by [www.apple.com](https://www.apple.com/health/). Use #0c3423 for ink, #0d663f for the practice colour, #aeebd0 and #f6c0de for light and #7f169f for actions.

Place the portrait at the right with a glass parallel streams crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 30, rearrange the profile as `nsf/dsf/atf` (neighbour `ffn/ffd/ffs/tta`), give the biography a compact introduction opposite an inset reading panel and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 32 · Dr. Devraj Sabharwal · Lilac

[Compare the two versions](32/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-32-male/index.html)

For patients exploring “Ways the practice can help”, use a precise introduction informed by [www.apple.com](https://www.apple.com/watch/). Use #1d0c3c for ink, #3a0b90 for the practice colour, #cbb6f3 and #c0caf6 for light and #61169f for actions.

Place the portrait at the left with a glass ripple in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 31, rearrange the profile as `fggn/fddn/faas/tttt` (neighbour `nsf/dsf/atf`), give the biography a pull quote with a right-hand image and organise the services as a numbered index so patients can compare reasons to book.

### 33 · Dr. Viren Malshe · Capri

[Compare the two versions](33/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-33-male/index.html)

For patients exploring “Adult outpatient services”, use a calm introduction informed by [ouraring.com](https://ouraring.com/). Use #162c3a for ink, #275774 for the practice colour, #94d0f4 and #f6c0d4 for light and #a23716 for actions.

Place the portrait between information columns with a glass lens and pivot in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 32, rearrange the profile as `nfg/dfg/afs/tts` (neighbour `fggn/fddn/faas/tttt`), give the biography a panoramic image over two reading columns and organise the services as a numbered index so patients can compare reasons to book.

### 34 · Dr. Arindam Roychoudhury · Ochre

[Compare the two versions](34/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-34-male/index.html)

For patients exploring “Care at the practice”, use a luminous introduction informed by [www.apple.com](https://www.apple.com/health/). Use #422f16 for ink, #7b5420 for the practice colour, #fbd39d and #f6f4c0 for light and #1a169f for actions.

Place the portrait at the left with a glass medical cross crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 33, rearrange the profile as `fnd/fna/fts` (neighbour `nfg/dfg/afs/tts`), give the biography a translucent reading panel overlapping the photograph and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 35 · Dr. Bharat Soman · Forest

[Compare the two versions](35/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-35-male/index.html)

For patients exploring “Consultations and follow-up”, use a playful introduction informed by [www.headspace.com](https://www.headspace.com/). Use #0e3219 for ink, #12602a for the practice colour, #baeeca and #f6c2c0 for light and #39620d for actions.

Place the portrait at the right with a glass pleated fan in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 34, rearrange the profile as `gnf/dnf/daf/tss` (neighbour `fnd/fna/fts`), give the biography a framed image beside a ruled reading column and organise the services as a featured first service above the others so patients can compare reasons to book.

### 36 · Dr. Fareed Anwar · Cadmium

[Compare the two versions](36/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-36-male/index.html)

For patients exploring “Services for adults”, use a calm introduction informed by [ouraring.com](https://ouraring.com/). Use #3a110e for ink, #891c12 for the practice colour, #eea29b and #cbf6c0 for light and #0d6225 for actions.

Place the portrait at the left with a glass loop of water in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 35, rearrange the profile as `nnn/fdg/fag/fss/ttt` (neighbour `gnf/dnf/daf/tss`), give the biography a compact introduction opposite an inset reading panel and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 37 · Dr. Vishnu Padmanabhan · Heather

[Compare the two versions](37/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-37-male/index.html)

For patients exploring “General medicine consultations”, use a luminous introduction informed by [www.apple.com](https://www.apple.com/health/). Use #2f0d43 for ink, #5f0b90 for the practice colour, #d7a3f6 and #c0d0f6 for light and #88169f for actions.

Place the portrait between information columns with a glass spiral in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 36, rearrange the profile as `nfg/dfg/afg/tts` (neighbour `nnn/fdg/fag/fss/ttt`), give the biography a pull quote with a right-hand image and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 38 · Dr. Naman Gajjar · Sky

[Compare the two versions](38/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-38-male/index.html)

For patients exploring “Ways the practice can help”, use a playful introduction informed by [www.headspace.com](https://www.headspace.com/). Use #192b40 for ink, #274c74 for the practice colour, #acd3fc and #f6cdc0 for light and #9f4816 for actions.

Place the portrait at the left with a glass timepiece crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 37, rearrange the profile as `fnn/ftd/fta/fss` (neighbour `nfg/dfg/afg/tts`), give the biography a panoramic image over two reading columns and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 39 · Dr. Gaurav Dalal · Coral

[Compare the two versions](39/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-39-male/index.html)

For patients exploring “Adult outpatient services”, use a graphic introduction informed by [stripe.com](https://stripe.com/). Use #301610 for ink, #7b3120 for the practice colour, #e8aea1 and #f0f6c0 for light and #16469f for actions.

Place the portrait at the right with a glass three capsules in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 38, rearrange the profile as `nng/ddf/atf/stf` (neighbour `fnn/ftd/fta/fss`), give the biography a translucent reading panel overlapping the photograph and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 40 · Dr. Anirban Senapati · Olive

[Compare the two versions](40/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-40-male/index.html)

For patients exploring “Care at the practice”, use a muted introduction informed by [ouraring.com](https://ouraring.com/). Use #293810 for ink, #446012 for the practice colour, #d6f0a8 and #cdc0f6 for light and #9f6116 for actions.

Place the portrait between information columns with a glass water rings crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 39, rearrange the profile as `tfn/tfd/sfa` (neighbour `nng/ddf/atf/stf`), give the biography a circular image between a short title and a longer passage and organise the services as a numbered index so patients can compare reasons to book.

### 41 · Dr. Samarth Prabhu · Carbon

[Compare the two versions](41/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-41-male/index.html)

For patients exploring “Consultations and follow-up”, use a cinematic introduction informed by [www.eightsleep.com](https://www.eightsleep.com/). Use #0f2041 for ink, #123a89 for the practice colour, #b1c8f7 and #c0f0f6 for light and #a21629 for actions.

Place the portrait at the right with a glass flowing arch in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 40, rearrange the profile as `nsff/ddff/aagg/tttt` (neighbour `tfn/tfd/sfa`), give the biography a wide title followed by a narrow study and the biography and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 42 · Dr. Harsh Kotwal · Verdigris

[Compare the two versions](42/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-42-male/index.html)

For patients exploring “Services for adults”, use a photographic introduction informed by [www.functionhealth.com](https://www.functionhealth.com/). Use #0e4a41 for ink, #086b5c for the practice colour, #8efbeb and #f6c0f1 for light and #0d5e62 for actions.

Place the portrait between information columns with a glass twin cupped shells in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 41, rearrange the profile as `nfg/nft/dfa/sss` (neighbour `nsff/ddff/aagg/tttt`), give the biography an arched photograph separating two text columns and organise the services as a featured first service above the others so patients can compare reasons to book.

### 43 · Dr. Sandeep Phogat · Delft

[Compare the two versions](43/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-43-male/index.html)

For patients exploring “General medicine consultations”, use an architectural introduction informed by [stripe.press](https://stripe.press/). Use #121a2e for ink, #273e74 for the practice colour, #aec0eb and #c5c0f6 for light and #9f6116 for actions.

Place the portrait at the left with a glass braided helix crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 42, rearrange the profile as `fns/fds/fat` (neighbour `nfg/nft/dfa/sss`), give the biography a panoramic image over two reading columns and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 44 · Dr. Chetan Deora · Currant

[Compare the two versions](44/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-44-male/index.html)

For patients exploring “Ways the practice can help”, use an editorial introduction informed by [stripe.press](https://stripe.press/). Use #361221 for ink, #7b2046 for the practice colour, #f3b6cf and #c0e4f6 for light and #0d5e62 for actions.

Place the portrait at the right with a glass prismatic flower in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 43, rearrange the profile as `nff/dff/agg/tts` (neighbour `fns/fds/fat`), give the biography a translucent reading panel overlapping the photograph and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 45 · Dr. Kaushik Neogi · Basil

[Compare the two versions](45/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-45-male/index.html)

For patients exploring “Adult outpatient services”, use an airy introduction informed by [www.apple.com](https://www.apple.com/health/). Use #123e1e for ink, #126028 for the practice colour, #94f4b0 and #c0c1f6 for light and #3a620d for actions.

Place the portrait at the left with a glass fluted vessel in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 44, rearrange the profile as `fnng/fdss/fdaa/fttt` (neighbour `nff/dff/agg/tts`), give the biography a circular image between a short title and a longer passage and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 46 · Dr. Prateek Vaze · Citrine

[Compare the two versions](46/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-46-male/index.html)

For patients exploring “Care at the practice”, use a precise introduction informed by [www.apple.com](https://www.apple.com/watch/). Use #473a11 for ink, #664f0d for the practice colour, #fbe49d and #f6c0ca for light and #0d625e for actions.

Place the portrait at the right with a glass orbit crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 45, rearrange the profile as `nnf/sdf/saf/ttt` (neighbour `fnng/fdss/fdaa/fttt`), give the biography a wide title followed by a narrow study and the biography and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 47 · Dr. Sajid Husain · Dusk

[Compare the two versions](47/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-47-male/index.html)

For patients exploring “Consultations and follow-up”, use an editorial introduction informed by [stripe.press](https://stripe.press/). Use #0f0a36 for ink, #180b90 for the practice colour, #c0baee and #f6edc0 for light and #3f169f for actions.

Place the portrait between information columns with a glass joined arcs crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 46, rearrange the profile as `nfds/nfds/afds/tttt` (neighbour `nnf/sdf/saf/ttt`), give the biography an arched photograph separating two text columns and organise the services as a numbered index so patients can compare reasons to book.

### 48 · Dr. Mohan Balan · Copper

[Compare the two versions](48/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-48-male/index.html)

For patients exploring “Services for adults”, use an airy introduction informed by [www.apple.com](https://www.apple.com/health/). Use #342014 for ink, #744427 for the practice colour, #eebb9b and #e5f6c0 for light and #167f9f for actions.

Place the portrait at the left with a glass open spiral in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 47, rearrange the profile as `fnn/fgg/fdd/fas/ttt` (neighbour `nfds/nfds/afds/tttt`), give the biography a framed image beside a ruled reading column and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 49 · Dr. Akhil Bora · Lotus

[Compare the two versions](49/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-49-male/index.html)

For patients exploring “General medicine consultations”, use a precise introduction informed by [www.apple.com](https://www.apple.com/watch/). Use #3c1433 for ink, #7b2066 for the practice colour, #f6a3e2 and #c0f6c6 for light and #0d6248 for actions.

Place the portrait between information columns with a glass water drop in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 48, rearrange the profile as `gffn/gffd/sssa/tttt` (neighbour `fnn/fgg/fdd/fas/ttt`), give the biography a compact introduction opposite an inset reading panel and organise the services as a featured first service above the others so patients can compare reasons to book.

### 50 · Dr. Niranjan Bhise · Ocean

[Compare the two versions](50/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-50-male/index.html)

For patients exploring “Ways the practice can help”, use a calm introduction informed by [ouraring.com](https://ouraring.com/). Use #133845 for ink, #196882 for the practice colour, #ace8fc and #c0f6e6 for light and #0d6232 for actions.

Place the portrait at the right with a glass surgical aperture crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 49, rearrange the profile as `ntf/ndf/adf/ssf` (neighbour `gffn/gffd/sssa/tttt`), give the biography a pull quote with a right-hand image and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 51 · Dr. Jeevan Suri · Rose

[Compare the two versions](51/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-51-male/index.html)

For patients exploring “Adult outpatient services”, use a luminous introduction informed by [www.apple.com](https://www.apple.com/health/). Use #340c15 for ink, #89122c for the practice colour, #e8a1b0 and #c0f6c1 for light and #0f620d for actions.

Place the portrait at the left with a glass scalloped sun crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 50, rearrange the profile as `fsn/fan/fdd/ttt` (neighbour `ntf/ndf/adf/ssf`), give the biography a wide title followed by a narrow study and the biography and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 52 · Dr. Deepayan Lahiri · Tide

[Compare the two versions](52/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-52-male/index.html)

For patients exploring “Care at the practice”, use a playful introduction informed by [www.headspace.com](https://www.headspace.com/). Use #0c3c39 for ink, #086b64 for the practice colour, #a8f0eb and #c0e4f6 for light and #0d5762 for actions.

Place the portrait at the left with a glass folded ribbon in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 51, rearrange the profile as `nnng/ftdg/ftda/ftss` (neighbour `fsn/fan/fdd/ttt`), give the biography an arched photograph separating two text columns and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 53 · Dr. Anand Raghuraman · Walnut

[Compare the two versions](53/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-53-male/index.html)

For patients exploring “Consultations and follow-up”, use a graphic introduction informed by [stripe.com](https://stripe.com/). Use #3a2216 for ink, #744127 for the practice colour, #f7c8b1 and #c4c0f6 for light and #0d5262 for actions.

Place the portrait between information columns with a glass pulse crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 52, rearrange the profile as `nffd/nffd/taas` (neighbour `nnng/ftdg/ftda/ftss`), give the biography a framed image beside a ruled reading column and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 54 · Dr. Vatsal Choksi · Iriswood

[Compare the two versions](54/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-54-male/index.html)

For patients exploring “Services for adults”, use a muted introduction informed by [ouraring.com](https://ouraring.com/). Use #261642 for ink, #41207b for the practice colour, #b68efb and #f6c3c0 for light and #1b620d for actions.

Place the portrait at the left with a glass endoscope coil in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 53, rearrange the profile as `fgn/fdn/fda/tts` (neighbour `nffd/nffd/taas`), give the biography a compact introduction opposite an inset reading panel and organise the services as a numbered index so patients can compare reasons to book.

### 55 · Dr. Hemant Kanoi · Mist

[Compare the two versions](55/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-55-male/index.html)

For patients exploring “General medicine consultations”, use a cinematic introduction informed by [www.eightsleep.com](https://www.eightsleep.com/). Use #0e2132 for ink, #195182 for the practice colour, #aeceeb and #c0f6dd for light and #0d6244 for actions.

Place the portrait between information columns with a glass glass tide crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 54, rearrange the profile as `nfd/tfa/tfs` (neighbour `fgn/fdn/fda/tts`), give the biography a pull quote with a right-hand image and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 56 · Dr. Deven Karve · Clementine

[Compare the two versions](56/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-56-male/index.html)

For patients exploring “Ways the practice can help”, use a photographic introduction informed by [www.functionhealth.com](https://www.functionhealth.com/). Use #3a220e for ink, #894812 for the practice colour, #f3d1b6 and #c0ecf6 for light and #0d6244 for actions.

Place the portrait at the right with a glass molecule crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 55, rearrange the profile as `nsf/daf/ttt` (neighbour `nfd/tfa/tfs`), give the biography a panoramic image over two reading columns and organise the services as a featured first service above the others so patients can compare reasons to book.

### 57 · Dr. Hrishikesh Nair · Verbena

[Compare the two versions](57/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-57-male/index.html)

For patients exploring “Adult outpatient services”, use an architectural introduction informed by [stripe.press](https://stripe.press/). Use #0d4316 for ink, #086b18 for the practice colour, #94f4a4 and #c0f1f6 for light and #0d622c for actions.

Place the portrait at the left with a glass mineral prism in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 56, rearrange the profile as `tnn/fdg/fag/fss` (neighbour `nsf/daf/ttt`), give the biography a translucent reading panel overlapping the photograph and organise the services as a featured first service above the others so patients can compare reasons to book.

### 58 · Dr. Praful Goenka · Ultramarine

[Compare the two versions](58/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-58-male/index.html)

For patients exploring “Care at the practice”, use a cinematic introduction informed by [www.eightsleep.com](https://www.eightsleep.com/). Use #191940 for ink, #282774 for the practice colour, #9f9dfb and #f6f1c0 for light and #62570d for actions.

Place the portrait between information columns with a glass woven knot in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 57, rearrange the profile as `nfgg/dfaa/tfss` (neighbour `tnn/fdg/fag/fss`), give the biography a circular image between a short title and a longer passage and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 59 · Dr. Zubin Contractor · Brick

[Compare the two versions](59/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-59-male/index.html)

For patients exploring “Consultations and follow-up”, use a photographic introduction informed by [www.functionhealth.com](https://www.functionhealth.com/). Use #301410 for ink, #7b2c20 for the practice colour, #eec1ba and #f6c0d6 for light and #164d9f for actions.

Place the portrait at the left with a glass stacked pebbles in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 58, rearrange the profile as `ffnn/ffdg/ffda/ttss` (neighbour `nfgg/dfaa/tfss`), give the biography a compact introduction opposite an inset reading panel and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 60 · Dr. Akash Panicker · Cypress

[Compare the two versions](60/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-60-male/index.html)

For patients exploring “Services for adults”, use an architectural introduction informed by [stripe.press](https://stripe.press/). Use #103830 for ink, #126051 for the practice colour, #9beedd and #f6c0f3 for light and #0f620d for actions.

Place the portrait at the right with a glass radial shutter in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 59, rearrange the profile as `gnf/ddf/asf/ttf` (neighbour `ffnn/ffdg/ffda/ttss`), give the biography a pull quote with a right-hand image and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 61 · Dr. Vedant Marathe · Breeze

[Compare the two versions](61/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-61-male/index.html)

For patients exploring “General medicine consultations”, use an editorial introduction informed by [stripe.press](https://stripe.press/). Use #0f3541 for ink, #126d89 for the practice colour, #a3e2f6 and #c0d4f6 for light and #a21666 for actions.

Place the portrait at the left with a glass crystal cluster crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 60, rearrange the profile as `fnn/fss/fda/ttt` (neighbour `gnf/ddf/asf/ttf`), give the biography a panoramic image over two reading columns and organise the services as a numbered index so patients can compare reasons to book.

### 62 · Dr. Kunal Ahuja · Quartz

[Compare the two versions](62/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-62-male/index.html)

For patients exploring “Ways the practice can help”, use an airy introduction informed by [www.apple.com](https://www.apple.com/health/). Use #450e4a for ink, #850b90 for the practice colour, #f5acfc and #c0f6e4 for light and #9f168f for actions.

Place the portrait between information columns with a glass parallel streams in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 61, rearrange the profile as `nfss/dfgg/afgg/tttt` (neighbour `fnn/fss/fda/ttt`), give the biography a translucent reading panel overlapping the photograph and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 63 · Dr. Mihir Kulen · Peach

[Compare the two versions](63/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-63-male/index.html)

For patients exploring “Adult outpatient services”, use a precise introduction informed by [www.apple.com](https://www.apple.com/watch/). Use #2e1c12 for ink, #744227 for the practice colour, #e8baa1 and #c0f6c2 for light and #0d5162 for actions.

Place the portrait between information columns with a glass ripple in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 62, rearrange the profile as `gfn/gfa/dfs/ttt` (neighbour `nfss/dfgg/afgg/tttt`), give the biography a circular image between a short title and a longer passage and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 64 · Dr. Subhranshu Pal · Slate

[Compare the two versions](64/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-64-male/index.html)

For patients exploring “Care at the practice”, use a calm introduction informed by [ouraring.com](https://ouraring.com/). Use #122036 for ink, #20437b for the practice colour, #a8c4f0 and #c0f6e5 for light and #5b620d for actions.

Place the portrait at the right with a glass lens and pivot crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 63, rearrange the profile as `nnf/tdf/taf/tsf` (neighbour `gfn/gfa/dfs/ttt`), give the biography a wide title followed by a narrow study and the biography and organise the services as a featured first service above the others so patients can compare reasons to book.

### 65 · Dr. Ajay Ghodke · Hyacinth

[Compare the two versions](65/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-65-male/index.html)

For patients exploring “Consultations and follow-up”, use a luminous introduction informed by [www.apple.com](https://www.apple.com/health/). Use #1a123e for ink, #2c1982 for the practice colour, #beb1f7 and #f6f1c0 for light and #166d9f for actions.

Place the portrait at the left with a glass medical cross in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 64, rearrange the profile as `fnnd/fggd/faas/tttt` (neighbour `nnf/tdf/taf/tsf`), give the biography an arched photograph separating two text columns and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 66 · Dr. Manas Behera · Clover

[Compare the two versions](66/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-66-male/index.html)

For patients exploring “Services for adults”, use a playful introduction informed by [www.headspace.com](https://www.headspace.com/). Use #11472b for ink, #0d6638 for the practice colour, #8efbc3 and #c0dff6 for light and #73169f for actions.

Place the portrait between information columns with a glass pleated fan crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 65, rearrange the profile as `nft/dfa/sfa` (neighbour `fnnd/fggd/faas/tttt`), give the biography a framed image beside a ruled reading column and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 67 · Dr. Varsha Paranjape · Clay

[Compare the two versions](67/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-67-female/index.html)

For patients exploring “General medicine consultations”, use a graphic introduction informed by [stripe.com](https://stripe.com/). Use #36130a for ink, #90260b for the practice colour, #ebbaae and #c0f1f6 for light and #9f4d16 for actions.

Place the portrait at the left with a glass loop of water in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 66, rearrange the profile as `nnd/fga/fgs/ttt` (neighbour `nft/dfa/sfa`), give the biography a translucent reading panel overlapping the photograph and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 68 · Dr. Jaya Chidambaram · Mineral

[Compare the two versions](68/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-68-female/index.html)

For patients exploring “Ways the practice can help”, use a muted introduction informed by [ouraring.com](https://ouraring.com/). Use #143431 for ink, #1d5651 for the practice colour, #b6f3ee and #c0f6d4 for light and #a21637 for actions.

Place the portrait between information columns with a glass spiral in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 67, rearrange the profile as `nfgg/dfgg/afss/tttt` (neighbour `nnd/fga/fgs/ttt`), give the biography a circular image between a short title and a longer passage and organise the services as a numbered index so patients can compare reasons to book.

### 69 · Dr. Nazia Irfan · Sorbet

[Compare the two versions](69/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-69-female/index.html)

For patients exploring “Adult outpatient services”, use a playful introduction informed by [www.headspace.com](https://www.headspace.com/). Use #3c1416 for ink, #7b2024 for the practice colour, #f49499 and #c0f6ca for light and #16669f for actions.

Place the portrait at the left with a glass timepiece in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 68, rearrange the profile as `ffn/ffg/dda/tts` (neighbour `nfgg/dfgg/afss/tttt`), give the biography a wide title followed by a narrow study and the biography and organise the services as a numbered index so patients can compare reasons to book.

### 70 · Dr. Oindrila Basu · Magnolia

[Compare the two versions](70/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-70-female/index.html)

For patients exploring “Care at the practice”, use a graphic introduction informed by [stripe.com](https://stripe.com/). Use #45133e for ink, #821974 for the practice colour, #fb9def and #f6c0d9 for light and #41169f for actions.

Place the portrait at the right with a glass three capsules crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 69, rearrange the profile as `snnf/sddf/satf` (neighbour `ffn/ffg/dda/tts`), give the biography an arched photograph separating two text columns and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 71 · Dr. Anagha Vartak · Midnight

[Compare the two versions](71/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-71-female/index.html)

For patients exploring “Consultations and follow-up”, use a muted introduction informed by [ouraring.com](https://ouraring.com/). Use #0c1134 for ink, #122289 for the practice colour, #bac1ee and #d4f6c0 for light and #a22016 for actions.

Place the portrait between information columns with a glass water rings in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 70, rearrange the profile as `gfn/afd/sfd/ttt` (neighbour `snnf/sddf/satf`), give the biography a framed image beside a ruled reading column and organise the services as a featured first service above the others so patients can compare reasons to book.

### 72 · Dr. Roshni Mirza · Berry

[Compare the two versions](72/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-72-female/index.html)

For patients exploring “Services for adults”, use a cinematic introduction informed by [www.eightsleep.com](https://www.eightsleep.com/). Use #3c0c24 for ink, #900b4e for the practice colour, #ee9bc4 and #ebf6c0 for light and #a21640 for actions.

Place the portrait between information columns with a glass flowing arch in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 71, rearrange the profile as `nft/dfg/afg/sss` (neighbour `gfn/afd/sfd/ttt`), give the biography a compact introduction opposite an inset reading panel and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 73 · Dr. Himani Raturi · Moss

[Compare the two versions](73/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-73-female/index.html)

For patients exploring “General medicine consultations”, use a photographic introduction informed by [www.functionhealth.com](https://www.functionhealth.com/). Use #213a16 for ink, #2e561d for the practice colour, #bcf6a3 and #f6e9c0 for light and #61169f for actions.

Place the portrait at the left with a glass twin cupped shells crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 72, rearrange the profile as `fnn/fdt/fat/fst` (neighbour `nft/dfg/afg/sss`), give the biography a pull quote with a right-hand image and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 74 · Dr. Sanjukta Mahanta · Sandstone

[Compare the two versions](74/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-74-female/index.html)

For patients exploring “Ways the practice can help”, use an architectural introduction informed by [stripe.press](https://stripe.press/). Use #422e16 for ink, #7b5220 for the practice colour, #fcd8ac and #c0e7f6 for light and #18169f for actions.

Place the portrait between information columns with a glass braided helix in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 73, rearrange the profile as `nfg/nfd/afs/ttt` (neighbour `fnn/fdt/fat/fst`), give the biography a panoramic image over two reading columns and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 75 · Dr. Tejal Thakor · Periwinkle

[Compare the two versions](75/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-75-female/index.html)

For patients exploring “Adult outpatient services”, use an editorial introduction informed by [stripe.press](https://stripe.press/). Use #130e32 for ink, #291982 for the practice colour, #aca1e8 and #f6c0f1 for light and #16719f for actions.

Place the portrait at the left with a glass prismatic flower crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 74, rearrange the profile as `nnnt/fddt/faas` (neighbour `nfg/nfd/afs/ttt`), give the biography an arched photograph separating two text columns and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 76 · Dr. Avani Rajput · Petal

[Compare the two versions](76/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-76-female/index.html)

For patients exploring “Care at the practice”, use an airy introduction informed by [www.apple.com](https://www.apple.com/health/). Use #3a0e19 for ink, #891230 for the practice colour, #f0a8ba and #c0f6e2 for light and #12620d for actions.

Place the portrait at the left with a glass fluted vessel in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 75, rearrange the profile as `fnn/fgd/fga/tts` (neighbour `nnnt/fddt/faas`), give the biography a framed image beside a ruled reading column and organise the services as a numbered index so patients can compare reasons to book.

### 77 · Dr. Lekha Balakrishnan · Pool

[Compare the two versions](77/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-77-female/index.html)

For patients exploring “Consultations and follow-up”, use a precise introduction informed by [www.apple.com](https://www.apple.com/watch/). Use #0d3b43 for ink, #085c6b for the practice colour, #b1edf7 and #c0f6e0 for light and #166f9f for actions.

Place the portrait between information columns with a glass orbit in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 76, rearrange the profile as `nfd/afg/sfg/ttt` (neighbour `fnn/fgd/fga/tts`), give the biography a compact introduction opposite an inset reading panel and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 78 · Dr. Ritu Sethi · Redwood

[Compare the two versions](78/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-78-female/index.html)

For patients exploring “Services for adults”, use a calm introduction informed by [ouraring.com](https://ouraring.com/). Use #401d19 for ink, #742f27 for the practice colour, #fb998e and #c0f6d3 for light and #0d625e for actions.

Place the portrait at the right with a glass joined arcs in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 77, rearrange the profile as `ngf/ndf/adf/ttf/sss` (neighbour `nfd/afg/sfg/ttt`), give the biography a pull quote with a right-hand image and organise the services as a featured first service above the others so patients can compare reasons to book.

### 79 · Dr. Pallavi Morajkar · Myrtle

[Compare the two versions](79/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-79-female/index.html)

For patients exploring “General medicine consultations”, use a luminous introduction informed by [www.apple.com](https://www.apple.com/health/). Use #103025 for ink, #185b45 for the practice colour, #aeebd6 and #c0f2f6 for light and #a22916 for actions.

Place the portrait between information columns with a glass open spiral in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 78, rearrange the profile as `gfn/dfn/dfa/dft/sss` (neighbour `ngf/ndf/adf/ttf/sss`), give the biography a panoramic image over two reading columns and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 80 · Dr. Amrita Viswanath · Wine

[Compare the two versions](80/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-80-female/index.html)

For patients exploring “Ways the practice can help”, use a precise introduction informed by [www.apple.com](https://www.apple.com/watch/). Use #38101c for ink, #821938 for the practice colour, #f3b6c8 and #c0def6 for light and #8f169f for actions.

Place the portrait at the right with a glass water drop crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 79, rearrange the profile as `nnf/ddf/asf/ttt` (neighbour `gfn/dfn/dfa/dft/sss`), give the biography a translucent reading panel overlapping the photograph and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 81 · Dr. Nikhil Raman · Pacific

[Compare the two versions](81/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-81-male/index.html)

For patients exploring “General medicine consultations”, use a calm introduction informed by [ouraring.com](https://ouraring.com/). Use #0f2941 for ink, #125089 for the practice colour, #94c6f4 and #f6c0ec for light and #a21643 for actions.

Place the portrait at the left with a glass surgical aperture crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 80, rearrange the profile as `fnt/fdt/fas` (neighbour `nnf/ddf/asf/ttt`), give the biography a circular image between a short title and a longer passage and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 82 · Dr. Arvind Desai · Poppy

[Compare the two versions](82/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-82-male/index.html)

For patients exploring “General medicine consultations”, use a luminous introduction informed by [www.apple.com](https://www.apple.com/health/). Use #4a1b0e for ink, #90280b for the practice colour, #fbb29d and #f6c0e7 for light and #9f4f16 for actions.

Place the portrait at the right with a glass scalloped sun crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 81, rearrange the profile as `nff/dff/att/sss` (neighbour `fnt/fdt/fas`), give the biography a wide title followed by a narrow study and the biography and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 83 · Dr. Sameer Kulkarni · Dew

[Compare the two versions](83/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-83-male/index.html)

For patients exploring “General medicine consultations”, use a playful introduction informed by [www.headspace.com](https://www.headspace.com/). Use #122e1e for ink, #1d5636 for the practice colour, #baeed1 and #f6c0ed for light and #a2167b for actions.

Place the portrait at the left with a glass folded ribbon crossing the frame. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 82, rearrange the profile as `fnnn/fdda/fsss/tttt` (neighbour `nff/dff/att/sss`), give the biography a pull quote with a right-hand image and organise the services as a numbered index so patients can compare reasons to book.

### 84 · Dr. Kiran Menon · Plum

[Compare the two versions](84/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-84-male/index.html)

For patients exploring “General medicine consultations”, use a graphic introduction informed by [stripe.com](https://stripe.com/). Use #301236 for ink, #6c207b for the practice colour, #e09bee and #f6c0cc for light and #0d6227 for actions.

Place the portrait at the right with a glass pulse in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 83, rearrange the profile as `nnf/dgf/agf/ssf/ttt` (neighbour `fnnn/fdda/fsss/tttt`), give the biography a panoramic image over two reading columns and organise the services as a photo sidebar with a two-column catalogue so patients can compare reasons to book.

### 85 · Dr. Farhan Qureshi · Caspian

[Compare the two versions](85/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-85-male/index.html)

For patients exploring “General medicine consultations”, use a muted introduction informed by [ouraring.com](https://ouraring.com/). Use #12313e for ink, #196382 for the practice colour, #a3ddf6 and #f6cac0 for light and #0d6236 for actions.

Place the portrait at the left with a glass endoscope coil in its own space. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 84, rearrange the profile as `ffng/ffdd/ffas/tttt` (neighbour `nnf/dgf/agf/ssf/ttt`), give the biography a translucent reading panel overlapping the photograph and organise the services as a featured first service above the others so patients can compare reasons to book.

### 86 · Dr. Rohan Bhatia · Blush

[Compare the two versions](86/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-86-male/index.html)

For patients exploring “General medicine consultations”, use a cinematic introduction informed by [www.eightsleep.com](https://www.eightsleep.com/). Use #471119 for ink, #891224 for the practice colour, #fcacb8 and #f6c0e6 for light and #0d6212 for actions.

Place the portrait between information columns with a glass glass tide in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 85, rearrange the profile as `nfg/dfg/tfa/sss` (neighbour `ffng/ffdd/ffas/tttt`), give the biography a circular image between a short title and a longer passage and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 87 · Dr. Ananya Sen · Spruce

[Compare the two versions](87/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-87-female/index.html)

For patients exploring “General medicine consultations”, use a photographic introduction informed by [www.functionhealth.com](https://www.functionhealth.com/). Use #0a362e for ink, #086b5a for the practice colour, #a1e8dc and #f6c0f1 for light and #0d5f62 for actions.

Place the portrait at the left with a glass molecule in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 86, rearrange the profile as `fnn/fdg/fag/fss/ttt` (neighbour `nfg/dfg/tfa/sss`), give the biography a wide title followed by a narrow study and the biography and organise the services as a comparison table with a visual key so patients can compare reasons to book.

### 88 · Dr. Maya Krishnan · Amethyst

[Compare the two versions](88/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-88-female/index.html)

For patients exploring “General medicine consultations”, use an architectural introduction informed by [stripe.press](https://stripe.press/). Use #241434 for ink, #4e2774 for the practice colour, #cca8f0 and #f1c0f6 for light and #44620d for actions.

Place the portrait at the right with a glass mineral prism crossing the frame. On phones show the portrait first and bring booking directly below the introduction. Compared with the original and site 87, rearrange the profile as `nsf/ndf/adf/ttt` (neighbour `fnn/fdg/fag/fss/ttt`), give the biography an arched photograph separating two text columns and organise the services as an introduction rail and full text rows so patients can compare reasons to book.

### 89 · Dr. Isha Mehta · Paprika

[Compare the two versions](89/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-89-female/index.html)

For patients exploring “General medicine consultations”, use an editorial introduction informed by [stripe.press](https://stripe.press/). Use #3c2014 for ink, #7b3b20 for the practice colour, #f7c6b1 and #c2c0f6 for light and #16369f for actions.

Place the portrait between information columns with a glass woven knot in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 88, rearrange the profile as `nft/dfg/afg/sfg` (neighbour `nsf/ndf/adf/ttt`), give the biography a framed image beside a ruled reading column and organise the services as three columns with a highlighted centre so patients can compare reasons to book.

### 90 · Dr. Nandita Rao · Glacier

[Compare the two versions](90/pair.webp) · [Open the static site](../../General%20Medicine%20%28109%29/microsite-general-medicine-90-female/index.html)

For patients exploring “General medicine consultations”, use an airy introduction informed by [www.apple.com](https://www.apple.com/health/). Use #132645 for ink, #193f82 for the practice colour, #8eb6fb and #f6c0e4 for light and #0d6252 for actions.

Place the portrait between information columns with a glass stacked pebbles in its own space. On phones show the doctor’s name first and bring booking directly below the introduction. Compared with the original and site 89, rearrange the profile as `gfn/gfd/aft/sft` (neighbour `nft/dfg/afg/sfg`), give the biography a compact introduction opposite an inset reading panel and organise the services as a numbered index so patients can compare reasons to book.
