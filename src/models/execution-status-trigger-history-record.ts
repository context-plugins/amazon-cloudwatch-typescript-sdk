import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The execution status of the scheduled query run. */
export const ExecutionStatusTriggerHistoryRecord = {
  Running: "Running",
  InvalidQuery: "InvalidQuery",
  Complete: "Complete",
  Failed: "Failed",
  Timeout: "Timeout",
} as const;
export type ExecutionStatusTriggerHistoryRecord =
  | (typeof ExecutionStatusTriggerHistoryRecord)[keyof typeof ExecutionStatusTriggerHistoryRecord]
  | (string & {});

export const executionStatusTriggerHistoryRecordSchema: EnumSchema<ExecutionStatusTriggerHistoryRecord> =
  s.enumOf<ExecutionStatusTriggerHistoryRecord>(ExecutionStatusTriggerHistoryRecord);
