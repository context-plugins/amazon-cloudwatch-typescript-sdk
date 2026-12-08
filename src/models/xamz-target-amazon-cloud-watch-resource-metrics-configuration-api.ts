import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi = {
  GraniteServiceVersion20100801CreateResourceMetricsConfiguration:
    "GraniteServiceVersion20100801.CreateResourceMetricsConfiguration",
} as const;
export type XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi =
  | (typeof XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi)[keyof typeof XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchResourceMetricsConfigurationApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi>(
    XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi,
  );
