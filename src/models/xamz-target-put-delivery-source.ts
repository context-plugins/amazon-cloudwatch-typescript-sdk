import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutDeliverySource = {
  Logs20140328PutDeliverySource: "Logs_20140328.PutDeliverySource",
} as const;
export type XAmzTargetPutDeliverySource =
  | (typeof XAmzTargetPutDeliverySource)[keyof typeof XAmzTargetPutDeliverySource]
  | (string & {});

export const xAmzTargetPutDeliverySourceSchema: EnumSchema<XAmzTargetPutDeliverySource> =
  s.enumOf<XAmzTargetPutDeliverySource>(XAmzTargetPutDeliverySource);
