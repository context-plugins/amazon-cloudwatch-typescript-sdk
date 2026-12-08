import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the most recent execution. */
export const LastExecutionStatusScheduledQuerySummary = {
  Running: "Running",
  InvalidQuery: "InvalidQuery",
  Complete: "Complete",
  Failed: "Failed",
  Timeout: "Timeout",
} as const;
export type LastExecutionStatusScheduledQuerySummary =
  | (typeof LastExecutionStatusScheduledQuerySummary)[keyof typeof LastExecutionStatusScheduledQuerySummary]
  | (string & {});

export const lastExecutionStatusScheduledQuerySummarySchema: EnumSchema<LastExecutionStatusScheduledQuerySummary> =
  s.enumOf<LastExecutionStatusScheduledQuerySummary>(LastExecutionStatusScheduledQuerySummary);
