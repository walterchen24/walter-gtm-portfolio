"use client";

import { useId, useMemo, useState } from "react";
import CopyButton from "@/components/ui/CopyButton";
import type { DemoBuyer } from "@/data/demo/sb-demo";
import { checkDraft } from "@/lib/draft-guardrails";

export type DraftSource = "seeded" | "edited" | "model";

export type DraftState = {
  subject: string;
  bodyText: string;
  source: DraftSource;
};

/** The buyer's fixture draft, in the shape the editor works with (body paragraphs joined). */
export function seededDraftState(buyer: DemoBuyer): DraftState {
  return {
    subject: buyer.emailDraft.subject,
    bodyText: buyer.emailDraft.body.join("\n\n"),
    source: "seeded",
  };
}

type RewriteStatus = "idle" | "pending";

type DraftEditorProps = {
  buyer: DemoBuyer;
  draft: DraftState;
  onChange: (next: DraftState) => void;
};

/**
 * Inline-editable outreach draft: subject and body inputs, live guardrail
 * feedback on every keystroke, and a rewrite action that calls the demo's
 * model-backed API route (falling back to the seeded draft on failure).
 */
const STUB_MESSAGES = {
  sequence:
    "Stubbed connection. In production this enrolls the contact in an outreach sequence, and only after advisor approval and the seller's exclusion review.",
  crm: "Stubbed connection. In production this writes the draft and buyer activity to the CRM.",
} as const;

export default function DraftEditor({ buyer, draft, onChange }: DraftEditorProps) {
  const [rewriteStatus, setRewriteStatus] = useState<RewriteStatus>("idle");
  const [rewriteNote, setRewriteNote] = useState<string | null>(null);
  const [stubNote, setStubNote] = useState<string | null>(null);

  const subjectId = useId();
  const bodyId = useId();
  const guardrailsId = useId();

  const flags = useMemo(
    () => checkDraft(draft.subject, draft.bodyText),
    [draft.subject, draft.bodyText],
  );

  const seeded = seededDraftState(buyer);
  const isSameAsSeeded = draft.subject === seeded.subject && draft.bodyText === seeded.bodyText;
  const showRestore = draft.source !== "seeded" || !isSameAsSeeded;

  function handleSubjectChange(value: string) {
    onChange({ ...draft, subject: value, source: "edited" });
  }

  function handleBodyChange(value: string) {
    onChange({ ...draft, bodyText: value, source: "edited" });
  }

  function handleRestore() {
    onChange(seeded);
    setRewriteNote(null);
  }

  async function handleRewrite() {
    setRewriteStatus("pending");
    setRewriteNote(null);
    try {
      const response = await fetch("/api/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ buyerId: buyer.id }),
      });
      if (!response.ok) {
        setRewriteNote("Rewrite failed. Draft unchanged.");
        return;
      }
      const data = (await response.json()) as {
        subject: string;
        body: string[];
        source: "model" | "seeded";
      };
      onChange({ subject: data.subject, bodyText: data.body.join("\n\n"), source: data.source });
      if (data.source === "seeded") {
        setRewriteNote("Live model unavailable; restored the seeded draft.");
      }
    } catch {
      setRewriteNote("Rewrite failed. Draft unchanged.");
    } finally {
      setRewriteStatus("idle");
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-xs font-medium uppercase tracking-wide text-ink-muted">
          Drafted outreach
        </h4>
        <p className="mt-1 text-sm text-ink-muted">
          Anonymized by design; the draft never names the seller. Nothing sends from this demo.
        </p>
      </div>

      <div className="space-y-4 rounded border border-line p-4">
        <div>
          <label
            htmlFor={subjectId}
            className="block text-xs font-medium uppercase tracking-wide text-ink-muted"
          >
            Subject
          </label>
          <input
            id={subjectId}
            type="text"
            value={draft.subject}
            onChange={(event) => handleSubjectChange(event.target.value)}
            className="mt-1 w-full rounded border border-line bg-paper px-3 py-2 font-medium text-ink"
          />
        </div>

        <div>
          <label
            htmlFor={bodyId}
            className="block text-xs font-medium uppercase tracking-wide text-ink-muted"
          >
            Body
          </label>
          <textarea
            id={bodyId}
            rows={8}
            value={draft.bodyText}
            onChange={(event) => handleBodyChange(event.target.value)}
            aria-describedby={guardrailsId}
            className="mt-1 w-full rounded border border-line bg-paper px-3 py-2 font-sans text-sm text-ink"
          />
        </div>

        <div id={guardrailsId}>
          {flags.length === 0 ? (
            <p className="text-sm text-ink-muted">
              <span aria-hidden="true">&#10003; </span>
              Passes all guardrails.
            </p>
          ) : (
            <ul role="status" aria-live="polite" className="space-y-1">
              {flags.map((flag, index) => (
                <li key={`${flag.rule}-${index}`} className="text-sm text-ink">
                  <span aria-hidden="true">&#9888; </span>
                  {flag.rule}. Matched: &quot;{flag.match}&quot;
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleRewrite}
          disabled={rewriteStatus === "pending"}
          className="rounded border border-accent px-3 py-1.5 text-sm font-medium text-accent motion-safe:transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-50"
        >
          {rewriteStatus === "pending" ? "Rewriting..." : "Rewrite with AI"}
        </button>
        <CopyButton
          idleLabel="Copy draft"
          getText={() => `Subject: ${draft.subject}\n\n${draft.bodyText}`}
        />
        {showRestore && (
          <button
            type="button"
            onClick={handleRestore}
            className="rounded border border-line px-3 py-1.5 text-sm text-ink-muted motion-safe:transition-colors hover:border-accent hover:text-accent"
          >
            Restore original
          </button>
        )}
      </div>

      {rewriteNote && <p className="text-sm text-ink-muted">{rewriteNote}</p>}

      <p className="text-xs text-ink-muted">
        Rewrite calls a live model with the same guardrails and falls back to the seeded draft.
      </p>

      <div className="border-t border-line pt-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setStubNote(STUB_MESSAGES.sequence)}
            className="rounded border border-line px-3 py-1.5 text-sm font-medium text-ink motion-safe:transition-colors hover:border-accent"
          >
            Add to Sequence
          </button>
          <button
            type="button"
            onClick={() => setStubNote(STUB_MESSAGES.crm)}
            className="rounded border border-line px-3 py-1.5 text-sm font-medium text-ink motion-safe:transition-colors hover:border-accent"
          >
            Sync to CRM
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-sm text-ink-muted">
          {stubNote}
        </p>
      </div>
    </div>
  );
}
