import { MarkerType, type Edge } from "reactflow";

import type { ProcessStep } from "@/types/process";

export const mapStepsToEdges = (steps: ProcessStep[]): Edge[] =>
  steps.slice(0, -1).map((step, index) => ({
    id: `${step.id}-${steps[index + 1].id}`,
    source: step.id,
    target: steps[index + 1].id,
    type: "smoothstep",
    animated: false,
    markerEnd: {
      type: MarkerType.ArrowClosed,
      width: 20,
      height: 20,
    },
  }));
