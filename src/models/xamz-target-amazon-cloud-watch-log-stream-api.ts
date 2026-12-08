import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchLogStreamApi = {
  Logs20140328CreateLogStream: "Logs_20140328.CreateLogStream",
} as const;
export type XAmzTargetAmazonCloudWatchLogStreamApi =
  | (typeof XAmzTargetAmazonCloudWatchLogStreamApi)[keyof typeof XAmzTargetAmazonCloudWatchLogStreamApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchLogStreamApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchLogStreamApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchLogStreamApi>(XAmzTargetAmazonCloudWatchLogStreamApi);
