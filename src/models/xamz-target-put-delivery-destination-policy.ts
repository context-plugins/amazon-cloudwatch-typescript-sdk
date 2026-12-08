import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutDeliveryDestinationPolicy = {
  Logs20140328PutDeliveryDestinationPolicy: "Logs_20140328.PutDeliveryDestinationPolicy",
} as const;
export type XAmzTargetPutDeliveryDestinationPolicy =
  | (typeof XAmzTargetPutDeliveryDestinationPolicy)[keyof typeof XAmzTargetPutDeliveryDestinationPolicy]
  | (string & {});

export const xAmzTargetPutDeliveryDestinationPolicySchema: EnumSchema<XAmzTargetPutDeliveryDestinationPolicy> =
  s.enumOf<XAmzTargetPutDeliveryDestinationPolicy>(XAmzTargetPutDeliveryDestinationPolicy);
