import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDeliverySource = {
  Logs20140328GetDeliverySource: "Logs_20140328.GetDeliverySource",
} as const;
export type XAmzTargetGetDeliverySource =
  | (typeof XAmzTargetGetDeliverySource)[keyof typeof XAmzTargetGetDeliverySource]
  | (string & {});

export const xAmzTargetGetDeliverySourceSchema: EnumSchema<XAmzTargetGetDeliverySource> =
  s.enumOf<XAmzTargetGetDeliverySource>(XAmzTargetGetDeliverySource);
