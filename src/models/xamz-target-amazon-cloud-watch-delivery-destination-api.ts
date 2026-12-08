import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchDeliveryDestinationApi = {
  Logs20140328DeleteDeliveryDestination: "Logs_20140328.DeleteDeliveryDestination",
} as const;
export type XAmzTargetAmazonCloudWatchDeliveryDestinationApi =
  | (typeof XAmzTargetAmazonCloudWatchDeliveryDestinationApi)[keyof typeof XAmzTargetAmazonCloudWatchDeliveryDestinationApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchDeliveryDestinationApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchDeliveryDestinationApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchDeliveryDestinationApi>(
    XAmzTargetAmazonCloudWatchDeliveryDestinationApi,
  );
