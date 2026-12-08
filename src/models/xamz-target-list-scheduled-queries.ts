import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListScheduledQueries = {
  Logs20140328ListScheduledQueries: "Logs_20140328.ListScheduledQueries",
} as const;
export type XAmzTargetListScheduledQueries =
  | (typeof XAmzTargetListScheduledQueries)[keyof typeof XAmzTargetListScheduledQueries]
  | (string & {});

export const xAmzTargetListScheduledQueriesSchema: EnumSchema<XAmzTargetListScheduledQueries> =
  s.enumOf<XAmzTargetListScheduledQueries>(XAmzTargetListScheduledQueries);
