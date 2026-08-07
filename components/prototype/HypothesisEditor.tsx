"use client";

import { useId, useState, type FormEvent } from "react";
import type { Confidence, Hypothesis } from "@/lib/types";

type EditableFields = Pick<
  Hypothesis,
  | "change"
  | "potentialNeed"
  | "likelyOwner"
  | "relevantCapability"
  | "bestAccessPath"
  | "recommendedAction"
  | "confidence"
>;

type HypothesisEditorProps = {
  hypothesis: Hypothesis;
  onSave: (patch: Partial<Hypothesis>) => void;
  onCancel: () => void;
};

const CONFIDENCE_OPTIONS: Confidence[] = ["high", "medium", "low"];

const fieldClassName =
  "mt-1 w-full rounded border border-line bg-paper p-2 text-sm text-ink";
const labelClassName = "text-xs uppercase tracking-wide text-ink-muted";

export default function HypothesisEditor({ hypothesis, onSave, onCancel }: HypothesisEditorProps) {
  const [form, setForm] = useState<EditableFields>({
    change: hypothesis.change,
    potentialNeed: hypothesis.potentialNeed,
    likelyOwner: hypothesis.likelyOwner,
    relevantCapability: hypothesis.relevantCapability,
    bestAccessPath: hypothesis.bestAccessPath,
    recommendedAction: hypothesis.recommendedAction,
    confidence: hypothesis.confidence,
  });
  const formId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(form);
  }

  function updateField<K extends keyof EditableFields>(key: K, value: EditableFields[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-label="Edit hypothesis">
      <div>
        <label htmlFor={`${formId}-change`} className={labelClassName}>
          What changed
        </label>
        <textarea
          id={`${formId}-change`}
          value={form.change}
          onChange={(event) => updateField("change", event.target.value)}
          rows={2}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-need`} className={labelClassName}>
          Why it may create a need
        </label>
        <textarea
          id={`${formId}-need`}
          value={form.potentialNeed}
          onChange={(event) => updateField("potentialNeed", event.target.value)}
          rows={3}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-owner`} className={labelClassName}>
          Likely owner
        </label>
        <input
          id={`${formId}-owner`}
          type="text"
          value={form.likelyOwner}
          onChange={(event) => updateField("likelyOwner", event.target.value)}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-capability`} className={labelClassName}>
          Relevant capability
        </label>
        <input
          id={`${formId}-capability`}
          type="text"
          value={form.relevantCapability}
          onChange={(event) => updateField("relevantCapability", event.target.value)}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-access`} className={labelClassName}>
          Best relationship path
        </label>
        <textarea
          id={`${formId}-access`}
          value={form.bestAccessPath}
          onChange={(event) => updateField("bestAccessPath", event.target.value)}
          rows={2}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-action`} className={labelClassName}>
          Recommended next action
        </label>
        <textarea
          id={`${formId}-action`}
          value={form.recommendedAction}
          onChange={(event) => updateField("recommendedAction", event.target.value)}
          rows={2}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-confidence`} className={labelClassName}>
          Confidence
        </label>
        <select
          id={`${formId}-confidence`}
          value={form.confidence}
          onChange={(event) => updateField("confidence", event.target.value as Confidence)}
          className={`${fieldClassName} w-auto`}
        >
          {CONFIDENCE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="rounded bg-accent px-4 py-2 text-sm font-medium text-paper motion-safe:transition-colors hover:opacity-90"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded border border-line px-4 py-2 text-sm text-ink motion-safe:transition-colors hover:border-accent"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
