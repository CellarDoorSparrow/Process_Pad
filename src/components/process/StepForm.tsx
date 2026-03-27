"use client";

import { stepTypeOptions } from "@/store/processStore";
import type { ProcessStep } from "@/types/process";

interface StepFormProps {
  step: ProcessStep | null;
  onChange: (patch: Partial<ProcessStep>) => void;
}

export function StepForm({ step, onChange }: StepFormProps) {
  if (!step) {
    return (
      <section className="surface-panel flex h-full items-center justify-center border-dashed p-6 text-center text-sm text-[color:var(--text-muted)]">
        Select a step from the list or canvas to edit its details.
      </section>
    );
  }

  return (
    <section className="surface-panel p-4">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--accent-blue)]">
          Step editor
        </p>
        <h2 className="font-serif text-xl text-[color:var(--text-primary)]">Edit step</h2>
      </div>

      <div className="grid gap-4">
        <label className="field-label">
          Title
          <input
            className={`field-input ${!step.title.trim() ? "field-input--invalid" : ""}`}
            onChange={(event) => onChange({ title: event.target.value })}
            placeholder="Validate order"
            value={step.title}
          />
        </label>
        {!step.title.trim() ? (
          <p className="text-sm text-[color:var(--accent-red)]">Step title is required.</p>
        ) : null}
        <label className="field-label">
          Description
          <textarea
            className="field-input min-h-24 resize-y"
            onChange={(event) => onChange({ description: event.target.value })}
            value={step.description || ""}
          />
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="field-label">
            Owner
            <input
              className="field-input"
              onChange={(event) => onChange({ owner: event.target.value })}
              value={step.owner || ""}
            />
          </label>
          <label className="field-label">
            System
            <input
              className="field-input"
              onChange={(event) => onChange({ system: event.target.value })}
              value={step.system || ""}
            />
          </label>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="field-label">
            Type
            <select
              className="field-input"
              onChange={(event) => onChange({ type: event.target.value as ProcessStep["type"] })}
              value={step.type}
            >
              {stepTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="field-label">
            Estimated duration
            <input
              className="field-input"
              onChange={(event) => onChange({ estimatedDuration: event.target.value })}
              placeholder="15m"
              value={step.estimatedDuration || ""}
            />
          </label>
        </div>
        <label className="field-label">
          Notes
          <textarea
            className="field-input min-h-28 resize-y"
            onChange={(event) => onChange({ notes: event.target.value })}
            value={step.notes || ""}
          />
        </label>
        <label className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[color:var(--surface-2)] px-4 py-3 text-sm font-medium text-[color:var(--text-primary)]">
          <input
            checked={Boolean(step.painPoint)}
            className="h-4 w-4 accent-[var(--accent-red)]"
            onChange={(event) => onChange({ painPoint: event.target.checked })}
            type="checkbox"
          />
          Flag as pain point
        </label>
      </div>
    </section>
  );
}
