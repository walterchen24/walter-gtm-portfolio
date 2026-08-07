// Shared content and prototype types. Case-study content in content/projects/
// and prototype fixtures in data/prototype/ must satisfy these shapes so a
// missing section is a compile error, not a rendering surprise.

export type Maturity =
  | "Production"
  | "Production workflow"
  | "Working pre-production demo";

export type WorkRole = "deterministic" | "llm" | "human";

export type Decision = {
  title: string;
  tradeoff: string;
  decision: string;
  consequence: string;
};

export type RoleAssignment = {
  activity: string;
  role: WorkRole;
  rationale: string;
};

export type CaseStudySlug =
  | "strategic-buyer-system"
  | "inbound-automation-service"
  | "context-layer";

export type CaseStudy = {
  slug: CaseStudySlug;
  title: string;
  /** One-sentence business problem, shown on the home card. */
  cardProblem: string;
  /** One-sentence system description, shown on the home card. */
  cardSystem: string;
  maturity: Maturity;
  tags: string[];
  summary: {
    businessProblem: string;
    primaryUsers: string;
    waltersRole: string;
    platformCategories: string[];
  };
  /** Paragraphs describing the prior workflow and why it limited the team. */
  before: string[];
  systemDesign: {
    intro: string[];
    diagramCaption: string;
  };
  keyDecisions: Decision[];
  humanMachineRoles: RoleAssignment[];
  reliability: string[];
  outcome: {
    paragraphs: string[];
    maturityNote?: string;
  };
  reflection: {
    heading: "What I would improve next" | "What this taught me";
    paragraphs: string[];
  };
  disclosure: string;
};
