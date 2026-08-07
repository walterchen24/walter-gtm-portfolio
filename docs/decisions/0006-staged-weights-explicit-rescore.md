# 0006: Staged weights with an explicit rescore

## Context

The scoring matrix lets a visitor reweight four categories and watch the
buyer list re-rank. The obvious interaction is live: drag a slider, the list
reorders instantly. It demos well for the first three seconds and then works
against the point, because four sliders that each trigger a cascade make the
ranking feel twitchy, and a half-adjusted weight set produces rankings nobody
intended.

## Decision

Weights are staged. Sliders edit a pending set that must total exactly 100%,
a visible indicator says when it does not, and a Rescore button applies the
staged set to the list in one step. The button stays disabled while the total
is wrong or nothing has changed.

## Consequences

Re-ranking always reflects a complete, intentional weight set, and the
percentage constraint makes the weights mean something (a share of the
decision, not an arbitrary knob). The interaction also mirrors how the real
pipeline treats scoring changes: staged, validated, then applied, never
mutated mid-flight. The cost is one extra click, which is the demonstration.
