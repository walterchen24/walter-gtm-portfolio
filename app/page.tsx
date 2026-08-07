import Link from "next/link";
import ProofStrip from "@/components/ui/ProofStrip";
import ProjectCard from "@/components/ui/ProjectCard";
import { caseStudies } from "@/content/projects";

const PROOF_ITEMS = [
  {
    category: "Commercial system design",
    statement:
      "Built a buyer-sourcing pipeline for live M&A deals that verifies every company it proposes and puts human approval ahead of every dollar spent.",
    href: "/work/strategic-buyer-system",
  },
  {
    category: "Production reliability",
    statement:
      "Replaced silently failing no-code automations with a tested production service where every failure is logged, owned, and safe to retry.",
    href: "/work/inbound-automation-service",
  },
  {
    category: "Context and data architecture",
    statement:
      "Designed a context layer that preserves raw evidence, resolves identities across systems, and answers with citations or an honest gap.",
    href: "/work/context-layer",
  },
];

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

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        <h1 className="max-w-3xl font-serif text-4xl text-ink sm:text-5xl">
          AI-assisted GTM systems built around real workflows.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-muted">
          I design and direct systems that help revenue teams make better
          decisions, remove repetitive work, and keep human judgment where it
          matters.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/prototype"
            className="inline-flex items-center rounded bg-accent px-5 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Try the prototype
          </Link>
          <Link
            href="#work"
            className="inline-flex items-center rounded border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent"
          >
            View selected work
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <ProofStrip items={PROOF_ITEMS} />
      </section>

      <section
        id="work"
        aria-labelledby="work-heading"
        className="mx-auto max-w-5xl px-6 py-16 sm:py-24"
      >
        <h2 id="work-heading" className="font-serif text-3xl text-ink">
          Selected work
        </h2>
        <p className="mt-4 max-w-2xl text-ink-muted">
          Three systems from an AI-native SMB M&A marketplace, at three
          different altitudes: a commercial workflow, production
          infrastructure, and a data foundation.
        </p>
        <div className="mt-10 flex flex-col gap-6">
          {caseStudies.map((study) => (
            <ProjectCard key={study.slug} study={study} />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="how-i-build-heading"
        className="mx-auto max-w-5xl px-6 py-16 sm:py-24"
      >
        <h2 id="how-i-build-heading" className="font-serif text-3xl text-ink">
          How I build
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 md:gap-y-12">
          {BUILDING_PRINCIPLES.map((principle) => (
            <div key={principle.title}>
              <h3 className="font-serif text-xl text-ink">
                {principle.title}
              </h3>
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

      <section
        aria-labelledby="about-blurb-heading"
        className="mx-auto max-w-5xl px-6 py-16 sm:py-24"
      >
        <h2 id="about-blurb-heading" className="font-serif text-3xl text-ink">
          About
        </h2>
        <p className="mt-6 max-w-2xl text-ink-muted">
          I&apos;m Walter Chen. I&apos;m finishing a BBA at Michigan Ross in
          August 2026, and for the past year I&apos;ve been building GTM and
          operations systems at an AI-native marketplace. I design the
          workflows, rules, and validation, and use AI-assisted development
          to implement them.
        </p>
        <Link
          href="/about"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent"
        >
          More about me
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </section>
    </>
  );
}
