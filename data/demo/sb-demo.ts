// Synthetic demo data for the strategic buyer pipeline prototype.
// Every company, person, figure, and domain below is fictional. Domains use
// the reserved .example TLD. Nothing here describes a real business or deal.

export type CategoryId = "fit" | "size" | "geo" | "history";

export type ScoringCategory = {
  id: CategoryId;
  label: string;
  description: string;
  /** Recommended weight as a percentage. The four defaults sum to 100. */
  defaultWeight: number;
};

export type CategoryScore = {
  category: CategoryId;
  /** 0-10, fixed per buyer; the weights are what the user adjusts. */
  score: number;
  note: string;
};

export type DemoBuyer = {
  id: string;
  name: string;
  domain: string;
  /** One line shown in the collapsed row. */
  descriptor: string;
  sourceChannel: string;
  verification: string;
  analysis: string[];
  scores: CategoryScore[];
  emailDraft: {
    subject: string;
    body: string[];
  };
};

export type DemoListing = {
  name: string;
  industry: string;
  region: string;
  metrics: { label: string; value: string }[];
  background: string[];
  sellerGoal: string;
};

export const scoringCategories: ScoringCategory[] = [
  {
    id: "fit",
    label: "Strategic fit",
    description: "How closely the buyer's model matches the shape of this deal",
    defaultWeight: 35,
  },
  {
    id: "size",
    label: "Size capacity",
    description: "Whether a deal this size is realistic for this buyer",
    defaultWeight: 25,
  },
  {
    id: "geo",
    label: "Geography",
    description: "Territory and service-area logic for combining operations",
    defaultWeight: 15,
  },
  {
    id: "history",
    label: "Acquisition history",
    description: "Demonstrated appetite and pattern of past acquisitions",
    defaultWeight: 25,
  },
];

export const demoListing: DemoListing = {
  name: "Harbor Peak Industrial Supply",
  industry: "Industrial MRO parts distribution",
  region: "Pacific Northwest",
  metrics: [
    { label: "Revenue", value: "$5.2M" },
    { label: "EBITDA", value: "$1.1M" },
    { label: "Employees", value: "18" },
    { label: "Founded", value: "2004" },
    { label: "Customers", value: "~400 active accounts" },
    { label: "Revenue mix", value: "70% repeat industrial accounts" },
  ],
  background: [
    "A distributor of maintenance, repair, and operations parts serving manufacturers and food processors across Washington and Oregon. Two warehouse locations, an in-house delivery fleet, and long-tenured counter staff who hold most of the customer relationships.",
    "The owner is retiring after two decades and wants the team kept intact. Growth has been steady but flat for three years; the customer base is loyal and under-penetrated on adjacent product lines.",
  ],
  sellerGoal:
    "Full exit within nine months, team retained, no direct competitor contacted without approval.",
};

export const filteredCandidates: { name: string; reason: string }[] = [
  {
    name: "Rainier MRO Holdings",
    reason: "Database record; domain no longer resolves. Failed the existence check.",
  },
  {
    name: "NW Equipment Exchange",
    reason: "Only web presence is a directory profile. A third-party page does not count as existence.",
  },
];

