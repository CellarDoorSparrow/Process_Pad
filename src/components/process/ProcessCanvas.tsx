"use client";

import { useEffect, useMemo, useRef } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesInitialized,
  useReactFlow,
  type NodeTypes,
} from "reactflow";

import { mapStepsToEdges } from "@/lib/flow/mapStepsToEdges";
import { mapStepsToNodes } from "@/lib/flow/mapStepsToNodes";
import { StepNode } from "@/components/process/StepNode";
import type { ProcessMap } from "@/types/process";

interface ProcessCanvasProps {
  process: ProcessMap;
  selectedStepId: string | null;
  onSelectStep: (stepId: string) => void;
}

const nodeTypes: NodeTypes = {
  stepNode: StepNode,
};

function AutoFitOnStepCount({ stepCount }: { stepCount: number }) {
  const { fitView } = useReactFlow();
  const nodesInitialized = useNodesInitialized();
  const previousStepCount = useRef(stepCount);
  const hasFittedInitialView = useRef(false);

  useEffect(() => {
    const countChanged = previousStepCount.current !== stepCount;
    previousStepCount.current = stepCount;

    if (stepCount === 0 || !nodesInitialized) {
      return;
    }

    const shouldFitInitialView = !hasFittedInitialView.current;
    const shouldFitAfterChange = countChanged;

    if (!shouldFitInitialView && !shouldFitAfterChange) {
      return;
    }

    const timeout = window.setTimeout(() => {
      hasFittedInitialView.current = true;
      void fitView({
        duration: shouldFitInitialView ? 0 : 420,
        padding: shouldFitInitialView ? 0.12 : 0.32,
      });
    }, 40);

    return () => window.clearTimeout(timeout);
  }, [fitView, nodesInitialized, stepCount]);

  return null;
}

export function ProcessCanvas({
  process,
  selectedStepId,
  onSelectStep,
}: ProcessCanvasProps) {
  const nodes = useMemo(
    () => mapStepsToNodes(process.steps, selectedStepId),
    [process.steps, selectedStepId],
  );
  const edges = useMemo(() => mapStepsToEdges(process.steps), [process.steps]);

  if (process.steps.length === 0) {
    return (
      <section className="surface-panel relative h-[520px] overflow-hidden xl:h-full">
        <div className="canvas-empty">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--accent-blue)]">
            ProcessPad
          </p>
          <h2 className="mt-3 font-serif text-3xl text-[color:var(--text-primary)]">
            Map complex operations on a darker canvas
          </h2>
          <p className="mt-3 max-w-lg text-base leading-7 text-[color:var(--text-muted)]">
            Build a clean structured flow, save multiple versions locally, and export the current map
            as JSON, Markdown, or PNG without managing node positions by hand.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="surface-panel relative h-[520px] overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(31,160,215,0.14),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(219,76,76,0.12),_transparent_30%),linear-gradient(180deg,_#1d2029_0%,_#171920_100%)] xl:h-full">
      <ReactFlow
        edges={edges}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        nodes={nodes}
        nodeTypes={nodeTypes}
        nodesDraggable={false}
        onNodeClick={(_, node) => onSelectStep(node.id)}
        panOnDrag
        proOptions={{ hideAttribution: true }}
      >
        <AutoFitOnStepCount stepCount={process.steps.length} />
        <MiniMap
          pannable
          style={{ backgroundColor: "#1f2430" }}
          zoomable
        />
        <Controls showInteractive={false} />
        <Background color="#2f3643" gap={28} />
      </ReactFlow>
    </section>
  );
}
