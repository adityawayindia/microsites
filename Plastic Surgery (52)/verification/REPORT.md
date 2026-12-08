# Plastic Surgery microsite verification

8 December 2026 · Local Chrome · 52 practices and their source and Mustache variants

The run includes **104 builds**, **1560 page and viewport combinations**, and **208 completed synthetic appointment submissions**. The five test widths were 320, 375, 768, 1024 and 1440 CSS pixels. Each synthetic appointment passed through required-field validation, consent, date, time, submission and confirmation. The fixture intercepts appointments before they leave the local browser. Source forms receive a QA doctor identifier for this test.

The photographic contrast check sampled 4844 rendered hero-text runs on phones, tablets and desktops. Each foreground colour was compared with rendered pixels behind the text after temporarily hiding its glyphs. The lowest sampled ratio was **4.95:1**. The homepage also received an automated WCAG A/AA scan. The CDNs supplied the font files, which were cached across local browser runs. Browser font loading, visible controls and accessible names were checked on each build.

The browser exercised the navigation, inactive Myth Busters links, legal-page footers, chat, gallery, FAQ, publication and video widgets, scheduled banners and populated Facebook fixture. Rendered-template cases include single, mixed and absent FAQ/gallery records, an expired campaign and a long doctor name. The Facebook and video player SDKs, analytics and API responses were simulated. Live deployment, real bookings and social vendor delivery remain production checks.

## Source and template checks

The 52 standalone sites were checked against AGENTS.md and verification.md. The unassigned booking control was tested in 52 source sites. The assigned-doctor tests used a synthetic identifier and mocked consultation availability. The 52 rendered Mustache templates were also tested against parameterization.md with populated, missing and mixed data. The individual result files record fixture states and measured values.

The header call to action and complete doctor name were checked at seven widths on 104 builds. Additional availability and legal-page states passed on 52 templates. Error-then-retry submission was checked on 6 representative builds. Finite animation, cancellation and the reduced-motion setting were exercised on 6 builds. Booking, consent, chat and legal content received a separate phone contrast audit on 6 builds.

Repository checks covered all 312 HTML documents for local assets and matched the footer markup within each build. The static FAQ copy in all 52 source sites was checked against the supplied specialty PDF. Myth Busters remains commented out and has no visible teaser, link or sitemap route.

[Design references, colours and refinement decisions](DESIGN.md)

Typography was independently verified in 3,224 role-level checks on five builds at eight widths. Ten builds also received dedicated kicker, prose, legal text and font-face checks at 320, 375, 640, 641, 768 and 1440 CSS pixels, including a long specialty label. [Computed typography evidence](typography.json) · [Kicker, body and font checks](kicker-and-prose.json)

Numeric results and screenshots use local browser fixtures. All sampled foreground/background ratios are recorded in the per-practice evidence. [Independent repeated photographic samples](design-photo-rechecks.json)

The phone consent error was measured below its complete label. The test corrected the name field, read and accepted the notice, checked that both errors cleared, and completed both booking modes on 4 representative builds. [Consent validation geometry](consent-validation-layout.json) records a separate 320px check. Final open-dialog screenshots cover 12 source sites.

## Visual comparisons

[Procedure layouts before and after](procedure-comparison.jpg) · [Booking, consent and chat](appointment-and-chat.jpg)

- Practices 1–13 · [Desktop](hero-1440-1-13.jpg) · [Phone](hero-375-1-13.jpg)
- Practices 14–26 · [Desktop](hero-1440-14-26.jpg) · [Phone](hero-375-14-26.jpg)
- Practices 27–39 · [Desktop](hero-1440-27-39.jpg) · [Phone](hero-375-27-39.jpg)
- Practices 40–52 · [Desktop](hero-1440-40-52.jpg) · [Phone](hero-375-40-52.jpg)

## Per-practice results

