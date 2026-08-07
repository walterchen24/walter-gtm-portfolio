import { describe, expect, it } from "vitest";
import { accounts } from "@/data/prototype/accounts";
import { buildBriefText, type BriefDecision } from "@/lib/brief";
import type { Hypothesis } from "@/lib/types";

const HYPOTHESIS_STRING_FIELDS: (keyof Hypothesis)[] = [
  "change",
  "potentialNeed",
  "likelyOwner",
  "relevantCapability",
  "bestAccessPath",
  "suggestedOpener",
  "recommendedAction",
];

describe("prototype account fixtures", () => {
  it("has four fictional accounts", () => {
    expect(accounts).toHaveLength(4);
  });

  for (const account of accounts) {
    describe(`account: ${account.id}`, () => {
      it("has between 2 and 4 signals", () => {
        expect(account.signals.length).toBeGreaterThanOrEqual(2);
        expect(account.signals.length).toBeLessThanOrEqual(4);
      });

      it("has at least one relationship", () => {
        expect(account.relationships.length).toBeGreaterThanOrEqual(1);
      });

      it("has at least one supporting signal id", () => {
        expect(account.hypothesis.supportingSignalIds.length).toBeGreaterThan(0);
      });

      it("resolves every supportingSignalId to one of its own signals", () => {
        const signalIds = new Set(account.signals.map((signal) => signal.id));
        for (const id of account.hypothesis.supportingSignalIds) {
          expect(signalIds.has(id)).toBe(true);
        }
      });

      it("has non-empty hypothesis string fields", () => {
        for (const field of HYPOTHESIS_STRING_FIELDS) {
          const value = account.hypothesis[field];
          expect(typeof value).toBe("string");
          expect((value as string).trim().length).toBeGreaterThan(0);
        }
      });
    });
  }
});

describe("buildBriefText", () => {
  const account = accounts[0];
  const approved: BriefDecision = { status: "approved" };

  it("is deterministic across repeated calls with the same inputs", () => {
    const first = buildBriefText(account, account.hypothesis, approved);
    const second = buildBriefText(account, account.hypothesis, approved);
    expect(first).toBe(second);
  });

  it("contains all seven labeled sections, in order", () => {
    const text = buildBriefText(account, account.hypothesis, approved);
    const sectionLabels = [
      "ACCOUNT",
      "OPPORTUNITY HYPOTHESIS",
      "EVIDENCE SUMMARY",
      "RELATIONSHIP PATH",
      "SUGGESTED OPENER",
      "RISKS AND UNKNOWNS",
      "RECOMMENDED NEXT ACTION",
    ];

    let previousIndex = -1;
    for (const label of sectionLabels) {
      const index = text.indexOf(label);
      expect(index).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }
  });

  it("reflects a deferred decision's review trigger", () => {
    const text = buildBriefText(account, account.hypothesis, {
      status: "deferred",
      deferTrigger: "Review again in 30 days",
    });
    expect(text).toContain("Review again in 30 days");
  });
});
