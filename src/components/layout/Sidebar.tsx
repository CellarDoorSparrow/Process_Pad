"use client";

import { formatDateLabel } from "@/lib/utils/formatDate";
import type { ProcessMap } from "@/types/process";
import type { ProcessStep } from "@/types/process";
import type { SavedProcess } from "@/store/processStore";

import { StepList } from "@/components/process/StepList";

interface SidebarProps {
  process: ProcessMap;
  savedProcesses: SavedProcess[];
  selectedStepId: string | null;
  onProcessMetaChange: (patch: Partial<ProcessMap>) => void;
  onSelectStep: (stepId: string) => void;
  onMoveUp: (stepId: string) => void;
  onMoveDown: (stepId: string) => void;
  onDuplicate: (stepId: string) => void;
  onDelete: (stepId: string) => void;
  onAddStep: () => void;
  onLoadSaved: (processId: string) => void;
  onDeleteSaved: (processId: string) => void;
}

export function Sidebar({
  process,
  savedProcesses,
  selectedStepId,
  onProcessMetaChange,
  onSelectStep,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onAddStep,
  onLoadSaved,
  onDeleteSaved,
}: SidebarProps) {
  return (
    <aside className="flex min-h-[320px] flex-col gap-4 xl:min-h-0">
      <section className="surface-panel p-4">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--accent-yellow)]">
            Process metadata
          </p>
          <h2 className="font-serif text-xl text-[color:var(--text-primary)]">Structure</h2>
          <p className="mt-2 text-sm text-[color:var(--text-muted)]">
            {process.steps.length} {process.steps.length === 1 ? "step" : "steps"} · Updated{" "}
            {formatDateLabel(process.updatedAt)}
          </p>
        </div>
        <label className="field-label">
          Title
          <input
            className="field-input"
            onChange={(event) => onProcessMetaChange({ title: event.target.value })}
            placeholder="Order fulfilment"
            value={process.title}
          />
        </label>
        <label className="field-label mt-4">
          Description
          <textarea
            className="field-input min-h-28 resize-y"
            onChange={(event) => onProcessMetaChange({ description: event.target.value })}
            placeholder="Capture how work moves from trigger to outcome."
            value={process.description}
          />
        </label>
      </section>

      <section className="surface-panel p-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--accent-magenta)]">
              Saved flows
            </p>
            <h2 className="font-serif text-xl text-[color:var(--text-primary)]">Library</h2>
          </div>
          <span className="rounded-full border border-[var(--border-subtle)] bg-[color:var(--surface-2)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
            {savedProcesses.length}
          </span>
        </div>
        {savedProcesses.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[color:var(--surface-2)] px-4 py-5 text-sm text-[color:var(--text-muted)]">
            Save the current flow to keep multiple versions locally.
          </div>
        ) : (
          <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
            {savedProcesses.map((saved) => {
              const isCurrent = saved.id === process.id;
              return (
                <div
                  className={`rounded-3xl border px-4 py-4 ${isCurrent ? "border-[var(--accent-blue)] bg-[color:var(--surface-3)]" : "border-[var(--border-subtle)] bg-[color:var(--surface-2)]"}`}
                  key={saved.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[color:var(--text-primary)]">
                        {saved.title || "Untitled Flow"}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[color:var(--text-dim)]">
                        Saved {formatDateLabel(saved.savedAt)}
                      </p>
                    </div>
                    {isCurrent ? (
                      <span className="rounded-full bg-[color:var(--accent-blue)]/18 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-blue)]">
                        Current
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button className="mini-button" onClick={() => onLoadSaved(saved.id)} type="button">
                      Load
                    </button>
                    <button
                      className="mini-button mini-button--danger"
                      onClick={() => onDeleteSaved(saved.id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <StepList
        onAddStep={onAddStep}
        onDelete={onDelete}
        onDuplicate={onDuplicate}
        onMoveDown={onMoveDown}
        onMoveUp={onMoveUp}
        onSelect={onSelectStep}
        selectedStepId={selectedStepId}
        steps={process.steps as ProcessStep[]}
      />
    </aside>
  );
}
