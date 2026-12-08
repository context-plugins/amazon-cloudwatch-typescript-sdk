import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchMetricFilterApi = {
  Logs20140328DeleteMetricFilter: "Logs_20140328.DeleteMetricFilter",
} as const;
export type XAmzTargetAmazonCloudWatchMetricFilterApi =
  | (typeof XAmzTargetAmazonCloudWatchMetricFilterApi)[keyof typeof XAmzTargetAmazonCloudWatchMetricFilterApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchMetricFilterApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchMetricFilterApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchMetricFilterApi>(XAmzTargetAmazonCloudWatchMetricFilterApi);
