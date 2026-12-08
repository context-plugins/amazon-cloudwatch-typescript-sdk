import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAlarmMuteRule = {
  GraniteServiceVersion20100801GetAlarmMuteRule: "GraniteServiceVersion20100801.GetAlarmMuteRule",
} as const;
export type XAmzTargetGetAlarmMuteRule =
  | (typeof XAmzTargetGetAlarmMuteRule)[keyof typeof XAmzTargetGetAlarmMuteRule]
  | (string & {});

export const xAmzTargetGetAlarmMuteRuleSchema: EnumSchema<XAmzTargetGetAlarmMuteRule> =
  s.enumOf<XAmzTargetGetAlarmMuteRule>(XAmzTargetGetAlarmMuteRule);
