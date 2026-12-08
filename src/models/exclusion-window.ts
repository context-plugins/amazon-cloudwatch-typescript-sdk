import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recurrenceRuleSchema, type RecurrenceRule } from "./recurrence-rule.js";
import { windowSchema, type Window } from "./window.js";

export type ExclusionWindow = {
  window: Window;
  /** The start of the SLO time window exclusion. Defaults to current time if not specified. */
  startTime?: string;
  recurrenceRule?: RecurrenceRule;
  /** A description explaining why this time period should be excluded from SLO calculations. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exclusionWindowSchema: Schema<ExclusionWindow> = s.object<ExclusionWindow>(
  {
    window: windowSchema,
    startTime: s.optional(s.string()),
    recurrenceRule: s.optional(s.lazy(() => recurrenceRuleSchema)),
    reason: s.optional(s.string()),
    _keysMap: {
      window: "Window",
      startTime: "StartTime",
      recurrenceRule: "RecurrenceRule",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
