"use client";

import { useId, useState } from "react";
import type { Signal } from "@/lib/types";
import { SIGNAL_TYPE_LABELS, formatObservedAt } from "@/lib/brief";
import ConfidenceChip from "./ConfidenceChip";

export default function SignalCard({ signal }: { signal: Signal }) {
  const [expanded, setExpanded] = useState(false);
  const bodyId = useId();

  return (
    <li className="rounded-lg border border-line bg-paper">
      <div className="flex flex-wrap items-center gap-3 p-4">
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
          {SIGNAL_TYPE_LABELS[signal.type]}
        </span>
        <span className="text-xs uppercase tracking-wide text-ink-muted">
          {signal.sourceCategory}
        </span>
        <span className="text-xs text-ink-muted">{formatObservedAt(signal.observedAt)}</span>
        <ConfidenceChip confidence={signal.confidence} />
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={bodyId}
          onClick={() => setExpanded((value) => !value)}
          className="ml-auto rounded border border-line px-2.5 py-1 text-xs text-ink motion-safe:transition-colors hover:border-accent"
        >
          {expanded ? "Hide detail" : "Show detail"}
        </button>
      </div>
      <div id={bodyId} hidden={!expanded} className="border-t border-line px-4 py-3 text-sm">
        <p className="text-ink">{signal.observation}</p>
        <p className="mt-2 text-ink-muted">
          <span className="font-medium text-ink">Why it may matter: </span>
          {signal.relevance}
        </p>
      </div>
    </li>
  );
}
