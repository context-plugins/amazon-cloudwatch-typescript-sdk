import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateResourceMetricsConfiguration = {
  GraniteServiceVersion20100801UpdateResourceMetricsConfiguration:
    "GraniteServiceVersion20100801.UpdateResourceMetricsConfiguration",
} as const;
export type XAmzTargetUpdateResourceMetricsConfiguration =
  | (typeof XAmzTargetUpdateResourceMetricsConfiguration)[keyof typeof XAmzTargetUpdateResourceMetricsConfiguration]
  | (string & {});

export const xAmzTargetUpdateResourceMetricsConfigurationSchema: EnumSchema<XAmzTargetUpdateResourceMetricsConfiguration> =
  s.enumOf<XAmzTargetUpdateResourceMetricsConfiguration>(XAmzTargetUpdateResourceMetricsConfiguration);
