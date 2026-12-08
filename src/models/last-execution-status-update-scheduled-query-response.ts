import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the most recent execution of the updated scheduled query. */
export const LastExecutionStatusUpdateScheduledQueryResponse = {
  Running: "Running",
  InvalidQuery: "InvalidQuery",
  Complete: "Complete",
  Failed: "Failed",
  Timeout: "Timeout",
} as const;
export type LastExecutionStatusUpdateScheduledQueryResponse =
  | (typeof LastExecutionStatusUpdateScheduledQueryResponse)[keyof typeof LastExecutionStatusUpdateScheduledQueryResponse]
  | (string & {});

export const lastExecutionStatusUpdateScheduledQueryResponseSchema: EnumSchema<LastExecutionStatusUpdateScheduledQueryResponse> =
  s.enumOf<LastExecutionStatusUpdateScheduledQueryResponse>(LastExecutionStatusUpdateScheduledQueryResponse);
