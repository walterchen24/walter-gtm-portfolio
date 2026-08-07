// Pure state machine for the Signal-to-Hypothesis prototype. No React
// imports: this file is exercised directly by tests and driven by
// components/prototype/PrototypeFlow.tsx via useReducer.

import type { Account, DeferTrigger, Hypothesis } from "@/lib/types";
import { accounts } from "@/data/prototype/accounts";
import { demoScript } from "@/data/prototype/demo-script";

export type Step = "select" | "evidence" | "hypothesis" | "decision" | "brief";

export type DecisionRecord = {
  status: "approved" | "deferred";
  deferTrigger?: DeferTrigger;
};

export type PrototypeState = {
  step: Step;
  accountId: string | null;
  editedHypotheses: Record<string, Hypothesis>;
  decisions: Record<string, DecisionRecord>;
  editing: boolean;
  guided: { active: boolean; index: number };
};

export type PrototypeAction =
  | { type: "SELECT_ACCOUNT"; accountId: string }
  | { type: "GO_TO_STEP"; step: Step }
  | { type: "OPEN_EDITOR" }
  | { type: "CANCEL_EDIT" }
  | { type: "SAVE_HYPOTHESIS"; patch: Partial<Hypothesis> }
  | { type: "APPROVE" }
  | { type: "DEFER"; trigger: DeferTrigger }
  | { type: "START_GUIDED" }
  | { type: "GUIDED_NEXT" }
  | { type: "EXIT_GUIDED" }
  | { type: "RESET" };

/**
 * The subset of actions the guided-demo script is allowed to dispatch (see
 * data/prototype/demo-script.ts). Kept as a type alias, not a separate
 * runtime shape, so any script action is provably a valid PrototypeAction.
 */
type CoreAction = Exclude<
  PrototypeAction,
  { type: "START_GUIDED" } | { type: "GUIDED_NEXT" } | { type: "EXIT_GUIDED" }
>;

function createInitialState(): PrototypeState {
  return {
    step: "select",
    accountId: null,
    editedHypotheses: {},
    decisions: {},
    editing: false,
    guided: { active: false, index: 0 },
  };
}

export const initialState: PrototypeState = createInitialState();

export function getAccount(accountId: string | null): Account | undefined {
  if (!accountId) return undefined;
  return accounts.find((account) => account.id === accountId);
}

/**
 * Effective hypothesis = editedHypotheses[accountId] ?? account.hypothesis.
 * Exported for reuse by UI components and tests so nobody re-derives this
 * merge logic independently.
 */
export function getEffectiveHypothesis(
  state: PrototypeState,
  accountId: string,
): Hypothesis | undefined {
  const account = getAccount(accountId);
  if (!account) return undefined;
  return state.editedHypotheses[accountId] ?? account.hypothesis;
}

function canGoToStep(state: PrototypeState, step: Step): boolean {
  switch (step) {
    case "select":
      return true;
    case "evidence":
    case "hypothesis":
    case "decision":
      return state.accountId !== null;
    case "brief":
      return (
        state.accountId !== null &&
        state.decisions[state.accountId]?.status === "approved"
      );
    default:
      return false;
  }
}

function applyCoreAction(state: PrototypeState, action: CoreAction): PrototypeState {
  switch (action.type) {
    case "SELECT_ACCOUNT": {
      if (!getAccount(action.accountId)) return state;
      return { ...state, accountId: action.accountId, step: "evidence", editing: false };
    }

    case "GO_TO_STEP": {
      if (!canGoToStep(state, action.step)) return state;
      return { ...state, step: action.step };
    }

    case "OPEN_EDITOR": {
      if (!state.accountId) return state;
      return { ...state, editing: true };
    }

    case "CANCEL_EDIT": {
      return { ...state, editing: false };
    }

    case "SAVE_HYPOTHESIS": {
      if (!state.accountId) return state;
      const effective = getEffectiveHypothesis(state, state.accountId);
      if (!effective) return state;
      return {
        ...state,
        editedHypotheses: {
          ...state.editedHypotheses,
          [state.accountId]: { ...effective, ...action.patch },
        },
        editing: false,
      };
    }

    case "APPROVE": {
      if (!state.accountId) return state;
      return {
        ...state,
        decisions: { ...state.decisions, [state.accountId]: { status: "approved" } },
        step: "brief",
      };
    }

    case "DEFER": {
      if (!state.accountId) return state;
      return {
        ...state,
        decisions: {
          ...state.decisions,
          [state.accountId]: { status: "deferred", deferTrigger: action.trigger },
        },
        step: "decision",
      };
    }

    case "RESET": {
      return createInitialState();
    }

    default:
      return state;
  }
}

/**
 * START_GUIDED contract: reset to a fresh initial state and activate guided
 * mode at index 0. The UI then shows demoScript[0].caption; each "Continue"
 * click dispatches GUIDED_NEXT, which applies demoScript[index].action
 * through the same core reducer logic used for manual interaction, then
 * advances the index. Past the last script step, guided.active is cleared
 * and the flow is left exactly where the script's final action put it, free
 * for manual exploration (matching demo-script.ts's closing caption).
 */
export function prototypeReducer(
  state: PrototypeState,
  action: PrototypeAction,
): PrototypeState {
  switch (action.type) {
    case "START_GUIDED": {
      return { ...createInitialState(), guided: { active: true, index: 0 } };
    }

    case "EXIT_GUIDED": {
      return { ...state, guided: { ...state.guided, active: false } };
    }

    case "GUIDED_NEXT": {
      if (!state.guided.active) return state;
      const scriptStep = demoScript[state.guided.index];
      if (!scriptStep) {
        return { ...state, guided: { ...state.guided, active: false } };
      }
      const nextState = applyCoreAction(state, scriptStep.action);
      const nextIndex = state.guided.index + 1;
      return {
        ...nextState,
        guided: { active: nextIndex < demoScript.length, index: nextIndex },
      };
    }

    default:
      return applyCoreAction(state, action);
  }
}
