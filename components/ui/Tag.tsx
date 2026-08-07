import type { ReactNode } from "react";

/** Tiny uppercase tracked label used for tags and platform categories. */
export default function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded border border-line px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-ink-muted">
      {children}
    </span>
  );
}
