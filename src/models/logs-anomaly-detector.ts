import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  anomalyDetectorStatusLogsAnomalyDetectorSchema,
  type AnomalyDetectorStatusLogsAnomalyDetector,
} from "./anomaly-detector-status-logs-anomaly-detector.js";
import {
  evaluationFrequencyLogsAnomalyDetectorSchema,
  type EvaluationFrequencyLogsAnomalyDetector,
} from "./evaluation-frequency-logs-anomaly-detector.js";

export type LogsAnomalyDetector = {
  /** The ARN of the anomaly detector. */
  anomalyDetectorArn?: string;
  /** The name of the anomaly detector. */
  detectorName?: string;
  /** A list of the ARNs of the log groups that this anomaly detector watches. */
  logGroupArnList?: string[];
  /** Specifies how often the anomaly detector runs and look for anomalies. */
  evaluationFrequency?: EvaluationFrequencyLogsAnomalyDetector;
  filterPattern?: string;
  /**
   * Specifies the current status of the anomaly detector. To pause an anomaly detector, use the
   * enabled parameter in the UpdateLogAnomalyDetector operation.
   */
  anomalyDetectorStatus?: AnomalyDetectorStatusLogsAnomalyDetector;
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

export const logsAnomalyDetectorSchema: Schema<LogsAnomalyDetector> = s.object<LogsAnomalyDetector>(
  {
    anomalyDetectorArn: s.optional(s.string()),
    detectorName: s.optional(s.string()),
    logGroupArnList: s.optional(s.array(s.string())),
    evaluationFrequency: s.optional(s.lazy(() => evaluationFrequencyLogsAnomalyDetectorSchema)),
    filterPattern: s.optional(s.string()),
    anomalyDetectorStatus: s.optional(s.lazy(() => anomalyDetectorStatusLogsAnomalyDetectorSchema)),
    kmsKeyId: s.optional(s.string()),
    creationTimeStamp: s.optional(s.int()),
    lastModifiedTimeStamp: s.optional(s.int()),
    anomalyVisibilityTime: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
