import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutLogAlarm = {
  GraniteServiceVersion20100801PutLogAlarm: "GraniteServiceVersion20100801.PutLogAlarm",
} as const;
export type XAmzTargetPutLogAlarm =
  | (typeof XAmzTargetPutLogAlarm)[keyof typeof XAmzTargetPutLogAlarm]
  | (string & {});

export const xAmzTargetPutLogAlarmSchema: EnumSchema<XAmzTargetPutLogAlarm> =
  s.enumOf<XAmzTargetPutLogAlarm>(XAmzTargetPutLogAlarm);
