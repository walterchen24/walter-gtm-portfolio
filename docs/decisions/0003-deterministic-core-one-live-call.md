# 0003: Deterministic core, one live model call

## Context

The demo is a miniature of an AI-assisted pipeline, so the tempting design is
to make it visibly AI-powered everywhere. But a public demo has to behave
identically on every visit, load fast, cost nothing at rest, and never fail
in front of a first-time visitor.

## Decision

Everything that can be deterministic is: scoring is a plain weighted
computation, ranking is a sort, fixtures are seeded and version-controlled.
Exactly one interaction calls a live model: the draft rewrite, which runs a
small fast model server-side, validates the output mechanically, and falls
back to the seeded draft on any failure, including a missing API key.

## Consequences

The demo works with zero secrets configured, which means any clone of the
repo runs it. The live call is an enhancement, never a dependency, so there
is no failure mode a visitor can hit. This also mirrors the system being
demonstrated: in the production pipeline, model judgment is confined to
research and analysis while deterministic scripts own scoring, state, and
sending, and the demo's architecture makes the same point structurally.
