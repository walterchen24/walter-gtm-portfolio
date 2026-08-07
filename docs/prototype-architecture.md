# Prototype architecture

The `/prototype` route hosts "Signal to hypothesis," an interactive demo of a
relationship-led growth motion for a fictional consulting firm. This note
explains how it works and the decisions behind it.

## All data is fictional

Every organization, person, signal, and event in the prototype is invented.
The fixtures live in `data/prototype/accounts.ts` and describe no real company
or person. Source labels like "Company newsroom" and "Public job listings" are
category labels, not links; the prototype never cites a real publication.

## Deterministic by design

The prototype uses seeded local fixtures and a pure reducer instead of a live
model call. That choice is deliberate:

- A public demo should behave identically on every visit, with no API keys,
  no latency, and no failure modes.
- The point the prototype makes is about workflow design, not model quality:
  reasoning should be inspectable, uncertainty should be explicit, and a
  recommendation is not authorization. Deterministic output makes each of
  those properties easy to verify.
- Every hypothesis field traces to visible signal IDs, and counter-signals
  and unknowns are part of the data model, not an afterthought.

## State model

All interaction state lives in a single pure reducer
(`lib/prototype-reducer.ts`) driven by one client component. The state tracks
the current step, the selected account, per-account hypothesis edits, and
per-account decisions (approved, or deferred with a chosen review trigger).

- Hypothesis edits are stored per account and survive switching accounts.
- The partner brief is reachable only after an explicit approval.
- "Reset demo" restores the exact initial state.
- A browser refresh also returns to the initial state: state is in-memory
  only, which keeps the demo deterministic and is the intended behavior for
  a public walkthrough.

The guided demo is a scripted sequence of the same reducer actions with
captions (`data/prototype/demo-script.ts`). It is user-paced with a Continue
button; nothing advances on a timer.

## No send button

The decision step offers approve, edit, and defer. There is deliberately no
"send" action and no generated outreach sequence. The prototype demonstrates
that a system can prepare a decision without taking it: approval marks a
hypothesis ready for a partner, and the human relationship owner acts on it
outside the tool.

## Testing

The reducer's transitions, guards, and reset behavior are unit-tested
(`tests/prototype-reducer.test.ts`), fixture integrity is asserted
(`tests/fixtures.test.ts`), and the copy interaction's accessible feedback is
tested with a mocked clipboard (`tests/copy-button.test.tsx`).
