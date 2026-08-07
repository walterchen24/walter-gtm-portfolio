# 0002: No component library

## Context

The site needs roughly a dozen small components: tags, cards, tables, a copy
button, diagram primitives, form inputs for the demo. Component libraries
(shadcn/ui, Radix) are the default answer, and the build had a hard deadline.

## Decision

Every component is hand-written. The design system is a single Tailwind v4
`@theme` block in `globals.css`: six color tokens, two font families, one
focus style, one reduced-motion rule.

## Consequences

Setup time for a library would have exceeded the time to write the components
it would have provided, and the restrained editorial look was easier to hit
from scratch than by overriding someone else's defaults. Every rendered
element is code that can be read in one sitting. The tradeoff is owning
accessibility details (focus management, aria wiring, native elements
everywhere) instead of inheriting them, which the test suite and browser
passes cover. A form-heavy or team-maintained project would justify the
library; a portfolio does not.
