import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateScheduledQuery = {
  Logs20140328UpdateScheduledQuery: "Logs_20140328.UpdateScheduledQuery",
} as const;
export type XAmzTargetUpdateScheduledQuery =
  | (typeof XAmzTargetUpdateScheduledQuery)[keyof typeof XAmzTargetUpdateScheduledQuery]
  | (string & {});

export const xAmzTargetUpdateScheduledQuerySchema: EnumSchema<XAmzTargetUpdateScheduledQuery> =
  s.enumOf<XAmzTargetUpdateScheduledQuery>(XAmzTargetUpdateScheduledQuery);
