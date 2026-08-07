import type { Account } from "@/lib/types";
import SignalCard from "./SignalCard";

type EvidencePanelProps = {
  account: Account;
  onContinue: () => void;
};

export default function EvidencePanel({ account, onContinue }: EvidencePanelProps) {
  return (
    <div className="space-y-6">
      <p className="max-w-2xl text-sm text-ink-muted">
        Each card shows what was observed, where it came from, how fresh it is, and how
        confident we are in it. Nothing here is a score. Every signal is inspectable on its
        own.
      </p>
      <ul className="space-y-3">
        {account.signals.map((signal) => (
          <SignalCard key={signal.id} signal={signal} />
        ))}
      </ul>
      <button
        type="button"
        onClick={onContinue}
        className="rounded bg-accent px-4 py-2 text-sm font-medium text-paper motion-safe:transition-colors hover:opacity-90"
      >
        Continue to hypothesis
      </button>
    </div>
  );
}
