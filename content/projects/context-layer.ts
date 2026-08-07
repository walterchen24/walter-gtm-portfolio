import type { CaseStudy } from "@/lib/types";

export const contextLayer: CaseStudy = {
  slug: "context-layer",
  title: "User Context Layer",
  cardProblem:
    "Deal context lived in call recordings, email threads, CRM notes, and platform events, and answering a simple question meant digging through all of them.",
  cardSystem:
    "An ingestion and retrieval layer that preserves raw evidence, resolves identities across systems, and answers questions with citations or an honest gap.",
  maturity: "Working pre-production demo",
  tags: ["Data foundations", "Citation-backed retrieval", "Eval harness"],
  summary: {
    businessProblem:
      "Advisors at an AI-native SMB M&A marketplace carry deals whose real history is scattered across call transcripts, email, meetings, CRM records, and platform activity. Reconstructing what actually happened on a deal was manual, slow, and easy to get wrong, and no AI workflow could be trusted without a grounded source of that history.",
    primaryUsers:
      "Deal advisors asking questions about their own deals, and downstream AI workflows that need grounded context instead of guesses.",
    waltersRole:
      "Designed the data architecture, ingestion contracts, identity model, extraction taxonomy, and evaluation approach; built and operated the pilot end to end on live deal data.",
    platformCategories: [
      "Postgres with vector search",
      "Call recording platform",
      "Shared inbox",
      "CRM and marketplace platform data",
      "LLM extraction and retrieval",
    ],
  },
  before: [
    "Before this system, deal context was wherever it landed. A question like what did the seller say about equipment ownership meant opening the call platform, searching email threads, and checking CRM notes, with no guarantee the answer was complete.",
    "An early ingestion attempt made the core problem concrete: two call records were ingested while their transcripts were still empty, and because the ledger is append-only, those rows were frozen in that state permanently. The lesson shaped the architecture. Nothing should be ingested that cannot be re-derived from preserved raw evidence.",
  ],
  systemDesign: {
    intro: [
      "The layer is organized as source adapters around a shared ingestion core. An adapter does exactly four things: enumerate what exists, filter to deals in scope, fetch full content only for records that survive the filter, and hand a normalized interaction to the core. The core owns everything else: identity resolution, embedding, structured extraction, and the append-only ledger write.",
      "Data lives in three tiers. Raw payloads are preserved verbatim and versioned by content hash, so extraction and embedding can be re-run later without re-contacting source systems that rate-limit, expire, or delete. The interaction ledger is append-only with idempotent writes, so re-running an adapter is always safe. Extracted, typed records sit on top, produced against a closed taxonomy that the model is never allowed to extend on its own.",
      "Identity resolution is foundational rather than a cleanup step. A crosswalk table maps every external identifier to one entity, which is how a business that changed names mid-deal stayed one business, and how people appear as themselves across email, calls, and the CRM.",
      "Retrieval serves answers with citations. The serving contract requires sources inline and requires the assistant to say plainly when the answer is not in the retrieved context, instead of guessing.",
    ],
    diagramCaption:
      "Source adapters feed a shared ingestion core into three data tiers, with citation-backed retrieval and an eval harness on top.",
  },
  keyDecisions: [
    {
      title: "Preserve raw payloads so everything downstream is re-derivable",
      tradeoff:
        "Storing raw source responses costs space and feels redundant next to the parsed records. Skipping it makes every later improvement depend on re-fetching from sources that may no longer have the data.",
      decision:
        "Every source response is preserved verbatim, versioned by content hash, before anything is parsed. Extraction and embedding became batch jobs over preserved evidence rather than one-shot events.",
      consequence:
        "The whole corpus was later re-extracted under an improved taxonomy without touching a single source API. The project's records also note, honestly, that part of the original rationale was wrong, and preserve the corrected reasoning.",
    },
    {
      title: "Record known gaps instead of fabricating around them",
      tradeoff:
        "When a source is permission-gated, the tempting options are to fake it from adjacent data or to silently leave a hole that reads as complete.",
      decision:
        "Gated data gets a written status record in the database: what is missing, why, what would unlock it, and where the same facts can be found in the meantime. The real query is already implemented, so granting access flips it live with no code change.",
      consequence:
        "The assistant can cite the gap itself. Not in the data stays distinguishable from never looked, which is the difference between a trustworthy system and a confident one.",
    },
    {
      title: "A closed extraction taxonomy the model cannot extend",
      tradeoff:
        "Letting the model name record types freely captures nuance, but the earlier open-ended approach produced hundreds of near-duplicate types, most used once or twice, which made querying meaningless.",
      decision:
        "Extraction runs against a fixed set of types with an explicit escape hatch. Unknown types are mechanically coerced to that escape hatch after parsing, with the original label preserved, and every record is stamped with the extractor version that produced it.",
      consequence:
        "Typed records became queryable and comparable across the corpus, and taxonomy changes are deliberate schema events instead of model drift.",
    },
    {
      title: "Identity resolution before features, with the merge problem designed in",
      tradeoff:
        "Identity work is invisible when it succeeds, so it is tempting to defer. But every downstream answer depends on interactions attaching to the right people and businesses.",
      decision:
        "The crosswalk shipped in the first schema migration. When evidence later showed the platform's identifier could not be the sole spine, the model was revised: the platform became the highest-precedence anchor rather than the root, and entity merges were designed as resolution-time pointers because rows in an append-only ledger cannot be rewritten.",
      consequence:
        "One real rebrand and several duplicate source records resolved to single entities. The merge semantics were in the serving contract from the start, which the project notes would have been expensive to retrofit.",
    },
    {
      title: "An eval harness that runs before and after every change",
      tradeoff:
        "Golden-question evals take real effort to build and maintain for a pilot. Skipping them makes every ingestion or model change a leap of faith.",
      decision:
        "A question set grounded in verified facts runs against the assistant, including negative controls that must be refused and gaps that must be acknowledged, with results diffed against the previous run so regressions are named.",
      consequence:
        "A full re-extraction shipped same-day because the eval showed no regressions. The first eval run also taught a durable lesson: most initial failures were defects in the grader, not the assistant, so graders get calibrated against real answers before their verdicts are trusted.",
    },
  ],
  humanMachineRoles: [
    {
      activity: "Enumerating, filtering, and fetching source records",
      role: "deterministic",
      rationale: "Scope decisions and API mechanics must be exact and repeatable.",
    },
    {
      activity: "Structured extraction from transcripts and threads",
      role: "llm",
      rationale: "Turning conversation into typed records requires interpretation, inside a closed taxonomy.",
    },
    {
      activity: "Idempotent ledger writes, hashing, versioning",
      role: "deterministic",
      rationale: "Storage semantics are the trust foundation and cannot vary.",
    },
    {
      activity: "Answering questions over the corpus",
      role: "llm",
      rationale: "Synthesis with mandatory citations and a refusal rule when evidence is absent.",
    },
    {
      activity: "Verifying eval facts and judging failures",
      role: "human",
      rationale: "Golden answers are grounded by a person before any grader verdict counts.",
    },
  ],
  reliability: [
    "Ingestion is idempotent end to end: re-running any adapter writes nothing new for unchanged records, and a changed record appends a new version rather than overwriting history. Append-only enforcement lives in the database itself as triggers, not just in application code.",
    "Records still being written by their source are deliberately deferred. Transcript-less calls are skipped rather than inserted, a rule derived directly from the frozen-row incident, and each skip is a counted, visible outcome in the run summary rather than a silent omission.",
    "Access is deny-by-default. The tables carry row-level security with no permissive policies, so external API roles get nothing, and schema changes flow through tracked migrations where the repository files are the authored source of truth. The one known drift between repository and database history is logged openly as an open item.",
    "The pilot ran unattended on a scheduler for two weeks across three live deals, capturing new interactions within minutes of them happening, before any wider rollout was considered.",
  ],
  outcome: {
    paragraphs: [
      "The pilot answers grounded questions across three live deals with inline citations, over a corpus spanning calls, email, CRM history, and platform records. Advisors can ask what happened on a deal and see exactly which interaction each claim comes from.",
      "The stronger outcome is architectural: extraction has already been fully re-run under an improved taxonomy without re-ingesting anything, which is precisely the property the raw tier was built to provide.",
    ],
    maturityNote:
      "This is a working pre-production system: a single-operator pilot on live data for a small set of deals, run on my own accounts, without per-user access control. It has not been deployed to the broader team, and this page does not claim otherwise. A related pre-call briefing workflow, which consumes the same kind of context, has run in live operational use; that workflow is a separate system from the layer described here.",
  },
  reflection: {
    heading: "What I would improve next",
    paragraphs: [
      "Semantic search currently under-serves long transcripts because the embedding model reads only the opening of each interaction, so recall on calls leans lexical. Chunked embeddings are the obvious next step and the corpus math says the current database handles it fine.",
      "One refresh job trusted a degraded upstream response and blanked a slice of platform data for a cycle before the next refresh restored it. The fix, sanity-checking response shape before a destructive refresh, is designed but not yet applied, and it stays on the list because it is exactly the class of silent failure this system exists to prevent.",
      "Per-user access control is the real gate between pilot and product. The schema reserved the hooks for row-level scoping from the start; building the authorization model is the work that would make wider rollout responsible.",
    ],
  },
  disclosure:
    "I designed the workflow, architecture, business rules, validation approach, and test criteria, then used AI-assisted development to implement and iterate on the system.",
};
