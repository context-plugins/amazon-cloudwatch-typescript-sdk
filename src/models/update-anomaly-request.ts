import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suppressionPeriodSchema, type SuppressionPeriod } from "./suppression-period.js";
import { suppressionTypeSchema, type SuppressionType } from "./suppression-type.js";

export type UpdateAnomalyRequest = {
  /**
   * If you are suppressing or unsuppressing an anomaly, specify its unique ID here. You can find
   * anomaly IDs by using the ListAnomalies operation.
   */
  anomalyId?: string;
  /**
   * If you are suppressing or unsuppressing an pattern, specify its unique ID here. You can find
   * pattern IDs by using the ListAnomalies operation.
   */
  patternId?: string;
  /** The ARN of the anomaly detector that this operation is to act on. */
  anomalyDetectorArn: string;
  /**
   * Use this to specify whether the suppression to be temporary or infinite. If you specify
   * LIMITED, you must also specify a suppressionPeriod. If you specify INFINITE, any value for
   * suppressionPeriod is ignored.
   */
  suppressionType?: SuppressionType;
  suppressionPeriod?: SuppressionPeriod;
  /**
   * Set this to true to prevent CloudWatch Logs from displaying this behavior as an anomaly in the
   * future. The behavior is then treated as baseline behavior. However, if similar but more severe
   * occurrences of this behavior occur in the future, those will still be reported as anomalies.
   * The default is false
   */
  baseline?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAnomalyRequestSchema: Schema<UpdateAnomalyRequest> = s.object<UpdateAnomalyRequest>(
  {
    anomalyId: s.optional(s.string()),
    patternId: s.optional(s.string()),
    anomalyDetectorArn: s.string(),
    suppressionType: s.optional(s.lazy(() => suppressionTypeSchema)),
    suppressionPeriod: s.optional(s.lazy(() => suppressionPeriodSchema)),
    baseline: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
