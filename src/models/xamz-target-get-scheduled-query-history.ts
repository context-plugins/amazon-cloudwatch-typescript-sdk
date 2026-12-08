import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetScheduledQueryHistory = {
  Logs20140328GetScheduledQueryHistory: "Logs_20140328.GetScheduledQueryHistory",
} as const;
export type XAmzTargetGetScheduledQueryHistory =
  | (typeof XAmzTargetGetScheduledQueryHistory)[keyof typeof XAmzTargetGetScheduledQueryHistory]
  | (string & {});

export const xAmzTargetGetScheduledQueryHistorySchema: EnumSchema<XAmzTargetGetScheduledQueryHistory> =
  s.enumOf<XAmzTargetGetScheduledQueryHistory>(XAmzTargetGetScheduledQueryHistory);
