import type { Account, Hypothesis } from "@/lib/types";
import { SIGNAL_TYPE_LABELS, resolveSignals } from "@/lib/brief";
import ConfidenceChip from "./ConfidenceChip";

type HypothesisPanelProps = {
  account: Account;
  hypothesis: Hypothesis;
  edited: boolean;
  onEdit: () => void;
  onContinue: () => void;
};

function ListOrNone({ items }: { items: string[] }) {
  if (items.length === 0) {
    return <p className="text-ink-muted">None noted.</p>;
  }
  return (
    <ul className="list-disc space-y-1 pl-5 text-ink">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function HypothesisPanel({
  account,
  hypothesis,
  edited,
  onEdit,
  onContinue,
}: HypothesisPanelProps) {
  const evidence = resolveSignals(account, hypothesis.supportingSignalIds);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-muted">Hypothesis for {account.name}</p>
        {edited && (
          <span className="rounded-full border border-accent px-2.5 py-1 text-xs font-medium text-accent">
            Edited
          </span>
        )}
      </div>

      <dl className="space-y-5">
        <div>
          <dt className="text-xs uppercase tracking-wide text-ink-muted">What changed</dt>
          <dd className="mt-1 text-ink">{hypothesis.change}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-ink-muted">
            Why it may create a need
          </dt>
          <dd className="mt-1 text-ink">{hypothesis.potentialNeed}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-ink-muted">Likely owner</dt>
          <dd className="mt-1 text-ink">{hypothesis.likelyOwner}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-ink-muted">
            Relevant capability
          </dt>
          <dd className="mt-1 text-ink">{hypothesis.relevantCapability}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-ink-muted">
            Best relationship path
          </dt>
          <dd className="mt-1 text-ink">{hypothesis.bestAccessPath}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-ink-muted">Confidence</dt>
          <dd className="mt-1">
            <ConfidenceChip confidence={hypothesis.confidence} />
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-ink-muted">Evidence used</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {evidence.map((signal) => (
              <span
                key={signal.id}
                className="rounded-full bg-accent-soft px-2.5 py-1 text-xs text-accent"
              >
                {SIGNAL_TYPE_LABELS[signal.type]} &middot; {signal.sourceCategory}
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-ink-muted">Counter-signals</dt>
          <dd className="mt-1">
            <ListOrNone items={hypothesis.counterSignals} />
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-ink-muted">Unknowns</dt>
          <dd className="mt-1">
            <ListOrNone items={hypothesis.unknowns} />
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onEdit}
          className="rounded border border-line px-4 py-2 text-sm text-ink motion-safe:transition-colors hover:border-accent"
        >
          Edit hypothesis
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="rounded bg-accent px-4 py-2 text-sm font-medium text-paper motion-safe:transition-colors hover:opacity-90"
        >
          Continue to decision
        </button>
      </div>
    </div>
  );
}
