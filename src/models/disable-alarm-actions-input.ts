import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableAlarmActionsInput = {
  /** The names of the alarms. */
  alarmNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableAlarmActionsInputSchema: Schema<DisableAlarmActionsInput> =
  s.object<DisableAlarmActionsInput>(
    {
      alarmNames: s.array(s.string()),
      _keysMap: {
        alarmNames: "AlarmNames",
      },
    },
    { additionalProperties: s.json() },
  );
