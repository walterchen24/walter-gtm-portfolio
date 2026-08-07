"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ListingCard from "@/components/prototype/ListingCard";
import ScoringMatrix from "@/components/prototype/ScoringMatrix";
import FilteredNote from "@/components/prototype/FilteredNote";
import BuyerRow from "@/components/prototype/BuyerRow";
import {
  demoBuyers,
  demoListing,
  filteredCandidates,
  scoringCategories,
  type CategoryId,
} from "@/data/prototype/sb-demo";
import { defaultWeights, rankBuyers, type Weights } from "@/lib/sb-demo-score";

/** Client-side state and layout for the strategic-buyer-pipeline demo: listing, scoring weights, and the ranked buyer list. */
export default function SBDemo() {
  const [weights, setWeights] = useState<Weights>(defaultWeights);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const previousTopIdRef = useRef<string | null>(null);

  const rankedBuyers = useMemo(() => rankBuyers(demoBuyers, weights), [weights]);
  const topBuyer = rankedBuyers[0];

  // Announce the new leader only on a genuine change, never on initial mount.
  useEffect(() => {
    if (!topBuyer) return;
    if (previousTopIdRef.current !== null && previousTopIdRef.current !== topBuyer.id) {
      setAnnouncement(`Top ranked: ${topBuyer.name}`);
    }
    previousTopIdRef.current = topBuyer.id;
  }, [topBuyer]);

  function handleWeightChange(id: CategoryId, value: number) {
    setWeights((current) => ({ ...current, [id]: value }));
  }

  function handleReset() {
    setWeights(defaultWeights);
  }

  function handleToggle(id: string) {
    setExpandedId((current) => (current === id ? null : id));
  }

  return (
    <div className="space-y-16">
      <ListingCard listing={demoListing} />

      <ScoringMatrix
        categories={scoringCategories}
        weights={weights}
        onWeightChange={handleWeightChange}
        onReset={handleReset}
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
              weights={weights}
              isExpanded={expandedId === buyer.id}
              onToggle={() => handleToggle(buyer.id)}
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
