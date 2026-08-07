import type { Step } from "@/lib/prototype-reducer";

export type StepConfig = { id: Step; label: string };

type StepIndicatorProps = {
  steps: StepConfig[];
  currentStep: Step;
};

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <nav aria-label="Prototype steps">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {steps.map((step, index) => {
          const isCurrent = step.id === currentStep;
          const isComplete = currentIndex >= 0 && index < currentIndex;
          return (
            <li key={step.id} className="flex items-center gap-2">
              <span
                aria-current={isCurrent ? "step" : undefined}
                className={
                  isCurrent
                    ? "font-medium text-accent"
                    : isComplete
                      ? "text-ink"
                      : "text-ink-muted"
                }
              >
                <span aria-hidden="true">{index + 1}.</span> {step.label}
              </span>
              {index < steps.length - 1 && (
                <span aria-hidden="true" className="text-line">
                  &rarr;
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
