import Link from "next/link";
import { caseStudies } from "@/content/projects";
import type { CaseStudySlug } from "@/lib/types";

const WORK_CATEGORIES: Record<
  CaseStudySlug,
  { category: string; statement: string; metrics: string[] }
> = {
  "strategic-buyer-system": {
    category: "Commercial system design",
    statement:
      "A governed AI-assisted system for researching, prioritizing, and engaging strategic buyers. It combines human approval, explicit validation, and outcome data to improve who gets contacted and why.",
    metrics: [
      "0.8% → 12.8% reply rate",
      "6.9% → 2% bounce rate",
      "40+ deals, $200M+ listing volume",
    ],
  },
  "inbound-automation-service": {
    category: "Production reliability",
    statement:
      "A production service that routes inbound buyer interest from multiple sources into CRM and outreach workflows. It replaced fragile automations with shared logic, safe retries, and visible failure handling.",
    metrics: [
      "500+ leads processed per month",
      "15+ hours of manual work saved weekly",
    ],
  },
  "context-layer": {
    category: "Context and data architecture",
    statement:
      "A data layer that unifies calls, emails, meetings, and platform activity into a citation-backed record. It gives teams and AI workflows grounded context while making uncertainty visible.",
    metrics: [
      "6 context and intelligence channels",
      "10+ cross-functional AI workflows",
    ],
  },
};

export default function Home() {
  return (
    <div className="mx-auto flex h-full max-w-5xl flex-col px-6">
      <section className="pt-8 sm:pt-10">
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-[2.75rem]">
          GTM systems built around real workflows.
        </h1>
      </section>

      <section id="work" aria-labelledby="work-heading" className="py-8 sm:py-10">
        <h2 id="work-heading" className="sr-only">
          Selected work
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-[repeat(5,auto)_auto] md:gap-x-4 md:gap-y-3">
          {caseStudies.map((study, index) => {
            const { category, statement, metrics } = WORK_CATEGORIES[study.slug];
            const colStart = ["md:col-start-1", "md:col-start-2", "md:col-start-3"][index];
            const mobileOrder = ["order-1", "order-3", "order-4"][index];
            return (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className={`group flex flex-col gap-2 rounded border border-line p-4 transition-colors hover:border-accent md:row-start-1 md:row-span-5 md:grid md:grid-rows-subgrid md:gap-y-2 ${colStart} ${mobileOrder}`}
              >
                <p className="text-xs uppercase tracking-widest text-ink-muted">
                  {category}
                </p>
                <h3 className="font-serif text-xl text-ink">{study.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {statement}
                </p>
                <ul className="space-y-0.5 self-start border-t border-line pt-2">
                  {metrics.map((metric) => (
                    <li
                      key={metric}
                      className="text-sm font-medium tabular-nums text-accent"
                    >
                      {metric}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex justify-end pt-2">
                  <span className="text-sm font-medium text-accent">
                    Case study <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </Link>
            );
          })}
          <Link
            href="/prototype"
            className="order-2 inline-flex items-center justify-center rounded bg-accent px-5 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90 md:col-start-1 md:row-start-6"
          >
            Try the prototype
          </Link>
        </div>
      </section>
    </div>
  );
}
