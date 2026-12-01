# DigiDr dental myths: shared state and review contract

## Implemented scope and current launch status

The Worker implements shared D1 voting, privately queued suggestions, same-browser follow-up threads, and role-gated moderation. Its counts start at zero. There are no fabricated votes, patients, survey responses, testimonials, or reviewer approvals.

The 11 launch topics remain editorial candidates in `data.json`. The API does not turn those source summaries into clinician-reviewed content. The community publication API is available for later use by an explicitly assigned reviewer. No staff identity is inferred from the Site owner account ID, and no administrator or reviewer has been configured by this implementation.

The survey state is always:

```json
{"status":"not_fielded","verifiedResponses":0,"target":1000}
```

This describes a prepared survey, not a completed 1,000-person study. Voting in this widget is separate from survey participation and never increments the survey response count.

## Worker integration

```js
import { handleMythsApi } from './src/myths11/server.js';
// Load/build the catalogue array from src/myths11/data.json.

export default {
  async fetch(request, env, ctx) {
    const response = await handleMythsApi(request, env, ctx, MYTHS);
    if (response) return response;
    return serveExistingSite(request); // Application-specific asset/router code.
  }
};
```

The handler returns `null` outside `/api/`. The catalogue only needs stable `id` values for voting; its clinical wording remains part of the application content. The production entry point must be bundled into `dist/server/index.js` as a Worker ES module. The server has no runtime npm dependencies.

For the existing Site's Worker hosting manifest, preserve all existing unrelated project settings, remove the `static` stanza, and use the logical D1 binding name:

```json
{"d1":"DB","r2":null}
```

This is a partial manifest, not a replacement for the existing project metadata. The documented binding shape is the string `"DB"`, not an object. Sites provisions the D1 database and applies hosted migrations before uploading the Worker. Do not create schema during request handling.

### Database migrations

Schema source: `db/schema.ts`. Configuration: `drizzle.config.ts`. The initial schema was generated with `drizzle-kit@0.31.10` and `drizzle-orm@0.45.2`, the versions used by the Sites starter:

```sh
drizzle-kit generate --config=drizzle.config.ts --name=myths11_shared_state
```

Generated and reviewed files:

- `drizzle/0000_myths11_shared_state.sql`
- `drizzle/meta/0000_snapshot.json`
- `drizzle/meta/_journal.json`

`src/myths11/schema.sql` mirrors the initial generated SQL for convenient inspection. The `drizzle/` migration and metadata are canonical for deployment. Do not apply both copies. The SQL contains only schema changes and no seed data. Once applied, append new migrations instead of editing the existing SQL or metadata.

The Sites packaging helper copies project `drizzle/` to packaged `dist/.openai/drizzle/`. A custom build should also copy these files into that location before a repository-based publish, so migrations accompany the built Worker. Keep the source manifest in `.openai/hosting.json` and its build copy in `dist/.openai/hosting.json` consistent.

### Runtime configuration and roles

| Binding or variable | Meaning | Default behavior |
| --- | --- | --- |
| `DB` | Sites-provisioned D1 binding | Missing/unmigrated storage produces an explicit 503; writes are not simulated |
| `ADMIN_USER_IDS` | Comma-separated, exact Site-authenticated user IDs allowed to read the private queue and moderate | Empty: every admin route fails closed with `admin_not_configured` |
| `REVIEWER_USER_IDS` | Comma-separated exact IDs additionally permitted to publish health education answers | Empty: public answer publication fails closed |
| `REVIEW_THRESHOLD` | Interest count at which a topic is flagged as a review priority | `25`, bounded from 1 to 1000 |

An administrator must be present in `ADMIN_USER_IDS`. A publishing reviewer must be present in **both** allowlists. These are explicit operational assignments, not automatic credential verification. The Site owner is responsible for checking the reviewer's qualifications and remit before assigning that role.

The trusted identity input is `oai-authenticated-user-id`, supplied by the Sites authentication boundary. It is Site-scoped. Do not assume that `get_site.owner_account_id` is the same identifier. Configure an exact, verified Site identity through the supported environment configuration workflow; never place those IDs or secrets into frontend code. A service bypass token does not supply a signed-in user identity. This handler must remain behind the Sites authentication boundary; a separately exposed Worker endpoint that accepts caller-supplied identity headers would not be a safe deployment.

The public response only reports role booleans. It never returns the allowlists or staff identity hashes.

## Patient API

All endpoints return JSON with `Cache-Control: no-store`. Errors use:

```json
{"error":{"code":"machine_readable_code","message":"Patient-readable explanation."}}
```

All POST requests require:

- `Content-Type: application/json`.
- An `Origin` header equal to the API request URL's origin.
- The valid session cookie first established by a GET request to `/api/state`.

Responses are bounded and inputs validated. The JSON request limit is 14,000 bytes, enforced even without a `Content-Length` header. Unknown or malformed fields do not grant permissions.

### `GET /api/health`

Checks the configured D1 binding and the migrated vote table. Successful response:

