import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchDeliverySourceApi = {
  Logs20140328DeleteDeliverySource: "Logs_20140328.DeleteDeliverySource",
} as const;
export type XAmzTargetAmazonCloudWatchDeliverySourceApi =
  | (typeof XAmzTargetAmazonCloudWatchDeliverySourceApi)[keyof typeof XAmzTargetAmazonCloudWatchDeliverySourceApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchDeliverySourceApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchDeliverySourceApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchDeliverySourceApi>(XAmzTargetAmazonCloudWatchDeliverySourceApi);
