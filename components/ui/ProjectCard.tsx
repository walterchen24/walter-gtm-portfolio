import Link from "next/link";
import type { CaseStudy } from "@/lib/types";
import MaturityLabel from "./MaturityLabel";
import Tag from "./Tag";

type ProjectCardStudy = Pick<
  CaseStudy,
  "slug" | "title" | "cardProblem" | "cardSystem" | "maturity" | "tags"
>;

/**
 * Home-page project card. The whole card is a single anchor to the case
 * study, so there is exactly one link and no nested anchors.
 */
export default function ProjectCard({ study }: { study: ProjectCardStudy }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group block rounded-lg border border-line p-6 transition-colors hover:border-accent"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="font-serif text-xl text-ink">{study.title}</h3>
        <MaturityLabel maturity={study.maturity} />
      </div>
      <p className="mt-3 text-sm text-ink">{study.cardProblem}</p>
      <p className="mt-2 text-sm text-ink-muted">{study.cardSystem}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {study.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent">
        Read the case study
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          &rarr;
        </span>
      </span>
    </Link>
  );
}
