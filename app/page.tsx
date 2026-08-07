import Link from "next/link";
import MaturityLabel from "@/components/ui/MaturityLabel";
import { caseStudies } from "@/content/projects";
import type { CaseStudySlug } from "@/lib/types";

const WORK_CATEGORIES: Record<CaseStudySlug, { category: string; statement: string }> = {
  "strategic-buyer-system": {
    category: "Commercial system design",
    statement:
      "A buyer-sourcing pipeline for live M&A deals that verifies every company it proposes and puts human approval ahead of every dollar spent.",
  },
  "inbound-automation-service": {
    category: "Production reliability",
    statement:
      "A tested production service that replaced silently failing no-code automations. Every failure is logged, owned, and safe to retry.",
  },
  "context-layer": {
    category: "Context and data architecture",
    statement:
      "A context layer that preserves raw evidence, resolves identities across systems, and answers with citations or an honest gap.",
  },
};

export default function Home() {
  return (
    <div className="mx-auto flex h-full max-w-5xl flex-col px-6">
      <section className="pt-8 sm:pt-10">
        <h1 className="max-w-3xl font-serif text-4xl text-ink sm:text-5xl">
          GTM systems built around real workflows.
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-muted">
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

      <section id="work" aria-labelledby="work-heading" className="py-8 sm:py-10">
        <h2 id="work-heading" className="sr-only">
          Selected work
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {caseStudies.map((study) => {
            const { category, statement } = WORK_CATEGORIES[study.slug];
            return (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className="group flex flex-col gap-2.5 rounded border border-line p-4 transition-colors hover:border-accent"
              >
                <p className="text-xs uppercase tracking-widest text-ink-muted">
                  {category}
                </p>
                <h3 className="font-serif text-xl text-ink">{study.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {statement}
                </p>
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
