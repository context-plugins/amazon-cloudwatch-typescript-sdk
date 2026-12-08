import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchLogGroupApi = {
  Logs20140328CreateLogGroup: "Logs_20140328.CreateLogGroup",
} as const;
export type XAmzTargetAmazonCloudWatchLogGroupApi =
  | (typeof XAmzTargetAmazonCloudWatchLogGroupApi)[keyof typeof XAmzTargetAmazonCloudWatchLogGroupApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchLogGroupApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchLogGroupApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchLogGroupApi>(XAmzTargetAmazonCloudWatchLogGroupApi);
