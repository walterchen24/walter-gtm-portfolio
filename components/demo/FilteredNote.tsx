/** A collapsed disclosure listing candidates that were filtered out before scoring. */
export default function FilteredNote({
  candidates,
}: {
  candidates: { name: string; reason: string }[];
}) {
  return (
    <details className="group rounded border border-line px-4 py-3">
      <summary className="cursor-pointer text-sm text-ink-muted marker:text-ink-muted">
        {candidates.length} more candidates were filtered out before scoring
      </summary>
      <ul className="mt-3 space-y-2 border-t border-line pt-3">
        {candidates.map((candidate) => (
          <li key={candidate.name} className="text-sm">
            <span className="font-medium text-ink">{candidate.name}</span>
            <span className="text-ink-muted"> — {candidate.reason}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}
