import Tag from "@/components/ui/Tag";
import CopyButton from "@/components/ui/CopyButton";
import { scoringCategories, type DemoBuyer } from "@/data/prototype/sb-demo";
import { tierFor, weightedScore, type Tier, type Weights } from "@/lib/sb-demo-score";

const SECTION_LABEL_CLASS = "text-xs font-medium uppercase tracking-wide text-ink-muted";

const CATEGORY_LABELS = Object.fromEntries(
  scoringCategories.map((category) => [category.id, category.label]),
);

// Tier is distinguished by text plus a dot-fill glyph, never by color alone.
const TIER_GLYPH: Record<Tier, string> = {
  "Tier 1": "●", // filled
  "Tier 2": "◐", // half
  "Tier 3": "○", // outline
};

function draftText(buyer: DemoBuyer): string {
  return `Subject: ${buyer.emailDraft.subject}\n\n${buyer.emailDraft.body.join("\n\n")}`;
}

type BuyerRowProps = {
  buyer: DemoBuyer;
  rank: number;
  weights: Weights;
  isExpanded: boolean;
  onToggle: () => void;
};

/** One buyer in the ranked list: a collapsed summary row, expandable to full analysis and the outreach draft. */
export default function BuyerRow({ buyer, rank, weights, isExpanded, onToggle }: BuyerRowProps) {
  const score = weightedScore(buyer, weights);
  const tier = tierFor(score);
  const headingId = `buyer-${buyer.id}-heading`;
  const panelId = `buyer-${buyer.id}-panel`;

  return (
    <div className="border-b border-line last:border-b-0">
      <button
        type="button"
        id={headingId}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={onToggle}
        className="grid w-full grid-cols-[auto_1fr_auto] items-start gap-x-3 gap-y-1 py-4 text-left motion-safe:transition-colors hover:bg-accent-soft/60"
      >
        <span className="row-span-2 flex items-center gap-2 self-start pt-0.5">
          <span
            aria-hidden="true"
            className={`inline-block text-ink-muted motion-safe:transition-transform motion-safe:duration-150 ${
              isExpanded ? "rotate-90" : ""
            }`}
          >
            &rsaquo;
          </span>
          <span className="w-5 shrink-0 text-sm tabular-nums text-ink-muted">{rank}</span>
        </span>

        <span className="min-w-0 font-serif text-lg text-ink">{buyer.name}</span>

        <span className="row-span-2 flex flex-col items-end gap-1 self-start sm:flex-row sm:items-center sm:gap-3">
          <span className="text-sm font-medium tabular-nums text-accent">
            {score.toFixed(1)}/10
          </span>
          <Tag>
            <span aria-hidden="true">{TIER_GLYPH[tier]}</span> {tier}
          </Tag>
        </span>

        <span className="min-w-0 text-sm text-ink-muted">{buyer.descriptor}</span>
      </button>

      {isExpanded && (
        <div id={panelId} role="region" aria-labelledby={headingId} className="space-y-6 pb-6 pl-9">
          <p className="text-sm text-ink-muted">
            <span aria-hidden="true">&#10003; </span>
            {buyer.verification}
          </p>

          <div className="space-y-2">
            <h4 className={SECTION_LABEL_CLASS}>Why this buyer</h4>
            {buyer.analysis.map((paragraph) => (
              <p key={paragraph} className="text-sm text-ink">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className={SECTION_LABEL_CLASS}>Category scores</h4>
            <ul className="space-y-3">
              {buyer.scores.map((categoryScore) => {
                const weight = weights[categoryScore.category] ?? 0;
                return (
                  <li key={categoryScore.category}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm text-ink">
                        {CATEGORY_LABELS[categoryScore.category]}{" "}
                        <span className="text-ink-muted">&middot; weight {weight}</span>
                      </span>
                      <span className="shrink-0 text-sm font-medium tabular-nums text-ink">
                        {categoryScore.score}/10
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-line" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${(categoryScore.score / 10) * 100}%` }}
                      />
                    </div>
                    <p className="mt-1 text-sm text-ink-muted">{categoryScore.note}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className={SECTION_LABEL_CLASS}>Drafted outreach</h4>
            <p className="text-sm text-ink-muted">
              Anonymized by design: the draft never names the seller. Nothing sends from this
              demo.
            </p>
            <div className="rounded border border-line p-4">
              <p className="font-medium text-ink">
                <span className="text-ink-muted">Subject: </span>
                {buyer.emailDraft.subject}
              </p>
              <div className="mt-3 space-y-3">
                {buyer.emailDraft.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm text-ink">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <CopyButton idleLabel="Copy draft" getText={() => draftText(buyer)} />
          </div>
        </div>
      )}
    </div>
  );
}
