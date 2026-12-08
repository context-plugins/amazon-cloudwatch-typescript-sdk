import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how often the anomaly detector runs and look for anomalies. Set this value according to
 * the frequency that the log group receives new logs. For example, if the log group receives new
 * log events every 10 minutes, then setting evaluationFrequency to FIFTEEN_MIN might be
 * appropriate.
 */
export const EvaluationFrequencyVariantSefofo = {
  OneMin: "ONE_MIN",
  FiveMin: "FIVE_MIN",
  TenMin: "TEN_MIN",
  FifteenMin: "FIFTEEN_MIN",
  ThirtyMin: "THIRTY_MIN",
  OneHour: "ONE_HOUR",
} as const;
export type EvaluationFrequencyVariantSefofo =
  | (typeof EvaluationFrequencyVariantSefofo)[keyof typeof EvaluationFrequencyVariantSefofo]
  | (string & {});

export const evaluationFrequencyVariantSefofoSchema: EnumSchema<EvaluationFrequencyVariantSefofo> =
  s.enumOf<EvaluationFrequencyVariantSefofo>(EvaluationFrequencyVariantSefofo);
