# Profile fallback verification

Checked 1,245 local microsite versions on 7 December 2026, including 634 parameterized versions and 611 standalone versions. The inventory includes the live and Rays Medical copies.

| Area | Checks |
|---|---|
| Qualifications and registration | Rendered missing and populated records, qualification alone, institute alone, a blank registration number with the publication flag enabled, and a supplied registration number with the flag disabled. |
| Hero statistics | Checked four-digit practising years, missing values and the one-mode loading state. Tested the four Online and Offline combinations through the existing appointment availability handler using fixture responses. |
| Contact | Checked missing clinic details, street alone, city fallback, independently missing phone and email, and populated contacts. |
| FAQs and gallery | Checked absent and incomplete records, populated lists, preserved order, initial FAQ expansion, and opening the second question. Verified empty sections and links are absent, including on a secondary page for each parameterized site. |
| Layout | Checked visibility on every parameterized version at 375 and 1,440 CSS pixels with missing and populated records. Checked the consultation value stays within the viewport. |
| Standalone sites | Loaded all 611 standalone home pages and checked the displayed practising year and consultation mode values. |

The checks used local Chromium, each site's own HTML and JavaScript, and controlled doctor data and booking responses. They did not submit appointments or publish changes.
