import { describe, expect, it } from "vitest";

// Import every module under content/ and data/ explicitly, so a new file in
// either directory that forgets to be added here is a visible gap, not a
// silent one. Namespace imports capture every named export of each module.
import * as strategicBuyerSystem from "../content/projects/strategic-buyer-system";
import * as inboundAutomationService from "../content/projects/inbound-automation-service";
import * as contextLayer from "../content/projects/context-layer";
import * as projectsIndex from "../content/projects/index";
import * as prototypeAccounts from "../data/prototype/accounts";
import * as prototypeDemoScript from "../data/prototype/demo-script";

const modules: Record<string, unknown> = {
  "content/projects/strategic-buyer-system": strategicBuyerSystem,
  "content/projects/inbound-automation-service": inboundAutomationService,
  "content/projects/context-layer": contextLayer,
  "content/projects/index": projectsIndex,
  "data/prototype/accounts": prototypeAccounts,
  "data/prototype/demo-script": prototypeDemoScript,
};

// JSON.stringify already drops function-valued properties (e.g. index.ts's
// getCaseStudy helper), which is what we want: only serializable content
// data is checked.
const corpus = Object.entries(modules)
  .map(([name, mod]) => `--- ${name} ---\n${JSON.stringify(mod)}`)
  .join("\n");

function findMatches(patterns: RegExp[]): string[] {
  const hits: string[] = [];
  for (const pattern of patterns) {
    const match = corpus.match(pattern);
    if (match) {
      hits.push(`${pattern} matched ${JSON.stringify(match[0])}`);
    }
  }
  return hits;
}

describe("content and data privacy scrub", () => {
  it("has non-empty content to scan (sanity check)", () => {
    expect(corpus.length).toBeGreaterThan(100);
  });

  it("contains no internal tool, vendor, or scoring-mechanism names", () => {
    const hits = findMatches([
      /thresh/i,
      /\bbaton\b/i,
      /\battio\b/i,
      /\bzapier\b/i,
      /\bgong\b/i,
      /\bvoltron\b/i,
      /\bwhitepages\b/i,
      /\bdeepline\b/i,
      /\boutreach\.io\b/i,
    ]);
    expect(hits).toEqual([]);
  });

  it("contains no email addresses", () => {
    const hits = findMatches([/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i]);
    expect(hits).toEqual([]);
  });

  it("contains no phone numbers", () => {
    const hits = findMatches([/\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/]);
    expect(hits).toEqual([]);
  });

  it("contains no API key shapes or auth header fragments", () => {
    const hits = findMatches([/\bsk-[a-z0-9]/i, /api[_-]?key/i, /bearer /i]);
    expect(hits).toEqual([]);
  });

  it("contains no internal hosts or any URLs at all", () => {
    const hits = findMatches([
      /batonmarket\.com/i,
      /supabase\.co/i,
      /vercel\.app/i,
      /https?:\/\//,
    ]);
    expect(hits).toEqual([]);
  });
});
