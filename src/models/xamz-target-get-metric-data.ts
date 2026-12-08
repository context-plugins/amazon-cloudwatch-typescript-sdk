import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetMetricData = {
  GraniteServiceVersion20100801GetMetricData: "GraniteServiceVersion20100801.GetMetricData",
} as const;
export type XAmzTargetGetMetricData =
  | (typeof XAmzTargetGetMetricData)[keyof typeof XAmzTargetGetMetricData]
  | (string & {});

export const xAmzTargetGetMetricDataSchema: EnumSchema<XAmzTargetGetMetricData> =
  s.enumOf<XAmzTargetGetMetricData>(XAmzTargetGetMetricData);
