# DigiDr Gastroenterology Myth Busters

Content research date: 29 November 2026.

Status: source checked educational draft for review by the publishing gastroenterologist. No clinician approval or endorsement is claimed. The 11 topics are an editorial selection based on everyday relevance, consequences of misunderstanding and visual teaching value. No survey results, prevalence ranking, community vote totals or popularity scores have been invented.

## Content and interface contract

The complete patient copy is in `src/myths.json`. All 11 myth headlines are declarative statements. Each is paired with a corrective headline, a short explanation, a practical takeaway and direct source links. Upvoting means the topic is worth exploring, not that the claim is true.

Keep every `careNote` visible before and after answer reveal. In particular, bleeding and chest pain guidance must not depend on completing a game, saving a myth or waiting for a doctor reply. The care messages explain warning signs; the component does not diagnose a visitor.

## Editorial evidence map

### 01. Spicy food is the main cause of stomach ulcers.

H. pylori and NSAID use are common causes. Food can aggravate symptoms without causing the usual ulcer process. Do not equate ordinary emotional stress with severe physiological stress during critical illness; stress related mucosal injury is a different context. Preserve the instruction not to stop prescribed aspirin or other medicines independently.

Sources: [NIDDK · Peptic ulcer symptoms and causes](https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/symptoms-causes); [MedlinePlus · Peptic ulcer](https://medlineplus.gov/pepticulcer.html).

### 02. Frequent acidity is harmless as long as antacids stop the burning.

Antacid relief is symptom relief, not a diagnostic clearance. Avoid implying every episode leads to cancer or that prescribed acid suppression is harmful. Recurrent symptoms warrant review. The separate chest pain safety message must be visible before reveal, with no requirement to complete a quiz.

Sources: [NIDDK · Reflux and GERD complications](https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/definition-facts); [NIDDK · Treatment for reflux and GERD](https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/treatment); [NHS · Chest pain](https://www.nhs.uk/symptoms/chest-pain/).

### 03. Blood in my stool is just piles. I can ignore it.

Piles and fissures are possible explanations, not diagnoses that can be confirmed from appearance alone. Other causes include inflammation, ulcers, polyps and cancer. Heavy bleeding, black tarry stool, vomiting blood or associated faintness needs urgent help; smaller rectal bleeding still warrants clinical advice.

Sources: [NIDDK · Gastrointestinal bleeding symptoms and causes](https://www.niddk.nih.gov/health-information/digestive-diseases/gastrointestinal-bleeding/symptoms-causes); [MedlinePlus · Gastrointestinal bleeding](https://medlineplus.gov/ency/article/003133.htm).

### 04. I never drink alcohol, so I cannot have fatty liver.

The patient copy uses MASLD and plain language fatty liver. MASLD means metabolic dysfunction associated steatotic liver disease. The NIDDK page retains NAFLD in its title and also identifies MASLD. Avoid implying all fatty liver progresses to cirrhosis or that alcohol abstinence alone excludes liver disease. No treatment targets or weight based assumptions are supplied.

Sources: [NIDDK · Fatty liver disease and MASLD](https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/definition-facts); [NIH · Metabolic dysfunction associated steatotic liver disease](https://health.nih.gov/health-topics-a-z/masld).

### 05. I only need bowel cancer screening when symptoms appear.

Screening is intended for people without symptoms. Starting age, modality and frequency should follow risk assessment and local guidance. The American source is not used to impose a universal US age threshold on an Indian microsite. Symptoms call for diagnostic assessment irrespective of screening eligibility.

Sources: [American College of Gastroenterology · Colorectal cancer](https://gi.org/topics/colorectal-cancer/); [NIDDK · Colonoscopy](https://www.niddk.nih.gov/health-information/diagnostic-tests/colonoscopy).

### 06. Stopping gluten before coeliac tests makes no difference.

Removing gluten can affect usual coeliac blood tests and biopsy. Genetic testing has a different role. Do not instruct a visitor to restart gluten or undertake an unsupervised challenge. A clinician should plan testing for someone who already restricts gluten.

Sources: [NIDDK · Diagnosis of coeliac disease](https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/diagnosis); [AGA GI Patient Center · Coeliac disease](https://patient.gastro.org/celiac-disease/).

### 07. IBS is all in the mind.

IBS has real symptoms and altered gut and brain interaction despite lack of visible structural damage on routine testing. This does not mean every unexplained symptom is IBS. Distinguish IBS from IBD and preserve assessment for new bleeding, unexplained weight loss or changed symptoms.

Sources: [NIDDK · Irritable bowel syndrome](https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/definition-facts); [CDC · IBS and inflammatory bowel disease](https://www.cdc.gov/inflammatory-bowel-disease/about/myths.html).

### 08. One probiotic can fix every gut problem.

Evidence is specific to a strain or combination and a clinical indication. Avoid claiming that all probiotics work, none work, or that bigger organism counts establish benefit. The AGA patient page was retrieved, but a later fetch returned503; the AGA guideline and NIH ODS fact sheet provide additional primary authority.

Sources: [AGA GI Patient Center · Probiotics](https://patient.gastro.org/probiotics/); [American Gastroenterological Association · Probiotic guideline](https://gastro.org/clinical-guidance/role-of-probiotics-in-the-management-of-gastrointestinal-disorders/); [NIH Office of Dietary Supplements · Probiotics](https://ods.od.nih.gov/factsheets/Probiotics-HealthProfessional/).

### 09. A colon cleanse flushes out toxins and resets my gut.

The myth concerns elective detox products and colon cleansing. Do not extend it to bowel preparation prescribed for a procedure or medically indicated treatment. The source does not establish a routine detox benefit and discusses potentially serious harms.

Sources: [NCCIH · Detoxes and cleanses](https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know); [NIDDK · Colonoscopy preparation](https://www.niddk.nih.gov/health-information/diagnostic-tests/colonoscopy).

### 10. Missing one day on the toilet means toxins are building up.

Normal stool frequency varies. Constipation assessment includes consistency, discomfort, difficulty and change from usual patterns, rather than a single missed day. Do not dismiss persistent changes, bleeding, severe pain or other warning signs as normal variation.

Sources: [NIDDK · Definition and facts for constipation](https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/definition-facts); [NIDDK · Constipation symptoms and causes](https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/symptoms-causes); [NCCIH · Detoxes and cleanses](https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know).

### 11. Every bout of diarrhoea needs antibiotics.

Antibiotics do not treat viral gastroenteritis and are reserved for selected indications. Do not imply every bacterial diarrhoea needs antibiotics or that antibiotics are never appropriate. Hydration advice is general; persistent or severe symptoms and young children need appropriate clinical assessment.

Sources: [NIDDK · Treatment of diarrhoea](https://www.niddk.nih.gov/health-information/digestive-diseases/diarrhea/treatment); [NIDDK · Treatment of viral gastroenteritis](https://www.niddk.nih.gov/health-information/digestive-diseases/viral-gastroenteritis/treatment); [NIDDK · Viral gastroenteritis symptoms and dehydration](https://www.niddk.nih.gov/health-information/digestive-diseases/viral-gastroenteritis/symptoms-causes).

## Review before patient release

1. Confirm the clinical wording and locally appropriate urgent care routing with the publishing gastroenterologist. The chest pain guidance uses a generic emergency instruction rather than a country specific number.
2. Preserve the distinction between symptom education and diagnosis. In particular, do not present rectal bleeding as automatically cancer, recurring heartburn as automatically Barrett’s oesophagus, or a missing daily stool as a medical problem.
3. Keep the media schematic and avoid animations that falsely show a colon cleanse washing away toxins, probiotics curing every condition or spicy food burning an ulcer into the stomach.
4. Keep medication changes under clinician guidance. The copy does not encourage stopping prescribed aspirin, changing reflux medication or self prescribing antibiotics.
5. Adapt screening decisions to the clinic’s population and local practice; do not copy US screening age recommendations into the patient cards without local review.
6. Recheck the medical sources and publication wording when the clinical content is revised. The brief explanations are intended to start a useful conversation, not replace assessment.

## Retrieval notes

NIDDK, ACG, NCCIH and NHS content was verified through direct primary pages and indexed primary text. The ACG older patient URL redirects to `https://gi.org/topics/colorectal-cancer/`; the canonical destination is used in the JSON. The AGA probiotics page opened successfully once, then a subsequent find request returned503. Its strain specific claims were corroborated by the AGA clinical guideline and the NIH Office of Dietary Supplements fact sheet. This intermittent retrieval issue is not treated as proof of a broken patient link.

No patient information was used, no survey was conducted and no clinician was contacted for approval.
