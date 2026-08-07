# 0008: A privacy test as a permanent gate

## Context

The case studies describe real commercial systems in sanitized terms, and the
demo ships fictional fixtures that must stay fictional. A one-time privacy
review catches what exists at review time; it does nothing about the edit
someone makes six weeks later. The repo is public, and anything that lands in
a commit is permanent in history even if a later commit removes it.

## Decision

Privacy scanning is a unit test (`tests/privacy.test.ts`) that runs in the
same gate as everything else. It imports every module under `content/` and
`data/`, serializes all exports, and asserts no match for forbidden employer
and vendor names, email and phone patterns, credential shapes, internal
hostnames, or URLs of any kind. A companion test asserts the demo drafts
never name the fictional seller, mirroring the production pipeline's
anonymity review.

## Consequences

The privacy bar is enforced at write time, where it has to be: history cannot
be cleaned retroactively without rewriting it, so the correct design keeps
violations out of commits entirely. New content files must be added to the
scan imports, which is a visible gap rather than a silent one. The scan is
deliberately dumb (patterns, not judgment); it exists to make the careless
mistake impossible, while judgment about borderline claims stays a human
review step.
