import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLogAnomalyDetectorRequest = {
  /**
   * The ARN of the anomaly detector to delete. You can find the ARNs of log anomaly detectors in
   * your account by using the ListLogAnomalyDetectors operation.
   */
  anomalyDetectorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLogAnomalyDetectorRequestSchema: Schema<DeleteLogAnomalyDetectorRequest> =
  s.object<DeleteLogAnomalyDetectorRequest>(
    {
      anomalyDetectorArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
