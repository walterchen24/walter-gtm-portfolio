import type { CaseStudy } from "@/lib/types";

export const inboundAutomationService: CaseStudy = {
  slug: "inbound-automation-service",
  title: "Inbound Automation Service",
  cardProblem:
    "Inbound buyer leads flowed through a patchwork of no-code automations that failed silently and could not express the logic the business actually needed.",
  cardSystem:
    "A shared Python service that parses leads from every source, updates the CRM, and enrolls buyers in outreach with retries, idempotency, and owned failures.",
  maturity: "Production",
  tags: ["Durable infrastructure", "Observability", "Idempotent retries"],
  summary: {
    businessProblem:
      "Buyer interest arrives from several listing marketplaces and internal upload flows, each in its own format. The no-code automations handling them swallowed errors with no alerting, raced against each other across async handoffs, and could not implement per-listing cleanup when a deal left the market.",
    primaryUsers:
      "The revenue operations team that depends on every lead reaching the CRM and the right outreach sequence, and the operators who triage the exceptions.",
    waltersRole:
      "Designed the service architecture, the shared enrollment contract, the retry and idempotency model, and the observability approach, then directed and verified the AI-assisted implementation, including its automated test suite.",
    platformCategories: [
      "Python and FastAPI on serverless hosting",
      "CRM",
      "Sales engagement platform",
      "Shared team inbox",
      "Message queue and error monitoring",
    ],
  },
  before: [
    "The previous implementation was a collection of no-code automations, one pair per lead source. They worked until they did not, and when they did not, nobody knew. Errors were configured to be skipped silently, so a failed lead simply vanished.",
    "Each source was split across two automations, one to parse and one to enroll, connected by an async webhook handoff that created a race window. There were no tests, no version history, and no way to review a change before it ran on live leads.",
    "The sharpest limit was expressiveness. When a listing left the market, the business needed outreach stopped for that listing only. The no-code tools could only match on prospect-level fields, which cannot distinguish one buyer's inquiries across several listings, so cleanup produced both false positives and false negatives.",
    "Not everything moved to code. Automations that were genuinely simple glue, a webhook into a ticket, stayed in the no-code tools on purpose. The migration standardized the workflow first and rebuilt only what needed engineering.",
  ],
  systemDesign: {
    intro: [
      "Every lead source flows into its own small endpoint and parser, and everything downstream of a valid lead is shared: one enrollment engine that owns the outreach contract, one CRM update path, one retry and observability layer.",
      "Each endpoint runs a guard ladder ordered cheapest-first: is this a real interest email, does it parse, does the listing exist, is the listing still marketable, is this a duplicate. Expensive calls only happen for genuine new enrollable leads, and every early exit logs its reason.",
      "The enrollment engine writes a per-listing mapping back to the CRM record after each successful enrollment. That single field is what makes precise cleanup possible: when a listing leaves the market, the service finishes exactly the sequence enrollments tied to that listing and nothing else.",
    ],
    diagramCaption:
      "Five intake paths converge on a shared enrollment core. The exception path routes failures to a durable retry queue and an owned ticket, never to silence.",
  },
  keyDecisions: [
    {
      title: "One enrollment engine, many callers",
      tradeoff:
        "Letting each source pipeline own its enrollment logic is faster to ship per source, but duplicates the most delicate contract in the system and lets the copies drift.",
      decision:
        "The outreach enrollment contract lives in exactly one module with a closed vocabulary of outcomes. Adding a lead source means writing a parser and an endpoint, never touching enrollment.",
      consequence:
        "Two later sources were added without changing the engine. The system's riskiest logic has one implementation to test, monitor, and fix.",
    },
    {
      title: "Deterministic parsing wherever formats are stable",
      tradeoff:
        "An LLM could parse every source and would be one code path. Rules are more work per source but behave identically on every run.",
      decision:
        "Sources with stable formats use deterministic parsers, tested against captured real emails. One endpoint uses LLM extraction, because it fans in several third-party marketplaces whose formats genuinely vary too much for rules.",
      consequence:
        "Most of the pipeline never has a parsing surprise. The LLM is a last resort for real format instability, not a default.",
    },
    {
      title: "The LLM can only cause a skip, never a bad action",
      tradeoff:
        "Trusting model output directly keeps the pipeline simple. Validating everything adds a layer of checks that usually pass.",
      decision:
        "LLM output is coerced into a typed structure and then walked through the same guard ladder as everything else: missing email, implausible name, unknown listing, or a platform address each stop the pipeline and file a ticket.",
      consequence:
        "A bad extraction becomes a human-visible skipped lead, not a wrong CRM record or a misdirected email. The failure mode was chosen, not discovered.",
    },
    {
      title: "Verify before retrying an ambiguous timeout",
      tradeoff:
        "When an enrollment request times out, blind retry is the easy behavior. But a timeout does not mean the request failed, and retrying a request that actually succeeded enrolls the same person twice.",
      decision:
        "On an ambiguous timeout the service first reads back recent enrollments inside a short window to see whether its request landed. It retries only when the read shows nothing, and treats an already-enrolled rejection on retry as proof the original succeeded.",
      consequence:
        "Timeouts stopped being able to create duplicate outreach. The distinction between failed and unconfirmed is encoded where it belongs, in the client.",
    },
    {
      title: "One definition of a marketable listing",
      tradeoff:
        "Intake and cleanup each need to know whether a listing is still active. Two lists of qualifying stages is the obvious implementation, and also two lists that will eventually disagree.",
      decision:
        "A single shared function defines listing marketability. Intake uses it as a guard; cleanup uses its inverse as a trigger. Unknown future stages default to safe behavior.",
      consequence:
        "The two halves of the listing lifecycle cannot drift apart, and a new stage added upstream can never silently start cancelling outreach.",
    },
  ],
  humanMachineRoles: [
    {
      activity: "Parsing stable-format lead emails",
      role: "deterministic",
      rationale: "Known formats deserve rules that behave identically every run.",
    },
    {
      activity: "Extracting leads from unstable third-party formats",
      role: "llm",
      rationale: "Several marketplaces vary their formats too much for rules.",
    },
    {
      activity: "CRM updates, enrollment, dedup, retries",
      role: "deterministic",
      rationale: "Side-effecting operations must be exact and idempotent.",
    },
    {
      activity: "Triage of ticketed exceptions",
      role: "human",
      rationale: "Each ticket is an actionable business question, like a listing missing from the CRM.",
    },
    {
      activity: "Review of emails the parser declined",
      role: "human",
      rationale: "Non-interest emails stay in the shared inbox, so parser gaps surface to people instead of vanishing.",
    },
  ],
  reliability: [
    "Retries run at two tiers. Transport-level retries with backoff handle rate limits and transient server errors. Above that, any unhandled failure is republished to a durable queue and the original webhook gets a success response, so the upstream system does not also retry and double-process. A delivery that keeps failing lands in a visible dead-letter queue and files an urgent ticket.",
    "Idempotency is layered so retries stay safe: a dedup key on every lead, a pre-enrollment check against the CRM record, and cleanup operations that are no-ops when repeated.",
    "Every request carries a trace ID through structured logs, so one lead's whole journey is reconstructable. Errors go to an error monitor with context, and actionable failures file deduplicated tickets that accumulate recurrences instead of flooding the queue.",
    "The test suite is fixture-driven: captured real payloads from every source and every observed format variant, exercised in CI on every change. When a new format appears in production, it becomes a fixture.",
  ],
  outcome: {
    paragraphs: [
      "The service runs the inbound buyer flow in production, processing 500+ leads per month and saving the team 15+ hours of manual work every week. Failures that used to vanish now have owners: every skipped lead has a logged reason, every exception has a ticket, and every retry is safe to repeat.",
      "The rebuild also unlocked logic the old tools could not express. Per-listing cleanup now finishes exactly the right outreach when a deal leaves the market, which mattered because buyers routinely inquire about several listings at once.",
    ],
  },
  reflection: {
    heading: "What I would improve next",
    paragraphs: [
      "The LLM-parsed source remains the least deterministic part of the system. Its guard ladder catches the damaging failure modes, but I would like tighter schema enforcement at the extraction step itself.",
      "A small number of legacy records predate the per-listing mapping that cleanup depends on. They are skipped and logged rather than silently missed, and a backfill exists, but the honest state is that the mapping is complete going forward, not retroactively.",
      "Some accepted limitations are documented rather than fixed, like first-touch personalization showing the most recent listing when one buyer is enrolled for several. Writing the limitation down with its reasoning was the right call at the time; revisiting it belongs on the roadmap.",
    ],
  },
  disclosure:
    "I designed the workflow, architecture, business rules, validation approach, and test criteria, then used AI-assisted development to implement and iterate on the system, including its automated test suite.",
};
