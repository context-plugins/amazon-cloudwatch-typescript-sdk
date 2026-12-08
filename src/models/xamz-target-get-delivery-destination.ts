import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDeliveryDestination = {
  Logs20140328GetDeliveryDestination: "Logs_20140328.GetDeliveryDestination",
} as const;
export type XAmzTargetGetDeliveryDestination =
  | (typeof XAmzTargetGetDeliveryDestination)[keyof typeof XAmzTargetGetDeliveryDestination]
  | (string & {});

export const xAmzTargetGetDeliveryDestinationSchema: EnumSchema<XAmzTargetGetDeliveryDestination> =
  s.enumOf<XAmzTargetGetDeliveryDestination>(XAmzTargetGetDeliveryDestination);
