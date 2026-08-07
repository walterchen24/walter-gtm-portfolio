import { describe, expect, it } from "vitest";
import { demoBuyers } from "@/data/demo/sb-demo";
import { checkDraft } from "@/lib/draft-guardrails";

describe("checkDraft", () => {
  it("flags contrast framing", () => {
    const flags = checkDraft("Update", "It's not a merger, it's a partnership.");
    expect(flags).toContainEqual(
      expect.objectContaining({
        rule: "Contrast framing (“not X, it's Y”) reads as machine-written",
      }),
    );
  });

  it("flags slop vocabulary", () => {
    const flags = checkDraft("Update", "We can leverage synergies.");
    expect(flags).toContainEqual(expect.objectContaining({ rule: "Slop vocabulary" }));
  });

  it("flags a three-item triad", () => {
    const flags = checkDraft("Update", "Same customers, same trades, and same geography.");
    expect(flags).toContainEqual(
      expect.objectContaining({
        rule: "Three-item list; two items or one concrete detail reads more human",
      }),
    );
  });

  it("flags an em dash", () => {
    const flags = checkDraft("Update", "Growth — fast");
    expect(flags).toContainEqual(
      expect.objectContaining({
        rule: "Non-ASCII punctuation renders as garbled bytes in some clients",
      }),
    );
  });

  it("flags a colon-label subject", () => {
    const flags = checkDraft("Opportunity: Deck business", "Body text here.");
    expect(flags).toContainEqual(
      expect.objectContaining({ rule: "Colon-label subject signals automation" }),
    );
  });

  it('flags the word "opportunity" in a subject', () => {
    const flags = checkDraft("This opportunity closes soon", "Body text here.");
    expect(flags).toContainEqual(
      expect.objectContaining({ rule: "Subject reads like a mass broker blast" }),
    );
  });

  it("flags database recitation: counted recipient facts", () => {
    const flags = checkDraft("Update", "We noticed your 17 acquisitions last year.");
    expect(flags).toContainEqual(
      expect.objectContaining({ rule: "Counted or year-stamped recipient facts read as scraped" }),
    );
  });

  it("flags database recitation: year-stamped facts", () => {
    const flags = checkDraft("Update", "You've been acquiring since 2023.");
    expect(flags).toContainEqual(
      expect.objectContaining({ rule: "Counted or year-stamped recipient facts read as scraped" }),
    );
  });

  it("flags a follow-up nudge", () => {
    const flags = checkDraft("Update", "Just checking in on this.");
    expect(flags).toContainEqual(
      expect.objectContaining({ rule: "Follow-up nudge carries no new information" }),
    );
  });

  it("flags a formal transition", () => {
    const flags = checkDraft("Update", "Furthermore, we agree.");
    expect(flags).toContainEqual(
      expect.objectContaining({ rule: "Formal transition; a tell at cold-email length" }),
    );
  });

  it("returns no flags for a clean draft", () => {
    const flags = checkDraft(
      "Neighboring territory, complementary line card",
      "A parts distributor in a bordering territory is preparing for an ownership transition. Worth a short reply?",
    );
    expect(flags).toEqual([]);
  });
});

describe("seeded buyer drafts", () => {
  for (const buyer of demoBuyers) {
    it(`buyer "${buyer.id}" passes every guardrail and never names the seller`, () => {
      const body = buyer.emailDraft.body.join("\n\n");
      expect(checkDraft(buyer.emailDraft.subject, body)).toEqual([]);
      expect(buyer.emailDraft.subject).not.toContain("Harbor Peak");
      expect(body).not.toContain("Harbor Peak");
    });
  }
});
