import { ROLE_META, type Role } from "./DiagramNode";

const ROLE_ORDER: Role[] = ["deterministic", "llm", "human"];

/**
 * The role key, rendered under every diagram. Reuses DiagramNode's
 * ROLE_META so the border style, tint, glyph, and label are guaranteed to
 * match what appears on every node in every flow.
 */
export default function RoleLegend() {
  return (
    <ul aria-label="Diagram role legend" className="flex flex-wrap gap-3">
      {ROLE_ORDER.map((role) => {
        const meta = ROLE_META[role];
        const Glyph = meta.Glyph;
        return (
          <li
            key={role}
            className={`flex items-start gap-2 px-3 py-2 text-xs ${meta.border} ${meta.tint}`}
          >
            <span className="mt-0.5 text-ink-muted" aria-hidden="true">
              <Glyph />
            </span>
            <span className="flex flex-col gap-0.5 leading-tight">
              <span className="text-[0.65rem] font-medium uppercase tracking-widest text-ink-muted">
                {meta.label}
              </span>
              <span className="text-ink-muted">{meta.description}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
