"use client";

import { StepForm } from "@/components/process/StepForm";
import type { ProcessStep } from "@/types/process";

interface EditorPanelProps {
  step: ProcessStep | null;
  onChange: (patch: Partial<ProcessStep>) => void;
}

export function EditorPanel({ step, onChange }: EditorPanelProps) {
  return (
    <aside className="min-h-[320px] xl:min-h-0">
      <StepForm onChange={onChange} step={step} />
    </aside>
  );
}