```json
{
  "mode":"live",
  "database":true,
  "adminConfigured":false,
  "reviewerConfigured":false,
  "survey":{"status":"not_fielded","verifiedResponses":0,"target":1000}
}
```

A missing binding returns 503 with `mode: "unavailable"` and `database: false`. An inaccessible or unmigrated database returns 503 with a safe error. This endpoint is a connectivity check, not evidence of clinician approval or a staffed reply service.

### `GET /api/state`

Creates the anonymous session cookie when necessary and returns:

```js
{
  mode: 'live',
  votes: { [catalogueMythId]: 0 },
  voted: ['topic IDs voted on by this browser'],
  communityCandidates: [{
    id, title, status: 'candidate' /* or 'published' */,
    votes, reviewPriority,
    // Only present after an assigned reviewer publishes:
    answer: { verdict, summary, analysis, takeaway, sources: [{label,url}] },
    reviewedAt, reviewerName
  }],
  ownTickets: [privateTicket],
  survey: {status:'not_fielded',verifiedResponses:0,target:1000},
  reviewThreshold: 25,
  admin: {configured:false,allowed:false,reviewer:false}
}
```

Catalogue vote totals come from genuine persisted rows. Candidate totals are included on the individual public candidate objects. The state endpoint never returns another browser's private question, context, thread, or identity. Public candidates expose only the moderator's publication title, interest count, review-priority flag, and, if reviewed, the published answer.

### `POST /api/myths/:id/vote`

Body: `{"voted": true}` to upvote; `{"voted": false}` to remove that browser's vote.

Response: `{"id":"the-topic-id","voted":true,"votes":1}`.

The `(topic_id, voter_key)` database primary key makes repeated `true` requests idempotent. Repeating `false` is also safe. Voting is permitted only for a catalogue item or a consented, moderated public candidate. A private suggestion cannot be voted on by guessing its ID.

Use a clear interest label such as **“Worth explaining”** or **“I want this explained”**. Interest is not an endorsement that a myth is medically true, and a vote count is not a count of verified unique people.

### `POST /api/submissions`

```json
{
  "claim":"The general myth or question, up to 240 characters",
  "context":"Optional general context, up to 1000 characters",
  "wantsReply":true,
  "consentPublic":true
}
```

Both choices must be explicit booleans. Response status 201 includes `{ticket,notice}`. The notice truthfully says that the question is saved privately and that a reply is not guaranteed until a team member reviews it.

Every submission begins as `received`. It is not visible to other visitors. `consentPublic` allows a moderator to create an anonymous public topic; it does not itself publish the original question or context. `wantsReply` permits private follow-up in this browser; it does not subscribe the person to email or promise a response time.

### `GET /api/submissions`

Returns `{tickets:[...]}` for the current browser, newest first, currently limited to 30 tickets. Each private ticket contains:

```js
{
  id, claim, context, wantsReply, consentPublic,
  status, createdAt, updatedAt,
  messages: [{id,role:'user' /* or 'team' or 'reviewer' */,body,createdAt}]
}
```

Messages are ordered chronologically, currently limited to the first 100 messages per thread. This is a small pilot queue, not an unbounded patient messaging system.

### `POST /api/submissions/:id/messages`

Body: `{"body":"A general educational follow-up, up to 1000 characters"}`.

Response status 201: `{ticket}`. The originating browser must own the question, `wantsReply` must be true, and the thread must remain open. An inaccessible ticket returns 404 rather than revealing another browser's question.

## Moderation API

All routes below require a configured exact Site administrator identity. POST routes additionally require the ordinary same-origin session requirements. A missing role configuration returns 503; a user who is not assigned the role receives 403.

| Endpoint | Request | Result |
| --- | --- | --- |
| `GET /api/admin/queue` | Optional `?status=received`, `candidate`, `published`, `closed`, or `rejected` | `{tickets,reviewThreshold}`, at most 100 |
| `POST /api/admin/submissions/:id/candidate` | `{title}`; moderated anonymous title up to 180 characters | Public candidate, only if publication consent was given |
| `POST /api/admin/submissions/:id/reply` | `{body}`; up to 2400 characters | Private team/reviewer reply, only if follow-up was requested and the thread is open |
| `POST /api/admin/submissions/:id/publish` | `{answer,reviewerName}` | Public reviewed answer, only for a reviewer also assigned the admin role |
| `POST /api/admin/submissions/:id/close` | `{}` | Closed private thread; removes candidate from public state |
| `POST /api/admin/submissions/:id/reject` | `{}` | Rejected submission; removes candidate from public state |

Queue tickets and successful admin mutation responses add these admin-only fields:

```js
{
  publicTitle,
  publishedAnswer,
  reviewedAt,
  reviewerName,
  votes,
  reviewPriority
}
```

An administrator may see original context in the private queue. The public candidate uses only the moderated `title`. The moderator must remove personal details, reframe unsupported accusations, and reject abusive content before making a candidate visible. The browser must render all user text through `textContent` or properly escaped HTML.

