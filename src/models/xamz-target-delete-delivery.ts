import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDelivery = {
  Logs20140328DeleteDelivery: "Logs_20140328.DeleteDelivery",
} as const;
export type XAmzTargetDeleteDelivery =
  | (typeof XAmzTargetDeleteDelivery)[keyof typeof XAmzTargetDeleteDelivery]
  | (string & {});

export const xAmzTargetDeleteDeliverySchema: EnumSchema<XAmzTargetDeleteDelivery> =
  s.enumOf<XAmzTargetDeleteDelivery>(XAmzTargetDeleteDelivery);
