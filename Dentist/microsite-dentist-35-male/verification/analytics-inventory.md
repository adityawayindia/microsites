# Analytics inventory

3 December 2026. Static declarative hooks and literal trackEvent calls. This inventory does not enumerate dynamically constructed calls. Only the observed callbacks below are marked as fired; see browser-interactions.json.

| Event | Trigger | Found in code | Fired at runtime | Notes |
|---|---|---|---|---|
| book_appointment_click | Booking button | index.html:60, index.html:140, index.html:349 | yes, test sinks | GA4 and Clarity callbacks asserted |
| clinic_visit_tab_click | Existing named control / event bridge | index.html:407, myth-busters.html:118 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| consent_modal_open | Consent dialog open | script/index.js:457 | yes, test sinks | GA4 and Clarity callbacks asserted |
| consent_scrolled_to_bottom | Existing named control / event bridge | script/index.js:428 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| event_name | Existing named control / event bridge | script/analytics.js:3 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| footer_nav_link_click | Existing named control / event bridge | index.html:640, index.html:641, index.html:642 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_card_click | Existing named control / event bridge | index.html:693 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_navigate | Existing named control / event bridge | script/analytics.js:38 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_reveal | Existing named control / event bridge | script/analytics.js:41 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_submission | Existing named control / event bridge | script/analytics.js:47 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| myth_busters_vote | Existing named control / event bridge | script/analytics.js:44 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| nav_link_click | Existing named control / event bridge | index.html:52, index.html:53, index.html:55 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| online_consult_tab_click | Existing named control / event bridge | index.html:408, myth-busters.html:119 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| phone_number_click | Existing named control / event bridge | index.html:83, index.html:345, myth-busters.html:81 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| profile_share_click | Existing named control / event bridge | index.html:77, myth-busters.html:75 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| read_more_click | Existing named control / event bridge | index.html:221 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
| upload_report_click | Existing named control / event bridge | index.html:506, myth-busters.html:217 | unverified | Retained reference hook; full S2/S3 runtime comparison not completed |
