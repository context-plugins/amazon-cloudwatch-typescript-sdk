import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopQuery = {
  Logs20140328StopQuery: "Logs_20140328.StopQuery",
} as const;
export type XAmzTargetStopQuery =
  | (typeof XAmzTargetStopQuery)[keyof typeof XAmzTargetStopQuery]
  | (string & {});

export const xAmzTargetStopQuerySchema: EnumSchema<XAmzTargetStopQuery> =
  s.enumOf<XAmzTargetStopQuery>(XAmzTargetStopQuery);
