import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchSubscriptionFilterApi = {
  Logs20140328DeleteSubscriptionFilter: "Logs_20140328.DeleteSubscriptionFilter",
} as const;
export type XAmzTargetAmazonCloudWatchSubscriptionFilterApi =
  | (typeof XAmzTargetAmazonCloudWatchSubscriptionFilterApi)[keyof typeof XAmzTargetAmazonCloudWatchSubscriptionFilterApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchSubscriptionFilterApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchSubscriptionFilterApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchSubscriptionFilterApi>(XAmzTargetAmazonCloudWatchSubscriptionFilterApi);
