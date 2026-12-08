import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmPromQlCriteriaSchema, type AlarmPromQlCriteria } from "./alarm-prom-ql-criteria.js";

/** Exactly one member is set. */
export type EvaluationCriteria = {
  promQlCriteria?: AlarmPromQlCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationCriteriaSchema: Schema<EvaluationCriteria> = s.object<EvaluationCriteria>(
  {
    promQlCriteria: s.optional(s.lazy(() => alarmPromQlCriteriaSchema)),
    _keysMap: {
      promQlCriteria: "PromQLCriteria",
    },
  },
  { additionalProperties: s.json() },
);
