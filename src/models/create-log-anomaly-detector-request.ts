import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationFrequencySchema, type EvaluationFrequency } from "./evaluation-frequency.js";

export type CreateLogAnomalyDetectorRequest = {
  /**
   * An array containing the ARN of the log group that this anomaly detector will watch. You can
   * specify only one log group ARN.
   */
  logGroupArnList: string[];
  /** A name for this anomaly detector. */
  detectorName?: string;
  /**
   * Specifies how often the anomaly detector is to run and look for anomalies. Set this value
   * according to the frequency that the log group receives new logs. For example, if the log group
   * receives new log events every 10 minutes, then 15 minutes might be a good setting for
   * evaluationFrequency .
   */
  evaluationFrequency?: EvaluationFrequency;
  /**
   * You can use this parameter to limit the anomaly detection model to examine only log events that
   * match the pattern you specify here. For more information, see Filter and Pattern Syntax.
   */
  filterPattern?: string;
  /**
   * Optionally assigns a KMS key to secure this anomaly detector and its findings. If a key is
   * assigned, the anomalies found and the model used by this detector are encrypted at rest with
   * the key. If a key is assigned to an anomaly detector, a user must have permissions for both
   * this key and for the anomaly detector to retrieve information about the anomalies that it
   * finds. Make sure the value provided is a valid KMS key ARN. For more information about using a
   * KMS key and to see the required IAM policy, see Use a KMS key with an anomaly detector.
   */
  kmsKeyId?: string;
  /**
   * The number of days to have visibility on an anomaly. After this time period has elapsed for an
   * anomaly, it will be automatically baselined and the anomaly detector will treat new occurrences
   * of a similar anomaly as normal. Therefore, if you do not correct the cause of an anomaly during
   * the time period specified in anomalyVisibilityTime, it will be considered normal going forward
   * and will not be detected as an anomaly.
   */
  anomalyVisibilityTime?: number;
  /**
   * An optional list of key-value pairs to associate with the resource. For more information about
   * tagging, see Tagging Amazon Web Services resources
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLogAnomalyDetectorRequestSchema: Schema<CreateLogAnomalyDetectorRequest> =
  s.object<CreateLogAnomalyDetectorRequest>(
    {
      logGroupArnList: s.array(s.string()),
      detectorName: s.optional(s.string()),
      evaluationFrequency: s.optional(s.lazy(() => evaluationFrequencySchema)),
      filterPattern: s.optional(s.string()),
      kmsKeyId: s.optional(s.string()),
      anomalyVisibilityTime: s.optional(s.int()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
