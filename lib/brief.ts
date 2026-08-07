// Builds the deterministic plain-text partner brief. Shared by BriefView
// (on-screen rendering) and CopyButton (clipboard text) so the two never
// drift from each other, and by tests that assert on its structure.

import type { Account, DeferTrigger, Hypothesis, Signal, SignalType } from "@/lib/types";

export type BriefDecision = {
  status: "approved" | "deferred";
  deferTrigger?: DeferTrigger;
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Formats an ISO "YYYY-MM-DD" date as "Mon YYYY" (e.g. "Jul 2026") without
 * going through Date parsing, so output cannot drift with the runtime's
 * timezone.
 */
export function formatObservedAt(dateIso: string): string {
  const [year, month] = dateIso.split("-");
  const monthName = MONTHS[Number(month) - 1] ?? month;
  return `${monthName} ${year}`;
}

/** Shared display labels for signal types, used by both the brief and the evidence cards. */
export const SIGNAL_TYPE_LABELS: Record<SignalType, string> = {
  leadership: "Leadership change",
  hiring: "Hiring cluster",
  strategy: "Strategy",
  technology: "Technology",
  competition: "Competition",
  engagement: "Engagement",
};

/** Resolves supportingSignalIds to Signal records, preserving hypothesis order and dropping unmatched ids. */
export function resolveSignals(account: Account, signalIds: string[]): Signal[] {
  const byId = new Map(account.signals.map((signal) => [signal.id, signal]));
  const resolved: Signal[] = [];
  for (const id of signalIds) {
    const signal = byId.get(id);
    if (signal) resolved.push(signal);
  }
  return resolved;
}

function describeDecision(decision: BriefDecision): string {
  if (decision.status === "approved") {
    return "Approved for partner review.";
  }
  const trigger = decision.deferTrigger
    ? ` Suggested review trigger: ${decision.deferTrigger}.`
    : "";
  return `Deferred.${trigger}`;
}

/**
 * Deterministic plain-text brief with seven labeled sections, in a fixed
 * order: Account, Opportunity hypothesis, Evidence summary, Relationship
 * path, Suggested opener, Risks and unknowns, Recommended next action.
 */
export function buildBriefText(
  account: Account,
  hypothesis: Hypothesis,
  decision: BriefDecision,
): string {
  const evidence = resolveSignals(account, hypothesis.supportingSignalIds);
  const lines: string[] = [];

  lines.push("ACCOUNT");
  lines.push(`Name: ${account.name}`);
  lines.push(`Industry: ${account.industry}`);
  lines.push(`Scale: ${account.scale}`);
  lines.push("");

  lines.push("OPPORTUNITY HYPOTHESIS");
  lines.push(`Change: ${hypothesis.change}`);
  lines.push(`Potential need: ${hypothesis.potentialNeed}`);
  lines.push("");

  lines.push("EVIDENCE SUMMARY");
  if (evidence.length === 0) {
    lines.push("No supporting signals on file.");
  } else {
    for (const signal of evidence) {
      lines.push(
        `- [${SIGNAL_TYPE_LABELS[signal.type]}] ${signal.observation} (${signal.sourceCategory}, ${formatObservedAt(signal.observedAt)})`,
      );
    }
  }
  lines.push("");

  lines.push("RELATIONSHIP PATH");
  lines.push(`Best access path: ${hypothesis.bestAccessPath}`);
  for (const relationship of account.relationships) {
    lines.push(
      `- ${relationship.contactName}, ${relationship.role} (${relationship.connectionType}, ${relationship.relationshipStrength} relationship, owner: ${relationship.relationshipOwner}). ${relationship.lastInteraction}`,
    );
  }
  lines.push("");

  lines.push("SUGGESTED OPENER");
  lines.push(hypothesis.suggestedOpener);
  lines.push("");

  lines.push("RISKS AND UNKNOWNS");
  if (hypothesis.counterSignals.length === 0 && hypothesis.unknowns.length === 0) {
    lines.push("None noted.");
  } else {
    for (const counterSignal of hypothesis.counterSignals) {
      lines.push(`- Counter-signal: ${counterSignal}`);
    }
    for (const unknown of hypothesis.unknowns) {
      lines.push(`- Unknown: ${unknown}`);
    }
  }
  lines.push("");

  lines.push("RECOMMENDED NEXT ACTION");
  lines.push(describeDecision(decision));
  lines.push(hypothesis.recommendedAction);

  return lines.join("\n");
}
