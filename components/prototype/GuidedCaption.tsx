type GuidedCaptionProps = {
  caption: string;
  onContinue: () => void;
  onExit: () => void;
};

export default function GuidedCaption({ caption, onContinue, onExit }: GuidedCaptionProps) {
  return (
    <div className="rounded-lg border border-accent bg-accent-soft p-4">
      <p className="text-sm text-ink">{caption}</p>
      <div className="mt-3 flex gap-3">
        <button
          type="button"
          onClick={onContinue}
          className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-paper motion-safe:transition-colors hover:opacity-90"
        >
          Continue
        </button>
        <button
          type="button"
          onClick={onExit}
          className="rounded border border-line px-3 py-1.5 text-sm text-ink motion-safe:transition-colors hover:border-accent"
        >
          Exit guided demo
        </button>
      </div>
    </div>
  );
}
