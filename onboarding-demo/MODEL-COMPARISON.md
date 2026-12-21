# Qwen2.5 comparison for DigiDr onboarding

Tested 18 December 2026 on Windows 11 Pro, Intel Core i3-1115G4 (2 cores, 4 threads), 20 GB installed memory, Intel UHD integrated graphics. Both models ran locally on CPU with llama.cpp b13435, Q4_K_M weights, three inference threads, an 8,192-token context and temperature zero. The demo now uses only the 1.5B model. The 7B results below are historical.

## Follow-up on 1.5B form validation

The demo now uses stricter checks on AI suggestions. In a repeat run on the three fictional profiles below, both versions of the validation code received the same 1.5B responses. The raw model matched 27 of 37 expected fields. The previous form matched 36 of 37 and filled two unexpected fields. The updated form matched 37 of 37 and filled no unexpected fields, excluding the default country code.

The change affected the sparse profile. The clinic name now excludes the trailing city, BDS stays in qualifications and “Gujarati” no longer supplies a state. These examples guided the changes, so the result is a regression check on known inputs. Accuracy on unseen documents remains unmeasured.

No model, prompt or inference count changed. In Chrome, the median time to merge an AI response rose by less than 0.01 ms per profile in each case, measured over five batches of 500 merges after warm-up. The supplied Word file took 25 seconds and produced the same onboarding draft as before. Run `node --test validation.test.mjs` in the demo folder to check additional edge cases without running the model.

## Original field comparison before the validation update

| Fictional profile | 1.5B raw | 7B raw | 1.5B after cleanup | 7B after cleanup | 1.5B time | 7B time |
|---|---:|---:|---:|---:|---:|---:|
| Narrative with contact details | 11/15 | 12/15 | 15/15 | 14/15 | 21 s | 72 s |
| Education, registration and opening dates | 12/15 | 12/15 | 15/15 | 15/15 | 20 s | 66 s |
| Short profile without registration data | 4/7 | 6/7 | 6/7 | 7/7 | 11 s | 47 s |
| **Total** | **27/37** | **30/37** | **36/37** | **36/37** | **52 s** | **185 s** |

The 7B model produced fewer extra values in fields that were meant to stay empty. Across all three inputs, 1.5B proposed 16 such values and 7B proposed 4. These counts include misplaced or inferred facts. They are tracked separately from the 37 expected values. Both models made unsupported experience claims, so the evidence checks remain important.

- On the narrative, 7B put Rajasthan in the district field and left the state empty. The form rejected the district. The separate postal lookup was excluded from scoring.
- On the mixed-date profile, both identified the 2012 registration year and used the appointments phone. Both proposed unsupported experience values that the app rejected.
- On the sparse profile, 1.5B used the clinic opening year as the registration year. The app rejected it. The 1.5B result still included Surat in the clinic name, repeated BDS as a subspecialty and populated an unstated state. The 7B result kept the clinic name separate and had no extra profile fields after cleanup.

### How the scores were calculated

Each model received the same three fictional text inputs through the demo's document filtering and extraction API. The expected values were specified before running the comparison. The raw score counts matches in the API response. The cleanup score uses the demo’s basic parser and evidence checks after merging model suggestions. It excludes postal lookup, automatic experience calculation, gender suggestions, manual review and the default telephone country code. The test isolates text extraction and does not measure OCR.

Each expected field counted once. Matching ignored case, spaces, periods, commas, hyphens and the word “and” between languages. The parameter requires a name without “Dr.”, so both models lost three raw matches for including the title. Empty placeholders were ignored for extra-field counts. Each timing is a single observation including the local request. Startup state, memory pressure and concurrent activity can affect speed. The sample is too small to estimate accuracy on other documents.

## Supplied Word file

The extraction request completed in 25 seconds on 1.5B and 100 seconds on 7B. The serialized onboarding drafts had the same SHA-256 fingerprint prefix, including the imported About and six FAQs. The basic importer already populated the fields, and neither model added a field. This confirms agreement on this file. It does not independently verify the doctor's details.

## Current configuration

