"use client";

import { Handle, Position, type NodeProps } from "reactflow";

import type { StepNodeData } from "@/lib/flow/mapStepsToNodes";

export function StepNode({ data }: NodeProps<StepNodeData>) {
  const { step, selected } = data;

  return (
    <div className={`process-node ${selected ? "process-node--selected" : ""}`}>
      <Handle position={Position.Left} type="target" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="rounded-full bg-[color:var(--surface-3)] px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-yellow)]">
            {step.type}
          </span>
          <h3 className="mt-3 text-lg font-semibold text-[color:var(--text-primary)]">
            {step.title || "Untitled step"}
          </h3>
        </div>
        {step.painPoint ? (
          <span className="rounded-full bg-[color:var(--accent-red)]/18 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-red)]">
            Pain point
          </span>
        ) : null}
      </div>
      <div className="mt-4 space-y-2 text-sm text-[color:var(--text-muted)]">
        {step.owner ? <p><span className="font-semibold">Owner:</span> {step.owner}</p> : null}
        {step.system ? <p><span className="font-semibold">System:</span> {step.system}</p> : null}
        {step.estimatedDuration ? (
          <p><span className="font-semibold">Duration:</span> {step.estimatedDuration}</p>
        ) : null}
      </div>
      <Handle position={Position.Right} type="source" />
    </div>
  );
}
