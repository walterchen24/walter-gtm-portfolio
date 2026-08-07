"use client";

import { useEffect, useReducer, useRef } from "react";
import { accounts } from "@/data/prototype/accounts";
import { demoScript } from "@/data/prototype/demo-script";
import {
  getAccount,
  getEffectiveHypothesis,
  initialState,
  prototypeReducer,
  type Step,
} from "@/lib/prototype-reducer";
import StepIndicator, { type StepConfig } from "@/components/ui/StepIndicator";
import AccountPicker from "./AccountPicker";
import EvidencePanel from "./EvidencePanel";
import HypothesisPanel from "./HypothesisPanel";
import HypothesisEditor from "./HypothesisEditor";
import DecisionPanel from "./DecisionPanel";
import BriefView from "./BriefView";
import GuidedCaption from "./GuidedCaption";

const STEP_CONFIG: StepConfig[] = [
  { id: "select", label: "Select account" },
  { id: "evidence", label: "Inspect evidence" },
  { id: "hypothesis", label: "Review hypothesis" },
  { id: "decision", label: "Decide" },
  { id: "brief", label: "Partner brief" },
];

const secondaryButtonClassName =
  "rounded border border-line px-3 py-1.5 text-sm text-ink motion-safe:transition-colors hover:border-accent";

export default function PrototypeFlow() {
  const [state, dispatch] = useReducer(prototypeReducer, initialState);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [state.step]);

  const account = getAccount(state.accountId);
  const hypothesis = account ? getEffectiveHypothesis(state, account.id) : undefined;
  const isEdited = account ? Boolean(state.editedHypotheses[account.id]) : false;
  const decision = state.accountId ? state.decisions[state.accountId] : undefined;
  const guidedStep = state.guided.active ? demoScript[state.guided.index] : undefined;

  const stepIndex = STEP_CONFIG.findIndex((step) => step.id === state.step);
  const currentStepLabel = STEP_CONFIG[stepIndex]?.label ?? "";

  function handleEditFromDecision() {
    dispatch({ type: "GO_TO_STEP", step: "hypothesis" });
    dispatch({ type: "OPEN_EDITOR" });
  }

  function renderPanel(step: Step) {
    switch (step) {
      case "select":
        return (
          <>
            <p className="mt-2 max-w-2xl text-ink-muted">
              Four fictional accounts, each with a different signal pattern. Pick one to see how
              its evidence becomes a hypothesis.
            </p>
            <div className="mt-6">
              <AccountPicker
                accounts={accounts}
                onSelect={(accountId) => dispatch({ type: "SELECT_ACCOUNT", accountId })}
              />
            </div>
          </>
        );

      case "evidence":
        if (!account) return null;
        return (
          <div className="mt-6">
            <EvidencePanel
              account={account}
              onContinue={() => dispatch({ type: "GO_TO_STEP", step: "hypothesis" })}
            />
          </div>
        );

      case "hypothesis":
        if (!account || !hypothesis) return null;
        return (
          <div className="mt-6">
            {state.editing ? (
              <HypothesisEditor
                hypothesis={hypothesis}
                onSave={(patch) => dispatch({ type: "SAVE_HYPOTHESIS", patch })}
                onCancel={() => dispatch({ type: "CANCEL_EDIT" })}
              />
            ) : (
              <HypothesisPanel
                account={account}
                hypothesis={hypothesis}
                edited={isEdited}
                onEdit={() => dispatch({ type: "OPEN_EDITOR" })}
                onContinue={() => dispatch({ type: "GO_TO_STEP", step: "decision" })}
              />
            )}
          </div>
        );

      case "decision":
        if (!account) return null;
        return (
          <div className="mt-6">
            <DecisionPanel
              decision={decision}
              onApprove={() => dispatch({ type: "APPROVE" })}
              onEdit={handleEditFromDecision}
              onDefer={(trigger) => dispatch({ type: "DEFER", trigger })}
            />
          </div>
        );

      case "brief":
        if (!account || !hypothesis || !decision) return null;
        return (
          <div className="mt-6">
            <BriefView account={account} hypothesis={hypothesis} decision={decision} />
          </div>
        );

      default:
        return null;
    }
  }

  return (
    <div>
      <p aria-live="polite" className="sr-only">
        {`Step ${stepIndex + 1} of ${STEP_CONFIG.length}: ${currentStepLabel}`}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <StepIndicator steps={STEP_CONFIG} currentStep={state.step} />
        <div className="flex flex-wrap gap-3">
          {state.accountId && state.step !== "select" && (
            <button
              type="button"
              onClick={() => dispatch({ type: "GO_TO_STEP", step: "select" })}
              className={secondaryButtonClassName}
            >
              Change account
            </button>
          )}
          <button
            type="button"
            onClick={() => dispatch({ type: "START_GUIDED" })}
            className={secondaryButtonClassName}
          >
            Start guided demo
          </button>
          <button
            type="button"
            onClick={() => dispatch({ type: "RESET" })}
            className={secondaryButtonClassName}
          >
            Reset demo
          </button>
        </div>
      </div>

      {guidedStep && (
        <div className="mt-6">
          <GuidedCaption
            caption={guidedStep.caption}
            onContinue={() => dispatch({ type: "GUIDED_NEXT" })}
            onExit={() => dispatch({ type: "EXIT_GUIDED" })}
          />
        </div>
      )}

      <div className="mt-8">
        <h2 ref={headingRef} tabIndex={-1} className="font-serif text-2xl text-ink outline-none">
          {currentStepLabel}
        </h2>
        {account && (state.step === "evidence" || state.step === "decision") && (
          <p className="mt-1 text-sm text-ink-muted">{account.name}</p>
        )}
        {renderPanel(state.step)}
      </div>
    </div>
  );
}
