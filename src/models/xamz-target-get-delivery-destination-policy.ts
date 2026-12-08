import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDeliveryDestinationPolicy = {
  Logs20140328GetDeliveryDestinationPolicy: "Logs_20140328.GetDeliveryDestinationPolicy",
} as const;
export type XAmzTargetGetDeliveryDestinationPolicy =
  | (typeof XAmzTargetGetDeliveryDestinationPolicy)[keyof typeof XAmzTargetGetDeliveryDestinationPolicy]
  | (string & {});

export const xAmzTargetGetDeliveryDestinationPolicySchema: EnumSchema<XAmzTargetGetDeliveryDestinationPolicy> =
  s.enumOf<XAmzTargetGetDeliveryDestinationPolicy>(XAmzTargetGetDeliveryDestinationPolicy);