| Practice | Source evidence | Template evidence | Lowest sampled ratio |
|---|---|---|---|
| [1](../microsite-plastic-surgery-1-male/index.html) | [27/27 checks](checks/1-base.json) | [25/25 checks](checks/1-param.json) | 5.67:1 |
| [2](../microsite-plastic-surgery-2-male/index.html) | [26/26 checks](checks/2-base.json) | [24/24 checks](checks/2-param.json) | 4.95:1 |
| [3](../microsite-plastic-surgery-3-male/index.html) | [27/27 checks](checks/3-base.json) | [25/25 checks](checks/3-param.json) | 7.34:1 |
| [4](../microsite-plastic-surgery-4-male/index.html) | [21/21 checks](checks/4-base.json) | [21/21 checks](checks/4-param.json) | 7.17:1 |
| [5](../microsite-plastic-surgery-5-male/index.html) | [21/21 checks](checks/5-base.json) | [21/21 checks](checks/5-param.json) | 7.06:1 |
| [6](../microsite-plastic-surgery-6-male/index.html) | [21/21 checks](checks/6-base.json) | [21/21 checks](checks/6-param.json) | 7.48:1 |
| [7](../microsite-plastic-surgery-7-male/index.html) | [23/23 checks](checks/7-base.json) | [21/21 checks](checks/7-param.json) | 6.82:1 |
| [8](../microsite-plastic-surgery-8-male/index.html) | [21/21 checks](checks/8-base.json) | [21/21 checks](checks/8-param.json) | 6.70:1 |
| [9](../microsite-plastic-surgery-9-male/index.html) | [21/21 checks](checks/9-base.json) | [21/21 checks](checks/9-param.json) | 7.32:1 |
| [10](../microsite-plastic-surgery-10-male/index.html) | [21/21 checks](checks/10-base.json) | [21/21 checks](checks/10-param.json) | 7.54:1 |
| [11](../microsite-plastic-surgery-11-male/index.html) | [23/23 checks](checks/11-base.json) | [21/21 checks](checks/11-param.json) | 5.90:1 |
| [12](../microsite-plastic-surgery-12-male/index.html) | [21/21 checks](checks/12-base.json) | [21/21 checks](checks/12-param.json) | 7.12:1 |
| [13](../microsite-plastic-surgery-13-male/index.html) | [22/22 checks](checks/13-base.json) | [21/21 checks](checks/13-param.json) | 6.58:1 |
| [14](../microsite-plastic-surgery-14-male/index.html) | [21/21 checks](checks/14-base.json) | [21/21 checks](checks/14-param.json) | 7.79:1 |
| [15](../microsite-plastic-surgery-15-male/index.html) | [21/21 checks](checks/15-base.json) | [21/21 checks](checks/15-param.json) | 7.31:1 |
| [16](../microsite-plastic-surgery-16-male/index.html) | [21/21 checks](checks/16-base.json) | [21/21 checks](checks/16-param.json) | 7.38:1 |
| [17](../microsite-plastic-surgery-17-male/index.html) | [23/23 checks](checks/17-base.json) | [21/21 checks](checks/17-param.json) | 6.34:1 |
| [18](../microsite-plastic-surgery-18-male/index.html) | [21/21 checks](checks/18-base.json) | [21/21 checks](checks/18-param.json) | 7.49:1 |
| [19](../microsite-plastic-surgery-19-male/index.html) | [21/21 checks](checks/19-base.json) | [21/21 checks](checks/19-param.json) | 7.46:1 |
| [20](../microsite-plastic-surgery-20-male/index.html) | [21/21 checks](checks/20-base.json) | [21/21 checks](checks/20-param.json) | 7.43:1 |
| [21](../microsite-plastic-surgery-21-male/index.html) | [21/21 checks](checks/21-base.json) | [21/21 checks](checks/21-param.json) | 6.88:1 |
| [22](../microsite-plastic-surgery-22-male/index.html) | [21/21 checks](checks/22-base.json) | [21/21 checks](checks/22-param.json) | 8.64:1 |
| [23](../microsite-plastic-surgery-23-male/index.html) | [21/21 checks](checks/23-base.json) | [21/21 checks](checks/23-param.json) | 7.25:1 |
| [24](../microsite-plastic-surgery-24-male/index.html) | [23/23 checks](checks/24-base.json) | [21/21 checks](checks/24-param.json) | 7.37:1 |
| [25](../microsite-plastic-surgery-25-male/index.html) | [21/21 checks](checks/25-base.json) | [21/21 checks](checks/25-param.json) | 7.47:1 |
| [26](../microsite-plastic-surgery-26-male/index.html) | [21/21 checks](checks/26-base.json) | [21/21 checks](checks/26-param.json) | 7.27:1 |
| [27](../microsite-plastic-surgery-27-male/index.html) | [22/22 checks](checks/27-base.json) | [21/21 checks](checks/27-param.json) | 7.37:1 |
| [28](../microsite-plastic-surgery-28-male/index.html) | [21/21 checks](checks/28-base.json) | [21/21 checks](checks/28-param.json) | 6.83:1 |
| [29](../microsite-plastic-surgery-29-male/index.html) | [21/21 checks](checks/29-base.json) | [21/21 checks](checks/29-param.json) | 6.84:1 |
| [30](../microsite-plastic-surgery-30-male/index.html) | [21/21 checks](checks/30-base.json) | [21/21 checks](checks/30-param.json) | 6.69:1 |
| [31](../microsite-plastic-surgery-31-male/index.html) | [21/21 checks](checks/31-base.json) | [21/21 checks](checks/31-param.json) | 7.13:1 |
| [32](../microsite-plastic-surgery-32-male/index.html) | [23/23 checks](checks/32-base.json) | [21/21 checks](checks/32-param.json) | 7.11:1 |
| [33](../microsite-plastic-surgery-33-male/index.html) | [21/21 checks](checks/33-base.json) | [21/21 checks](checks/33-param.json) | 7.82:1 |
| [34](../microsite-plastic-surgery-34-male/index.html) | [21/21 checks](checks/34-base.json) | [21/21 checks](checks/34-param.json) | 7.29:1 |
| [35](../microsite-plastic-surgery-35-male/index.html) | [21/21 checks](checks/35-base.json) | [21/21 checks](checks/35-param.json) | 8.01:1 |
| [36](../microsite-plastic-surgery-36-male/index.html) | [21/21 checks](checks/36-base.json) | [21/21 checks](checks/36-param.json) | 7.31:1 |
| [37](../microsite-plastic-surgery-37-male/index.html) | [21/21 checks](checks/37-base.json) | [21/21 checks](checks/37-param.json) | 8.24:1 |
| [38](../microsite-plastic-surgery-38-male/index.html) | [23/23 checks](checks/38-base.json) | [21/21 checks](checks/38-param.json) | 8.31:1 |
| [39](../microsite-plastic-surgery-39-female/index.html) | [23/23 checks](checks/39-base.json) | [21/21 checks](checks/39-param.json) | 7.37:1 |
| [40](../microsite-plastic-surgery-40-female/index.html) | [21/21 checks](checks/40-base.json) | [21/21 checks](checks/40-param.json) | 7.48:1 |
| [41](../microsite-plastic-surgery-41-female/index.html) | [21/21 checks](checks/41-base.json) | [21/21 checks](checks/41-param.json) | 7.27:1 |
| [42](../microsite-plastic-surgery-42-female/index.html) | [21/21 checks](checks/42-base.json) | [21/21 checks](checks/42-param.json) | 7.06:1 |
| [43](../microsite-plastic-surgery-43-female/index.html) | [21/21 checks](checks/43-base.json) | [21/21 checks](checks/43-param.json) | 6.98:1 |
| [44](../microsite-plastic-surgery-44-female/index.html) | [21/21 checks](checks/44-base.json) | [21/21 checks](checks/44-param.json) | 7.68:1 |
| [45](../microsite-plastic-surgery-45-female/index.html) | [23/23 checks](checks/45-base.json) | [21/21 checks](checks/45-param.json) | 6.76:1 |
| [46](../microsite-plastic-surgery-46-female/index.html) | [21/21 checks](checks/46-base.json) | [21/21 checks](checks/46-param.json) | 7.24:1 |
| [47](../microsite-plastic-surgery-47-female/index.html) | [21/21 checks](checks/47-base.json) | [21/21 checks](checks/47-param.json) | 6.71:1 |
| [48](../microsite-plastic-surgery-48-female/index.html) | [21/21 checks](checks/48-base.json) | [21/21 checks](checks/48-param.json) | 7.62:1 |
| [49](../microsite-plastic-surgery-49-female/index.html) | [21/21 checks](checks/49-base.json) | [21/21 checks](checks/49-param.json) | 6.64:1 |
| [50](../microsite-plastic-surgery-50-female/index.html) | [21/21 checks](checks/50-base.json) | [21/21 checks](checks/50-param.json) | 7.13:1 |
| [51](../microsite-plastic-surgery-51-female/index.html) | [21/21 checks](checks/51-base.json) | [21/21 checks](checks/51-param.json) | 6.82:1 |
| [52](../microsite-plastic-surgery-52-female/index.html) | [23/23 checks](checks/52-base.json) | [21/21 checks](checks/52-param.json) | 6.97:1 |
