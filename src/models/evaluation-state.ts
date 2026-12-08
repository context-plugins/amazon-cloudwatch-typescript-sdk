import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the value of this field is PARTIAL_DATA, it indicates that not all the available data was able
 * to be retrieved due to quota limitations. For more information, see Create alarms on Metrics
 * Insights queries. If the value of this field is EVALUATION_ERROR, it indicates configuration
 * errors in alarm setup that require review and correction. Refer to StateReason field of the alarm
 * for more details. If the value of this field is EVALUATION_FAILURE, it indicates temporary
 * CloudWatch issues. We recommend manual monitoring until the issue is resolved
 */
export const EvaluationState = {
  PartialData: "PARTIAL_DATA",
  EvaluationFailure: "EVALUATION_FAILURE",
  EvaluationError: "EVALUATION_ERROR",
} as const;
export type EvaluationState = (typeof EvaluationState)[keyof typeof EvaluationState] | (string & {});

export const evaluationStateSchema: EnumSchema<EvaluationState> = s.enumOf<EvaluationState>(EvaluationState);
