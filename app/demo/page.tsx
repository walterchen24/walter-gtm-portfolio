import type { Metadata } from "next";
import SBDemo from "@/components/demo/SBDemo";

export const metadata: Metadata = {
  title: "Demo",
};

export default function DemoPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="font-serif text-4xl text-ink">The buyer pipeline, in miniature</h1>
      <p className="mt-4 text-ink-muted">
        A working demo of the strategic buyer pipeline from the flagship case study, running on
        synthetic data with stubbed connections. Every company, person, and figure is fictional.
      </p>
      <p className="mt-4 text-ink-muted">
        Adjust how buyers are scored, open any buyer for the analysis, and edit or rewrite the
        outreach drafts. Drafts are held to the same anti-slop guardrails the production pipeline
        enforces. Nothing sends from this demo.
      </p>
      <div className="mt-12">
        <SBDemo />
      </div>
    </div>
  );
}
