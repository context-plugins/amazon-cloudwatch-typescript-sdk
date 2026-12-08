import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableAlarmActionsInput = {
  /** The names of the alarms. */
  alarmNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableAlarmActionsInputSchema: Schema<EnableAlarmActionsInput> =
  s.object<EnableAlarmActionsInput>(
    {
      alarmNames: s.array(s.string()),
      _keysMap: {
        alarmNames: "AlarmNames",
      },
    },
    { additionalProperties: s.json() },
  );
