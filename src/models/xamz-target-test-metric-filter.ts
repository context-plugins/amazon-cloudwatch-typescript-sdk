import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTestMetricFilter = {
  Logs20140328TestMetricFilter: "Logs_20140328.TestMetricFilter",
} as const;
export type XAmzTargetTestMetricFilter =
  | (typeof XAmzTargetTestMetricFilter)[keyof typeof XAmzTargetTestMetricFilter]
  | (string & {});

export const xAmzTargetTestMetricFilterSchema: EnumSchema<XAmzTargetTestMetricFilter> =
  s.enumOf<XAmzTargetTestMetricFilter>(XAmzTargetTestMetricFilter);
