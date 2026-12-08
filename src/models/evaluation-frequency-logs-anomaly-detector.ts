import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies how often the anomaly detector runs and look for anomalies. */
export const EvaluationFrequencyLogsAnomalyDetector = {
  OneMin: "ONE_MIN",
  FiveMin: "FIVE_MIN",
  TenMin: "TEN_MIN",
  FifteenMin: "FIFTEEN_MIN",
  ThirtyMin: "THIRTY_MIN",
  OneHour: "ONE_HOUR",
} as const;
export type EvaluationFrequencyLogsAnomalyDetector =
  | (typeof EvaluationFrequencyLogsAnomalyDetector)[keyof typeof EvaluationFrequencyLogsAnomalyDetector]
  | (string & {});

export const evaluationFrequencyLogsAnomalyDetectorSchema: EnumSchema<EvaluationFrequencyLogsAnomalyDetector> =
  s.enumOf<EvaluationFrequencyLogsAnomalyDetector>(EvaluationFrequencyLogsAnomalyDetector);
