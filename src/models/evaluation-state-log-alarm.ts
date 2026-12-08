import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the value of this field is EVALUATION_ERROR, it indicates configuration errors in the alarm
 * setup that require review and correction. Refer to the StateReason field of the alarm for more
 * details. If the value of this field is EVALUATION_FAILURE, it indicates temporary CloudWatch
 * issues. We recommend manual monitoring until the issue is resolved. If the value of this field is
 * PARTIAL_DATA, it indicates that the query returned the maximum 500 contributor groups but more
 * matched. The alarm evaluates the available contributors, but results might be incomplete.
 */
export const EvaluationStateLogAlarm = {
  PartialData: "PARTIAL_DATA",
  EvaluationFailure: "EVALUATION_FAILURE",
  EvaluationError: "EVALUATION_ERROR",
} as const;
export type EvaluationStateLogAlarm =
  | (typeof EvaluationStateLogAlarm)[keyof typeof EvaluationStateLogAlarm]
  | (string & {});

export const evaluationStateLogAlarmSchema: EnumSchema<EvaluationStateLogAlarm> =
  s.enumOf<EvaluationStateLogAlarm>(EvaluationStateLogAlarm);
