import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi = {
  Logs20140328CreateLogAnomalyDetector: "Logs_20140328.CreateLogAnomalyDetector",
} as const;
export type XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi =
  | (typeof XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi)[keyof typeof XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchLogAnomalyDetectorApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi>(XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi);
