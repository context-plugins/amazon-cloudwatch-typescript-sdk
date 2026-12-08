import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListMetricStreams = {
  GraniteServiceVersion20100801ListMetricStreams: "GraniteServiceVersion20100801.ListMetricStreams",
} as const;
export type XAmzTargetListMetricStreams =
  | (typeof XAmzTargetListMetricStreams)[keyof typeof XAmzTargetListMetricStreams]
  | (string & {});

export const xAmzTargetListMetricStreamsSchema: EnumSchema<XAmzTargetListMetricStreams> =
  s.enumOf<XAmzTargetListMetricStreams>(XAmzTargetListMetricStreams);
