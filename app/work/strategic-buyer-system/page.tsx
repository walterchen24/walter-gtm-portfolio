import type { Metadata } from "next";
import Link from "next/link";
import { getCaseStudy } from "@/content/projects";
import CaseStudyLayout from "@/components/case-study/CaseStudyLayout";
import StrategicBuyerFlow from "@/components/diagrams/StrategicBuyerFlow";

const study = getCaseStudy("strategic-buyer-system");

export const metadata: Metadata = {
  title: study.title,
  description: study.cardProblem,
};

export default function StrategicBuyerSystemPage() {
  return (
    <div>
      <div className="mx-auto max-w-3xl px-6 pt-10 sm:pt-14">
        <Link
          href="/#work"
          className="text-sm font-medium text-ink-muted transition-colors hover:text-accent"
        >
          &larr; Selected work
        </Link>
      </div>
      <CaseStudyLayout study={study} diagram={<StrategicBuyerFlow />} />
    </div>
  );
}
