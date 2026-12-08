import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteResourceMetricsConfiguration = {
  GraniteServiceVersion20100801DeleteResourceMetricsConfiguration:
    "GraniteServiceVersion20100801.DeleteResourceMetricsConfiguration",
} as const;
export type XAmzTargetDeleteResourceMetricsConfiguration =
  | (typeof XAmzTargetDeleteResourceMetricsConfiguration)[keyof typeof XAmzTargetDeleteResourceMetricsConfiguration]
  | (string & {});

export const xAmzTargetDeleteResourceMetricsConfigurationSchema: EnumSchema<XAmzTargetDeleteResourceMetricsConfiguration> =
  s.enumOf<XAmzTargetDeleteResourceMetricsConfiguration>(XAmzTargetDeleteResourceMetricsConfiguration);