The demo uses 1.5B for faster imports and lower storage requirements. In this test it produced the same final data on the supplied Word file four times faster. Clearing **Local AI extraction** also disables automatic About and FAQ drafting.

During testing the 7B process used about 7.6 GiB of RAM in one measurement with about 3.2 GiB still available to Windows.

## About and FAQs

For both models the app received the same verified facts for a fictional dermatologist. The supplied details were the name Kavya Rao, specialty Dermatologist, degree MBBS, school Valley Medical College, clinic Clear Skin Clinic, city Pune, and languages Marathi and English.

**1.5B About, 5 seconds**

> Dr. Kavya Rao is a dermatologist based at Clear Skin Clinic in Pune.

**7B About, 18 seconds**

> Dr. Kavya Rao is a Dermatologist at Clear Skin Clinic in Pune. Consultations are available in Marathi and English.

Both omitted experience as required. The 7B version included the languages. Neither included the degree or college.

Both returned six FAQs covering the same topics after the app’s checks. The app can replace an unsupported pair with its reference text, so this measures the output a user sees. The 1.5B run took 20 seconds and the 7B run took 73 seconds. The 7B wording was more direct on visit preparation. Both used the awkward phrase “specialty is Dermatologist”.

| Model | Example answer about what to bring |
|---|---|
| 1.5B | If available, bring dated photos of skin changes and a list of products used for Dr. Kavya Rao to review. |
| 7B | Bring dated photos of skin changes and a list of products used, if available. |

## Fictional test inputs

### Narrative

```text
Welcome to the practice of Dr. Nisha Verma, a cardiologist caring for families at Lotus Heart Centre in Jaipur, Rajasthan. Her MBBS was earned at Sunrise Medical College. The Rajasthan Medical Council registered her in 2013 under number RJ-46217. Patients can call 98765 43210 for appointments or email care@example.org. The centre is located at 42 Garden Lane, Jaipur 302001. Consultations offered in Hindi and English.
```

Expected values

```json
{
  "full_name": "Nisha Verma",
  "speciality": "Cardiologist",
  "clinicname": "Lotus Heart Centre",
  "awards": "MBBS",
  "education": "Sunrise Medical College",
  "phone": "9876543210",
  "email": "care@example.org",
  "regyear": "2013",
  "mci": "RJ-46217",
  "city": "Jaipur",
  "state": "Rajasthan",
  "pincode": "302001",
  "languages": "Hindi and English",
  "address": "42 Garden Lane",
  "council": "Rajasthan Medical Council"
}
```

### Mixed dates

```text
CLEAR SKIN CLINIC | Pune, Maharashtra 411004
Patient appointments: 91234 56780. Email: desk@example.org.
WhatsApp only: 99887 76655.
Dr. Kavya Rao | Dermatologist
Studied MBBS at Valley Medical College in 2009.
Maharashtra Medical Council registered the doctor in 2012 (registration number MMC-48126).
The clinic on 16 Park Road opened in 2018.
Speaks Marathi and English.
```

Expected values

```json
{
  "full_name": "Kavya Rao",
  "speciality": "Dermatologist",
  "clinicname": "Clear Skin Clinic",
  "city": "Pune",
  "state": "Maharashtra",
  "pincode": "411004",
  "phone": "9123456780",
  "email": "desk@example.org",
  "regyear": "2012",
  "mci": "MMC-48126",
  "council": "Maharashtra Medical Council",
  "awards": "MBBS",
  "education": "Valley Medical College",
  "address": "16 Park Road",
  "languages": "Marathi and English"
}
```

### Sparse

```text
For appointments, please write to visits@example.org.
Dr. Dev Shah, BDS
Dentist at Maple Dental Studio, Surat.
Clinic opened in 2019. No registration details are listed.
Consultations in Gujarati and Hindi.
```

Expected values

```json
{
  "full_name": "Dev Shah",
  "speciality": "Dentist",
  "awards": "BDS",
  "clinicname": "Maple Dental Studio",
  "city": "Surat",
  "email": "visits@example.org",
  "languages": "Gujarati and Hindi"
}
```
