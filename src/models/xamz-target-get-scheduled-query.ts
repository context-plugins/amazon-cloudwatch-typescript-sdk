import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetScheduledQuery = {
  Logs20140328GetScheduledQuery: "Logs_20140328.GetScheduledQuery",
} as const;
export type XAmzTargetGetScheduledQuery =
  | (typeof XAmzTargetGetScheduledQuery)[keyof typeof XAmzTargetGetScheduledQuery]
  | (string & {});

export const xAmzTargetGetScheduledQuerySchema: EnumSchema<XAmzTargetGetScheduledQuery> =
  s.enumOf<XAmzTargetGetScheduledQuery>(XAmzTargetGetScheduledQuery);
