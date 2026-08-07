import type { Maturity } from "@/lib/types";

type DotVariant = "filled" | "half" | "outline";

const MATURITY_DOT: Record<Maturity, DotVariant> = {
  Production: "filled",
  "Production workflow": "half",
  "Working pre-production demo": "outline",
};

function MaturityDot({ variant }: { variant: DotVariant }) {
  return (
    <svg
      viewBox="0 0 10 10"
      width="9"
      height="9"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="5"
        cy="5"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {variant === "filled" && <circle cx="5" cy="5" r="4" fill="currentColor" />}
      {variant === "half" && <path d="M5 1 A4 4 0 0 1 5 9 Z" fill="currentColor" />}
    </svg>
  );
}

/**
 * Small pill identifying a case study's maturity level. The three levels are
 * distinguished redundantly: dot fill (filled / half / outline) plus the
 * maturity text itself, never by color alone.
 */
export default function MaturityLabel({ maturity }: { maturity: Maturity }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-accent-soft px-2.5 py-1 text-xs font-medium text-ink">
      <MaturityDot variant={MATURITY_DOT[maturity]} />
      {maturity}
    </span>
  );
}