export const demoBuyers: DemoBuyer[] = [
  {
    id: "meridian",
    name: "Meridian Industrial Group",
    domain: "meridianindustrial.example",
    descriptor: "PE-backed distribution platform rolling up regional MRO houses",
    sourceChannel: "Acquirer mapping",
    verification: "Verified: own domain live, model confirmed from two primary sources.",
    analysis: [
      "A sponsor-backed platform that has bought four regional MRO distributors in three years, keeping local brands and management in place. Harbor Peak matches its stated add-on profile almost exactly: dense repeat accounts, delivery routes, and an owner ready to transition.",
      "The platform's closest branch is two states away, so the geographic synergy is thinner than a local rival's, but its playbook does not depend on route overlap.",
    ],
    scores: [
      { category: "fit", score: 9, note: "Add-on profile matches the deal shape almost exactly" },
      { category: "size", score: 9, note: "Typical add-on size brackets this deal comfortably" },
      { category: "geo", score: 5, note: "No Pacific Northwest branch yet; entry play, not tuck-in" },
      { category: "history", score: 10, note: "Four comparable acquisitions in three years" },
    ],
    emailDraft: {
      subject: "PNW industrial distributor, $5M revenue, retiring owner",
      body: [
        "Given your recent add-on in regional MRO distribution, this may fit the thesis: a Pacific Northwest parts distributor doing about $5M revenue, with strong repeat industrial accounts and an owner planning a full exit.",
        "Two warehouse locations with an in-house delivery fleet, and a tenured team the owner wants retained. It would be a market entry rather than a tuck-in for you, which cuts both ways.",
        "If the profile is interesting I can share an anonymous summary and timing.",
      ],
    },
  },
  {
    id: "cascade",
    name: "Cascade Bearing & Drive",
    domain: "cascade-bearing.example",
    descriptor: "Regional power-transmission distributor one metro to the south",
    sourceChannel: "Web research",
    verification: "Verified: own domain live, service area confirmed on the buyer's site.",
    analysis: [
      "A direct regional peer with an overlapping supplier base and a service territory that ends where Harbor Peak's begins. Combining route density is the obvious synergy, and the counter-staff model is identical.",
      "As a direct competitor, this buyer is exactly the kind the seller may exclude at client review. The recommendation is to score it honestly and let the seller decide; the pipeline never contacts anyone before that review.",
    ],
    scores: [
      { category: "fit", score: 8, note: "Same model, adjacent territory, shared suppliers" },
      { category: "size", score: 6, note: "Would be its largest deal to date; financing likely needed" },
      { category: "geo", score: 10, note: "Territories border; route density is the whole thesis" },
      { category: "history", score: 4, note: "One small asset purchase on record" },
    ],
    emailDraft: {
      subject: "Neighboring territory, complementary line card",
      body: [
        "A parts distributor in a bordering Pacific Northwest territory is preparing for an ownership transition. Around $5M revenue with 70% repeat industrial accounts, and a line card that complements power-transmission specialists.",
        "For a buyer with adjacent routes the delivery-density math is unusually clean.",
        "Open to a short call to see whether the geography works?",
      ],
    },
  },
  {
    id: "columbia",
    name: "Columbia Basin Industrial",
    domain: "columbiabasin-ind.example",
    descriptor: "Eastern Washington distributor stated ambition to expand west",
    sourceChannel: "Web research",
    verification: "Verified: own domain live; westward expansion stated on the buyer's own site.",
    analysis: [
      "A mid-sized distributor east of the Cascades whose site announces intent to serve the I-5 corridor. Buying Harbor Peak would be faster than building: two warehouses, a fleet, and four hundred active accounts on day one.",
      "No completed acquisitions on record, so execution risk is real. The stated intent is public and recent, which raises confidence that outreach lands with a motivated reader.",
    ],
    scores: [
      { category: "fit", score: 7, note: "Same business, one product family narrower" },
      { category: "size", score: 7, note: "Comparable revenue; a full acquisition would stretch but not break" },
      { category: "geo", score: 9, note: "Buying beats building for its stated westward plan" },
      { category: "history", score: 3, note: "No completed acquisitions found" },
    ],
    emailDraft: {
      subject: "A faster route to the west side",
      body: [
        "If the westward expansion on your site is still the plan, there may be a shortcut: a west-side MRO distributor with two warehouses and its own delivery fleet, serving about 400 active accounts, is preparing for an owner exit.",
        "Roughly $5M revenue with a strong repeat base. Acquiring an operating branch network tends to beat greenfield on both speed and customer retention.",
        "Happy to share an anonymous profile if useful.",
      ],
    },
  },
  {
    id: "pacific",
    name: "Pacific Fastener Supply",
    domain: "pacfastener.example",
    descriptor: "Specialty fastener house adding adjacent MRO lines",
    sourceChannel: "Adjacent-line mapping",
    verification: "Verified: own domain live, expansion into MRO lines confirmed in a trade interview.",
    analysis: [
      "A fastener specialist that has been adding general MRO categories to defend accounts against one-stop competitors. Harbor Peak's book would bring exactly the categories it lacks, with modest customer overlap.",
      "Cross-selling two catalogs across one combined account base is the upside; integrating two different inventory disciplines is the risk.",
    ],
    scores: [
      { category: "fit", score: 7, note: "Adjacent lines, complementary catalog, modest overlap" },
      { category: "size", score: 6, note: "Slightly larger than Harbor Peak; digestible with financing" },
      { category: "geo", score: 7, note: "Same metro footprint, different customer corridors" },
      { category: "history", score: 5, note: "One line-card acquisition completed last year" },
    ],
    emailDraft: {
      subject: "The MRO categories your line card is missing",
      body: [
        "A Pacific Northwest MRO distributor with about $5M revenue is preparing for an ownership transition. Its category mix is close to the inverse of a specialty fastener catalog, with modest account overlap.",
        "For a buyer already adding general MRO lines, this looks more like a cross-sell than a consolidation.",
        "Worth a short conversation?",
      ],
    },
  },
  {
    id: "timberline",
    name: "Timberline Tool & Abrasives",
    domain: "timberlinetool.example",
    descriptor: "Cutting-tool distributor with an aging owner pair",
    sourceChannel: "Buyer database",
    verification: "Verified: database hit re-checked against the buyer's own live site.",
    analysis: [
      "A tooling and abrasives distributor of similar age and size whose owners have themselves signaled interest in growing by acquisition before their own eventual exit. A merger of near-equals is plausible but structurally harder than a platform purchase.",
      "Scored honestly rather than optimistically: the fit is real, the capacity is the open question.",
    ],
    scores: [
      { category: "fit", score: 6, note: "Similar model; merger of near-equals is harder to execute" },
      { category: "size", score: 4, note: "Similar size; would need seller financing or partners" },
      { category: "geo", score: 8, note: "Overlapping metro, complementary delivery days" },
      { category: "history", score: 4, note: "Stated intent to acquire; nothing completed" },
    ],
    emailDraft: {
      subject: "Combining two strong local books",
      body: [
        "A local MRO parts distributor, around $5M revenue with deep repeat accounts, is preparing for an owner transition and is open to structures beyond a simple sale.",
        "For a similarly sized tooling house, a combination could double route density without doubling overhead.",
        "If growing by acquisition is still on your roadmap, I can share more under an anonymous profile.",
      ],
    },
  },
  {
    id: "sound",
    name: "Sound Supply Co.",
    domain: "soundsupply.example",
    descriptor: "Janitorial-and-safety distributor diversifying its catalog",
    sourceChannel: "Web research",
    verification: "Verified: own domain live; diversification confirmed from recent catalog additions.",
    analysis: [
      "A facilities-supply distributor whose recent catalog additions point toward industrial MRO. The customer bases barely overlap, which makes the revenue additive but the operational synergy thin.",
      "A plausible but second-tier fit: the acquisition would be diversification rather than consolidation, and diversifying buyers close at lower rates.",
    ],
    scores: [
      { category: "fit", score: 5, note: "Diversification play; thin operational overlap" },
      { category: "size", score: 7, note: "Larger than Harbor Peak; capacity is not the issue" },
      { category: "geo", score: 8, note: "Same metro, existing delivery infrastructure" },
      { category: "history", score: 3, note: "No acquisitions found; growth has been organic" },
    ],
    emailDraft: {
      subject: "Industrial MRO book in your delivery footprint",
      body: [
        "A Pacific Northwest industrial parts distributor with about $5M revenue is preparing for an ownership exit. Its accounts are manufacturers and processors, almost entirely outside a facilities-supply customer base.",
        "For a distributor already broadening beyond janitorial and safety lines, this would add an industrial book onto existing routes.",
        "Glad to share a profile if catalog expansion is still the direction.",
      ],
    },
  },
  {
    id: "elkridge",
    name: "Elk Ridge Equipment Co.",
    domain: "elkridge-equip.example",
    descriptor: "Smaller rival distributor two counties north",
    sourceChannel: "Web research",
    verification: "Verified: own domain live, territory confirmed.",
    analysis: [
      "A smaller competitor whose territory sits just north of Harbor Peak's. The strategic logic is clean, but the size relationship is inverted: this buyer is roughly half the target's revenue.",
      "Kept on the list because reply behavior, and the deal structures sellers accept, are not always predicted by size alone. The score reflects the capacity risk honestly.",
    ],
    scores: [
      { category: "fit", score: 7, note: "Same model, same suppliers, adjacent territory" },
      { category: "size", score: 2, note: "Half the target's revenue; would need heavy financing" },
      { category: "geo", score: 9, note: "Territories adjacent to the north" },
      { category: "history", score: 2, note: "No acquisition record" },
    ],
    emailDraft: {
      subject: "Southern neighbor considering an exit",
      body: [
        "A larger MRO distributor in the territory just south of yours is preparing for an ownership transition. Around $5M revenue across two warehouses, with a repeat industrial base.",
        "For a neighboring operator this is ambitious but not impossible; sellers in transitions like this sometimes prefer a known local buyer with the right structure.",
        "If that is a conversation worth having, I can share details under an anonymous profile.",
      ],
    },
  },
  {
    id: "juniper",
    name: "Juniper Capital Partners",
    domain: "junipercap.example",
    descriptor: "Independent sponsor focused on distribution businesses",
    sourceChannel: "Buyer database",
    verification: "Verified: own domain live; mandate confirmed from the buyer's published criteria.",
    analysis: [
      "An independent sponsor with a published mandate for distribution businesses. Its stated deal range starts above this listing's likely price, which is exactly the size-realism gap the pipeline flags rather than hides.",
      "Included because published mandates drift and sponsors sometimes reach down for a strong platform seed, but the score is capped by the mismatch.",
    ],
    scores: [
      { category: "fit", score: 8, note: "Distribution mandate matches the sector exactly" },
      { category: "size", score: 3, note: "Published range starts above this deal; flagged size mismatch" },
      { category: "geo", score: 5, note: "Geography-agnostic mandate" },
      { category: "history", score: 7, note: "Two platform acquisitions, different subsectors" },
    ],
    emailDraft: {
      subject: "Platform-sized fundamentals, smaller check",
      body: [
        "A Pacific Northwest MRO distributor is preparing for a full owner exit: roughly $5M revenue and $1M+ EBITDA, with strong repeat accounts and a management-ready team.",
        "It sits below your published range, so this is only relevant if a smaller platform seed in distribution is ever interesting.",
        "If so, I can share an anonymous summary.",
      ],
    },
  },
];
