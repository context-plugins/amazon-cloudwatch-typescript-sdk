import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchMetricStreamApi = {
  GraniteServiceVersion20100801DeleteMetricStream: "GraniteServiceVersion20100801.DeleteMetricStream",
} as const;
export type XAmzTargetAmazonCloudWatchMetricStreamApi =
  | (typeof XAmzTargetAmazonCloudWatchMetricStreamApi)[keyof typeof XAmzTargetAmazonCloudWatchMetricStreamApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchMetricStreamApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchMetricStreamApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchMetricStreamApi>(XAmzTargetAmazonCloudWatchMetricStreamApi);
