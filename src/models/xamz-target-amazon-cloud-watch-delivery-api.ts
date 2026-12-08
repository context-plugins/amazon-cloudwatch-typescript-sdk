import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchDeliveryApi = {
  Logs20140328CreateDelivery: "Logs_20140328.CreateDelivery",
} as const;
export type XAmzTargetAmazonCloudWatchDeliveryApi =
  | (typeof XAmzTargetAmazonCloudWatchDeliveryApi)[keyof typeof XAmzTargetAmazonCloudWatchDeliveryApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchDeliveryApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchDeliveryApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchDeliveryApi>(XAmzTargetAmazonCloudWatchDeliveryApi);
