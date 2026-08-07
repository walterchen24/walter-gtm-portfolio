# walterchen.vercel.app

Portfolio site for Walter Chen: three case studies of AI-assisted GTM systems
work, and an interactive miniature of the strategic buyer pipeline running on
synthetic data with stubbed connections.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- Static local data only: no database, no auth, no analytics, no API keys
- Vitest + React Testing Library

## Structure

- `content/projects/` - case-study content as typed data (`lib/types.ts`)
- `data/prototype/` - seeded fixtures for the prototype (all fictional)
- `components/` - site chrome, case-study kit, diagrams, prototype flow
- `lib/sb-demo-score.ts` - the prototype's pure scoring function
- `docs/prototype-architecture.md` - how the prototype works and why it is
  deterministic

## Fictional data statement

Every company, person, figure, and domain in the prototype is fictional.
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

## Disclosure

The systems described in the case studies were designed, directed, tested, and
verified by Walter Chen, with AI-assisted development used for implementation.
This site itself was built the same way.
