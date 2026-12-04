# Practising Since fallback

Verified 4 December 2026 for dentist 35–38, source and parameterized variants.

Replaced the legacy year-only formatter with the rule in parameterization.md, “Hero stats and fellowship script”: extract a four-digit 19xx/20xx year from a supplied year or date; otherwise display NA. Unrendered Mustache placeholders are rejected. The formatter runs before the stat counter. Existing fellowship handling is retained. Static sample years remain intact. The build preserves this transformation, and index.js asset URLs carry updated content hashes.

Browser verification used all four rendered templates with 12 values each: omitted, null, empty, whitespace, zero, missing-value text, invalid text, unresolved placeholders, a placeholder containing digits, a numeric year and two date formats. Each template also tested null, zero and an ISO date with normal-motion counters through animation completion. All 60 cases passed, with no browser errors or failed requests.

All eight scripts passed syntax, initializer-order and transformation-idempotency checks. The 104-check static audit passed, including field/loop preservation and unchanged booking, chat and analytics behavior. Git whitespace checks passed. Per-template JSON results and missing-year screenshots are alongside this report.
