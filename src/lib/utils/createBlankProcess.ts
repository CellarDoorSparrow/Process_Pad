import { generateId } from "@/lib/utils/generateId";
import { nowIso } from "@/lib/utils/formatDate";
import type { ProcessMap, ProcessStep, StepType } from "@/types/process";

const defaultStepType = (existingSteps: number): StepType =>
  existingSteps === 0 ? "start" : "task";

export const createBlankStep = (existingSteps: number): ProcessStep => ({
  id: generateId("step"),
  title: existingSteps === 0 ? "Start" : `Step ${existingSteps + 1}`,
  description: "",
  owner: "",
  system: "",
  type: defaultStepType(existingSteps),
  notes: "",
  painPoint: false,
  estimatedDuration: "",
});

export const createBlankProcess = (): ProcessMap => {
  const now = nowIso();

  return {
    id: generateId("process"),
    title: "",
    description: "",
    version: "1.0.0",
    createdAt: now,
    updatedAt: now,
    steps: [],
  };
};
