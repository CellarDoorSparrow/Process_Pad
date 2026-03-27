"use client";

import type { ProcessStep } from "@/types/process";

interface StepListProps {
  steps: ProcessStep[];
  selectedStepId: string | null;
  onSelect: (stepId: string) => void;
  onMoveUp: (stepId: string) => void;
  onMoveDown: (stepId: string) => void;
  onDuplicate: (stepId: string) => void;
  onDelete: (stepId: string) => void;
  onAddStep: () => void;
}

export function StepList({
  steps,
  selectedStepId,
  onSelect,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onAddStep,
}: StepListProps) {
  return (
    <section className="surface-panel flex h-full flex-col p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-xl text-[color:var(--text-primary)]">Steps</h2>
          <p className="text-sm text-[color:var(--text-muted)]">Ordered list drives the visual flow.</p>
        </div>
        <button className="toolbar-button toolbar-button--primary" onClick={onAddStep} type="button">
          Add Step
        </button>
      </div>

      {steps.length === 0 ? (
        <div className="flex flex-1 items-center justify-center rounded-[24px] border border-dashed border-[var(--border-subtle)] bg-[color:var(--surface-2)] p-6 text-center text-sm text-[color:var(--text-muted)]">
          No steps yet. Create a blank process or load the example to start mapping.
        </div>
      ) : (
        <ol className="flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
          {steps.map((step, index) => {
            const isSelected = step.id === selectedStepId;
            return (
              <li key={step.id}>
                <button
                  className={`step-row ${isSelected ? "step-row--selected" : ""}`}
                  onClick={() => onSelect(step.id)}
                  type="button"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-dim)]">
                          {index + 1}
                        </span>
                        <span className="rounded-full bg-[color:var(--surface-3)] px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-yellow)]">
                          {step.type}
                        </span>
                      </div>
                      <p className="mt-2 text-base font-semibold text-[color:var(--text-primary)]">
                        {step.title || "Untitled step"}
                      </p>
                      {step.owner ? (
                        <p className="mt-1 text-sm text-[color:var(--text-muted)]">{step.owner}</p>
                      ) : null}
                    </div>
                    {step.painPoint ? (
                      <span className="rounded-full bg-[color:var(--accent-red)]/18 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-red)]">
                        Pain point
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      className="mini-button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onMoveUp(step.id);
                      }}
                      type="button"
                    >
                      Up
                    </button>
                    <button
                      className="mini-button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onMoveDown(step.id);
                      }}
                      type="button"
                    >
                      Down
                    </button>
                    <button
                      className="mini-button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onDuplicate(step.id);
                      }}
                      type="button"
                    >
                      Duplicate
                    </button>
                    <button
                      className="mini-button mini-button--danger"
                      onClick={(event) => {
                        event.stopPropagation();
                        onDelete(step.id);
                      }}
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
