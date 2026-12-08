import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how often the anomaly detector is to run and look for anomalies. Set this value
 * according to the frequency that the log group receives new logs. For example, if the log group
 * receives new log events every 10 minutes, then 15 minutes might be a good setting for
 * evaluationFrequency .
 */
export const EvaluationFrequency = {
  OneMin: "ONE_MIN",
  FiveMin: "FIVE_MIN",
  TenMin: "TEN_MIN",
  FifteenMin: "FIFTEEN_MIN",
  ThirtyMin: "THIRTY_MIN",
  OneHour: "ONE_HOUR",
} as const;
export type EvaluationFrequency =
  | (typeof EvaluationFrequency)[keyof typeof EvaluationFrequency]
  | (string & {});

export const evaluationFrequencySchema: EnumSchema<EvaluationFrequency> =
  s.enumOf<EvaluationFrequency>(EvaluationFrequency);
