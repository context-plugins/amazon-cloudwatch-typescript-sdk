import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMetricFilters = {
  Logs20140328DescribeMetricFilters: "Logs_20140328.DescribeMetricFilters",
} as const;
export type XAmzTargetDescribeMetricFilters =
  | (typeof XAmzTargetDescribeMetricFilters)[keyof typeof XAmzTargetDescribeMetricFilters]
  | (string & {});

export const xAmzTargetDescribeMetricFiltersSchema: EnumSchema<XAmzTargetDescribeMetricFilters> =
  s.enumOf<XAmzTargetDescribeMetricFilters>(XAmzTargetDescribeMetricFilters);
