import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutMetricFilter = {
  Logs20140328PutMetricFilter: "Logs_20140328.PutMetricFilter",
} as const;
export type XAmzTargetPutMetricFilter =
  | (typeof XAmzTargetPutMetricFilter)[keyof typeof XAmzTargetPutMetricFilter]
  | (string & {});

export const xAmzTargetPutMetricFilterSchema: EnumSchema<XAmzTargetPutMetricFilter> =
  s.enumOf<XAmzTargetPutMetricFilter>(XAmzTargetPutMetricFilter);
