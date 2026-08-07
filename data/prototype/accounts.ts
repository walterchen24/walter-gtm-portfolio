import type { Account } from "@/lib/types";

// All organizations, people, signals, and events below are fictional. They are
// seeded demo data for a prototype and describe no real company or person.

export const accounts: Account[] = [
  {
    id: "northgale",
    name: "Northgale Markets",
    industry: "Grocery retail",
    scale: "Regional chain, roughly 140 stores",
    context:
      "A regional grocer that has grown by acquisition and now competes with national chains investing heavily in digital loyalty. Historically strong on merchandising, historically thin on data infrastructure.",
    signals: [
      {
        id: "ng-1",
        type: "leadership",
        observation:
          "Hired a Chief Digital Officer from a national grocery chain; the announcement emphasizes personalization and loyalty economics.",
        sourceCategory: "Company newsroom",
        observedAt: "2026-07-21",
        confidence: "high",
        relevance:
          "A new digital executive from a larger operator usually arrives with a mandate and a playbook that assumes infrastructure the new company may not have.",
      },
      {
        id: "ng-2",
        type: "hiring",
        observation:
          "Cluster of engineering postings for loyalty platform, customer data, and personalization roles, all opened within three weeks.",
        sourceCategory: "Public job listings",
        observedAt: "2026-07-30",
        confidence: "high",
        relevance:
          "Hiring several build roles at once suggests an approved program, not exploratory headcount. It also suggests they intend to build in-house.",
      },
      {
        id: "ng-3",
        type: "technology",
        observation:
          "Announced a customer data platform investment as part of a loyalty relaunch slated for next year.",
        sourceCategory: "Industry press",
        observedAt: "2026-07-08",
        confidence: "medium",
        relevance:
          "CDP purchases frequently precede a harder problem: the first-party data feeding the platform is fragmented across acquired banners and legacy systems.",
      },
      {
        id: "ng-4",
        type: "competition",
        observation:
          "Two national competitors in their footprint launched retail media networks in the last two quarters.",
        sourceCategory: "Industry press",
        observedAt: "2026-06-12",
        confidence: "medium",
        relevance:
          "Retail media pressure raises the cost of a weak data foundation, because the same customer data that powers loyalty also powers advertising revenue.",
      },
    ],
    relationships: [
      {
        id: "ng-r1",
        contactName: "Dana Okafor",
        role: "VP Analytics, Northgale Markets",
        connectionType: "Former colleague of a partner",
        relationshipStrength: "strong",
        relationshipOwner: "Partner: M. Reyes",
        lastInteraction: "Spoke at the same conference panel in March; friendly follow-up exchange after.",
      },
      {
        id: "ng-r2",
        contactName: "Sam Whitfield",
        role: "Director of Loyalty",
        connectionType: "Engaged with firm content",
        relationshipStrength: "weak",
        relationshipOwner: "Unassigned",
        lastInteraction: "Downloaded a point-of-view piece on loyalty economics in May.",
      },
    ],
    hypothesis: {
      change:
        "A new Chief Digital Officer is standing up a loyalty and personalization program, backed by visible hiring and a platform investment.",
      potentialNeed:
        "The program's success depends on unifying first-party customer data across acquired banners before the platform spend can pay off. That data foundation work is rarely staffed by the first wave of platform hires and is a natural fit for outside help with a defined end state.",
      likelyOwner: "Chief Digital Officer",
      relevantCapability: "Customer data foundations and activation architecture",
      bestAccessPath:
        "Warm introduction to the CDO through Dana Okafor (VP Analytics), who has direct context on the data landscape.",
      confidence: "high",
      supportingSignalIds: ["ng-1", "ng-2", "ng-3"],
      counterSignals: [
        "The size of the engineering hiring cluster suggests an intent to build in-house, which shrinks the consulting entry point to advisory or acceleration rather than delivery.",
      ],
      unknowns: [
        "Whether the CDP decision is final or still in evaluation.",
        "Who owns data engineering today, and whether they report to the new CDO.",
      ],
      suggestedOpener:
        "A point of view on why loyalty relaunches stall when first-party data stays fragmented across acquired banners, and what sequencing the data foundation ahead of platform activation has looked like elsewhere.",
      recommendedAction:
        "Have M. Reyes ask Dana Okafor for a read on the loyalty program's data readiness, offering a point of view on sequencing data foundations ahead of platform activation.",
    },
  },
  {
    id: "harwick",
    name: "Harwick Industrial Group",
    industry: "Industrial equipment manufacturing",
    scale: "Mid-cap manufacturer, three product divisions",
    context:
      "A capital-equipment maker whose margins increasingly come from parts and service. Leadership has started talking publicly about recurring revenue, which is a significant identity shift for a company organized around machine sales.",
    signals: [
      {
        id: "hw-1",
        type: "strategy",
        observation:
          "Reorganized the service division into a new aftermarket revenue unit reporting directly to the CEO.",
        sourceCategory: "Company newsroom",
        observedAt: "2026-07-15",
        confidence: "high",
        relevance:
          "Moving service out from under product divisions and up to the CEO signals that recurring revenue is now a board-level priority, not an operational afterthought.",
      },
      {
        id: "hw-2",
        type: "hiring",
        observation:
          "New postings for connected-products and telemetry roles, including a director-level position for remote monitoring.",
        sourceCategory: "Public job listings",
        observedAt: "2026-07-27",
        confidence: "medium",
        relevance:
          "Outcome-based service contracts need machine data. Hiring for telemetry suggests they are building the instrumentation before the commercial model is settled.",
      },
      {
        id: "hw-3",
        type: "engagement",
        observation:
          "Their VP of Service attended the firm's roundtable on servitization pricing and asked two detailed questions about risk transfer.",
        sourceCategory: "Event attendance",
        observedAt: "2026-06-25",
        confidence: "high",
        relevance:
          "Direct, self-selected interest from the executive closest to the problem, on precisely the topic where the firm has a point of view.",
      },
    ],
    relationships: [
      {
        id: "hw-r1",
        contactName: "Priya Raghavan",
        role: "VP Service, Harwick Industrial",
        connectionType: "Met at firm roundtable",
        relationshipStrength: "moderate",
        relationshipOwner: "Partner: J. Ellison",
        lastInteraction: "Roundtable conversation in June; exchanged contact details.",
      },
      {
        id: "hw-r2",
        contactName: "Tom Berrios",
        role: "COO, Harwick Industrial",
        connectionType: "Advisory board acquaintance",
        relationshipStrength: "weak",
        relationshipOwner: "Partner: J. Ellison",
        lastInteraction: "Overlapping advisory board service two years ago; no recent contact.",
      },
    ],
    hypothesis: {
      change:
        "Harwick elevated aftermarket revenue to a CEO-level unit and is hiring for machine telemetry, while its service leadership is actively researching outcome-based pricing.",
      potentialNeed:
        "Designing the commercial model for outcome-based service contracts: pricing, risk transfer, and the operating handshake between product telemetry and the service organization. The reorg creates the mandate; the telemetry hiring shows the data side is ahead of the commercial side.",
      likelyOwner: "President of the new aftermarket unit, with the VP Service as sponsor",
      relevantCapability: "Recurring-revenue operating model and pricing design",
      bestAccessPath:
        "Direct follow-up from J. Ellison to Priya Raghavan, extending the roundtable conversation she initiated.",
      confidence: "high",
      supportingSignalIds: ["hw-1", "hw-2", "hw-3"],
      counterSignals: [
        "No public statement yet names an executive for the new unit, so the buying center may not exist for another quarter.",
      ],
      unknowns: [
        "Whether the reorg came with budget or is a reporting-line change only.",
        "Which incumbent consultancies already serve the product divisions.",
      ],
      suggestedOpener:
        "Pick up Priya Raghavan's roundtable questions on risk transfer: who carries downtime risk in an outcome-based contract, and what the pricing has to assume about machine-data quality.",
      recommendedAction:
        "J. Ellison sends Priya Raghavan the firm's servitization pricing material with a note picking up her risk-transfer questions, and offers a working session once the aftermarket unit has a named leader.",
    },
  },
  {
    id: "verrow",
    name: "Verrow Health",
    industry: "Healthcare delivery",
    scale: "Regional system, eleven hospitals",
    context:
      "A regional health system under the same margin pressure as its peers, publicly committed to reducing administrative burden on clinicians. New operational leadership arrived this summer.",
    signals: [
      {
        id: "vh-1",
        type: "leadership",
        observation:
          "Appointed a COO who previously led operations at a system known for its operational analytics program.",
        sourceCategory: "Company newsroom",
        observedAt: "2026-06-30",
        confidence: "high",
        relevance:
          "Executives tend to rebuild what worked in their last role. A COO from an analytics-forward system is a likely sponsor for operational data work.",
      },
      {
        id: "vh-2",
        type: "strategy",
        observation:
          "CEO's mid-year letter names reducing administrative burden as one of three system priorities.",
        sourceCategory: "Public statements",
        observedAt: "2026-07-10",
        confidence: "medium",
        relevance:
          "A stated priority creates air cover for workflow automation initiatives, and an incoming COO needs early wins aligned with it.",
      },
      {
        id: "vh-3",
        type: "hiring",
        observation:
          "Administrative and revenue-cycle postings paused over the last six weeks while clinical hiring continues at prior pace.",
        sourceCategory: "Public job listings",
        observedAt: "2026-08-01",
        confidence: "low",
        relevance:
          "Ambiguous. Could indicate automation intent in administrative functions, or simply a budget freeze that would also constrain consulting spend.",
      },
      {
        id: "vh-4",
        type: "engagement",
        observation:
          "A director in their transformation office downloaded the firm's piece on human-in-the-loop clinical workflow automation.",
        sourceCategory: "Content engagement",
        observedAt: "2026-07-19",
        confidence: "medium",
        relevance:
          "Someone inside is already researching this space with the firm's material, which makes an outreach conversation warmer than cold.",
      },
    ],
    relationships: [
      {
        id: "vh-r1",
        contactName: "Alicia Trần",
        role: "SVP Transformation, Verrow Health",
        connectionType: "Former client, prior firm engagement",
        relationshipStrength: "moderate",
        relationshipOwner: "Partner: M. Reyes",
        lastInteraction: "Quarterly check-in call in April; positive but no active work.",
      },
    ],
    hypothesis: {
      change:
        "A new COO with an operational-analytics background arrived just as the system publicly committed to reducing administrative burden.",
      potentialNeed:
        "An early-win automation portfolio for administrative workflows: identifying which processes are safe to automate, which need human review preserved, and building the case the new COO can take to the board within two quarters.",
      likelyOwner: "Chief Operating Officer",
      relevantCapability: "Workflow automation diligence with human-review design",
      bestAccessPath:
        "M. Reyes reopens the relationship with Alicia Trần in the transformation office, whose team is already reading the firm's material.",
      confidence: "medium",
      supportingSignalIds: ["vh-1", "vh-2", "vh-4"],
      counterSignals: [
        "The administrative hiring pause may reflect a budget freeze rather than automation intent, which would also constrain any consulting engagement.",
      ],
      unknowns: [
        "The new COO's actual mandate and first-hundred-days plan.",
        "Whether the transformation office reports to the COO or the CEO.",
      ],
      suggestedOpener:
        "Ask what the new COO wants to be true by the end of their first two quarters, and offer the human-in-the-loop automation framing her team has already been reading.",
      recommendedAction:
        "M. Reyes schedules the overdue check-in with Alicia Trần, references the workflow automation piece her team pulled, and listens for whether the hiring pause is strategy or freeze before proposing anything.",
    },
  },
  {
    id: "callund",
    name: "Callund Mutual",
    industry: "Property and casualty insurance",
    scale: "Mid-market regional carrier",
    context:
      "A mutual insurer with strong agent loyalty and aging core systems, watching digital-first competitors compress quote-to-bind times it cannot currently match.",
    signals: [
      {
        id: "cm-1",
        type: "competition",
        observation:
          "Two peer carriers in overlapping states launched digital-first quote flows in the past two quarters.",
        sourceCategory: "Industry press",
        observedAt: "2026-06-18",
        confidence: "high",
        relevance:
          "Competitive pressure on quote experience typically forces a modernization decision within a few planning cycles, especially where agent channels dominate.",
      },
      {
        id: "cm-2",
        type: "hiring",
        observation:
          "Postings for claims automation and customer experience roles, including a claims transformation lead.",
        sourceCategory: "Public job listings",
        observedAt: "2026-07-24",
        confidence: "medium",
        relevance:
          "Claims is where automation ambition meets the highest judgment stakes. A transformation-lead posting suggests a program forming without a settled design.",
      },
      {
        id: "cm-3",
        type: "technology",
        observation:
          "Selected a new policy administration platform, per a vendor announcement.",
        sourceCategory: "Vendor announcements",
        observedAt: "2026-05-29",
        confidence: "medium",
        relevance:
          "Core platform migrations consume internal capacity for quarters, which usually means adjacent initiatives like claims automation need outside design help.",
      },
    ],
    relationships: [
      {
        id: "cm-r1",
        contactName: "Ray Delgado",
        role: "Director of Claims, Callund Mutual",
        connectionType: "Former client contact",
        relationshipStrength: "moderate",
        relationshipOwner: "Principal: K. Osei",
        lastInteraction: "Worked together on a prior-firm engagement; occasional messages since.",
      },
    ],
    hypothesis: {
      change:
        "Competitive pressure and a core-platform migration are converging while Callund hires for a claims transformation program it has not yet designed.",
      potentialNeed:
        "Designing the claims automation roadmap around the platform migration: which decisions automate, which stay with adjusters, and how to sequence the work so the migration and the automation program do not starve each other.",
      likelyOwner: "Chief Claims Officer",
      relevantCapability: "Automation design that preserves human adjudication where it matters",
      bestAccessPath:
        "K. Osei asks Ray Delgado for a conversation about how the transformation-lead role is scoped, which reveals program maturity without pitching.",
      confidence: "medium",
      supportingSignalIds: ["cm-1", "cm-2", "cm-3"],
      counterSignals: [
        "The platform migration could absorb all discretionary budget, deferring claims work a full year.",
        "The transformation-lead hire, once made, may want to choose their own advisors.",
      ],
      unknowns: [
        "Migration timeline and whether claims is in its first phase.",
        "Whether the claims automation mandate sits with claims leadership or IT.",
      ],
      suggestedOpener:
        "Ask how Callund is deciding which claims decisions should stay with adjusters as automation expands, and share how other carriers have sequenced that work alongside a core migration.",
      recommendedAction:
        "K. Osei reaches out to Ray Delgado for a low-stakes catch-up focused on how Callund is thinking about claims judgment versus automation, and holds any proposal until the transformation lead is named.",
    },
  },
];
