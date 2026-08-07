import type { CaseStudy } from "@/lib/types";
import Tag from "@/components/ui/Tag";

const TERM_CLASS = "text-xs font-medium uppercase tracking-wide text-ink-muted";
const DETAIL_CLASS = "mt-1.5 max-w-[65ch] text-ink";

/** Definition-list summary of a case study's problem, users, and systems. */
export default function SummaryBlock({ study }: { study: CaseStudy }) {
  return (
    <dl className="grid gap-6 sm:grid-cols-2">
      <div>
        <dt className={TERM_CLASS}>Business problem</dt>
        <dd className={DETAIL_CLASS}>{study.summary.businessProblem}</dd>
      </div>
      <div>
        <dt className={TERM_CLASS}>Primary users</dt>
        <dd className={DETAIL_CLASS}>{study.summary.primaryUsers}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className={TERM_CLASS}>Systems</dt>
        <dd className="mt-1.5 flex flex-wrap gap-2">
          {study.summary.platformCategories.map((category) => (
            <Tag key={category}>{category}</Tag>
          ))}
        </dd>
      </div>
    </dl>
  );
}
