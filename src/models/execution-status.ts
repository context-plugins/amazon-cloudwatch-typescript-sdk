import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExecutionStatus = {
  Running: "Running",
  InvalidQuery: "InvalidQuery",
  Complete: "Complete",
  Failed: "Failed",
  Timeout: "Timeout",
} as const;
export type ExecutionStatus = (typeof ExecutionStatus)[keyof typeof ExecutionStatus] | (string & {});

export const executionStatusSchema: EnumSchema<ExecutionStatus> = s.enumOf<ExecutionStatus>(ExecutionStatus);
