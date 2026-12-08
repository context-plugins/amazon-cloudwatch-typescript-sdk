import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLogAnomalyDetectorRequest = {
  /**
   * The ARN of the anomaly detector to retrieve information about. You can find the ARNs of log
   * anomaly detectors in your account by using the ListLogAnomalyDetectors operation.
   */
  anomalyDetectorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogAnomalyDetectorRequestSchema: Schema<GetLogAnomalyDetectorRequest> =
  s.object<GetLogAnomalyDetectorRequest>(
    {
      anomalyDetectorArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
