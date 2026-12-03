# Analytics inventory

3 December 2026. Static declarative hooks and literal trackEvent calls. This inventory does not enumerate dynamically constructed calls. Only the observed callbacks below are marked as fired; see browser-interactions.json.

| Event | Trigger | Found in code | Fired at runtime | Notes |
|---|---|---|---|---|
| book_appointment_click | Booking button | index.html:61, index.html:158, index.html:395 | yes, test sinks | GA4 and Clarity callbacks asserted |
| clinic_visit_tab_click | Existing named control / event bridge | index.html:543, myth-busters.html:131 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| consent_modal_open | Consent dialog open | script/index.js:496 | yes, test sinks | GA4 and Clarity callbacks asserted |
| consent_scrolled_to_bottom | Existing named control / event bridge | script/index.js:467 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| email_click | Existing named control / event bridge | index.html:393 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| event_name | Existing named control / event bridge | script/analytics.js:3 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| footer_nav_link_click | Existing named control / event bridge | index.html:798, index.html:799, index.html:800 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| footer_social_link_click | Existing named control / event bridge | index.html:735, index.html:742, index.html:749 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| hero_social_link_click | Existing named control / event bridge | index.html:192, index.html:199, index.html:206 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_card_click | Existing named control / event bridge | index.html:847 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_navigate | Existing named control / event bridge | script/analytics.js:38 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_reveal | Existing named control / event bridge | script/analytics.js:41 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_submission | Existing named control / event bridge | script/analytics.js:47 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_vote | Existing named control / event bridge | script/analytics.js:44 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| nav_link_click | Existing named control / event bridge | index.html:52, index.html:53, index.html:54 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| online_consult_tab_click | Existing named control / event bridge | index.html:544, myth-busters.html:132 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| phone_number_click | Existing named control / event bridge | index.html:84, index.html:391, myth-busters.html:82 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| profile_share_click | Existing named control / event bridge | index.html:78, myth-busters.html:76 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| read_more_click | Existing named control / event bridge | index.html:263 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| research_publication_click | Existing named control / event bridge | index.html:428 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| upload_report_click | Existing named control / event bridge | index.html:642, myth-busters.html:230 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| whatsapp_contact_click | Existing named control / event bridge | index.html:93, myth-busters.html:91 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| youtube_channel_click | Existing named control / event bridge | index.html:446 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| youtube_video_click | Existing named control / event bridge | index.html:463 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
