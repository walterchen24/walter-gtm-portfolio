"use client";

import { useState } from "react";
import type { DeferTrigger } from "@/lib/types";
import type { DecisionRecord } from "@/lib/prototype-reducer";
import DeferPicker from "./DeferPicker";

type DecisionPanelProps = {
  decision?: DecisionRecord;
  onApprove: () => void;
  onEdit: () => void;
  onDefer: (trigger: DeferTrigger) => void;
};

export default function DecisionPanel({ decision, onApprove, onEdit, onDefer }: DecisionPanelProps) {
  const [showDeferPicker, setShowDeferPicker] = useState(false);
  const [reconsidering, setReconsidering] = useState(false);

  const showDeferredConfirmation = decision?.status === "deferred" && !reconsidering;

  if (showDeferredConfirmation) {
    return (
      <div className="space-y-4">
        <p className="text-ink">Deferred. Suggested review trigger: {decision?.deferTrigger}.</p>
        <button
          type="button"
          onClick={() => setReconsidering(true)}
          className="rounded border border-line px-4 py-2 text-sm text-ink motion-safe:transition-colors hover:border-accent"
        >
          Reconsider now
        </button>
      </div>
    );
  }

  if (showDeferPicker) {
    return (
      <DeferPicker
        onConfirm={(trigger) => {
          onDefer(trigger);
          setShowDeferPicker(false);
          setReconsidering(false);
        }}
        onCancel={() => setShowDeferPicker(false)}
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">
        Approval sends nothing. It marks the hypothesis ready for a partner to act on.
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onApprove}
          className="rounded bg-accent px-4 py-2 text-sm font-medium text-paper motion-safe:transition-colors hover:opacity-90"
        >
          Approve for partner review
        </button>
        <button
          type="button"
          onClick={onEdit}
          className="rounded border border-line px-4 py-2 text-sm text-ink motion-safe:transition-colors hover:border-accent"
        >
          Edit hypothesis
        </button>
        <button
          type="button"
          onClick={() => setShowDeferPicker(true)}
          className="rounded border border-line px-4 py-2 text-sm text-ink motion-safe:transition-colors hover:border-accent"
        >
          Defer and monitor
        </button>
      </div>
    </div>
  );
}
