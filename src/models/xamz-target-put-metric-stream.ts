import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutMetricStream = {
  GraniteServiceVersion20100801PutMetricStream: "GraniteServiceVersion20100801.PutMetricStream",
} as const;
export type XAmzTargetPutMetricStream =
  | (typeof XAmzTargetPutMetricStream)[keyof typeof XAmzTargetPutMetricStream]
  | (string & {});

export const xAmzTargetPutMetricStreamSchema: EnumSchema<XAmzTargetPutMetricStream> =
  s.enumOf<XAmzTargetPutMetricStream>(XAmzTargetPutMetricStream);
