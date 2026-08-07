import type { Account } from "@/lib/types";

type AccountPickerProps = {
  accounts: Account[];
  onSelect: (accountId: string) => void;
};

export default function AccountPicker({ accounts, onSelect }: AccountPickerProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {accounts.map((account) => (
        <li key={account.id}>
          <button
            type="button"
            onClick={() => onSelect(account.id)}
            className="h-full w-full rounded-lg border border-line bg-paper p-5 text-left motion-safe:transition-colors hover:border-accent"
          >
            <p className="font-serif text-xl text-ink">{account.name}</p>
            <p className="mt-1 text-sm text-ink-muted">
              {account.industry} &middot; {account.scale}
            </p>
            <p className="mt-3 text-sm text-ink">{account.context}</p>
            <p className="mt-3 text-xs uppercase tracking-wide text-ink-muted">
              {account.signals.length} signal{account.signals.length === 1 ? "" : "s"}
            </p>
          </button>
        </li>
      ))}
    </ul>
  );
}
