import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDeliveryConfiguration = {
  Logs20140328UpdateDeliveryConfiguration: "Logs_20140328.UpdateDeliveryConfiguration",
} as const;
export type XAmzTargetUpdateDeliveryConfiguration =
  | (typeof XAmzTargetUpdateDeliveryConfiguration)[keyof typeof XAmzTargetUpdateDeliveryConfiguration]
  | (string & {});

export const xAmzTargetUpdateDeliveryConfigurationSchema: EnumSchema<XAmzTargetUpdateDeliveryConfiguration> =
  s.enumOf<XAmzTargetUpdateDeliveryConfiguration>(XAmzTargetUpdateDeliveryConfiguration);
