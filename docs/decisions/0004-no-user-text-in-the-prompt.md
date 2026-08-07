# 0004: The rewrite route accepts only fixture ids

## Context

The draft rewrite endpoint (`app/api/draft`) is a public, unauthenticated
route backed by a paid API key. The natural design would send the user's
edited draft to the model for improvement. That design has two problems:
arbitrary user text in the prompt is a prompt-injection surface, and
arbitrary input sizes make cost unbounded.

## Decision

The route accepts one field: a buyer id that must match the fixture set. The
prompt is assembled entirely server-side from version-controlled fixture data
and a fixed instruction block. User edits never leave the browser; the
rewrite regenerates from the fixtures instead of transforming the user's
text.

## Consequences

There is no input a caller can craft that changes what reaches the model, so
the injection surface is closed by construction rather than by filtering.
Cost per request is bounded by a fixed prompt and a small `max_tokens`. The
loss is real: "improve my edit" would be a nicer feature than "regenerate."
For a public demo on a personal key, the boundary is worth more than the
feature, and the seeded fallback keeps the button meaningful even with the
key removed.
