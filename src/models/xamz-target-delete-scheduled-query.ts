import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteScheduledQuery = {
  Logs20140328DeleteScheduledQuery: "Logs_20140328.DeleteScheduledQuery",
} as const;
export type XAmzTargetDeleteScheduledQuery =
  | (typeof XAmzTargetDeleteScheduledQuery)[keyof typeof XAmzTargetDeleteScheduledQuery]
  | (string & {});

export const xAmzTargetDeleteScheduledQuerySchema: EnumSchema<XAmzTargetDeleteScheduledQuery> =
  s.enumOf<XAmzTargetDeleteScheduledQuery>(XAmzTargetDeleteScheduledQuery);
