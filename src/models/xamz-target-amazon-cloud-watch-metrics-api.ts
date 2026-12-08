import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchMetricsApi = {
  GraniteServiceVersion20100801ListMetrics: "GraniteServiceVersion20100801.ListMetrics",
} as const;
export type XAmzTargetAmazonCloudWatchMetricsApi =
  | (typeof XAmzTargetAmazonCloudWatchMetricsApi)[keyof typeof XAmzTargetAmazonCloudWatchMetricsApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchMetricsApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchMetricsApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchMetricsApi>(XAmzTargetAmazonCloudWatchMetricsApi);
