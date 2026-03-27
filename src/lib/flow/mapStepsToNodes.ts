import type { Node } from "reactflow";

import type { ProcessStep } from "@/types/process";

export interface StepNodeData {
  step: ProcessStep;
  selected: boolean;
}

const columns = 3;
const xGap = 320;
const yGap = 220;

export const mapStepsToNodes = (
  steps: ProcessStep[],
  selectedStepId?: string | null,
): Node<StepNodeData>[] =>
  steps.map((step, index) => ({
    id: step.id,
    position: {
      x: (index % columns) * xGap,
      y: Math.floor(index / columns) * yGap,
    },
    data: {
      step,
      selected: step.id === selectedStepId,
    },
    type: "stepNode",
    draggable: false,
    selectable: true,
  }));
