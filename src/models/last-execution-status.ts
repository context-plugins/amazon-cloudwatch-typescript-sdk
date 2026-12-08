import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the most recent execution of the scheduled query. */
export const LastExecutionStatus = {
  Running: "Running",
  InvalidQuery: "InvalidQuery",
  Complete: "Complete",
  Failed: "Failed",
  Timeout: "Timeout",
} as const;
export type LastExecutionStatus =
  | (typeof LastExecutionStatus)[keyof typeof LastExecutionStatus]
  | (string & {});

export const lastExecutionStatusSchema: EnumSchema<LastExecutionStatus> =
  s.enumOf<LastExecutionStatus>(LastExecutionStatus);
