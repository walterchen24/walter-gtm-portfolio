import type { Metadata } from "next";
import PrototypeFlow from "@/components/prototype/PrototypeFlow";

export const metadata: Metadata = {
  title: "Prototype",
};

export default function PrototypePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="font-serif text-4xl text-ink">Signal to hypothesis</h1>
      <p className="mt-4 max-w-2xl text-ink-muted">
        A working prototype of a relationship-led growth motion for a fictional consulting
        firm. It turns fragmented public and first-party signals into an opportunity
        hypothesis a partner can inspect, edit, approve, or defer. Every organization and
        person in it is fictional.
      </p>
      <p className="mt-4 max-w-2xl text-ink-muted">
        The point it makes: reasoning should be inspectable, uncertainty should be visible,
        and a recommendation is not authorization.
      </p>
      <div className="mt-12">
        <PrototypeFlow />
      </div>
    </div>
  );
}
