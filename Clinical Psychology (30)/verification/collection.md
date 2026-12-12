# DigiDr specialty microsites

210 practices across 21 specialties, each supplied as a standalone microsite and a parameterized template. Each specialty has six male and four female demonstration profiles. Existing Intensivist drafts occupy numbers 1 and 2, so the new practices there use numbers 3–12.

[Compare desktop and phone designs](collection-hero-preview.jpg)

Every practice uses its own full-width specialty artwork. The 210 hero images and 210 supporting illustrations or photographs have distinct hashes. Each source matches its corresponding template. Spotlight effects use pointer input where available and stop when reduced motion is enabled. The doctor portraits and practice galleries use credited repository images.

## Verification

420 of 420 tested builds passed all recorded checks. The suite recorded 4930 checks, including 840 completed simulated online and in-clinic bookings. The lowest sampled contrast across the source hero text was 4.89:1. A local-asset audit checked 31,780 references across all 1,360 pages and found zero broken paths.

Local Chrome exercised the standalone and rendered templates with synthetic doctor records. Availability, appointment submission, chat, Facebook, analytics and embedded-provider responses were isolated from production. Each booking test checked required fields, consent, date and slot, submission data, and the confirmation dialog. Source demos require a real configured doctor ID to accept appointments in production.

The five specialties with matching approved Myth Busters decks include the interactive page. The other specialties keep those controls inactive. Profile examples are fictional. External research and films are credited to their authors and publishers.

