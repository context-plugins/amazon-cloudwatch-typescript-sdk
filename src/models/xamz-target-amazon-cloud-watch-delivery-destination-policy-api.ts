import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi = {
  Logs20140328DeleteDeliveryDestinationPolicy: "Logs_20140328.DeleteDeliveryDestinationPolicy",
} as const;
export type XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi =
  | (typeof XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi)[keyof typeof XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi>(
    XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi,
  );
