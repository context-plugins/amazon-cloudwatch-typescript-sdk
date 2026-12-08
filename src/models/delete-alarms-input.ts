import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAlarmsInput = {
  /** The alarms to be deleted. Do not enclose the alarm names in quote marks. */
  alarmNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAlarmsInputSchema: Schema<DeleteAlarmsInput> = s.object<DeleteAlarmsInput>(
  {
    alarmNames: s.array(s.string()),
    _keysMap: {
      alarmNames: "AlarmNames",
    },
  },
  { additionalProperties: s.json() },
);
