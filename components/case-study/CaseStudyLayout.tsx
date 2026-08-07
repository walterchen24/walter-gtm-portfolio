import type { ReactNode } from "react";
import type { CaseStudy } from "@/lib/types";
import MaturityLabel from "@/components/ui/MaturityLabel";
import Tag from "@/components/ui/Tag";
import SummaryBlock from "./SummaryBlock";
import DecisionCard from "./DecisionCard";
import RoleTable from "./RoleTable";

const PROSE_CLASS = "max-w-[68ch] text-ink";
const SECTION_HEADING_CLASS = "font-serif text-2xl text-ink";

function ProseParagraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="mt-6 space-y-4">
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={PROSE_CLASS}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

/**
 * Full case-study page body. Renders the header once (single h1) and then
 * every section in a fixed order, each as its own labeled <section> with a
 * serif h2, so the outline is identical across all three case studies.
 */
export default function CaseStudyLayout({
  study,
  diagram,
}: {
  study: CaseStudy;
  diagram: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <header>
        <h1 className="font-serif text-4xl text-ink sm:text-5xl">{study.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <MaturityLabel maturity={study.maturity} />
          {study.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <p className="mt-6 max-w-[68ch] text-lg text-ink-muted">{study.cardProblem}</p>
      </header>

      <section aria-labelledby="summary-heading" className="mt-16">
        <h2 id="summary-heading" className={SECTION_HEADING_CLASS}>
          Summary
        </h2>
        <div className="mt-6">
          <SummaryBlock study={study} />
        </div>
      </section>

      <section aria-labelledby="before-heading" className="mt-16">
        <h2 id="before-heading" className={SECTION_HEADING_CLASS}>
          Before
        </h2>
        <ProseParagraphs paragraphs={study.before} />
      </section>

      <section aria-labelledby="system-design-heading" className="mt-16">
        <h2 id="system-design-heading" className={SECTION_HEADING_CLASS}>
          System design
        </h2>
        <ProseParagraphs paragraphs={study.systemDesign.intro} />
        <div className="mt-8">{diagram}</div>
      </section>

      <section aria-labelledby="decisions-heading" className="mt-16">
        <h2 id="decisions-heading" className={SECTION_HEADING_CLASS}>
          Key decisions
        </h2>
        <div className="mt-6 space-y-6">
          {study.keyDecisions.map((decision, index) => (
            <DecisionCard key={decision.title} decision={decision} index={index} />
          ))}
        </div>
      </section>

      <section aria-labelledby="roles-heading" className="mt-16">
        <h2 id="roles-heading" className={SECTION_HEADING_CLASS}>
          Human and machine roles
        </h2>
        <div className="mt-6">
          <RoleTable roles={study.humanMachineRoles} />
        </div>
      </section>

      <section aria-labelledby="reliability-heading" className="mt-16">
        <h2 id="reliability-heading" className={SECTION_HEADING_CLASS}>
          Reliability and learning
        </h2>
        <ProseParagraphs paragraphs={study.reliability} />
      </section>

      <section aria-labelledby="outcome-heading" className="mt-16">
        <h2 id="outcome-heading" className={SECTION_HEADING_CLASS}>
          Outcome
        </h2>
        <ProseParagraphs paragraphs={study.outcome.paragraphs} />
        {study.outcome.maturityNote && (
          <aside className="mt-6 max-w-[68ch] border border-line bg-accent-soft px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              A note on evidence
            </p>
            <p className="mt-2 text-ink">{study.outcome.maturityNote}</p>
          </aside>
        )}
      </section>

      <section aria-labelledby="reflection-heading" className="mt-16">
        <h2 id="reflection-heading" className={SECTION_HEADING_CLASS}>
          {study.reflection.heading}
        </h2>
        <ProseParagraphs paragraphs={study.reflection.paragraphs} />
      </section>

      <p className="mt-20 max-w-[68ch] border-t border-line pt-6 text-sm text-ink-muted">
        {study.disclosure}
      </p>
    </div>
  );
}
