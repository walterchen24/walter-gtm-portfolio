"use client";

import { useId, useState, type FormEvent } from "react";
import type { DeferTrigger } from "@/lib/types";

const DEFER_TRIGGERS: DeferTrigger[] = [
  "Another leadership change",
  "Additional hiring activity",
  "A warm introduction becomes available",
  "Review again in 30 days",
];

type DeferPickerProps = {
  onConfirm: (trigger: DeferTrigger) => void;
  onCancel: () => void;
};

export default function DeferPicker({ onConfirm, onCancel }: DeferPickerProps) {
  const [selected, setSelected] = useState<DeferTrigger>(DEFER_TRIGGERS[0]);
  const groupName = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onConfirm(selected);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <fieldset>
        <legend className="text-sm text-ink">Review this account again when:</legend>
        <div className="mt-3 space-y-2">
          {DEFER_TRIGGERS.map((trigger) => {
            const optionId = `${groupName}-${trigger}`;
            return (
              <div key={trigger} className="flex items-center gap-2">
                <input
                  type="radio"
                  id={optionId}
                  name={groupName}
                  value={trigger}
                  checked={selected === trigger}
                  onChange={() => setSelected(trigger)}
                  className="h-4 w-4 border-line text-accent"
                />
                <label htmlFor={optionId} className="text-sm text-ink">
                  {trigger}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>
      <div className="flex gap-3">
        <button
          type="submit"
          className="rounded bg-accent px-4 py-2 text-sm font-medium text-paper motion-safe:transition-colors hover:opacity-90"
        >
          Confirm defer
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
