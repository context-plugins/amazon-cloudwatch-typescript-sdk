import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AlarmPromQlCriteria = {
  /**
   * The PromQL query that the alarm evaluates. The query must return a result of vector type. Each
   * entry in the vector result represents an alarm contributor.
   */
  query: string;
  /**
   * The duration, in seconds, that a contributor must be continuously breaching before it
   * transitions to the ALARM state.
   */
  pendingPeriod?: number;
  /**
   * The duration, in seconds, that a contributor must continuously not be breaching before it
   * transitions back to the OK state.
   */
  recoveryPeriod?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alarmPromQlCriteriaSchema: Schema<AlarmPromQlCriteria> = s.object<AlarmPromQlCriteria>(
  {
    query: s.string(),
    pendingPeriod: s.optional(s.int()),
    recoveryPeriod: s.optional(s.int()),
    _keysMap: {
      query: "Query",
      pendingPeriod: "PendingPeriod",
      recoveryPeriod: "RecoveryPeriod",
    },
  },
  { additionalProperties: s.json() },
);
