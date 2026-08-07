import type { CategoryId, ScoringCategory } from "@/data/prototype/sb-demo";
import type { Weights } from "@/lib/sb-demo-score";

type ScoringMatrixProps = {
  categories: ScoringCategory[];
  weights: Weights;
  onWeightChange: (id: CategoryId, value: number) => void;
  onReset: () => void;
  /** Screen-reader-only announcement of the current top-ranked buyer, updated by the parent only when it changes. */
  announcement: string;
};

/** Four weight sliders that drive the buyer ranking below, plus a reset and a live-region announcement of the new leader. */
export default function ScoringMatrix({
  categories,
  weights,
  onWeightChange,
  onReset,
  announcement,
}: ScoringMatrixProps) {
  return (
    <section aria-labelledby="scoring-heading" className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 id="scoring-heading" className="font-serif text-2xl text-ink">
            Sourcing parameters
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Adjust the scoring weights. The buyer list re-ranks as you change them.
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="rounded border border-line px-3 py-1.5 text-sm text-ink-muted motion-safe:transition-colors hover:border-accent hover:text-accent"
        >
          Reset to recommended
        </button>
      </div>

      <div className="space-y-5">
        {categories.map((category) => {
          const value = weights[category.id] ?? 0;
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
                  max={10}
                  step={1}
                  value={value}
                  onChange={(event) => onWeightChange(category.id, Number(event.target.value))}
                  style={{ accentColor: "var(--color-accent)" }}
                  className="w-full"
                />
                <span className="w-12 shrink-0 text-right text-sm tabular-nums text-ink">
                  {value}/10
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
