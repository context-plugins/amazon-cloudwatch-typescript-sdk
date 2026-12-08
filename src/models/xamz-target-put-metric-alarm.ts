import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutMetricAlarm = {
  GraniteServiceVersion20100801PutMetricAlarm: "GraniteServiceVersion20100801.PutMetricAlarm",
} as const;
export type XAmzTargetPutMetricAlarm =
  | (typeof XAmzTargetPutMetricAlarm)[keyof typeof XAmzTargetPutMetricAlarm]
  | (string & {});

export const xAmzTargetPutMetricAlarmSchema: EnumSchema<XAmzTargetPutMetricAlarm> =
  s.enumOf<XAmzTargetPutMetricAlarm>(XAmzTargetPutMetricAlarm);
