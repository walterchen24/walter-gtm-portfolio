# Prototype architecture

The `/prototype` route hosts a miniature, interactive version of the strategic
buyer pipeline described in the flagship case study. This note explains how it
works and the decisions behind it.

## All data is synthetic

Every company, person, figure, and domain in the demo is fictional. The
fixtures live in `data/prototype/sb-demo.ts`, company domains use the reserved
`.example` TLD, and nothing describes a real business, deal, or contact. A
unit test enforces that the outreach drafts never name the fictional seller,
mirroring the real pipeline's anonymity review.

## Deterministic and local by design

The demo uses seeded fixtures and a pure scoring function instead of live
model calls or network requests:

- Nothing loads from a network, so the page is fast and behaves identically
  on every visit, with no keys and no failure modes.
- The scoring is a plain weighted average (`lib/sb-demo-score.ts`): the same
  weights always produce the same list. That is the point being demonstrated;
  in the real system, deterministic scripts own scoring while model judgment
  is confined to research and analysis, upstream of the numbers.
- Connections that would exist in production, to the CRM, enrichment
  providers, and the sending platform, are stubs. The demo is read-only and
  sends nothing.

## What the interaction demonstrates

- The listing card is the input: a deal's shape, not a form to fill in.
- The sourcing parameters are an adjustable scoring matrix. Moving a weight
  re-ranks the buyer list live, which makes the rubric inspectable instead of
  a single opaque score.
- Each buyer row expands into the evidence: verification status, the analysis
  behind the ranking, per-category scores with notes, and a drafted outreach
  email that deliberately never names the seller.
- Two candidates appear only as a filtered-out note with reasons, reflecting
  the real pipeline's existence and identity checks.
- A closing note states what the demo will not do: no enrichment spend and no
  sending without the advisor and seller review that production requires.

## Testing

The scoring function's determinism, bounds, ranking behavior, and tier
boundaries are unit-tested, fixture integrity is asserted (including the
anonymity guard on drafts), and a privacy test scans all fixture content for
forbidden names, contact data, and URLs (`tests/sb-demo.test.ts`,
`tests/privacy.test.ts`).
