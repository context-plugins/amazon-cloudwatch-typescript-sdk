import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutDeliveryDestination = {
  Logs20140328PutDeliveryDestination: "Logs_20140328.PutDeliveryDestination",
} as const;
export type XAmzTargetPutDeliveryDestination =
  | (typeof XAmzTargetPutDeliveryDestination)[keyof typeof XAmzTargetPutDeliveryDestination]
  | (string & {});

export const xAmzTargetPutDeliveryDestinationSchema: EnumSchema<XAmzTargetPutDeliveryDestination> =
  s.enumOf<XAmzTargetPutDeliveryDestination>(XAmzTargetPutDeliveryDestination);
