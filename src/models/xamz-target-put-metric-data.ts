import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutMetricData = {
  GraniteServiceVersion20100801PutMetricData: "GraniteServiceVersion20100801.PutMetricData",
} as const;
export type XAmzTargetPutMetricData =
  | (typeof XAmzTargetPutMetricData)[keyof typeof XAmzTargetPutMetricData]
  | (string & {});

export const xAmzTargetPutMetricDataSchema: EnumSchema<XAmzTargetPutMetricData> =
  s.enumOf<XAmzTargetPutMetricData>(XAmzTargetPutMetricData);
