# walterchen.vercel.app

Portfolio site for Walter Chen: three case studies of AI-assisted GTM systems
work, and an interactive demo of the strategic buyer pipeline running on
synthetic data with stubbed connections.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- Static local data, no database, no auth, no analytics
- One optional server route (`/api/draft`) that rewrites demo drafts with a
  small model; requires `ANTHROPIC_API_KEY` and degrades to seeded drafts
  without it
- Vitest + React Testing Library

## Structure

- `content/projects/` - case-study content as typed data (`lib/types.ts`)
- `data/demo/` - seeded demo fixtures (all fictional)
- `components/` - site chrome, case-study kit, diagrams, demo flow
- `lib/sb-demo-score.ts` - the demo's pure scoring function
- `lib/draft-guardrails.ts` - anti-slop rules shared by the UI, the rewrite
  route, and tests
- `docs/demo-architecture.md` - how the demo works
- `docs/decisions/` - engineering decision records for this codebase

## Fictional data statement

Every company, person, figure, and domain in the demo is fictional.
The case studies describe real systems in sanitized, architecture-level terms;
they contain no client names, contact data, or proprietary operational detail.

## Develop

```bash
npm install
npm run dev
```

## Verify

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

All six routes prerender statically; the production build requires no
environment variables.

## Deploy

The site deploys to Vercel with framework auto-detection and no custom
configuration.

## Related

A credential-free demonstration of the production buyer pipeline's
architecture (contract-shaped stages, deterministic merging and scoring, and
an enforced human approval gate) lives at
[strategic-buyer-agent-demo](https://github.com/walterchen24/strategic-buyer-agent-demo).
It uses fictional companies and reserved `.example` domains throughout.
