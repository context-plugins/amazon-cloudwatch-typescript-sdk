import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetMetricStream = {
  GraniteServiceVersion20100801GetMetricStream: "GraniteServiceVersion20100801.GetMetricStream",
} as const;
export type XAmzTargetGetMetricStream =
  | (typeof XAmzTargetGetMetricStream)[keyof typeof XAmzTargetGetMetricStream]
  | (string & {});

export const xAmzTargetGetMetricStreamSchema: EnumSchema<XAmzTargetGetMetricStream> =
  s.enumOf<XAmzTargetGetMetricStream>(XAmzTargetGetMetricStream);
