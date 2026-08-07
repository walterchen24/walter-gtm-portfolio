"use client";

import { useMemo, useState } from "react";
import ListingCard from "@/components/demo/ListingCard";
import ScoringMatrix from "@/components/demo/ScoringMatrix";
import FilteredNote from "@/components/demo/FilteredNote";
import BuyerRow from "@/components/demo/BuyerRow";
import { seededDraftState, type DraftState } from "@/components/demo/DraftEditor";
import {
  demoBuyers,
  demoListing,
  filteredCandidates,
  scoringCategories,
  type CategoryId,
  type DemoBuyer,
} from "@/data/demo/sb-demo";
import { defaultWeights, rankBuyers, type Weights } from "@/lib/sb-demo-score";

/** Client-side state and layout for the strategic-buyer-pipeline demo: listing, scoring weights, ranked buyer list, and editable drafts. */
export default function SBDemo() {
  // Two weight states: pendingWeights are bound to the sliders, appliedWeights
  // drive the ranking and the per-category "weight n%" labels below. The list
  // only re-ranks when "Rescore buyers" copies pending into applied.
  const [pendingWeights, setPendingWeights] = useState<Weights>(defaultWeights);
  const [appliedWeights, setAppliedWeights] = useState<Weights>(defaultWeights);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [drafts, setDrafts] = useState<Record<string, DraftState>>({});

  const rankedBuyers = useMemo(() => rankBuyers(demoBuyers, appliedWeights), [appliedWeights]);

  function handlePendingChange(id: CategoryId, value: number) {
    setPendingWeights((current) => ({ ...current, [id]: value }));
  }

  function handleResetPending() {
    setPendingWeights(defaultWeights);
  }

  function handleRescore() {
    setAppliedWeights(pendingWeights);
    const nextRanked = rankBuyers(demoBuyers, pendingWeights);
    const newTop = nextRanked[0];
    if (newTop) {
      setAnnouncement(`Rescored. Top ranked: ${newTop.name}`);
    }
  }

  function handleToggle(id: string) {
    setExpandedId((current) => (current === id ? null : id));
  }

  function getDraft(buyer: DemoBuyer): DraftState {
    return drafts[buyer.id] ?? seededDraftState(buyer);
  }

  function handleDraftChange(buyerId: string, next: DraftState) {
    setDrafts((current) => ({ ...current, [buyerId]: next }));
  }

  return (
    <div className="space-y-16">
      <ListingCard listing={demoListing} />

      <ScoringMatrix
        categories={scoringCategories}
        pendingWeights={pendingWeights}
        appliedWeights={appliedWeights}
        onPendingChange={handlePendingChange}
        onReset={handleResetPending}
        onRescore={handleRescore}
        announcement={announcement}
      />

      <section aria-labelledby="buyers-heading" className="space-y-6">
        <div>
          <h2 id="buyers-heading" className="font-serif text-2xl text-ink">
            Sourced buyers
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {rankedBuyers.length} verified candidates, ranked by the weights above.
          </p>
        </div>

        <FilteredNote candidates={filteredCandidates} />

        <div className="border-t border-line">
          {rankedBuyers.map((buyer, index) => (
            <BuyerRow
              key={buyer.id}
              buyer={buyer}
              rank={index + 1}
              weights={appliedWeights}
              isExpanded={expandedId === buyer.id}
              onToggle={() => handleToggle(buyer.id)}
              draft={getDraft(buyer)}
              onDraftChange={(next) => handleDraftChange(buyer.id, next)}
            />
          ))}
        </div>
      </section>

      <p className="border-t border-line pt-6 text-sm text-ink-muted">
        In production, a deal advisor approves this list and the seller reviews exclusions
        before any enrichment spend or outreach. Connections to the CRM, enrichment providers,
        and the sending platform are stubbed here: this demo is read-only.
      </p>
    </div>
  );
}
