import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAlarmMuteRule = {
  GraniteServiceVersion20100801PutAlarmMuteRule: "GraniteServiceVersion20100801.PutAlarmMuteRule",
} as const;
export type XAmzTargetPutAlarmMuteRule =
  | (typeof XAmzTargetPutAlarmMuteRule)[keyof typeof XAmzTargetPutAlarmMuteRule]
  | (string & {});

export const xAmzTargetPutAlarmMuteRuleSchema: EnumSchema<XAmzTargetPutAlarmMuteRule> =
  s.enumOf<XAmzTargetPutAlarmMuteRule>(XAmzTargetPutAlarmMuteRule);
