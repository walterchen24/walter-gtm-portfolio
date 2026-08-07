import DiagramFrame from "./DiagramFrame";
import DiagramNode, { type Role } from "./DiagramNode";

type FlowNode = {
  title: string;
  role: Role;
  detail?: string;
};

const SOURCES: FlowNode[] = [
  {
    title: "Marketplace A emails",
    role: "deterministic",
    detail: "regex parsing",
  },
  {
    title: "Marketplace B emails",
    role: "deterministic",
    detail: "regex parsing",
  },
  {
    title: "Marketplace C emails",
    role: "deterministic",
    detail: "regex parsing",
  },
  {
    title: "Partner-network emails",
    role: "llm",
    detail: "LLM extraction, three unstable formats",
  },
  {
    title: "Structured uploads",
    role: "deterministic",
    detail: "typed payloads, no parsing",
  },
];

const GUARD_LADDER: FlowNode = {
  title: "Guard ladder",
  role: "deterministic",
  detail: "cheapest checks first: interest, parse, listing, marketability, dedup",
};

const LISTING_TRIGGER: FlowNode = {
  title: "Listing leaves market",
  role: "deterministic",
  detail: "finishes exactly the enrollments tied to that listing",
};

const ENGINE: FlowNode = {
  title: "Shared enrollment engine",
  role: "deterministic",
  detail: "one contract, closed outcome vocabulary",
};

const DESTINATIONS: FlowNode[] = [
  { title: "CRM records", role: "deterministic" },
  { title: "Outreach sequences", role: "deterministic" },
];

const EXCEPTION: FlowNode = {
  title: "Durable retry → dead-letter queue → owned ticket",
  role: "deterministic",
  detail: "no silent failures",
};

function Chevron({ direction }: { direction: "right" | "down" }) {
  const rotation = direction === "down" ? 90 : 0;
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

function StackedSequence({ nodes }: { nodes: FlowNode[] }) {
  return (
    <>
      {nodes.map((node, i) => (
        <div key={node.title} className="flex flex-col items-stretch gap-2">
          <DiagramNode
            role={node.role}
            title={node.title}
            detail={node.detail}
          />
          {i < nodes.length - 1 && (
            <div className="flex justify-center">
              <Chevron direction="down" />
            </div>
          )}
        </div>
      ))}
    </>
  );
}

/**
 * Five inbound lead-source paths converging on one enrollment engine, with
 * a distinct exception path to a durable retry / dead-letter queue and a
 * small trigger that finishes enrollments when a listing leaves market.
 * Medium screens and up use a CSS grid; below that, the same content
 * renders as stacked groups (sources, processing, destinations, exception).
 */
export default function InboundServiceFlow() {
  return (
    <DiagramFrame
      label="Inbound lead intake flow: five lead-source paths pass through a guard ladder into a shared enrollment engine, which writes to CRM records and outreach sequences. Failures route to a durable retry and dead-letter queue with an owned ticket, and a listing-removal trigger finishes the enrollments tied to that listing."
      caption="Five intake paths converge on one enrollment engine. Failures route to a durable queue and an owned ticket, never to silence."
    >
      {/* CSS grid, medium screens and up. */}
      <div className="hidden md:grid md:grid-cols-[minmax(170px,1fr)_28px_minmax(170px,1fr)_28px_minmax(170px,1fr)_28px_minmax(170px,1fr)] md:items-center md:gap-x-2 md:gap-y-6">
        <div className="col-start-1 row-start-1 flex flex-col gap-2">
          <p className="text-xs font-medium uppercase tracking-widest text-ink-muted">
            Lead sources
          </p>
          <div className="flex flex-col gap-2">
            {SOURCES.map((node) => (
              <DiagramNode
                key={node.title}
                role={node.role}
                title={node.title}
                detail={node.detail}
              />
            ))}
          </div>
        </div>

        <div className="col-start-2 row-start-1 flex items-center justify-center">
          <Chevron direction="right" />
        </div>

        <div className="col-start-3 row-start-1">
          <DiagramNode
            role={GUARD_LADDER.role}
            title={GUARD_LADDER.title}
            detail={GUARD_LADDER.detail}
          />
        </div>

        <div className="col-start-4 row-start-1 flex items-center justify-center">
          <Chevron direction="right" />
        </div>

        <div className="col-start-5 row-start-1 flex flex-col items-stretch gap-2">
          <DiagramNode
            role={LISTING_TRIGGER.role}
            title={LISTING_TRIGGER.title}
            detail={LISTING_TRIGGER.detail}
          />
          <div className="flex justify-center">
            <Chevron direction="down" />
          </div>
          <DiagramNode
            role={ENGINE.role}
            title={ENGINE.title}
            detail={ENGINE.detail}
          />
        </div>

        <div className="col-start-6 row-start-1 flex items-center justify-center">
          <Chevron direction="right" />
        </div>

        <div className="col-start-7 row-start-1 flex flex-col gap-2">
          {DESTINATIONS.map((node) => (
            <DiagramNode
              key={node.title}
              role={node.role}
              title={node.title}
              detail={node.detail}
            />
          ))}
        </div>

        <div className="col-start-3 col-span-3 row-start-2 mt-6 flex flex-col items-center gap-2">
          <div
            aria-hidden="true"
            className="flex flex-col items-center text-ink-muted"
          >
            <span className="h-5 w-px border-l border-dashed border-line" />
            <Chevron direction="down" />
          </div>
          <p className="text-[0.7rem] uppercase tracking-widest text-ink-muted">
            On guard-ladder or engine failure
          </p>
          <DiagramNode
            role={EXCEPTION.role}
            title={EXCEPTION.title}
            detail={EXCEPTION.detail}
            className="w-full max-w-md"
          />
        </div>
      </div>

      {/* Vertical stacked groups, below medium screens. */}
      <div className="flex flex-col gap-2 md:hidden">
        <p className="text-xs font-medium uppercase tracking-widest text-ink-muted">
          Lead sources
        </p>
        <StackedSequence nodes={SOURCES} />
        <div className="flex justify-center">
          <Chevron direction="down" />
        </div>
        <StackedSequence nodes={[GUARD_LADDER, LISTING_TRIGGER, ENGINE]} />
        <div className="flex justify-center">
          <Chevron direction="down" />
        </div>
        <div className="flex flex-col gap-2">
          {DESTINATIONS.map((node) => (
            <DiagramNode
              key={node.title}
              role={node.role}
              title={node.title}
              detail={node.detail}
            />
          ))}
        </div>
        <div className="mt-6 flex flex-col items-center gap-2 border-t border-dashed border-line pt-4">
          <p className="text-center text-[0.7rem] uppercase tracking-widest text-ink-muted">
            Exception path: on guard-ladder or engine failure
          </p>
          <DiagramNode
            role={EXCEPTION.role}
            title={EXCEPTION.title}
            detail={EXCEPTION.detail}
          />
        </div>
      </div>
    </DiagramFrame>
  );
}