Publication requires consent and a previously moderated candidate. The `answer` object requires:

```js
{
  verdict: 'Myth' /* 'Partly true', 'Depends', or 'Fact' */,
  summary: 'Required, up to 500 characters',
  analysis: 'Required, up to 2400 characters',
  takeaway: 'Required, up to 500 characters',
  sources: [{label:'Required, up to 160 characters',url:'https://...'}]
}
```

There must be 1–8 sources, all using HTTPS without embedded URL credentials. The reviewer display name is required, maximum 100 characters. URL validation does not establish source quality; an assigned reviewer must assess the evidence. The API records the actual publication time and a hash of the authenticated staff identity in an audit record. It never invents a reviewer name or clinical sign-off.

The threshold changes `reviewPriority` only. It does not automatically approve, diagnose, publish, or reply. A moderator can prepare candidates below the threshold, and a qualified reviewer can prioritize a useful answer without waiting for an arbitrary count. The threshold is an editorial queue aid.

An administrator who is not a reviewer can send triage or logistical messages, identified as `team`. Health education replies should come from a qualified assigned reviewer and display the `reviewer` role. This is general education, not a channel for emergencies, diagnoses, records, prescriptions, or treatment changes.

## Browser identity, embedding, and privacy

The server generates a 32-byte cryptographically random token. It stores the token only in an HTTPS, HttpOnly cookie named `__Host-digidr-myth-voter`, with path `/`, `SameSite=Lax`, and a 180-day maximum age. D1 stores a SHA-256 digest scoped to this feature, not the original cookie token.

This represents **one browser session identity, not one verified person**. Clearing cookies or using another browser creates a new identity and can create an additional vote. The system makes no stronger uniqueness claim. An unguessable token protects private thread access, but it is not a recoverable patient account. If the cookie is lost, there is no email recovery or cross-device history.

Every write requires an already established cookie. If cookies are blocked, the server returns `409 cookies_required` and does not count a vote or save a question. This avoids inflating totals by silently creating a new browser identity on each embedded request.

For the complete voting and private-thread experience, serve the widget and its API on the doctor microsite's same origin. A same-site iframe can also work within the browser's cookie rules. A cross-site iframe may display the visual experience while cookies are blocked by browser policy; provide **“Open the activity”** as an explicit fallback for participating. The API deliberately does not offer permissive cross-origin writes. The present private Sites review URL is not a publicly embeddable patient launch until its audience and authentication requirements are intentionally changed.

The API does not request names, emails, phone numbers, IP addresses, clinical files, or attachments, and it does not add analytics. Free text can still contain personal data if someone types it. The form should explicitly request a general myth and tell people to omit names, symptoms, records, and other private details. Before a patient launch, the operator needs a privacy notice, a retention/deletion policy for the private queue, and an assigned team to process it. This code does not claim a staffed service or a data-retention schedule that has not been implemented.

## Abuse controls and practical limits

Per-browser D1 rate windows allow 90 vote changes per minute, 5 new submissions per hour, and 20 follow-up messages per hour. Staff mutations are limited to 100 per minute per assigned identity. Old rate windows beyond two hours are removed as new windows are used. SQL uses bound parameters, constrained statuses, unique vote keys, and atomic D1 batches for multi-statement thread or review changes.

These controls limit accidental repeats and basic abuse. They do not stop determined automated visitors who rotate browser identities, and they do not certify unique people. A wider public campaign should add an operator-selected bot control, volumetric protections, monitoring, and retention operations rather than presenting browser votes as a verified survey.

No service credentials, administrator IDs, voter cookies, or question content should be written to frontend bundles or logs. The server currently returns safe failure messages instead of database details. No raw IP or request-header logging is added by this feature.

## Verification and acceptance

Run:

```sh
node --test qa/myths11-backend.test.mjs
```

Twelve focused tests execute the actual generated migration and production handler against real in-memory SQLite. They cover zero counts, concurrent duplicate votes, shared/reversible counts, hashed browser identity, cookie failure, input/origin validation, private thread ownership, explicit admin/reviewer gates, consented moderation, threshold behavior, publication sources, closed conversations, rate limits, and unavailable storage.

These tests validate the application and SQL contract; they are not a claim that a hosted D1 binding has been provisioned. After publishing through Sites, verify `/api/health` and `/api/state` on the authenticated review Site. A non-live response must remain visible to the UI and must not be silently relabeled as successful shared voting. Do not insert test votes into real public aggregates merely to make the interface look active.

### Supporting platform references

- Sites skill: `references/storage.md` — logical D1 binding, generated migration metadata, schema-only migrations, no request-time schema changes.
- Sites skill: `references/identity-and-secrets.md` — Site-scoped authenticated identity headers, environment configuration, and service token limitations.
- Sites Worker ESM starter and packaging helper — `dist/server/index.js`, `.openai/hosting.json`, and packaged Drizzle metadata.
- Cloudflare D1 official API: https://developers.cloudflare.com/d1/worker-api/d1-database/ — prepared statements, bound values, and transactional batch behavior.
