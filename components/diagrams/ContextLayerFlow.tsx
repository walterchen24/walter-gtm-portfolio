import DiagramFrame from "./DiagramFrame";
import DiagramNode, { type Role } from "./DiagramNode";

type FlowNode = {
  title: string;
  role: Role;
  detail?: string;
};

const SOURCE_ADAPTERS: FlowNode[] = [
  {
    title: "Calls",
    role: "deterministic",
    detail: "enumerate → scope → fetch → hand off",
  },
  {
    title: "Email",
    role: "deterministic",
    detail: "enumerate → scope → fetch → hand off",
  },
  {
    title: "CRM history",
    role: "deterministic",
    detail: "enumerate → scope → fetch → hand off",
  },
  {
    title: "Platform events",
    role: "deterministic",
    detail: "enumerate → scope → fetch → hand off",
  },
];

const DATA_TIERS: FlowNode[] = [
  {
    title: "Raw payloads",
    role: "deterministic",
    detail: "verbatim, content-hash versioned",
  },
  {
    title: "Interaction ledger",
    role: "deterministic",
    detail: "append-only, idempotent",
  },
  {
    title: "Typed records",
    role: "llm",
    detail: "closed taxonomy, versioned extractor",
  },
];

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      className="shrink-0 text-ink-muted"
      style={{ transform: "rotate(90deg)" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

function LoopArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 16"
      width="24"
      height="16"
      className="shrink-0 rotate-90 text-ink-muted md:rotate-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 5h14a3 3 0 0 1 3 3v1" />
      <path d="M17 6l3 3-3 3" />
      <path d="M21 11H7a3 3 0 0 1-3-3V7" />
      <path d="M7 10 4 7l3-3" />
    </svg>
  );
}

/**
 * Four top-to-bottom bands: source adapters, a shared ingestion core, three
 * data tiers, and citation-backed retrieval checked against an eval
 * harness. Bands always stack top to bottom; only the nodes within a band
 * reflow from a row (medium screens and up) to a column (below that).
 */
export default function ContextLayerFlow() {
  return (
    <DiagramFrame
      label="Context layer data flow: four source adapters feed a shared ingestion core, which writes to raw payloads, an interaction ledger, and typed records. Citation-backed retrieval runs against an eval harness of golden questions, checked before and after every change."
      caption="Source adapters feed a shared core into three data tiers, with citation-backed retrieval evaluated before and after every change."
    >
      <div className="grid gap-6">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-widest text-ink-muted">
            Source adapters
          </p>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
            {SOURCE_ADAPTERS.map((node) => (
              <DiagramNode
                key={node.title}
                role={node.role}
                title={node.title}
                detail={node.detail}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Chevron />
        </div>

        <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-start md:justify-center">
          <DiagramNode
            role="deterministic"
            title="Shared ingestion core"
            detail="identity resolution, embedding, extraction, append-only writes"
            className="w-full md:max-w-sm"
          />
          <DiagramNode
            role="llm"
            title="LLM extraction inside a closed taxonomy"
            className="w-full md:max-w-xs"
          />
        </div>

        <div className="flex justify-center">
          <Chevron />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-widest text-ink-muted">
            Data tiers
          </p>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            {DATA_TIERS.map((node) => (
              <DiagramNode
                key={node.title}
                role={node.role}
                title={node.title}
                detail={node.detail}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Chevron />
        </div>

        <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center md:justify-center">
          <DiagramNode
            role="llm"
            title="Citation-backed retrieval"
            detail="answers cite sources or state the gap plainly"
            className="w-full md:max-w-sm"
          />
          <div className="flex items-center justify-center py-1">
            <LoopArrow />
          </div>
          <DiagramNode
            role="human"
            title="Eval harness"
            detail="golden questions run before and after changes"
            className="w-full md:max-w-sm"
          />
        </div>
      </div>
    </DiagramFrame>
  );
}
