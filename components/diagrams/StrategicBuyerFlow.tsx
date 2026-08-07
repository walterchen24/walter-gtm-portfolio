import DiagramFrame from "./DiagramFrame";
import DiagramNode, { type Role } from "./DiagramNode";

type FlowNode = {
  title: string;
  role: Role;
  detail: string;
};

const NODES: FlowNode[] = [
  {
    title: "Target definition",
    role: "human",
    detail: "seller goals and constraints frame the search",
  },
  {
    title: "Research",
    role: "llm",
    detail: "multi-channel discovery of candidate acquirers",
  },
  {
    title: "Verification",
    role: "deterministic",
    detail: "existence and identity checks; failures stop here",
  },
  {
    title: "Scoring",
    role: "deterministic",
    detail: "weighted rubric, identical for every record",
  },
  {
    title: "Advisor gate",
    role: "human",
    detail: "approval required to advance",
  },
  {
    title: "Client review",
    role: "human",
    detail: "seller marks do-not-contact before any spend",
  },
  {
    title: "Enrichment",
    role: "deterministic",
    detail: "contact resolution for approved buyers only",
  },
  {
    title: "Outreach",
    role: "deterministic",
    detail: "sequenced sending with per-listing state",
  },
  {
    title: "Outcome capture",
    role: "human",
    detail: "replies dispositioned against platform reality",
  },
];

const LOOP_DETAIL = "outcomes feed back into scoring and sourcing rules";

function Chevron({ direction }: { direction: "right" | "down" | "up" }) {
  const rotation = direction === "down" ? 90 : direction === "up" ? -90 : 0;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      className="shrink-0 text-ink-muted"
      style={{ transform: `rotate(${rotation}deg)` }}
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
      viewBox="0 0 20 16"
      width="20"
      height="16"
      className="shrink-0 text-ink-muted"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 3v3.5a3 3 0 0 1-3 3H4" />
      <path d="M7 12.5 3 9.5l4-3" />
    </svg>
  );
}

/**
 * The strategic buyer pipeline: nine sequential stages plus a learning-loop
 * edge from outcome capture back to scoring. Medium screens and up render a
 * horizontal sequence with a labeled connector row for the loop; below that
 * it becomes a vertical stack with the loop as a final callout.
 */
export default function StrategicBuyerFlow() {
  return (
    <DiagramFrame
      label="Strategic buyer pipeline: nine stages from target definition through outcome capture, with a learning loop that returns outcomes to scoring and sourcing rules."
      caption="The buyer pipeline from target definition to learning loop. Human decisions gate every consequential step."
    >
      {/* Horizontal sequence, medium screens and up. */}
      <div className="hidden flex-col gap-4 md:flex">
        <div className="flex items-center gap-2">
          {NODES.flatMap((node, i) => {
            const items = [
              <DiagramNode
                key={`node-${node.title}`}
                role={node.role}
                title={node.title}
                detail={node.detail}
                className="w-48 shrink-0"
              />,
            ];
            if (i < NODES.length - 1) {
              items.push(
                <span key={`arrow-${node.title}`} className="shrink-0">
                  <Chevron direction="right" />
                </span>
              );
            }
            return items;
          })}
        </div>
        <div className="flex items-center gap-2 border-t border-dashed border-line pt-3">
          <LoopArrow />
          <p className="text-xs text-ink-muted">
            <span className="font-medium text-ink">Learning loop:</span>{" "}
            {LOOP_DETAIL}
          </p>
        </div>
      </div>

      {/* Vertical stack, below medium screens. */}
      <div className="flex flex-col gap-2 md:hidden">
        {NODES.map((node, i) => (
          <div key={node.title} className="flex flex-col gap-2">
            <DiagramNode
              role={node.role}
              title={node.title}
              detail={node.detail}
            />
            {i < NODES.length - 1 && (
              <div className="flex justify-center">
                <Chevron direction="down" />
              </div>
            )}
          </div>
        ))}
        <div className="flex flex-col items-center gap-2 pt-1">
          <Chevron direction="up" />
          <div className="w-full border-[1.5px] border-dashed border-line bg-ink/5 p-3 text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-ink-muted">
              Learning loop
            </p>
            <p className="mt-1 text-sm text-ink-muted">{LOOP_DETAIL}</p>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}
