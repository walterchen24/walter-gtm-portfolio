import type { CategoryId, ScoringCategory } from "@/data/demo/sb-demo";
import type { Weights } from "@/lib/sb-demo-score";

type ScoringMatrixProps = {
  categories: ScoringCategory[];
  /** Bound to the sliders; not used for ranking until "Rescore buyers" applies it. */
  pendingWeights: Weights;
  /** The weights currently driving the ranked list below, for the dirty check. */
  appliedWeights: Weights;
  onPendingChange: (id: CategoryId, value: number) => void;
  onReset: () => void;
  onRescore: () => void;
  /** Screen-reader-only announcement, updated by the parent only when a rescore happens. */
  announcement: string;
};

/**
 * Percentage weight sliders for the four scoring categories. Dragging a
 * slider only updates the pending weights; the buyer list below does not
 * re-rank until "Rescore buyers" is clicked, which requires the pending
 * weights to total exactly 100% and to differ from what is currently applied.
 */
export default function ScoringMatrix({
  categories,
  pendingWeights,
  appliedWeights,
  onPendingChange,
  onReset,
  onRescore,
  announcement,
}: ScoringMatrixProps) {
  const total = categories.reduce((sum, category) => sum + (pendingWeights[category.id] ?? 0), 0);
  const isDirty = categories.some(
    (category) => pendingWeights[category.id] !== appliedWeights[category.id],
  );
  const totalIsValid = total === 100;
  const canRescore = totalIsValid && isDirty;

  return (
    <section aria-labelledby="scoring-heading" className="space-y-6">
      <div>
        <h2 id="scoring-heading" className="font-serif text-2xl text-ink">
          Scoring Matrix
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Adjust the category weights. Weights must total 100%. Rescoring is explicit so you can
          stage changes first.
        </p>
      </div>

      <div className="space-y-5">
        {categories.map((category) => {
          const value = pendingWeights[category.id] ?? 0;
          const inputId = `weight-${category.id}`;
          return (
            <div
              key={category.id}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6"
            >
              <label htmlFor={inputId} className="sm:w-56 sm:shrink-0">
                <span className="block text-sm font-medium text-ink">{category.label}</span>
                <span className="block text-sm text-ink-muted">{category.description}</span>
              </label>
              <div className="flex flex-1 items-center gap-3">
                <input
                  id={inputId}
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={value}
                  onChange={(event) => onPendingChange(category.id, Number(event.target.value))}
                  style={{ accentColor: "var(--color-accent)" }}
                  className="w-full"
                />
                <span className="w-12 shrink-0 text-right text-sm tabular-nums text-ink">
                  {value}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
        <p role="status" className="text-sm text-ink">
          {totalIsValid ? (
            <span className="text-ink-muted">Total: 100%</span>
          ) : (
            <span>
              <span aria-hidden="true">&#9888; </span>
              {`Total: ${total}%. Adjust weights to total 100% before rescoring.`}
            </span>
          )}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onReset}
            className="rounded border border-line px-3 py-1.5 text-sm text-ink-muted motion-safe:transition-colors hover:border-accent hover:text-accent"
          >
            Reset to recommended
          </button>
          <button
            type="button"
            onClick={onRescore}
            disabled={!canRescore}
            className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-paper motion-safe:transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:opacity-40"
          >
            Rescore buyers
          </button>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
