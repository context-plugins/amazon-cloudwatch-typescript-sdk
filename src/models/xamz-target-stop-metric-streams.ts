import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopMetricStreams = {
  GraniteServiceVersion20100801StopMetricStreams: "GraniteServiceVersion20100801.StopMetricStreams",
} as const;
export type XAmzTargetStopMetricStreams =
  | (typeof XAmzTargetStopMetricStreams)[keyof typeof XAmzTargetStopMetricStreams]
  | (string & {});

export const xAmzTargetStopMetricStreamsSchema: EnumSchema<XAmzTargetStopMetricStreams> =
  s.enumOf<XAmzTargetStopMetricStreams>(XAmzTargetStopMetricStreams);
