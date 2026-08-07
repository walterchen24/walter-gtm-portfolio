import { describe, expect, it } from "vitest";
import {
  getEffectiveHypothesis,
  initialState,
  prototypeReducer,
} from "@/lib/prototype-reducer";
import { accounts } from "@/data/prototype/accounts";
import { demoScript } from "@/data/prototype/demo-script";

describe("prototypeReducer", () => {
  it("SELECT_ACCOUNT sets the account and advances to evidence", () => {
    const state = prototypeReducer(initialState, {
      type: "SELECT_ACCOUNT",
      accountId: "northgale",
    });
    expect(state.accountId).toBe("northgale");
    expect(state.step).toBe("evidence");
  });

  it("GO_TO_STEP brief is a no-op without an approved decision", () => {
    const selected = prototypeReducer(initialState, {
      type: "SELECT_ACCOUNT",
      accountId: "northgale",
    });
    const attempted = prototypeReducer(selected, { type: "GO_TO_STEP", step: "brief" });
    expect(attempted).toEqual(selected);
  });

  it("GO_TO_STEP evidence is a no-op without a selected account", () => {
    const attempted = prototypeReducer(initialState, { type: "GO_TO_STEP", step: "evidence" });
    expect(attempted).toEqual(initialState);
  });

  it("keeps an edit after switching to another account and back", () => {
    let state = prototypeReducer(initialState, {
      type: "SELECT_ACCOUNT",
      accountId: "northgale",
    });
    state = prototypeReducer(state, {
      type: "SAVE_HYPOTHESIS",
      patch: { likelyOwner: "Interim Chief Digital Officer" },
    });

    state = prototypeReducer(state, { type: "SELECT_ACCOUNT", accountId: "harwick" });
    expect(state.accountId).toBe("harwick");

    state = prototypeReducer(state, { type: "SELECT_ACCOUNT", accountId: "northgale" });

    const northgale = accounts.find((account) => account.id === "northgale");
    expect(state.editedHypotheses.northgale?.likelyOwner).toBe(
      "Interim Chief Digital Officer",
    );
    expect(getEffectiveHypothesis(state, "northgale")).not.toEqual(northgale?.hypothesis);
    expect(getEffectiveHypothesis(state, "northgale")?.change).toBe(northgale?.hypothesis.change);
  });

  it("APPROVE records an approved decision and gates the brief open", () => {
    let state = prototypeReducer(initialState, {
      type: "SELECT_ACCOUNT",
      accountId: "northgale",
    });
    state = prototypeReducer(state, { type: "GO_TO_STEP", step: "decision" });
    state = prototypeReducer(state, { type: "APPROVE" });

    expect(state.decisions.northgale).toEqual({ status: "approved" });
    expect(state.step).toBe("brief");

    const briefState = prototypeReducer(state, { type: "GO_TO_STEP", step: "brief" });
    expect(briefState.step).toBe("brief");
  });

  it("DEFER stores the trigger and keeps the brief locked", () => {
    let state = prototypeReducer(initialState, {
      type: "SELECT_ACCOUNT",
      accountId: "harwick",
    });
    state = prototypeReducer(state, { type: "GO_TO_STEP", step: "decision" });
    state = prototypeReducer(state, {
      type: "DEFER",
      trigger: "Review again in 30 days",
    });

    expect(state.decisions.harwick).toEqual({
      status: "deferred",
      deferTrigger: "Review again in 30 days",
    });
    expect(state.step).toBe("decision");

    const attemptedBrief = prototypeReducer(state, { type: "GO_TO_STEP", step: "brief" });
    expect(attemptedBrief.step).toBe("decision");
  });

  it("RESET returns the exact initial state", () => {
    let state = prototypeReducer(initialState, {
      type: "SELECT_ACCOUNT",
      accountId: "northgale",
    });
    state = prototypeReducer(state, { type: "GO_TO_STEP", step: "decision" });
    state = prototypeReducer(state, { type: "APPROVE" });

    const resetState = prototypeReducer(state, { type: "RESET" });
    expect(resetState).toEqual(initialState);
  });

  it("replays the full guided script and reaches an approved brief for northgale", () => {
    let state = prototypeReducer(initialState, { type: "START_GUIDED" });
    expect(state.guided).toEqual({ active: true, index: 0 });

    for (let i = 0; i < demoScript.length; i += 1) {
      state = prototypeReducer(state, { type: "GUIDED_NEXT" });
    }

    expect(state.step).toBe("brief");
    expect(state.accountId).toBe("northgale");
    expect(state.decisions.northgale).toEqual({ status: "approved" });
    expect(state.guided.active).toBe(false);
  });

  it("EXIT_GUIDED turns off guided mode without disturbing progress", () => {
    let state = prototypeReducer(initialState, { type: "START_GUIDED" });
    state = prototypeReducer(state, { type: "GUIDED_NEXT" }); // selects northgale
    state = prototypeReducer(state, { type: "EXIT_GUIDED" });

    expect(state.guided.active).toBe(false);
    expect(state.accountId).toBe("northgale");
    expect(state.step).toBe("evidence");
  });
});
