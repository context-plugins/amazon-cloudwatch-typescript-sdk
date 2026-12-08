import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecurrenceRule = {
  /** A cron or rate expression that specifies the schedule for the exclusion window. */
  expression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recurrenceRuleSchema: Schema<RecurrenceRule> = s.object<RecurrenceRule>(
  {
    expression: s.string(),
    _keysMap: {
      expression: "Expression",
    },
  },
  { additionalProperties: s.json() },
);
