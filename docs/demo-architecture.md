# Demo architecture

The `/demo` route hosts a miniature, interactive version of the strategic
buyer pipeline described in the flagship case study. This note explains how it
works and the decisions behind it.

## All data is synthetic

Every company, person, figure, and domain in the demo is fictional. The
fixtures live in `data/demo/sb-demo.ts`, company domains use the reserved
`.example` TLD, and nothing describes a real business, deal, or contact. A
unit test enforces that outreach drafts never name the fictional seller,
mirroring the real pipeline's anonymity review.

## Deterministic core, one optional live call

Scoring and ranking are a plain weighted computation (`lib/sb-demo-score.ts`):
the same weights always produce the same list. The scoring matrix takes
percentage weights that must total 100, and rescoring is an explicit action
rather than a live cascade, mirroring how the real pipeline stages changes
before applying them.

The one live call is the draft rewrite. "Rewrite with AI" posts a buyer id to
a server route (`app/api/draft/route.ts`) that regenerates the outreach draft
with a small, fast model. The request carries only a fixture id, never user
text, so the endpoint is bounded in cost and has no prompt-injection surface.
Without an API key, or on any failure, the route falls back to the seeded
draft. Connections that would exist in production, to the CRM, enrichment
providers, and the sending platform, are stubs; nothing sends.

## Guardrails are the centerpiece

Buyer-facing copy in the real pipeline is held to a banned-language standard
that targets machine-written tells. The demo enforces the same standard three
ways, all through one shared module (`lib/draft-guardrails.ts`):

- The seeded drafts are unit-tested against the guardrails, so the demo's own
  examples comply.
- Inline edits are checked live: type a contrast frame, a slop word, a
  three-item list, or an em dash into a draft and the violation is flagged as
  you type.
- Model rewrites are validated after generation. A violating draft gets one
  corrective retry; a second failure falls back to the seeded draft. The model
  is never trusted to police itself.

The rule families: contrast framing, slop vocabulary, triad rhythm,
dramatic-reveal stems, formal transitions, follow-up nudges, counted or
year-stamped recipient facts, non-ASCII punctuation, and subject-line
patterns that read as automated.

## What the interaction demonstrates

- The listing card is the input: a deal's shape, not a form to fill in.
- The scoring matrix makes the rubric inspectable. Weights are staged, must
  total 100%, and apply on an explicit rescore.
- Each buyer row expands into the evidence: verification status, the analysis
  behind the ranking, per-category scores with notes, and an editable,
  guardrail-checked outreach draft.
- Two candidates appear only as a filtered-out note with reasons, reflecting
  the real pipeline's existence and identity checks.

## Testing

Scoring determinism, ranking behavior, and tier boundaries are unit-tested,
fixture integrity is asserted (including the seller-anonymity guard on
drafts), every guardrail rule has a positive and negative test, and a privacy
test scans all fixture content for forbidden names, contact data, and URLs
(`tests/sb-demo.test.ts`, `tests/draft-guardrails.test.ts`,
`tests/privacy.test.ts`).
