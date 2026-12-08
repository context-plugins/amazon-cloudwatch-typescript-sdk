import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetResourceMetricsConfiguration = {
  GraniteServiceVersion20100801GetResourceMetricsConfiguration:
    "GraniteServiceVersion20100801.GetResourceMetricsConfiguration",
} as const;
export type XAmzTargetGetResourceMetricsConfiguration =
  | (typeof XAmzTargetGetResourceMetricsConfiguration)[keyof typeof XAmzTargetGetResourceMetricsConfiguration]
  | (string & {});

export const xAmzTargetGetResourceMetricsConfigurationSchema: EnumSchema<XAmzTargetGetResourceMetricsConfiguration> =
  s.enumOf<XAmzTargetGetResourceMetricsConfiguration>(XAmzTargetGetResourceMetricsConfiguration);
