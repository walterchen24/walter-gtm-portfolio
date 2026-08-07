// Guided-demo script: each entry pairs a caption with the action the
// "Continue" button dispatches next. User-paced; no timers.
// The action objects must match PrototypeAction in lib/prototype-reducer.ts.

export type DemoStep = {
  caption: string;
  /** Serialized action the guided demo dispatches when the user continues. */
  action:
    | { type: "SELECT_ACCOUNT"; accountId: string }
    | { type: "GO_TO_STEP"; step: "evidence" | "hypothesis" | "decision" | "brief" }
    | { type: "APPROVE" };
};

export const demoScript: DemoStep[] = [
  {
    caption:
      "This demo walks one account from raw signals to a partner-ready brief. Start with Northgale Markets, a fictional regional grocer where several signals landed in the same month.",
    action: { type: "SELECT_ACCOUNT", accountId: "northgale" },
  },
  {
    caption:
      "First, the evidence. Each signal shows what was observed, where it came from, how fresh it is, and a confidence level. Nothing here is a score; every card is inspectable on its own.",
    action: { type: "GO_TO_STEP", step: "evidence" },
  },
  {
    caption:
      "The synthesis turns those signals into a hypothesis: what changed, why it may create a need, who likely owns it, and which relationship reaches them. Note the counter-signals and unknowns; uncertainty is shown, not hidden.",
    action: { type: "GO_TO_STEP", step: "hypothesis" },
  },
  {
    caption:
      "Now the human decision. There is no send button anywhere in this flow. The system recommends; a partner decides whether this is worth their relationship capital. You can also edit the hypothesis or defer with a review trigger.",
    action: { type: "GO_TO_STEP", step: "decision" },
  },
  {
    caption:
      "Approve it for partner review to see the final artifact.",
    action: { type: "APPROVE" },
  },
  {
    caption:
      "The brief is what a partner reads before deciding to act: the hypothesis, its evidence, the relationship path, a suggested opener, and the risks. Copy it, or reset and explore the other accounts freely.",
    action: { type: "GO_TO_STEP", step: "brief" },
  },
];
