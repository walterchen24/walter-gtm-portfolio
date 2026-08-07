import type { Metadata } from "next";
import SBDemo from "@/components/prototype/SBDemo";

export const metadata: Metadata = {
  title: "Prototype",
};

export default function PrototypePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="font-serif text-4xl text-ink">The buyer pipeline, in miniature</h1>
      <p className="mt-4 text-ink-muted">
        A working demo of the strategic buyer pipeline from the flagship case study, running on
        synthetic data with stubbed connections. Every company, person, and figure is fictional,
        and nothing loads from a network.
      </p>
      <p className="mt-4 text-ink-muted">
        Start with the listing, adjust how buyers are scored, and open any buyer to see the
        analysis and the outreach draft. The scoring is deterministic: same weights, same list,
        every time.
      </p>
      <div className="mt-12">
        <SBDemo />
      </div>
    </div>
  );
}
