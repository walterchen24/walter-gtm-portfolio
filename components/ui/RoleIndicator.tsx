import type { WorkRole } from "@/lib/types";

const ROLE_LABEL: Record<WorkRole, string> = {
  deterministic: "Deterministic",
  llm: "AI-assisted",
  human: "Human review",
};

// Border style is the primary shape-based encoding, redundant with the glyph
// and (when shown) the label, so meaning never rests on color alone.
const ROLE_BORDER: Record<WorkRole, string> = {
  deterministic: "border border-solid border-ink/50",
  llm: "border border-dashed border-ink/50",
  human: "border-[3px] border-double border-ink/50",
};

function RoleGlyph({ role }: { role: WorkRole }) {
  switch (role) {
    case "deterministic":
      // Gear: ring plus radial ticks.
      return (
        <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true" className="shrink-0">
          <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.4 1.4M11.55 11.55l1.4 1.4M3.05 12.95l1.4-1.4M11.55 4.45l1.4-1.4"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "llm":
      // Sparkle, outline only.
      return (
        <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true" className="shrink-0">
          <path
            d="M8 1.5 L9.5 6.5 L14.5 8 L9.5 9.5 L8 14.5 L6.5 9.5 L1.5 8 L6.5 6.5 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "human":
      // Person: head and shoulders.
      return (
        <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true" className="shrink-0">
          <circle cx="8" cy="4.5" r="2.25" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M3.25 14c0-2.9 2.1-4.5 4.75-4.5s4.75 1.6 4.75 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * Chip identifying who or what performs an activity: deterministic code,
 * an LLM under human-set judgment, or a human. Encoding matches the system
 * diagrams: solid border = deterministic, dashed = llm, double = human, each
 * paired with its own glyph and (by default) a text label.
 */
export default function RoleIndicator({
  role,
  showLabel = true,
}: {
  role: WorkRole;
  showLabel?: boolean;
}) {
  const label = ROLE_LABEL[role];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-ink ${ROLE_BORDER[role]}`}
      aria-label={showLabel ? undefined : label}
    >
      <RoleGlyph role={role} />
      {showLabel && label}
    </span>
  );
}
