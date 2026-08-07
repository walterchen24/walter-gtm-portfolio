# 0007: CSS subgrid for aligned card rows

## Context

The landing page shows three work cards side by side, each with a category
label, title, summary, metrics block, and footer link. With different text
lengths, the metrics divider landed at a different height in each card, which
reads as sloppy at exactly the moment a visitor is forming a first
impression. Classic fixes: fixed-height text regions (brittle across
viewports), JavaScript measurement (a dependency for layout), or accepting
the misalignment.

## Decision

The card grid uses CSS subgrid. The parent grid defines the row tracks, each
card spans them with `grid-template-rows: subgrid`, and every row sizes to
the tallest content across all three cards. Shorter summaries get whitespace;
dividers and footers share exact lines.

## Consequences

Alignment holds at every width with no measurement code and no magic
numbers, and card content can change without breaking it. Browsers without
subgrid support fall back to per-card auto rows, which is the original
misalignment rather than a broken layout. The mobile layout opts out
entirely, stacking cards with explicit ordering so the demo button can
follow the first card.
