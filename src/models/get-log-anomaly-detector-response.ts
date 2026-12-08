import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalyDetectorStatusSchema, type AnomalyDetectorStatus } from "./anomaly-detector-status.js";
import {
  evaluationFrequencyVariantSefofoSchema,
  type EvaluationFrequencyVariantSefofo,
} from "./evaluation-frequency-variant-sefofo.js";

export type GetLogAnomalyDetectorResponse = {
  /** The name of the log anomaly detector */
  detectorName?: string;
  /**
   * An array of structures, where each structure contains the ARN of a log group associated with
   * this anomaly detector.
   */
  logGroupArnList?: string[];
  /**
   * Specifies how often the anomaly detector runs and look for anomalies. Set this value according
   * to the frequency that the log group receives new logs. For example, if the log group receives
   * new log events every 10 minutes, then setting evaluationFrequency to FIFTEEN_MIN might be
   * appropriate.
   */
  evaluationFrequency?: EvaluationFrequencyVariantSefofo;
  filterPattern?: string;
  /**
   * Specifies whether the anomaly detector is currently active. To change its status, use the
   * enabled parameter in the UpdateLogAnomalyDetector operation.
   */
  anomalyDetectorStatus?: AnomalyDetectorStatus;
  /** The ARN of the KMS key assigned to this anomaly detector, if any. */
  kmsKeyId?: string;
  /** The date and time when this anomaly detector was created. */
  creationTimeStamp?: number;
  /** The date and time when this anomaly detector was most recently modified. */
  lastModifiedTimeStamp?: number;
  /**
   * The number of days used as the life cycle of anomalies. After this time, anomalies are
   * automatically baselined and the anomaly detector model will treat new occurrences of similar
   * event as normal.
   */
  anomalyVisibilityTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogAnomalyDetectorResponseSchema: Schema<GetLogAnomalyDetectorResponse> =
  s.object<GetLogAnomalyDetectorResponse>(
    {
      detectorName: s.optional(s.string()),
      logGroupArnList: s.optional(s.array(s.string())),
      evaluationFrequency: s.optional(s.lazy(() => evaluationFrequencyVariantSefofoSchema)),
      filterPattern: s.optional(s.string()),
      anomalyDetectorStatus: s.optional(s.lazy(() => anomalyDetectorStatusSchema)),
      kmsKeyId: s.optional(s.string()),
      creationTimeStamp: s.optional(s.int()),
      lastModifiedTimeStamp: s.optional(s.int()),
      anomalyVisibilityTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
