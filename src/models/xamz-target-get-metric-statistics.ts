import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetMetricStatistics = {
  GraniteServiceVersion20100801GetMetricStatistics: "GraniteServiceVersion20100801.GetMetricStatistics",
} as const;
export type XAmzTargetGetMetricStatistics =
  | (typeof XAmzTargetGetMetricStatistics)[keyof typeof XAmzTargetGetMetricStatistics]
  | (string & {});

export const xAmzTargetGetMetricStatisticsSchema: EnumSchema<XAmzTargetGetMetricStatistics> =
  s.enumOf<XAmzTargetGetMetricStatistics>(XAmzTargetGetMetricStatistics);
