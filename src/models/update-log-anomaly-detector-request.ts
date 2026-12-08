import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFrequencyVariantSefofoSchema,
  type EvaluationFrequencyVariantSefofo,
} from "./evaluation-frequency-variant-sefofo.js";

export type UpdateLogAnomalyDetectorRequest = {
  /** The ARN of the anomaly detector that you want to update. */
  anomalyDetectorArn: string;
  /**
   * Specifies how often the anomaly detector runs and look for anomalies. Set this value according
   * to the frequency that the log group receives new logs. For example, if the log group receives
   * new log events every 10 minutes, then setting evaluationFrequency to FIFTEEN_MIN might be
   * appropriate.
   */
  evaluationFrequency?: EvaluationFrequencyVariantSefofo;
  filterPattern?: string;
  /**
   * The number of days to use as the life cycle of anomalies. After this time, anomalies are
   * automatically baselined and the anomaly detector model will treat new occurrences of similar
   * event as normal. Therefore, if you do not correct the cause of an anomaly during this time, it
   * will be considered normal going forward and will not be detected.
   */
  anomalyVisibilityTime?: number;
  /** Use this parameter to pause or restart the anomaly detector. */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLogAnomalyDetectorRequestSchema: Schema<UpdateLogAnomalyDetectorRequest> =
  s.object<UpdateLogAnomalyDetectorRequest>(
    {
      anomalyDetectorArn: s.string(),
      evaluationFrequency: s.optional(s.lazy(() => evaluationFrequencyVariantSefofoSchema)),
      filterPattern: s.optional(s.string()),
      anomalyVisibilityTime: s.optional(s.int()),
      enabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
