# 0001: Typed data over MDX for case-study content

## Context

Three case studies share a rigid nine-section structure: summary, before,
system design, key decisions, human and machine roles, reliability, outcome,
reflection. The obvious tool for prose-heavy pages is MDX. The question was
whether this content is prose or data.

## Decision

Case studies live as typed TypeScript objects (`content/projects/*.ts`)
against a shared `CaseStudy` type, rendered by one layout component. Diagrams
are injected per page through a slug-to-component map so the data files stay
serializable.

## Consequences

A missing section is a compile error instead of a rendering surprise, and all
three studies render identically for free. The whole MDX toolchain stays out
of the build. The cost is that editing copy means editing a TypeScript file,
which is acceptable for a single-author site where every section is
structured anyway. Freeform prose with embedded components would tip the
balance back toward MDX; that need never appeared.
