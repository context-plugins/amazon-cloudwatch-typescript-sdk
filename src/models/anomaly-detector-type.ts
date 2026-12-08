import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AnomalyDetectorType = {
  SingleMetric: "SINGLE_METRIC",
  MetricMath: "METRIC_MATH",
} as const;
export type AnomalyDetectorType =
  | (typeof AnomalyDetectorType)[keyof typeof AnomalyDetectorType]
  | (string & {});

export const anomalyDetectorTypeSchema: EnumSchema<AnomalyDetectorType> =
  s.enumOf<AnomalyDetectorType>(AnomalyDetectorType);
