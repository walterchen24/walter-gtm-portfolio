// Anti-AI-slop guardrails for buyer-facing outreach drafts, adapted from the
// production pipeline's banned-language rules. Pure module: used by the demo
// UI (live checking of inline edits), the draft API route (validating model
// output), and tests (asserting the seeded drafts comply).

export type GuardrailFlag = {
  rule: string;
  match: string;
};

type Rule = {
  id: string;
  label: string;
  /** Applies to "subject", "body", or both. */
  scope: "subject" | "body" | "both";
  patterns: RegExp[];
};

const RULES: Rule[] = [
  {
    id: "contrast-framing",
    label: "Contrast framing (“not X, it's Y”) reads as machine-written",
    scope: "both",
    patterns: [
      /\bit'?s not\b[^.!?\n]{0,60}?\bit'?s\b/i,
      /\bisn'?t\b[^.!?\n]{0,60}?\bit'?s\b/i,
      /\bnot just\b[^.!?\n]{0,60}?\bbut\b/i,
    ],
  },
  {
    id: "slop-vocabulary",
    label: "Slop vocabulary",
    scope: "both",
    patterns: [
      /\b(leverage[sd]?|leveraging|synerg\w*|seamless\w*|robust|unlock\w*|elevate[sd]?|delve|foster\w*|bolster\w*|empower\w*|streamlin\w*|holistic)\b/i,
      /\b(perfect fit|unique opportunity|compelling opportunity|exciting)\b/i,
    ],
  },
  {
    id: "triad-rhythm",
    label: "Three-item list; two items or one concrete detail reads more human",
    scope: "both",
    patterns: [
      /\b[\w$%'+.-]+(?:\s+[\w$%'+.-]+){0,4},\s+[\w$%'+.-]+(?:\s+[\w$%'+.-]+){0,4},\s+and\s+\b/,
    ],
  },
  {
    id: "dramatic-reveal",
    label: "Dramatic-reveal stem",
    scope: "both",
    patterns: [/\b(here'?s the thing|the best part|what'?s interesting is)\b/i],
  },
  {
    id: "formal-transitions",
    label: "Formal transition; a tell at cold-email length",
    scope: "both",
    patterns: [/\b(furthermore|moreover|additionally)\b/i],
  },
  {
    id: "followup-nudges",
    label: "Follow-up nudge carries no new information",
    scope: "both",
    patterns: [/\b(checking in|just checking|bumping this|circling back|floating this)\b/i],
  },
  {
    id: "database-recitation",
    label: "Counted or year-stamped recipient facts read as scraped",
    scope: "both",
    patterns: [
      /\byour \d+\b/i,
      /\bsince (19|20)\d{2}\b/i,
      /\b\d+ (acquisitions|deals|locations|offices|employees)\b/i,
    ],
  },
  {
    id: "non-ascii-punctuation",
    label: "Non-ASCII punctuation renders as garbled bytes in some clients",
    scope: "both",
    patterns: [/[—–‘’“”…]/],
  },
  {
    id: "subject-colon-label",
    label: "Colon-label subject signals automation",
    scope: "subject",
    patterns: [/^\s*\w+(\s\w+)?:\s/],
  },
  {
    id: "subject-broker-blast",
    label: "Subject reads like a mass broker blast",
    scope: "subject",
    patterns: [/\bopportunity\b/i, /\bfor sale!\B/i],
  },
];

function findMatches(text: string, patterns: RegExp[]): string | null {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return match[0];
  }
  return null;
}

/**
 * Check a draft against the guardrails. `body` is the plain-text body
 * (paragraphs joined however the caller stores them).
 */
export function checkDraft(subject: string, body: string): GuardrailFlag[] {
  const flags: GuardrailFlag[] = [];
  for (const rule of RULES) {
    if (rule.scope === "subject" || rule.scope === "both") {
      const match = findMatches(subject, rule.patterns);
      if (match) {
        flags.push({ rule: rule.label, match: match.trim() });
        continue;
      }
    }
    if (rule.scope === "body" || rule.scope === "both") {
      const match = findMatches(body, rule.patterns);
      if (match) flags.push({ rule: rule.label, match: match.trim() });
    }
  }
  return flags;
}
