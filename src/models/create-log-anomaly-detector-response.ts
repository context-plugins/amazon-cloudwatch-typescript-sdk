import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLogAnomalyDetectorResponse = {
  /** The ARN of the log anomaly detector that you just created. */
  anomalyDetectorArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLogAnomalyDetectorResponseSchema: Schema<CreateLogAnomalyDetectorResponse> =
  s.object<CreateLogAnomalyDetectorResponse>(
    {
      anomalyDetectorArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
