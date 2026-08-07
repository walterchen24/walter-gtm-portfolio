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
      <h1 className="font-serif text-4xl text-ink sm:text-5xl">About</h1>
      <div className="mt-8 max-w-[65ch] space-y-6 text-ink">
        <p>
          I&apos;m Walter Chen. I build AI-assisted operating systems around
          the way revenue teams actually work: starting from the decision or
          outcome, keeping human judgment where it carries consequences, and
          building the data and reliability foundations a system needs to
          improve over time.
        </p>
        <p>
          For the past year I&apos;ve been doing this at Baton Market, an
          AI-native marketplace for buying and selling small businesses. The
          three case studies on this site come from that work: a
          buyer-sourcing system that runs live sell-side campaigns, the
          service that processes every inbound buyer lead, and a context
          layer that grounds AI workflows in real deal history.
        </p>
        <p>
          I&apos;m finishing my BBA at the University of Michigan&apos;s Ross
          School of Business in August 2026.
        </p>
        <p>
          I&apos;m not a traditional software engineer and I don&apos;t
          present myself as one. I design the workflow, the architecture, the
          business rules, and the tests, then direct AI-assisted
          implementation and verify the result. The interesting problems in
          my experience are rarely the code: they&apos;re deciding what
          should be automated at all, where a human must stay in the loop,
          and how a system learns from its own failures.
        </p>
      </div>
      <section aria-labelledby="how-i-build-heading" className="mt-14">
        <h2 id="how-i-build-heading" className="font-serif text-2xl text-ink">
          How I build
        </h2>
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
