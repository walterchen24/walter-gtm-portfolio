# 0005: Guardrails as one shared pure module

## Context

The demo's outreach drafts are held to a banned-language standard distilled
from a production pipeline: no contrast framing, no slop vocabulary, no triad
rhythm, no counted or year-stamped recipient facts, ASCII punctuation only,
and several subject-line rules. Three surfaces need the standard: the editor
(live feedback on keystrokes), the rewrite route (validating model output),
and the test suite (asserting the seeded drafts comply).

## Decision

The rules live in one pure module, `lib/draft-guardrails.ts`, with no
dependencies and one exported function. The editor calls it on every change,
the API route calls it on every model response and feeds violations back for
one corrective retry, and the tests call it against every seeded draft.

## Consequences

The three surfaces cannot drift: a rule added to the module is instantly
enforced everywhere, and a rule the seeded drafts violate fails CI. Writing
the module first also caught the author's own drafts breaking the rules,
which is the point. The deliberate limitation is that regex-shaped rules
catch pattern-shaped tells only; judgment calls about tone stay with the
human editing the draft, and the module does not pretend otherwise.
