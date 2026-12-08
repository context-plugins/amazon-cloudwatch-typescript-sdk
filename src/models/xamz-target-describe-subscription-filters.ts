import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSubscriptionFilters = {
  Logs20140328DescribeSubscriptionFilters: "Logs_20140328.DescribeSubscriptionFilters",
} as const;
export type XAmzTargetDescribeSubscriptionFilters =
  | (typeof XAmzTargetDescribeSubscriptionFilters)[keyof typeof XAmzTargetDescribeSubscriptionFilters]
  | (string & {});

export const xAmzTargetDescribeSubscriptionFiltersSchema: EnumSchema<XAmzTargetDescribeSubscriptionFilters> =
  s.enumOf<XAmzTargetDescribeSubscriptionFilters>(XAmzTargetDescribeSubscriptionFilters);
