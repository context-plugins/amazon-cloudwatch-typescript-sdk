import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchDestinationApi = {
  Logs20140328DeleteDestination: "Logs_20140328.DeleteDestination",
} as const;
export type XAmzTargetAmazonCloudWatchDestinationApi =
  | (typeof XAmzTargetAmazonCloudWatchDestinationApi)[keyof typeof XAmzTargetAmazonCloudWatchDestinationApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchDestinationApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchDestinationApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchDestinationApi>(XAmzTargetAmazonCloudWatchDestinationApi);
