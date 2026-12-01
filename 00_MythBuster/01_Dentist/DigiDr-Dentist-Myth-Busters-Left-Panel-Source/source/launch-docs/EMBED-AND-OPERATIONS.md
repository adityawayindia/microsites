# Smile Lab myth launch: integration and operations

## Open and test

The Site root is the connected myth experience. `/preview.html` is an explicitly labelled, session-only local demo. `/collection.html` preserves the earlier ten-experience collection.

`artifacts/DigiDr-Dental-Myths.html` opens directly in a modern browser and contains its own CSS, JavaScript and SVG. Preview votes are local; questions are not sent. There are no runtime dependencies or network asset requirements.

## Embed

Deploy the Worker at the same site as the doctor microsite, or route the activity and `/api/` through the microsite's trusted same-origin backend. Use the supplied custom element:

```html
<script src="/smile-lab/embed.js" defer></script>
<digidr-dental-myths src="/smile-lab/"></digidr-dental-myths>
```

The example assumes the hosting integration maps `/smile-lab/` to this Worker, including the absolute `/api/` requests used by the activity. If `/api/` already belongs to another service, adjust `src/myths11/live.js` to a dedicated path and the server router together. The supplied Site runs at its own root and needs no path mapping.

The custom element uses Shadow DOM for its wrapper and an iframe for application isolation. It validates resize messages against both the expected frame and its origin. All source HTML and CSS stay isolated from the doctor's page. An ordinary iframe also works, with a caller-defined height.

### Cross-site limitation

The anonymous HttpOnly session cookie is Secure and SameSite=Lax. A genuinely cross-site iframe will not reliably receive it. Reading still works, but votes/private questions can be rejected with a clear cookies-required message. The wrapper therefore always provides an **Open Smile Lab in its own page** link. Opening directly is a fallback experience; it does not make cross-site Lax cookies start working inside an iframe.

The current Site is owner-private. Sharing and embedding do not bypass Site access checks. A public patient launch needs the intended audience explicitly set by the owner after content review and operational readiness.

## Build

```sh
python3 build-myths.py
node scripts/validate-artifact.mjs
node --test qa/myths11-backend.test.mjs
node qa/myths11-ui.cjs
```

The runtime has no npm dependencies. A supported Python 3 and Node runtime are used for building and checks. Schema regeneration, only when changing the schema, uses pinned development dependencies:

```sh
npm install
npm run db:generate
```

The deployable ESM Worker is `dist/server/index.js`. It embeds the application and preserved collection. The manifest uses the logical D1 binding `DB`, and the generated Drizzle migration files are packaged in `dist/.openai/drizzle/`. No table creation runs in request handling.

## Staff configuration

`ADMIN_USER_IDS` must contain exact comma-separated identities supplied by the Site authentication layer in `oai-authenticated-user-id`. `REVIEWER_USER_IDS` is a separate allowlist for reviewers who may publish a medical explanation. The operator must verify the person is a qualified dental reviewer; an allowlist is not a credential check. Do not substitute account IDs from unrelated metadata for these identities.

Until configured, administration fails closed and the Review queue link is hidden. Once authorised, staff can review submissions, publish consented deidentified topic requests, reply privately, close threads, and approve evidence-based answers. `REVIEW_THRESHOLD` defaults to 25 and means priority review only.

No staff identities, response promises or clinical approval records are invented. The initial 11 require a clinical source review, recorded reviewer/date and corresponding content update before public launch. Private replies require assigned staff, agreed scope and a real operating process. Runtime variables alone do not create a staffed service.

## Data behaviour

- Shared vote totals are stored in D1, starting at zero. A random browser credential is hashed before storage. Votes are idempotent and reversible per browser; this is not unique-human verification or complete bot resistance.
- Private claims, extra context and messages are server records. The browser's cookie is the access credential for its inbox. Anyone using the same browser profile may access that inbox. Clearing cookies loses access without deleting the records.
- Public topic publication requires author consent and staff moderation. Private extra context is never included in the public candidate response.
- Survey responses are a separate research dataset. None have been collected, and the microsite API is not a survey intake service. Do not import survey interest scores into public upvote totals.
- No contact details or report uploads are requested. Establish an appropriate retention/deletion process before accepting patient data at public scale; this release does not implement automatic retention expiry, account recovery or cross-device inbox access.

## Verification scope

SQL/API and simulated DOM checks verify logic, isolation, errors and key actions. They do not verify pixels, browser accessibility, device layout, cross-origin auth or hosted D1 provisioning. Browser-based QA was not completed in this session because an earlier automated browser action was rejected by automatic approval review. Do not describe these checks as an end-to-end browser test.
