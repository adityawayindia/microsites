# Four myths per dentist site

Verified 4 December 2026. Each source and parameterized pair now exposes four randomly selected existing dental myths. Selection is without replacement within a site; each site's combination differs. The selections were generated once using Node's crypto randomInt and saved in `scripts/dentist-35-38/myth-selections.json`, so reloads and future builds preserve the same topics. Selected items retain their original catalogue order, IDs, illustrations, explanations and sources.

| Site | Selected topics |
| --- | --- |
| Dentist 35 | Pregnancy, Early decay, Whitening, Bleeding gums |
| Dentist 36 | Hidden problems, Drinks, Bleeding gums, Home remedies |
| Dentist 37 | Pregnancy, Early decay, Bleeding gums, Implants |
| Dentist 38 | Early decay, DIY whitening, Whitening, Home remedies |

Counts in headings, tabs, navigation, browse dialogs, accessible announcements and explanatory copy derive from the selected catalogue. Page descriptions show four, and each home invitation uses a question from its own selected deck. No clinical wording or source links were rewritten.

Validation: 104 static checks and 32 browser check groups passed across all eight versions. Browser checks covered four-card decks and browse lists, counts, 320/375/768/1440px layouts, all selected answers and sources, voting, wraparound, saved state and saved questions. No failed requests, missing files or browser errors. Source/template deck parity and transformation idempotency passed; Git whitespace checks passed. Desktop and phone screenshots and per-site browser reports are in the adjacent folders.
