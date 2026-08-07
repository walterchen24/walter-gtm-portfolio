// Pure scoring logic for the strategic-buyer-pipeline demo. No React, no
// side effects: the same weights always produce the same ranking.
import { type CategoryId, type DemoBuyer, scoringCategories } from "@/data/prototype/sb-demo";

export type Weights = Record<CategoryId, number>;

export type Tier = "Tier 1" | "Tier 2" | "Tier 3";

/** Recommended weights, taken from each scoring category's defaultWeight. */
export const defaultWeights: Weights = scoringCategories.reduce((weights, category) => {
  weights[category.id] = category.defaultWeight;
  return weights;
}, {} as Weights);

/**
 * Weighted average of a buyer's category scores, using the supplied weights.
 * Returns 0 if every weight is 0 (avoids dividing by zero and gives a
 * predictable floor rather than NaN).
 */
export function weightedScore(buyer: DemoBuyer, weights: Weights): number {
  let weightedSum = 0;
  let weightTotal = 0;

  for (const { category, score } of buyer.scores) {
    const weight = weights[category] ?? 0;
    weightedSum += weight * score;
    weightTotal += weight;
  }

  if (weightTotal === 0) return 0;
  return weightedSum / weightTotal;
}

/** Tier thresholds: >= 7.5 is Tier 1, >= 6 is Tier 2, otherwise Tier 3. */
export function tierFor(score: number): Tier {
  if (score >= 7.5) return "Tier 1";
  if (score >= 6) return "Tier 2";
  return "Tier 3";
}

/**
 * Ranks buyers by weighted score, descending. Ties break alphabetically by
 * name so the order is fully deterministic (never dependent on input order
 * or sort-stability quirks).
 */
export function rankBuyers(buyers: DemoBuyer[], weights: Weights): DemoBuyer[] {
  return [...buyers].sort((a, b) => {
    const scoreDelta = weightedScore(b, weights) - weightedScore(a, weights);
    if (scoreDelta !== 0) return scoreDelta;
    return a.name.localeCompare(b.name);
  });
}
