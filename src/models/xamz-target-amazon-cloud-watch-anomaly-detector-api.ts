import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchAnomalyDetectorApi = {
  GraniteServiceVersion20100801DeleteAnomalyDetector: "GraniteServiceVersion20100801.DeleteAnomalyDetector",
} as const;
export type XAmzTargetAmazonCloudWatchAnomalyDetectorApi =
  | (typeof XAmzTargetAmazonCloudWatchAnomalyDetectorApi)[keyof typeof XAmzTargetAmazonCloudWatchAnomalyDetectorApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchAnomalyDetectorApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchAnomalyDetectorApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchAnomalyDetectorApi>(XAmzTargetAmazonCloudWatchAnomalyDetectorApi);
