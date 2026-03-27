"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { exampleProcess } from "@/data/exampleProcess";
import { createBlankProcess, createBlankStep } from "@/lib/utils/createBlankProcess";
import { generateId } from "@/lib/utils/generateId";
import { nowIso } from "@/lib/utils/formatDate";
import type { ProcessMap, ProcessStep, StepType } from "@/types/process";

const storageKey = "processpad.current.v1";

export interface SavedProcess {
  id: string;
  title: string;
  savedAt: string;
  process: ProcessMap;
}

interface ProcessState {
  process: ProcessMap;
  savedProcesses: SavedProcess[];
  selectedStepId: string | null;
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  setProcess: (process: ProcessMap) => void;
  updateProcessMeta: (patch: Partial<ProcessMap>) => void;
  addStep: () => void;
  updateStep: (stepId: string, patch: Partial<ProcessStep>) => void;
  deleteStep: (stepId: string) => void;
  duplicateStep: (stepId: string) => void;
  moveStepUp: (stepId: string) => void;
  moveStepDown: (stepId: string) => void;
  selectStep: (stepId: string | null) => void;
  loadExample: () => void;
  resetProcess: () => void;
  saveCurrentProcess: (titleOverride?: string) => string;
  loadSavedProcess: (processId: string) => void;
  deleteSavedProcess: (processId: string) => void;
}

const touchProcess = (process: ProcessMap): ProcessMap => ({
  ...process,
  updatedAt: nowIso(),
});

const cloneExample = (): ProcessMap => structuredClone(exampleProcess);

const updateSteps = (
  process: ProcessMap,
  updater: (steps: ProcessStep[]) => ProcessStep[],
): ProcessMap => touchProcess({ ...process, steps: updater(process.steps) });

export const useProcessStore = create<ProcessState>()(
  persist(
    (set) => ({
      process: createBlankProcess(),
      savedProcesses: [],
      selectedStepId: null,
      hydrated: false,
      setHydrated: (value) => set({ hydrated: value }),
      setProcess: (process) =>
        set({
          process: touchProcess(process),
          selectedStepId: process.steps[0]?.id ?? null,
        }),
      updateProcessMeta: (patch) =>
        set((state) => ({
          process: touchProcess({
            ...state.process,
            ...patch,
          }),
        })),
      addStep: () =>
        set((state) => {
          const nextStep = createBlankStep(state.process.steps.length);
          return {
            process: updateSteps(state.process, (steps) => [...steps, nextStep]),
            selectedStepId: nextStep.id,
          };
        }),
      updateStep: (stepId, patch) =>
        set((state) => ({
          process: updateSteps(state.process, (steps) =>
            steps.map((step) =>
              step.id === stepId ? { ...step, ...patch } : step,
            ),
          ),
        })),
      deleteStep: (stepId) =>
        set((state) => {
          const currentIndex = state.process.steps.findIndex((step) => step.id === stepId);
          const nextSteps = state.process.steps.filter((step) => step.id !== stepId);
          const fallbackIndex = Math.max(0, currentIndex - 1);
          return {
            process: touchProcess({ ...state.process, steps: nextSteps }),
            selectedStepId: nextSteps[fallbackIndex]?.id ?? nextSteps[0]?.id ?? null,
          };
        }),
      duplicateStep: (stepId) =>
        set((state) => {
          const index = state.process.steps.findIndex((step) => step.id === stepId);
          if (index < 0) {
            return state;
          }

          const source = state.process.steps[index];
          const duplicate: ProcessStep = {
            ...source,
            id: generateId("step"),
            title: `${source.title || "Untitled step"} Copy`,
          };

          const nextSteps = [...state.process.steps];
          nextSteps.splice(index + 1, 0, duplicate);

          return {
            process: touchProcess({ ...state.process, steps: nextSteps }),
            selectedStepId: duplicate.id,
          };
        }),
      moveStepUp: (stepId) =>
        set((state) => {
          const index = state.process.steps.findIndex((step) => step.id === stepId);
          if (index <= 0) {
            return state;
          }

          const nextSteps = [...state.process.steps];
          [nextSteps[index - 1], nextSteps[index]] = [nextSteps[index], nextSteps[index - 1]];

          return {
            process: touchProcess({ ...state.process, steps: nextSteps }),
          };
        }),
      moveStepDown: (stepId) =>
        set((state) => {
          const index = state.process.steps.findIndex((step) => step.id === stepId);
          if (index < 0 || index === state.process.steps.length - 1) {
            return state;
          }

          const nextSteps = [...state.process.steps];
          [nextSteps[index], nextSteps[index + 1]] = [nextSteps[index + 1], nextSteps[index]];

          return {
            process: touchProcess({ ...state.process, steps: nextSteps }),
          };
        }),
      selectStep: (stepId) => set({ selectedStepId: stepId }),
      loadExample: () =>
        set({
          process: cloneExample(),
          selectedStepId: exampleProcess.steps[0]?.id ?? null,
        }),
      resetProcess: () =>
        set({
          process: createBlankProcess(),
          selectedStepId: null,
        }),
      saveCurrentProcess: (titleOverride) => {
        const savedAt = nowIso();
        let savedTitle = titleOverride?.trim();

        set((state) => {
          const snapshot = touchProcess({
            ...state.process,
            title: savedTitle || state.process.title || "Untitled Flow",
          });
          savedTitle = snapshot.title;

          const nextSaved: SavedProcess = {
            id: snapshot.id,
            title: snapshot.title,
            savedAt,
            process: structuredClone(snapshot),
          };

          return {
            process: snapshot,
            savedProcesses: [nextSaved, ...state.savedProcesses.filter((item) => item.id !== nextSaved.id)],
          };
        });

        return savedTitle || "Untitled Flow";
      },
      loadSavedProcess: (processId) =>
        set((state) => {
          const saved = state.savedProcesses.find((item) => item.id === processId);
          if (!saved) {
            return state;
          }

          return {
            process: structuredClone(saved.process),
            selectedStepId: saved.process.steps[0]?.id ?? null,
          };
        }),
      deleteSavedProcess: (processId) =>
        set((state) => ({
          savedProcesses: state.savedProcesses.filter((item) => item.id !== processId),
        })),
    }),
    {
      name: storageKey,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        process: state.process,
        savedProcesses: state.savedProcesses,
        selectedStepId: state.selectedStepId,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
        const selectedStepId = state?.selectedStepId;
        const steps = state?.process.steps ?? [];

        if (!selectedStepId && steps[0]) {
          state?.selectStep(steps[0].id);
        }
      },
    },
  ),
);

export const stepTypeOptions: Array<{ value: StepType; label: string }> = [
  { value: "start", label: "Start" },
  { value: "task", label: "Task" },
  { value: "decision", label: "Decision" },
  { value: "handoff", label: "Handoff" },
  { value: "end", label: "End" },
];

export const useSelectedStep = () => {
  const process = useProcessStore((state) => state.process);
  const selectedStepId = useProcessStore((state) => state.selectedStepId);

  return process.steps.find((step) => step.id === selectedStepId) ?? null;
};
