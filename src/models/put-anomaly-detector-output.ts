import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutAnomalyDetectorOutput = {
  /** The unique identifier of the anomaly detector that you created or updated. */
  anomalyDetectorId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAnomalyDetectorOutputSchema: Schema<PutAnomalyDetectorOutput> =
  s.object<PutAnomalyDetectorOutput>(
    {
      anomalyDetectorId: s.optional(s.string()),
      _keysMap: {
        anomalyDetectorId: "AnomalyDetectorId",
      },
    },
    { additionalProperties: s.json() },
  );
