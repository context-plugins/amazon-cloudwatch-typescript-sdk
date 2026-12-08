import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleSchema, type Schedule } from "./schedule.js";

export type Rule = {
  schedule: Schedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSchema: Schema<Rule> = s.object<Rule>(
  {
    schedule: scheduleSchema,
    _keysMap: {
      schedule: "Schedule",
    },
  },
  { additionalProperties: s.json() },
);
