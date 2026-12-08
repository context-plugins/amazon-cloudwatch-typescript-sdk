import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAlarmMuteRuleInput = {
  /** The name of the alarm mute rule to delete. */
  alarmMuteRuleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAlarmMuteRuleInputSchema: Schema<DeleteAlarmMuteRuleInput> =
  s.object<DeleteAlarmMuteRuleInput>(
    {
      alarmMuteRuleName: s.string(),
      _keysMap: {
        alarmMuteRuleName: "AlarmMuteRuleName",
      },
    },
    { additionalProperties: s.json() },
  );
