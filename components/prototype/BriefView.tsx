"use client";

import type { Account, Hypothesis } from "@/lib/types";
import { SIGNAL_TYPE_LABELS, buildBriefText, formatObservedAt, resolveSignals } from "@/lib/brief";
import type { BriefDecision } from "@/lib/brief";
import CopyButton from "@/components/ui/CopyButton";

type BriefViewProps = {
  account: Account;
  hypothesis: Hypothesis;
  decision: BriefDecision;
};

const headingClassName = "font-serif text-lg text-ink";

export default function BriefView({ account, hypothesis, decision }: BriefViewProps) {
  const evidence = resolveSignals(account, hypothesis.supportingSignalIds);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <CopyButton
          getText={() => buildBriefText(account, hypothesis, decision)}
          idleLabel="Copy brief"
        />
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded border border-line px-3 py-1.5 text-sm text-ink motion-safe:transition-colors hover:border-accent"
        >
          Print brief
        </button>
      </div>

      <section aria-labelledby="brief-account">
        <h3 id="brief-account" className={headingClassName}>
          Account
        </h3>
        <dl className="mt-2 space-y-1 text-sm">
          <div className="flex gap-2">
            <dt className="font-medium text-ink">Name</dt>
            <dd className="text-ink-muted">{account.name}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-ink">Industry</dt>
            <dd className="text-ink-muted">{account.industry}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-ink">Scale</dt>
            <dd className="text-ink-muted">{account.scale}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="brief-opportunity">
        <h3 id="brief-opportunity" className={headingClassName}>
          Opportunity hypothesis
        </h3>
        <p className="mt-2 text-sm text-ink">{hypothesis.change}</p>
        <p className="mt-2 text-sm text-ink">{hypothesis.potentialNeed}</p>
      </section>

      <section aria-labelledby="brief-evidence">
        <h3 id="brief-evidence" className={headingClassName}>
          Evidence summary
        </h3>
        <ul className="mt-2 space-y-2 text-sm">
          {evidence.map((signal) => (
            <li key={signal.id} className="text-ink">
              <span className="font-medium">{SIGNAL_TYPE_LABELS[signal.type]}:</span>{" "}
              {signal.observation}{" "}
              <span className="text-ink-muted">
                ({signal.sourceCategory}, {formatObservedAt(signal.observedAt)})
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="brief-relationship">
        <h3 id="brief-relationship" className={headingClassName}>
          Relationship path
        </h3>
        <p className="mt-2 text-sm text-ink">{hypothesis.bestAccessPath}</p>
        <ul className="mt-2 space-y-2 text-sm">
          {account.relationships.map((relationship) => (
            <li key={relationship.id} className="text-ink-muted">
              <span className="font-medium text-ink">{relationship.contactName}</span>,{" "}
              {relationship.role} ({relationship.relationshipStrength} relationship, owner:{" "}
              {relationship.relationshipOwner}). {relationship.lastInteraction}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="brief-opener">
        <h3 id="brief-opener" className={headingClassName}>
          Suggested opener
        </h3>
        <p className="mt-2 text-sm text-ink">{hypothesis.suggestedOpener}</p>
      </section>

      <section aria-labelledby="brief-risks">
        <h3 id="brief-risks" className={headingClassName}>
          Risks and unknowns
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink">
          {hypothesis.counterSignals.map((item) => (
            <li key={`counter-${item}`}>{item}</li>
          ))}
          {hypothesis.unknowns.map((item) => (
            <li key={`unknown-${item}`}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="brief-action">
        <h3 id="brief-action" className={headingClassName}>
          Recommended next action
        </h3>
        <p className="mt-2 text-sm text-ink">{hypothesis.recommendedAction}</p>
      </section>
    </div>
  );
}
