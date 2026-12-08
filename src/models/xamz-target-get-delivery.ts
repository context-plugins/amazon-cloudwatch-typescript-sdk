import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDelivery = {
  Logs20140328GetDelivery: "Logs_20140328.GetDelivery",
} as const;
export type XAmzTargetGetDelivery =
  | (typeof XAmzTargetGetDelivery)[keyof typeof XAmzTargetGetDelivery]
  | (string & {});

export const xAmzTargetGetDeliverySchema: EnumSchema<XAmzTargetGetDelivery> =
  s.enumOf<XAmzTargetGetDelivery>(XAmzTargetGetDelivery);
