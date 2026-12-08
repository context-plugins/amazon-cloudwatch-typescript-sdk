import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartMetricStreams = {
  GraniteServiceVersion20100801StartMetricStreams: "GraniteServiceVersion20100801.StartMetricStreams",
} as const;
export type XAmzTargetStartMetricStreams =
  | (typeof XAmzTargetStartMetricStreams)[keyof typeof XAmzTargetStartMetricStreams]
  | (string & {});

export const xAmzTargetStartMetricStreamsSchema: EnumSchema<XAmzTargetStartMetricStreams> =
  s.enumOf<XAmzTargetStartMetricStreams>(XAmzTargetStartMetricStreams);
