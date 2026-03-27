import { z } from "zod";

export const stepTypeValues = [
  "start",
  "task",
  "decision",
  "handoff",
  "end",
] as const;

export type StepType = (typeof stepTypeValues)[number];

export interface ProcessStep {
  id: string;
  title: string;
  description?: string;
  owner?: string;
  system?: string;
  type: StepType;
  notes?: string;
  painPoint?: boolean;
  estimatedDuration?: string;
}

export interface ProcessMap {
  id: string;
  title: string;
  description?: string;
  version: string;
  createdAt: string;
  updatedAt: string;
  steps: ProcessStep[];
}

export const processStepSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  owner: z.string().optional(),
  system: z.string().optional(),
  type: z.enum(stepTypeValues),
  notes: z.string().optional(),
  painPoint: z.boolean().optional(),
  estimatedDuration: z.string().optional(),
});

export const processMapSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  version: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  steps: z.array(processStepSchema),
});
