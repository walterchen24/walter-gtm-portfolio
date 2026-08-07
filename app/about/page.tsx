import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
};

const BUILDING_PRINCIPLES = [
  {
    title: "Start with the outcome",
    body: "Scoring rules in the buyer system are revised from what buyers actually did, not what seemed sensible at design time. One planned optimization was rejected because the data showed it would cut buyers who reply.",
    linkText: "See the scoring decisions",
    href: "/work/strategic-buyer-system",
  },
  {
    title: "Automate understood work",
    body: "The inbound service standardized the workflow before any of it moved to code, and genuinely simple glue stayed in the no-code tools on purpose. Automation earned its place path by path.",
    linkText: "See the migration story",
    href: "/work/inbound-automation-service",
  },
  {
    title: "Preserve consequential judgment",
    body: "The buyer pipeline hard-stops for a human at every decision with real consequences, and the prototype on this site has no send button by design. A recommendation is not authorization.",
    linkText: "Try the prototype",
    href: "/prototype",
  },
  {
    title: "Turn incidents into system improvements",
    body: "Two permanently frozen records became the context layer's raw-preservation tier. An ambiguous timeout became verify-before-retry. Failures graduate into encoded rules, and the rule points back to the incident.",
    linkText: "See the learning loops",
    href: "/work/context-layer",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h1 className="font-serif text-4xl text-ink sm:text-5xl">How I build</h1>
      <section aria-label="Building principles" className="mt-2">
        <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          {BUILDING_PRINCIPLES.map((principle) => (
            <div key={principle.title}>
              <h3 className="font-serif text-xl text-ink">{principle.title}</h3>
              <p className="mt-3 text-ink-muted">{principle.body}</p>
              <Link
                href={principle.href}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent"
              >
                {principle.linkText}
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-14 flex max-w-[65ch] flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-muted">
        <a
          href="mailto:walterchen15@gmail.com"
          className="transition-colors hover:text-accent hover:underline hover:underline-offset-4"
        >
          Email walterchen15@gmail.com
        </a>
        <span aria-hidden="true">&middot;</span>
        <a
          href="https://linkedin.com/in/walterchen15"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent hover:underline hover:underline-offset-4"
        >
          LinkedIn linkedin.com/in/walterchen15
        </a>
        <span aria-hidden="true">&middot;</span>
        <a
          href="https://github.com/walterchen24"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent hover:underline hover:underline-offset-4"
        >
          GitHub github.com/walterchen24
        </a>
      </div>
    </div>
  );
}
