import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDeliveryDestinations = {
  Logs20140328DescribeDeliveryDestinations: "Logs_20140328.DescribeDeliveryDestinations",
} as const;
export type XAmzTargetDescribeDeliveryDestinations =
  | (typeof XAmzTargetDescribeDeliveryDestinations)[keyof typeof XAmzTargetDescribeDeliveryDestinations]
  | (string & {});

export const xAmzTargetDescribeDeliveryDestinationsSchema: EnumSchema<XAmzTargetDescribeDeliveryDestinations> =
  s.enumOf<XAmzTargetDescribeDeliveryDestinations>(XAmzTargetDescribeDeliveryDestinations);