| Specialty | Example practice | All ten designs |
|---|---|---|
| Clinical Psychology | [Aarav Joshi](../microsite-clinical-psychology-1-male/index.html) | [Report and ten previews](REPORT.md) |
| Dermatology | [Vikram Malhotra](../../Dermatology%20%2810%29/microsite-dermatology-6-male/index.html) | [Report and ten previews](../../Dermatology%20%2810%29/verification/REPORT.md) |
| Endocrinology and Diabetology | [Vikram Das](../../Endocrinology%20and%20Diabetology%20%2810%29/microsite-endocrinology-and-diabetology-3-male/index.html) | [Report and ten previews](../../Endocrinology%20and%20Diabetology%20%2810%29/verification/REPORT.md) |
| General Surgery | [Jay Pillai](../../General%20Surgery%20%2810%29/microsite-general-surgery-4-male/index.html) | [Report and ten previews](../../General%20Surgery%20%2810%29/verification/REPORT.md) |
| Geriatrics | [Naina Mehta](../../Geriatrics%20%2810%29/microsite-geriatrics-8-female/index.html) | [Report and ten previews](../../Geriatrics%20%2810%29/verification/REPORT.md) |
| Haematology | [Sana Kulkarni](../../Haematology%20%2810%29/microsite-haematology-9-female/index.html) | [Report and ten previews](../../Haematology%20%2810%29/verification/REPORT.md) |
| Intensivist | [Nikhil Sen](../../Intensivist%20%2810%29/microsite-intensivist-3-male/index.html) | [Report and ten previews](../../Intensivist%20%2810%29/verification/REPORT.md) |
| Nephrology | [Jay Joshi](../../Nephrology%20%2810%29/microsite-nephrology-6-male/index.html) | [Report and ten previews](../../Nephrology%20%2810%29/verification/REPORT.md) |
| Neuropsychiatry | [Aarav Nair](../../Neuropsychiatry%20%2810%29/microsite-neuropsychiatry-5-male/index.html) | [Report and ten previews](../../Neuropsychiatry%20%2810%29/verification/REPORT.md) |
| Neurosurgery | [Aarav Pillai](../../Neurosurgery%20%2810%29/microsite-neurosurgery-2-male/index.html) | [Report and ten previews](../../Neurosurgery%20%2810%29/verification/REPORT.md) |
| Nuclear Medicine | [Ananya Sen](../../Nuclear%20Medicine%20%2810%29/microsite-nuclear-medicine-7-female/index.html) | [Report and ten previews](../../Nuclear%20Medicine%20%2810%29/verification/REPORT.md) |
| Obstetrics | [Kunal Khanna](../../Obstetrics%20%2810%29/microsite-obstetrics-3-male/index.html) | [Report and ten previews](../../Obstetrics%20%2810%29/verification/REPORT.md) |
| Oncology - Breast Cancer | [Rishi Kapur](../../Oncology%20-%20Breast%20Cancer%20%2810%29/microsite-oncology-breast-cancer-6-male/index.html) | [Report and ten previews](../../Oncology%20-%20Breast%20Cancer%20%2810%29/verification/REPORT.md) |
| Ophthalmology | [Neel Jain](../../Ophthalmology%20%2810%29/microsite-ophthalmology-1-male/index.html) | [Report and ten previews](../../Ophthalmology%20%2810%29/verification/REPORT.md) |
| Pathology | [Tara Malhotra](../../Pathology%20%2810%29/microsite-pathology-9-female/index.html) | [Report and ten previews](../../Pathology%20%2810%29/verification/REPORT.md) |
| Pediatric Dentistry | [Siddharth Raman](../../Pediatric%20Dentistry%20%2810%29/microsite-pediatric-dentistry-4-male/index.html) | [Report and ten previews](../../Pediatric%20Dentistry%20%2810%29/verification/REPORT.md) |
| Psychiatry | [Siddharth Malhotra](../../Psychiatry%20%2810%29/microsite-psychiatry-1-male/index.html) | [Report and ten previews](../../Psychiatry%20%2810%29/verification/REPORT.md) |
| Pulmonology | [Tara Marathe](../../Pulmonology%20%2810%29/microsite-pulmonology-10-female/index.html) | [Report and ten previews](../../Pulmonology%20%2810%29/verification/REPORT.md) |
| Rheumatology | [Dev Sharma](../../Rheumatology%20%2810%29/microsite-rheumatology-6-male/index.html) | [Report and ten previews](../../Rheumatology%20%2810%29/verification/REPORT.md) |
| Surgical Oncology | [Siddharth Sharma](../../Surgical%20Oncology%20%2810%29/microsite-surgical-oncology-6-male/index.html) | [Report and ten previews](../../Surgical%20Oncology%20%2810%29/verification/REPORT.md) |
| Vascular Surgery | [Naina Marathe](../../Vascular%20Surgery%20%2810%29/microsite-vascular-surgery-10-female/index.html) | [Report and ten previews](../../Vascular%20Surgery%20%2810%29/verification/REPORT.md) |

## FAQ, gallery and rounded surfaces

Local Chrome opened all 210 parameterized homepages with synthetic doctor records. Each homepage passed FAQ activation by click, Enter and Space, answer visibility and accessible state checks. Each gallery opened the first and last supplied images, navigated with arrow keys and on-screen controls, closed with Escape and the close button, and restored focus to its opening thumbnail. Every image opened in the lightbox decoded successfully. The interaction runs recorded zero page errors or local 404 responses.

Eight data fixtures exercised 5,440 combinations of page and doctor data, including the home, legal and available Myth Busters templates. Tests covered default records, a single section, missing and empty records, incomplete answers and unexpanded image fields. The checks compared section visibility, record order, literal text and footer shortcuts. Eighteen additional browser trips followed actual secondary-page footer links and confirmed that their destination headings cleared the sticky header.

All 2,520 gallery layouts with four through seven images passed at widths of 375, 768 and 1,440 pixels. Thumbnails kept equal sizes and incomplete rows stayed centered. The same viewport checks on every populated homepage confirmed rounded portrait frames, cards and panels, full-width hero backgrounds and no horizontal overflow. Source and template styles and gallery scripts were compared for all 210 pairs.

These checks used the repository templates, local assets and fixture records. Public doctor assignments and production-rendered responses were outside this run.
