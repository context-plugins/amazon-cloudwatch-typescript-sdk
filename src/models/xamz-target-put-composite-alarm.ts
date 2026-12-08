import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutCompositeAlarm = {
  GraniteServiceVersion20100801PutCompositeAlarm: "GraniteServiceVersion20100801.PutCompositeAlarm",
} as const;
export type XAmzTargetPutCompositeAlarm =
  | (typeof XAmzTargetPutCompositeAlarm)[keyof typeof XAmzTargetPutCompositeAlarm]
  | (string & {});

export const xAmzTargetPutCompositeAlarmSchema: EnumSchema<XAmzTargetPutCompositeAlarm> =
  s.enumOf<XAmzTargetPutCompositeAlarm>(XAmzTargetPutCompositeAlarm);
