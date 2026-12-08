import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the delivery source. A delivery source can have the status ACTIVE or INACTIVE.
 * Note: This value is defined for selective log types.
 */
export const StatusAmazonCloudWatchDeliverySourceApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAmazonCloudWatchDeliverySourceApi =
  | (typeof StatusAmazonCloudWatchDeliverySourceApi)[keyof typeof StatusAmazonCloudWatchDeliverySourceApi]
  | (string & {});

export const statusAmazonCloudWatchDeliverySourceApiSchema: EnumSchema<StatusAmazonCloudWatchDeliverySourceApi> =
  s.enumOf<StatusAmazonCloudWatchDeliverySourceApi>(StatusAmazonCloudWatchDeliverySourceApi);
