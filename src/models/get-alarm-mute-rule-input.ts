import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAlarmMuteRuleInput = {
  /** The name of the alarm mute rule to retrieve. */
  alarmMuteRuleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAlarmMuteRuleInputSchema: Schema<GetAlarmMuteRuleInput> = s.object<GetAlarmMuteRuleInput>(
  {
    alarmMuteRuleName: s.string(),
    _keysMap: {
      alarmMuteRuleName: "AlarmMuteRuleName",
    },
  },
  { additionalProperties: s.json() },
);
