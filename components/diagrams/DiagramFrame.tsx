import type { ReactNode } from "react";
import RoleLegend from "./RoleLegend";
import ScrollRegion from "./ScrollRegion";

export type DiagramFrameProps = {
  /** Prose description of the full sequence, read by screen readers only. */
  label: string;
  /** Visible caption, printed under the legend like a figure note. */
  caption: string;
  children: ReactNode;
};

/**
 * Wraps a workflow diagram the way a good report wraps a figure: a
 * horizontal-scroll region for the diagram itself, the role key underneath,
 * then a muted caption. No card chrome, no decoration — rules above each
 * section, generous whitespace, and the content stands as the evidence.
 */
export default function DiagramFrame({
  label,
  caption,
  children,
}: DiagramFrameProps) {
  return (
    <figure role="group" aria-label={label}>
      <div className="border-t border-line py-6">
        <ScrollRegion>{children}</ScrollRegion>
      </div>
      <div className="border-t border-line py-4">
        <RoleLegend />
      </div>
      <figcaption className="border-t border-line pt-4 text-sm text-ink-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
