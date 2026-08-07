import type { Decision } from "@/lib/types";

const TERM_CLASS = "text-xs font-medium uppercase tracking-wide text-ink-muted";
const DETAIL_CLASS = "mt-1 max-w-[65ch] text-ink";

/** A single numbered key decision: tradeoff, decision, and consequence. */
export default function DecisionCard({
  decision,
  index,
}: {
  decision: Decision;
  index: number;
}) {
  return (
    <article className="rounded-lg border border-line p-6">
      <h3 className="flex items-baseline gap-3 font-serif text-xl text-ink">
        <span aria-hidden="true" className="font-sans text-sm text-ink-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
        {decision.title}
      </h3>
      <dl className="mt-4 space-y-4">
        <div>
          <dt className={TERM_CLASS}>Tradeoff</dt>
          <dd className={DETAIL_CLASS}>{decision.tradeoff}</dd>
        </div>
        <div>
          <dt className={TERM_CLASS}>Decision</dt>
          <dd className={DETAIL_CLASS}>{decision.decision}</dd>
        </div>
        <div>
          <dt className={TERM_CLASS}>Consequence</dt>
          <dd className={DETAIL_CLASS}>{decision.consequence}</dd>
        </div>
      </dl>
    </article>
  );
}
