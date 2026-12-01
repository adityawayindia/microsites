# DigiDr Ophthalmology Myth Busters

Content research date: 29 November 2026.

Status: source checked educational draft for clinical review. No ophthalmologist review or endorsement is claimed. The 11 topics are an editorial selection based on everyday relevance, potential consequences of misunderstanding, and visual teaching value. No patient survey, prevalence ranking, community vote count, or popularity score has been invented.

## Content contract

The complete patient copy is in `src/myths.json`. Every myth is a declarative statement. Each card pairs it with a corrective headline, a short explanation, a practical takeaway and direct source links. A vote means the topic is worth exploring; it does not mean the claim is true.

The user interface must show each `careNote` before the answer is revealed, as well as while reading the answer. In particular, urgent retinal symptoms must never require completing a game, submitting a form or waiting for a reply. General education and draft review status should remain visible in the component.

## Editorial selection and evidence map

| Card | Myth | Evidence and wording boundary |
| --- | --- | --- |
| 01 | Wearing glasses makes my eyes weaker. | Correcting focus does not weaken eyes. Do not imply ordinary glasses cure the underlying focusing error. [Johns Hopkins Medicine](https://www.hopkinsmedicine.org/news/articles/2026/06/childrens-eye-health-misconceptions); [AAPOS](https://aapos.org/glossary/glasses-for-children). |
| 02 | Blue light from my phone is permanently damaging my retina. | Restrict the correction to ordinary screen exposure. Do not imply all light exposure is safe or that symptoms should be ignored. [American Academy of Ophthalmology](https://www.aao.org/eye-health/diseases/digital-devices-your-eyes). |
| 03 | Eye exercises can erase my spectacle prescription. | Preserve the distinction between refractive error and specific coordination disorders such as convergence insufficiency. [American Academy of Ophthalmology](https://www.aao.org/eye-health/tips-prevention/common-eye-vision-myths-facts). |
| 04 | Glaucoma would warn me before it damaged my sight. | Common forms may be silent; some acute forms have urgent symptoms. Avoid equating all glaucoma with raised pressure. [National Eye Institute](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/glaucoma). |
| 05 | Eye drops can dissolve cataracts and save me from surgery. | Current patient guidance identifies surgery as the established removal treatment. Early practical aids do not remove the cataract, and diagnosis does not automatically mean immediate surgery. [National Eye Institute](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/cataracts). |
| 06 | I see perfectly, so diabetes cannot be damaging my eyes. | Early retinopathy may be symptomless. Screening frequency should follow the patient’s clinical plan rather than an invented universal interval. [National Eye Institute](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy). |
| 07 | If my contact lenses feel fine, sleeping in them is safe. | Include risk with prescribed overnight wear while preserving professional wearing instructions. [CDC prevention guidance](https://www.cdc.gov/contact-lenses/prevention/index.html); [CDC MMWR](https://www.cdc.gov/mmwr/volumes/67/wr/mm6732a2.htm). |
| 08 | New flashes and floaters are just ageing. They can wait. | Distinguish longstanding floaters from sudden new symptoms. Immediate assessment advice must be visible before reveal. [National Eye Institute](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/retinal-detachment). |
| 09 | Leftover steroid eye drops are a quick fix for any red eye. | Steroids can be appropriate when prescribed. Warn against self starting leftovers; never encourage abrupt changes to current prescribed treatment. [DailyMed prescribing information](https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=1474d1df-70b6-4b1e-86d1-3349aa6d42fb); [NHS](https://www.nhs.uk/medicines/dexamethasone-eye-drops/). |
| 10 | LASIK means I will never need glasses again. | Distinguish reduced dependence from a lifetime guarantee. Preserve ageing and reading vision limitations without presenting surgery as universally unsuitable. [FDA](https://www.fda.gov/medical-devices/lasik/what-are-risks-and-how-can-i-find-right-doctor-me); [American Academy of Ophthalmology](https://www.aao.org/eye-health/glasses-contacts/what-is-presbyopia). |
| 11 | Children naturally grow out of a lazy eye. | Use amblyopia accurately; it may occur with normal looking eyes. Early assessment matters, and treatment is individualized. Avoid a rigid age cutoff or a promise of cure. [AAPOS](https://aapos.org/glossary/amblyopia). |

## Clinical review points before patient release

1. Confirm the plain language description and care advice with the publishing ophthalmologist, including locally appropriate urgent eye care routing.
2. Preserve the immediate care message for new flashes, sudden increased floaters or a curtain over vision. This is symptom education, not an automated diagnosis.
3. Keep illustrations schematic. Do not depict screen blue light burning a retina, drops dissolving a cataract, or exercise erasing a prescription, even before reveal, because the artwork could reinforce the false claim.
4. Do not label this set “the most popular” until real voting or documented survey results justify the statement. Card positions are editorial sequence only.
5. Recheck medical claims and source links when publishing or revising. The AAO digital devices and myths pages were available through indexed primary page text; direct fetching returned 403 in this environment. That is recorded as a retrieval limitation, not evidence of a broken public link.

## Source retrieval notes

NEI glaucoma and cataracts pages state updates dated 19 August 2026. The Johns Hopkins article is dated 5 June 2026. CDC preventive contact lens guidance is dated 27 May 2025. The older CDC MMWR report is used only for the established link between sleeping in lenses and infection, not as a current prevalence survey. The drug label supports the steroid safety mechanism; no dosing advice is supplied. Numerical risk ratios and prevalence claims are deliberately absent from the patient cards.
