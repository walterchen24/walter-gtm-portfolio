import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { demoBuyers, demoListing } from "@/data/demo/sb-demo";
import { checkDraft } from "@/lib/draft-guardrails";

// Rewrites a buyer's outreach draft with a live model call, held to the same
// anti-slop guardrails as the seeded drafts. The request carries only a buyer
// id from the fixture set: no user text ever reaches the prompt, so the
// endpoint is bounded in both cost and injection surface. Without an API key
// the route degrades to the seeded draft.

export const runtime = "nodejs";

const MODEL = "claude-haiku-4-5";
const MAX_TOKENS = 600;

const GUARDRAIL_PROMPT = `Rules for the draft (violations are rejected mechanically):
- Never name the seller. Describe the listing only in anonymous terms ("a Pacific Northwest MRO parts distributor").
- No contrast framing ("it's not X, it's Y", "not just X but Y"). State points directly.
- No slop vocabulary: leverage, synergy, seamless, robust, unlock, elevate, delve, foster, bolster, empower, streamline, holistic, "perfect fit", "unique opportunity", "compelling opportunity", "exciting".
- No three-item parallel lists ("X, Y, and Z"). Two items or one concrete detail.
- No dramatic-reveal stems ("Here's the thing", "The best part?").
- No formal transitions (furthermore, moreover, additionally).
- No counted or year-stamped facts about the recipient ("your 4 acquisitions", "since 2023"). Reference at most one recent buyer fact, unnumbered and undated, and only facts the buyer publishes about themselves.
- ASCII punctuation only. No em dashes, en dashes, curly quotes, or ellipsis characters.
- Subject line: sentence case, no colon-label format, never the word "opportunity".
- Total body under 90 words, 2-3 short paragraphs, ending with a lightweight ask (a short reply, not a scheduled call).`;

function buildPrompt(buyerId: string): string | null {
  const buyer = demoBuyers.find((b) => b.id === buyerId);
  if (!buyer) return null;
  return [
    `Write a cold outreach email draft to a potential acquirer on behalf of a sell-side M&A advisor.`,
    ``,
    `The listing (never name it; the recipient must not learn the seller's identity):`,
    `Industry: ${demoListing.industry}. Region: ${demoListing.region}.`,
    demoListing.metrics.map((m) => `${m.label}: ${m.value}`).join(". ") + ".",
    ``,
    `The recipient (fictional demo data):`,
    `${buyer.name}: ${buyer.descriptor}.`,
    buyer.analysis.join(" "),
    ``,
    GUARDRAIL_PROMPT,
    ``,
    `Respond with ONLY a JSON object, no code fences: {"subject": string, "body": [string, ...]} where body is 2-3 short paragraphs.`,
  ].join("\n");
}

type DraftPayload = { subject: string; body: string[] };

function parseDraft(text: string): DraftPayload | null {
  const cleaned = text.replace(/^```(?:json)?\s*|\s*```$/g, "").trim();
  try {
    const parsed = JSON.parse(cleaned) as Partial<DraftPayload>;
    if (
      typeof parsed.subject !== "string" ||
      !Array.isArray(parsed.body) ||
      parsed.body.length === 0 ||
      !parsed.body.every((p) => typeof p === "string" && p.trim().length > 0)
    ) {
      return null;
    }
    return { subject: parsed.subject.trim(), body: parsed.body.map((p) => p.trim()) };
  } catch {
    return null;
  }
}

function validate(draft: DraftPayload): string[] {
  const flags = checkDraft(draft.subject, draft.body.join("\n\n"));
  const issues = flags.map((f) => `${f.rule}: "${f.match}"`);
  if (/harbor peak/i.test(draft.subject + " " + draft.body.join(" "))) {
    issues.push('Named the seller: "Harbor Peak" must not appear.');
  }
  return issues;
}

export async function POST(request: Request) {
  let buyerId: unknown;
  try {
    ({ buyerId } = (await request.json()) as { buyerId?: unknown });
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (typeof buyerId !== "string") {
    return NextResponse.json({ error: "buyerId is required." }, { status: 400 });
  }
  const buyer = demoBuyers.find((b) => b.id === buyerId);
  if (!buyer) {
    return NextResponse.json({ error: "Unknown buyer." }, { status: 400 });
  }

  const fallback = {
    subject: buyer.emailDraft.subject,
    body: buyer.emailDraft.body,
    source: "seeded" as const,
  };

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(fallback);
  }

  const prompt = buildPrompt(buyer.id);
  if (!prompt) return NextResponse.json(fallback);

  const client = new Anthropic();
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: prompt }];

  try {
    for (let attempt = 0; attempt < 2; attempt++) {
      const response = await client.messages.create({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        messages,
      });
      const text = response.content
        .filter((block): block is Anthropic.TextBlock => block.type === "text")
        .map((block) => block.text)
        .join("");
      const draft = parseDraft(text);
      if (draft) {
        const issues = validate(draft);
        if (issues.length === 0) {
          return NextResponse.json({ ...draft, source: "model" as const });
        }
        // Feed the violations back once; a second failure falls through to seeded.
        messages.push(
          { role: "assistant", content: text },
          {
            role: "user",
            content: `The draft violates these guardrails. Rewrite it to comply, same JSON format:\n${issues.join("\n")}`,
          },
        );
      }
    }
    return NextResponse.json(fallback);
  } catch (error) {
    console.error("draft rewrite failed; serving seeded draft", error);
    return NextResponse.json(fallback);
  }
}
