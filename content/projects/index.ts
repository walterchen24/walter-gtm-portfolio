import type { CaseStudy, CaseStudySlug } from "@/lib/types";
import { strategicBuyerSystem } from "./strategic-buyer-system";
import { inboundAutomationService } from "./inbound-automation-service";
import { contextLayer } from "./context-layer";

/** Display order everywhere the three projects are listed. */
export const caseStudies: CaseStudy[] = [
  strategicBuyerSystem,
  inboundAutomationService,
  contextLayer,
];

export function getCaseStudy(slug: CaseStudySlug): CaseStudy {
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) throw new Error(`Unknown case study slug: ${slug}`);
  return study;
}
