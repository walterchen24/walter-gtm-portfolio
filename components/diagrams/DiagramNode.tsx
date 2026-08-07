import type { ComponentType } from "react";

/**
 * The three roles a step in one of our pipelines can be assigned to. This is
 * the single source of truth for how each role is styled (border, tint,
 * glyph, label) so the encoding stays identical across every diagram and the
 * legend. Border style + glyph + label carry the meaning; the background
 * tint is a subtle assist, never the only signal.
 */
export type Role = "deterministic" | "llm" | "human";

export type DiagramNodeProps = {
  role: Role;
  title: string;
  detail?: string;
  className?: string;
};

type GlyphProps = { className?: string };

function GearGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    >
      <circle cx="8" cy="8" r="2.4" />
      <path d="M8 1.4v2M8 12.6v2M1.4 8h2M12.6 8h2M3.3 3.3l1.4 1.4M11.3 11.3l1.4 1.4M3.3 12.7l1.4-1.4M11.3 4.7l1.4-1.4" />
    </svg>
  );
}

function SparkleGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M8 1.6c0 2.7 0.6 4.1 1.6 5.1l0.1 0.1c1 1 2.4 1.5 5.1 1.6-2.7 0.1-4.1 0.6-5.1 1.6-1 1-1.6 2.4-1.6 5.1-0.1-2.7-0.6-4.1-1.6-5.1-1-1-2.4-1.6-5.1-1.6 2.7-0.1 4.1-0.6 5.1-1.6 1-1 1.6-2.4 1.6-5.1z" />
    </svg>
  );
}

function PersonGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="4.6" r="2.2" />
      <path d="M2.8 14c0.35-3.1 2.4-5 5.2-5s4.85 1.9 5.2 5" />
    </svg>
  );
}

type RoleMeta = {
  /** Uppercase microlabel shown on every node and in the legend. */
  label: string;
  /** One-line legend definition. */
  description: string;
  /** Border style that encodes the role: solid, dashed, or double. */
  border: string;
  /** Subtle background tint. Never the sole signal for the role. */
  tint: string;
  Glyph: ComponentType<GlyphProps>;
};

export const ROLE_META: Record<Role, RoleMeta> = {
  deterministic: {
    label: "Deterministic",
    description: "scripted, runs identically every time",
    border: "border-[1.5px] border-solid border-line",
    tint: "bg-ink/5",
    Glyph: GearGlyph,
  },
  llm: {
    label: "AI-assisted",
    description: "model interpretation inside fixed contracts",
    border: "border-[1.5px] border-dashed border-line",
    tint: "bg-accent-soft",
    Glyph: SparkleGlyph,
  },
  human: {
    label: "Human decision",
    description: "judgment and authorization",
    border: "border-4 border-double border-line",
    tint: "bg-ink/10",
    Glyph: PersonGlyph,
  },
};

function joinClasses(...values: Array<string | undefined | false>): string {
  return values.filter(Boolean).join(" ");
}

/**
 * A single step in a workflow diagram. Rendered as real DOM text (selectable,
 * screen-readable) so the diagram doubles as a readable outline, not just a
 * picture. Role is communicated redundantly through border style, glyph, and
 * label — never through color alone.
 */
export default function DiagramNode({
  role,
  title,
  detail,
  className,
}: DiagramNodeProps) {
  const meta = ROLE_META[role];
  const Glyph = meta.Glyph;
  return (
    <div
      className={joinClasses(
        "flex flex-col gap-1.5 p-3",
        meta.border,
        meta.tint,
        className
      )}
    >
      <div className="flex items-center gap-1.5 text-ink-muted">
        <Glyph />
        <span className="text-[0.65rem] font-medium uppercase tracking-widest">
          {meta.label}
        </span>
      </div>
      <p className="text-sm font-medium leading-snug text-ink">{title}</p>
      {detail ? (
        <p className="text-xs leading-snug text-ink-muted">{detail}</p>
      ) : null}
    </div>
  );
}
