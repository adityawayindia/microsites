# 40 · Wild rose · Dr. Neha Kapoor

This fictional Homeopathy practice helps patients prepare for a visit. The focus is “Keeping a symptom diary”. The image at [Unsplash](https://unsplash.com/photos/a-pink-rose-with-a-bud-on-a-white-background-PLDErZjLZJE) provides a quiet backdrop. Playfair Display distinguishes the name from the profile details in Nunito Sans. The ink colour is derived from #782446. #ffd7dc softens the reading surfaces and #4d5085 picks out actions. A glass frame and a pointer-responsive glass detail give the portrait depth. On phones, the name leads into the portrait, the facts and actions stack, and the modes have their own row.

Viewed 23 December 2026, desktop and phone. [Stripe Press](https://stripe.press/) informed the separation of large titles from compact data. [Apple](https://www.apple.com/os/ios/) informed the layered objects and generous negative space. [Aman](https://www.aman.com/) informed the persistent reservation action. The captures are in ../ref-{0,1,2}-{1440,375}.jpg.

## Composition compared with Homeopathy 39

T denotes title, P portrait, I facts, B booking, S statistics, L social. Spaces separate rows. The frame uses 50% 35% 50% 35% / 40% 50% 40% 50%.

| Area | Previous | This practice |
|---|---|---|
| Hero | PTT PIS PBS PLL | TTP ISP ISP BBP LLP |
| Biography | room heading / room lead / story story | heading lead / story room |
| Services | wide index with horizontal entries | editorial spread with a narrow title block |
| Contact | a dark heading with a single address strip | stacked directory beside a booking column |

These are the design decisions. See the browser evidence for the rendered result.


## Local verification

The rose portrait and the slim facts column share the right side. The reading guide and the numbered services have separate visual rhythms.

The standalone profile is an example. No real clinic or booking credential was supplied. Only the interaction test injects a doctor ID into the standalone page. The template uses synthetic Mustache records. The browser used CDN files, with an in-memory response cache. Google Cloud asset URLs resolved to the corresponding local files. DigiDr, Facebook embeds, YouTube playback and analytics requests were intercepted. No live appointment was made. The initial board predates the final spacing and image refinements. Linked page captures take precedence.

| Item | Status | Evidence | Fix applied |
|---|---|---|---|
| D1 · Research and design | PASS | [Brief and references](design.md) |  |
| D2 · Composition | PASS | [Initial visual board](review.jpg) · The rose portrait and the slim facts column share the right side. The reading guide and the numbered services have separate visual rhythms. |  |
| D3 · Finish in reviewed sections | PASS | [Sections](finish.jpg) · The narrow services introduction used to stretch through three rows. A rose engraving now ends that introduction above the bottom of the list. The numbered guide stays separate from the tinted contact surface. | Repositioned the desktop rail, reserved space beside phone actions, repaired the photographic background URL, strengthened guide text contrast, removed inactive Research shortcuts and inset rotated gallery items. |
| D4 · Profile and preparation guide | PASS | [Comparison](review-final.jpg) · The rose portrait and the slim facts column share the right side. The reading guide and the numbered services have separate visual rhythms. The illustrated panel separates preparation from clinical services and directs attention to keeping a symptom diary. |  |
| D5 · Phone and tablet samples | PASS | [Six-width comparison](all-widths.jpg) · [Dialog comparison](review-final.jpg) · [Mobile](param/portrait-375.jpg) · [Tablet](param/portrait-768.jpg) | Kept the guide markers alongside the text and reviewed the mobile reading order. |
| D6 · Identity with example records | PASS | [Paired sections, legal headings and Myth Busters](review-final.jpg) · [Full pages](#captures-and-computed-observations) | Repeated the practice illustration and palette on secondary pages. |
| D6 · Production record and exhaustive manual pass | UNVERIFIED | The examples use synthetic records. See the scope notes below. |  |
| 44 · Colour tokens | PASS | Brand / white 9.82∶1, Accent / white 7.5∶1, Brand / light 8.35∶1, Ink / light 13.4∶1, Link / light 6.95∶1 | Guide text uses white on a dark backing. |
| source · Menu retest | PASS | [Keyboard and anchor retest](source/deep.json) | Original menu timeout. The repeated check opened and followed the menu link. |
| source · 1–2 · Profile and navigation | PASS | index.html∶97, index.html∶124, [menu](source/menu.jpg) | Shared QR Studio and a viewport-fixed rail |
| source · 3–6 · Profile fields | PASS | index.html∶195, index.html∶213 |  |
| source · 7–8 · About and Services | PASS | index.html∶263, index.html∶308 |  |
| source · 9 · Facebook fixture | PASS | index.html∶364 · [five posts](source/facebook.jpg) |  |
| source · 10–12 · Visit preparation and contact | PASS | index.html∶371 · Keeping a symptom diary · index.html∶384 |  |
| source · 13–14 · Gallery and FAQ | PASS | index.html∶492, index.html∶527 · [lightbox](source/lightbox.jpg) |  |
| source · 15–25 · Appointment flow | PASS | index.html∶584, script/index.js∶1282 · [online](source/confirmation-online.jpg) · [clinic](source/confirmation-offline.jpg) · fixture only |  |
| source · 26–29 · Footer and visits | PASS | index.html∶717, script/index.js∶1376 |  |
| source · 30–33 · Chatbot | PASS | script/chatbot.js∶75 · [reply](source/chat.jpg) and [landscape](source/chat-landscape.jpg) |  |
| source · 34–35 · Legal shell | PASS | privacy-policy.html∶59 · terms-of-service.html∶59 |  |
| source · 36–39 · Structure and SEO | PASS | Homeopathy (27)/microsite-homeopathy-40-female/ · index.html∶27 |  |
| source · 40–42 · Content hygiene | PASS | index.html∶263 · index.html∶204 |  |
| source · 43–49 · Text size sample | PASS | styles/type-scale.css∶3 · see computed sizes below |  |
| source · 50–53 · Widths, fonts and assets | PASS | index.html∶48 · index.html∶49 · [source requests](source/results.json) |  |
| source · 54–57 · Browser and SEO sample | PASS | Chrome 159.0.8154.113 ·  |  |
| source · 58–59 · Folder | PASS | Homeopathy (27)/microsite-homeopathy-40-female/ |  |
| source · V · Myth Busters | PASS | index.html∶805 · myth-busters.html∶142 · [answer](source/myth-revealed.jpg) |  |
| source · Analytics hooks | PASS | index.html∶14, script/analytics.js∶7 · delivery intercepted |  |
| source · Responsive fit | PASS | [Browser checks](source/results.json) · [Width sweep](source/fit.json) |  |
| source · MB6 · Embedded title and controls | PASS | [320px](source/myth-busters-320.jpg) · [Widget measurements](source/myth-fit.json) · 32px after the title at 320px | Removed the second outer gutter on narrow screens. |
| source · QR2 · Keyboard and QR Studio | PASS | [Browser](source/views.json) · [Focused QR](source/rail-focused.jpg) · [Desktop](source/qr-1440.jpg) · [Tablet](source/qr-768.jpg) · [Phone](source/qr.jpg) | Checked focus placement and loaded controls after Enter. Used Escape to close the dialog at each width. |
| source · QR2 · Automatic invitation and booking visibility | PASS | [Invitation bounds and interaction](source/rail.json) | In crowded layouts the scan animation stays within the rail. The focused preview uses a short label when shifted to clear a button. The Call action now includes its visible text in its accessible name. |
| param · 1–2 · Profile and navigation | PASS | index.html∶104, index.html∶131, [menu](param/menu.jpg) | Shared QR Studio and a viewport-fixed rail |
| param · 3–6 · Profile fields | PASS | index.html∶199, index.html∶219 |  |
| param · 7–8 · About and Services | PASS | index.html∶269, index.html∶314 |  |
| param · 9 · Facebook fixture | PASS | index.html∶347 · [five posts](param/facebook.jpg) |  |
| param · 10–12 · Visit preparation and contact | PASS | index.html∶354 · Keeping a symptom diary · index.html∶367 |  |
| param · 13–14 · Gallery and FAQ | PASS | index.html∶489, index.html∶520 · [lightbox](param/lightbox.jpg) |  |
| param · 15–25 · Appointment flow | PASS | index.html∶550, script/index.js∶1282 · [online](param/confirmation-online.jpg) · [clinic](param/confirmation-offline.jpg) · fixture only |  |
| param · 26–29 · Footer and visits | PASS | index.html∶683, script/index.js∶1376 |  |
| param · 30–33 · Chatbot | PASS | script/chatbot.js∶75 · [reply](param/chat.jpg) and [landscape](param/chat-landscape.jpg) |  |
| param · 34–35 · Legal shell | PASS | privacy-policy.html∶66 · terms-of-service.html∶66 |  |
| param · 36–39 · Structure and SEO | PASS | Homeopathy (27)/microsite-homeopathy-40-female-param/ · index.html∶34 |  |
| param · 40–42 · Content hygiene | PASS | index.html∶269 · index.html∶208 |  |
| param · 43–49 · Text size sample | PASS | styles/type-scale.css∶3 · see computed sizes below |  |
| param · 50–53 · Widths, fonts and assets | PASS | index.html∶55 · index.html∶56 · [param requests](param/results.json) |  |
| param · 54–57 · Browser and SEO sample | PASS | Chrome 159.0.8154.113 ·  |  |
| param · 58–59 · Folder | PASS | Homeopathy (27)/microsite-homeopathy-40-female-param/ |  |
| param · V · Myth Busters | PASS | index.html∶771 · myth-busters.html∶149 · [answer](param/myth-revealed.jpg) |  |
| param · Analytics hooks | PASS | index.html∶14, script/analytics.js∶7 · delivery intercepted |  |
| param · Responsive fit | PASS | [Browser checks](param/results.json) · [Width sweep](param/fit.json) |  |
| param · MB6 · Embedded title and controls | PASS | [320px](param/myth-busters-320.jpg) · [Widget measurements](param/myth-fit.json) · 32px after the title at 320px | Removed the second outer gutter on narrow screens. |
| param · QR2 · Keyboard and QR Studio | PASS | [Browser](param/views.json) · [Focused QR](param/rail-focused.jpg) · [Desktop](param/qr-1440.jpg) · [Tablet](param/qr-768.jpg) · [Phone](param/qr.jpg) | Checked focus placement and loaded controls after Enter. Used Escape to close the dialog at each width. |
| param · QR2 · Automatic invitation and booking visibility | PASS | [Invitation bounds and interaction](param/rail.json) | In crowded layouts the scan animation stays within the rail. The focused preview uses a short label when shifted to clear a button. The Call action now includes its visible text in its accessible name. |
| param · Template data and banners | PASS | index.html∶163 · index.html∶116 · index.html∶437 · index.html∶509 · [campaign](param/campaign.jpg) |  |
| source · A–N · Screen sizes and targets | PASS | [findings](source/findings.json) · 24 page and width combinations | Increased the skip link, mobile brand link and inline legal mail links to at least 44px. |
| source · HQR · Share, copy and disabled contacts | PASS | script/publications-videos.js:50 · [deep](source/deep.json) | Checked clipboard permission denial, Escape, cancellation and repeated activation with browser stubs. |
| source · QR · PNG size, decoding and local events | PASS | script/profile-qr.js:231 · [findings](source/findings.json) | Checked five sizes for both file paths. File handoff used a stub. |
| source · K, M · Reduced viewport | PASS | [tip-375](source/tip-375.jpg) · [form-resized](source/form-resized.jpg) · [chat-resized](source/chat-resized.jpg) · [chat-open-768](source/chat-open-768.jpg) · [chat-open-1440](source/chat-open-1440.jpg) | Reserved a bottom inset for chat. Checked invalid type, oversized PDF and accepted PDF. |
| source · N · Appendix wording | PASS | privacy-policy.html:74 · terms-of-service.html:73 · [Comparison](../wording.json) | Compared the title, introduction, date, headings, lists and body after field substitution. Contact card values are excluded. Fixed missing-field punctuation. |
| source · 44a · Rendered contrast samples | PASS | [survey](source/survey.json) · expanded rich-text test in the browser | Measured RGB at five locations along each text line on the rendered background. |
| source · S · Consent sequence | PASS | script/index.js:737 · [survey](source/survey.json) | Prevented resize of a hidden notice from emitting a read event. Repeated the scroll callback, dismissed with Escape, withdrew agreement and tested both modes. |
| source · T · Home axe scan | PASS | [findings](source/findings.json) · WCAG 2 A and AA tags | Aligned the chat and QR accessible names with the visible labels. |
| source · V · Interactive deck | PASS | index.html:822 · [survey](source/survey.json) | Exercised all four reveals, question validation, local save and delete, vote reversal, evidence and invitation. |
| param · A–N · Screen sizes and targets | PASS | [findings](param/findings.json) · 24 page and width combinations | Increased the skip link, mobile brand link and inline legal mail links to at least 44px. |
| param · HQR · Share, copy and disabled contacts | PASS | script/publications-videos.js:50 · [deep](param/deep.json) | Checked clipboard permission denial, Escape, cancellation and repeated activation with browser stubs. |
| param · QR · PNG size, decoding and local events | PASS | script/profile-qr.js:231 · [findings](param/findings.json) | Checked five sizes for both file paths. File handoff used a stub. |
| param · K, M · Reduced viewport | PASS | [tip-375](param/tip-375.jpg) · [form-resized](param/form-resized.jpg) · [chat-resized](param/chat-resized.jpg) · [chat-open-768](param/chat-open-768.jpg) · [chat-open-1440](param/chat-open-1440.jpg) | Reserved a bottom inset for chat. Checked invalid type, oversized PDF and accepted PDF. |
| param · N · Appendix wording | PASS | privacy-policy.html:81 · terms-of-service.html:80 · [Comparison](../wording.json) | Compared the title, introduction, date, headings, lists and body after field substitution. Contact card values are excluded. Fixed missing-field punctuation. |
| param · 44a · Rendered contrast samples | PASS | [survey](param/survey.json) · expanded rich-text test in the browser | Measured RGB at five locations along each text line on the rendered background. |
| param · S · Consent sequence | PASS | script/index.js:737 · [survey](param/survey.json) | Prevented resize of a hidden notice from emitting a read event. Repeated the scroll callback, dismissed with Escape, withdrew agreement and tested both modes. |
| param · T · Home axe scan | PASS | [findings](param/findings.json) · WCAG 2 A and AA tags | Aligned the chat and QR accessible names with the visible labels. |
| param · V · Interactive deck | PASS | index.html:788 · [survey](param/survey.json) | Exercised all four reveals, question validation, local save and delete, vote reversal, evidence and invitation. |

## Visual follow-up

The narrow services introduction used to stretch through three rows. A rose engraving now ends that introduction above the bottom of the list. The numbered guide stays separate from the tinted contact surface.

[Side-by-side verification](review-final.jpg) · [Section overview](finish.jpg)

The comparison shows standalone on the left and populated template on the right. Detail crops show the tooltip, resized chat and form, consent, success message, QR, gallery and menu. The original page captures provide full context.

### Keeping a symptom diary

This section answers “What should I prepare for the consultation?” The three prompts help the patient organise a history before a visit.

| Viewport | Guide composition | Source | Template |
|---|---|---|---|
| 1440 | A wide photograph and title sit to the left of three vertically aligned entries. | [465px tall](source/index-1440.jpg) | [465px tall](param/index-1440.jpg) |
| 768 | The introduction spans the reading column. Three markers sit beside the text. | [573px tall](source/index-768.jpg) | [573px tall](param/index-768.jpg) |
| 375 | The title wraps inside the photograph. The list keeps the numbers separate from the narrower text column. | [634px tall](source/index-375.jpg) | [634px tall](param/index-375.jpg) |

### Standalone

375px · 114 text nodes  /  768px · 114 text nodes  /  1440px · 119 text nodes

| Width | Section and role | Foreground RGB | Background RGB | Contrast |
|---|---|---|---|---|
| 375 | visit-guide / guide-title | 255, 255, 255 | 121, 102, 113 | 5.314∶1 |
| 375 | visit-guide / P | 255, 255, 255 | 115, 95, 106 | 5.876∶1 |
| 375 | home / SPAN | 255, 215, 220 | 123, 63, 89 | 5.934∶1 |

#### Event evidence

| Event | Trigger | Found in code | Fired locally | Notes |
|---|---|---|---|---|
| nav_link_click | Header links and Services shortcut | index.html:107 | Yes · 6 | Clarity calls · 6 |
| book_appointment_click | Booking trigger | index.html:116 | Yes · 3 | Clarity calls · 3 |
| hero_social_link_click | Enabled social links | — | No | Disabled in the example |
| read_more_click | Expand and collapse biography | index.html:282 | Yes · 2 | Clarity calls · 2 |
| phone_number_click | Phone link | index.html:135 | No | Disabled in the example |
| profile_share_click | Share and clipboard fallbacks | index.html:125 | Yes · 8 | Local tracking listener |
| profile_qr_click | QR launcher | script/profile-qr.js:43 | Yes · 1 | Local tracking listener |
| profile_qr_share | Share format picker | script/profile-qr.js:100 | Yes · 5 | Local tracking listener |
| profile_qr_download | Download format picker | script/profile-qr.js:104 | Yes · 5 | Local tracking listener |
| whatsapp_contact_click | Direct WhatsApp link | — | No | Disabled in the example |
| myth_busters_card_click | Floating invitation | index.html:822 | Yes · 1 | Clarity calls · 1 |
| myth_busters_source_click | Evidence link | script/myths-events.js:31 | Yes · 1 | Clarity calls · 1 |
| email_click | Contact email | index.html:409 | Yes · 1 | Clarity calls · 1 |
| clinic_visit_tab_click | Clinic tab | index.html:578 | Yes · 1 | Clarity calls · 1 |
| online_consult_tab_click | Online tab | index.html:579 | Yes · 2 | Clarity calls · 2 |
| upload_report_click | Upload control | index.html:650 | Yes · 1 | Clarity calls · 1 |
| footer_nav_link_click | Footer navigation | index.html:769 | Yes · 9 | Clarity calls · 9 |
| footer_social_link_click | Enabled footer social links | — | No | Disabled in the example |
| consent_checkbox_click | Trusted uncheck after agreement | script/index.js:574 | Yes · 1 | Clarity calls · 1 |
| consent_modal_open | Open consent | script/index.js:763 | Yes · 4 | Clarity calls · 4 |
| consent_scrolled_to_bottom | Reach end of notice | script/index.js:734 | Yes · 3 | Clarity calls · 3 |
| consent_agreed | I Agree | script/index.js:773 | Yes · 3 | Clarity calls · 3 |
| consent_dismissed | Escape | script/index.js:773 | Yes · 1 | Clarity calls · 1 |
| report_uploaded | Valid PDF selected | script/index.js:1026 | Yes · 1 | Clarity calls · 1 |
| booking_submitted | Successful appointment | script/index.js:1375 | Yes · 2 | Clarity calls · 2 |
| myth_busters_navigate | Change myth | script/myths-events.js:12 | Yes · 1 | Clarity calls · 1 |
| myth_busters_reveal | Reveal answer | script/myths-events.js:15 | Yes · 1 | Clarity calls · 1 |
| myth_busters_vote | Vote and remove vote | script/myths-events.js:18 | Yes · 2 | Clarity calls · 2 |
| myth_busters_submission | Save local question | script/myths-events.js:21 | Yes · 1 | Clarity calls · 1 |
| research_publication_click | Additional module | index.html:441 | Yes · 1 | Clarity calls · 1 |

[survey](source/survey.json) includes local GA4 and Clarity calls. [findings](source/findings.json) records the Share and QR listeners. Counts span repeated actions on several fixture pages. No production delivery is inferred.



### Rendered template

375px · 114 text nodes  /  768px · 114 text nodes  /  1440px · 119 text nodes

| Width | Section and role | Foreground RGB | Background RGB | Contrast |
|---|---|---|---|---|
| 375 | visit-guide / guide-title | 255, 255, 255 | 121, 103, 113 | 5.261∶1 |
| 375 | home / SPAN | 255, 215, 220 | 123, 63, 89 | 5.934∶1 |
| 375 | visit-guide / P | 255, 255, 255 | 110, 91, 101 | 6.274∶1 |

#### Event evidence

| Event | Trigger | Found in code | Fired locally | Notes |
|---|---|---|---|---|
| nav_link_click | Header links and Services shortcut | index.html:114 | Yes · 6 | Clarity calls · 6 |
| book_appointment_click | Booking trigger | index.html:123 | Yes · 3 | Clarity calls · 3 |
| hero_social_link_click | Enabled social links | index.html:236 | Yes · 8 | Clarity calls · 8 |
| read_more_click | Expand and collapse biography | index.html:288 | Yes · 2 | Clarity calls · 2 |
| phone_number_click | Phone link | index.html:142 | Yes · 2 | Clarity calls · 2 |
| profile_share_click | Share and clipboard fallbacks | index.html:132 | Yes · 8 | Local tracking listener |
| profile_qr_click | QR launcher | script/profile-qr.js:43 | Yes · 1 | Local tracking listener |
| profile_qr_share | Share format picker | script/profile-qr.js:100 | Yes · 5 | Local tracking listener |
| profile_qr_download | Download format picker | script/profile-qr.js:104 | Yes · 5 | Local tracking listener |
| whatsapp_contact_click | Direct WhatsApp link | index.html:143 | Yes · 1 | Clarity calls · 1 |
| myth_busters_card_click | Floating invitation | index.html:788 | Yes · 1 | Clarity calls · 1 |
| myth_busters_source_click | Evidence link | script/myths-events.js:31 | Yes · 1 | Clarity calls · 1 |
| email_click | Contact email | index.html:392 | Yes · 1 | Clarity calls · 1 |
| clinic_visit_tab_click | Clinic tab | index.html:544 | Yes · 1 | Clarity calls · 1 |
| online_consult_tab_click | Online tab | index.html:545 | Yes · 2 | Clarity calls · 2 |
| upload_report_click | Upload control | index.html:616 | Yes · 1 | Clarity calls · 1 |
| footer_nav_link_click | Footer navigation | index.html:735 | Yes · 9 | Clarity calls · 9 |
| footer_social_link_click | Enabled footer social links | index.html:698 | Yes · 8 | Clarity calls · 8 |
| consent_checkbox_click | Trusted uncheck after agreement | script/index.js:574 | Yes · 1 | Clarity calls · 1 |
| consent_modal_open | Open consent | script/index.js:763 | Yes · 4 | Clarity calls · 4 |
| consent_scrolled_to_bottom | Reach end of notice | script/index.js:734 | Yes · 3 | Clarity calls · 3 |
| consent_agreed | I Agree | script/index.js:773 | Yes · 3 | Clarity calls · 3 |
| consent_dismissed | Escape | script/index.js:773 | Yes · 1 | Clarity calls · 1 |
| report_uploaded | Valid PDF selected | script/index.js:1026 | Yes · 1 | Clarity calls · 1 |
| booking_submitted | Successful appointment | script/index.js:1375 | Yes · 2 | Clarity calls · 2 |
| myth_busters_navigate | Change myth | script/myths-events.js:12 | Yes · 1 | Clarity calls · 1 |
| myth_busters_reveal | Reveal answer | script/myths-events.js:15 | Yes · 1 | Clarity calls · 1 |
| myth_busters_vote | Vote and remove vote | script/myths-events.js:18 | Yes · 2 | Clarity calls · 2 |
| myth_busters_submission | Save local question | script/myths-events.js:21 | Yes · 1 | Clarity calls · 1 |
| research_publication_click | Additional module | index.html:426 | Yes · 1 | Clarity calls · 1 |

[survey](param/survey.json) includes local GA4 and Clarity calls. [findings](param/findings.json) records the Share and QR listeners. Counts span repeated actions on several fixture pages. No production delivery is inferred.



## Section order

source · home → about → services → visit-guide → contact-us → research-papers → heart-videos → gallery → faq → site-footer

param · home → about → services → visit-guide → contact-us → research-papers → heart-videos → gallery → faq → site-footer

No campaign or feed appears until enabled. Optional research, video, gallery and FAQ records are excluded from the empty fixture. See [empty desktop](param/empty-1440.jpg), [empty phone](param/empty-375.jpg) and [long record](param/long-320.jpg).

## Item 47 · Computed sizes in CSS pixels

The reference at 375px and 1440px is 37.62 and 61.56 for the name, 15.39 for reading text, 12.825 and 13.68 for the kicker, 19.665 and 20.52 for services, 26.505 and 32.49 for section headings, 17.955 and 19.665 for FAQ, 18.81 and 20.52 for the lede and 11.97 for the disclaimer. See [the role table](../../../AGENTS.md) and the linked measured data for additional roles.

| Variant | Width | Name | Facts | Kicker | Service | Prose | Heading | FAQ | Lede | Disclaimer |
|---|---|---|---|---|---|---|---|---|---|---|
| source | 320 | 37.62 | 15.39 | 12.825 | 19.665 | 15.39 | 26.505 | 17.955 | 18.81 | 11.97 |
| source | 375 | 37.62 | 15.39 | 12.825 | 19.665 | 15.39 | 26.505 | 17.955 | 18.81 | 11.97 |
| source | 768 | 47.0592 | 15.39 | 13.68 | 20.52 | 15.39 | 32.49 | 19.665 | 20.52 | 11.97 |
| source | 1024 | 53.6256 | 15.39 | 13.68 | 20.52 | 15.39 | 32.49 | 19.665 | 20.52 | 11.97 |
| source | 1440 | 61.56 | 15.39 | 13.68 | 20.52 | 15.39 | 32.49 | 19.665 | 20.52 | 11.97 |
| source | 1900 | 61.56 | 15.39 | 13.68 | 20.52 | 15.39 | 32.49 | 19.665 | 20.52 | 11.97 |
| param | 320 | 37.62 | 15.39 | 12.825 | 19.665 | 15.39 | 26.505 | 17.955 | 18.81 | 11.97 |
| param | 375 | 37.62 | 15.39 | 12.825 | 19.665 | 15.39 | 26.505 | 17.955 | 18.81 | 11.97 |
| param | 768 | 47.0592 | 15.39 | 13.68 | 20.52 | 15.39 | 32.49 | 19.665 | 20.52 | 11.97 |
| param | 1024 | 53.6256 | 15.39 | 13.68 | 20.52 | 15.39 | 32.49 | 19.665 | 20.52 | 11.97 |
| param | 1440 | 61.56 | 15.39 | 13.68 | 20.52 | 15.39 | 32.49 | 19.665 | 20.52 | 11.97 |
| param | 1900 | 61.56 | 15.39 | 13.68 | 20.52 | 15.39 | 32.49 | 19.665 | 20.52 | 11.97 |

## Captures and computed observations

[Six widths side by side](all-widths.jpg) shows the upper part of every page. Each row reads left to right from 320 to 1900px for the standalone version, then repeats for the template. Rows show Home, Myth Busters, Privacy and Terms. Use the individual screenshots below for complete pages.

| Variant | Page | Width | Capture and DOM | Measured observation |
|---|---|---|---|---|
| source | index | 320 | [JPEG](source/index-320.jpg) · [metrics](source/index-320.json) | menu · 320 × 8606px · 0 broken images · profile height 942px |
| source | index | 375 | [JPEG](source/index-375.jpg) · [metrics](source/index-375.json) | menu · 375 × 8319px · 0 broken images · profile height 961px |
| source | index | 768 | [JPEG](source/index-768.jpg) · [metrics](source/index-768.json) | menu · 768 × 6175px · 0 broken images · profile height 617px |
| source | index | 1024 | [JPEG](source/index-1024.jpg) · [metrics](source/index-1024.json) | wide · 1024 × 6119px · 0 broken images · profile height 743px |
| source | index | 1440 | [JPEG](source/index-1440.jpg) · [metrics](source/index-1440.json) | wide · 1440 × 6332px · 0 broken images · profile height 736px |
| source | index | 1900 | [JPEG](source/index-1900.jpg) · [metrics](source/index-1900.json) | wide · 1900 × 6556px · 0 broken images · profile height 787px |
| source | myth-busters | 320 | [JPEG](source/myth-busters-320.jpg) · [metrics](source/myth-busters-320.json) | menu · 320 × 3461px · 0 broken images |
| source | myth-busters | 375 | [JPEG](source/myth-busters-375.jpg) · [metrics](source/myth-busters-375.json) | menu · 375 × 3337px · 0 broken images |
| source | myth-busters | 768 | [JPEG](source/myth-busters-768.jpg) · [metrics](source/myth-busters-768.json) | menu · 768 × 2476px · 0 broken images |
| source | myth-busters | 1024 | [JPEG](source/myth-busters-1024.jpg) · [metrics](source/myth-busters-1024.json) | wide · 1024 × 1851px · 0 broken images |
| source | myth-busters | 1440 | [JPEG](source/myth-busters-1440.jpg) · [metrics](source/myth-busters-1440.json) | wide · 1440 × 1893px · 0 broken images |
| source | myth-busters | 1900 | [JPEG](source/myth-busters-1900.jpg) · [metrics](source/myth-busters-1900.json) | wide · 1900 × 1921px · 0 broken images |
| source | privacy-policy | 320 | [JPEG](source/privacy-policy-320.jpg) · [metrics](source/privacy-policy-320.json) | Back link · 320 × 7159px · 0 broken images |
| source | privacy-policy | 375 | [JPEG](source/privacy-policy-375.jpg) · [metrics](source/privacy-policy-375.json) | Back link · 375 × 6285px · 0 broken images |
| source | privacy-policy | 768 | [JPEG](source/privacy-policy-768.jpg) · [metrics](source/privacy-policy-768.json) | Back link · 768 × 4405px · 0 broken images |
| source | privacy-policy | 1024 | [JPEG](source/privacy-policy-1024.jpg) · [metrics](source/privacy-policy-1024.json) | Back link · 1024 × 4249px · 0 broken images |
| source | privacy-policy | 1440 | [JPEG](source/privacy-policy-1440.jpg) · [metrics](source/privacy-policy-1440.json) | Back link · 1440 × 4132px · 0 broken images |
| source | privacy-policy | 1900 | [JPEG](source/privacy-policy-1900.jpg) · [metrics](source/privacy-policy-1900.json) | Back link · 1900 × 4132px · 0 broken images |
| source | terms-of-service | 320 | [JPEG](source/terms-of-service-320.jpg) · [metrics](source/terms-of-service-320.json) | Back link · 320 × 4566px · 0 broken images |
| source | terms-of-service | 375 | [JPEG](source/terms-of-service-375.jpg) · [metrics](source/terms-of-service-375.json) | Back link · 375 × 4062px · 0 broken images |
| source | terms-of-service | 768 | [JPEG](source/terms-of-service-768.jpg) · [metrics](source/terms-of-service-768.json) | Back link · 768 × 2965px · 0 broken images |
| source | terms-of-service | 1024 | [JPEG](source/terms-of-service-1024.jpg) · [metrics](source/terms-of-service-1024.json) | Back link · 1024 × 2918px · 0 broken images |
| source | terms-of-service | 1440 | [JPEG](source/terms-of-service-1440.jpg) · [metrics](source/terms-of-service-1440.json) | Back link · 1440 × 2900px · 0 broken images |
| source | terms-of-service | 1900 | [JPEG](source/terms-of-service-1900.jpg) · [metrics](source/terms-of-service-1900.json) | Back link · 1900 × 2900px · 0 broken images |
| param | index | 320 | [JPEG](param/index-320.jpg) · [metrics](param/index-320.json) | menu · 320 × 8427px · 0 broken images · profile height 947px |
| param | index | 375 | [JPEG](param/index-375.jpg) · [metrics](param/index-375.json) | menu · 375 × 8201px · 0 broken images · profile height 967px |
| param | index | 768 | [JPEG](param/index-768.jpg) · [metrics](param/index-768.json) | menu · 768 × 6201px · 0 broken images · profile height 629px |
| param | index | 1024 | [JPEG](param/index-1024.jpg) · [metrics](param/index-1024.json) | wide · 1024 × 6121px · 0 broken images · profile height 755px |
| param | index | 1440 | [JPEG](param/index-1440.jpg) · [metrics](param/index-1440.json) | wide · 1440 × 6292px · 0 broken images · profile height 764px |
| param | index | 1900 | [JPEG](param/index-1900.jpg) · [metrics](param/index-1900.json) | wide · 1900 × 6516px · 0 broken images · profile height 816px |
| param | myth-busters | 320 | [JPEG](param/myth-busters-320.jpg) · [metrics](param/myth-busters-320.json) | menu · 320 × 3461px · 0 broken images |
| param | myth-busters | 375 | [JPEG](param/myth-busters-375.jpg) · [metrics](param/myth-busters-375.json) | menu · 375 × 3337px · 0 broken images |
| param | myth-busters | 768 | [JPEG](param/myth-busters-768.jpg) · [metrics](param/myth-busters-768.json) | menu · 768 × 2477px · 0 broken images |
| param | myth-busters | 1024 | [JPEG](param/myth-busters-1024.jpg) · [metrics](param/myth-busters-1024.json) | wide · 1024 × 1851px · 0 broken images |
| param | myth-busters | 1440 | [JPEG](param/myth-busters-1440.jpg) · [metrics](param/myth-busters-1440.json) | wide · 1440 × 1877px · 0 broken images |
| param | myth-busters | 1900 | [JPEG](param/myth-busters-1900.jpg) · [metrics](param/myth-busters-1900.json) | wide · 1900 × 1926px · 0 broken images |
| param | privacy-policy | 320 | [JPEG](param/privacy-policy-320.jpg) · [metrics](param/privacy-policy-320.json) | Back link · 320 × 7104px · 0 broken images |
| param | privacy-policy | 375 | [JPEG](param/privacy-policy-375.jpg) · [metrics](param/privacy-policy-375.json) | Back link · 375 × 6305px · 0 broken images |
| param | privacy-policy | 768 | [JPEG](param/privacy-policy-768.jpg) · [metrics](param/privacy-policy-768.json) | Back link · 768 × 4424px · 0 broken images |
| param | privacy-policy | 1024 | [JPEG](param/privacy-policy-1024.jpg) · [metrics](param/privacy-policy-1024.json) | Back link · 1024 × 4268px · 0 broken images |
| param | privacy-policy | 1440 | [JPEG](param/privacy-policy-1440.jpg) · [metrics](param/privacy-policy-1440.json) | Back link · 1440 × 4152px · 0 broken images |
| param | privacy-policy | 1900 | [JPEG](param/privacy-policy-1900.jpg) · [metrics](param/privacy-policy-1900.json) | Back link · 1900 × 4152px · 0 broken images |
| param | terms-of-service | 320 | [JPEG](param/terms-of-service-320.jpg) · [metrics](param/terms-of-service-320.json) | Back link · 320 × 4512px · 0 broken images |
| param | terms-of-service | 375 | [JPEG](param/terms-of-service-375.jpg) · [metrics](param/terms-of-service-375.json) | Back link · 375 × 4082px · 0 broken images |
| param | terms-of-service | 768 | [JPEG](param/terms-of-service-768.jpg) · [metrics](param/terms-of-service-768.json) | Back link · 768 × 2984px · 0 broken images |
| param | terms-of-service | 1024 | [JPEG](param/terms-of-service-1024.jpg) · [metrics](param/terms-of-service-1024.json) | Back link · 1024 × 2937px · 0 broken images |
| param | terms-of-service | 1440 | [JPEG](param/terms-of-service-1440.jpg) · [metrics](param/terms-of-service-1440.json) | Back link · 1440 × 2919px · 0 broken images |
| param | terms-of-service | 1900 | [JPEG](param/terms-of-service-1900.jpg) · [metrics](param/terms-of-service-1900.json) | Back link · 1900 × 2919px · 0 broken images |

**source** [booking-offline](source/booking-offline.jpg) · [facebook](source/facebook.jpg) · [qr](source/qr.jpg) · [formats](source/formats.jpg) · [lightbox](source/lightbox.jpg) · [myth-revealed](source/myth-revealed.jpg) · [consent-offline](source/consent-offline.jpg) · [confirmation-offline](source/confirmation-offline.jpg) · [chat](source/chat.jpg) · [chat-landscape](source/chat-landscape.jpg) · [booking-online](source/booking-online.jpg) · [consent-online](source/consent-online.jpg) · [confirmation-online](source/confirmation-online.jpg)

**param** [empty-375](param/empty-375.jpg) · [menu](param/menu.jpg) · [booking-offline](param/booking-offline.jpg) · [empty-768](param/empty-768.jpg) · [qr](param/qr.jpg) · [empty-1440](param/empty-1440.jpg) · [formats](param/formats.jpg) · [long-320](param/long-320.jpg) · [long-1051](param/long-1051.jpg) · [consent-offline](param/consent-offline.jpg) · [lightbox](param/lightbox.jpg) · [empty-375](param/empty-375.jpg) · [confirmation-offline](param/confirmation-offline.jpg) · [chat](param/chat.jpg) · [chat-landscape](param/chat-landscape.jpg) · [myth-revealed](param/myth-revealed.jpg) · [campaign](param/campaign.jpg) · [facebook](param/facebook.jpg) · [booking-online](param/booking-online.jpg) · [consent-online](param/consent-online.jpg) · [confirmation-online](param/confirmation-online.jpg)

## Unverified

The visual review used comparison sheets and selected detailed captures. A full-size manual reading of each capture and state, physical touchscreen keyboards, native sharing, Lighthouse and manual assistive technology testing remain unverified. Live API writes, analytics receipt, deployment-origin CORS, external player playback, live feeds and production records were outside the local fixtures. No deployment URL was supplied.
