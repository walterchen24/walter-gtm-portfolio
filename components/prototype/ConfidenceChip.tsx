import type { Confidence } from "@/lib/types";

// Confidence is always shown as text + icon together — never color alone.
const CONFIDENCE_CONFIG: Record<Confidence, { label: string; icon: string }> = {
  high: { label: "High confidence", icon: "●" }, // filled circle
  medium: { label: "Medium confidence", icon: "◐" }, // half circle
  low: { label: "Low confidence", icon: "○" }, // outline circle
};

export default function ConfidenceChip({ confidence }: { confidence: Confidence }) {
  const config = CONFIDENCE_CONFIG[confidence];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-ink">
      <span aria-hidden="true">{config.icon}</span>
      {config.label}
    </span>
  );
}
