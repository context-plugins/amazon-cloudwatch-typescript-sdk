import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListAlarmMuteRulesInput = {
  Scheduled: "SCHEDULED",
  Active: "ACTIVE",
  Expired: "EXPIRED",
} as const;
export type StatusListAlarmMuteRulesInput =
  | (typeof StatusListAlarmMuteRulesInput)[keyof typeof StatusListAlarmMuteRulesInput]
  | (string & {});

export const statusListAlarmMuteRulesInputSchema: EnumSchema<StatusListAlarmMuteRulesInput> =
  s.enumOf<StatusListAlarmMuteRulesInput>(StatusListAlarmMuteRulesInput);
