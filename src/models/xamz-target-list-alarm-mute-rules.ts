import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAlarmMuteRules = {
  GraniteServiceVersion20100801ListAlarmMuteRules: "GraniteServiceVersion20100801.ListAlarmMuteRules",
} as const;
export type XAmzTargetListAlarmMuteRules =
  | (typeof XAmzTargetListAlarmMuteRules)[keyof typeof XAmzTargetListAlarmMuteRules]
  | (string & {});

export const xAmzTargetListAlarmMuteRulesSchema: EnumSchema<XAmzTargetListAlarmMuteRules> =
  s.enumOf<XAmzTargetListAlarmMuteRules>(XAmzTargetListAlarmMuteRules);
