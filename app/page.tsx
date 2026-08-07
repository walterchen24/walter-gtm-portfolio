import Link from "next/link";
import MaturityLabel from "@/components/ui/MaturityLabel";
import { caseStudies } from "@/content/projects";
import type { CaseStudySlug } from "@/lib/types";

const WORK_CATEGORIES: Record<
  CaseStudySlug,
  { category: string; statement: string; metrics: string[] }
> = {
  "strategic-buyer-system": {
    category: "Commercial system design",
    statement:
      "Research, verification, scoring, and outreach for live sell-side deals, with human approval at every gate.",
    metrics: [
      "0.8% → 12.8% reply rate",
      "6.9% → 2% bounce rate",
      "40+ deals, $200M+ listing volume",
    ],
  },
  "inbound-automation-service": {
    category: "Production reliability",
    statement:
      "One tested service for every inbound buyer lead, replacing fragile no-code automations.",
    metrics: [
      "500+ leads processed per month",
      "15+ hours of manual work saved weekly",
    ],
  },
  "context-layer": {
    category: "Context and data architecture",
    statement:
      "A shared layer that turns calls, email, and CRM history into cited, trustworthy answers.",
    metrics: [
      "6 context and intelligence channels",
      "10+ cross-functional AI workflows",
    ],
  },
};

export default function Home() {
  return (
    <div className="mx-auto flex h-full max-w-5xl flex-col px-6">
      <section className="pt-6 sm:pt-8">
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-[2.75rem]">
          GTM systems built around real workflows.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-ink-muted sm:text-lg">
          I design and direct systems that help revenue teams make better
          decisions, remove repetitive work, and keep human judgment where it
          matters.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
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

      <section id="work" aria-labelledby="work-heading" className="py-6 sm:py-8">
        <h2 id="work-heading" className="sr-only">
          Selected work
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {caseStudies.map((study) => {
            const { category, statement, metrics } = WORK_CATEGORIES[study.slug];
            return (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className="group flex flex-col gap-2 rounded border border-line p-4 transition-colors hover:border-accent"
              >
                <p className="text-xs uppercase tracking-widest text-ink-muted">
                  {category}
                </p>
                <h3 className="font-serif text-xl text-ink">{study.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {statement}
                </p>
                <ul className="space-y-0.5 border-t border-line pt-2">
                  {metrics.map((metric) => (
                    <li
                      key={metric}
                      className="text-sm font-medium tabular-nums text-ink"
                    >
                      {metric}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                  <MaturityLabel maturity={study.maturity} />
                  <span className="text-sm font-medium text-accent">
                    Case study <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
