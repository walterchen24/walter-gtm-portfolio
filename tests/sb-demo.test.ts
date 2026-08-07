import { describe, expect, it } from "vitest";
import {
  demoBuyers,
  type CategoryId,
} from "@/data/demo/sb-demo";
import {
  defaultWeights,
  rankBuyers,
  tierFor,
  weightedScore,
  type Weights,
} from "@/lib/sb-demo-score";

const ALL_CATEGORY_IDS: CategoryId[] = ["fit", "size", "geo", "history"];

const ZERO_WEIGHTS: Weights = { fit: 0, size: 0, geo: 0, history: 0 };

describe("defaultWeights", () => {
  it("matches the percentage defaults, summing to 100", () => {
    expect(defaultWeights).toEqual({ fit: 35, size: 25, geo: 15, history: 25 });
    expect(Object.values(defaultWeights).reduce((sum, w) => sum + w, 0)).toBe(100);
  });
});

describe("weightedScore", () => {
  it("is deterministic and within [0, 10] for every buyer at default weights", () => {
    for (const buyer of demoBuyers) {
      const first = weightedScore(buyer, defaultWeights);
      const second = weightedScore(buyer, defaultWeights);
      expect(first).toBe(second);
      expect(first).toBeGreaterThanOrEqual(0);
      expect(first).toBeLessThanOrEqual(10);
    }
  });

  it("scores Meridian Industrial Group at 8.65 under the default weights", () => {
    const meridian = demoBuyers.find((buyer) => buyer.id === "meridian");
    expect(meridian).toBeDefined();
    expect(weightedScore(meridian!, defaultWeights)).toBeCloseTo(8.65, 2);
  });

  it("returns 0 for every buyer when all weights are zero", () => {
    for (const buyer of demoBuyers) {
      expect(weightedScore(buyer, ZERO_WEIGHTS)).toBe(0);
    }
  });
});

describe("rankBuyers", () => {
  it("puts Meridian Industrial Group first under the default weights", () => {
    const ranked = rankBuyers(demoBuyers, defaultWeights);
    expect(ranked[0].id).toBe("meridian");
  });

  it("re-ranks Cascade Bearing & Drive above Meridian when only geography is weighted", () => {
    const weights: Weights = { fit: 0, size: 0, geo: 100, history: 0 };
    const ranked = rankBuyers(demoBuyers, weights);
    const cascadeIndex = ranked.findIndex((buyer) => buyer.id === "cascade");
    const meridianIndex = ranked.findIndex((buyer) => buyer.id === "meridian");
    expect(cascadeIndex).toBeGreaterThanOrEqual(0);
    expect(meridianIndex).toBeGreaterThanOrEqual(0);
    expect(cascadeIndex).toBeLessThan(meridianIndex);
  });
});

describe("tierFor", () => {
  it("maps the tier boundaries correctly", () => {
    expect(tierFor(7.5)).toBe("Tier 1");
    expect(tierFor(6)).toBe("Tier 2");
    expect(tierFor(5.99)).toBe("Tier 3");
  });
});

describe("sb-demo fixture integrity", () => {
  it("has exactly 8 buyers", () => {
    expect(demoBuyers).toHaveLength(8);
  });

  for (const buyer of demoBuyers) {
    describe(`buyer: ${buyer.id}`, () => {
      it("has exactly 4 scores covering all 4 category ids", () => {
        expect(buyer.scores).toHaveLength(4);
        const categoryIds = buyer.scores.map((score) => score.category);
        expect(new Set(categoryIds)).toEqual(new Set(ALL_CATEGORY_IDS));
      });

      it("has integer scores between 0 and 10", () => {
        for (const { score } of buyer.scores) {
          expect(Number.isInteger(score)).toBe(true);
          expect(score).toBeGreaterThanOrEqual(0);
          expect(score).toBeLessThanOrEqual(10);
        }
      });

      it("has non-empty analysis, verification, and descriptor", () => {
        expect(buyer.analysis.length).toBeGreaterThan(0);
        for (const paragraph of buyer.analysis) {
          expect(paragraph.trim().length).toBeGreaterThan(0);
        }
        expect(buyer.verification.trim().length).toBeGreaterThan(0);
        expect(buyer.descriptor.trim().length).toBeGreaterThan(0);
      });

      it("has a non-empty email subject and at least 2 body paragraphs", () => {
        expect(buyer.emailDraft.subject.trim().length).toBeGreaterThan(0);
        expect(buyer.emailDraft.body.length).toBeGreaterThanOrEqual(2);
        for (const paragraph of buyer.emailDraft.body) {
          expect(paragraph.trim().length).toBeGreaterThan(0);
        }
      });

      it("has a domain ending in .example", () => {
        expect(buyer.domain.endsWith(".example")).toBe(true);
      });
    });
  }
});

describe("anonymity guard", () => {
  it("never names the seller in buyer-facing outreach copy", () => {
    for (const buyer of demoBuyers) {
      expect(buyer.emailDraft.subject).not.toContain("Harbor Peak");
      for (const paragraph of buyer.emailDraft.body) {
        expect(paragraph).not.toContain("Harbor Peak");
      }
    }
  });
});
