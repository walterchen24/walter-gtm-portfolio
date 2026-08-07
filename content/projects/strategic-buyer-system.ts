import type { CaseStudy } from "@/lib/types";

export const strategicBuyerSystem: CaseStudy = {
  slug: "strategic-buyer-system",
  title: "Strategic Buyer Outbound Pipeline",
  cardProblem:
    "Sell-side deals needed qualified strategic acquirers, but buyer research was manual, inconsistent, and impossible to run the same way twice.",
  cardSystem:
    "A governed pipeline that researches, verifies, scores, and contacts potential acquirers, with human approval protected at every consequential step.",
  maturity: "Production workflow",
  tags: ["Multi-agent orchestration", "Human approval gates", "Learning loops"],
  summary: {
    businessProblem:
      "An AI-native SMB M&A marketplace needed a repeatable way to find and reach strategic buyers for sell-side listings. Manual research produced lists that varied in quality with whoever built them, included companies nobody had verified, and took too long to support deal momentum.",
    primaryUsers:
      "Deal advisors who run sell-side campaigns, and the sellers who review buyer lists before any outreach happens.",
    waltersRole:
      "Owned the system end to end: the pipeline stages and their contracts, the scoring rubric, verification standards, approval gates, cost instrumentation, and the operating rules that govern how AI agents participate.",
    platformCategories: [
      "CRM",
      "Sales engagement platform",
      "Contact enrichment providers",
      "LLM research agents",
      "Deterministic Python tooling",
    ],
  },
  before: [
    "The first version was manual research: one person, a spreadsheet, and a search engine. It worked, but every campaign was a one-off and quality depended entirely on attention that day.",
    "The second version structured the work into a real pipeline with defined stages, personas, and outreach sequencing. It ran the commercial motion for months, but orchestration lived in prose instructions, state lived in spreadsheets that had to be round-tripped through an enrichment tool's UI, and verification was a human squinting at rows. Every handoff was an opportunity for silent drift.",
    "The third version, shown here, rebuilt the pipeline as a governed system: machine-readable stage specifications, a thin orchestrator, deterministic scripts for mechanical work, and stage outputs on disk as the source of truth for what has actually run.",
  ],
  systemDesign: {
    intro: [
      "The pipeline moves a campaign from target definition through research, verification, scoring, a human approval gate, client review, enrichment, and outreach, then captures outcomes and feeds them back into the rules.",
      "Three properties carry the design. Stage contracts are validated by scripts at every handoff, so a malformed output stops the pipeline instead of corrupting the next stage. State is disk-backed JSON, so resuming a campaign means looking at which outputs exist rather than reconstructing a session. And the orchestrator is deliberately thin: it owns the session model and the briefing contract for stage agents, and nothing else. Stage logic lives in the stage specifications, where it can be revised without touching control flow.",
      "Research agents run in isolated contexts and hand back structured results by file path. They never paste records into the orchestrating session, which keeps cost proportional to work done rather than to conversation length.",
    ],
    diagramCaption:
      "The buyer pipeline from target definition to learning loop. Solid boxes are deterministic scripts, dashed boxes are AI-assisted judgment, and doubled boxes are human decisions.",
  },
  keyDecisions: [
    {
      title: "Human review is concentrated where judgment is highest-leverage",
      tradeoff:
        "Every stage could justify a human checkpoint, and early versions leaned that way. But checkpoints everywhere dilute attention, slow every campaign, and train people to rubber-stamp. Automating everything instead is fast, but lets mistakes compound into client-facing sends.",
      decision:
        "Review gates exist only where domain expertise changes the outcome: the advisor rules on the scored buyer list, and the seller reviews exclusions before outreach. Standardized manual work, parsing, verification checks, score computation, state handling, and sequencing mechanics, is aggressively automated with validators at every handoff.",
      consequence:
        "Advisors spend minutes per campaign on the decisions only they can make instead of hours on mechanical review. Each gate protects a real boundary, and their placement does work too: the seller's review lands before paid enrichment, so spend only follows approval.",
    },
    {
      title: "A recommendation is not authorization",
      tradeoff:
        "When the analysis clearly favors one option, pausing for a human feels like ceremony. Letting the system proceed on its own recommendation is faster and usually right.",
      decision:
        "Any decision with real consequences hard-stops for the advisor, even when the preferred option is obvious. The rule has a deliberate inverse: the system may not stop where no decision exists. Earlier phrasing-based versions of that inverse kept failing in new ways, so it was made structural.",
      consequence:
        "Judgment is preserved exactly where it matters, and dead air is removed everywhere else. Advisors rule on real decisions in seconds; the expensive failure was always the wait on a stop that should not have existed.",
    },
    {
      title: "Verification uses two separate bars: existence and identity",
      tradeoff:
        "A single 'does this company check out' step is simpler. But it conflates two very different questions, and research agents can fabricate plausible companies or resurrect stale ones.",
      decision:
        "Existence means the company resolves and responds on its own domain. A live profile on a directory site explicitly does not count. Identity means there is evidence the buyer actually matches what the record claims, from primary sources. A record that fails either bar cannot reach the client deliverable, and an unresolvable contact is recorded as not found rather than guessed.",
      consequence:
        "Fabricated and stale companies fail mechanically before a human ever reviews them. The honest gap became a feature: a smaller verified list consistently beat an inflated one.",
    },
    {
      title: "Scoring is revised by observed outcomes, not intuition",
      tradeoff:
        "Scoring rules feel done once they ship. Revisiting them costs time and admits the first version was wrong.",
      decision:
        "Outcome data flows back into the rubric. Acquisition activity was reframed after review showed raw deal volume rewards big visible acquirers over well-shaped ones. A size-realism check was added after mismatches appeared in both directions. And an intuitive rule, only enriching top-scored tiers, was rejected because observed replies did not follow tier.",
      consequence:
        "The rubric reflects what buyers actually do rather than what seemed sensible at design time. One planned optimization was killed by its own measurement before it could cut buyers who reply.",
    },
    {
      title: "Premium judgment is separated from mechanical fan-out",
      tradeoff:
        "Running everything on the most capable model is simplest and safest. But measurement showed most spend was context being carried between steps, not thinking.",
      decision:
        "Work was classified by what it needs. Enumerable checks with no judgment stops moved to a cheaper model after a pilot showed indistinguishable quality. Client-facing copy deliberately stayed on the premium model, because a wording leak crosses the client boundary and that risk is asymmetric.",
      consequence:
        "Cost per campaign dropped without a quality regression, and each assignment carries its evidence, so the next model decision is a comparison rather than a debate.",
    },
  ],
  humanMachineRoles: [
    {
      activity: "Multi-channel buyer research and thesis synthesis",
      role: "llm",
      rationale: "Open-ended discovery across unstructured sources needs interpretation.",
    },
    {
      activity: "Existence and liveness verification",
      role: "deterministic",
      rationale: "Domain and page checks must run identically for every record.",
    },
    {
      activity: "Score computation and stage-contract validation",
      role: "deterministic",
      rationale: "A weighted rubric and schema checks should never vary with phrasing.",
    },
    {
      activity: "Approval to advance, launch, or spend",
      role: "human",
      rationale: "Consequential and client-facing. The gate is the trust boundary.",
    },
    {
      activity: "Seller do-not-contact review",
      role: "human",
      rationale: "Sellers hold context no data source exposes.",
    },
    {
      activity: "Outcome disposition of replies",
      role: "human",
      rationale: "Reply tone and platform behavior disagree often enough that the ruling stays human.",
    },
  ],
  reliability: [
    "Every stage handoff runs a validator, and every validator error is grounded in a concrete downstream failure: a launch that would abort, a buyer that would be silently dropped, a leak that would cross the client boundary. Checks that do not map to a real failure are warnings, not stops.",
    "Scripts refuse to overwrite files a human has annotated. Post-merge fixes live in re-runnable scripts rather than one-off edits, after a re-run once silently reverted hand-applied corrections.",
    "Cost instrumentation tracks every spend pool with its caveats written down. Estimated figures are labeled as estimates, spend that cannot be attributed is recorded as unattributable rather than guessed, and every outcome row is stamped with the exact revision of the rules that produced it, so pooled comparisons stay honest.",
    "A learning ledger turns operational surprises into encoded rules. The convention: the changelog records what changed, the ledger records what was observed, and when an observation graduates into a rule it moves into the relevant specification with a pointer left behind. Campaign closes are automated but gated on evidence that outreach has actually terminated, not on elapsed time.",
  ],
  outcome: {
    paragraphs: [
      "The earlier structured version ran the live commercial motion for months: real campaigns, real buyer replies, meetings, and progressed conversations for sell-side clients. Across 40+ deals and more than $200M in aggregate listing volume, reply rates rose from 0.8% to 12.8% and bounce rates fell from 6.9% to 2%.",
      "The rebuilt system changed the economics of building campaigns. Builds that previously took days of coordinated manual work became a governed process that completes in a working session, with verification and validation that no longer depend on operator vigilance. Deliverable defect classes that used to reach clients are now caught mechanically at handoffs.",
    ],
    maturityNote:
      "Outcome evidence is kept deliberately separate by system version. Commercial results, replies and meetings, come from the earlier version's campaigns. The rebuilt system's evidence is about throughput, cost, and quality of the build process itself; its reply-side results were still accumulating when this was written, and the project's own records refuse to claim otherwise.",
  },
  reflection: {
    heading: "What I would improve next",
    paragraphs: [
      "The validators have no way to record an accepted exception, so a gap an advisor has explicitly approved keeps re-flagging on every run. The fix is an annotation with an owner and a date, and it matters because alarms that repeat without meaning train people to ignore alarms.",
      "Several model-assignment pilots are encoded but have not yet run enough volume to graduate or be reverted. The discipline the system taught me is to leave them labeled as pilots until their own evidence arrives, and the same applies to the outreach-side results of the rebuild itself.",
    ],
  },
  disclosure:
    "I designed the workflow, architecture, business rules, validation approach, and test criteria, then used AI-assisted development to implement and iterate on the system.",
};
